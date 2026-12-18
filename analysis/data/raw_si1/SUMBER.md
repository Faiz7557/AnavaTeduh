# Sumber data SI-1 (lansia), diakses 19 Des 2026

Ekstraksi ulang: `python -P analysis/fetch_si1_lansia.py` (hasil ke `extracted/`). PDF tidak di-commit (`.gitignore`).

| File | Isi | Sumber / cara ambil |
|---|---|---|
| `../raw_gonogo/lansia/ski2023_dalam_angka.pdf` | Laporan SKI 2023 Dalam Angka (965 hlm) | BKPK Kemenkes, tautan Google Drive di halaman resmi badankebijakan.kemkes.go.id/ski-2023-dalam-angka/ |
| `../raw_gonogo/lansia/ski_barthel_prov_38.csv` | Tabel 8.17 Barthel per provinsi, label Papua dikoreksi | `analysis/gonogo/ekstrak_ski_barthel.py` |
| `extracted/ski_barthel_karakteristik.csv` | Tabel 8.18 Barthel menurut umur, JK, pendidikan, tempat tinggal, status ekonomi | SKI hlm indeks 352 |
| `extracted/ski_caregiver_nasional.csv` | Tabel 8.19 baris INDONESIA (perawat lansia tergantung berat/total) | SKI hlm indeks 353. Baris provinsi tidak dipakai (N<50, label Papua juga tergeser) |
| `extracted/ski_aktivitas_fisik_umur.csv` | Tabel 11.104 aktivitas fisik cukup/kurang menurut umur | SKI hlm indeks 545 |
| `extracted/ski_alasan_tidak_aktif_umur.csv` | Tabel 11.106 alasan tidak beraktivitas fisik menurut umur | SKI hlm indeks 547 |
| `bps/statistik_penduduk_lansia_2025.pdf` | BPS, Statistik Penduduk Lanjut Usia 2025 (Susenas Maret 2025), 286 hlm | Tombol "Unduh Publikasi" di bps.go.id/id/publication/2025/12/12/868d335b088dcddc3ddee052 |
| `extracted/bps_lansia_{tinggal,hp,internet,keluhan,kesakitan,pengeluaran}_prov_2025.csv` | Tabel 2.11, 3.8, 3.9, 4.9, 4.10, 6.13 per provinsi | PDF di atas. Kolom `_flag`=1: RSE 25–50% ("perlu kehati-hatian"). Kosong = NA (RSE>50%). Watermark diagonal dibuang saat ekstraksi |
| `bps/bps_lansia_pct_kabkota_2025.csv` → `extracted/...` | % lansia 514 kab/kota, SUPAS 2025 | BPS tabel Mjc3OCMy, tombol Unduh CSV |
| `bps/bps_lansia_sumber_uang_prov_2025.csv` → `extracted/...` | Sumber utama uang/barang lansia per provinsi 2025 | BPS tabel MjMxMiMx, tombol Unduh CSV |
| `bps/bps_lansia_aktivitas_prov_2025.csv` | Aktivitas utama lansia sebulan terakhir per provinsi 2025 (7 kolom terpilih) | BPS tabel MjMxMSMx. Disalin dari DOM tabel karena Chrome memblokir unduhan ganda. Sel kosong = NA/"—" |
| `bps/bps_penduduk_prov_umur_lansia_2026.csv` | Penduduk 60–64, 65–69, 70–74, 75+ per provinsi (agregat baris provinsi), 2026 | BPS tabel Mjc5MCMy (kab/kota × kelompok umur). Disalin dari DOM. **Total PAPUA (4,66 jt) dan PAPUA BARAT (1,24 jt) tidak cocok dengan BPS 2025 lain**, kemungkinan batas lama. Hanya proporsi umur di dalam 60+ yang dipakai |
| `who_gho/LIFE_00000000{31,33,34,35}_IDN.json` | Tabel hidup WHO Indonesia 2000–2023 (lx, nLx, Tx, ex) per umur & JK | WHO GHO OData API `ghoapi.azureedge.net/api/<kode>?$filter=SpatialDim eq 'IDN'` |
| `macro_context_si1.json` | Konstanta literatur & kebijakan (Cochrane, Otago, FAMILY, IFLS, STEADI, JKN, IFI) | Disalin dari laporan riset. Field `verifikasi` menandai CI yang belum dicek ulang |
