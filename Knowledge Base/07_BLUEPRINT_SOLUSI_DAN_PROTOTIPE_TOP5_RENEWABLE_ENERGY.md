# 07 · Blueprint Pengembangan Solusi & Prototipe *Full-Digital* (Top 5 *Renewable Energy* — KIS ANAVA #21)

> **Lanjutan Langsung dari**: [06_DEEP_RESEARCH_TOP5_RENEWABLE_ENERGY.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/06_DEEP_RESEARCH_TOP5_RENEWABLE_ENERGY.md)  
> **Standar Arsitektur Diadaptasi dari**: Audit langsung proyek Juara 1 di `ref-lomba/` ([COMPFEST-18/docs/PITCH.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/ref-lomba/COMPFEST-18/docs/PITCH.md) *Deciqo* & [CALIBER-2026/final/README.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/ref-lomba/CALIBER-2026/final/README.md) *PlantPulse/PartPulse*) serta strategi resmi di [02_pelajaran_sharing_session.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md), [03_pola_juara_repo.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/03_pola_juara_repo.md), dan [04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md).

---

## 1. Standar Arsitektur "Prototipe Juara" (*Champs-Grade Full-Digital Standard*)

Agar prototipe web/dashboard tim **benar-benar menyelesaikan masalah secara deterministik** (menghancurkan kelemahan mockup HP kosong pada karya mahasiswa umumnya) sekaligus **100% realistis dibangun dalam 5–7 hari di Fase 2 (19–25 Desember 2026)** oleh tim 2–3 orang, kelima blueprint di bawah mengunci **6 invarian arsitektur yang sama**:

1. **Menutup Celah "Dari Ringkasan ke Keputusan"** *(Prinsip Deciqo & PlantPulse)*: Portal eksisting (GEM, Climate TRACE, Geoportal ESDM, Global Solar Atlas, DJPK SIKD, SIPSN, WRI Aqueduct) hebat untuk **monitoring/katalog deskriptif**, namun berhenti sebelum tahap **optimasi bauran energi, simulasi fiskal/anggaran, *guardrail* teknis-sosial, dan artefak keputusan**. Di situlah prototipe kita hidup.
2. **1 Hero · 1 Kalimat (3 Klaim 20-Detik) · Alur ≤ 4 Kata Kerja**: Seluruh model berat (MILP, Monte Carlo, GMM, Entropy-TOPSIS, Panel Econometrics, Spatial Catchment) bekerja sebagai mesin terpadu di balik **satu layar utama (*Hero*)**—menolak tegas aplikasi palugada 5-in-1 dan **menolak mentah-mentah chatbot AI generik**.
3. ***Static-First Deterministic Engine* (0 Login · 0 API Key · <2 Detik dari QR Code)**:
   - **Offline Analytics Pipeline (Python)**: Cleaning, spatial join, pemodelan statistik/ML, optimasi *Pareto frontier*, dan uji validasi dijalankan *offline* → mengekspor berkas JSON terkompresi (`data_bundle.json`, `< 2–3 MB`) + `topojson_514.json` (`< 800 KB`) + **`CLAIMS_REGISTER.md`**.
   - **Interactive Web App Statis (Next.js / Vite + React + TypeScript + Tailwind + MapLibre GL / Leaflet + ECharts / Recharts)**: Membaca JSON langsung di browser dan menjalankan *What-If Policy Simulator* secara **deterministik di sisi klien (<16 ms)** → di-deploy gratis di **Vercel / GitHub Pages**. Hasilnya: 0% risiko server mati atau kuota API habis saat juri memindai QR Code pada Infografis A3 maupun saat *live demo* 10 menit di Final FMIPA UGM!
4. **Tiga Senjata Pembeda yang Hampir Selalu Kosong pada Tim Lain**:
   - **Laci *"Buka Hitungannya"*** *(Deciqo Pattern)*: Klik satu unit/kabupaten/waduk/PLTU → terbuka angka mentah resmi, rumus matematis eksplisit, substitusi angka, dan **CI 95%** sampai dosen Statistika FMIPA UGM bisa mengalikannya ulang sendiri.
   - ***Quality Gate / Honest Abstain Rule*** *(Neurogaze & Deciqo Pattern)*: Sistem berani mengeluarkan sinyal **`NO-GO` / `CAP OTOMATIS` / `BUTUH PRASYARAT`** ketika kondisi teknis, kelembagaan, atau ekologis melanggar ambang aman—kejujuran yang langsung menaikkan kredibilitas di hadapan juri!
   - ***Last-Mile Native Export*** *(CALIBER Pattern)*: Satu tombol ekspor dokumen kerja 1 halaman (`.csv` / *Print-Ready PDF Policy Brief*) yang menempel langsung pada format kerja instansi target (Memo JETP, Kertas Kerja Dedieselisasi ESDM–PLN, Usulan DBH Hijau DJPK/Bappeda, Profil Kelayakan KKB PUPR, atau Rencana *Sourcing* PLN EPI).
5. **Panel *Data Trust, Validasi & Batasan Jujur***: Tab khusus di dalam webapp berisi metrik validasi model (*CV, Silhouette, R², Sensitivity*), pemisahan tegas tag `[DATA RESMI]` · `[HASIL MODEL]` · `[SIMULASI/ASUMSI]`, daftar pustaka lengkap, dan tabel *"Bekerja Hari Ini vs Belum Terbukti di Lapangan (Butuh Pilot)"*—sehingga QR Code tunggal di A3 otomatis merangkap **Live Prototype + Data Audit**.
6. **Disiplin Scope `P0 / P1 / P2` + Daftar "Sengaja Dipotong"**: Memastikan fitur inti (`P0`) hidup di hari ke-3, fitur pembeda (`P1`) terkunci di hari ke-5, dan memangkas semua fitur pemakan waktu tanpa nilai skor (login, database server, *real-time scraping*, LLM chatbot).

---

## 2. Blueprint Solusi & Prototipe *Full-Digital* Mendalam per Topik

---

### TOPIK #1 · ***NIKELBERSIH (CaptiveZero Atlas)***
> **Masalah Inti**: Ledakan **15,2–19,3 GW operasional (~31 GW pipeline)** PLTU *captive* off-grid untuk hilirisasi nikel/EV yang memicu **3.800–5.000 kematian dini/tahun** (kerugian kesehatan USD 2,63 miliar/thn di 2025 → USD 3,42 miliar/thn di 2030) dan mengancam ekspor Indonesia di bawah tarif karbon **EU CBAM** & **EU Battery Regulation**.  
> **Jangkar Regulasi Nyata**: **Perpres No. 112/2022 Pasal 3 ayat (4) huruf b** *(syarat turun emisi ≥35% dalam 10 thn & berhenti maks 2050)* × **Permen ESDM No. 10/2025** × **JETP CIPP (USD 20–21,4 M)** × **EU CBAM & EU Battery Regulation**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal? *(Kompetitor Jujur)*
| Sistem / Laporan Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Global Energy Monitor (GEM)** | Katalog koordinat, MW, status, & pemilik unit *captive coal* paling akurat di dunia | Berhenti pada inventaris aset; tidak menghitung paparan penduduk lokal, bauran pengganti EBT di koordinat smelter, maupun risiko pajak CBAM. |
| **Climate TRACE & Laporan CREA/CELIOS** | Deteksi emisi satelit tingkat aset & pemodelan makro dampak kesehatan/ekonomi | Berbentuk laporan/peta diagnosis statis; tidak menyediakan simulator investasi *what-if* bagi pengelola kawasan industri atau bank hijau. |
| **HOMER Pro / PLEXOS** | Rekayasa optimasi ketenagalistrikan industri yang sangat presisi | Perangkat lunak komersial tertutup/mahal; tidak terhubung ke peta *environmental justice* (WorldPop) dan pemeringkatan prioritas nasional JETP. |
| **Celah yang Diselesaikan *NIKELBERSIH*** | **Menyatukan audit aset (GEM + Climate TRACE) + paparan warga (WorldPop 100m) + optimasi *hourly dispatch* (NASA POWER) + kalkulator *crossover* EU CBAM** dalam 1 webapp publik yang transparan rumusnya. | — |

