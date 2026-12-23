# Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada
`Universitas Airlangga`  
`“Niche”` *(Ketua: Faiz Iqbal I’tishom · Anggota: Quinnaira Aqila Afza Azwa)*

**Tema** : *Indonesia in Data: Towards Inclusive and Sustainable National Development* (*ATLAS — Art That Lets Analysis Speak*)  
**Subtema** : Ketimpangan Sosial (*Social Inequality*)  
**Target SDGs** : **SDG 3** (Target 3.3: Akhiri Epidemi TB · Target 3.8: Cakupan Kesehatan Semesta) · **SDG 10** (Target 10.2: Inklusi & Pemerataan Akses)  
**Judul** : **YANG TAK TERHITUNG: Membedah Dua Jenis Kasus TB yang Hilang di Indonesia & Mengarahkan Orkestrasi Skrining Berbasis Data Menuju 2030**  
**Versi Blueprint** : **v2.1 (Warm Pulmonology Editorial · Sinkron Penuh Pemodelan 4 Lapisan v2, 50 Klaim, 68 Parameter & Prototipe Hidup `prototype-tb` v2.0)**

---

## Research Questions
1. Seberapa lebar celah kasus TB yang hilang di Indonesia hari ini—dan mengapa penemuan kasus saja tidak cukup mencapai target eliminasi Perpres No. 67/2021 pada 2030 tanpa retensi OAT 6 bulan dan TPT 3HP?
2. Mengapa kasus hilang tidak mengikuti kemiskinan di tingkat provinsi, sedangkan **keterpencilan geografis** memukul tajam **keberhasilan pengobatan (TSR)**—dan bagaimana 38 provinsi (termasuk koreksi 4 DOB Papua 2022) terpecah menjadi **6 Segmen Paket Intervensi MATCH**?
3. Bagaimana orkestrasi **TEMU·TB** (MILP Adil v2b lintas batas + target NNS + kapasitas TCM, triase **CAD-agnostic** bergerbang klinis WHO & OOD, retensi OAT 6 bulan + TPT 3HP, serta rekonsiliasi DPPM swasta) memaksimalkan temuan per rupiah sekaligus tetap jujur terhadap batasan statistik & domain shift AI?

---

## Bagian Infografis (A3 Portrait 3508×4961 px @ 300 DPI)
- **Zona I · Header & Hero Hook**: 13%
- **Zona II · Latar Belakang (Masa Lalu → 2030)**: 17%
- **Zona III · Pembahasan (Atlas Ketimpangan, 2 Plot Twist, Geografi TSR & 6 Segmen MATCH)**: 33%
- **Zona IV · Orkestrator TEMU·TB v2, Bukti 4 Lapisan Model, Tangkapan Layar Hidup & Batasan Jujur**: 37%

> **Tagline Inti v2.1**: *"Temukan yang hilang, kawal hingga tuntas 6 bulan, dan rekonsiliasi yang tak terlapor — orkestrator CAD-agnostic berbasis data untuk tiap jenis kehilangan."*

---

## Isi Infografis (Terkunci 50 Klaim di `CLAIMS_REGISTER_TB.md`)

### Bagian I: Header & Hero Hook (13%)
- **Prelude**: Tahun 2024, Indonesia mencetak rekor penemuan **839 ribu kasus TB**—tertinggi sejak 2000. Namun di balik rekor itu, **±241 ribu orang per tahun** tetap tak tercatat, **±345 jiwa meninggal setiap hari** (126 ribu/tahun), dan hanya **2 dari 38 provinsi** mencapai target penemuan (TC) 90%.
- **KPI 1**: `±241 rb` kasus tak tercatat/tahun (rentang 66–391 rb; akumulasi `3,80 jt` 2015–2024 · `[HASIL HITUNG TIM]`).
- **KPI 2**: `±345 jiwa/hari` kematian TB (`126 rb/thn` · `[DATA RESMI]` WHO 2024).
- **KPI 3**: `2 / 38` provinsi capai TC 90% (TC nasional stagnan `79%`; stabilitas `ρ = +0,95` · `[DATA RESMI]` BPS 2025).
- **Visual**: Hero Blush–Coral (`#FDB3B6 → #D78993`) dengan **3D Paru-Paru Kaca-Koral** pop-out, piktogram 4-dari-5 tercatat vs 1-dari-5 tak terhitung, badge SDG 3.3/3.8 & 10.2, dan Nomor Tim.

