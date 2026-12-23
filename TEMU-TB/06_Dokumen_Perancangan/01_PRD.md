# 01 · PRD — Product Requirements Document TEMU-TB v2.0 (Demo Lomba + Jalur Pilot)

> Seri dokumen: [00 Statement of Intent v2](00_STATEMENT_OF_INTENT_V2.md) · **01 PRD v2.0** · [02 TRD](02_TRD.md) · [03 Design Brief](03_Design_Brief.md) · [04 App Flow](04_App_Flow.md) · [05 Backend Schema](05_Backend_Schema.md) · [06 Implementation Plan](06_Implementation_Plan.md)
> Dasar riset: `Knowledge Base/13_UJI_GO_NO_GO_TB.md`, `Knowledge Base/14_KURASI_LANJUTAN_TB.md`, pemodelan 4 lapisan `analysis/modeling_v2/model1..model4`, `CLAIMS_REGISTER_TB.md` (50 klaim), dan `REPRO_TB_V2.json`.
> Versi **2.0** · 22 Desember 2026 · Deadline karya KIS ANAVA #21: **6 Januari 2027**.

---

## 1. Ringkasan Produk

**TEMU-TB v2.0** adalah **Orkestrator Penemuan, Retensi, & Pelaporan TB End-to-End yang CAD-Agnostic dan Terhubung ke Ekosistem SITB/SATUSEHAT**. Produk ini menjawab empat pertanyaan operasional dengan bukti statistik dan pemodelan 4 lapisan:
1. **Di mana & apa jenis celahnya?** — Memetakan 38 provinsi (termasuk koreksi DOB Papua 2022) ke dalam **6 Segmen Paket Intervensi MATCH (A–F)**, memisahkan celah penemuan (TC), celah pelaporan (DPPM), dan celah retensi pengobatan 6 bulan (TSR).
2. **Ke mana unit rontgen keliling dikirim agar adil & maksimal?** — Mengoreksi artefak rujukan lintas batas 6 kota surplus Jateng (model gravitasi) lalu mengoptimalkan penjadwalan lewat **MILP Adil v2b** dengan kolam sasaran NNS terbatas (Kontak Serumah, DM/Prolanis, Industri, Komunitas Umum), batas mesin TCM harian, dan lantai ekuitas 7/7 kab tertinggal Bayes (*Price of Fairness* hanya `2,26%`).
3. **Siapa yang harus dites TCM hari ini tanpa membuat lab jebol?** — Menyediakan orkestrasi triase **CAD-agnostic** (kompatibel dengan **TBScreen.AI UGM**, CAD4TB/qXR, atau standar WHO `AUC 0,90`), dilengkapi gerbang klinis WHO (usia `<15` ke jalur klinis anak, riwayat TB lama ditandai risiko fibrosis), keputusan **3-zona** (hemat 72–82% baca dokter), serta gerbang kualitas/OOD citra di browser (`AUROC 0,9972`) sebelum inferensi ONNX demo.
4. **Siapa yang berisiko hilang dari rantai OAT 6 bulan, TPT kontak, & pelaporan swasta?** — Memperluas pelacakan hingga **retensi OAT 6 bulan** dengan skor risiko LTFU berbasis Cox PH Weibull (Jateng & simulasi **Papua Pegunungan 3T**), pemicu **TPT 3HP** kontak serumah, serta audit rekonsiliasi **klaim BPJS/OAT vs SITB** untuk fasilitas swasta (DPPM).

| Wujud | Tujuan | Pengguna nyata | Data |
|---|---|---|---|
| **Demo lomba v2** (dibangun sekarang; *single source of truth* untuk Poster A3) | Membuktikan alur orkestrasi end-to-end berbasis 4 lapisan model & 50 klaim terverifikasi; diakses juri lewat QR | Juri, tim | Agregat resmi (BPS 2024–2025, WHO 2024, SKI 2023, Profil Kesehatan, Portal Data Jateng) + keluaran pemodelan v2 + **data individu sintetis `[SIMULASI]`** + model CAD demo TBX11K + validasi eksternal 3 negara `[PROTOTIPE]` |
| **Pilot** (2027–2028, dirancang) | Operasional lintas Dinkes, Puskesmas, RS/Klinik swasta | Dinkes, puskesmas, radiografer, kader | Bridging SITB/SATUSEHAT/CKG, rontgen nyata, mesin CAD tervalidasi lokal (mis. TBScreen.AI UGM / CAD4TB) |

---

## 2. Masalah & Bukti Utama (Terkunci 50 Klaim)

