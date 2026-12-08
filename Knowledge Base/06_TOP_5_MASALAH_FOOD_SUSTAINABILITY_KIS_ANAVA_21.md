# 06 · Deep Research: Top 5 Masalah & Topik Terbaik Subtema *Food Sustainability* (KIS ANAVA #21)

> **Konteks Kompetisi**: Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA UGM  
> **Tema Karya**: *Indonesia in Data: Towards Inclusive and Sustainable National Development*  
> **Subtema**: ***Food Sustainability***  
> **Landasan Knowledge Base**: Disusun dengan mengunci seluruh aturan, rubrik, strategi juara, dan katalog data dari:
> - [01_KNOWLEDGE_BASE_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/01_KNOWLEDGE_BASE_KIS_ANAVA_21.md) — Rubrik (Visual 25%, Kebermanfaatan 25%, Tema 15%, Analisis Data 15%, Orisinalitas 10%, Deskripsi 10%) & Q&A 15 menit FMIPA UGM.
> - [02_pelajaran_sharing_session.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md) — *Problem > Solusi*, anti-ide pertama ChatGPT, target pengguna spesifik, 1 poin impactful, validasi masalah bukan solusi.
> - [03_pola_juara_repo.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/03_pola_juara_repo.md) — *Deterministic Engine* di jalur angka, "Buka Hitungannya", *Time-Machine Backtest / Policy Simulator*, kejujuran label asal angka, alur ≤ 4 kata kerja.
> - [04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md) — DNA Top 5 ANAVA #20 (*ATLAS* peta spasial + ≥2 metode statistik + *Data-to-Solution* + QR Code) dan **Zona Terlarang** anti-duplikasi.
> - [05_KATALOG_DATASET_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/05_KATALOG_DATASET_KIS_ANAVA_21.md) — 93 dataset resmi Indonesia (khususnya `F-1` s.d. `F-15`, `U-1` s.d. `U-16`, `C-5`, `S-2`).

---

## 1. Aturan Saring Strategis (*Guardrails* Khusus *Food Sustainability*)

