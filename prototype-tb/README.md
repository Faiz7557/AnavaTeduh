# TB Catch — Prototipe Web Demo & Alat Lapangan

> Implementasi rancangan `TEMU-TB/06_Dokumen_Perancangan/01_PRD.md` – `06_Implementation_Plan.md`.
> [Naskah dan register TB Catch](../TB-Catch/README.md) mengatur tampilan baru. Jalankan `python -X utf8 ../TB-Catch/analisis.py` untuk memperbarui perbandingan provinsi serta simulasi jatah 0–50 hari di beranda. Hasil ini disimpan pada `src/lib/tb-catch.json`. Data v2 untuk alat riset lain tetap berasal dari notebook dan register awal. Identitas internal, jalur data dan kunci penyimpanan lama dipertahankan agar sesi yang sudah tersimpan tetap terbaca.

## Alur aplikasi (setelah kurasi 25 Desember 2026)

- **Petakan**: empat wajah provinsi. Alasan langkah pertama memakai angka provinsinya sendiri.
- **Cocokkan**: meja pencocokan catatan faskes dengan SITB, contoh Pandeglang. Aturan ada di `src/lib/cocokkan.ts`. Sistem hanya memutuskan sendiri bila NIK sama, identitas cocok, dan entri SITB-nya bukan dari episode lama. NIK berbeda dengan identitas mirip diperiksa petugas. TB Catch tidak menulis ke SITB.
- **Jadwalkan**: tiga skenario jadi untuk Jawa Tengah dari satu mesin hitung (`scripts/bangun_jadwal.py` menghasilkan `src/lib/jadwal.json`).
- **Baca**: orang bergejala selalu dites, apa pun skor AI. Aturannya fungsi `triase` di `src/lib/roc.ts`.
- **Lacak**: kartu pengobatan enam bulan untuk pasien dari Cocokkan dan Baca, tersimpan di browser.
- **Tur 2 menit**: satu-satunya tempat nama Pak Darto dan Bu Rina muncul. Narasinya mengikuti yang sudah dilakukan pengguna.
- **Lampiran**: peringkat 35 kabupaten/kota, segmentasi lama, dan model v2.
- Semua catatan orang dan faskes fiktif. Bobot aturan ditetapkan tim dan belum diuji pada data nyata. Alasan tiap perubahan ada di `../TB-Catch/rancangan/KRITIK_PROTOTIPE.md`.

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

# 3c. Tiga skenario jadwal mobil rontgen (perlu pandas dan PuLP)
npm run build-jadwal

# 3d. Uji serangan: logika aplikasi, lalu data dan statistik
npx vite-node scripts/uji_serangan.ts
python -X utf8 scripts/uji_data_statistik.py

# 4. Bangkitkan seed Supabase deterministik & fallback statis (I-5)
npm run seed-sintetis

# 5. Uji unit, paritas algoritma/pra-proses, & cakupan label asal
npm run test

# 6. Bangun produksi (salin WASM lokal ke public/ort/ + tsc + vite build)
npm run build

# 7. Uji E2E Playwright + audit WCAG 2.2 AA (axe-core)
npm run test:e2e
```

## Skema Supabase (arsip)

Aplikasi tidak lagi memakai Supabase sejak kurasi 25 Desember 2026. Skema, seed, dan langkah di bawah disimpan sebagai arsip.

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