---

### Bagian II: Latar Belakang — 25 Tahun Celah & Realitas 2030 (17%)
- **G1 (`G1_celah_25thn_jalan2030.png`)**: 25 tahun estimasi vs notifikasi WHO (2000–2024) + jurang eliminasi 2030: target Perpres 67/2021 (**65/100rb**) menuntut turun **−25,6%/thn**, sedangkan tren 2015–2024 naik **+1,8%/thn** (proyeksi 2030: `365/100rb`, $P(\text{capai}) \approx 0$).
- **G2 (`G2_strip_38prov_target90.png`)**: 38 provinsi terurut TC 2025 — **95% provinsi (36/38)** gagal target 90% (`Papua Pegunungan 41%` terendah; `Bengkulu 48%`; `Kepri 50%`; `Kaltim 52%`; hanya `Jabar 97%` & `Banten 112%*`).

---

### Bagian III: Pembahasan — Atlas, Dua Plot Twist, Keterpencilan & 6 Segmen MATCH (33%)
- **G3 (`G3_peta_atlas_montecarlo.png`)**: Atlas porsi hilang 38 provinsi (BPS 2025), klaster LISA Jawa lolos BH-FDR, Theil antar-3 wilayah **46%** (H1 Holm `p = 0,034`), pin 8 provinsi celah pelaporan, dan uji ketahanan penyebut **20.000 Monte Carlo** (`Jatim & Jateng P(Top-5) ≥ 99%`).
- **G4 (`G4_paradoks_kaya_tapi_hilang.png`)**: Plot Twist #1 — Tidak ada asosiasi terdeteksi antara kemiskinan (`ρ = −0,11`) / IPM (`ρ = −0,03`) dengan TC di tingkat provinsi; **9 provinsi kaya tapi hilang** (`Kepri 80,5/50%`, `Kaltim 79,4/52%`) beririsan erat dengan **7 provinsi ber-PAF DM tinggi** (pintu skrining Prolanis/CKG/Permenaker 13/2022).
- **G5 (`G5_dua_jenis_kasus_hilang.png`)**: Plot Twist #2 — Triangulasi SAE Fay–Herriot SKI 2023 vs notifikasi (`rasio nasional 1,06`) memisahkan **8 provinsi Celah Pelaporan** (butuh audit rekonsiliasi DPPM & bridging SATUSEHAT–SITB) dari **22 provinsi Celah Penemuan** (butuh skrining aktif rontgen + CAD).
- **Kaskade Kontras & Temuan Keterpencilan Geografis (Model 1 v2)**:
  - `G5b_kaskade_3kontras.png`: Nasional `79 → 67` sembuh vs Kepri `50 → 41` vs Papua Pegunungan `41 → 23`.
  - **Temuan kunci kausal geografi (`K-37`)**: Korelasi keterpencilan geografis terhadap penemuan (TC) hanya **`ρ = −0,19`**, tetapi terhadap **keberhasilan pengobatan (TSR)** mencapai **`ρ = −0,56`**! Wilayah 3T jauh lebih terpukul di retensi OAT 6 bulan.
  - **6 Segmen Paket Intervensi MATCH & Koreksi DOB Papua 2022 (`K-38`)**: 4 provinsi DOB Papua 2022 tidak lagi mewarisi rasio pelaporan induk 2022. Distribusi 38 prov: **A · Pelaporan Swasta/DPPM (7)** · **B · Retensi OAT/TSR <85% (7)** · **C · Penemuan Aktif NNS (16)** · **D · Industri & Pekerja (5)** · **E · Dua Celah Ekstrem 3T Papua Pegunungan (1)** · **F · Pertahankan & Audit Klinis (2)**.

---