#### B. Konsep Solusi (1 Hero · Pitch 1 Kalimat · 4 Kata Kerja)
- **Hero Tunggal**: **Unit-Level Captive-to-Clean Dispatch & CBAM Crossover Simulator**.
- **Pitch 1 Kalimat (3 Klaim 20-Detik)**: *"NikelBersih memetakan **100% unit PLTU captive Indonesia** beserta penduduk terpaparnya, menghitung **bauran termurah Surya–Angin–Hidro + BESS** dari data cuaca di koordinat smelter, dan **membuka seluruh hitungan pajak karbon CBAM & biaya kesehatan** sampai juri bisa mengalikannya sendiri."*
- **Alur 4 Kata Kerja**: **`Map`** (Unit *Captive* & Cincin Populasi WorldPop) → **`Score`** (Risiko Ganda Kesehatan × CBAM) → **`Optimize`** (Bauran PLTS/Angin/Hidro + BESS per Smelter) → **`Compare`** (*LCOE Crossover* & Penghematan Eksternalitas).
- **Peran *Human-in-the-Loop***: Analis **Sekretariat JETP, Ditjen EBTKE ESDM, Pengelola Kawasan Industri (IMIP/IWIP/IHIP), & Bank Hijau** menetapkan keputusan akhir pembiayaan/pembatalan pipeline; sistem menyaring mana unit *pre-permit* yang wajib dibatalkan sekarang dan berapa subsidi bunga (*blended finance*) yang dibutuhkan agar EBT+BESS menyalip batubara.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Engine**:
   - *Spatial Join & Zonal Stats*: Buffer 10 km, 25 km, dan 50 km di sekitar koordinat unit *captive coal* GEM (`E-3`) di atas raster **WorldPop 100m (`U-14`)** + pencocokan emisi aset **Climate TRACE (`C-9`)** → menghasilkan `exposed_pop_25km`, `co2_mt_yr`, dan `env_justice_score`.
   - *Hourly/Daily Clean-Dispatch Optimizer* (`SciPy/PuLP`): Memakai data insolasi surya & kecepatan angin **NASA POWER (`E-15`)** di tiap koordinat kawasan industri untuk menyelesaikan bauran minimum-biaya **PLTS + Angin + BESS + dukungan Hidro lokal** pada grid target substitusi 10%–80% dan menyimpan kurva profil 48-jam + *curtailment* + *unmet load*.
   - *Monte Carlo CBAM & LCOE Crossover (10.000 iterasi)*: Menghitung distribusi tahun *break-even* antara $\text{LCOE}_{\text{clean}}$ vs $\text{LCOE}_{\text{coal}} + \text{CBAM}$ di berbagai kombinasi WACC (4%–10%), tarif karbon (USD 0–100/t$\text{CO}_2$), dan penurunan CAPEX BESS (IRENA) → ekspor ke `captive_clusters.json` + `dispatch_profiles.json`.
   - *Priority Clustering* (**GMM / Ward**, divalidasi *Silhouette*): Mengelompokkan seluruh unit/klaster ke 4 kuadran tindakan.
2. **Rumus Eksplisit di Laci *"Buka Hitungannya"***:
   $$\text{LCOE}_{\text{clean}} = \frac{\text{CRF}(r, n)\cdot(\text{CAPEX}_{\text{PV}} + \text{CAPEX}_{\text{BESS}} + \text{CAPEX}_{\text{wind/hydro}}) + \text{OPEX}_{\text{thn}}}{E_{\text{terserap}}(\text{kWh/thn})}$$
   $$\text{Penalti CBAM per MWh} = \text{EF}_{\text{captive}}(\text{tCO}_2/\text{MWh}) \times P_{\text{CBAM}}(\text{USD/tCO}_2)$$
   dengan seluruh nilai input mentah (iradiasi NASA POWER, jumlah jiwa WorldPop, WACC, umur aset, dan *confidence interval* 95%) dapat diverifikasi langsung oleh juri.

#### D. Peta Layar & Scope Prototipe Full-Digital (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. *Captive Risk Atlas* Indonesia (*Hero View*)** | Peta MapLibre/Leaflet (fokus koridor Sulawesi Tengah, Sulawesi Tenggara, Maluku Utara, Kalimantan, Jawa) menampilkan seluruh unit *captive* GEM berkode status (*Operating / Construction / Pre-Permit*) + toggle *Cincin Populasi WorldPop 10/25/50 km* + *Layer Potensi Surya & Hidro Sekitar* + 3 kartu KPI nasional. |
| **P0** | **2. *Clean-Dispatch & CBAM Crossover Simulator*** | Pilih klaster nyata (*IMIP Morowali, IWIP Weda Bay, Konawe, Kaltara*) → geser 4 tuas: **(1) Target Substitusi EBT (10%–80%)**, **(2) Tarif Karbon / EU CBAM (USD 0–100/t$\text{CO}_2$)**, **(3) WACC (*Komersial 9%* vs *JETP Blended Finance 4%*)**, **(4) Proyeksi CAPEX BESS (2026 vs 2030)**. Output <16 ms: **Grafik *Hourly Dispatch* 48-Jam**, **Kurva *LCOE Crossover 2026–2035* (ber-CI 95%)**, dan kartu dampak pengurangan emisi, biaya kesehatan (`[PARAMETER CREA]`), & penalti CBAM! |
| **P0** | **3. *Quality Gate* & Laci *"Buka Hitungannya"*** | **Guardrail Otomatis**: Jika pengguna memaksa porsi VRE (Surya+Angin) melampaui batas keandalan tanpa BESS/Hidro cukup, sistem menyalakan banner merah **`UNMET BASELOAD RISK (>X%) — Wajib padukan PLTA/Geotermal lokal atau BESS ≥ Y jam; tolak klaim 100% PLTS instan untuk smelter RKEF 24/7`**. Laci *"Buka Hitungannya"* membentangkan angka mentah, rumus, & kepatuhan syarat **Perpres 112/2022 (-35% emisi dalam 10 thn)**. |
| **P1** | **4. *Pipeline Cancelation Matrix*, *Data Trust* & *Native Export*** | Tabel kuadran 4-klaster GMM yang memisahkan unit *Pre-Permit* (`CANCEL PIPELINE NOW`) vs unit aktif (`HYBRIDIZE`), panel validasi & pengakuan keterbatasan (profil beban smelter konstan 24/7, bukan meteran privat), serta tombol **Unduh "Transition Investment Readiness Memo (.pdf/.csv)"**. |
| **P2** | **5. Komparator 2 Kawasan Industri** | Bandingkan langsung *IMIP Morowali* vs *IWIP Weda Bay* secara berdampingan (populasi terpapar, potensi hidro terdekat, dan tahun *crossover* CBAM). |
| **Dipotong** | Dispersi atmosfer 3D real-time, login korporat, API live harga nikel LME, chatbot ESG. | Menjaga 100% deterministik, bebas ketergantungan API, & selesai dalam ≤ 6 hari. |

