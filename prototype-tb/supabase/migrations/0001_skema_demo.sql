-- 0001_skema_demo.sql — Skema Demo TEMU-TB (Supabase Postgres 15+)
-- Semua data individu bersifat SINTETIS. Tidak ada PII.

create table if not exists public.kab_kota (
  kode_bps       text primary key check (kode_bps ~ '^[0-9]{4}$'),
  nama           text not null unique,
  provinsi       text not null default 'Jawa Tengah',
  penduduk       integer not null check (penduduk > 0),
  estimasi_2024  integer not null check (estimasi_2024 >= 0),
  penemuan_2024  integer not null check (penemuan_2024 >= 0),
  kawasan        text            -- mis. 'Solo Raya'
);

create table if not exists public.unit_rontgen (
  id    smallint primary key,
  nama  text not null unique
);

create table if not exists public.jadwal_dasar (
  id        bigint generated always as identity primary key,
  unit_id   smallint not null references public.unit_rontgen(id),
  kab_kode  text not null references public.kab_kota(kode_bps),
  tanggal   date not null,
  unique (unit_id, tanggal)
);

create table if not exists public.peserta (
  id               uuid primary key default gen_random_uuid(),
  kode             text not null unique check (kode ~ '^SIM-JT-[0-9]{4,5}$'),
  kab_kode         text not null references public.kab_kota(kode_bps),
  kelompok_risiko  text not null check (kelompok_risiko in ('kontak_serumah','diabetes','lansia','perokok','umum')),
  kelompok_umur    text not null check (kelompok_umur in ('15-29','30-44','45-59','60+')),
  tgl_skrining     date not null,
  skor_cad         numeric(5,4) not null check (skor_cad between 0 and 1),
  status_dasar     text not null check (status_dasar in
                     ('normal','abnormal','tertunda_tcm','dites_tcm','tcm_negatif','tcm_positif',
                      'tertunda_oat','mulai_oat','tuntas','putus_berobat','hilang')),
  tgl_status       date not null,
  hasil_tcm        text check (hasil_tcm in ('negatif','positif_rif_sensitif','positif_rif_resisten'))
);
create index if not exists peserta_kab_status_idx on public.peserta (kab_kode, status_dasar);

create table if not exists public.sesi_demo (
  session_id    uuid primary key,
  dibuat        timestamptz not null default now(),
  jumlah_aksi   integer not null default 0,
  jumlah_jadwal integer not null default 0
);

create table if not exists public.aksi_sesi (
  id          bigint generated always as identity primary key,
  session_id  uuid not null references public.sesi_demo(session_id) on delete cascade,
  peserta_id  uuid not null references public.peserta(id),
  aksi        text not null check (aksi in ('dihubungi_dahak_diambil','mulai_oat','tidak_dapat_dihubungi')),
  catatan     text check (char_length(catatan) <= 200),
  dibuat      timestamptz not null default now()
);
create index if not exists aksi_sesi_sesi_idx on public.aksi_sesi (session_id, peserta_id, dibuat desc);

create table if not exists public.jadwal_sesi (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid not null references public.sesi_demo(session_id) on delete cascade,
  parameter   jsonb not null,   -- {"unit":4,"hari":220,"c":150,"eps":10}
  alokasi     jsonb not null,   -- [{"kab_kode":"3310","hari":377,"kasus":542.8}, ...]
  dibuat      timestamptz not null default now()
);

create table if not exists public.fasilitas_swasta (            -- P2, modul Lapor
  id                    bigint generated always as identity primary key,
  kab_kode              text not null references public.kab_kota(kode_bps),
  nama_sintetis         text not null,             -- mis. 'Klinik Pratama Sintetis 07'
  jenis                 text not null check (jenis in ('rs_swasta','klinik','dpm')),
  didiagnosis_2024      integer not null check (didiagnosis_2024 >= 0),
  dilaporkan_sitb_2024  integer not null check (dilaporkan_sitb_2024 >= 0)
);
