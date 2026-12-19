-- 0003_rls.sql — Row Level Security, hak akses minimal, dan pembersihan otomatis 24 jam

alter table public.kab_kota         enable row level security;
alter table public.unit_rontgen     enable row level security;
alter table public.jadwal_dasar     enable row level security;
alter table public.peserta          enable row level security;
alter table public.fasilitas_swasta enable row level security;
alter table public.sesi_demo        enable row level security;
alter table public.aksi_sesi        enable row level security;
alter table public.jadwal_sesi      enable row level security;

-- Tabel dasar: anon hanya boleh SELECT.
drop policy if exists baca_anon on public.kab_kota;
drop policy if exists baca_anon on public.unit_rontgen;
drop policy if exists baca_anon on public.jadwal_dasar;
drop policy if exists baca_anon on public.peserta;
drop policy if exists baca_anon on public.fasilitas_swasta;

create policy baca_anon on public.kab_kota         for select to anon using (true);
create policy baca_anon on public.unit_rontgen     for select to anon using (true);
create policy baca_anon on public.jadwal_dasar     for select to anon using (true);
create policy baca_anon on public.peserta          for select to anon using (true);
create policy baca_anon on public.fasilitas_swasta for select to anon using (true);
-- Tabel sesi: TIDAK ada policy untuk anon -> tidak bisa dibaca/ditulis langsung; hanya lewat RPC.

revoke insert, update, delete on all tables in schema public from anon, authenticated;
-- Cabut EXECUTE bawaan dari public/anon/authenticated untuk semua fungsi publik
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.rpc_kaskade(uuid, text),
                         public.rpc_tertunda(uuid, text, integer),
                         public.rpc_catat_tindak_lanjut(uuid, uuid, text, text),
                         public.rpc_simpan_jadwal(uuid, jsonb, jsonb),
                         public.rpc_jadwal_sesi(uuid),
                         public.ping_demo() to anon;
-- status_efektif sengaja tidak di-GRANT ke anon (dipakai internal oleh RPC).

-- Pembersihan otomatis setiap jam (aktifkan ekstensi pg_cron di dashboard Supabase jika belum aktif).
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'bersihkan_sesi_demo';
    perform cron.schedule(
      'bersihkan_sesi_demo',
      '7 * * * *',
      $cron$ delete from public.sesi_demo where dibuat < now() - interval '24 hours' $cron$
    );
  end if;
end $$;