#### E. Integrasi Infografis A3 & Momen Demo 60–90 Detik (Final FMIPA UGM)
- **Zona Bawah Infografis A3 (40%)**: Screenshot nyata *Peta Morowali & Weda Bay (cincin populasi WorldPop)* + *Kurva LCOE Crossover Captive Coal + CBAM vs EBT+BESS* + diagram 4 kata kerja + QR Code langsung membuka preset **IMIP Morowali**.
- **Momen Demo 90 Detik**: *"Klik IMIP Morowali di peta NIKELBERSIH: dalam radius 25 km tinggal ratusan ribu warga yang menanggung beban polusi sementara listriknya disuplai GW-skala batubara off-grid. Sekarang naikkan slider EU CBAM ke USD 65/ton dan aktifkan JETP Blended Finance 4%: lihat kurva crossover bergeser maju beberapa tahun — dan coba paksa slider surya ke 80%, sistem kami justru berani mengeluarkan **Guardrail UNMET BASELOAD RISK** alih-alih mengarang klaim 100% surya. Klik 'Buka Hitungannya' untuk mengalikan rumusnya sendiri."*

---

### TOPIK #2 · ***SURYAADIL 3T (TerangNusa Allocator)***
> **Masalah Inti**: Di balik angka **99,83% Rasio Elektrifikasi**, daerah 3T menanggung **BPP PLTD diesel 2–3× lebih mahal** (**Rp2.000–3.041+/kWh** di Papua/NTT/Maluku vs Jawa ~Rp900–1.100/kWh pada ~5.200 unit PLTD), sementara megaproyek **100 GW PLTS Desa / 80.000 Koperasi Merah Putih** terancam mengulang sejarah **mangkrak di tahun ke-3–7** bila dibangun seragam tanpa kalibrasi **IKK BPS** dan *battery sinking fund*.  
> **Jangkar Regulasi Nyata**: **Kepmen ESDM No. 169.K/2021 (BPP per sub-sistem)** × **Permen ESDM No. 11/2024 (Relaksasi TKDN PLTS)** × **Program Dedieselisasi 5.200 PLTD / 746 Lokasi PLTS, Lisdes & BPBL ESDM** × **Inisiatif 100 GW PLTS / Koperasi Desa Merah Putih (2025–2026)**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal? *(Kompetitor Jujur)*
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Dashboard Rasio Elektrifikasi ESDM & Statistik BPS** | Melaporkan agregat % rumah tangga & desa berlistrik | Menyembunyikan ketimpangan biaya BPP 3× lipat dan kualitas layanan (<24 jam/genset mahal) di balik angka 99,83%. |
| **Global Solar Atlas (World Bank)** | Peta radiasi surya (*PVOUT*) resolusi tinggi gratis | Tidak memasukkan **Indeks Kemahalan Konstruksi (IKK BPS)** yang melipatgandakan CAPEX di Papua/3T, tidak menghitung hari berawan ekstrem untuk ukuran BESS, dan buta terhadap **kesiapan kelembagaan desa (IDM)**. |
| **Celah yang Diselesaikan *SURYAADIL 3T*** | **Menyatukan fisika cuaca 10 tahun (NASA POWER) + realitas biaya konstruksi lokal (IKK 514 kab) + skor anti-mangkrak desa (IDM 75.000 desa) + optimasi alokasi anggaran negara**. | — |

#### B. Konsep Solusi (1 Hero · Pitch 1 Kalimat · 4 Kata Kerja)
- **Hero Tunggal**: **514-District IKK-Calibrated Solar-BESS Sizer & Anti-Mangkrak Budget Allocator**.
- **Pitch 1 Kalimat (3 Klaim 20-Detik)**: *"SuryaAdil membongkar ketimpangan listrik di **514 kabupaten/kota**, menghitung **ukuran PLTS+BESS dan dana cadangan baterai terkalibrasi IKK lokal**, serta **mengoptimasi alokasi Rp X triliun anggaran negara** agar jauh lebih hemat dan nol desa 3T berakhir mangkrak."*
- **Alur 4 Kata Kerja**: **`Diagnose`** (BPP & Gap Listrik 514 Kab/Kota) → **`Size`** (Ukuran PLTS+BESS Terkalibrasi IKK & Awan p95) → **`Guard`** (Skor Risiko Mangkrak IDM & 3 Resep Model Bisnis) → **`Allocate`** (Optimasi Anggaran vs Alokasi Merata).
- **Peran *Human-in-the-Loop***: Perencana **Ditjen EBTKE ESDM, Tim Dedieselisasi/Lisdes PLN, Kemenkop, & Bappeda 3T** memverifikasi kondisi tapak dusun; sistem menetapkan urutan prioritas kabupaten, batas minimal dana cadangan baterai, dan tipe model bisnis koperasi/EaaS agar proyek tidak mati di tahun ke-5.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Engine**:
   - Integrasi `n = 514` Kab/Kota: **Susenas/PODES Listrik (`E-14`)** + **Kepmen BPP ESDM (`E-13`)** + **IKK BPS (`U-8`)** + agregasi **75.000+ Desa IDM (`U-10`: IKS, IKE, IKL)** + **NASA POWER 10 tahun (`E-15`)**.
   - *Extreme-Cloud BESS Sizing & IKK-Adjusted LCOE*: Menghitung persentil ke-95 *consecutive cloudy days* per kab/kota → menentukan rasio kapasitas baterai (kWh/kWp), mengoreksi CAPEX dengan `IKK_i / 100`, menghitung **LCOE Lokal**, **Penghematan Subsidi vs BPP PLTD**, dan ***Mandatory Battery Sinking Fund* (Rp/kWh)**.
   - *Multivariate Clustering* (**PCA + GMM / K-Means** pada 514 kab/kota): Mengelompokkan setiap kabupaten ke **3 Model Bisnis Anti-Mangkrak (Taksonomi IESR)**: `TIER_A_KOPERASI_MINI_UTILITY`, `TIER_B_EAAS_COLDCHAIN`, dan `TIER_C_CENTRALIZED_OM_LOCK`.
   - *Budget-Constrained Knapsack / MILP Frontier* (`PuLP`): Memecahkan alokasi optimal pada 20 tingkat pagu anggaran (Rp 5 T – Rp 100 T) × 5 bobot *trade-off* (*Efisiensi Solar* ↔ *Keadilan 3T Ekstrem*) sekaligus menghasilkan hasil ***Backtest* melawan alokasi merata (*One-Size-Fits-All*)** → ekspor ke `districts_3t_514.json` + `budget_frontier.json`.
2. **Rumus Eksplisit di Laci *"Buka Hitungannya"***:
   $$\text{CAPEX}_{\text{lokal}, i} = \text{CAPEX}_{\text{ref}} \times \left(\frac{\text{IKK}_i}{100}\right), \qquad \text{Sinking Fund Baterai}_i = \frac{\text{Biaya Ganti BESS}_{t=5}}{\sum_{t=1}^{5} E_{\text{terjual}, i, t}} \; (\text{Rp/kWh})$$

