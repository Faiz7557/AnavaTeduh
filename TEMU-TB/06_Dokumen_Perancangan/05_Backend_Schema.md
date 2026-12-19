# 05 · Backend Schema Document — TEMU-TB

> Seri dokumen: [01 PRD](01_PRD.md) · [02 TRD](02_TRD.md) · [03 Design Brief](03_Design_Brief.md) · [04 App Flow](04_App_Flow.md) · **05 Backend Schema** · [06 Implementation Plan](06_Implementation_Plan.md)
> Backend demo: **Supabase (Postgres 15+) free tier**, tanpa login, data individu **sintetis**. Bagian §7 merancang skema pilot (tidak dibangun).

---

## 1. Apa yang disimpan di mana

| Data | Tempat | Alasan |
|---|---|---|
| Agregat resmi, hasil analitik, klaim, parameter | `public/data/temu_tb.json` (statis) | Tidak berubah saat demo; cepat; tanpa biaya |
| Model CAD & citra contoh | `public/cad/` (statis) | Inferensi di klien |
| Peserta sintetis, status kaskade, jadwal dasar | **Supabase** (tabel dasar, hanya baca) | Butuh kueri per kab/kota dan agregasi |
| Aksi pengguna demo (simpan jadwal, catat tindak lanjut) | **Supabase** (tabel sesi, tulis via RPC) | Interaktivitas; dihapus otomatis setelah 24 jam |

## 2. Diagram entitas (demo)

```mermaid
erDiagram
  kab_kota ||--o{ peserta : "disaring di"
  kab_kota ||--o{ jadwal_dasar : "dikunjungi"
  unit_rontgen ||--o{ jadwal_dasar : menjalankan
  peserta ||--o{ aksi_sesi : "ditindaklanjuti (per sesi)"
  kab_kota ||--o{ fasilitas_swasta : memiliki
  jadwal_sesi }o--|| sesi_demo : milik
  aksi_sesi }o--|| sesi_demo : milik

  kab_kota { text kode_bps PK "3310" text nama "Kab. Klaten" int penduduk int estimasi_2024 int penemuan_2024 text kawasan }
  unit_rontgen { smallint id PK text nama }
  jadwal_dasar { bigint id PK smallint unit_id FK text kab_kode FK date tanggal }
  peserta { uuid id PK text kode "SIM-JT-0412" text kab_kode FK text kelompok_risiko text kelompok_umur date tgl_skrining numeric skor_cad text status_dasar date tgl_status text hasil_tcm }
  aksi_sesi { bigint id PK uuid session_id FK uuid peserta_id FK text aksi text catatan timestamptz dibuat }
  jadwal_sesi { uuid id PK uuid session_id FK jsonb parameter jsonb alokasi timestamptz dibuat }
  sesi_demo { uuid session_id PK timestamptz dibuat int jumlah_aksi }
  fasilitas_swasta { bigint id PK text kab_kode FK text nama_sintetis text jenis int didiagnosis_2024 int dilaporkan_sitb_2024 }
```

## 3. DDL demo

### 3.1 `0001_skema_demo.sql`

