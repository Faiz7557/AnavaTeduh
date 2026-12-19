# 06 · Implementation Plan — TEMU-TB

> Seri dokumen: [01 PRD](01_PRD.md) · [02 TRD](02_TRD.md) · [03 Design Brief](03_Design_Brief.md) · [04 App Flow](04_App_Flow.md) · [05 Backend Schema](05_Backend_Schema.md) · **06 Implementation Plan**
> Periode demo: **19 Desember 2026 – 6 Januari 2027**. Asumsi tim: 2 pengembang (Data/ML dan Frontend) + 1 desain/konten yang juga mengerjakan poster.

---

## 1. Ringkasan

| Hal | Nilai |
|---|---|
| Total usaha | ±17 hari-orang (P0 + P1 inti; jumlah tabel §2) |
| Hari kerja tersedia | 19 Des – 5 Jan, tanpa 25 Des & 1 Jan ≈ 14 hari kalender kerja |
| Penyangga | 1 hari (5 Jan) + daftar potong (§6) |
| Kode pembekuan | **4 Januari 2027, 18.00 WIB**. Setelah itu hanya perbaikan *bug* P0 |
| Rilis | URL Vercel publik + QR di poster sebelum 5 Januari |

## 2. Paket kerja & tugas

Kode: **I** = data/infra, **F** = frontend, **Q** = mutu/rilis. Estimasi dalam hari-orang (HO).

| ID | Tugas | Pemilik | HO | Bergantung pada | Selesai bila |
|---|---|---|---|---|---|
| I-1 | Tambah ekspor seri yang belum ada di notebook Seksi 23 (proyeksi per tahun, skenario per tahun, `sweep_cdr`, CEAC, tornado, titik ROC val) ke CSV kecil | Data | 0,5 | — | CSV baru ada; notebook jalan tanpa error |
| I-2 | `scripts/export_temu_tb.py` → `public/data/temu_tb.json` (kontrak TRD §4.1) + `cek_klaim.py` | Data | 1 | I-1 | JSON < 400 KB; `cek_klaim` lulus; uji tipe di TS lulus |
| I-3 | `export_onnx.py` (opset 17, FP16, `keep_io_types`) + uji paritas 1.800 citra + `meta.json` (ambang & ROC dari ONNX) | Data | 0,75 | — | \|ΔAUC\| ≤ 0,002; berkas ≤ 25 MB |
| I-4 | `gradcam_sampel.py`: 20 citra contoh (10 TB, 10 non-TB, termasuk 2 salah klasifikasi) + overlay PNG | Data | 0,5 | I-3 | 40 PNG di `public/cad/sampel/` + atribusi |
| I-5 | Proyek Supabase, migrasi 0001–0003, `pg_cron`, `seed_sintetis.py` → `seed.sql` + `lacak_cadangan.json` | Data | 1 | — | Uji SQL RLS & RPC lulus (TRD §11) |
| F-1 | *Scaffold* `prototype-tb/`: salin UI shadcn + token Teduh, tema ECharts `temu`, router `?peran=&modul=`, `LabelAsal`, `PitaSimulasi`, loader data | Frontend | 1 | — | Build hijau; 3 peran bisa dibuka (kosong) |
| F-2 | Beranda: hero, 4 KPI, strip 2030, kartu peran, Tentang data | Frontend | 1 | F-1, I-2 | B-1..B-5 sesuai PRD |
| F-3 | Petakan: `Peta38` 4 lapisan + legenda + tabel alternatif + panel provinsi | Frontend | 1,5 | F-1, I-2 | D-1, D-2; keyboard bisa memilih provinsi |
| F-4 | Prioritaskan: caterpillar posterior, kartu kab, funnel (P1), saklar Solo Raya (P1) | Frontend | 1 | F-3 | D-4 (+D-5/D-6) |
| F-5 | Jadwalkan: `alokasi.ts` + `biaya.ts` + uji paritas vs CSV notebook + UI penggeser & hasil | Frontend | 1 | F-1, I-2 | D-7, D-8; uji paritas lulus |
| F-6 | Baca: Web Worker ONNX, galeri prakomputasi, unggah, penggeser ambang + Se/Sp, status layar | Frontend | 1,5 | I-3, I-4 | L-1..L-4; inferensi < 2 s; tidak ada `fetch` keluar dari worker |
| F-7 | Lacak: klien Supabase, sesi, kaskade, daftar tertunda, aksi catat, mode cadangan, tata letak ponsel | Frontend | 1,5 | I-5 | L-5, L-6 (+L-7); e2e catat tindak lanjut lulus |
| F-8 | Lapor: rasio 34 provinsi + alur *bridging* + mock FHIR | Frontend | 0,5 | I-2 | D-10 (+D-11) |
| F-9 | Lab: Validasi CAD, Register klaim, Parameter, Batasan jujur (P0); Skenario, CEA, Kausal (P1); Unduh audit | Frontend | 1,5 | I-1, I-2, I-3 | R-1..R-3, R-8 (+R-4..R-7) |
| F-10 | Simpan jadwal Dinkes → tampil di Lapangan (D-9, L-8) | Frontend | 0,5 | F-5, F-7 | Alur lintas peran (dok. 04 §5) berjalan |
| Q-1 | Uji e2e Playwright (5 alur), axe-core, Lighthouse; perbaikan | Frontend | 1 | F-2..F-9 | Kriteria PRD §9 terpenuhi |
| Q-2 | Deploy Vercel (env, header, CSP), domain/QR, cron `ping_demo`, uji di ponsel juri-simulasi | Data | 0,5 | Q-1 | URL publik stabil; QR diuji dari cetak A3 |
| Q-3 | Uji 5 pengguna (teman/kampus) dengan jalur 2 menit; perbaikan mikrokopi | Desain | 0,5 | Q-1 | Metrik G1 PRD tercapai |