| Bukti | Angka | Label | Sumber / Klaim |
|---|---|---|---|
| Kasus tidak ternotifikasi 2024 | ±241 ribu (`66–391 ribu`) | `[HASIL HITUNG TIM]` | WHO + hitung tim (`K-02`) |
| Provinsi mencapai TC 90% (2025) | `2 dari 38` | `[DATA RESMI]` | BPS 2025 (`K-05`) |
| Keterpencilan geografis memukul TSR, bukan TC | `rho(TSR) = -0,56` vs `rho(TC) = -0,19` | `[HASIL HITUNG TIM]` | Model 1 v2 (`K-37`) |
| Paket MATCH 38 prov (koreksi DOB Papua) | `A:7, B:7, C:16, D:5, E:1 (Papua Peg.), F:2` | `[HASIL HITUNG TIM]` | Model 1 v2 (`K-38`) |
| Transmisi v2 berstruktur risiko (laten 30%) | S1 (CDR 90%) cegah `559 rb` kematian → S2 (+TSR 90%) `753 rb` → S4 (+TPT+risiko) `883 rb` | `[SIMULASI]` | Model 1 v2 (`K-40..K-42`) |
| Koreksi gravitasi lintas batas Jateng | Kab. Semarang `55,4% → 86,6%`; Kab. Klaten tetap `35,7%` (nyata tertinggal) | `[SIMULASI]` | Model 2 v2 (`K-43`) |
| MILP Adil v2b vs Proporsional Umum | `2.602` kasus (`Rp7,38 jt/kasus`, **3,90×**), 7/7 kab Bayes, *Price of Fairness* `2,26%`, uplift NNS `1,85×` | `[SIMULASI]` | Model 2 v2 (`K-44..K-46`) |
| Domain shift & shortcut learning CAD demo | AUC turun `0,998` (TBX11K) → `0,684` (3 negara, `n=576`); border+kecerahan saja `AUC 0,717` | `[PROTOTIPE]` / `[HASIL HITUNG TIM]` | Model 3 v2 (`K-47..K-48`) |
| Simulator CAD-agnostic lapangan (per 150 org) | WHO `AUC 0,90` → `45,4` tes TCM; `TBScreen.AI UGM` → `32,9` tes; Riwayat TB lama → `114,2` tes | `[SIMULASI]` | Model 3 v2 (`K-49`) |
| Retensi OAT 6 bln (Cox PH) & TPT 3HP | AUROC `0,71–0,77`; Top-30% tangkap `54–58%` LTFU; Papua TSR `55,1% → 67,5%` (+PMO); `4.175` tuntas 3HP | `[SIMULASI]` | Model 4 v2 (`K-50`) |

---

## 3. Tujuan & Ukuran Keberhasilan

| ID | Tujuan | Metrik Keberhasilan |
|---|---|---|
| G1 | Juri memahami alur hulu-hilir (peta celah MATCH → jadwal adil MILP+NNS → triase CAD-agnostic → lacak OAT 6 bln & TPT → rekonsiliasi DPPM) dalam < 2 menit | Navigasi bersih 2 peran operasional (`Dinkes`, `Lapangan`) + Beranda + 1 halaman Lampiran Audit |
| G2 | 100% kejujuran & ketertelusuran angka | Setiap angka (termasuk visual 3D) memiliki `LabelAsal` dan lulus `cek_klaim.py` (50 klaim, SHA-256) + tes `label-coverage` |
| G3 | AI jujur & aman secara klinis | Gerbang OOD menolak citra non-CXR, gerbang klinis WHO memblokir CAD untuk usia `<15`, kalibrasi Platt aktif, simulator TCM memakai profil lapangan `AUC 0,90` / `TBScreen.AI` (bukan TBX11K) |
| G4 | Siap produksi & aksesibel | `vite build` lulus, Vitest + Playwright E2E + axe-core WCAG 2.2 AA tanpa pelanggaran kritis |

---

## 4. Pengguna & Arsitektur Navigasi (v2.0)

Navigasi utama disederhanakan menjadi **Beranda** + **2 Peran Operasional** + **1 Halaman Lampiran & Audit Data** di tautan header/footer:

| Jalur URL | Peran / Halaman | Modul / Isi |
|---|---|---|
| `?peran=beranda` | **Beranda** | Hero 3D Paru-paru (bebas angka keras tak berlabel), 4 KPI nasional + sorotan 4 lapisan v2, CTA 2 peran operasional, Tur 2 menit (opsional) |
| `?peran=dinkes` | **Dinkes** (Pengambil Keputusan) | **Petakan** (38 prov + 6 Segmen MATCH + DOB Papua fix) · **Prioritaskan** (35 kab Bayes + gravitasi lintas batas + audit overdiagnosis `TC>100%`) · **Jadwalkan** (MILP Adil v2b + NNS target mix + batas TCM + *Price of Fairness*) · **Lapor** (Rekonsiliasi DPPM 30 faskes BPJS/OAT vs SITB + bridging SATUSEHAT) |
| `?peran=lapangan` | **Lapangan** (Puskesmas, Radiografer, Kader) | **Baca** (CAD-agnostic: profil WHO `0,90` / `TBScreen.AI UGM` / Lansia / Riwayat TB + gerbang klinis WHO + 3-zona + OOD gate browser + ONNX Platt + kirim ke Lacak) · **Lacak** (Kaskade penuh 6 bln + skor risiko LTFU + pemicu TPT 3HP + switcher **Papua Pegunungan 3T `[SIMULASI]`** & 35 kab Jateng) |
| `?peran=audit` (alias `?peran=lab`) | **Lampiran & Audit Data** (1 Halaman Tunggal) | Konsolidasi seluruh 7 bagian audit dalam 1 halaman berdaftar isi: Validasi Eksternal CAD 3 Negara & Shortcut · Transmisi v2 Berstruktur Risiko · CEA · Kausal Geografi & SAR-ML · Register 50 Klaim · 68 Parameter · Reproduksibilitas `REPRO_TB_V2.json` & Batasan Jujur |

---

## 5. Ruang Lingkup Fitur v2.0

### 5.1 Beranda
- **B-1**: Hero TB Catch sesuai [Design Brief v3.0](03_Design_Brief.md): paru anatomi HuBMAP di depan huruf raksasa, dua fakta provinsi ber-`LabelAsal`, satu dok kontrol. Tema terang atau gelap mengikuti perangkat pengguna.
- **B-2**: Empat KPI nasional + strip "4 Lapisan Orkestrasi v2" yang menautkan langsung ke modul Dinkes dan Lapangan.
- **B-3**: CTA utama ke **2 peran operasional (`Dinkes` & `Lapangan`)**, plus tautan sekunder ke **Lampiran & Audit Data** serta dialog **Tentang Data**.

### 5.2 Peran Dinkes
- **D-1 (Petakan)**: Peta 38 provinsi dengan lapisan **6 Segmen MATCH**, porsi hilang 2025, tipe celah (sudah memperbaiki bug DOB Papua Pegunungan → Segmen E), tipologi, dan LISA FDR. Panel provinsi otomatis menampilkan **Kartu Paket Intervensi MATCH**, status DOB 2022, serta wawasan keterpencilan (`rho TSR -0,56` vs `rho TC -0,19`).
- **D-2 (Prioritaskan)**: Tabel & funnel plot 35 kab/kota Jateng dengan saklar **Koreksi Lintas Batas (Model Gravitasi 6 Kota Surplus)** & kawasan Solo Raya, menampilkan perubahan nyata (`Kab. Semarang 55,4% → 86,6%`, `Kab. Klaten tetap 35,7%`), indikator **Audit Overdiagnosis Klinis (`TC > 100%`)**, serta tombol langsung mengirim konfigurasi koreksi lintas batas ke `Jadwalkan`.
- **D-3 (Jadwalkan)**: Pengganti slider abstrak `ε` menjadi **Kontrol Bauran Sasaran NNS Operasional** (*Preset MILP Adil v2b*, *Kontak & DM Intensif*, *Kawasan Industri Permenaker 13/2022*, *Komunitas Umum*), saklar **Lantai Ekuitas 7 Kab Bayes** & **Koreksi Lintas Batas + Batas Lab TCM**, tabel perbandingan 6 strategi (`Proporsional Umum` vs `Greedy v1` vs `MILP v2a/v2b/v2c`), kartu *Price of Fairness (`2,26%`)* dan *Uplift NNS (`1,85×`)*, serta simpan jadwal ke sesi/Lapangan.
- **D-4 (Lapor)**: Fokus pada celah tersisa pasca-SATUSEHAT/CKG (`8` provinsi celah pelaporan + `343` selisih rekonsiliasi di 30 faskes swasta sintetis). Tabel **Audit Rekonsiliasi BPJS/OAT vs SITB** interaktif (filter prioritas kritis, jenis RS Swasta/Klinik/DPM, status koneksi SATUSEHAT, dan laju rujukan balik Puskesmas).