#### D. Peta Layar & Scope Prototipe Full-Digital (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. *Energy Justice Atlas* 514 Kab/Kota (*Hero View*)** | Peta choropleth 514 kab/kota dengan 4 *pill switcher*: **(a) Ilusi 99,83% (% Non-PLN / Tanpa Listrik)**, **(b) Jurang BPP PLTD (Rp/kWh)**, **(c) Indeks Kemahalan Konstruksi (IKK BPS)**, dan **(d) Peta 3 Model Bisnis Anti-Mangkrak (IDM)**. |
| **P0** | **2. *IKK Microgrid Sizer* & *Anti-Mangkrak Guardrail*** | Klik 1 dari 514 kab/kota (mis. *Kab. Nduga, Sumba Timur, Kepulauan Aru, Natuna*) → tampil: (a) Grafik distribusi awan 10 tahun NASA POWER & kapasitas wajib PLTS+BESS, (b) Perbandingan **BPP PLTD vs LCOE Standar vs LCOE Terkalibrasi IKK**, (c) **Anti-Mangkrak Quality Gate**: jika skor kelembagaan IDM rendah, muncul blokir tegas **`GUARDRAIL TIER C: DILARANG HIBAH LEPAS KE KOPERASI — Wajib Skema EaaS Operator Profesional + Rekening Cadangan Baterai Rp XXX/kWh + Jangkar Beban Produktif (Cold Storage/Penggilingan)`**! |
| **P0** | **3. *National Budget Allocator* & *Counterfactual Backtest*** | Slider **Anggaran Negara (Rp 5 T – Rp 100 T)** *(dilengkapi konteks: "Setara hanya X% dari kebocoran subsidi energi fosil APBN Rp76–116 T/thn")* + Slider **Prioritas (*Hemat Solar Tercepat ↔ Keadilan 3T Ekstrem*)**. Panel perbandingan 2 kolom menampilkan **Alokasi Merata (*One-Size-Fits-All*) vs Optimasi SURYAADIL**: selisih Rp triliun penghematan solar/thn, jumlah RT 3T teraliri 24 jam, & pengurangan desa berisiko mangkrak! |
| **P1** | **4. Laci *"Buka Hitungannya"*, *Data Trust* & *Native Export*** | Transparansi penuh rumus `CAPEX_IKK`, `Sinking Fund`, slider uji sensitivitas harga solar/BPP 2026, serta tombol **Unduh "Kertas Kerja Prioritas Dedieselisasi & Anti-Mangkrak Kab/Kota (.csv/.pdf)"**. |
| **P2** | **5. Kalkulator Ekonomi Produktif (*Cold-Chain Anchor*)** | Mini-modul bagi kabupaten pesisir 3T untuk menghitung tambahan pendapatan nelayan dari *cold storage* bertenaga PLTS guna membayar iuran O&M & *sinking fund* baterai. |
| **Dipotong** | Sistem billing token listrik desa, aplikasi koperasi/akuntansi, IoT monitoring inverter, chatbot koperasi. | Fokus penuh pada perencanaan presisi & pencegahan proyek mangkrak di level nasional/kabupaten. |

#### E. Integrasi Infografis A3 & Momen Demo 60–90 Detik (Final FMIPA UGM)
- **Zona Bawah Infografis A3 (40%)**: Screenshot nyata *Peta 3 Model Bisnis Anti-Mangkrak 514 Kab/Kota* + *Kartu Backtest (Optimasi SuryaAdil vs Alokasi Merata pada Pagu Rp 20 T)* + QR Code langsung menuju *Budget Allocator*.
- **Momen Demo 90 Detik**: *"Nasional kita bangga 99,83% berlistrik. Klik Kab. Nduga atau Kepulauan Aru di SURYAADIL: BPP dieselnya menembus Rp2.800–3.000/kWh, dan IKK konstruksinya lebih dari 2× Surabaya. Walau CAPEX dikoreksi IKK, PLTS+BESS tetap menang telak melawan diesel — TETAPI lihat **Guardrail Anti-Mangkrak**: karena skor IDM desanya rendah, sistem kami memblokir hibah lepas dan mewajibkan EaaS plus tabungan ganti baterai Rp XXX/kWh. Sekarang geser anggaran Rp 20 Triliun di Allocator: bandingkan hasil optimasi kami melawan skema bagi rata!"*

---

### TOPIK #3 · ***ADILTRANSISI (TambangSurya Planner)***
> **Masalah Inti**: Transisi meninggalkan batubara (termasuk pensiun dini PLTU Cirebon-1 & Pelabuhan Ratu) terhambat ketergantungan fiskal **DBH Minerba (32% untuk kab/kota penghasil — UU HKPD)** dan eksposur **>300 ribu pekerja tambang** di Kaltim (Paser ~27% APBD, >40% PDRB Kaltim), Sumsel (Muara Enim ~20% APBD), & Kalsel—padahal lahan bekas tambang terbuka mereka merupakan lokasi paling siap untuk **PLTS utilitas tanpa konflik lahan sawah/hutan**.  
> **Jangkar Regulasi Nyata**: **UU No. 1/2022 (UU HKPD — DBH Minerba 32% Kab Penghasil)** × **Permen ESDM No. 10/2025 (Just Transition)** × **PP 78/2010 & Permen ESDM 26/2018 (Rencana Pascatambang)** × **IKI-JET Bappenas–GIZ**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal? *(Kompetitor Jujur)*
| Sistem / Kajian Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Portal SIKD DJPK Kemenkeu** | Data historis APBD, PAD, dan DBH SDA 514 kab/kota | Tidak ada simulasi *stress-test* defisit APBD bila produksi/harga batubara turun 20%–65% menuju 2040. |
| **GEM Global Coal Mine Tracker (GCMT)** | Koordinat pit tambang, kapasitas Mtpa, & estimasi pekerja | Tidak tersambung ke struktur APBD kabupaten (DJPK) maupun kelayakan konversi *Mine-to-Solar* per titik tambang. |
| **Kajian IKI-JET (Bappenas–GIZ / IESR)** | Peta jalan transisi sangat mendalam di 2 pilot (*Paser & Muara Enim*) | Berbentuk dokumen riset per kabupaten; belum tersedia platform kuantitatif terbuka yang membandingkan **seluruh kabupaten tambang Indonesia sekaligus** dengan simulator formula **DBH Hijau**. |
| **Celah yang Diselesaikan *ADILTRANSISI*** | **Menyatukan *stress-test* fiskal APBD + eksposur pekerja + penyaringan pit *Mine-to-Solar* + simulator *Green DBH* di satu papan keputusan publik**. | — |

#### B. Konsep Solusi (1 Hero · Pitch 1 Kalimat · 4 Kata Kerja)
- **Hero Tunggal**: **Coal-Region Fiscal Cliff Stress-Tester & Mine-to-Solar Rebalancer**.
- **Pitch 1 Kalimat (3 Klaim 20-Detik)**: *"AdilTransisi menguji **risiko jebolnya APBD dan PHK** di 514 kabupaten saat batubara menyusut, menyaring **pit eks-tambang paling layak diubah menjadi PLTS tanpa konflik lahan**, dan mensimulasikan **formula DBH Hijau** agar daerah penghasil tidak kolaps."*
- **Alur 4 Kata Kerja**: **`Expose`** (Indeks Kerentanan JT-VI 514 Kab) → **`Stress-Test`** (Simulasi *Fiscal Cliff* & PHK 2026–2040) → **`Repurpose`** (Kelayakan *Mine-to-Solar* per Pit GEM) → **`Rebalance`** (Simulasi *Green DBH* & *Reskilling*).
- **Peran *Human-in-the-Loop***: Perencana **Bappenas (IKI-JET), DJPK Kemenkeu, Bappeda Kab. Tambang, & Perusahaan Pemegang IUP** merancang paket diversifikasi dan revisi Rencana Pascatambang; sistem mengkuantifikasi seberapa besar celah fiskal yang harus ditutup dan memisahkan pekerjaan sementara konstruksi vs permanen O&M secara jujur.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Engine**:
   - *Just Transition Vulnerability Index (JT-VI)* via **Entropy-TOPSIS** pada 514 kab/kota: menggabungkan `% DBH Minerba / APBD` (DJPK), `% PDRB Pertambangan` + `Pekerja Tambang` (BPS Sakernas & GEM GCMT), dan invers `Kapasitas Adaptif` (IDSD BRIN & IPM).
   - *Panel Fixed-Effects Econometrics + Monte Carlo (10.000 iterasi)*: Mengestimasi elastisitas DBH & PAD terhadap volume/harga batubara dari panel historis DJPK–BPS → memproyeksikan jurang defisit APBD (`Fiscal Cliff Year`) dan pekerja berisiko pada 3 skenario kontraksi batubara (-20%, -40%, -65%) ber-CI 95%.
   - *Spatial Mine-to-Solar Screening*: Mengukur *PVOUT* NASA POWER + jarak ke PLTU/gardu induk (`E-3/E-4`) di setiap koordinat pit GCMT, dengan **Quality Gate** otomatis menyaring pit yang tidak layak surya (>50 km dari grid / iradiasi rendah) → ekspor ke `coal_districts.json` + `mines_gcmt.json`.