## 3. Jadwal

```mermaid
gantt
  title TEMU-TB demo lomba (19 Des 2026 - 6 Jan 2027)
  dateFormat YYYY-MM-DD
  excludes 2026-12-25, 2027-01-01
  section Data & infra
  I-1 ekspor seri notebook        :i1, 2026-12-19, 1d
  I-2 export JSON + cek klaim     :i2, after i1, 1d
  I-3 ONNX + paritas              :i3, 2026-12-21, 1d
  I-4 Grad-CAM sampel             :i4, after i3, 1d
  I-5 Supabase + seed sintetis    :i5, 2026-12-23, 2d
  Q-2 deploy + QR + cron          :q2, 2027-01-03, 1d
  section Frontend
  F-1 scaffold                    :f1, 2026-12-19, 2d
  F-2 Beranda                     :f2, after f1, 1d
  F-3 Petakan                     :f3, after f2, 2d
  F-5 Jadwalkan                   :f5, after f3, 1d
  F-4 Prioritaskan                :f4, after f5, 1d
  F-6 Baca                        :f6, 2026-12-29, 2d
  F-7 Lacak                       :f7, after f6, 2d
  F-8 Lapor                       :f8, after f7, 1d
  F-9 Lab                         :f9, 2027-01-02, 2d
  section Mutu
  Q-1 e2e + a11y + Lighthouse     :q1, 2027-01-03, 2d
  Q-3 uji 5 pengguna              :q3, 2027-01-04, 1d
  Pembekuan kode                  :milestone, m1, 2027-01-04, 0d
  Penyangga                       :buf, 2027-01-05, 1d
  Pengumpulan karya               :milestone, m2, 2027-01-06, 0d
```

**Catatan jadwal:** F-6 hingga F-9 berimpit dengan finalisasi poster. Bila hanya ada satu pengembang frontend, P1 di §6 dipotong lebih dulu, bukan P0.

## 4. Tonggak & gerbang

| Tonggak | Tanggal | Gerbang (harus benar) |
|---|---|---|
| M1 — Data siap | 23 Des | `temu_tb.json`, ONNX + paritas, Supabase + seed tersedia; semua lolos uji I-x |
| M2 — Dinkes lengkap | 28 Des | Petakan, Prioritaskan, Jadwalkan berjalan dengan data nyata; uji paritas *greedy* lulus |
| M3 — Lapangan lengkap | 2 Jan | Baca (ONNX di browser) dan Lacak (Supabase + cadangan) berjalan |
| M4 — Fitur beku | 3 Jan | Semua P0 selesai; P1 yang belum selesai dipotong |
| M5 — Rilis kandidat | 4 Jan | Kriteria penerimaan PRD §9 lulus; URL di poster |
| M6 — Kumpul | 6 Jan | — |

## 5. Definition of Done (setiap tugas F/I)

1. Sesuai ID fitur PRD dan alur dok. 04.
2. Setiap angka memakai `LabelAsal`; data sintetis memakai `PitaSimulasi`.
3. Responsif 360 / 768 / 1280 px; navigasi keyboard berfungsi.
4. Uji unit/paritas terkait lulus; tidak ada galat konsol.
5. Tidak ada kunci rahasia di repo; `.env.example` diperbarui bila ada variabel baru.
6. Mikrokopi Bahasa Indonesia sesuai dok. 03 §7.