```sql
-- Semua data individu bersifat SINTETIS. Tidak ada PII.
create table public.kab_kota (
  kode_bps       text primary key check (kode_bps ~ '^[0-9]{4}$'),
  nama           text not null unique,
  provinsi       text not null default 'Jawa Tengah',
  penduduk       integer not null check (penduduk > 0),
  estimasi_2024  integer not null check (estimasi_2024 >= 0),
  penemuan_2024  integer not null check (penemuan_2024 >= 0),
  kawasan        text            -- mis. 'Solo Raya'
);

create table public.unit_rontgen (
  id    smallint primary key,
  nama  text not null unique
);

create table public.jadwal_dasar (
  id        bigint generated always as identity primary key,
  unit_id   smallint not null references public.unit_rontgen(id),
  kab_kode  text not null references public.kab_kota(kode_bps),
  tanggal   date not null,
  unique (unit_id, tanggal)
);

create table public.peserta (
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
create index peserta_kab_status_idx on public.peserta (kab_kode, status_dasar);

create table public.sesi_demo (
  session_id    uuid primary key,
  dibuat        timestamptz not null default now(),
  jumlah_aksi   integer not null default 0,
  jumlah_jadwal integer not null default 0
);

create table public.aksi_sesi (
  id          bigint generated always as identity primary key,
  session_id  uuid not null references public.sesi_demo(session_id) on delete cascade,
  peserta_id  uuid not null references public.peserta(id),
  aksi        text not null check (aksi in ('dihubungi_dahak_diambil','mulai_oat','tidak_dapat_dihubungi')),
  catatan     text check (char_length(catatan) <= 200),
  dibuat      timestamptz not null default now()
);
create index aksi_sesi_sesi_idx on public.aksi_sesi (session_id, peserta_id, dibuat desc);

create table public.jadwal_sesi (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid not null references public.sesi_demo(session_id) on delete cascade,
  parameter   jsonb not null,   -- {"unit":4,"hari":220,"c":150,"eps":10}
  alokasi     jsonb not null,   -- [{"kab_kode":"3310","hari":377,"kasus":542.8}, ...]
  dibuat      timestamptz not null default now()
);

create table public.fasilitas_swasta (            -- P2, modul Lapor
  id                    bigint generated always as identity primary key,
  kab_kode              text not null references public.kab_kota(kode_bps),
  nama_sintetis         text not null,             -- mis. 'Klinik Swasta Sintetis 07'
  jenis                 text not null check (jenis in ('rs_swasta','klinik','dpm')),
  didiagnosis_2024      integer not null check (didiagnosis_2024 >= 0),
  dilaporkan_sitb_2024  integer not null check (dilaporkan_sitb_2024 >= 0)
);
```

### 3.2 `0002_rpc.sql` (status efektif, kaskade, dan tulis tervalidasi)

```sql
-- Status efektif = status dasar, ditimpa aksi terakhir milik sesi ini.
create or replace function public.status_efektif(p_session uuid)
returns table (peserta_id uuid, kab_kode text, kode text, status text, tgl_status date, hari_tertunda integer)
language sql stable security definer set search_path = '' as $$
  select p.id, p.kab_kode, p.kode,
         coalesce(case a.aksi when 'dihubungi_dahak_diambil' then 'dites_tcm'
                              when 'mulai_oat' then 'mulai_oat'
                              when 'tidak_dapat_dihubungi' then 'hilang' end, p.status_dasar),
         coalesce(a.dibuat::date, p.tgl_status),
         case when a.aksi is null and p.status_dasar in ('tertunda_tcm','tertunda_oat')
              then (date '2027-01-06' - p.tgl_status) else 0 end   -- tanggal acuan demo tetap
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
returns table (peserta_id uuid, kode text, status text, hari_tertunda integer)
language sql stable security definer set search_path = '' as $$
  select peserta_id, kode, status, hari_tertunda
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
```

### 3.3 `0003_rls.sql` (hak akses & pembersihan)

