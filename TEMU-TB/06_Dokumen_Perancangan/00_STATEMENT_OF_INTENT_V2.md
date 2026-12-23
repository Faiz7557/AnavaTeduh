# 00 · Statement of Intent — TEMU-TB v2.0 (Hasil Penyelarasan & Riset Mendalam)

> Tanggal penguncian: **22 Desember 2026**
> Target submisi KIS ANAVA #21 FMIPA UGM: **6 Januari 2027 (22:00 WIB)** · Final luring: **31 Januari 2027**
> Dokumen acuan ilmiah: [CLAIMS_REGISTER_TB.md](../01_Riset_dan_Uji_GoNoGo/CLAIMS_REGISTER_TB.md) (50 klaim) · [REPRO_TB_V2.json](../01_Riset_dan_Uji_GoNoGo/REPRO_TB_V2.json)

---

## 1. Tujuan & Posisi Produk

**TEMU-TB v2.0** dirombak dengan pola pikir **product-first** menjadi **Orkestrator Penemuan, Retensi, & Pelaporan TB End-to-End yang CAD-Agnostic dan Terhubung ke Ekosistem SITB/SATUSEHAT**.

Alih-alih bersaing membangun mesin AI klinis baru melawan mesin yang sudah divalidasi lokal seperti **TBScreen.AI** (FK-KMK & DIKE FMIPA UGM) atau CAD4TB/qXR, TEMU-TB mengisi celah orkestrasi hulu-hilir di atas mesin CAD mana pun:
1. **Memetakan** jenis kehilangan di 38 provinsi (koreksi DOB Papua 2022 + 6 Segmen Paket Intervensi MATCH A–F + bukti keterpencilan geografis lebih kuat memukul TSR `rho = -0,56` ketimbang TC `rho = -0,19`).
2. **Memprioritaskan & Menjadwalkan** unit rontgen keliling secara adil dan terbatasi kapasitas nyata (realokasi gravitasi lintas batas 6 kota surplus Jateng + MILP Adil v2b dengan kolam NNS 4 strata + batas TCM harian + lantai ekuitas 7/7 kab tertinggal Bayes, *Price of Fairness* hanya `2,26%`).
3. **Membaca & Menyaring (CAD-Agnostic)** dengan gerbang klinis WHO (usia `<15` diarahkan ke jalur klinis anak, riwayat TB lama ditandai risiko fibrosis, triase 3-zona baca dokter), profil ROC lapangan (`AUC 0,90` ~45 tes TCM/150; `TBScreen.AI UGM` ~33 tes TCM/150), kalibrasi Platt, dan gerbang kualitas/OOD di browser (`AUROC 0,9972`) — plus handoff langsung ke antrean `Lacak`.
4. **Melacak Retensi 6 Bulan & TPT** hingga tuntas OAT (skor risiko LTFU berbasis Cox PH Weibull 7 prediktor `aHR`, pemicu investigasi kontak & TPT 3HP, serta switcher **Papua Pegunungan 3T `[SIMULASI]`** naast 35 kab/kota Jateng).
5. **Merekonsiliasi Pelaporan Swasta (DPPM)** pasca-bridging SATUSEHAT/CKG melalui audit selisih klaim BPJS/OAT vs notifikasi SITB pada 30 fasilitas swasta sintetis.

Prototipe web v2 ini menjadi **sumber kebenaran tunggal (single source of truth)** bagi pembaruan PRD dan penyelarasan Poster A3 (daftar fitur maupun identitas visual **Warm Pulmonology: Blush–Oxblood–Wine**).

---

## 2. Arsitektur Navigasi & Pengguna

Navigasi utama diringkas menjadi **Beranda** + **2 peran operasional saja** (tanpa login untuk demo lomba):
- **Beranda** (`?peran=beranda`): narasi visual `HeroLungs3D` yang dibersihkan dari angka keras tanpa label asal, 4 KPI nasional + temuan kunci v2 bertanda `LabelAsal`, serta `Tur 2 menit` opsional.
- **Dinkes** (`?peran=dinkes`): `Petakan` · `Prioritaskan` · `Jadwalkan` · `Lapor`.
- **Lapangan** (`?peran=lapangan`): `Baca` · `Lacak`.
- **Lampiran & Audit Data** (`?peran=audit`, tautan kompatibel `?peran=lab`): **1 halaman tunggal** di tautan header/footer yang mengonsolidasikan seluruh 7 tab audit (Validasi CAD Eksternal & Shortcut, Skenario Transmisi v2 Berstruktur Risiko, CEA, Kausal Geografi & SAR-ML, Register 50 Klaim, 68 Parameter, dan Unduh Manifes `REPRO_TB_V2.json`).

---

## 3. Pipeline Berurutan Menuju 6 Januari 2027

1. **Fase 1 (Selesai — 22 Des 2026)**: Riset mendalam & pemodelan 4 lapisan (`model1`–`model4`), kunci 50 klaim + 68 parameter + `temu_tb.json` (166 KB) + `REPRO_TB_V2.json`.
2. **Fase 2 (Sedang Berjalan)**: Pembaruan PRD v2 dan perombakan penuh prototipe web `prototype-tb` + verifikasi build, unit test, E2E Playwright, dan aksesibilitas WCAG 2.2 AA.
3. **Fase 3 (Berikutnya)**: Penyelarasan Poster A3 (`03_Poster_A3_5_Desain` → 300 DPI), identitas visual Warm Pulmonology, blueprint, dan Deskripsi Karya (150–300 kata).

---

## 4. Di Luar Ruang Lingkup Demo (Out of Scope)

- Autentikasi Kemenkes OIDC / login pengguna nyata.
- Koneksi API langsung ke SATUSEHAT / SITB / SITRUST atau PACS DICOM rumah sakit.
- Aplikasi PWA offline-first penuh (Service Worker + sinkronisasi IndexedDB).
- Membangun mesin CAD klinis pengganti untuk menyaingi TBScreen.AI / CAD4TB, validasi klinis prospektif, atau pelatihan ulang multi-arsitektur berat sebelum deadline 6 Jan 2027 (masuk rancangan jalur Pilot 2027–2028 atau persiapan Final luring pasca-6 Jan).
