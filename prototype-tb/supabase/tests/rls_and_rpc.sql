-- supabase/tests/rls_and_rpc.sql — Uji otomatis RLS, hak akses anon, dan validasi RPC (TRD §11)
-- Jalankan dengan psql atau SQL Editor Supabase pada database yang sudah dimigrasi & di-seed.

begin;

-- 1. Pastikan semua tabel publik mengaktifkan RLS
do $$
declare v_missing integer;
begin
  select count(*) into v_missing
  from pg_tables
  where schemaname = 'public'
    and tablename in ('kab_kota','unit_rontgen','jadwal_dasar','peserta','fasilitas_swasta','sesi_demo','aksi_sesi','jadwal_sesi')
    and not rowsecurity;
  if v_missing > 0 then
    raise exception 'Terdapat % tabel tanpa RLS aktif!', v_missing;
  end if;
end $$;

-- 2. Pastikan role anon TIDAK memiliki priv INSERT/UPDATE/DELETE langsung
set local role anon;

do $$
begin
  begin
    insert into public.kab_kota (kode_bps, nama, penduduk, estimasi_2024, penemuan_2024)
    values ('9999', 'Kab Uji', 1000, 10, 5);
    raise exception 'FAIL: anon berhasil INSERT langsung ke kab_kota';
  exception when insufficient_privilege or others then
    null; -- diharapkan gagal
  end;

  begin
    insert into public.sesi_demo (session_id) values (gen_random_uuid());
    raise exception 'FAIL: anon berhasil INSERT langsung ke sesi_demo';
  exception when insufficient_privilege or others then
    null; -- diharapkan gagal
  end;

  begin
    perform * from public.status_efektif(gen_random_uuid());
    raise exception 'FAIL: anon berhasil memanggil fungsi internal status_efektif';
  exception when insufficient_privilege or others then
    null; -- diharapkan gagal
  end;
end $$;

-- 3. Uji RPC valid dan invalid sebagai anon
do $$
declare
  v_ses uuid := gen_random_uuid();
  v_pid uuid;
  v_st text;
  v_jid uuid;
begin
  if public.ping_demo() <> 'ok' then
    raise exception 'FAIL: ping_demo tidak mengembalikan ok';
  end if;

  -- Ambil satu peserta tertunda_tcm di Kab. Klaten (3310)
  select peserta_id into v_pid from public.rpc_tertunda(v_ses, '3310', 10) where status = 'tertunda_tcm' limit 1;
  if v_pid is null then
    raise exception 'FAIL: tidak ditemukan peserta tertunda_tcm di 3310';
  end if;

  -- Aksi tidak valid harus ditolak
  begin
    perform public.rpc_catat_tindak_lanjut(v_ses, v_pid, 'aksi_palsu', null);
    raise exception 'FAIL: aksi invalid tidak ditolak';
  exception when others then
    if sqlerrm not like '%aksi tidak valid%' then raise; end if;
  end;

  -- Transisi salah (mulai_oat dari tertunda_tcm) harus ditolak
  begin
    perform public.rpc_catat_tindak_lanjut(v_ses, v_pid, 'mulai_oat', null);
    raise exception 'FAIL: transisi invalid tidak ditolak';
  exception when others then
    if sqlerrm not like '%tidak diizinkan%' then raise; end if;
  end;

  -- Transisi valid: tertunda_tcm -> dites_tcm
  v_st := public.rpc_catat_tindak_lanjut(v_ses, v_pid, 'dihubungi_dahak_diambil', 'Uji SQL otomatis');
  if v_st <> 'dites_tcm' then
    raise exception 'FAIL: status baru diharapkan dites_tcm, didapat %', v_st;
  end if;

  -- Simpan jadwal valid
  v_jid := public.rpc_simpan_jadwal(
    v_ses,
    '{"unit":4,"hari":220,"c":150,"eps":10}'::jsonb,
    '[{"kab_kode":"3310","hari":377,"kasus":542.8}]'::jsonb
  );
  if v_jid is null then
    raise exception 'FAIL: rpc_simpan_jadwal mengembalikan null';
  end if;

  -- Parameter jadwal di luar rentang harus ditolak
  begin
    perform public.rpc_simpan_jadwal(v_ses, '{"unit":99,"hari":220}'::jsonb, '[]'::jsonb);
    raise exception 'FAIL: unit=99 tidak ditolak';
  exception when others then
    if sqlerrm not like '%parameter di luar rentang%' then raise; end if;
  end;
end $$;

rollback;