```sql
alter table public.kab_kota         enable row level security;
alter table public.unit_rontgen     enable row level security;
alter table public.jadwal_dasar     enable row level security;
alter table public.peserta          enable row level security;
alter table public.fasilitas_swasta enable row level security;
alter table public.sesi_demo        enable row level security;
alter table public.aksi_sesi        enable row level security;
alter table public.jadwal_sesi      enable row level security;

-- Tabel dasar: anon hanya boleh SELECT.
create policy baca_anon on public.kab_kota         for select to anon using (true);
create policy baca_anon on public.unit_rontgen     for select to anon using (true);
create policy baca_anon on public.jadwal_dasar     for select to anon using (true);
create policy baca_anon on public.peserta          for select to anon using (true);
create policy baca_anon on public.fasilitas_swasta for select to anon using (true);
-- Tabel sesi: TIDAK ada policy untuk anon -> tidak bisa dibaca/ditulis langsung; hanya lewat RPC.

revoke insert, update, delete on all tables in schema public from anon, authenticated;
-- Supabase memberi EXECUTE bawaan ke anon/authenticated untuk fungsi baru, jadi cabut dari ketiganya.
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.rpc_kaskade(uuid, text),
                         public.rpc_tertunda(uuid, text, integer),
                         public.rpc_catat_tindak_lanjut(uuid, uuid, text, text),
                         public.rpc_simpan_jadwal(uuid, jsonb, jsonb),
                         public.rpc_jadwal_sesi(uuid),
                         public.ping_demo() to anon;
-- status_efektif sengaja tidak di-GRANT ke anon (dipakai internal oleh RPC).

-- Pembersihan otomatis setiap jam (ekstensi pg_cron diaktifkan di dashboard).
select cron.schedule('bersihkan_sesi_demo', '7 * * * *',
  $$ delete from public.sesi_demo where dibuat < now() - interval '24 hours' $$);
```

**Catatan keamanan demo:**
- Isolasi sesi bersifat **lunak**: siapa pun yang mengetahui `session_id` (UUID v4) bisa memanggil RPC atas nama sesi itu. Ini dapat diterima karena datanya sintetis. Pilot memakai autentikasi sungguhan (§7).
- Fungsi `SECURITY DEFINER` memakai `set search_path = ''` dan nama skema lengkap untuk mencegah *search-path hijacking*.
- Kuota: 200 aksi dan 20 jadwal per sesi; rem global 5.000 aksi per jam.

## 4. Data sintetis (`scripts/seed_sintetis.py` → `supabase/seed.sql`)

| Tabel | Volume | Aturan pembangkitan |
|---|---|---|
| `kab_kota` | 35 | Data nyata Portal Data Jateng 2024 + BPS Jateng (agregat, bukan individu) |
| `unit_rontgen` | 4 | "Unit Keliling 1–4" |
| `jadwal_dasar` | 80 | 4 unit × 20 hari kerja (4–29 Januari 2027) dibagi ke kab sesuai proporsi `hari_optimal` dari notebook |
| `peserta` | ±12.000 | 150 orang per hari-unit. TB sebenarnya ~ Bernoulli(*yield* kab), dengan *yield* = 0,86% × (TC rendah → lebih tinggi; diskalakan dengan porsi hilang kab), kelompok risiko dari proporsi asumsi. Skor CAD dari ROC binormal **AUC 0,90** (bukan 0,998). Abnormal = skor ≥ ambang Se 90%. LTFU pra-TCM 15%; TCM Se 0,85/Sp 0,98; 5% TCM+ tidak mulai OAT dalam 7 hari. Tanggal acuan demo: 6 Jan 2027 |
| `fasilitas_swasta` | ±30 | Hanya untuk 1 kab demo; proporsi tidak dilaporkan diambil dari rasio celah pelaporan provinsi contoh `[SIMULASI]` |

Semua parameter dibaca dari `parameter_literatur_tb.csv`. Seed bersifat deterministik (seed RNG 20261219). Skrip juga menulis `public/data/lacak_cadangan.json` (ringkasan kaskade + 50 baris tertunda per kab) untuk mode cadangan.

## 5. Siklus hidup data demo

| Data | Dibuat | Dihapus |
|---|---|---|
| Tabel dasar | `seed.sql` saat setup | Tidak pernah (reset = jalankan ulang seed) |
| `sesi_demo` + turunannya | RPC pertama sesi | Otomatis > 24 jam (`pg_cron`, kaskade `on delete cascade`) |

Kapasitas free tier: ±12.000 peserta × ±160 B ≈ 2 MB. Aksi sesi pada beban demo diperkirakan < 1 MB per hari. Jauh di bawah 500 MB.