## 6. Daftar potong (urutan dipotong bila terlambat)

1. D-13 Ringkasan kebijakan PDF
2. D-12 Fasilitas swasta sintetis (Lapor)
3. R-6 DAG & hipotesis di Lab (cukup tautan ke figur statis `tb_18`)
4. R-5 CEA interaktif (ganti gambar statis `tb_16`)
5. R-4 Skenario interaktif (ganti gambar statis `tb_15`)
6. Tur 2 menit (ganti dengan teks "Coba ini" di beranda)
7. D-11 Alur *bridging* + mock FHIR (sisakan daftar 8 provinsi)
8. F-10 Jadwal lintas peran (D-9, L-8)
9. D-5/D-6 Funnel dan saklar kawasan
10. L-7 Tata letak kader khusus ponsel (tetap responsif dasar)

**Tidak boleh dipotong:** semua P0, label asal, disclaimer CAD, mode cadangan, RLS.

## 7. Risiko pelaksanaan

| Risiko | Peluang | Dampak | Mitigasi | Pemicu tindakan |
|---|---|---|---|---|
| ONNX FP16 menurunkan AUC atau gagal di WASM | Rendah | Sedang | Pakai FP32 (45 MB) dengan unduhan malas; atau kuantisasi statis INT8 + kalibrasi 200 citra | Paritas gagal di I-3 |
| Inferensi > 2 s di laptop lemah | Sedang | Rendah | Resolusi tetap 224; WebGPU bila ada; tampilkan waktu inferensi apa adanya | Uji di laptop kelas bawah |
| Supabase dijeda atau kuota habis saat penjurian | Sedang | Sedang | Cron `ping_demo` mingguan; mode cadangan otomatis | Ping gagal |
| Angka app berbeda dari poster | Sedang | Tinggi | `cek_klaim.py` di build; satu sumber JSON | Build gagal |
| Waktu habis untuk poster | Tinggi | Tinggi | Pembekuan 4 Jan; daftar potong; P0 dulu | M2 terlambat > 1 hari |
| Juri membuka di ponsel jaringan lambat | Tinggi | Sedang | Beranda ringan (< 300 KB), ONNX hanya di Baca, galeri tetap jalan | LCP > 2,5 s |
| Penyalahgunaan RPC publik | Rendah | Rendah | Kuota per sesi, rem global, pembersihan 24 jam | Lonjakan baris |

## 8. Pembagian peran tim

| Peran | Tanggung jawab |
|---|---|
| Data/ML | I-1..I-5, Q-2; pemilik integritas angka dan model |
| Frontend | F-1..F-10, Q-1; pemilik pengalaman dan aksesibilitas |
| Desain/konten | Wordmark, mikrokopi, ilustrasi siluet, Q-3; sinkron dengan poster (QR, istilah, angka) |

Rapat singkat 15 menit setiap pagi. Papan tugas memakai ID di §2.

## 9. Setelah lomba: jalur pilot (ringkas)

Mengikuti dokumen 14 §7.2. Rinciannya:

| Fase | Waktu | Pekerjaan teknis utama (dari TRD §8 & dok. 05 §7) |
|---|---|---|
| 1. Persiapan | Feb–Apr 2027 | MoU Dinkes; DPIA; *ethical clearance*; akses SITB agregat; desain auth (OIDC) & RLS wilayah |
| 2. Pilot 2 kawasan | Mei 2027 – Apr 2028 | PWA offline-first; CAD berizin di *edge*; adaptor FHIR (outbox); studi validasi CAD lokal (≥ 139 kasus TB); modul Lapor dengan *bridging* nyata |
| 3. Perluasan provinsi | 2028–2029 | ETL terjadwal; registry model & pemantauan *drift*; integrasi RKA Dinkes |
| 4. Nasional | 2029–2030 | Bagian dari ekosistem SATUSEHAT/SITB |

## 10. Langkah berikut segera (hari ini – besok)

1. Buat proyek Supabase (free tier), catat URL & anon key di `.env.local` (jangan di-commit).
2. Jalankan I-1 dan I-3 (paling berisiko teknis) sebelum frontend menyentuh data.
3. F-1 *scaffold* berjalan paralel dengan memakai `temu_tb.json` versi sementara.
