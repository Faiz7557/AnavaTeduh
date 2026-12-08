# 06 · Deep Research Top 5 Masalah & Topik Terbaik: Subtema *Renewable Energy* (KIS ANAVA #21)

> **Konteks Kompetisi**: Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA UGM  
> **Tema Karya**: *Indonesia in Data: Towards Inclusive and Sustainable National Development*  
> **Tema Cabang**: *ATLAS — Art That Lets Analysis Speak*  
> **Subtema Terpilih**: ***Renewable Energy***  
> **Landasan Knowledge Base**: Disusun dengan mengunci seluruh aturan, rubrik, strategi juara, dan katalog data dari:
> - [01_KNOWLEDGE_BASE_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/01_KNOWLEDGE_BASE_KIS_ANAVA_21.md) — Rubrik penilaian (Visual 25%, Kebermanfaatan 25%, Tema 15%, Analisis Data 15%, Orisinalitas 10%, Deskripsi 10%) & pertahanan Q&A 15 menit FMIPA UGM.
> - [02_pelajaran_sharing_session.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md) — Prinsip *Problem > Solusi*, anti-ide pertama ChatGPT (`I-4`), target pengguna spesifik (`I-7`), *1 Hero*, dan validasi masalah (bukan validasi solusi sendiri).
> - [03_pola_juara_repo.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/03_pola_juara_repo.md) — Arsitektur deterministik di jalur angka, tombol *"Buka Hitungannya"*, *Policy Simulator / Backtest*, *Quality Gate / Abstain*, dan penanda asal angka.
> - [04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md) — Bedah Top 5 ANAVA #20, **Zona Terlarang** anti-duplikasi, Format 4 Kotak Ide, & Matriks Filter.
> - [05_KATALOG_DATASET_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/05_KATALOG_DATASET_KIS_ANAVA_21.md) — 93 dataset resmi Indonesia (fokus `E-1` s.d. `E-16` dikawinkan dengan `U-1` s.d. `U-16`, `C-5`, `C-9`, `C-13`, `C-14`, `F-5`, `F-6`, `F-8`, `S-9`).
> - [Guideline Penyisihan KIS ANAVA #21.pdf](file:///C:/Uner/Lomba/Anava%20UGM/2026/Penyisihan/Guideline%20Penyisihan%20KIS%20ANAVA%20%2321.pdf) serta *deep web research* kebijakan, regulasi, & data transisi energi Indonesia periode **2024–2026**.

---

## 1. Kerangka Filter Strategis & Lanskap Regulasi Aktual (2025–2026)

### 1.1 Enam Gerbang Seleksi Ketat Berbasis Knowledge Base
Subtema ***Renewable Energy*** adalah salah satu subtema paling strategis di KIS ANAVA #21 karena **0 dari 5 karya Top 5 ANAVA #20** (`SiRASA`, `LAHANTARA`, `ALGAERIUM`, `DSS Padi`, `STATANI`) menggarap sektor ketenagalistrikan & EBT secara langsung (*blue ocean* untuk **Orisinalitas 10%**!). Namun agar tidak jatuh ke jawaban klise pertama ChatGPT (*"potensi EBT Indonesia 3.687 GW tapi realisasi <1%, yuk bikin dashboard peta potensi + chatbot edukasi"*), seluruh kandidat disaring melalui **6 gerbang ketat**:

1. **Lolos Zona Terlarang (`04` §2.2)**: Nol duplikasi terhadap arsip `ref-lomba` (*Deciqo, Nyambung, Neurogaze, PlantPulse/Sparekit, SINAPS, NSC, SPARC*) maupun seluruh Top 5 ANAVA #20.
2. **Wajib Membongkar Paradoks Data (*Non-Cliché* — `02` I-1, I-4)**: Berangkat dari kontradiksi empiris nyata di balik angka rata-rata nasional (mis. *"99,83% berlistrik tapi BPP 3× mahal"*, *"hilirisasi nikel EV hijau tapi disuplai 19–31 GW batubara off-grid"*, *"transisi hijau tapi mengancam 2,3 juta ha hutan HTE"*).
3. **Kunci Eksplisit 3 Pilar Tema (`01` §2.1)**:
   - ***Indonesia in Data***: Berbasis data granular Indonesia — tingkat **unit pembangkit/tambang/waduk (Lat/Lon)**, **514 Kabupaten/Kota**, hingga **75.000+ Desa** + deret waktu cuaca **NASA POWER (1981–2026)**.
   - ***Inclusive***: Menyoroti keadilan energi (*energy justice*), warga lokal penanggung polusi smelter, disparitas Jawa–Bali vs 3T (Papua/NTT/Maluku), pekerja & APBD kabupaten tambang (*just transition*), nelayan KJA waduk, serta petani/BUMDes pemasok limbah.
   - ***Sustainable***: Terikat langsung ke peta jalan dekarbonisasi **NZE 2060**, **PP KEN 40/2025**, **RUPTL 2025–2034**, dan **SDGs (SDG 7, 13, 3, 6, 8, 9, 10, 12, 15)**.
4. **100% Solusi Prototipe *Full-Digital* (Webapp / Interactive DSS)**: Tanpa hardware/IoT fisik; dibangun ringan secara statis di **Vercel / GitHub Pages (tanpa login, tanpa API key)**, menganut **1 Hero · 1 Kalimat · ≤ 4 Kata Kerja**, memiliki **Policy Simulator / Optimizer / Backtest** + tombol ***"Buka Hitungannya"***, dan **menolak keras chatbot AI generik**.
5. **Dominasi Dataset Publik Terbuka (`🟢 Tier 1`)**: Setiap topik dibangun di atas dataset yang dapat langsung diunduh & diverifikasi di Fase 0 (6–10 Des 2026) tanpa bergantung pada data mikro berbayar/tertutup.
6. **Tahan Bantai Q&A 15 Menit Dosen Statistika FMIPA UGM**: Minimal **2–3 lapis metode statistik, AI, & riset operasi tervalidasi** (*MILP/Knapsack Optimization*, *Monte Carlo CI 95%*, *Spatial Econometrics/LISA*, *Entropy-TOPSIS*, *GMM/HDBSCAN*, *Explainable ML SHAP*) dengan pemisahan ketat `[DATA RESMI]` · `[HASIL MODEL]` · `[SIMULASI/ASUMSI]`.

### 1.2 Peta Regulasi & Fakta Makro Transisi Energi Indonesia (2025–2026) `[DATA RESMI]`
Seluruh 5 topik berpijak pada ekosistem kebijakan aktual Indonesia periode 2024–2026:
- **PP No. 40 Tahun 2025 (Kebijakan Energi Nasional / KEN Baru)** *(menggantikan PP 79/2014)*: Menyesuaikan target bauran EBT primer nasional menjadi **17%–20% (2025)**, **19%–23% (2030)**, dan **70%–72% (2060 / NZE)**. Realisasi bauran EBT akhir 2025 tercatat **~15,75%** (gagal mencapai target lama 23%), lalu menanjak ke **17,89% per April 2026** (melampaui target 2026 sebesar 16,46%). Kapasitas terpasang EBT tercatat **~15,63 GW** (Hidro 7,59 GW; Bioenergi 3,15 GW; Panas Bumi 2,74 GW; Surya 1,49 GW; Angin 0,15 GW) dari potensi teknis **3.687 GW** (ESDM) dan potensi *bankable* dekat grid **333 GW** (IESR; surya layak ekonomi IRR >6% mencapai 336 GW).
- **Kepmen ESDM No. 188.K/TL.03/MEM.L/2025 (RUPTL PLN 2025–2034, disahkan 26 Mei 2025)**:
  - Menargetkan tambahan pembangkit **69,5 GW (69.512 MW)**: **42,6 GW EBT (61%)** *(Surya 17,1 GW; Hidro 11,7 GW; Angin 7,2 GW; Panas Bumi 5,2 GW; Bioenergi 0,9 GW; Nuklir pilot 0,5 GW)* + **10,3 GW *Storage* (15%)** *(Baterai/BESS 6,0 GW + PLTA Pumped Storage 4,3 GW)* + **16,6 GW Fosil (24%)** *(Gas 10,3 GW + Batubara residual 6,3 GW)*, didukung ekspansi transmisi **47.758 kms** & **~108.000 MVA** gardu induk menuju ***Green Super Grid*** (estimasi total investasi ~USD 183 miliar).
  - **Paradoks *Back-Loaded* RUPTL**: Pada 5 tahun pertama **(2025–2029, 27,9 GW)**, tambahan **Fosil (12,7 GW)** masih mengungguli **EBT (12,2 GW)** (+3,0 GW *Storage*); lonjakan EBT (30,4 GW / 73%) baru ditumpuk pada 2030–2034!
- **Permen ESDM No. 10 Tahun 2025 (*Peta Jalan Transisi Energi Sektor Ketenagalistrikan*)**: Memberi payung hukum pensiun dini PLTU yang bersifat **kondisional** (mengukur usia, *load factor*, emisi, pendanaan, keandalan sistem, BPP, & prinsip *just transition*). Namun di lapangan, pilot pensiun dini JETP (USD 20–21,4 miliar) seperti **Cirebon-1** dan **Pelabuhan Ratu (1.050 MW)** tersendat di 2025–2026 akibat kontrak PPA *take-or-pay*, DMO batubara murah, dan rendahnya porsi hibah/pinjaman lunak.
- **Payung Regulasi Sektoral Kunci Lainnya**: **Perpres No. 112/2022 Pasal 3 ayat (4) huruf b** (pengecualian PLTU *captive* PSN/hilirisasi), **Kepmen ESDM No. 169.K/2021** (acuan BPP Pembangkitan PLN per sub-sistem), **Permen ESDM No. 11/2024** (relaksasi TKDN PLTS), **UU No. 1/2022 (UU HKPD)** (formula DBH Minerba 32% untuk kab/kota penghasil), **Permen PUPR No. 7/2023 Pasal 105B ayat (6)** (relaksasi luas PLTS Terapung waduk hingga 20% dan >20% dengan rekomendasi KKB), dan **Permen ESDM No. 12/2023** (*co-firing* biomassa PLTU).

---

## 2. Matriks Perbandingan & Pemeringkatan Top 5 Masalah

Setiap kandidat dinilai pada skala **1–5** di 6 dimensi inti berdasarkan **Matriks Filter Ide (`04` §4.2)** dan kebutuhan prototipe *full-digital* (total maksimal **30,0**; seluruh kriteria wajib **≥ 4,0**):

| Peringkat | Topik & Paradoks Inti | Urgensi 2025–2026 | Kesesuaian Tema (*Data + Inclusive + Sustain*) | Ketersediaan & Granularitas Data (`05`) | Kedalaman Statistik, AI & DS | Prototipe *Full-Digital* (<7 Hari) | Anti-Klise & Daya Visual *ATLAS* | **Skor Total (/30)** | Posisi Strategis |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **#1** | **Hilirisasi Hijau Bertenaga Batubara Gelap**: Ledakan *Captive Coal* Off-Grid (19–31 GW) di Pusat Smelter Nikel/EV vs Beban Kesehatan Lokal & Risiko EU CBAM | **5,0** | **5,0** | **5,0** | **5,0** | **5,0** | **5,0** | **30,0** | **Best Overall · Data Unit-Level `🟢 Tier 1` & Paradoks Paling Mengejutkan** |
| **#2** | **Mitos 99,83% Berlistrik**: Ketimpangan BPP 3× Lipat (5.200 PLTD) & Risiko Mangkrak 100 GW PLTS Desa 3T (*Koperasi Merah Putih*) | **5,0** | **5,0** | **5,0** | **5,0** | **5,0** | 4,8 | **29,8** | **Co-Champion · Paling Kuat di *Energy Justice* (514 Kab & 75.000 Desa)** |
| **#3** | **Paradoks *Just Transition* Jantung Batubara**: Risiko Guncangan Fiskal DBH & PHK (Kaltim–Kalsel–Sumsel) vs Konversi *Mine-to-Solar* & Reformasi DBH Hijau | 4,8 | **5,0** | 4,8 | 4,9 | 4,8 | 4,9 | **29,2** | **Paling Orisinal (*Blue Ocean* Inklusivitas Pekerja & Pemda Tambang)** |
| **#4** | ***Spatial Mismatch* Jawa–Bali vs Luar Jawa**: Optimasi *Zero-Land-Conflict Floating Solar* (~259 Waduk PUPR) & Zona Aman Nelayan KJA Menuju *Green Super Grid* | 4,7 | 4,7 | 4,7 | 4,8 | 4,8 | 4,8 | **28,5** | **Terkuat di *Water–Energy–Food–Livelihood Nexus* & RUPTL 2025–2034** |
| **#5** | **Transisi Hijau yang Mengancam Hutan**: Audit Spasial *Co-Firing* 52 PLTU — Mengganti Ancaman 2,3 Juta Ha HTE dengan Limbah Sawit, Sekam Padi, & Sampah (SIPSN) | 4,7 | 4,8 | 4,7 | 4,8 | 4,7 | 4,8 | **28,5** | **Terkuat di Ekonomi Sirkular, Bioenergi & Anti-*Greenwashing*** |

---

## 3. Bedah Mendalam Top 5 Masalah, Analisis & Konsep Prototipe

---

### PERINGKAT #1 (Skor 30,0/30) · *BEST OVERALL · PARADOKS & DATA UNIT-LEVEL TERKUAT*
## "Hilirisasi Hijau Bertenaga Batubara Gelap": Dekarbonisasi *Captive Coal* Off-Grid (19–31 GW) di Pusat Smelter Nikel/EV vs Beban Kesehatan Lokal & Ancaman EU CBAM

#### A. Urgensi Nyata di Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Ledakan di Luar Radar Grid PLN**: Meski **Perpres No. 112 Tahun 2022** melarang pembangunan PLTU baru di jaringan PLN, **Pasal 3 ayat (4) huruf b** membuka celah pengecualian bagi PLTU *captive* (off-grid) yang terintegrasi hilirisasi SDA / PSN (dengan syarat turun emisi ≥35% dalam 10 tahun & berhenti maksimal 2050). Akibatnya, kajian bersama **Global Energy Monitor (GEM)** dan **CREA** mencatat kapasitas *captive coal* operasional Indonesia melonjak hingga **15,2–19,3 GW**, dengan total **pipeline (operasi + konstruksi ~3,6 GW + pra-izin >8 GW) menembus ~31 GW**—lebih besar daripada seluruh armada PLTU Australia dan luput dari kerangka dasar JETP!
- **Dominasi Hilirisasi Nikel untuk Baterai EV**: Sekitar **60% hingga >90%** konsumsi listrik *captive coal* (>81 TWh/tahun) diserap pengolahan nikel di kawasan industri terpusat seperti **IMIP Morowali (Sulawesi Tengah)**, **Konawe (Sulawesi Tenggara)**, dan **IWIP Weda Bay (Halmahera, Maluku Utara)**.
- **Krisis Kesehatan & Keadilan Lingkungan Lokal**: Pemodelan **CREA & CELIOS** memperkirakan emisi $\text{PM}_{2.5}$, $\text{SO}_2$, dan $\text{NO}_x$ dari smelter dan *captive coal* di tiga provinsi pusat nikel memicu **3.800–5.000 kematian dini per tahun (2025–2030)** dengan kerugian ekonomi kesehatan **USD 2,63 miliar (~Rp40,7 triliun)/tahun pada 2025** naik ke **USD 3,42 miliar (~Rp53 triliun)/tahun pada 2030**—serta merusak mata pencaharian nelayan dan petani pesisir lokal. Secara nasional, mengecualikan *captive coal* dari *phase-out* 2040 berisiko menambah **27.000 kematian dini kumulatif** dan biaya kesehatan **USD 20 miliar (~Rp330 triliun)**.
- **Ancaman Daya Saing Ekspor 2026+**: Pemberlakuan **EU CBAM (*Carbon Border Adjustment Mechanism*)** fase definitif serta syarat paspor jejak karbon **EU Battery Regulation** mengancam langsung daya saing nikel & rantai pasok baterai EV Indonesia bila tetap ditopang batubara *captive*.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Kemenko Infrastruktur / Ditjen EBTKE Kementerian ESDM**, **Sekretariat JETP Indonesia**, **Pengelola Kawasan Industri Smelter (IMIP, IWIP, IHIP, Kaltara)**, dan **Lembaga Pembiayaan Hijau (*Blended Finance / ESG Banks*)**.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Indonesia menyuplai nikel untuk mobil listrik bersih dunia, tetapi membakar 19–31 GW batubara off-grid untuk meleburnya—warga Sulawesi & Maluku Utara menanggung polusinya, sementara ekspor kita terancam pajak karbon CBAM."*
   - *Akar Masalah*: Pengambil kebijakan dan pengelola kawasan industri belum memiliki sistem keputusan terbuka di tingkat koordinat aset yang menguji secara kuantitatif **berapa porsi *captive coal* yang secara ekonomis sudah bisa digantikan Surya–Angin–Hidro + BESS** di tiap lokasi smelter saat tarif karbon CBAM dan biaya eksternalitas kesehatan diperhitungkan.
3. **Katalog Dataset Resmi & Keterjangkauan (`05_KATALOG` — Hampir 100% `🟢 Tier 1`!)**:
   | Kode Katalog | Dataset & Sumber | Granularitas & Peran dalam Analisis | Kesiapan |
   |---|---|---|---|
   | `E-3` | **Global Energy Monitor (GEM) — Coal, Solar, Wind, Hydro & Geothermal Trackers** | **Tingkat unit pembangkit (Lat/Lon, MW, status *operating/construction/pre-permit*, *captive* vs *grid*, pemilik, tahun operasi)** | `🟢 Tier 1` (`.xlsx`) |
   | `C-9` | **Climate TRACE Indonesia (Asset-Level Emissions)** | Emisi GRK berbasis satelit per titik fasilitas pembangkit & smelter | `🟢 Tier 1` (`.csv`/GeoJSON) |
   | `E-15`, `E-7`, `E-8` | **NASA POWER API + Global Solar & Wind Atlas** | Insolasi surya & angin harian/jam-jaman (**1981–2026**) tepat di koordinat tiap klaster smelter untuk simulasi *dispatch* deterministik | `🟢 Tier 1` (API/GIS) |
   | `U-14` & `U-1` | **WorldPop Indonesia (Raster 100m)** + **GeoJSON 38 Prov / 514 Kab** | Menghitung jumlah penduduk riil dalam radius paparan **10 km, 25 km, dan 50 km** dari setiap cerobong *captive coal* | `🟢 Tier 1` (GeoTIFF/GeoJSON) |
   | `U-3`, `U-5`, `S-9`, `E-11` | **BPS PDRB/Kemiskinan Kab + Profil Kesehatan Kemenkes (ISPA) + IRENA LCOE** | Mengukur ketimpangan ekonomi lokal vs beban kesehatan + kurva penurunan biaya PLTS & BESS global | `🟢/🟡` |
4. **Konsep Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***NIKELBERSIH (CaptiveZero Atlas)*** — *"Memetakan 100% unit captive coal Indonesia, menghitung bauran termurah EBT+BESS di koordinat smelter, dan membuktikan titik balik pajak karbon CBAM."*
   - **Alur 4 Kata Kerja**: **`Map`** (Unit *Captive* & Populasi Terpapar) → **`Score`** (Risiko Ganda Kesehatan × CBAM) → **`Optimize`** (Mix Surya–Angin–Hidro + BESS per Koordinat) → **`Compare`** (*LCOE Crossover* & Penghematan Eksternalitas).

#### C. Pipeline Metode Statistik, AI & Data Science (Tahan Q&A 15 Menit FMIPA UGM)
1. **Lapis 1 — *Geospatial Multi-Radius Exposure & Environmental Justice Index***: Agregasi raster **WorldPop 100m** pada zona penyangga 10/25/50 km sekitar koordinat unit `E-3` GEM untuk menghasilkan *Population-Weighted Emission Exposure* per klaster smelter, lalu menguji ketimpangannya terhadap kemiskinan ($P_0, P_1$) dan PDRB non-tambang kabupaten (*Spatial Inequality Test*).
2. **Lapis 2 — *Deterministic Hourly Dispatch Optimization (LP/MILP) & Monte Carlo CBAM Crossover***: Menggunakan seri waktu **NASA POWER** (8.760 jam/tahun atau harian representatif multi-tahun) pada koordinat IMIP, IWIP, Konawe, dan Kaltara untuk menyelesaikan optimasi *Linear Programming* (`SciPy/PuLP`) kombinasi **PLTS + Angin + Hidro + BESS** pemenuh target substitusi beban 20%–70% dengan *reliability constraint* ketat. Dilanjutkan **10.000 iterasi Monte Carlo** atas volatilitas harga batubara, CAPEX BESS (IRENA), suku bunga (*komersial 9%* vs *blended finance JETP 4%*), dan tarif EU CBAM (USD 0–100/t$\text{CO}_2$) untuk menghasilkan kurva **Crossover Year ber-CI 95%**.
3. **Lapis 3 — *Unsupervised Priority Clustering (GMM / Ward) & Sensitivity/SHAP Attribution***: Mengelompokkan seluruh unit *captive coal* (divalidasi *Silhouette* & *Davies-Bouldin*) ke dalam 4 kuadran tindakan: *(1) Cancel Pipeline Now (Pre-Permit)*, *(2) Hibridisasi Cepat PLTS+BESS*, *(3) Interkoneksi PLTA Regional*, dan *(4) Retrofit/Monitor*, lengkap dengan dekomposisi sensitivitas faktor penentu LCOE.

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (aset koordinat GEM + Climate TRACE + WorldPop) · *Inclusive* (keadilan kesehatan warga Sulawesi/Malut & nelayan pesisir) · *Sustainable* (dekarbonisasi hilirisasi EV & mitigasi CBAM) · **SDG 7, SDG 3, SDG 9, SDG 12, SDG 13**.
- **Visual Utama A3 (*ATLAS*)**: Peta Indonesia menyorot titik merah *captive coal* (Sulawesi–Malut–Kalimantan) ditumpuk radius populasi & potensi surya/hidro + grafik *LCOE Crossover Curve (Captive Coal+CBAM vs EBT+BESS)* + Screenshot Simulator **NIKELBERSIH** + QR Code.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**:
  1. *"Apakah smelter RKEF/HPAL 24/7 bisa diganti 100% PLTS intermiten?"* → **Justru tidak!** Model kita memasang **Quality Gate (`UNMET BASELOAD RISK`)** yang jujur menunjukkan batas penetrasi ekonomis PLTS+BESS dan membuktikan kebutuhan *firm renewable* (PLTA Sulawesi/Kaltara) serta prioritas pembatalan unit *pre-permit* terlebih dahulu!
  2. *"Apakah dampak kesehatan per titik dihitung pakai dispersi kimia atmosfer?"* → Pisahkan tegas label: jumlah penduduk radius 10–50 km adalah **`[TERUKUR SPASIAL — WorldPop × GEM]`**, sedangkan valuasi kesehatan/kematian merujuk **`[PARAMETER LITERATUR — CREA/CELIOS]`** (bukan klaim model kimia 3D independen).

---

### PERINGKAT #2 (Skor 29,8/30) · *CO-CHAMPION · TERKUAT DI ENERGY JUSTICE & DATA 514 KAB/KOTA + 75.000 DESA*
## Mitos "99,83% Berlistrik": Ketimpangan BPP 3× Lipat (5.200 PLTD) & Optimasi Spasial Anti-Mangkrak Program 100 GW PLTS Desa 3T

#### A. Urgensi Nyata di Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Ilusi di Balik 99,83%**: Kementerian ESDM mencatat **Rasio Elektrifikasi (RE) nasional 99,82%–99,83%** dan **Rasio Desa Berlistrik (RD) 99,90%–99,92%** (2024–2025). Namun sisa wilayah belum berlistrik atau menyala terbatas terkonsentrasi tajam di **Papua (Papua Pegunungan, Papua Tengah, Papua Selatan, Papua Barat Daya), Maluku, dan NTT**, yang masih terus dikejar lewat program **Listrik Desa (Lisdes)** dan **Bantuan Pasang Baru Listrik (BPBL 900 VA gratis)** menuju target 2029–2030.
- **Disparitas Biaya Pokok Penyediaan (BPP) 3× Lipat**: PLN masih mengoperasikan sekitar **5.200 unit PLTD diesel (~2,37 GW) di ~2.130 lokasi terisolasi** (dengan roadmap terbaru memprioritaskan 746 lokasi target konversi PLTS; pasca fase awal 94–200 lokasi) yang membakar jutaan kiloliter BBM/solar per tahun. Mengacu **Kepmen ESDM No. 169.K/HK.02/MEM.M/2021** (yang tetap berlaku sebagai acuan selama belum diterbitkan revisi baru), BPP Pembangkitan Jawa–Bali hanya **~Rp900–1.100/kWh**, sementara **NTT, Maluku, dan Papua melonjak ke Rp2.000–3.041+/kWh**—padahal LCOE PLTS utilitas Indonesia telah turun ke kisaran **~USD 68/MWh (~Rp1.050–1.100/kWh)** dan **Permen ESDM No. 11 Tahun 2024** baru saja merelaksasi aturan TKDN PLTS untuk membuka pendanaan internasional!
- **Risiko Mangkrak Megaproyek 100 GW PLTS Desa / Koperasi Merah Putih (2025–2026)**: Pemerintah mencanangkan inisiatif **PLTS 100 GW** (sekitar **80 GW di ~80.000 desa** melalui Koperasi Desa/Kelurahan Merah Putih untuk mendukung ekonomi produktif seperti *cold storage* ikan dan pengolahan tani). Namun **IESR mengeluarkan peringatan keras**: sejarah proyek PLTS komunal hibah di Indonesia banyak **mangkrak pada tahun ke-3 hingga ke-7** karena: (1) pendekatan seragam (*one-size-fits-all*) mengabaikan kesiapan kelembagaan desa, (2) koperasi bukan utilitas listrik yang punya kemampuan teknis O&M, (3) **tidak disiapkannya dana cadangan penggantian baterai (*battery sinking fund*)**, dan (4) melesetnya anggaran di Papua/3T karena tingginya **Indeks Kemahalan Konstruksi (IKK)**.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Ditjen EBTKE & Ditjen Gatrik Kementerian ESDM**, **Unit Program Dedieselisasi & Listrik Desa PT PLN (Persero)**, **Kementerian Koperasi**, serta **Bappeda Kabupaten 3T (Papua, NTT, Maluku, Kepulauan)**.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Di atas kertas 99,83% Indonesia sudah berlistrik—namun wilayah 3T membakar solar 3× lebih mahal daripada Jawa, dan proyek raksasa 100 GW PLTS Desa terancam mangkrak di tahun ke-5 jika dibangun seragam tanpa kalibrasi IKK dan tata kelola baterai."*
3. **Katalog Dataset Resmi & Keterjangkauan (`05_KATALOG` — Granularitas Terdalam: 514 Kab/Kota + 75.000 Desa!)**:
   | Kode Katalog | Dataset & Sumber | Granularitas & Peran dalam Analisis | Kesiapan |
   |---|---|---|---|
   | `E-14` & `E-2` | **BPS Susenas & PODES (Listrik PLN, Non-PLN, Tanpa Listrik)** + **Statistik Gatrik/EBTKE** | Proporsi rumah tangga tanpa listrik PLN / bergantung genset mahal per **514 kab/kota** & 38 provinsi | `🟢/🟡` |
   | `U-8` | **Indeks Kemahalan Konstruksi (IKK) BPS (acuan Surabaya = 100)** | **Senjata rahasia!** Mengoreksi CAPEX pembangunan PLTS+BESS secara realistis di 514 kab/kota (Papua bisa 2–3× Jawa!) | `🟡 Tier 2` |
   | `U-10` | **Indeks Desa Membangun (IDM) Kemendesa PDTT** | Agregat **75.000+ desa** (IKS, IKE, IKL, status desa) untuk memodelkan **Indeks Kesiapan Kelembagaan Koperasi / Risiko Mangkrak** | `🟢 Tier 1` (`.xlsx`/`.csv`) |
   | `E-7` & `E-15` | **Global Solar Atlas + NASA POWER API (Harian 10 Tahun)** | *PVOUT* + distribusi **hari berawan berturut-turut (*p95 consecutive cloudy days*)** untuk menentukan rasio baterai BESS per kab/kota | `🟢 Tier 1` (API/GIS) |
   | `E-13`, `F-6`, `U-5`, `U-1` | **Kepmen BPP ESDM + Statistik PLN + Potensi Perikanan/Tani + Kemiskinan BPS + GeoJSON 514** | Baseline BPP daerah + identifikasi beban ekonomi produktif (*cold chain*/penggilingan) + peta *ATLAS* | `🟢/🟡` |
4. **Konsep Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***SURYAADIL 3T (TerangNusa Allocator)*** — *"Ukur biaya riil PLTS+BESS terkalibrasi IKK, cegah risiko mangkrak desa, dan optimalkan setiap triliun anggaran dedieselisasi 3T."*
   - **Alur 4 Kata Kerja**: **`Diagnose`** (BPP & Gap Listrik 514 Kab/Kota) → **`Size`** (Ukuran PLTS+BESS Terkalibrasi NASA POWER & IKK) → **`Guard`** (Skor Risiko Mangkrak IDM & Resep Model Bisnis) → **`Allocate`** (Optimasi Anggaran Rp X Triliun vs Alokasi Merata).

#### C. Pipeline Metode Statistik, AI & Data Science (Tahan Q&A 15 Menit FMIPA UGM)
1. **Lapis 1 — *Extreme-Cloud BESS Sizing & IKK-Calibrated Techno-Economic Modeling***: Dari seri harian 10 tahun **NASA POWER** di 514 centroid kab/kota, dihitung kuantil ke-95 panjang periode mendung (*autonomy days*) untuk menentukan kapasitas optimal PLTS (kWp) + BESS (kWh). CAPEX dikalibrasi secara deterministik dengan **`IKK_i / 100`**, lalu dihitung **LCOE Terkalibrasi IKK**, ***Mandatory Battery Replacement Sinking Fund* (Rp/kWh)** untuk siklus penggantian tahun ke-5–7, dan selisih penghematan terhadap **BPP PLTD** (dengan uji sensitivitas Monte Carlo).
2. **Lapis 2 — *Spatial Typology Clustering (PCA + GMM / K-Means, n = 514)***: Mengelompokkan 514 kab/kota atas 3 sumbu — *(1) Defisit Listrik & BPP*, *(2) Kelayakan LCOE-IKK*, *(3) Kesiapan Kelembagaan Desa (IDM 75.000 desa)* — menjadi **3 Model Bisnis Anti-Mangkrak** (selaras taksonomi IESR): *Tier A (Koperasi Mini-Utility)*, *Tier B (EaaS Operator Profesional + Jangkar Cold-Chain)*, dan *Tier C (Wajib O&M Terpusat PLN/Swasta — Dilarang Hibah Lepas!)*.
3. **Lapis 3 — *Budget-Constrained Integer Linear Programming (Knapsack/MILP) & Policy Backtest***: Mengoptimasi alokasi anggaran negara Rp 5 T – Rp 100 T guna memaksimalkan **(Penghematan Subsidi Solar + Penurunan Emisi + Rumah Tangga 3T Teraliri)** di bawah kendala *equity floor* Indonesia Timur, lalu melakukan ***Counterfactual Backtest*** terhadap skenario alokasi merata (*one-size-fits-all*)!

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (`n = 514` kab/kota + agregat 75.000 desa IDM) · *Inclusive* (**paling kuat secara harfiah pada *Energy Justice*** Jawa vs Papua/NTT/Maluku) · *Sustainable* (memutus impor solar diesel & mencegah aset PLTS mangkrak) · **SDG 7, SDG 10, SDG 1, SDG 8, SDG 13**.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**:
  1. *"Apakah IDM Kemendesa valid sebagai proksi risiko mangkrak PLTS?"* → Jelaskan jujur bahwa belum tersedia basis data nasional terbuka berisi status hidup/mati seluruh PLTS hibah lama; karena itu IDM (IKS/IKE/IKL) dipakai sebagai **indeks kesiapan kelembagaan struktural (`[HASIL MODEL / PROKSI KELEMBAGAAN]`)** yang divalidasi secara kualitatif oleh temuan evaluasi IESR/Bappenas.
  2. *"Bukankah BPP Kepmen ESDM 169.K/2021 berbasis data 2020?"* → Betul dan justru juri akan menghargai ketelitian ini! Jelaskan ketentuan peralihan Kepmen ESDM bahwa angka tersebut tetap menjadi acuan hukum resmi jika belum diterbitkan revisi sub-sistem baru, **ditambah** sediakan *slider* eskalasi harga solar/BPP di prototipe untuk uji sensitivitas 2026!

---

### PERINGKAT #3 (Skor 29,2/30) · *BLUE OCEAN INKLUSIVITAS PEKERJA & PEMDA TAMBANG*
## Paradoks *Just Transition* Jantung Batubara: Risiko Guncangan Fiskal DBH & PHK (Kaltim–Kalsel–Sumsel) vs Konversi Lahan Eks-Tambang Menjadi PLTS (*Mine-to-Solar*)

#### A. Urgensi Nyata di Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Mengapa Transisi Batubara Tersendat Secara Politik-Ekonomi?**: Di hilir, pensiun dini PLTU pilot JETP (**Cirebon-1** & **Pelabuhan Ratu**) tersendat di 2025–2026. Di hulu, **Permen ESDM No. 10/2025** menegaskan transisi wajib berprinsip berkeadilan (*just transition*), tetapi daerah penghasil batubara menghadapi ketakutan nyata akan krisis APBD dan PHK.
- **Ketergantungan Fiskal Akut di Bawah UU HKPD**: Di bawah **UU No. 1 Tahun 2022 (UU HKPD)**, pembagian royalti **DBH Minerba** mengalokasikan **32% ke Kabupaten/Kota Penghasil** (plus 16% Provinsi & 32% kab/kota berbatasan/pemerataan). Kajian **IESR** (*Just Transition in Indonesia's Coal Producing Regions*) mencatat ketergantungan APBD terhadap DBH batubara mencapai rata-rata **~27% di Kab. Paser (Kaltim)** dan **~20% di Kab. Muara Enim (Sumsel)**, sementara pertambangan menyumbang **>40% PDRB Kalimantan Timur** (termasuk Kutai Kartanegara, Kutai Timur, Berau, dan kabupaten sentra Kalsel).
- **Kerentanan Tenaga Kerja Lokal**: Kementerian ESDM mencatat **>300.000 pekerja langsung** di sektor pertambangan (belum termasuk ratusan ribu pekerja jasa/informal lokal yang hidup dari ekonomi lingkar tambang). Ironisnya, temuan lapangan IESR menunjukkan warga Ring 1 (seperti di Tanjung Enim & Batu Kajang) sering kurang terserap posisi teknis tinggi tambang karena gap sertifikasi, namun tetap menjadi kelompok paling rentan saat tambang menyusut!
- **Peluang Emas *Mine-to-Solar***: Laporan **GEM (*Bright Side of the Mine*)** dan **IESR** menempatkan Indonesia di jajaran teratas dunia untuk konversi lahan bekas tambang terbuka (*bare land / post-mining voids*) menjadi PLTS utilitas **tanpa konflik lahan sawah/hutan** karena telah memiliki jalan akses & jaringan transmisi eksisting—bahkan pilot awal sudah berjalan lewat kolaborasi **PTBA & Pertamina NRE** (Ombilin & Tanjung Enim), sejalan dengan kewajiban **Rencana Pascatambang ESDM (PP 78/2010 & Permen ESDM 26/2018)**.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Bappenas (Tim Transisi Berkeadilan / IKI-JET)**, **DJPK Kementerian Keuangan** (perancang reformasi DBH), **Bappeda Kabupaten Penghasil Batubara** (Kutai Kartanegara, Paser, Kutai Timur, Berau, Muara Enim, Lahat, Tanah Bumbu, Tabalong), serta **Pemegang IUP Tambang** (penyusun Rencana Pascatambang).
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Transisi energi macet karena kabupaten tambang takut APBD-nya jebol dan warganya kehilangan kerja—padahal ratusan ribu hektar lubang bekas tambang mereka justru merupakan 'tambang matahari' paling siap di Indonesia tanpa menggusur satu hektar sawah pun."*
3. **Katalog Dataset Resmi & Keterjangkauan (`05_KATALOG`)**:
   | Kode Katalog | Dataset & Sumber | Granularitas & Peran dalam Analisis | Kesiapan |
   |---|---|---|---|
   | `E-3` (ext.) | **GEM Global Coal Mine Tracker (GCMT) & Coal Plant Tracker (GCPT)** | Koordinat WGS 84 tiap pit tambang Kalimantan–Sumatra, produksi (Mtpa), estimasi jumlah pekerja, & lokasi PLTU mulut tambang | `🟢 Tier 1` (`.xlsx`) |
   | `U-7` | **DJPK Kemenkeu (SIKD) — Realisasi APBD & DBH SDA/Minerba (514 Kab/Kota)** | Seri historis % ketergantungan APBD setiap kabupaten terhadap DBH batubara/Minerba | `🟢 Tier 1` (`.xlsx`/`.csv`) |
   | `U-3` & `U-6` | **BPS PDRB Sektoral (Kategori B: Pertambangan) & Sakernas Tenaga Kerja** | Pangsa ekonomi ekstraktif & eksposur tenaga kerja formal/informal per wilayah | `🟢 Tier 1` (`.xlsx`/API) |
   | `E-7` & `E-15` | **Global Solar Atlas + NASA POWER API** | Radiasi surya (*PVOUT*) persis di koordinat pit tambang GCMT | `🟢 Tier 1` (API/GIS) |
   | `U-2`, `U-5`, `U-9`, `U-1` | **IPM, Kemiskinan BPS, IDSD BRIN (514 Kab/Kota), & GeoJSON 514** | Mengukur kapasitas adaptif diversifikasi ekonomi non-tambang + peta *ATLAS* | `🟢/🟡` |
4. **Konsep Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***ADILTRANSISI (TambangSurya Planner)*** — *"Uji guncangan APBD & pekerja di kabupaten batubara hingga 2040, cocokkan lahan eks-tambang menjadi PLTS, dan rancang formula DBH Hijau yang adil."*
   - **Alur 4 Kata Kerja**: **`Expose`** (Kerentanan DBH & Pekerja 514 Kab) → **`Stress-Test`** (Skenario Penurunan Batubara 2026–2040) → **`Repurpose`** (Kelayakan *Mine-to-Solar* per Pit GEM) → **`Rebalance`** (Simulasi *Green DBH* & *Green Jobs*).

#### C. Pipeline Metode Statistik, AI & Data Science (Tahan Q&A 15 Menit FMIPA UGM)
1. **Lapis 1 — *Just Transition Vulnerability Index (JT-VI) via Entropy-TOPSIS / PCA (n = 514)***: Pembobotan objektif 3 pilar: **Eksposur Fiskal** (% DBH Minerba/APBD DJPK), **Eksposur Ekonomi–Kerja** (% PDRB Tambang + pekerja GCMT/Sakernas), dan **Invers Kapasitas Adaptif** (IDSD BRIN/IPM) → memetakan *hotspot* paling kritis di Kaltim, Kalsel, dan Sumsel.
2. **Lapis 2 — *Panel Econometrics & Monte Carlo Fiscal Cliff Simulation (2026–2040)***: Estimasi elastisitas penerimaan DBH & pertumbuhan PDRB kabupaten terhadap volume/harga batubara memakai **Fixed-Effects Panel Regression** (data panel DJPK + BPS), lalu mensimulasikan skenario kontraksi batubara (-20%, -40%, -65%) dalam **10.000 iterasi Monte Carlo** untuk memetakan **Defisit APBD Tahunan**, ***Fiscal Cliff Year***, dan **Pekerja Berisiko PHK** ber-CI 95%.
3. **Lapis 3 — *Spatial Mine-to-Solar Suitability & Green-Job Replacement Model***: Menilai setiap pit GCMT berdasarkan *PVOUT* NASA POWER + jarak ke PLTU/gardu induk terdekat + luasan terganggu (nol konflik sawah/hutan) dengan **Quality Gate** (*tambang >50 km dari grid / iradiasi rendah otomatis dialihkan ke diversifikasi non-surya*), lalu menghitung **Green Job Replacement Ratio** (koefisien *job-year/MW* IRENA/IESR) dan simulasi skema **DBH Hijau**.

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (514 kab/kota DJPK+BPS + pit GCMT) · *Inclusive* (**definisi autentik *Just Transition*** — tidak meninggalkan pekerja & daerah penghasil batubara) · *Sustainable* (reklamasi produktif lubang tambang menjadi energi bersih) · **SDG 7, SDG 8, SDG 10, SDG 13, SDG 15**.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Pekerja konstruksi PLTS bersifat temporer (1–2 tahun), sedangkan O&M jauh lebih sedikit daripada tambang* → **Jawab dengan sangat jujur!** Pisahkan tegas di prototipe & infografis antara **lapangan kerja konstruksi (jangka pendek)** vs **O&M permanen (jangka panjang)**, sehingga jelas bahwa *Mine-to-Solar* adalah **salah satu pilar bantalan** (bukan obat tunggal) yang harus didampingi *Green DBH* untuk diversifikasi ekonomi lokal!

---

### PERINGKAT #4 (Skor 28,5/30) · *TERKUAT DI WATER–ENERGY–FOOD NEXUS & RUPTL 2025–2034*
## *Spatial Mismatch* Jawa–Bali vs Luar Jawa: Optimasi *Zero-Land-Conflict Floating Solar* (~259 Waduk PUPR) & Zona Aman Nelayan KJA Menuju *Green Super Grid*

#### A. Urgensi Nyata di Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Paradoks Geografi Kelistrikan & RUPTL 2025–2034**: Lebih dari **70% permintaan listrik Indonesia terkonsentrasi di Jawa–Bali**, yang secara historis justru mengalami *oversupply* kontrak PLTU (*take-or-pay*), kepadatan penduduk ekstrem, harga tanah mahal, dan konflik alih fungsi **Lahan Baku Sawah (LBS)** jika dibangun PLTS darat skala utilitas. Sebaliknya, potensi EBT *bankable* raksasa (333 GW IESR) tersebar di Sumatra, Kalimantan, Sulawesi, dan Nusa Tenggara. Untuk menjembatani ketimpangan ini, **RUPTL 2025–2034 (Kepmen ESDM 188.K/2025)** merencanakan **47.758 kms transmisi *Green Super Grid*** (~USD 183 miliar), **17,1 GW Surya**, **11,7 GW Hidro**, dan **10,3 GW *Storage***.
- **Terobosan Regulasi *Floating Solar* (Permen PUPR No. 7 Tahun 2023)**: Melalui **Pasal 105B ayat (6)**, pemerintah melonggarkan batas pemanfaatan luas genangan waduk untuk PLTS Terapung dari sebelumnya 5% (Permen PUPR 6/2020) menjadi **hingga 20% (bahkan dapat melebihi 20% dengan kajian & rekomendasi Komisi Keamanan Bendungan)**. Indonesia memiliki sekitar **259 bendungan rampung (250–290+ termasuk *on-going*)** dengan potensi PLTS Terapung mencapai **~89,4 GWp** (kajian IESR mencakup danau alam & waduk buatan). Menyusul suksesnya **PLTS Terapung Cirata (192 MWp / 145 MWac; baru memakai ~4% permukaan genangan)**, PLN menggarap pipeline **Saguling, Karangkates (Sutami), dan Singkarak** yang dapat langsung menumpang gardu induk PLTA eksisting (*zero new grid*)!
- **Manfaat Konservasi Air vs Risiko Sosial KJA**: Di wilayah *high water stress* seperti Jawa–Bali–NTT (peringkat #10 risiko kekeringan dunia di WRI Aqueduct 4.0), penutupan sebagian permukaan waduk oleh FPV sekaligus **menekan evaporasi air irigasi** dan meningkatkan efisiensi panel (+5–10% efek pendinginan air). Namun kajian sosial di Cirata (*Dala Institute*) memperingatkan **potensi konflik ruang hidup pembudidaya Keramba Jaring Apung (KJA) dan nelayan tradisional** bila ekspansi 20% dilakukan tanpa zonasi partisipatif yang adil.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Divisi Perencanaan Sistem PT PLN (Persero)** (pelaksana RUPTL 2025–2034 & *Super Grid*), **Ditjen Sumber Daya Air (SDA) & Komisi Keamanan Bendungan Kementerian PU**, serta **Pengembang IPP Surya/Hidro**.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Jawa–Bali menyerap >70% listrik nasional tetapi tak punya tanah bebas untuk PLTS tanpa mengorbankan sawah—sementara ~259 waduk PUPR menyimpan puluhan GW energi surya siap sambung ke PLTA eksisting sekaligus menghemat air irigasi, asalkan tidak menggusur ruang nelayan keramba."*
3. **Katalog Dataset Resmi & Keterjangkauan (`05_KATALOG`)**:
   | Kode Katalog | Dataset & Sumber | Granularitas & Peran dalam Analisis | Kesiapan |
   |---|---|---|---|
   | Ext. GIS | **Global Reservoir and Dam Database (GRanD) / HydroLAKES + Daftar Bendungan Kemen PU** | Koordinat, luas genangan ($\text{km}^2$), volume, dan status fungsi PLTA/irigasi waduk se-Indonesia | `🟢/🟡` |
   | `E-3` & `E-4` | **GEM & WRI Global Power Plant Database** | Memetakan pusat *oversupply* PLTU Jawa–Bali, jarak waduk ke PLTA/gardu induk, & kapasitas eksisting | `🟢 Tier 1` (`.xlsx`/`.csv`) |
   | `C-14` | **WRI Aqueduct 4.0 (Baseline & CMIP6 2030/2050)** | Skor *Baseline Water Stress* & risiko kekeringan per DAS tempat waduk berada | `🟢 Tier 1` (`.gpkg`/`.csv`) |
   | `E-7`, `E-8`, `E-15` | **Global Solar/Wind Atlas + NASA POWER API (20 Tahun)** | Radiasi surya (*PVOUT*), suhu, angin (estimasi evaporasi), & anomali kekeringan El Niño per koordinat waduk | `🟢 Tier 1` (API/GIS) |
   | `F-8`, `U-4`, `E-13`, `U-1` | **Lahan Baku Sawah (LBS) + Kepadatan Penduduk BPS + Statistik PLN/RUPTL + GeoJSON** | Mengukur tekanan konflik sawah darat, *spatial mismatch* beban listrik vs potensi EBT 333 GW IESR | `🟢/🟡` |
4. **Konsep Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***SURYAAPUNG ATLAS (GridNusantara Optimizer)*** — *"Menyaring waduk PUPR terbaik untuk PLTS terapung yang menyelamatkan sawah, menghemat air kekeringan, dan mengunci zona aman nelayan KJA."*
   - **Alur 4 Kata Kerja**: **`Detect`** (*Spatial Mismatch* Beban vs Potensi EBT) → **`Screen`** (Waduk PUPR × *Water Stress* × Tekanan Sawah LBS) → **`Simulate`** (Cakupan 5–20% Permen PUPR 7/2023 + Zona Lindung KJA + El Niño) → **`Prioritize`** (*Pareto Ranking* Waduk & Koridor *Super Grid*).

#### C. Pipeline Metode Statistik, AI & Data Science (Tahan Q&A 15 Menit FMIPA UGM)
1. **Lapis 1 — *Spatial Energy Mismatch Quantification (Gini Spasial & Location Quotient)***: Menghitung kesenjangan matematis antara sebaran penjualan listrik/PDRB vs potensi EBT *bankable* IESR (333 GW) antar-regional grid Indonesia untuk membuktikan mengapa Jawa membutuhkan ekspansi *non-land* (*floating solar*) beriringan dengan prioritisasi koridor *Green Super Grid*.
2. **Lapis 2 — *Hydro-Meteorological FPV, Evaporation-Saving & El Niño Stress Model***: Menggunakan deret waktu 20 tahun **NASA POWER** per koordinat waduk untuk menghitung output listrik FPV (skenario 5%–20% Permen PUPR 7/2023 + koreksi pendinginan air) serta estimasi **volume air ($\text{m}^3$/tahun) yang tercegah dari evaporasi** (*Penman-Monteith* / metode empiris suhu-angin-radiasi) di waduk *high water stress* (WRI Aqueduct 4.0), sekaligus menguji penurunan ketersediaan air pada tahun El Niño ekstrem (mis. 2015, 2019, 2023).
3. **Lapis 3 — *Multi-Objective Pareto Optimization (Energi × Konservasi Air × Proteksi Lahan Sawah & KJA)***: Menyusun peringkat *Pareto-optimal* waduk prioritas fase 1–3 dengan kendala keras (**Quality Gate**: menyisakan zona aman KJA/navigasi dan membatasi cakupan ≤10% pada waduk rawan surut ekstrem!).

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (waduk GRanD/PUPR + WRI Aqueduct + NASA POWER + RUPTL) · *Inclusive* (menyelamatkan sawah petani Jawa dari konversi & menjamin zona ruang hidup nelayan KJA waduk) · *Sustainable* (energi surya + konservasi air irigasi di tengah ancaman kekeringan CMIP6) · **SDG 7, SDG 6, SDG 2, SDG 9, SDG 13**.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Tidak semua waduk di GRanD memiliki data aktual jumlah keramba KJA atau batimetri* → Jujur cantumkan sebagai batasan model (`[BUTUH VERIFIKASI BWS/DKP]`); jadikan **persentase zona lindung KJA sebagai parameter tuas *What-If* yang dapat disesuaikan** pengelola waduk di prototipe!

---

### PERINGKAT #5 (Skor 28,5/30) · *TERKUAT DI BIOENERGI SIRKULAR & ANTI-GREENWASHING*
## "Transisi Hijau yang Mengancam Hutan": Audit Spasial *Co-Firing* 52 PLTU — Mengganti Ancaman 2,3 Juta Ha HTE dengan Limbah Sawit, Sekam Padi, & Sampah Kota (SIPSN)

#### A. Urgensi Nyata di Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Ekspansi Pesat *Co-Firing* di Bawah Permen ESDM 12/2023**: Bioenergi merupakan penyumbang kapasitas EBT terbesar #2 di Indonesia (**3,15 GW**). Melalui **Permen ESDM No. 12 Tahun 2023**, PLN & PLN EPI memperluas pencampuran biomassa (1%–10%) pada PLTU dari realisasi **1,62 juta ton di 47 PLTU (2024)** *(1,67 juta MWh; -1,87 juta ton $\text{CO}_2$)* melonjak menjadi **~2,35–2,4 juta ton di hingga 52 PLTU (2025)** *(-2,72 juta ton $\text{CO}_2\text{e}$)*, dengan target jangka panjang mencapai **10,2 juta ton biomassa/tahun** (52 lokasi / 107 unit PLTU).
- **Ancaman Deforestasi HTE & Konflik Agraria**: Kajian **Trend Asia** & koalisi lingkungan menghitung bahwa memenuhi 10,2 juta ton biomassa/tahun berbasis pelet kayu membutuhkan sedikitnya **2,3 juta hektar Hutan Tanaman Energi (HTE)**—memicu risiko besar deforestasi hutan alam, **hutang karbon netto positif (*carbon payback* puluhan tahun)**, dan konflik agraria dengan masyarakat pengelola lahan (seperti disorot di lahan Perhutani Jawa Barat).
- **Paradoks Limbah Melimpah yang Membusuk**: Di sisi lain, Indonesia sebagai produsen sawit #1 dunia & negara agraris menghasilkan puluhan juta ton **residu sawit (tandan kosong/EFB, cangkang, serat, POME)** dan **sekam padi**, sementara data **SIPSN KemenLH** menunjukkan **65%–75% sampah perkotaan nasional masih tak terkelola** (didominasi organik/biomassa yang membusuk melepas gas metana $\text{CH}_4$ 28–80× lebih kuat dari $\text{CO}_2$!). Karena rantai pasok limbah terfragmentasi, pengembang sering memilih jalan pintas ke konsesi kayu HTE!

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **PT PLN Energi Primer Indonesia (PLN EPI)**, **Ditjen EBTKE Kementerian ESDM**, **Ditjen PSLB3 Kementerian Lingkungan Hidup**, serta **Pemda & BUMDes** di radius 50–100 km dari 52 PLTU.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Demi menekan emisi 52 PLTU, target 10,2 juta ton biomassa justru mengancam 2,3 juta hektar hutan alam untuk HTE—padahal di radius 100 km dari PLTU-PLTU itu menumpuk jutaan ton sekam padi, limbah sawit, dan sampah kota SIPSN yang membusuk melepas metana."*
3. **Katalog Dataset Resmi & Keterjangkauan (`05_KATALOG` — 100% `🟢 Tier 1`!)**:
   | Kode Katalog | Dataset & Sumber | Granularitas & Peran dalam Analisis | Kesiapan |
   |---|---|---|---|
   | `E-3` | **GEM Global Coal Plant Tracker** | Koordinat eksak, kapasitas MW, tipe *boiler*, & estimasi konsumsi batubara tahunan 52+ PLTU target *co-firing* PLN | `🟢 Tier 1` (`.xlsx`) |
   | `C-5` | **SIPSN KemenLH (514 Kab/Kota)** | Timbulan sampah, komposisi organik/kayu/plastik, & volume sampah tak terkelola (bahan baku RDF/pelet sampah) | `🟢 Tier 1` (`.xlsx`) |
   | `F-5` & BPS | **BPS KSA Produksi Padi & Statistik Perkebunan Kelapa Sawit (514 Kab/Kota)** | Basis kalkulasi deterministik rasio residu (**RPR**) sekam padi & tandan kosong/cangkang sawit per kabupaten | `🟢 Tier 1` (`.xlsx`/API) |
   | `C-13` | **Global Forest Watch (514 Kab/Kota)** | Tutupan hutan primer & laju deforestasi 2001–2025 untuk menandai ***Red-Flag Deforestation Risk*** sekitar PLTU | `🟢 Tier 1` (`.csv`/`.xlsx`) |
   | `U-15`, `F-4`, `U-8`, `U-1` | **OpenStreetMap (Jarak Logistik), ST2023, IKK BPS, & GeoJSON 514** | Perhitungan jarak angkut 50–100 km, ongkos logistik, & estimasi potensi pendapatan petani/BUMDes | `🟢/🟡` |
4. **Konsep Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***BIOSIRKULAR AUDIT (LimbahKeDaya Optimizer)*** — *"Mencocokkan 52 PLTU dengan surplus sekam, sawit, dan sampah SIPSN dalam radius 100 km—serta memasang batas aman co-firing agar nol hektar hutan dibabat jadi HTE."*
   - **Alur 4 Kata Kerja**: **`Audit`** (Kebutuhan 52 PLTU vs Risiko Hutan GFW) → **`Match`** (Surplus Limbah Sekam, Sawit & SIPSN Radius 50–100 km) → **`Price`** (Biaya Logistik & Pendapatan Tambahan Petani/Pemda) → **`Cap`** (Batas Aman % *Co-Firing* Anti-Deforestasi).

#### C. Pipeline Metode Statistik, AI & Data Science (Tahan Q&A 15 Menit FMIPA UGM)
1. **Lapis 1 — *Spatial Catchment Supply-Demand Matching (Radius 50–100 km)***: Menghitung kebutuhan kalor & tonase biomassa (pada skenario 3%, 5%, 10%) per titik PLTU `E-3` GEM, lalu mencocokkannya dengan surplus limbah murni (sekam padi + residu sawit + RDF sampah SIPSN dikalikan koefisien *availability factor* konservatif) dari seluruh kabupaten dalam radius logistik 50–100 km menggunakan ***Transportation Cost-Decay Optimization*** (`SciPy/PuLP`).
2. **Lapis 2 — *Zero-Deforestation Feasibility Cap & Spatial Risk Clustering***: Mengklasifikasikan 52 PLTU menjadi **3 Zona Ketat**: *Zona Hijau* (100% tercukupi limbah murni lokal), *Zona Kuning* (memerlukan agregator BUMDes/fasilitas RDF), dan *Zona Merah* (defisit limbah & berdekatan dengan hutan primer GFW → **memasang `ZERO-DEFORESTATION CAP`** pada % maksimal co-firing berbasis limbah murni dan melarang ekspansi HTE!).
3. **Lapis 3 — *Lifecycle Carbon-Payback & Inclusive Co-Benefit Modeling***: Membandingkan kurva emisi kumulatif 30 tahun antara **Limbah Murni (penurunan instan + pengurangan metana $\text{CH}_4$ TPA)** vs **HTE Konversi Lahan (hutang karbon 10–30 tahun)**, serta mengestimasi tambahan pendapatan petani/BUMDes dan penghematan *tipping fee* TPA Pemda.

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (52 titik PLTU + 514 kab/kota SIPSN, BPS & GFW) · *Inclusive* (mencegah konflik agraria HTE & membuka pendapatan baru bagi petani/BUMDes/Pemda dari limbah) · *Sustainable* (melindungi hutan primer & memangkas metana TPA) · **SDG 7, SDG 11, SDG 12, SDG 13, SDG 15**.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Tidak semua sekam/residu sawit bebas pakai—sebagian sudah dipakai untuk pakan, bata, atau boiler internal pabrik kelapa sawit (PKS)* → **Kunci metodologis jujur**: wajib gunakan ***Surplus Availability Factor*** yang konservatif (bukan 100% produksi teoritis!) dan sediakan *slider* faktor ketersediaan di prototipe agar juri melihat uji sensitivitasnya secara transparan, plus akui batasan teknis *slagging/fouling* kadar alkali sekam pada *boiler* PC!

---

## 4. Transparansi Seleksi: Mengapa 3 Kandidat Populer Lain Sengaja Dieliminasi / Diparkir?

Mengikuti disiplin matriks *Core vs Skip* dari `CALIBER-2026` (`03` §4) dan audit ketahanan data di Q&A FMIPA UGM, berikut 3 topik *Renewable Energy* populer yang **sengaja tidak dimasukkan ke Top 5 utama** (namun elemen kuatnya dapat dicangkokkan ke Top 1–3):

| Kandidat yang Dieliminasi / Diparkir | Alasan Strategis & Audit Risiko Data Berdasarkan Knowledge Base |
| :--- | :--- |
| **1. Realokasi Subsidi Energi Fosil APBN (Rp210,1 T di 2026; Impor LPG 83,97%) Menuju *Clean Cooking* / Kompor Induksi 2027** | **Urgensi fiskal luar biasa tinggi** (~50% subsidi barang bocor ke desil atas; potensi hemat **Rp76–116 T/thn** menurut ETP Forum/IESR; ketergantungan impor LPG naik dari 80,58% di 2025 ke 83,97% di 2026). **Namun diparkir karena 2 risiko juri**: (a) data mikro Susenas per desil pendapatan untuk memodelkan kebocoran subsidi per 514 kab/kota bersifat **berbayar/tertutup** di BPS (tidak `🟢 Tier 1`, rawan diserang asumsi saat Q&A); (b) kompor listrik yang masih disuplai grid batubara (>60%) rawan dipertanyakan relevansinya pada subtema ***Renewable Energy***. **Solusi Cerdas**: Angka penghematan Rp76–116 T/thn ini **dicangkokkan langsung sebagai modul sumber pembiayaan (*fiscal benchmark*)** di dalam **Topik #2 (*SURYAADIL 3T*)** dan **Topik #3 (*ADILTRANSISI*)**! |
| **2. Evaluasi Penghapusan Ekspor-Impor & Sistem Kuota PLTS Atap Industri/Komersial (Permen ESDM No. 2 Tahun 2024)** | Isu sangat nyata bagi dunia usaha, tetapi **terkendala ketersediaan data terbuka granular**: data kuota dan sisa *hosting capacity* per **Gardu Induk (GI)** PLN tidak tersedia dalam satu tabel publik nasional yang rapi untuk diolah secara statistik, dan dimensi ***Inclusive*** (kelompok rentan/kesenjangan wilayah) jauh lebih lemah dibanding Topik #1–#5. |
| **3. Peta Potensi EBT 3.687 GW Generik, Adopsi EV–SPKLU, atau Panas Bumi (Geotermal) Murni** | (a) *"Potensi 3.687 GW vs realisasi kecil"* adalah **jebakan jawaban pertama ChatGPT (`02` I-4)** tanpa paradoks operasional; (b) Adopsi EV & SPKLU masih >80% terpusat di Jawa–Bali (lemah di inklusivitas 3T); (c) Geotermal (cadangan #2 dunia, terpasang 2,74 GW) terbentur kurangnya dataset terbuka biaya eksplorasi sumur & risiko geologi seragam per WKP untuk pemodelan statistik/AI yang presisi. |

---

## 5. Panduan Keputusan Tim & Antisipasi 5 Pertanyaan "Pembantai" Juri FMIPA UGM

### 5.1 Decision Cheat-Sheet untuk Mengunci 1 Topik Final (Gate 0: 6–10 Desember 2026)

| Jika Kekuatan Utama Tim Adalah... | Pilih Topik | Keunggulan Kompetitif Mutlak di Hadapan Juri UGM |
|---|---|---|
| **Optimasi Energi/MILP, Simulasi Monte Carlo, Big Geospatial Data (`🟢 Tier 1`), & Ingin Paradoks Paling "Menampar"** | **PERINGKAT #1 — *NIKELBERSIH* (*Captive Coal* Hilirisasi Nikel/EV)** | **Skor Sempurna 30/30.** Hampir nol pesaing mahasiswa yang mengolah GEM unit-level + Climate TRACE + WorldPop 100m + NASA POWER 8.760 jam. Narasi *"EV dunia dibakar batubara gelap, warga lokal menanggung 3.800–5.000 kematian/thn, ekspor terancam CBAM"* sangat kuat secara data, emosi, dan ekonomi global. |
| **Data Nasional 514 Kab/Kota + 75.000 Desa, Kebijakan Publik/APBN, & Ingin Menang Telak di Pilar *Inclusive (Energy Justice)*** | **PERINGKAT #2 — *SURYAADIL 3T* (Dedieselisasi 5.200 PLTD & Anti-Mangkrak 100 GW PLTS Desa)** | **Co-Champion 29,8/30.** Paling membumi dengan agenda nasional 2025–2026 (100 GW PLTS Koperasi Merah Putih). Kalibrasi LCOE pakai **IKK BPS 514 kab/kota** + prediksi risiko mangkrak pakai **IDM 75.000 desa** + *Budget Allocator Optimizer* terasa seperti sistem kebijakan resmi level kementerian. |
| **Ekonometrika Panel, Kebijakan Fiskal Daerah (DJPK), & Ingin Sudut Pandang Paling Anti-Mainstream (*Just Transition*)** | **PERINGKAT #3 — *ADILTRANSISI* (Kaltim–Kalsel–Sumsel *Mine-to-Solar* & DBH Hijau)** | **Wildcard Orisinalitas #1.** Membela ratusan ribu pekerja & APBD kabupaten tambang dengan data GEM Coal Mine + DJPK DBH Minerba + *Mine-to-Solar* adalah narasi dewasa yang sangat dihargai juri akademisi. |
| **GIS/Hidrologi, *Water–Energy–Food Nexus*, & Ingin Visual Peta Waduk + *Super Grid* RUPTL 2025–2034** | **PERINGKAT #4 — *SURYAAPUNG* (*Floating Solar* ~259 Waduk PUPR & Zona KJA)** | Sangat kuat pada tema *ATLAS* & langsung mengaitkan regulasi terbaru **Permen PUPR 7/2023** + **WRI Aqueduct 4.0**. |
| **Riset Operasi Logistik Spasial, Ekonomi Sirkular, & Isu Sampah/Hutan** | **PERINGKAT #5 — *BIOSIRKULAR* (Audit *Co-Firing* 52 PLTU Anti-HTE)** | 100% data `🟢 Tier 1` (GEM + SIPSN 514 + BPS + GFW) dengan fitur *Zero-Deforestation Cap* yang sangat tajam dan relevan dengan **Permen ESDM 12/2023**. |

### 5.2 Antisipasi 5 Pertanyaan "Pembantai" Juri Statistika FMIPA UGM (Berlaku Lintas Topik)
1. **"Kenapa tidak cukup pakai laporan IESR / GEM / Dashboard ESDM yang sudah ada?"**  
   → *Jawaban*: Laporan & portal eksisting bersifat **statis dan terpisah antar-kementerian (silo)**. Prototipe kita melakukan **fusi data lintas-sektor** (mis. GEM × WorldPop × NASA POWER, atau BPS × IKK × IDM × BPP) yang digerakkan oleh **mesin optimasi & simulator deterministik *real-time*** untuk menghasilkan keputusan alokasi spesifik per lokasi beserta bukti hitungannya.
2. **"Angka LCOE, penghematan biaya, dan dampak kesehatan/pekerjaan di prototipe kalian itu hasil lapangan atau karangan asumsi?"**  
   → *Jawaban*: Kunci `CLAIMS_REGISTER.md` sejak hari pertama (`04` §6 #5). Setiap angka ditandai transparan `[DATA RESMI]`, `[HASIL MODEL]`, atau `[SIMULASI/ASUMSI — EDITABLE]`, disajikan dengan **Confidence Interval 95% (Monte Carlo)** atau rentang sensitivitas, serta dibuka rumusnya di panel ***"Buka Hitungannya"***.
3. **"Bagaimana kalian menjamin model ML/Optimasi bebas *data leakage*, multikolinearitas, dan bias spasial?"**  
   → *Jawaban*: Terapkan *Spatial Block / Temporal Cross-Validation* (bukan *random split*), uji *Global Moran's I* pada residual spasial, laporkan VIF / *Silhouette / BIC*, dan cantumkan **Quality Gate / Abstain Rule** yang menahan rekomendasi otomatis pada wilayah/unit yang melanggar ambang keandalan.
4. **"Bagaimana harmonisasi 34 → 38 provinsi (pemekaran Papua) dan *missing values*?"**  
   → *Jawaban*: Gunakan kamus tunggal `master_wilayah_514.csv` (`05` Panduan Teknis) di level **514 Kabupaten/Kota** yang jauh lebih stabil daripada 34↔38 provinsi (terutama krusial untuk 4 provinsi baru Papua di Topik #2!), dan laporkan persentase kelengkapan join secara terbuka di tab *Data Audit*.
5. **"Apakah kalian sudah memvalidasi bahwa masalah ini benar-benar dirasakan praktisi, bukan sekadar asumsi mahasiswa?"**  
   → *Jawaban*: Mengikuti `02` F-8 & F-9 (**validasi masalah, BUKAN validasi solusi!**), dukung urgensi dengan data resmi berlapis (ESDM/PLN/DJPK/BPS/GEM/CREA) + usahakan **1–3 wawancara singkat praktisi** sebelum Final (mis. teknisi/perencana PLN daerah, akademisi teknik elektro/energi UGM/kampus sendiri, aktivis transisi energi, atau perangkat Bappeda/BUMDes) untuk memverifikasi *pain point* lapangan!

> **Langkah Langsung di Fase 0 (6–10 Desember 2026)**:  
> Lanjutkan membaca pasangan teknis dokumen ini di [07_BLUEPRINT_SOLUSI_DAN_PROTOTIPE_TOP5_RENEWABLE_ENERGY.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/07_BLUEPRINT_SOLUSI_DAN_PROTOTIPE_TOP5_RENEWABLE_ENERGY.md), pilih **1–2 kandidat teratas** (disarankan uji cepat **Topik #1** dan/atau **Topik #2**), lalu jalankan *smoke test* unduh data & EDA 24 jam sebelum mengunci 1 topik final!