### 5.3 Peran Lapangan
- **L-1 (Baca — CAD-Agnostic & Gerbang Klinis WHO)**:
  - Pemilih profil mesin/subgrup lapangan (`Standar WHO AUC 0,90`, `TBScreen.AI UGM AUC 0,929`, `Lansia ≥60`, `Riwayat TB Lama`) untuk simulasi kapasitas TCM harian (`45,4` / `32,9` / `64,7` / `114,2` tes per 150 orang) + simulasi **Triase 3-Zona** (`Rendah` / `Zona Abu-Abu Baca Dokter` / `Langsung TCM`).
  - **Gerbang Klinis Pra-Triase WHO**: input usia (`<15 th` memblokir penggunaan CAD dan mengarahkan ke jalur klinis/skor TB anak), riwayat TB sebelumnya (memunculkan peringatan positif palsu fibrosis + wajib tinjauan dokter), dan status gejala (menyoroti TB subklinis asimtomatik).
  - **Gerbang Kualitas & OOD Browser (Canvas 2D)**: mengecek 7 fitur citra (saturasi warna, kontras, rentang dinamis, entropi, simetri bilateral, kepadatan tepi, klip putih) sebelum inferensi ONNX berjalan, mencegah foto non-CXR/buram diproses sembarangan.
  - **Skor Kalibrasi Platt** ditampilkan bersama skor mentah TBX11K + tombol **"Kirim ke Antrean Lacak"** agar hasil triase langsung mengalir ke tab `Lacak` pada sesi aktif.
- **L-2 (Lacak — Retensi OAT 6 Bulan, TPT 3HP & Papua 3T)**:
  - Switcher wilayah mencakup **35 kab/kota Jateng** dan **Papua Pegunungan 3T `[SIMULASI]`** (TC 41%, TSR 56%).
  - Kaskade penuh 6 tahap: `Disaring → Abnormal → Dites TCM → TCM+ → Mulai OAT → Tuntas OAT 6 Bln` (+ kurva retensi Kaplan–Meier bulanan baseline vs +PMO terarah).
  - Antrean prioritas lintas 4 status (`Tertunda TCM`, `Tertunda OAT`, `Risiko Putus OAT`, `Kontak Layak TPT`) berperingkat **Skor Risiko LTFU (`Tinggi / Sedang / Rendah`)** berdasarkan 7 prediktor `aHR`, termasuk pasien hasil handoff langsung dari `Baca`.
  - Panel **Kaskade Investigasi Kontak & TPT 3HP** yang otomatis memisahkan anak `<15 th` (jalur klinis) dan dewasa `≥15 th` (jalur CXR) saat kasus `TCM+` terkonfirmasi.

### 5.4 Lampiran & Audit Data (1 Halaman Tunggal)
Mengonsolidasikan seluruh 7 tab Lab lama ditambah temuan v2 dalam satu dokumen web terstruktur dengan navigasi lompat-seksi (anchor TOC):
1. Validasi Eksternal CAD 3 Negara (`n=576`), *Shortcut Learning* (`AUC 0,717`), Kalibrasi Platt & OOD Gate.
2. Skenario Transmisi v2 Berstruktur Risiko (SQ/S1–S4 + PSA P5–P95) & Efektivitas Biaya (CEA).
3. Kausalitas Geografi (`rho TSR -0,56`), SAR-ML 38 Provinsi, & Register 16 Hipotesis (FDR).
4. Perbandingan Strategi Alokasi MILP v2 & Kurva Survival LTFU 6 Bulan.
5. Register 50 Klaim interaktif & Tabel 68 Parameter Literatur.
6. Batasan Jujur (*Tidak Boleh Diklaim v1+v2*) & Unduh Manifes `REPRO_TB_V2.json`.

---

## 6. Kriteria Penerimaan Rilis Demo v2.0

- [ ] `npm run export-data` (memanggil `cek_klaim.py`) lulus 50 klaim & 68 parameter, `temu_tb.json < 400 KB`, 0 `NaN`/`Inf`.
- [ ] `npm run build` (`tsc -b && vite build`) exit `0` tanpa error tipe maupun import rusak.
- [ ] Navigasi utama bersih (Beranda, Dinkes, Lapangan) + Lampiran Audit tunggal di header/footer (`?peran=audit` dan alias `?peran=lab`).
- [ ] 0 angka tanpa `LabelAsal` (termasuk di `HeroLungs3D`), diverifikasi Vitest (`label-coverage`, `roc`, `alokasi`).
- [ ] Playwright E2E lulus mencakup alur: Beranda → Dinkes (Papua Pegunungan Segmen E, Prioritaskan gravitasi, Jadwalkan MILP+NNS, Lapor DPPM) → Lapangan (Baca gerbang klinis `<15`, profil `AUC 0,90` ~45 tes TCM, handoff ke Lacak, switcher Papua 3T + TPT 3HP) → Lampiran Audit Data + axe-core WCAG 2.2 AA bersih.
