# TB Catch — Prototipe Web Demo & Alat Lapangan

> Implementasi rancangan `TEMU-TB/06_Dokumen_Perancangan/01_PRD.md` – `06_Implementation_Plan.md`.
> [Naskah dan register TB Catch](../TB-Catch/README.md) mengatur tampilan baru. Jalankan `python -X utf8 ../TB-Catch/analisis.py` untuk memperbarui perbandingan provinsi serta simulasi jatah 0–50 hari di beranda. Hasil ini disimpan pada `src/lib/tb-catch.json`. Data v2 untuk alat riset lain tetap berasal dari notebook dan register awal. Identitas internal, jalur data dan kunci penyimpanan lama dipertahankan agar sesi yang sudah tersimpan tetap terbaca.

## Fitur dari analisis baru (Desember 2026)

- **Dinkes, Cocokkan** (menggantikan Lapor): meja pencocokan catatan faskes dengan SITB, tangga menuju 90%, dan perkiraan daerah rawan bocor. Aturan poin ada di `src/lib/cocokkan.ts`. Tanpa NIK, sistem tidak pernah memutuskan sendiri. TB Catch tidak menulis ke SITB.
- **Dinkes, Petakan**: empat wajah provinsi dan langkah pertamanya. Enam segmen lama ada di Lampiran bagian 10.
- **Lapangan, Lacak**: pasien yang baru dilaporkan lewat Cocokkan masuk antrean pendamping.
- **Tur 2 menit**: satu-satunya tempat Pak Darto dan Bu Rina muncul.
- Semua catatan orang dan faskes fiktif. Bobot aturan ditetapkan tim dan belum diuji pada data nyata.

## Perintah Utama

```bash
# 1. Instal dependensi
npm install

# 2. Regenerasi data & verifikasi register klaim (I-2)
npm run export-data

# 3. Ekspor model ONNX FP16 + uji paritas 1.800 citra val (I-3) & 40 PNG Grad-CAM (I-4)
npm run export-onnx
npm run export-gradcam

# 3b. Data fitur Cocokkan: angka model dari TB-Catch/rancangan + 100 catatan fiktif Pandeglang
python -X utf8 scripts/bangun_cocokkan.py

# 4. Bangkitkan seed Supabase deterministik & fallback statis (I-5)
npm run seed-sintetis

# 5. Uji unit, paritas algoritma/pra-proses, & cakupan label asal
npm run test

# 6. Bangun produksi (salin WASM lokal ke public/ort/ + tsc + vite build)
npm run build

# 7. Uji E2E Playwright + audit WCAG 2.2 AA (axe-core)
npm run test:e2e
```

## Setup Supabase Demo (Opsional — Otomatis Mode Cadangan Jika Kosong)

1. Buat proyek Supabase free tier dan salin `.env.example` menjadi `.env.local` berisi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
2. Jalankan migrasi secara berurutan di SQL Editor atau via Supabase CLI (`supabase db push`):
   - `supabase/migrations/0001_skema_demo.sql`
   - `supabase/migrations/0002_rpc.sql`
   - `supabase/migrations/0003_rls.sql` (aktifkan ekstensi `pg_cron` untuk pembersihan otomatis 24 jam)
3. Muat data sintetis deterministik: `supabase/seed.sql` (12.000 peserta fiktif, 80 jadwal, 30 fasilitas swasta fiktif; tanpa PII).
4. Verifikasi RLS & validasi RPC: jalankan `supabase/tests/rls_and_rpc.sql`.
5. Tanpa kredensial Supabase, modul **Lacak** otomatis beralih ke `public/data/lacak_cadangan.json` dengan banner mode cadangan.

## Deploy Vercel

- **Root Directory**: `prototype-tb`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- Header CSP, cache `/cad/`, `/ort/`, `/data/` sudah dikonfigurasi di `vercel.json`.
- Penjaga free tier Supabase tersedia di `.github/workflows/ping-supabase.yml` (memanggil `ping_demo()` dua kali seminggu).