2. **Rumus Eksplisit di Laci *"Buka Hitungannya"***:
   $$\Delta \text{APBD}_{i,t} = \beta_{\text{DBH}}\cdot \text{DBH}_{i,0}\cdot \left(\frac{\Delta Q_{\text{coal},t}}{Q_0}\right) + \text{GreenDBH}_{i,t} + \text{PAD}_{\text{solar},i,t}$$
   dilengkapi pemisahan eksplisit **`Green Jobs Konstruksi (temporer 1–2 thn)`** vs **`Green Jobs O&M (permanen 25 thn)`** berdasarkan faktor IRENA/IESR (`[SIMULASI/ASUMSI — EDITABLE]`).

#### D. Peta Layar & Scope Prototipe Full-Digital (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. *Coal Vulnerability Atlas* & Titik Pit GEM (*Hero View*)** | Peta 514 kab/kota menyorot *hotspot* **JT-VI** (Kaltim, Kalsel, Sumsel) ditumpuk seluruh titik pit tambang GCMT (ukuran = Mtpa) dan PLTU mulut tambang GCPT. |
| **P0** | **2. *Fiscal Cliff & Workforce Stress-Test* (2026–2040)** | Pilih kabupaten kunci (*Kutai Kartanegara, Paser, Kutai Timur, Berau, Muara Enim, Tanah Bumbu, Tabalong*) → pilih skenario kontraksi batubara (-20% / -40% / -65%) & sensitivitas harga. Tampil: **Kurva *Fiscal Cliff* APBD (ber-CI 95%)**, penanda **Tahun Kritis Belanja Dasar**, dan jumlah pekerja langsung & jasa lokal terdampak! |
| **P0** | **3. *Mine-to-Solar Matcher* & *Green DBH Rebalancer*** | Daftar pit GEM di kabupaten tsb dengan skor kelayakan + **Guardrail**: pit >50 km dari grid/iradiasi rendah otomatis diberi lencana **`NON-SOLAR PRIORITY → DIVERSIFIKASI NON-SURYA`**! Geser slider **% Eks-Tambang Layak Dikonversi ke PLTS** + **Alokasi *Green DBH* (dari Pajak Karbon/JETP)** → lihat *Fiscal Cushion Meter* (% defisit APBD tertutup) & *Green Jobs Replacement* (dipisah tegas Konstruksi vs O&M Permanen!). |
| **P1** | **4. Laci *"Buka Hitungannya"*, Uji Ekonometrika & *Native Export*** | Menampilkan tabel regresi panel ($R^2$, *p-value*, uji Hausman/robust SE), bobot Entropy-TOPSIS, serta tombol **Unduh "Profil Kesiapan Just Transition & Usulan DBH Hijau Kabupaten (.pdf/.csv)"**. |
| **P2** | **5. Pembanding 2 Kabupaten Tambang** | Bandingkan langsung pilot nasional IKI-JET: **Kab. Paser (Kaltim) vs Kab. Muara Enim (Sumsel)** dalam 1 layar. |
| **Dipotong** | Portal pelatihan kerja online, kalkulator pajak korporasi per perusahaan tambang, pelaporan AMDAL live. | Fokus pada perencanaan fiskal, spasial eks-tambang, dan transisi tenaga kerja berbasis data publik. |

#### E. Integrasi Infografis A3 & Momen Demo 60–90 Detik (Final FMIPA UGM)
- **Zona Bawah Infografis A3 (40%)**: Peta *Hotspot* Kalimantan–Sumatra (*JT-VI + Pit GCMT*) + Kartu Studi Kasus **Paser (27% APBD) & Muara Enim (20% APBD)** lengkap dengan grafik *Fiscal Cliff* sebelum vs sesudah *Mine-to-Solar + Green DBH* + QR Code.
- **Momen Demo 90 Detik**: *"Transisi energi tidak akan adil jika kabupaten tambang dibiarkan kolaps. Klik Kab. Paser atau Muara Enim di ADILTRANSISI: pada skenario kontraksi batubara -40%, lihat kurva DBH APBD anjlok di 2033 dan ribuan pekerja rentan terdampak. Sekarang aktifkan tab Repurpose: dari sekian pit GEM di kabupaten ini, sistem hanya meloloskan pit yang dekat gardu induk dan secara jujur menandai sisanya **NON-SOLAR PRIORITY** — lalu geser tuas Green DBH & Reskilling untuk melihat bantalan fiskal yang nyata."*

---

### TOPIK #4 · ***SURYAAPUNG ATLAS (GridNusantara Optimizer)***
> **Masalah Inti**: >70% permintaan listrik di Jawa–Bali terkunci konflik lahan sawah (LBS) & *oversupply* PLTU, sementara potensi EBT raksasa berada di luar Jawa. **Permen PUPR No. 7/2023 Pasal 105B ayat (6)** membuka pemanfaatan hingga **20% (dan >20% dengan kajian KKB)** permukaan ~259 waduk (potensi IESR **~89,4 GWp**, pelopor **Cirata 192 MWp** + pipeline **Saguling, Karangkates, Singkarak**) yang sekaligus menekan penguapan air di daerah *water stress*—namun berisiko memicu konflik **nelayan Keramba Jaring Apung (KJA)** & fluktuasi kekeringan El Niño.  
> **Jangkar Regulasi Nyata**: **Permen PUPR No. 7/2023 Pasal 105B ayat (6)** × **Kepmen ESDM No. 188.K/2025 (RUPTL 2025–2034: 17,1 GW Surya, 11,7 GW Hidro, 47.758 kms *Green Super Grid*)**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal? *(Kompetitor Jujur)*
| Sistem / Dokumen Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Kajian Potensi FPV IESR / NREL** | Estimasi makro potensi GWp air Indonesia (89,4 GWp) | Tidak mengintegrasikan risiko kekeringan **WRI Aqueduct 4.0 + El Niño** dan kendala ruang sosial **nelayan KJA** secara interaktif per waduk. |
| **Dokumen RUPTL 2025–2034 (PDF)** | Peta rencana 69,5 GW & 47.758 kms transmisi nasional | Statis ratusan halaman; tidak memberi alat simulasi *trade-off* lokasi FPV dekat pusat beban Jawa vs prioritas koridor *Super Grid*. |
| **Celah yang Diselesaikan *SURYAAPUNG*** | **Menyatukan *Spatial Mismatch* beban–EBT + penyaringan multi-tujuan *Water–Energy–Food–Livelihood Nexus* per waduk + kunci zona aman KJA**. | — |