### Bagian IV: Orkestrator TEMU·TB v2, Bukti 4 Lapisan & Batasan Jujur (37%)
- **Arsitektur 4 Kata Kerja T·E·M·U (`CAD-AGNOSTIC · 0 HP PASIEN · SITB/SATUSEHAT`)**:
  - **T · Telusuri (`Petakan`)**: Peta 38 prov 6 Segmen MATCH, koreksi DOB Papua 2022, & Monte Carlo 20k.
  - **E · Evaluasi (`Prioritaskan & Jadwalkan`)**: Koreksi gravitasi lintas batas 6 kota Jateng + **MILP Adil v2b** (bauran NNS + batas TCM harian + lantai ekuitas 7/7 kab Bayes).
  - **M · Mobilisasi & Lapor (`Baca & Lapor`)**: Triase **CAD-agnostic** (kompatibel **TBScreen.AI UGM** / CAD4TB) dengan gerbang klinis WHO (`usia ≥15`, peringatan riwayat TB, 3-zona) + cek OOD browser (`AUROC 0,9972`) + audit rekonsiliasi **BPJS/OAT vs SITB** (30 faskes swasta: `343` selisih).
  - **U · Ukur Tuntas (`Lacak`)**: Kaskade penuh **6 bulan OAT**, skor risiko putus obat **Cox PH LTFU** (`AUROC 0,71–0,77`; Top-30% menangkap `54–58%` LTFU; Papua 3T TSR `55,1% → 67,5%` +PMO), dan pemicu **TPT 3HP** kontak serumah (`4.175` tuntas 3HP/thn di Jateng).
- **Bukti 4 Lapisan Model (`G6` & `G7` v2 — `[SIMULASI]` & `[PROTOTIPE]`)**:
  - **`G6` — Optimasi MILP Adil v2b & Koreksi Gravitasi Jateng (`K-43..K-46`)**: Realokasi surplus 6 kota mengangkat `Kab. Semarang` `55,4% → 86,6%`, sementara `Kab. Klaten` tetap `35,7%` (tertinggal nyata). Pada `4 unit × 220 hr = 880 hari-unit` (`Rp19,2 M`), **MILP Adil v2b** menemukan **`2.602` kasus** (`Rp7,38 jt/kasus`; **`3,90×`** proporsional umum `668 kasus / Rp28,8 jt`; **`1,85×`** uplift NNS vs MILP v2c umum `1.408 kasus`), menjangkau **7/7 kab tertinggal Bayes** (maks `140 hr/kab`) dengan ***Price of Fairness* hanya `2,26%`** vs MILP v2a (`2.663` kasus).
  - **`G7` — CAD-Agnostic Lapangan, Validasi Eksternal 3 Negara & Transmisi v2 (`K-40..K-42, K-47..K-49`)**:
    - Uji eksternal *zero-leakage* 3 negara (`n=576`: AS `0,654`, Tiongkok `0,777`, India `0,570`) menurunkan AUC model demo ONNX dari `0,998` ke **`0,684`**; diagnostik *shortcut learning* (border+kecerahan saja) mencapai `AUC 0,717` — membuktikan perlunya posisi **CAD-agnostic** dan kalibrasi lokal.
    - Pada profil lapangan (per 150 orang): WHO `AUC 0,90` → **`45,4`** tes TCM (`TBScreen.AI UGM` → **`32,9`** tes; mode **3-Zona** `23,3` langsung TCM, hemat **`72–82%`** baca dokter; subgrup riwayat TB lama melonjak ke **`114,2`** tes → wajib baca dokter).
    - **Model Transmisi v2 Berstruktur Risiko** (prevalensi laten realistis **`30,0%`**, 18% risiko tinggi menyumbang `34,1%` insidensi): `S1` (CDR 90% saja) mencegah `559 rb` kematian → `S2` (+TSR 90%) **`753 rb`** (**`+194 rb` jiwa ekstra dari retensi OAT!**) → `S3` (+TPT 3HP) **`867 rb`** (insidensi `138/100k`) → `S4` (+kendali DM/rokok) **`883 rb`** (`132/100k`), masih di atas target `65/100k` tanpa terobosan vaksin/TPT massal.
- **Prototipe Hidup & Lampiran Audit**: Tangkapan layar nyata `prototype-tb` v2.0 (Dinkes *Petakan 6 Segmen MATCH* & Lapangan *Baca WHO Gates + 3-Zona + OOD*) + QR Code menuju aplikasi 2 peran operasional (`Dinkes`, `Lapangan`) dan **1 halaman Lampiran & Audit Data (`50 klaim`, `68 parameter`, `REPRO_TB_V2.json`)**.

---

## Ringkasan Register Klaim Tambahan v2 (`K-37..K-50`)

Lihat rincian lengkap 50 klaim di [CLAIMS_REGISTER_TB.md](../01_Riset_dan_Uji_GoNoGo/CLAIMS_REGISTER_TB.md) dan sidik reproduksibilitas di [REPRO_TB_V2.json](../01_Riset_dan_Uji_GoNoGo/REPRO_TB_V2.json).