Dari bedah [Top 5 ANAVA #20](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md#L11-L36), **3 dari 5 karya terbaik tahun lalu** berada di ranah pertanian/pangan darat (`#2 LAHANTARA`, `#4 DSS Padi–Iklim–IKP`, `#5 STATANI`, plus `#3 ALGAERIUM`). Karena itu, agar tetap unggul di **Orisinalitas (10%)**, **Analisis Data (15%)**, dan **Kebermanfaatan (25%)**, kelima topik yang lolos seleksi wajib memenuhi 5 pagar ketat:

1. **Zero Overlap dengan Top 5 ANAVA #20 & `ref-lomba`**: Tidak mengulang *smart agriculture* lahan sempit (`#2`), bioreaktor alga (`#3`), DSS produktivitas padi vs iklim vs IKP (`#4`), maupun aplikasi cuaca/jadwal tanam (`#5`).
2. **Wajib Punya Paradoks Data Indonesia (*Non-Cliché*)**: Membuka kontradiksi tajam yang tersembunyi di balik angka rata-rata nasional — bukan fakta umum yang muncul di jawaban pertama AI.
3. **100% *Full Digital Prototype* (Webapp / Interactive Dashboard)**: Tanpa perangkat keras/IoT; dibangun ringan (Next.js/React/HTML statis di Vercel/GitHub Pages tanpa login & tanpa API key), langsung berjalan di atas **dataset asli Indonesia**, dan dapat dibuka juri lewat **QR Code** di kanvas A3.
4. **1 Hero, 1 Kalimat, Alur ≤ 4 Kata Kerja**: Menolak aplikasi *palugada* (5 fitur serba ada) dan menolak *chatbot* AI generik; fokus pada mesin analitik deterministik (*Optimizer / Simulator / Early Warning / Backtest*).
5. **Tahan Bantai Q&A 15 Menit Dosen Statistika FMIPA UGM**: Minimal 2–3 lapis metode statistik/AI/riset operasi yang tervalidasi (*out-of-sample*, uji asumsi, interval kepercayaan) dengan pemisahan label tegas: `[DATA RESMI]`, `[HASIL MODEL]`, dan `[SIMULASI/ASUMSI]`.

---

## 2. Ringkasan Eksekutif & Matriks Skoring Top 5 Masalah

Penilaian menggunakan **Matriks Filter Ide** ([04 §4.2](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md#L88-L96)) yang diperluas dengan kriteria urgensi & kelayakan prototipe full digital (skala 1–5 per kriteria, total maksimal **30,0**):

| Peringkat | Topik & Sudut Pandang Utama | Rantai Nilai Pangan | Urgensi & Tema | Paradoks & Anti-Klise | Data & Granularitas | Statistik, AI & DS | Prototipe Full Digital | Daya Visual *ATLAS* | **Total (/30)** |
| :---: |---|---| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **#1** | **"Kenyang Kalori, Lapar Gizi"**: Ketimpangan *Sub-National Cost of a Healthy Diet* (CoHD) di Balik Ilusi IKP & Kalibrasi Intervensi Gizi (BPNT/MBG) | Hilir · Keadilan Gizi | 5,0 | 5,0 | 5,0 | 5,0 | 5,0 | 4,5 | **29,5** |
| **#2** | **"Mahal di Meja Makan, Murah di Sawah"**: Transmisi Harga Asimetris (*Rockets & Feathers*), Penularan Inflasi *Volatile Food*, & Margin Distribusi | Tengah · Pasar & Logistik | 5,0 | 4,8 | 5,0 | 5,0 | 4,7 | 4,5 | **29,0** |
| **#3** | **"Gunungan Sampah Makanan di Tengah Kantong Rawan Pangan"**: *Spatial Mismatch* *Food Loss & Waste* (FLW), Emisi Metana TPA, & Hub Penyelamatan Pangan | Sirkular · Limbah & Iklim | 5,0 | 4,9 | 4,3 | 4,6 | 4,7 | 4,5 | **28,0** |
| **#4** | **"Raksasa Maritim yang Terjebak Karbohidrat"**: Paradoks *Blue Food*, Ketimpangan *Cold Storage*, Kesejahteraan Nelayan (NTN), & Defisit Protein Stunting | Biru · Protein Rendah Emisi | 4,6 | 5,0 | 4,6 | 4,4 | 4,5 | 4,4 | **27,5** |
| **#5** | **"Bom Waktu Demografi Produsen Pangan 2025–2045"**: Krisis Penuaan Petani (ST2023), Guremisasi 62%, Gender, & Tekanan Mandat Proteksi Lahan (LP2B 87%) | Hulu · Keberlanjutan Generasi | 4,9 | 3,8 | 4,5 | 4,6 | 4,4 | 4,3 | **26,5** |

---

## 3. Bedah Mendalam Top 5 Masalah & Blueprint Eksekusi

---

### PERINGKAT #1 — "Kenyang Kalori, Lapar Gizi": Paradoks Keterjangkauan Diet Bergizi (*Sub-National Cost of a Healthy Diet / CoHD*) di Balik Ilusi IKP & Kalibrasi Intervensi Gizi Daerah

> **Skor: 29,5 / 30 — Rekomendasi Utama #1 (Paling Seimbang di Urgensi, Metode Statistika/OR, Kebijakan Aktif 2025–2026, & Prototipe Full Digital)**

#### 1. Format 4 Kotak Ide ([02 I-8](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md#L26))
- **Target Pengguna Spesifik**: **Badan Pangan Nasional (Bapanas), Badan Gizi Nasional (BGN) / Pengelola SPPG (Program MBG), serta Dinas Ketahanan Pangan & Bappeda di 514 Kab/Kota** yang menyusun pagu bansos pangan (BPNT) dan menu/anggaran gizi daerah.
- **Paradoks Data Indonesia (*Hook*)**:
  - Di atas kertas, Indonesia tampak sangat aman: **IKP Nasional 2025 naik ke 73,00** (433 dari 514 kab/kota atau **84,24% berstatus "Tahan Pangan"**), skor **PPH Konsumsi 2025 mencapai 95,10**, dan prevalensi kelaparan (*PoU*) FAO turun menjadi **6,3%**.
  - **Namun realitas keterjangkauan gizinya berbanding terbalik**: laporan FAO SOFI mencatat sekitar **43,5% penduduk Indonesia (>120 juta jiwa)** **tidak mampu membeli diet bergizi seimbang** (*Cost of a Healthy Diet* ~US\$5 PPP/orang/hari). Studi WFP–Bappenas (*Fill the Nutrient Gap*) menemukan diet bergizi seimbang harganya **hampir 3× lebih mahal** dari diet sekadar kenyang kalori, dan di wilayah Indonesia Timur (NTT, Papua Barat, Maluku, Maluku Utara) **33%–50% penduduk** tidak sanggup menjangkaunya. Sementara itu, **stunting SSGI 2024 masih 19,8%** (NTT 37,0% vs Bali 8,6%; 50% beban absolut balita stunting di 6 provinsi padat).
  - **Akar Masalah**: Kebijakan pangan & pagu bantuan gizi (BPNT/MBG) yang berpatokan pada indikator agregat kalori atau standar biaya seragam nasional **gagal menangkap ketimpangan harga gizi lokal**, sehingga keluarga rentan terjebak "kenyang karbohidrat, lapar protein & mikronutrien".
- **Keterkaitan 3 Pilar Tema & SDGs**:
  - *Indonesia in Data*: Integrasi harga pasar riil 38 provinsi/kab-kota × standar gizi Indonesia (TKPI/PPH) × Susenas & SSGI.
  - *Inclusive*: Membuka ketimpangan akses gizi kelompok berpendapatan rendah serta jurang Jawa vs Indonesia Timur/3T.
  - *Sustainable*: Mencegah *hidden hunger* & stunting lintas generasi sekaligus mendorong menu lokal berkelanjutan (**SDG 2, SDG 3, SDG 10**).
- **Jarak Aman dari ANAVA #20**: 100% berbeda dari `#4` (yang membahas produktivitas padi & iklim di sisi pasokan kalori); topik ini justru **mengaudit kelemahan IKP dari sisi keterjangkauan gizi (*demand-side nutritional equity*)**.

#### 2. Inventaris Dataset Publik Resmi (Melimpah & Tier 1)
| Kode Katalog | Dataset & Sumber | Peran dalam Analisis |
|---|---|---|
| `F-1` | **IKP / FSVA 514 Kab/Kota** — Bapanas (`data.badanpangan.go.id`, `.xlsx`/`.csv`) | Membandingkan klaim "Tahan Pangan" (IKP) vs keterjangkauan gizi aktual (CoHD) |
| `F-2` & `F-3` | **Panel Harga Pangan Bapanas** & **PIHPS BI** (`bi.go.id/hargapangan`, `.xlsx`) | Harga pasar riil 20+ komoditas (beras, telur, ayam, daging, ikan, minyak, cabai, bawang, gula) lintas 38 provinsi/kota |
| `F-9` & **TKPI** | **Pola Pangan Harapan (PPH)** Bapanas + **Tabel Komposisi Pangan Indonesia (TKPI)** Kemenkes | Koefisien kandungan energi (kkal), protein (g), lemak, zat besi, vitamin per 100 g tiap komoditas untuk model optimasi |
| `F-13` & `U-5` | **Susenas Pengeluaran, Konsumsi Kalori/Protein & Garis Kemiskinan** — BPS (`.xlsx`/API) | Memodelkan distribusi pengeluaran makanan rumah tangga & ambang batas ketidakmampuan bayar per wilayah |
| `S-2` & `F-14` | **SSGI 2024 Stunting** Kemenkes + **FAOSTAT CoHD/PoU/FIES** (`.csv`) | Variabel validasi dampak gizi & benchmark internasional |
| `U-1`, `U-4`, `U-8` | **GeoJSON 38 Prov/514 Kab-Kota**, **Populasi**, & **IKK BPS** | Peta *ATLAS*, estimasi jumlah jiwa rentan gizi, dan faktor kemahalan wilayah |

#### 3. Pipeline Metode Statistik, AI & Data Science (Tahan Q&A FMIPA UGM)
1. **Linear Programming Optimization (*Sub-National Minimum-Cost Healthy Diet / Stigler-PPH Model*)**:
   - Menyelesaikan masalah optimasi deterministik per provinsi/kota (`SciPy linprog` / `PuLP`): meminimalkan total biaya harian $\min \sum_i p_{ir} x_{ir}$ dengan kendala pemenuhan minimal energi, protein, mikronutrien, dan proporsi kelompok pangan PPH berdasarkan harga lokal $p_{ir}$ → menghasilkan **Sub-National CoHD Index** yang 100% transparan dan bisa diaudit matematis.
2. **Parametric Income-Distribution Affordability Modeling**:
   - Menggunakan data rata-rata pengeluaran per kapita, garis kemiskinan, dan rasio Gini (Susenas) untuk memfitting distribusi *Log-Normal* pengeluaran pangan per wilayah, lalu menghitung **Nutrition Affordability Gap** (% & jumlah penduduk yang *unable to afford CoHD*).
3. **Spatial Econometrics (Moran's I, LISA & Spatial Lag/GWR Regression)**:
   - Membuktikan secara inferensial bahwa *CoHD Affordability Gap* menjelaskan disparitas **Stunting (SSGI)** dan **Skor PPH** secara lebih tajam dibanding skor IKP agregat, sembari menguji autokorelasi spasial & heteroskedastisitas.
4. **Monte Carlo Food-Inflation Stress Test (10.000 simulasi)**:
   - Mensimulasikan guncangan harga komoditas bergejolak (mis. kenaikan beras +15%, telur/ayam +20%) berdasarkan volatilitas historis PIHPS/Bapanas untuk menghitung **distribusi probabilistik tambahan penduduk jatuh rentan gizi** (dengan *95% Confidence Interval*).

#### 4. Blueprint Prototipe *Full Digital* (Webapp / Interactive Dashboard)
- **Konsep Hero**: ***NutriAtlas ID*** — *Atlas Keterjangkauan Gizi & Simulator Kalibrasi Pagu/Menu Pangan Lokal*.
- **Tagline 1 Kalimat**: *"Satu peta membongkar wilayah 'tahan pangan' yang gagal gizi, dan satu simulator menghitung menu bergizi termurah berbasis harga pasar daerah."*
- **Alur ≤ 4 Kata Kerja**: **`Hitung (CoHD Lokal) → Bongkar (Ilusi IKP) → Optimasi (Menu Substitusi) → Simulasi (Pagu & Inflasi)`**.
- **Fitur Inti (Tanpa Login, Statis di Vercel/GitHub Pages, 100% Deterministic Engine)**:
  1. **Peta Bivariat Interaktif 38 Provinsi / 514 Kab-Kota**: Mode perbandingan *IKP vs CoHD Affordability Gap vs Stunting* (langsung menyorot wilayah "Tahan di IKP, Kritis di Gizi").
  2. **"Buka Hitungannya" (*LP Basket Inspector*)**: Klik provinsi mana pun → tampilkan komposisi gram & harga keranjang gizi termurah hasil *Linear Programming* vs harga diet kalori saja (juri bisa memverifikasi perkaliannya sendiri!).
  3. **What-If Price Shock & Menu Substitution Simulator**: Slider kenaikan harga (beras/telur/daging) & tombol substitusi protein lokal (mis. ganti daging sapi/ayam dengan ikan lokal/tempe) → langsung menghitung perubahan biaya harian/porsi (untuk kalibrasi pagu MBG/BPNT) dan estimasi berapa ribu keluarga terselamatkan dari *unaffordable diet*.
- **Kekuatan Visual A3 (*ATLAS*)**: Peta Bivariat Indonesia di pusat atas + *Dumbbell Chart* (Biaya Diet Kalori vs Biaya Diet Bergizi per Provinsi) + *Fan Chart* Monte Carlo + Screenshot nyata UI *LP Basket & Simulator* di bawah + QR Code.

---

### PERINGKAT #2 — "Mahal di Meja Makan, Murah di Sawah": Paradoks Transmisi Harga Asimetris (*Rockets & Feathers*), Penularan Inflasi *Volatile Food*, & Ketimpangan Margin Distribusi Antarprovinsi

> **Skor: 29,0 / 30 — Runner-Up Terkuat (Surga Ekonometrika & Time-Series; Data Paling Granular & *High-Frequency*)**

#### 1. Format 4 Kotak Ide
- **Target Pengguna Spesifik**: **Tim Pengendalian Inflasi Daerah (TPID / Bank Indonesia Daerah), Direktorat Stabilisasi Pasokan & Harga Pangan (Bapanas), dan BUMD Pangan Daerah** yang mengeksekusi Fasilitasi Distribusi Pangan (FDP) dan Gerakan Pangan Murah (GPM).
- **Paradoks Data Indonesia (*Hook*)**:
  - Data PIHPS BI & Panel Harga Bapanas (2024–2025) mengungkap ketimpangan harga ekstrem: komoditas *volatile food* (cabai, bawang merah, beras, telur) di Maluku, Papua, dan wilayah kepulauan bisa **50%–100%+ lebih mahal** dibanding sentra Jawa/Bali-Nusra (Koefisien Variasi hortikultura sering menembus **25%–34%**).
  - **Paradoks Ganda (*Rockets & Feathers*)**: Saat harga di konsumen melambung tinggi, **kenaikan itu tidak proporsional masuk ke kantong petani** (margin terbesar terserap di lapisan perantara & biaya logistik), sedangkan saat panen raya harga *farmgate* jatuh paling cepat sementara harga eceran turun lambat. Akibatnya: **konsumen miskin tercekik inflasi pangan** (porsi belanja makanan >50–60%), dan **produsen kecil tetap rentan** (NTP/NTUP tertekan ongkos produksi).
  - **Akar Masalah**: Intervensi pasar (operasi pasar/FDP) masih bersifat **reaktif setelah harga meledak di pasar konsumen**, bukan berbasis peringatan dini penularan harga antarwilayah dan pemantauan *price spread* produsen–konsumen.
- **Keterkaitan 3 Pilar Tema & SDGs**:
  - *Indonesia in Data*: Membedah ratusan ribu titik data harga harian (2016–2026) lintas 38 provinsi dan pasar tradisional/modern.
  - *Inclusive*: Melindungi dua kelompok rentan sekaligus — **rumah tangga miskin konsumen** di luar Jawa/3T dan **petani produsen kecil** yang tergerus margin tengkulak.
  - *Sustainable*: Membangun sistem distribusi pangan nasional yang adil, efisien, dan stabil (**SDG 1, SDG 2.c, SDG 10**).
- **Jarak Aman dari ANAVA #20**: 0% overlap dengan semua Top 5 tahun lalu (tidak ada satu pun karya ANAVA #20 yang menyentuh ekonometrika harga pangan, transmisi margin, atau jaringan penularan inflasi).

#### 2. Inventaris Dataset Publik Resmi (Deret Waktu Terkaya!)
| Kode Katalog | Dataset & Sumber | Peran dalam Analisis |
|---|---|---|
| `F-3` | **PIHPS Nasional** — Bank Indonesia (`bi.go.id/hargapangan`, `.xlsx`) | Harga harian 10 komoditas strategis di pasar tradisional & modern, 38 provinsi/kota pasar (2016–2025/2026) |
| `F-2` | **Panel Harga Pangan (Produsen & Konsumen)** — Bapanas (`data.badanpangan.go.id`) | Menghitung *Producer–Consumer Price Spread* & *Farmer's Share* per komoditas dan provinsi |
| `F-7` | **NTP & NTUP Bulanan (Per Subsektor)** — BPS (`.xlsx`/API) | Mengukur transmisi gejolak harga terhadap kesejahteraan riil petani tanaman pangan & hortikultura |
| `F-12` | **Inflasi *Volatile Food* & IHK** — BPS (`.xlsx`/API) | Validasi kontribusi komoditas terhadap inflasi daerah |
| `F-5` & `U-8` | **KSA / Produksi Surplus–Defisit** & **IKK BPS** + **GeoJSON `U-1`** | Pemetaan kapasitas pasokan provinsi donor vs penerima serta proksi biaya logistik antarwilayah |

#### 3. Pipeline Metode Statistik, AI & Data Science
1. **Asymmetric Price Transmission — Error Correction Model (ECM / Threshold VECM)**:
   - Menguji hipotesis *Rockets & Feathers* antara harga produsen (Bapanas) dan harga konsumen (PIHPS/Bapanas) dengan uji kointegrasi Johansen/Engle-Granger dan uji Wald asimetri ($\beta^+ \neq \beta^-$) → membuktikan secara statistik komoditas & provinsi mana yang mengalami ketimpangan transmisi terparah!
2. **Spatial Price Contagion Network (Granger Causality / Cross-Correlation Lag Graph)**:
   - Membangun graf berarah antar-38 provinsi untuk menemukan **provinsi pemicu (*shock originators*)** dan *lead time* (1–4 minggu) penularan lonjakan harga dari sentra produksi/pasar induk ke provinsi defisit.
3. **Forecasting & Early Warning Anomaly Detection (SARIMAX / LightGBM + Conformal Prediction Intervals)**:
   - Memprediksi lonjakan harga 2–4 minggu ke depan dengan batas ketidakpastian terkalibrasi (*Conformal Prediction*, *zero data leakage* via *rolling-origin backtest*).
   - **Historical Backtest 2023–2025** (meniru senjata Juara 1 CALIBER): membuktikan berapa minggu lebih awal sistem mampu membunyikan alarm pada krisis harga beras/cabai/bawang 2024–2025 dibanding ambang HAP/HET!
4. **Minimum-Cost Inter-Regional Food Flow Optimization (Transportation Linear Programming)**:
   - Mengoptimalkan pasangan rute Fasilitasi Distribusi Pangan (FDP) dari provinsi surplus (harga *farmgate* rendah) ke provinsi defisit (alarm harga merah) dengan mempertimbangkan jarak & IKK.

#### 4. Blueprint Prototipe *Full Digital* (Webapp / Interactive Dashboard)
- **Konsep Hero**: ***PanganFlow ID*** — *Peringatan Dini Transmisi Harga & Simulator Rute Distribusi Antarprovinsi*.
- **Tagline 1 Kalimat**: *"Deteksi lonjakan harga pangan 2–4 minggu sebelum meledak, dan arahkan distribusi langsung dari sentra surplus termurah."*
- **Alur ≤ 4 Kata Kerja**: **`Deteksi (Anomali & Margin) → Lacak (Jalur Penularan) → Rancang (Rute Surplus-Defisit) → Uji Balik (Backtest TPID)`**.
- **Fitur Inti**:
  1. **Peta Aliran & Penularan Harga (*Contagion Flow Map*)**: Menampilkan 38 provinsi (status surplus/defisit, *farmer's share* %, dan panah jalur penularan harga).
  2. ***Time-Machine Backtest* (2023–2025)**: Pilih krisis harga historis (mis. lonjakan beras Q1 2024 atau cabai akhir 2024/2025) → putar ulang untuk melihat kapan alarm dini berbunyi sebelum harga tembus HET.
  3. **Simulator Subsidi Ongkos Angkut (FDP)**: Pilih komoditas & kuota tonase → sistem LP menghitung rute pengiriman paling efisien & estimasi penurunan disparitas harga konsumen vs kenaikan harga *farmgate* petani.

---

### PERINGKAT #3 — "Gunungan Sampah Makanan di Tengah Kantong Rawan Pangan": *Spatial Mismatch* *Food Loss & Waste* (FLW), Emisi Metana TPA, & Prioritisasi Hub Penyelamatan Pangan di 514 Kab/Kota

> **Skor: 28,0 / 30 — Terkuat di Dimensi Ekonomi Sirkular & Lingkungan (SDG 12.3 + SDG 13 + SDG 2)**

#### 1. Format 4 Kotak Ide
- **Target Pengguna Spesifik**: **Dinas Ketahanan Pangan & Dinas Lingkungan Hidup (DLH) Kab/Kota, Tim Perpres Penyelamatan Pangan Bapanas/Bappenas, serta Jaringan Bank Pangan & Pengelola Pasar Induk Daerah**.
- **Paradoks Data Indonesia (*Hook*)**:
  - Menurut kajian resmi **Bappenas**, Indonesia membuang **23–48 juta ton pangan/tahun** (115–184 kg/kapita/tahun) dengan kerugian ekonomi **Rp213–551 triliun/tahun (4%–5% PDB)** dan emisi sekitar **7,29% dari total emisi GRK nasional**. Data terbaru **SIPSN KLH (2024–2025)** mengonfirmasi bahwa **sisa makanan mendominasi 38%–41% seluruh timbulan sampah nasional** (didominasi rumah tangga ~56,7%, pasar tradisional, dan perniagaan), sementara susut pascapanen hortikultura menembus **31,8%–>60%**.
  - **Paradoks Spasial & Moral**: Energi dari pangan layak makan yang terbuang di Indonesia sebenarnya setara kebutuhan kalori **61–125 juta jiwa** — namun secara geografis, gunungan limbah makanan menumpuk di koridor perkotaan, pasar induk, dan sentra pangan yang **berdampingan langsung dengan kantong kemiskinan perkotaan dan 81 kabupaten/kota rentan pangan (IKP Prioritas 1–3)**, sementara di sisi lain sampah makanan di TPA *open dumping* terus melepas gas metana ($\text{CH}_4$).
  - **Akar Masalah**: Belum ada peta audit *food waste* tingkat 514 kab/kota yang menghubungkan **titik timbulan sampah makanan (DLH/SIPSN)** dengan **titik kerentanan pangan & kemiskinan (Bapanas/BPS)**, terlebih pelaporan SIPSN daerah masih parsial (*reporting gap*).
- **Keterkaitan 3 Pilar Tema & SDGs**:
  - *Indonesia in Data*: Fusi data lintas-kementerian yang jarang digabungkan (KLH SIPSN × Bapanas IKP × BPS Susenas/Kemiskinan × Bappenas FLW).
  - *Inclusive*: Mengubah surplus pangan yang terbuang menjadi akses pangan bagi keluarga miskin & rentan pangan setempat.
  - *Sustainable*: Memangkas kerugian ekonomi 4–5% PDB sekaligus menekan emisi metana TPA (**SDG 2, SDG 11.6, SDG 12.3, SDG 13**).
- **Jarak Aman dari ANAVA #20**: 100% baru — belum pernah ada di Top 5 ANAVA #20.

#### 2. Inventaris Dataset Publik Resmi
| Kode Katalog | Dataset & Sumber | Peran dalam Analisis |
|---|---|---|
| `C-5` | **SIPSN (Timbulan, Komposisi Sisa Makanan & Sumber Sampah 514 Kab/Kota)** — KLH (`sipsn.kemenlh.go.id`, *Export Excel*) | Basis data empiris timbulan & % sisa makanan (rumah tangga, pasar, perniagaan, fasilitas publik) per kab/kota |
| `F-10` | **Kajian & Peta Jalan FLW Indonesia** — Bappenas (`lcdi-indonesia.id`) | Koefisien susut 5 tahap rantai pasok, rasio *edible* vs *inedible*, nilai ekonomi per ton, & faktor emisi $\text{CO}_2\text{e}$ |
| `F-1` | **IKP 514 Kab/Kota** — Bapanas (`data.badanpangan.go.id`) | Indikator kerentanan pangan untuk memetakan *spatial mismatch* |
| `U-3`, `U-4`, `U-5` | **PDRB/kapita, Populasi, & Jumlah Penduduk Miskin 514 Kab/Kota** — BPS | Prediktor imputasi ML untuk kab/kota yang belum melapor di SIPSN + denominator potensi penerima manfaat |
| `U-1` & `U-7` | **GeoJSON 514 Kab/Kota** & **Realisasi APBD DLH/Pangan** DJPK | Peta *ATLAS* 514 kab/kota & analisis kapasitas fiskal daerah |

#### 3. Pipeline Metode Statistik, AI & Data Science
1. **Supervised ML Spatial Imputation dengan *Uncertainty Quantification* (LightGBM / Random Forest + 5-Fold Spatial CV + Conformal / Quantile CI 95%)**:
   - Mengatasi keterbatasan nyata data SIPSN (sebagian kab/kota belum rutin input) dengan melatih model prediksi timbulan sisa makanan berbasis populasi, urbanisasi, PDRB/kapita, & struktur pasar. **Kejujuran metodologis**: di peta dan prototipe, kab/kota `[DATA SIPSN RESMI]` dibedakan tegas dari `[ESTIMASI ML ± CI 95%]` — poin plus besar di juri FMIPA UGM!
2. **Bivariate LISA & 4-Quadrant Mismatch Clustering (GMM / HDBSCAN)**:
   - Memetakan 514 kab/kota ke 4 kuadran strategis: (1) *Ironi Ekstrem* (Limbah Tinggi – Kerentanan/Kemiskinan Tinggi), (2) *Hub Donor Surplus* (Limbah Tinggi – Tahan Pangan), (3) *Zona Defisit* (Limbah Rendah – Rentan Pangan), (4) *Stabil*.
3. **p-Median / Maximal Covering Facility Location Optimization (Riset Operasi) + IPCC Methane Accounting**:
   - Menentukan titik koordinat/kab-kota prioritas pembangunan *Food Rescue Hub / Cold-Hub Pasar Induk* yang memaksimalkan jangkauan redistribusi pangan layak makan (*edible fraction*) per rupiah anggaran, disertai kalkulasi reduksi emisi metana ($\text{tCO}_2\text{e}$).

#### 4. Blueprint Prototipe *Full Digital* (Webapp / Interactive Dashboard)
- **Konsep Hero**: ***SisaLestari Atlas*** — *Audit Spasial Food Waste & Simulator Redistribusi Pangan 514 Kab/Kota*.
- **Tagline 1 Kalimat**: *"Ubah gunungan sisa makanan di pasar dan kota menjadi peta prioritas penyelamatan pangan, kalori, dan reduksi emisi."*
- **Alur ≤ 4 Kata Kerja**: **`Audit (Timbulan & Emisi) → Petakan (Mismatch 514 Kab/Kota) → Prioritaskan (Lokasi Food Hub) → Simulasi (Dampak Kalori & CO2)`**.
- **Fitur Inti**:
  1. **Peta Bivariat 514 Kab/Kota (*Waste vs Vulnerability*)** dengan indikator status data (`SIPSN Resmi` vs `Estimasi ML`).
  2. **Simulator Target Reduksi FLW Daerah**: Pengambil kebijakan memilih kab/kota & menggeser slider target penyelamatan pangan di sektor Pasar/HORECA/Rumah Tangga (mis. 15%–50% sesuai target SDG 12.3) → otomatis menghitung tonase pangan diselamatkan, setara berapa ribu porsi makan/hari bagi warga miskin setempat, penghematan ekonomi (Rp miliar), dan emisi $\text{tCO}_2\text{e}$ yang dicegah.
  3. **Panel Transparansi Faktor Konversi ("Buka Hitungannya")**: Menampilkan sumber setiap koefisien (Bappenas/IPCC/SIPSN) secara terbuka.

---

### PERINGKAT #4 — "Raksasa Maritim yang Terjebak Karbohidrat & Rantai Dingin Timpang": Paradoks *Blue Food*, Konsentrasi *Cold Storage*, Kesejahteraan Nelayan (NTN), & Defisit Protein di Lumbung Stunting

> **Skor: 27,5 / 30 — Juara Orisinalitas #1 & Paling Selaras dengan Tema Besar Maritim *SEAQUEST* + *ATLAS*!**

#### 1. Format 4 Kotak Ide
- **Target Pengguna Spesifik**: **Kementerian Kelautan & Perikanan (Ditjen PDSPKP — Sistem Logistik Ikan Nasional / SLIN), Dinas Kelautan & Perikanan (DKP) Provinsi, serta Koperasi Nelayan & Pengelola *Cold Chain***.
- **Paradoks Data Indonesia (*Hook*)**:
  - Indonesia adalah negara maritim raksasa dan produsen perikanan #2 dunia, sementara *blue food* (ikan & pangan akuatik) diakui global sebagai **sumber protein hewani kaya Omega-3 pencegah stunting dengan jejak karbon jauh lebih rendah** dibanding ternak darat.
  - **Paradoks Ganda dari Data Resmi KKP & Kemenkes**:
    1. **Paradoks Konsumsi vs Beban Stunting**: Pulau Jawa menampung >55% populasi nasional dan **menyumbang porsi terbesar beban absolut balita stunting** (Jabar, Jateng, Jatim, Banten termasuk 6 provinsi penyumbang 50% balita stunting RI di SSGI 2024), **TETAPI Jawa (DIY, Jateng, Jabar, Jatim) justru memiliki Angka Konsumsi Ikan (AKI) terendah secara nasional**! Sebaliknya Indonesia Timur (Maluku, Papua, Sulut, Sultra) berlimpah produksi & konsumsi ikan.
    2. **Paradoks Rantai Dingin (*Cold-Chain Mismatch*)**: Data **Satu Data KKP** menunjukkan fasilitas *cold storage* (gudang beku) sangat terkonsentrasi di pelabuhan/kota besar, sementara sentra tangkap nelayan tradisional di luar Jawa & pulau kecil kekurangan akses rantai dingin. Akibatnya: mutu ikan cepat jatuh (*post-harvest loss* tinggi), nelayan kecil terpaksa menjual murah ke tengkulak (**NTN tertekan**), dan pasokan ikan segar terjangkau gagal mengalir mulus ke pasar padat penduduk di Jawa & wilayah defisit protein!
- **Keterkaitan 3 Pilar Tema & SDGs**:
  - *Indonesia in Data*: Menggali dataset emas yang **hampir tidak pernah disentuh peserta lomba lain** — Satu Data KKP (`portaldata.kkp.go.id`: sebaran unit & tonase *cold storage* per kab/kota/provinsi, produksi tangkap & budidaya, AKI, NTN).
  - *Inclusive*: Mengangkat keadilan ekonomi **nelayan tradisional** di pesisir/3T sekaligus akses protein hewani murah bagi keluarga miskin & balita stunting.
  - *Sustainable*: Mendorong transisi ke protein rendah emisi (*blue food*) dan memutus susut pascapanen laut (**SDG 2, SDG 12, SDG 13, SDG 14**).
- **Bonus Filosofi ANAVA #21**: Tema besar acara adalah ***SEAQUEST*** dan cabang KIS adalah ***ATLAS***. Peta maritim Indonesia bertema *Blue Food* secara visual dan naratif akan terasa **paling menyatu dengan jiwa ANAVA #21**!

#### 2. Inventaris Dataset Publik Resmi
| Kode Katalog | Dataset & Sumber | Peran dalam Analisis |
|---|---|---|
| `F-6` | **Satu Data KKP (`portaldata.kkp.go.id` / `statistik.kkp.go.id`)**:<br>1. Produksi Perikanan Tangkap & Budidaya (Prov & Kab/Kota)<br>2. **Sebaran & Kapasitas *Cold Storage* (Unit & Ton per Kab/Kota & Prov)**<br>3. Angka Konsumsi Ikan (AKI) per Provinsi | Dataset tulang punggung untuk menghitung rasio produksi vs kapasitas rantai dingin & disparitas konsumsi protein biru |
| `F-7` | **Nilai Tukar Nelayan (NTN) & Pembudidaya Ikan (NTPi) + $I_t/I_b$** — BPS & KKP (38 Prov, bulanan) | Mengukur dampak keterbatasan *cold chain* & fluktuasi musim terhadap daya beli nelayan |
| `S-2` & `F-13` | **SSGI 2024 Stunting** Kemenkes + **Konsumsi Protein Susenas** BPS | Memetakan irisan wilayah defisit ikan & beban absolut stunting tinggi |
| `F-2` | **Panel Harga Ikan (Kembung, Tongkol, Bandeng)** — Bapanas | Mengukur disparitas harga & efisiensi biaya per gram protein ikan vs daging sapi/ayam |
| `U-1`, `U-4`, `U-8` | **GeoJSON 38 Prov/514 Kab-Kota**, **Populasi**, & **IKK BPS** + **Faktor Emisi Protein FAO/Poore & Nemecek** | Pemetaan spasial, kalkulasi kebutuhan protein penduduk, & perhitungan penghematan jejak karbon |

#### 3. Pipeline Metode Statistik, AI & Data Science
1. **Cold-Chain Capacity Deficit Index & Spatial Autocorrelation (Moran's I)**:
   - Menghitung rasio *Cold Storage Capacity per 1.000 Ton Produksi Tangkap* di setiap provinsi/kab-kota untuk memetakan wilayah *bottleneck* pascapanen perikanan secara objektif.
2. **Multivariate Typology Clustering (Gaussian Mixture Model / Ward Hierarchical + Silhouette Validation)**:
   - Mengelompokkan 38 provinsi ke 4 tipologi *Blue Food* (mis. *Surplus Tangkap – Defisit Cold Storage*, *Hub Ekspor & Cold Storage*, *Defisit Konsumsi – Beban Stunting Tinggi [Java Paradox]*, *Seimbang*).
3. **Panel Regression / Generalized Additive Model (GAM)**:
   - Menguji keterkaitan non-linear antara rasio ketersediaan *cold storage*, volatilitas produksi musiman, dan stabilitas **NTN ($I_t/I_b$)** serta disparitas harga ikan konsumen antarprovinsi.
4. **Multi-Objective Cold-Hub Allocation & Low-Carbon Protein Simulator (Integer/Linear Optimization)**:
   - Menentukan prioritas alokasi *mini cold storage* / *ice flake* baru dan rute SLIN (sentra surplus Timur → pasar padat Jawa/lokus stunting) untuk memaksimalkan tonase susut ikan yang dicegah, tambahan porsi protein anak (termasuk suplai MBG), serta estimasi penghematan $\text{CO}_2\text{e}$ saat menggantikan porsi daging ruminansia tinggi emisi.

#### 4. Blueprint Prototipe *Full Digital* (Webapp / Interactive Dashboard)
- **Konsep Hero**: ***BiruPangan Atlas*** — *Peta Ketimpangan Rantai Dingin Perikanan & Simulator Koridor Protein Biru*.
- **Tagline 1 Kalimat**: *"Sambungkan surplus ikan pesisir yang terbuang ke wilayah defisit protein lewat prioritisasi rantai dingin berbasis data."*
- **Alur ≤ 4 Kata Kerja**: **`Petakan (Surplus vs Cold-Chain) → Diagnosis (Susut & NTN) → Prioritaskan (Lokasi Cold Hub) → Simulasi (Protein & Karbon)`**.
- **Fitur Inti**:
  1. **Peta Maritim *Blue Food* 38 Provinsi**: Toggle layer *Surplus Produksi Tangkap*, *Defisit Kapasitas Cold Storage*, *Angka Konsumsi Ikan (AKI)*, dan *Beban Absolut Stunting*.
  2. **Simulator Alokasi Investasi *Mini Cold Storage***: Pilih anggaran/tambahan kapasitas (ton) → algoritma optimasi otomatis menunjuk 5–10 provinsi/kab-kota paling berdampak beserta proyeksi penurunan *post-harvest loss*, porsi protein tambahan, dan estimasi penghematan emisi $\text{CO}_2\text{e}$.
  3. **Kalkulator Komparasi Biaya & Karbon Protein**: Perbandingan transparan Rp per 10 g protein dan $\text{kg CO}_2\text{e}$ per kg protein (Ikan Kembung/Tongkol/Lele vs Ayam vs Daging Sapi) per provinsi!

---

### PERINGKAT #5 — "Bom Waktu Demografi Produsen Pangan 2025–2045": Krisis Penuaan Petani (ST2023), Guremisasi Ekstrem (62%), Inklusivitas Gender, & Tekanan Mandat Proteksi Lahan (LP2B 87%)

> **Skor: 26,5 / 30 — Terkuat di Dimensi Keberlanjutan Generasi Menuju Indonesia Emas 2045 & Inklusivitas Petani Kecil/Perempuan** *(Wajib jaga batas ketat agar tidak tumpang tindih dengan `#2 LAHANTARA` ANAVA #20!)*

#### 1. Format 4 Kotak Ide
- **Target Pengguna Spesifik**: **Kementerian Pertanian (BPPSDMP — Program Regenerasi & Korporasi Petani), Kementerian ATR/BPN (Tim Terpadu Pengendalian Alih Fungsi Sawah/LP2B), serta Bappeda Provinsi Lumbung Pangan**.
- **Paradoks Data Indonesia (*Hook*)**:
  - Data **Hasil Pencacahan Lengkap Sensus Pertanian 2023 (ST2023 BPS)** membongkar krisis eksistensial yang jarang dilihat secara spasial-proyektif:
    - Total Usaha Pertanian Perorangan (UTP) menyusut **7,45%** dalam 10 tahun (31,71 juta → **29,34 juta unit**).
    - **66,44% pengelola UTP berusia ≥45 tahun** (45–54 th: 27,09%; 55–64 th: 23,20%; ≥65 th: **16,15%**), sementara **Generasi Z (15–24 th) tinggal 1,24%**!
    - **Petani gurem (<0,5 ha)** justru melonjak **+18,54%** menjadi **16,89 juta rumah tangga (~62,05%)** — skala usaha di bawah titik impas pendapatan layak hidup. Sementara itu, **14,42% (4,23 juta) pengelola usaha pertanian adalah perempuan** yang kerap tertinggal dalam akses pembiayaan & alsintan.
  - **Paradoks Spasial**: Provinsi-provinsi **lumbung beras utama Indonesia (terutama di Pulau Jawa)** justru menghadapi **ancaman ganda paling ganas**: persentase petani lansia tertinggi, guremisasi terparah, dan tekanan alih fungsi Lahan Baku Sawah (LBS) tercepat — hingga pemerintah terpaksa mengunci mandat **minimal 87% LBS menjadi LP2B permanen** (Perpres 12/2025 RPJMN 2025–2029; ruang bebas konversi tinggal ~4%).
- **Pagar Anti-Overlap ANAVA #20 (`#2 LAHANTARA`)**:
  - **DILARANG** membuat mockup aplikasi *smart agriculture* untuk petani atau regresi luas lahan generik seperti `#2 LAHANTARA`!
  - Fokus 100% pada **pemodelan demografi kohort produsen 2025–2045 (*Farmer Retirement Cliff*)** dan **Policy Simulator konsolidasi lahan + regenerasi + kepatuhan LP2B 87%** untuk pembuat kebijakan!

#### 2. Inventaris Dataset Publik Resmi
| Kode Katalog | Dataset & Sumber | Peran dalam Analisis |
|---|---|---|
| `F-4` | **Sensus Pertanian 2023 (ST2023)** — BPS (`st2023.bps.go.id`, `.xlsx`) | Distribusi kelompok umur pengelola UTP, petani gurem (<0,5 ha), gender pengelola (14,42% perempuan), dan adopsi teknologi digital per provinsi (serta kab/kota lumbung) |
| `F-8` & `F-5` | **Lahan Baku Sawah (LBS/LSD/LP2B)** ATR/BPN + **KSA Luas Panen & Produksi Padi** BPS | Mengukur kontribusi lumbung pangan & laju kerentanan konversi sawah terhadap mandat 87% LP2B |
| `F-7` & `S-12` | **NTP Bulanan** & **UMP / Garis Kemiskinan** BPS | Menghitung titik impas skala ekonomi lahan (<0,5 ha vs upah layak regional) |
| `U-4` & `U-1` | **Proyeksi Penduduk 2025–2045 BPS** & **GeoJSON 38 Provinsi** | Membandingkan proyeksi kebutuhan beras penduduk 2045 vs penurunan kapasitas tenaga kerja petani |

#### 3. Pipeline Metode Statistik, AI & Data Science
1. **Demographic Cohort-Component / Survival Attrition Model (2023–2045)**:
   - Memproyeksikan struktur umur petani ST2023 menggunakan tabel mortalitas/keluar-sektor BPS & laju regenerasi aktual (ST2013→ST2023) untuk memetakan **"Tahun Tebing Pensiun" (*Farmer Retirement Cliff*)** di tiap provinsi (kapan proporsi petani usia >65 melampaui ambang kritis tanpa regenerasi).
2. **Economic Viability Threshold & Guremisasi Elasticity Analysis**:
   - Menghitung secara matematis luas lahan minimum layak ekonomi (*break-even hectare*) per provinsi agar pendapatan bersih usahatani setara UMP/garis layak hidup — membuktikan mengapa Gen Z menolak bertani di lahan <0,5 ha tanpa konsolidasi korporasi petani!
3. **Composite Agrarian Sustainability Risk Index (PCA / Entropy Weighting + Spatial Clustering)**:
   - Menggabungkan 4 dimensi (*Aging Ratio*, *Guremisasi Rate*, *LBS Conversion Pressure*, *Low Digital/Tech Adoption*) menjadi indeks risiko keberlanjutan hulu pangan per provinsi.

#### 4. Blueprint Prototipe *Full Digital* (Webapp / Interactive Dashboard)
- **Konsep Hero**: ***Lumbung2045*** — *Simulator Ketahanan Demografi Petani, Konsolidasi Lahan & Proteksi LP2B 2025–2045*.
- **Tagline 1 Kalimat**: *"Proyeksikan kapan lumbung pangan kita kehabisan petani, dan uji kebijakan regenerasi serta konsolidasi lahan sebelum 2045."*
- **Alur ≤ 4 Kata Kerja**: **`Proyeksikan (Kohort 2045) → Identifikasi (Lumbung Kritis) → Uji (Skala Lahan Layak) → Simulasi (Regenerasi & LP2B)`**.
- **Fitur Inti**:
  1. **Peta *Agrarian Cliff Index* 38 Provinsi** + **Piramida Umur Petani Interaktif (2023 → 2035 → 2045)**.
  2. **Policy Simulator 2025–2045**: 3 tuas kebijakan — (a) Target akselerasi rekrutmen petani muda/milenial & inklusi petani perempuan (% per tahun), (b) Konsolidasi korporasi petani (menggabungkan lahan gurem ke skala >2 ha + mekanisasi), dan (c) Kepatuhan proteksi LP2B (87% vs kebocoran alih fungsi) → langsung memproyeksikan **kurva surplus/defisit produksi pangan nasional hingga 2045**!

---

## 4. Matriks Pengambilan Keputusan Tim (Cara Memilih 1 Topik Final!)

Sesuai [04_MASTER_STRATEGI §5.2](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md#L112-L121), tim hanya perlu mengunci **SATU topik final** sebelum Fase 1. Gunakan panduan kecocokan profil tim berikut:

| Jika Kekuatan Utama Tim Adalah... | Pilih Topik | Alasan Strategis Utama |
|---|---|---|
| **Riset Operasi / Optimasi + Statistika Spasial + Ingin Peluang Juara 1 Paling Aman & Tinggi** | **Topik #1 (*NutriAtlas ID* — CoHD vs IKP)** | Paradoks paling mematikan ("84% Tahan Pangan, tapi 43,5% tak mampu diet bergizi"), data paling lengkap & bersih, metode *Linear Programming + Monte Carlo + Spatial Econometrics* sangat disukai dosen FMIPA UGM, dan menyentuh isu terpanas 2025–2026 (MBG & BPNT). |
| **Ekonometrika, *Time-Series Forecasting*, & *Network/Graph Analytics*** | **Topik #2 (*PanganFlow ID* — Transmisi Harga & Backtest TPID)** | Data paling granular & panjang (PIHPS harian 2016–2026 + Panel Harga Produsen-Konsumen), memungkinkan **Historical Backtest** konkret ala juara CALIBER yang sulit dibantah juri. |
| **Machine Learning (Imputasi & Clustering), Ekonomi Sirkular, & Isu Lingkungan/SDG 12–13** | **Topik #3 (*SisaLestari Atlas* — FLW 514 Kab/Kota)** | Data 514 kab/kota (SIPSN × IKP), narasi kerugian Rp213–551 T & emisi metana sangat dramatis untuk infografis, dan kejujuran *ML Imputation + CI 95%* jadi poin pembeda akademik. |
| **Ingin Menang Mutlak di Orisinalitas (10%) & Visual Maritim *SEAQUEST/ATLAS*** | **Topik #4 (*BiruPangan Atlas* — *Blue Food* & *Cold Storage*)** | 99% kompetitor *Food Sustainability* akan bahas beras/sawah/cabai; dataset *Cold Storage* KKP adalah "senjata rahasia" paling segar dan menyatu sempurna dengan tema *SEAQUEST* & *ATLAS*. |
| **Demografi, Proyeksi Jangka Panjang (2045), & Kebijakan Agraria** | **Topik #5 (*Lumbung2045* — Kohort Petani ST2023 & LP2B)** | Data sensus terbesar 10 tahunan (ST2023) sangat kredibel; namun wajib ekstra disiplin menjaga jarak visual/konsep dari `#2 LAHANTARA` tahun lalu. |

---

## 5. Antisipasi 5 Pertanyaan "Pembantai" Juri Statistika FMIPA UGM (Berlaku untuk Semua Topik)

1. **"Kenapa tidak cukup pakai dashboard Bapanas / BPS / KKP yang sudah ada?"**
   → *Jawaban Kunci*: Portal pemerintah menyajikan **angka deskriptif mentah per indikator secara terpisah** (silo). Prototipe kita melakukan **fusi lintas-sumber** + **mesin analitik preskriptif** (*Linear Programming / Backtest / Facility Optimization / Policy Simulator*) untuk mengubah data menjadi **keputusan alokasi yang bisa diuji skenarionya**.
2. **"Angka dampak di simulasi kalian itu hasil nyata di lapangan atau asumsi?"**
   → *Jawaban Kunci*: Terapkan **Claims Register** sejak hari pertama ([04 §6 #5](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md#L131)). Setiap angka diberi tag transparan `[DATA RESMI]`, `[HASIL MODEL]`, atau `[SIMULASI/ASUMSI]` — kita **memvalidasi urgensi masalah** dengan data resmi, dan menguji solusi lewat ***backtest* / simulasi sensitivitas**, bukan mengklaim keberhasilan lapangan sebelum pilot.
3. **"Bagaimana kalian menangani pemekaran 34 → 38 provinsi dan data hilang (*missing values*)?"**
   → *Jawaban Kunci*: Gunakan `master_wilayah_514.csv` ([05 Panduan Teknis](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/05_KATALOG_DATASET_KIS_ANAVA_21.md#L172-L176)), lakukan harmonisasi konsisten (atau agregasi dari 514 kab/kota), laporkan persentase *missingness* secara jujur, dan sajikan *uncertainty interval* / uji sensitivitas.
4. **"Apakah model kalian bebas *data leakage* dan lolos uji asumsi?"**
   → *Jawaban Kunci*: Untuk *time-series* (Topik #2) wajib pakai *expanding/rolling-origin temporal split* (bukan *random K-fold*); untuk regresi spasial (Topik #1, #3, #4) wajib uji Moran's I residual, VIF multikolinearitas, dan *robust standard errors*; untuk *clustering* wajib laporkan *Silhouette / BIC*.
5. **"Siapa yang benar-benar mau memakai webapp ini di dunia nyata?"**
   → *Jawaban Kunci*: Posisikan sebagai **Decision Support Layer (*human-in-the-loop*)** yang menempel di alur kerja rutin instansi spesifik (Bapanas/BGN/TPID/DLH/DKP/Kementan) — dan jika sempat sebelum penyisihan/final, lakukan **1–3 wawancara singkat praktisi** (mis. dinas pangan daerah, pengelola pasar, atau nelayan/pengelola *cold storage*) untuk memvalidasi urgensi masalah secara langsung ([02 F-8](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md#L41)).