#### B. Konsep Solusi (1 Hero · Pitch 1 Kalimat · 4 Kata Kerja)
- **Hero Tunggal**: **Zero-Land-Conflict Reservoir Floating Solar & KJA Zoning Optimizer**.
- **Pitch 1 Kalimat (3 Klaim 20-Detik)**: *"SuryaApung mengukur **jurang spasial listrik Jawa vs EBT luar Jawa**, menyaring **waduk PUPR terbaik untuk PLTS terapung** yang menyelamatkan sawah sekaligus menghemat air irigasi, dan **mengunci zona aman nelayan KJA** sebelum satu panel pun dipasang."*
- **Alur 4 Kata Kerja**: **`Detect`** (*Spatial Mismatch* Nasional) → **`Screen`** (Waduk PUPR × *Water Stress* × Tekanan Sawah LBS) → **`Simulate`** (Cakupan 5–20% Permen PUPR 7/2023 + Zona KJA + El Niño) → **`Prioritize`** (*Pareto Ranking* & Koridor *Super Grid*).
- **Peran *Human-in-the-Loop***: Perencana **PLN (RUPTL), Ditjen SDA / Komisi Keamanan Bendungan Kemen PU, & Pemda/Komunitas Waduk** memverifikasi batimetri & jumlah unit KJA lapangan; sistem menyediakan penyaringan awal berbasis bukti hidrologi, energi, dan perlindungan sosial.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Engine**:
   - *Spatial Mismatch Metrics*: Menghitung **Indeks Gini Spasial & *Location Quotient*** antara distribusi permintaan listrik PLN/PDRB vs potensi EBT *bankable* IESR (333 GW) lintas pulau + jarak koridor *Super Grid*.
   - *Hydro-Meteorological Reservoir Modeling*: Spatial join **GRanD / HydroLAKES + Daftar Waduk PUPR** dengan **WRI Aqueduct 4.0 (`C-14`)**, **NASA POWER 20 tahun (`E-15`)**, **GEM/WRI PLTA (`E-3/E-4`)**, dan **LBS Sawah (`F-8`)** → menghitung per waduk: (a) potensi MWp & GWh/thn (termasuk *cooling yield bonus*), (b) estimasi **$\text{m}^3$/tahun air dicegah menguap**, (c) hektar lahan sawah darat yang diselamatkan, dan (d) skor kerentanan surut El Niño!
   - *Pareto Frontier Optimization*: Menyusun urutan prioritas waduk fase 1–3 dengan kendala sosial-ekologi → ekspor ke `reservoirs_idn.json` + `grid_mismatch.json`.
2. **Rumus Eksplisit di Laci *"Buka Hitungannya"***:
   $$P_{\text{FPV}} = \frac{A_{\text{waduk}} \times c_{\text{PUPR}}}{\text{GCR}_{\text{ha/MWp}}}, \qquad V_{\text{air hemat}} = A_{\text{FPV}} \times E_{\text{evap}}(\text{NASA}) \times \eta_{\text{reduksi}}$$
   dengan seluruh parameter (koefisien reduksi evaporasi 50%–70% literatur, efisiensi pendinginan air +5–8%, & *editable* di slider uji sensitivitas!).

#### D. Peta Layar & Scope Prototipe Full-Digital (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta *Spatial Mismatch* & Sebaran Waduk PUPR (*Hero View*)** | Peta Indonesia memperlihatkan kontras **Beban Listrik Jawa–Bali (>70%) vs Potensi EBT Luar Jawa**, garis koridor *Green Super Grid*, dan titik waduk besar berkode status *Water Stress* (WRI Aqueduct 4.0) & ketersambungan PLTA eksisting. |
| **P0** | **2. *Permen PUPR 7/2023 & KJA Social-Buffer Simulator*** | Pilih waduk (*Cirata, Saguling, Jatiluhur, Karangkates/Sutami, Wonogiri, Kedung Ombo, Singkarak, Bili-Bili, Koto Panjang*) → tampil **Diagram Zonasi Permukaan Waduk Interaktif**. Geser slider **Cakupan FPV (5% – 20% Permen PUPR 7/2023)**, **Zona Wajib Lindung Nelayan KJA & Navigasi (15% – 35%)**, & toggle **Iklim Normal vs El Niño Ekstrem**. **Guardrail Otomatis**: pada waduk dengan anomali surut El Niño tinggi atau luas sempit, sistem mengunci **`CAP EKOLOGI & KJA OTOMATIS ≤ 10%`**! Output 4 kartu Nexus: **MWp & GWh**, **Ha Sawah Terselamatkan**, **Juta $\text{m}^3$ Air Terkonservasi**, & **Luas Zona Aman KJA**. |
| **P0** | **3. *Pareto Priority Frontier* & Laci *"Buka Hitungannya"*** | *Linked Scatter Plot* (Potensi MWp vs $\text{m}^3$ Air Terselamatkan, warna = *Water Stress*) — klik titik otomatis fokus ke waduk di peta! Modal *"Buka Hitungannya"* menampilkan luas genangan, data NASA POWER 20 thn, dan asumsi evaporasi. |
| **P1** | **4. Panel *Data Trust* & *Native Export*** | Pengakuan jujur perlunya survei batimetri & sensus unit KJA BWS/DKP + tombol **Unduh "Profil Pra-Kelayakan FPV Waduk (Format Acuan KKB PUPR & PLN) (.pdf/.csv)"**. |
| **P2** | **5. Simulasi Hibrida PLTA–FPV (*Anti-Curtailment*)** | Grafik 24-jam sederhana menunjukkan bagaimana turbin PLTA dapat ditahan saat siang hari (saat FPV puncak) lalu dilepas saat beban puncak malam — menghemat air waduk sekaligus menekan *curtailment*! |
| **Dipotong** | Pemodelan aliran daya AC (*load flow* PSS/E), desain mekanik pelampung/jangkar, pendaftaran izin KJA. | Fokus penuh pada penyaringan strategis multi-tujuan & keadilan *nexus* di level nasional/waduk. |

#### E. Integrasi Infografis A3 & Momen Demo 60–90 Detik (Final FMIPA UGM)
- **Zona Bawah Infografis A3 (40%)**: Grafik *Spatial Mismatch* + Screenshot *Diagram Zonasi Permukaan Waduk & 4 Kartu Nexus (Energi · Sawah · Air · KJA)* untuk 3 waduk prioritas (*Saguling, Karangkates, Wonogiri*) + QR Code.
- **Momen Demo 90 Detik**: *"Jawa–Bali butuh listrik bersih tapi tidak punya lahan tanpa menggusur sawah. Buka Waduk Saguling atau Wonogiri di SURYAAPUNG: geser cakupan Permen PUPR 7/2023 ke 15% sambil mengunci 25% zona aman nelayan KJA — dalam satu klik, kita dapat ratusan MWp siap sambung PLTA, menyelamatkan ratusan hektar sawah, dan menghemat jutaan meter kubik air irigasi dari evaporasi. Sekarang nyalakan mode **El Niño Ekstrem**: pada waduk dangkal, sistem otomatis membatasi FPV maksimal 10% demi keamanan bendungan & petani!"*

---

