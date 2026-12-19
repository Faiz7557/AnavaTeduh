-- 0002_rpc.sql — Status efektif, kaskade, dan tulis tervalidasi (SECURITY DEFINER)

-- Status efektif = status dasar, ditimpa aksi terakhir milik sesi ini.
create or replace function public.status_efektif(p_session uuid)
returns table (
  peserta_id uuid,
  kab_kode text,
  kode text,
  status text,
  tgl_status date,
  hari_tertunda integer,
  kelompok_risiko text,
  kelompok_umur text,
  skor_cad numeric
)
language sql stable security definer set search_path = '' as $$
  select p.id, p.kab_kode, p.kode,
         coalesce(case a.aksi when 'dihubungi_dahak_diambil' then 'dites_tcm'
                              when 'mulai_oat' then 'mulai_oat'
                              when 'tidak_dapat_dihubungi' then 'hilang' end, p.status_dasar),
         coalesce(a.dibuat::date, p.tgl_status),
         case when a.aksi is null and p.status_dasar in ('tertunda_tcm','tertunda_oat')
              then (date '2027-01-06' - p.tgl_status) else 0 end,   -- tanggal acuan demo tetap
         p.kelompok_risiko,
         p.kelompok_umur,
         p.skor_cad
  from public.peserta p
  left join lateral (
    select x.aksi, x.dibuat from public.aksi_sesi x
    where x.session_id = p_session and x.peserta_id = p.id
    order by x.dibuat desc limit 1) a on true;
$$;

create or replace function public.rpc_kaskade(p_session uuid, p_kab text)
returns table (tahap text, jumlah bigint)
language sql stable security definer set search_path = '' as $$
  with s as (select * from public.status_efektif(p_session) where kab_kode = p_kab)
  select 'disaring', count(*) from s
  union all select 'abnormal', count(*) from s where status <> 'normal'
  union all select 'dites_tcm', count(*) from s where status in ('dites_tcm','tcm_negatif','tcm_positif','tertunda_oat','mulai_oat','tuntas','putus_berobat')
  union all select 'tcm_positif', count(*) from s where status in ('tcm_positif','tertunda_oat','mulai_oat','tuntas','putus_berobat')
  union all select 'mulai_oat', count(*) from s where status in ('mulai_oat','tuntas','putus_berobat')
  union all select 'tuntas', count(*) from s where status = 'tuntas';
$$;

create or replace function public.rpc_tertunda(p_session uuid, p_kab text, p_batas integer default 50)
returns table (
  peserta_id uuid,
  kode text,
  status text,
  hari_tertunda integer,
  kelompok_risiko text,
  kelompok_umur text,
  skor_cad numeric
)
language sql stable security definer set search_path = '' as $$
  select peserta_id, kode, status, hari_tertunda, kelompok_risiko, kelompok_umur, skor_cad
  from public.status_efektif(p_session)
  where kab_kode = p_kab and status in ('tertunda_tcm','tertunda_oat') and hari_tertunda > 7
  order by hari_tertunda desc
  limit least(greatest(p_batas, 1), 200);
$$;

create or replace function public.rpc_catat_tindak_lanjut(p_session uuid, p_peserta uuid, p_aksi text, p_catatan text default null)
returns text
language plpgsql security definer set search_path = '' as $$
declare v_status text; v_n integer;
begin
  if p_aksi not in ('dihubungi_dahak_diambil','mulai_oat','tidak_dapat_dihubungi') then
    raise exception 'aksi tidak valid';
  end if;
  if (select count(*) from public.aksi_sesi where dibuat > now() - interval '1 hour') > 5000 then
    raise exception 'demo sedang sibuk, coba lagi nanti';           -- rem global
  end if;
  insert into public.sesi_demo (session_id) values (p_session) on conflict do nothing;
  select jumlah_aksi into v_n from public.sesi_demo where session_id = p_session for update;
  if v_n >= 200 then raise exception 'kuota sesi demo habis'; end if;

  select status into v_status from public.status_efektif(p_session) where peserta_id = p_peserta;
  if v_status is null then raise exception 'peserta tidak ditemukan'; end if;
  if not ((p_aksi = 'dihubungi_dahak_diambil' and v_status in ('abnormal','tertunda_tcm'))
       or (p_aksi = 'tidak_dapat_dihubungi'   and v_status = 'tertunda_tcm')
       or (p_aksi = 'mulai_oat'               and v_status in ('tcm_positif','tertunda_oat'))) then
    raise exception 'transisi % dari status % tidak diizinkan', p_aksi, v_status;
  end if;

  insert into public.aksi_sesi (session_id, peserta_id, aksi, catatan)
  values (p_session, p_peserta, p_aksi, left(p_catatan, 200));
  update public.sesi_demo set jumlah_aksi = jumlah_aksi + 1 where session_id = p_session;
  return (select status from public.status_efektif(p_session) where peserta_id = p_peserta);
end $$;

create or replace function public.rpc_simpan_jadwal(p_session uuid, p_parameter jsonb, p_alokasi jsonb)
returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_n integer;
begin
  if jsonb_typeof(p_alokasi) <> 'array' or jsonb_array_length(p_alokasi) > 35
     or pg_column_size(p_parameter) + pg_column_size(p_alokasi) > 16384 then
    raise exception 'jadwal tidak valid';
  end if;
  if not ((p_parameter->>'unit')::int between 1 and 8 and (p_parameter->>'hari')::int between 100 and 240) then
    raise exception 'parameter di luar rentang';
  end if;
  insert into public.sesi_demo (session_id) values (p_session) on conflict do nothing;
  select jumlah_jadwal into v_n from public.sesi_demo where session_id = p_session for update;
  if v_n >= 20 then raise exception 'kuota jadwal sesi habis'; end if;
  insert into public.jadwal_sesi (session_id, parameter, alokasi) values (p_session, p_parameter, p_alokasi)
  returning id into v_id;
  update public.sesi_demo set jumlah_jadwal = jumlah_jadwal + 1 where session_id = p_session;
  return v_id;
end $$;

create or replace function public.rpc_jadwal_sesi(p_session uuid)
returns setof public.jadwal_sesi
language sql stable security definer set search_path = '' as $$
  select * from public.jadwal_sesi where session_id = p_session order by dibuat desc limit 5;
$$;

create or replace function public.ping_demo() returns text
language sql stable security definer set search_path = '' as $$ select 'ok'::text $$;