## 6. Pemetaan RPC ↔ layar

| Layar | Panggilan |
|---|---|
| Lacak · kaskade | `rpc_kaskade(session, kab)` |
| Lacak · daftar tertunda | `rpc_tertunda(session, kab, 50)` |
| Lacak · tombol "Catat" | `rpc_catat_tindak_lanjut(session, peserta, aksi, catatan)` |
| Lacak · jadwal minggu ini | `select * from jadwal_dasar` + `rpc_jadwal_sesi(session)` |
| Jadwalkan · "Simpan jadwal" | `rpc_simpan_jadwal(session, parameter, alokasi)` |
| Lapor · fasilitas (P2) | `select * from fasilitas_swasta where kab_kode = ?` |
| Penjaga free tier | `ping_demo()` (cron mingguan) |

## 7. Skema pilot (dirancang, tidak dibangun)

Perubahan utama dari demo:

| Aspek | Demo | Pilot |
|---|---|---|
| Identitas | `session_id` anonim | Supabase Auth / OIDC Kemenkes; klaim JWT `peran`, `wilayah_kode` |
| RLS | Baca semua tabel dasar | `using (kab_kode = any ((auth.jwt()->>'wilayah')::text[]))` per peran |
| Peserta | Sintetis | `pasien_ref` (IHS number SATUSEHAT), `nik_hash` (HMAC-SHA256 + *pepper* di Vault), consent |
| Citra | Tidak disimpan | Referensi `ImagingStudy` (DICOM UID) di PACS fasilitas; tidak ada citra di DB aplikasi |
| CAD | Skor sintetis | `hasil_cad(skor, ambang, versi_model, perangkat_id, dibuat)` + registry model |
| Riwayat | Aksi terakhir | Tabel peristiwa *append-only* (`peristiwa_kaskade`) + `audit_log` (siapa, kapan, apa) |
| Integrasi | Mock | `antrian_fhir_keluar` (outbox pattern) → adaptor FHIR R4 → SATUSEHAT/SITB; status kirim & percobaan ulang |
| Retensi | 24 jam | Mengikuti Permenkes 24/2022 (rekam medis) dan kebijakan DPIA |

```mermaid
erDiagram
  wilayah ||--o{ fasilitas : berisi
  fasilitas ||--o{ sesi_skrining : menyelenggarakan
  unit_rontgen ||--o{ sesi_skrining : menjalankan
  pasien_ref ||--o{ partisipasi : mengikuti
  sesi_skrining ||--o{ partisipasi : mencatat
  partisipasi ||--o| hasil_cad : menghasilkan
  model_cad ||--o{ hasil_cad : versi
  partisipasi ||--o{ peristiwa_kaskade : riwayat
  partisipasi ||--o{ antrian_fhir_keluar : sinkron
  pengguna ||--o{ audit_log : bertindak
  pasien_ref { uuid id PK text ihs_number text nik_hash bool consent_pdp timestamptz consent_at }
  partisipasi { uuid id PK uuid pasien_ref_id FK uuid sesi_id FK text kelompok_risiko text imaging_study_uid }
  hasil_cad { uuid id PK uuid partisipasi_id FK numeric skor numeric ambang text versi_model bool rujuk }
  peristiwa_kaskade { bigint id PK uuid partisipasi_id FK text tahap timestamptz waktu uuid pengguna_id }
  antrian_fhir_keluar { bigint id PK text resource_type jsonb payload text status int percobaan timestamptz berikutnya }
  audit_log { bigint id PK uuid pengguna_id text aksi text objek jsonb detail timestamptz waktu }
```

Pemetaan ke resource FHIR (`Patient`, `Encounter`, `ImagingStudy`, `Observation`, `DiagnosticReport`, `ServiceRequest`, `EpisodeOfCare`) mengikuti dokumen 14 §4.6.