### TOPIK #5 · ***BIOSIRKULAR AUDIT (LimbahKeDaya Optimizer)***
> **Masalah Inti**: Realisasi *co-firing* biomassa PLN melonjak dari **1,62 juta ton / 47 PLTU (2024)** ke **~2,35–2,4 juta ton / 52 PLTU (2025)** menuju target **10,2 juta ton/tahun** (**Permen ESDM 12/2023**), yang menurut **Trend Asia** berisiko membutuhkan **2,3 juta hektar Hutan Tanaman Energi (HTE)** pemicu deforestasi & konflik agraria—padahal jutaan ton sekam padi, residu sawit, dan **65–75% sampah tak terkelola (SIPSN)** menumpuk di radius 100 km PLTU!  
> **Jangkar Regulasi Nyata**: **Permen ESDM No. 12 Tahun 2023** (*Co-Firing Biomassa PLTU*) × **Perpres 97/2017 (Jakstranas Sampah) & SIPSN KemenLH**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal? *(Kompetitor Jujur)*
| Sistem / Laporan Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Portal SIPSN KemenLH** | Data timbulan & komposisi sampah 514 kab/kota | Terpisah total di sektor lingkungan; tidak terhubung ke peta permintaan biomassa 52 PLTU PLN. |
| **Riset Advokasi Trend Asia / Global Forest Watch** | Membongkar bahaya deforestasi 2,3 juta ha HTE & konflik agraria | Berhenti pada peringatan masalah; belum memberi mesin pencocokan logistik limbah murni per titik PLTU beserta batas aman % *co-firing*-nya. |
| **Celah yang Diselesaikan *BIOSIRKULAR AUDIT*** | **Mencocokkan pasokan limbah murni (Sekam + Sawit + RDF SIPSN) dalam radius 50–100 km ke 52 titik PLTU GEM + memasang pagar *Zero-Deforestation Cap* otomatis**. | — |

#### B. Konsep Solusi (1 Hero · Pitch 1 Kalimat · 4 Kata Kerja)
- **Hero Tunggal**: **52-PLTU Spatial Waste-Supply Matcher & Zero-Deforestation Cap Auditor**.
- **Pitch 1 Kalimat (3 Klaim 20-Detik)**: *"BioSirkular mengaudit pasokan biomassa di sekitar **52 PLTU Indonesia**, mencocokkannya dengan **surplus sekam padi, limbah sawit, dan sampah SIPSN dalam radius 100 km**, serta **memasang batas aman co-firing** agar nol hektar hutan alam dibabat jadi HTE."*
- **Alur 4 Kata Kerja**: **`Audit`** (52 PLTU vs Risiko Hutan GFW) → **`Match`** (Surplus Limbah 50–100 km) → **`Price`** (Ongkos Logistik & Nilai Tambah Petani/BUMDes) → **`Cap`** (Batas Aman *Zero-Deforestation*).
- **Peran *Human-in-the-Loop***: Pengelola rantai pasok **PLN EPI, Ditjen EBTKE, Ditjen PSLB3 KLHK, & Pemda/BUMDes** menetapkan kontrak pasok RDF/limbah; sistem secara objektif membuktikan PLTU mana yang layak *co-firing* tinggi berbasis limbah murni dan PLTU mana yang wajib di-*cap* rendah agar tidak memicu HTE!

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Engine**:
   - Integrasi 100% `🟢 Tier 1`: **52+ PLTU GEM (`E-3`)** × **SIPSN Sampah 514 Kab (`C-5`)** × **BPS KSA Padi & Perkebunan Sawit (`F-5`)** × **Global Forest Watch Deforestasi (`C-13`)**.
   - *Spatial Catchment & Transportation Cost-Decay Solver* (`GeoPandas + SciPy/PuLP`): Untuk tiap PLTU pada radius 30–120 km, menghitung tonase surplus **Sekam Padi (RPR × *Conservative Surplus Factor*) + Residu Sawit (EFB/Cangkang) + Potensi RDF Sampah Tak Terkelola SIPSN**, lalu mencocokkan nilai kalor ($\text{kcal/kg}$) terhadap kebutuhan co-firing 1%–10%.
   - *Zero-Deforestation Classification & Carbon-Payback Model*: Memisahkan 52 PLTU ke 3 zona (**Hijau / Kuning / Merah**) dan menghitung kurva hutang karbon 30 tahun (*Limbah Murni + Metana TPA Terhindar* vs *HTE Konversi Lahan*) → ekspor ke `pltu_52_cofiring.json` + `waste_catchment_514.json`.
2. **Rumus Eksplisit di Laci *"Buka Hitungannya"***:
   $$\text{Batas Aman Co-Firing}_j(\%) = \min\!\left(10\%, \; \frac{\sum_{i \in R(j)} \left(S_{\text{sekam},i}\cdot h_1 + S_{\text{sawit},i}\cdot h_2 + S_{\text{RDF},i}\cdot h_3\right)}{Q_{\text{kalor PLTU},j}} \times 100\%\right)$$
   dengan *Surplus Availability Factor* ditampilkan terbuka dan **dapat digeser juri** untuk uji sensitivitas konservatif!

#### D. Peta Layar & Scope Prototipe Full-Digital (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. *52-PLTU Risk & Circular Waste Atlas* (*Hero View*)** | Peta Indonesia menampilkan **52 PLTU target co-firing** berkode warna (**Hijau** = Surplus Limbah Murni, **Kuning** = Butuh Agregator RDF/BUMDes, **Merah** = Defisit Limbah & Risiko HTE Tinggi) di atas *heatmap* kepadatan limbah 514 kab/kota & layer merah tutupan hutan primer GFW. |
| **P0** | **2. *Catchment Supply-Demand Matcher* (Radius 30–120 km)** | Klik 1 PLTU (mis. *Paiton / Indramayu / Tenayan / Asam-Asam*) → lingkaran radius logistik tergambar di peta menyorot kabupaten pemasok. Geser 3 slider: **(1) Target % Co-Firing (1%–10%)**, **(2) Radius Angkut Maksimal (30–120 km)**, **(3) Faktor Ketersediaan Surplus Limbah / Efisiensi Pemilahan RDF**. Output: ***Stacked Supply vs Demand Bar*** (Sekam + Sawit + RDF), estimasi biaya angkut/ton, tambahan pendapatan petani/BUMDes, & pengurangan timbulan TPA! |
| **P0** | **3. *Zero-Deforestation Cap Guardrail* & *Carbon Payback Chart*** | **Guardrail Jujur**: Jika target % co-firing melebihi pasokan limbah murni dalam radius logistik, sistem langsung mengunci peringatan **`ZERO-DEFORESTATION CAP: Batas Aman Murni Limbah = X,X%. Dilarang menutup sisa defisit dengan HTE (risiko deforestasi GFW di Kab. Y & hutang karbon 15–30 thn). Alihkan sisa dekarbonisasi ke PLTS / pensiun bertahap!`** + grafik kurva *Carbon Payback* 30 tahun. |
| **P1** | **4. Direktori Pemasok BUMDes/Pemda, *"Buka Hitungannya"* & *Native Export*** | Tabel kabupaten pemasok terdekat per PLTU terurut dari biaya logistik termurah, pengakuan jujur kendala teknis *slagging/fouling* alkali sekam & peletisasi, serta tombol **Unduh "Zero-Deforestation Biomass Sourcing Plan PLTU (.csv/.pdf)"**. |
| **P2** | **5. Audit Nasional 52 PLTU (Berapa Juta Ton Tanpa HTE?)** | Ringkasan agregat berapa total dari target 10,2 juta ton/tahun PLN yang benar-benar aman dipenuhi 100% dari limbah murni tanpa membuka 1 hektar pun hutan alam. |
| **Dipotong** | Marketplace jual-beli sekam/RDF, pelacakan truk GPS, pengujian kalorimetri lab, chatbot petani. | Tetap fokus sebagai alat audit spasial & pagar kebijakan anti-*greenwashing*. |

#### E. Integrasi Infografis A3 & Momen Demo 60–90 Detik (Final FMIPA UGM)
- **Zona Bawah Infografis A3 (40%)**: Peta 52 PLTU (Hijau/Kuning/Merah) + 1 studi kontras tajam (*PLTU Zona Hijau tercukupi Sekam & RDF vs PLTU Zona Merah yang di-CAP anti-HTE*) + Grafik *Carbon Payback* + QR Code.
- **Momen Demo 90 Detik**: *"Target 10,2 juta ton co-firing PLN berisiko memicu 2,3 juta hektar HTE. Klik PLTU Indramayu atau Paiton di BIOSIRKULAR: dalam radius 75 km, surplus sekam padi dan sampah SIPSN sudah cukup memutar ekonomi petani & BUMDes tanpa menyentuh hutan. Sekarang klik PLTU di Zona Merah yang dikepung hutan primer GFW: ketika target dinaikkan ke 10%, sistem kami langsung menyalakan **ZERO-DEFORESTATION CAP** di X,X% dan menunjukkan grafik hutang karbon bila dipaksa memakai HTE."*

---

## 3. Matriks Perbandingan Build Prototipe (Estimasi 5–7 Hari, Stack & Risiko Teknis)

Seluruh 5 prototipe memakai **satu *tech stack* ramping yang seragam** untuk **Fase 2 (19–25 Desember 2026)**:
- **Offline Data & AI Engine**: `Python` (`pandas`, `geopandas`, `rasterstats`, `scipy`, `statsmodels`, `libpysal`, `scikit-learn`, `xgboost`, `shap`, `pulp`) → ekspor **`data_bundle.json`** (`< 2–3 MB`) + **`topojson_514.json`** (`< 800 KB`).
- **Frontend Web App (0 Backend · 0 Login · 0 API Key)**: `Next.js` atau `Vite + React + TypeScript` + `Tailwind CSS` + `MapLibre GL / Leaflet` + `Recharts / ECharts` + *client-side deterministic math engine* → **Deploy gratis di Vercel / GitHub Pages**.

| Topik & Nama Prototipe | Paket Python Kunci | Estimasi Build (2–3 Orang) | Kesulitan Data Prep (Fase 0–1) | Daya "5-Detik" di Kanvas A3 | Kekuatan *Wow Factor* Saat Demo Live Final FMIPA UGM |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **#1 · *NIKELBERSIH*** | `geopandas`, `rasterstats` (WorldPop), `pulp`/`scipy`, `scikit-learn` | **5–6 hari** | Menengah *(unduh GEM `.xlsx` + NASA POWER API + raster WorldPop)* | ⭐⭐⭐⭐⭐ Peta titik merah *captive coal* + *LCOE Crossover Curve* CBAM | ⭐⭐⭐⭐⭐ — **Paling mengejutkan!** Simulasi *hourly dispatch* 48-jam + slider EU CBAM + *Guardrail UNMET BASELOAD* sangat mengesankan juri Statistika & industri! |
| **#2 · *SURYAADIL 3T*** | `pandas`, `geopandas`, `scipy`, `pulp`, `scikit-learn` | **5–6 hari** | Rendah–Menengah *(BPS 514 + IDM + IKK + NASA POWER API)* | ⭐⭐⭐⭐⭐ Peta 514 kab/kota *3 Model Bisnis Anti-Mangkrak* + *Backtest* Rp 20 T | ⭐⭐⭐⭐⭐ — **Paling kuat di *Energy Justice* & kebijakan 2025–2026!** *Budget Allocator Backtest* vs *One-Size-Fits-All* + *Battery Sinking Fund* sulit dibantah juri! |
| **#3 · *ADILTRANSISI*** | `pandas`, `statsmodels` (Panel FE), `scipy`, `geopandas` | **5–6 hari** | Rendah–Menengah *(GEM GCMT `.xlsx` + DJPK SIKD `.xlsx` + BPS)* | ⭐⭐⭐⭐⭐ Peta *Hotspot* Kaltim–Kalsel–Sumsel + Kurva *Fiscal Cliff* APBD | ⭐⭐⭐⭐⭐ — **Paling orisinal!** *Stress-test* APBD Paser/Muara Enim + *Non-Solar Priority Gate* + pemisahan jujur *Green Jobs* konstruksi vs O&M permanen! |
| **#4 · *SURYAAPUNG*** | `geopandas`, `scipy`, `pandas` *(overlay GRanD + Aqueduct + NASA)* | **6–7 hari** | Menengah–Tinggi *(kurasi daftar waduk PUPR × GRanD × WRI Aqueduct)* | ⭐⭐⭐⭐⭐ Diagram Zonasi Permukaan Waduk + 4 Kartu *Water–Energy–Food–KJA* | ⭐⭐⭐⭐☆ — Slider Permen PUPR 7/2023 + tombol **El Niño Ekstrem** yang otomatis memicu *Cap ≤ 10%* sangat estetik & komunikatif! |
| **#5 · *BIOSIRKULAR*** | `geopandas`, `scipy`/`pulp` (*catchment matching*), `pandas` | **5–6 hari** | Rendah–Menengah *(100% `🟢 Tier 1`: GEM 52 PLTU + SIPSN + BPS + GFW)* | ⭐⭐⭐⭐⭐ Peta 52 PLTU Hijau/Kuning/Merah + lingkaran radius 100 km | ⭐⭐⭐⭐☆ — ***Zero-Deforestation Cap*** yang berani melarang HTE di PLTU Zona Merah + grafik *Carbon Payback* sangat kuat secara integritas ilmiah! |

---

## 4. Saran Penguncian Akhir & Checklist Eksekusi Cepat (Fase 0 → Fase 2)

1. **Rekomendasi Utama #1 (*Highest Overall Ceiling — 30/30*)**: **Topik #1 (*NIKELBERSIH*)** — pilih ini jika tim ingin *wow factor* paling tajam (paradoks hilirisasi EV vs *captive coal* 19–31 GW), data unit-level internasional `🟢 Tier 1` yang nyaris tak tersentuh pesaing mahasiswa, dan simulasi *hourly dispatch + Monte Carlo CBAM* yang sangat kokoh di Q&A FMIPA UGM.
2. **Rekomendasi Utama #2 (*Strongest Inclusive Impact & 514-District Breadth — 29,8/30*)**: **Topik #2 (*SURYAADIL 3T*)** — pilih ini jika tim ingin jangkar terkuat pada pilar ***Inclusive*** (*Energy Justice* Papua/NTT/Maluku), momentum langsung isu **100 GW PLTS Desa / Koperasi Merah Putih**, dan keunikan kalibrasi **IKK BPS + IDM 75.000 desa + *Budget Optimizer Backtest***.
3. **Rekomendasi *Wildcard* Ekonometrika & Kebijakan Publik (*29,2/30*)**: **Topik #3 (*ADILTRANSISI*)** — pilih ini jika kekuatan tim menonjol pada ekonometrika panel fiskal daerah (DJPK) dan ingin membawakan sudut pandang ***Just Transition*** yang paling tak terduga.

### Checklist Sprint Gate 0 (6–10 Desember 2026)
- [ ] Kunci **1 topik final** dari Top 5 di atas (atau jalankan *smoke test* unduh data 24 jam pada **Topik #1** dan **Topik #2** untuk memverifikasi ketajaman angka mentahnya).
- [ ] Bangun skrip Python `analysis/01_fetch_and_audit.py` + `master_wilayah_514.csv` dan konfirmasi bahwa paradoks inti muncul nyata dari data resmi.
- [ ] Inisialisasi `CLAIMS_REGISTER.md` (seluruh angka berlabel `[DATA RESMI]` / `[HASIL MODEL]` / `[SIMULASI/ASUMSI]`) dan kontrak skema `data_bundle.json` sebelum Peran 1 (Data), Peran 2 (Web Prototype), dan Peran 3 (Infografis A3 + Deskripsi 250–285 kata) bergerak paralel!
