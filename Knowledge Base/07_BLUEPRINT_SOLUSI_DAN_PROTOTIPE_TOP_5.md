# 07 · Blueprint Pengembangan Solusi & Prototipe *Full-Digital* (Top 5 *Climate Change* — KIS ANAVA #21)

> **Tujuan Dokumen**: Mengembangkan masing-masing dari **Top 5 Masalah *Climate Change*** ([06_DEEP_RESEARCH_TOP_5_CLIMATE_CHANGE.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/06_DEEP_RESEARCH_TOP_5_CLIMATE_CHANGE.md)) menjadi **spesifikasi solusi kebijakan & arsitektur prototipe *full-digital* siap bangun (<7 hari)** yang langsung mematuhi seluruh standar juara di [02_pelajaran_sharing_session.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md), [03_pola_juara_repo.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/03_pola_juara_repo.md), dan [04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md).

---

## 0. Standar Arsitektur Bersama (*Champs-Grade Full-Digital Standard*)

Seluruh 5 prototipe di bawah ini dirancang mengikuti **6 invarian wajib** agar langsung unggul atas karya infografis mahasiswa pada umumnya:

1. **Menutup Celah "Dari Ringkasan ke Keputusan"** (*Deciqo/PlantPulse Principle*): Portal pemerintah eksisting (BMKG, SIPSN, GFW, InaRISK, WRI Aqueduct) sudah hebat untuk **monitoring deskriptif**, namun berhenti sebelum tahap **kalkulasi prioritas, simulasi anggaran, dan artefak aksi**. Di situlah prototipe kita masuk.
2. **1 Hero · 1 Kalimat · ≤ 4 Kata Kerja**: Tidak ada aplikasi palugada 5-in-1, tidak ada chatbot AI generik.
3. ***Deterministic Engine* + *Static Zero-Friction Deployment***:
   - **Jalur Angka (Python/R Offline Pipeline)**: seluruh pemodelan berat (WBGT/EVT, IPCC FOD/Isolation Forest/MILP, Spatial Lag/LightGBM+SHAP, Monte Carlo Compound Poisson–GPD, Zonal HydroBASINS Overlay) dijalankan di Python, tervalidasi ketat, lalu diekspor ke berkas **`data_master_514.json`** + **`CLAIMS_REGISTER.md`**.
   - **Jalur Interaksi (Web App Statis: Next.js / Vite + React + Tailwind + Leaflet/MapLibre + ECharts/Recharts)**: berjalan 100% di sisi klien (*client-side solver/simulator*) dan di-deploy gratis ke **Vercel / GitHub Pages** → **tanpa login, tanpa API key, <2 detik terbuka di HP juri saat scan QR Code pada infografis A3!**
4. **Panel Wajib *"Buka Hitungannya"*** (*Deciqo Pattern*): Juri Statistika FMIPA UGM dapat mengeklik tombol *"Buka Hitungannya"* di setiap angka untuk melihat rumus eksplisit, sumber dataset resmi, *confidence/sensitivity interval*, dan tag `[DATA RESMI]` / `[HASIL MODEL]` / `[SIMULASI/ASUMSI]`.
5. ***Workflow Artifact Export*** (*CALIBER Pattern*): Setiap prototipe menghasilkan **1 dokumen siap pakai (PDF/Print Brief 1 halaman)** yang menempel langsung pada format regulasi/birokrasi nyata di Indonesia (Permenaker 5/2018, Usulan DAK KRISNA, Draft Formula EFT, Term Sheet PVE PFB, Profil Sinkronisasi Hulu–Hilir PU).
6. ***Quality Gate / Abstain Rule* & Tab "Batasan Jujur"**: Setiap sistem mengakui kapan datanya belum cukup kuat (menampilkan peringatan/abstain) serta memisahkan tegas kolom ***"Bekerja Hari Ini (Terverifikasi Data)"*** vs ***"Belum Terbukti di Lapangan (Butuh Pilot)"***.

---

## TOP #1 · ***TEDUH-ID*** — *Tropical Extreme-Heat Decision & Informal Worker Protection Hub*

> **Topik**: Krisis Panas Ekstrem (*Silent Killer* WBGT) & Kerentanan Pekerja Informal Luar Ruang (514 Kab/Kota)  
> **Jangkar Regulasi Nyata**: **Permenaker No. 5 Tahun 2018 (Lampiran I — NAB Iklim Kerja ISBB/WBGT)** × **Data Sakernas BPS (58–59% Pekerja Informal)** × **Perlindungan BPJS Ketenagakerjaan Segmen BPU**.

### 1. Celah Solusi Eksisting (*Jujur terhadap Kompetitor*)
| Sistem Eksisting | Kuat di... | Celah yang Belum Diselesaikan |
|---|---|---|
| **InfoBMKG / Peringatan Dini Suhu** | Akurat memantau suhu udara kering ($T_{\max}$) dan cuaca harian. | Tidak menerjemahkan suhu + kelembapan + radiasi menjadi **ISBB/WBGT** dan tidak mengaitkannya dengan kerentanan pekerja informal. |
| **Permenaker No. 5 Tahun 2018** | Sudah menetapkan tabel baku NAB ISBB/WBGT kerja–istirahat (mis. kerja berat 50–75% batas 27,5°C; 25–50% batas 29,0°C). | Hanya menyasar pabrik/sektor formal yang punya alat ukur WBGT fisik; **59% pekerja informal luar ruang (petani, buruh, ojol, PKL)** sama sekali tidak terjangkau. |
| **ChatGPT / LLM Umum** | Bisa menjelaskan bahaya *heatstroke* secara umum. | Tidak punya deret waktu WBGT 45 tahun (1981–2026) di 514 kab/kota, tidak bisa menghitung erosi upah lokal, dan rawan halusinasi angka. |

### 2. Konsep Solusi & Alur 4 Kata Kerja
- **1 Kalimat Pitch**: *"TEDUH-ID menerjemahkan data iklim satelit menjadi peta kepatuhan NAB panas Permenaker 5/2018, menghitung erosi upah pekerja informal, dan menyimulasikan protokol adaptasi di 514 kabupaten/kota."*
- **Alur 4 Kata Kerja**: **`Compute`** (Hitung WBGT & pelanggaran NAB Permenaker) → **`Locate`** (Petakan *hotspot* pekerja informal luar ruang) → **`Quantify`** (Hitung jam kerja & upah hilang) → **`Simulate`** (Uji protokol jam kerja & perlindungan adaptif).

### 3. Spesifikasi Modul Prototipe Web App (Full-Digital)
| Modul UI | Fungsi & Interaksi Pengguna (Juri/Disnaker/Bappeda) | Mesin Statistik/AI di Baliknya |
|---|---|---|
| **1. Peta *ATLAS* Kontras "Suhu Menipu"** *(Layar Hero)* | *Split/Toggle Map* 514 kab/kota: bandingkan **Peta Suhu Kering ($T_{\max}$)** vs **Peta Hari Pelanggaran NAB WBGT × % Pekerja Informal** + *Time Slider* **Historis (1981–2025) → Proyeksi CMIP6 (2030 & 2050: SSP2-4.5 vs SSP5-8.5)**. | Perhitungan WBGT harian NASA POWER (terkalibrasi BMKG) + **Mann-Kendall/Sen's Slope** + **GEV Return Period** + **LISA Spatial Hotspots** + **GMM 4 Tipologi**. |
| **2. Kartu Diagnostik Kabupaten & Kalender Jam Aman** | Klik 1 dari 514 kab/kota → muncul: (a) **Heatmap 12 Bulan × Jam Kerja Siang** berkode warna langsung mengikuti **Tabel Lampiran I Permenaker 5/2018** (*Aman Kerja Penuh / Wajib Jeda 15 mnt / Wajib Jeda 30 mnt / Hentikan Kerja Berat*), (b) **Profil Paparan Pekerja Informal** (Pertanian, Konstruksi, Ojol/Perdagangan), (c) **SHAP Waterfall** faktor pendorong kerentanan wilayah tsb. | **XGBoost + SHAP** (*spatial block CV*) + pemetaan deterministik ke tabel batas NAB Permenaker 5/2018. |
| **3. Simulator Protokol Adaptasi & *Backtest* Rekor Panas 2024** | Pengguna menggeser 3 tuas kebijakan lokal: *(1) Pergeseran Jam Kerja Luar Ruang (mis. mulai 06.00 WIB, jeda 11.30–14.30 WIB)*, *(2) Target Kepadatan Pos Teduh/Hidrasi (*Cooling Points*) di Kecamatan Kritis*, *(3) Subsidi Iuran/Santunan Panas Ekstrem BPJS BPU*. Sistem langsung memutar ulang data **tahun rekor panas 2024** dan menampilkan **jam paparan berbahaya terhindarkan & estimasi upah pekerja yang terselamatkan** (lengkap dengan rentang sensitivitas *low–mid–high*!). | Fungsi respons kapasitas kerja fisik ILO/ISO 7243 + simulasi *counterfactual backtest* data harian 2024. |
| **4. Generator Artefak: "Lembar Protokol Panas Kerja Daerah" + Kartu Mobile Pekerja** | 1 klik menghasilkan: **(a) Policy Brief 1 Halaman (PDF)** bagi Disnaker/Bappeda berisi draf surat edaran jam kerja adaptif panas, dan **(b) Micro-Card Ramah HP** *"Jam Aman Kerja Luar Ruang Hari Ini"* untuk komunitas ojol/buruh/petani. | *Template engine* deterministik yang menarik angka 100% dari `data_master_514.json`. |
| **5. Panel *"Buka Hitungannya"* & *Quality Gate*** | Menampilkan rumus WBGT, korelasi validasi vs stasiun BMKG, margin galat, dan peringatan *abstain* bila suatu kabupaten memiliki heterogenitas elevasi tajam (gunung vs pesisir dalam 1 kab) yang memerlukan kalibrasi stasiun lokal. | Transparansi metodologis & `CLAIMS_REGISTER`. |

### 4. Integrasi Infografis A3 & Momen Demo 5 Detik
- **Zona Bawah Infografis A3 (40%)**: Screenshot nyata *Split-Map* $T_{\max}$ vs WBGT-Informal + *Heatmap Kalender Jam Aman Permenaker 5/2018* + kotak 4 kata kerja + QR Code *"Uji Kabupaten Anda di TEDUH-ID"*.
- **Momen Demo Final (90 detik)**: Buka kabupaten asal/DIY/Pantura → klik *toggle* "Suhu Kering vs WBGT" (peta berubah merah seketika!) → geser tuas "Pergeseran Jam Kerja Pagi" pada *Backtest 2024* → tunjukkan langsung jam kerja berisiko yang turun drastis + klik *"Buka Hitungannya"*.

---

## TOP #2 · ***TPA-Optima / METANA-MAP*** — *Municipal Waste Methane Audit & DAK Transition Optimizer*

> **Topik**: Darurat "Bom Waktu Metana" & Sanksi 343 TPA *Open Dumping* vs Ketimpangan Fiskal Persampahan (514 Kab/Kota)  
> **Jangkar Regulasi Nyata**: **Sanksi 343 TPA *Open Dumping* KemenLH (2025–2026)** × **Perpres 97/2017 (Jakstranas 30/70)** × **Permen LHK 6/2022 (SIPSN sebagai Prasyarat Usulan DAK Fisik Persampahan di Aplikasi KRISNA)**.

### 1. Celah Solusi Eksisting (*Jujur terhadap Kompetitor*)
| Sistem Eksisting | Kuat di... | Celah yang Belum Diselesaikan |
|---|---|---|
| **Portal SIPSN KemenLH** | Menghimpun laporan timbulan, komposisi, dan capaian pengelolaan sampah pemda se-Indonesia. | Bersifat *self-reported* (rawan *under-reporting*), tidak disandingkan dengan deteksi metana satelit, dan tidak menghitung kelayakan fiskal APBD daerah. |
| **Climate TRACE Viewer** | Mendeteksi emisi metana ($\text{CH}_4$) per aset TPA berbasis citra satelit & AI. | Tidak tahu berapa kapasitas APBD, IKK, komposisi sampah organik lokal, atau menu DAK Fisik apa yang layak dibangun di kabupaten tersebut. |
| **Aplikasi KRISNA (Usulan DAK)** | Mengadministrasikan usulan proposal daerah secara *bottom-up*. | Menilai proposal satu per satu; belum ada mesin optimasi lintas 514 kab/kota yang memaksimalkan reduksi metana per rupiah sekaligus melindungi daerah berkapasitas fiskal rendah. |

### 2. Konsep Solusi & Alur 4 Kata Kerja
- **1 Kalimat Pitch**: *"TPA-Optima menyandingkan laporan SIPSN dengan satelit Climate TRACE untuk mengaudit kebocoran metana, mencocokkan teknologi pengolahan sampah tepat guna, dan mengoptimalkan alokasi DAK Persampahan di 514 kabupaten/kota."*
- **Alur 4 Kata Kerja**: **`Audit`** (SIPSN vs Satelit Climate TRACE) → **`Diagnose`** (Jebakan Fiskal & IKK Daerah) → **`Match`** (Teknologi Hulu vs Hilir) → **`Optimize`** (Alokasi DAK Maksimalisasi Reduksi Metana).

### 3. Spesifikasi Modul Prototipe Web App (Full-Digital)
| Modul UI | Fungsi & Interaksi Pengguna (KemenLH/Bappenas/DLH) | Mesin Statistik/AI di Baliknya |
|---|---|---|
| **1. Peta *ATLAS* Dual-Layer: Sampah Tak Terkelola × *Super-Emitter* Satelit** | Menampilkan choropleth 514 kab/kota (% sampah tak terkelola & *Fiscal Strain Index*) ditumpuk (*overlay*) dengan titik proporsional **aset TPA *super-emitter* Climate TRACE** dan penanda wilayah prioritas sanksi *open dumping*. | Integrasi spasial `SIPSN + Climate TRACE + DJPK + IKK` + **Geographically Weighted Regression (GWR)**. |
| **2. Panel Audit Transparansi (*Bottom-Up vs Top-Down*)** | Membandingkan estimasi metana **IPCC Tier 2 FOD** (dihitung dari komposisi organik SIPSN) melawan pengukuran satelit **Climate TRACE**; daerah dengan selisih ekstrem ditandai bendera **"Anomali Pelaporan / Prioritas Verifikasi PPLH"**. | **IPCC Tier 2 First Order Decay (FOD)** + **Isolation Forest Anomaly Detection** + **XGBoost/SHAP** determinan kegagalan pengelolaan. |
| **3. *Decision Engine* Pencocok Intervensi (Anti Salah Teknologi)** | Klik kab/kota → sistem otomatis merekomendasikan bauran menu DAK Fisik berbasis aturan data: *(a) Daerah Organik >50% + Fiskal Rendah + IKK Tinggi → **TPS3R + Komposting/BSF Hulu** (CAPEX rendah, potong metana di sumber)*; *(b) Volume Sedang–Besar + Dekat Koridor Industri/Semen → **RDF (Refuse Derived Fuel)***; *(c) TPA Raksasa/Metropolitan → **Landfill Gas Capture (LGM/C) + Controlled/Sanitary Landfill + Potensi IDXCarbon***. | *Rule-augmented scoring* + pemodelan biaya CAPEX/OPEX ternormalisasi **IKK BPS**. |
| **4. *Live DAK Budget Optimizer* (Linear Programming di Browser)** | Juri/perencana memasukkan **Total Pagu DAK Nasional/Provinsi (mis. Rp1 T – Rp5 T)** dan menggeser *trade-off slider*: **Efisiensi Karbon ($\text{tCO}_2\text{e}$/Rp)** vs **Keadilan Fiskal (*Equity Floor* minimal % untuk Kab/Kota APBD Rendah & 3T)**. Mesin langsung mengeluarkan peringkat kab/kota terpilih, total ton metana tereduksi, dan proyeksi potensi pendapatan kredit karbon **IDXCarbon**! | **Mixed-Integer / Linear Programming (LP/Knapsack Solver)** berjalan deterministik di browser dalam <100 ms. |
| **5. Generator Artefak: "Ringkasan Teknis Kesiapan DAK KRISNA"** | 1 klik mencetak ringkasan 1 halaman berisi profil gap Jakstrada, estimasi metana eksisting, rekomendasi menu DAK, kebutuhan *sharing* APBD ternormalisasi IKK, dan daftar cek *readiness criteria*. | *Template engine* terhubung langsung ke hasil optimizer. |

### 4. Integrasi Infografis A3 & Momen Demo 5 Detik
- **Zona Bawah Infografis A3 (40%)**: Screenshot Peta *Super-Emitter* TPA + Grafik kurva *Cost-Effectiveness* (Biaya per ton $\text{CO}_2\text{e}$: Komposting Hulu vs RDF vs WtE) + Panel Optimizer DAK + QR Code.
- **Momen Demo Final (90 detik)**: Tunjukkan 1 kabupaten anomali *SIPSN vs Climate TRACE* → geser pagu DAK Rp2 Triliun + nyalakan *"Equity Floor 30% Daerah Fiskal Rendah"* → lihat seketika bagaimana alokasi bergeser dari kota besar saja ke daerah menengah/3T dengan efisiensi reduksi metana tetap optimal!

---

## TOP #3 · ***RimbaFiskal / EFT-SIM*** — *FOLU Carbon-Equity & Ecological Fiscal Transfer Simulator*

> **Topik**: Paradoks Fiskal *FOLU Net Sink 2030* ("Kabupaten Penjaga Karbon Paling Miskin") & Optimasi *Ecological Fiscal Transfer* (EFT)  
> **Jangkar Regulasi Nyata**: **UU No. 1 Tahun 2022 (HKPD — Insentif Fiskal & TKD)** × **Rencana Operasional FOLU Net Sink 2030 (60% Target NDC)** × **Instrumen TANE / TAPE / TAKE** (terinspirasi *Roadmap TAKE Bulungan 2025–2029*).

### 1. Celah Solusi Eksisting (*Jujur terhadap Kompetitor*)
| Sistem Eksisting | Kuat di... | Celah yang Belum Diselesaikan |
|---|---|---|
| **Global Forest Watch (GFW) & SIPONGI+** | Memantau kehilangan tutupan pohon, stok karbon, dan *hotspot* karhutla dengan akurasi satelit. | Murni alat pantau ekologis (*backward-looking*); tidak tahu APBD, DAU/DBH, maupun angka kemiskinan kabupaten penjaga hutan. |
| **Portal SIKD DJPK Kemenkeu** | Transparan menyajikan realisasi APBD, PAD, DAU, dan DBH 514 kab/kota. | Tidak menghubungkan alokasi transfer fiskal dengan jasa ekosistem penyerapan karbon atau risiko deforestasi daerah. |
| **Implementasi EFT Saat Ini (TAKE/TAPE)** | Mulai diadopsi secara sporadis di sejumlah kabupaten/provinsi perintis. | Belum memiliki **simulator formula nasional berbasis bukti 514 kab/kota** untuk menguji dampak bobot ekologis terhadap keadilan fiskal (Gini/Theil) dan pencegahan deforestasi sebelum kebijakan diundangkan. |

### 2. Konsep Solusi & Alur 4 Kata Kerja
- **1 Kalimat Pitch**: *"RimbaFiskal membongkar paradoks kabupaten penjaga karbon termiskin dan menyediakan sandbox interaktif bagi Kemenkeu & Bappeda untuk merancang formula Transfer Fiskal Ekologis (EFT) yang adil sekaligus menyelamatkan hutan."*
- **Alur 4 Kata Kerja**: **`Expose`** (Paradoks Hutan Kaya–Daerah Miskin) → **`Forecast`** (Risiko Deforestasi 2026–2030) → **`Reweight`** (Simulasi Formula Bobot EFT) → **`Backtest`** (Uji Dampak Keadilan Fiskal & Karbon).

### 3. Spesifikasi Modul Prototipe Web App (Full-Digital)
| Modul UI | Fungsi & Interaksi Pengguna (DJPK Kemenkeu/Kemenhut/Bappeda) | Mesin Statistik/AI di Baliknya |
|---|---|---|
| **1. *Bivariate Choropleth Atlas* (3×3): Stok Karbon × Kemiskinan/Defisit Fiskal** | Satu peta langsung menyorot kabupaten **"Penjaga Karbon Termiskin"** (stok karbon hutan tinggi, PAD rendah, kemiskinan $P_0/P_1$ tinggi) dibandingkan kabupaten ekstraktif ber-DBH besar—langsung membuktikan *perverse fiscal incentive* dalam 5 detik! | **Bivariate LISA (Local Moran's I)** + **Spatial Lag/Error Model (SLM/SEM)** atas data `GFW + DJPK + BPS`. |
| **2. Radar Risiko Deforestasi 2026–2030 (*Early Warning*)** | Klik kabupaten mana pun → lihat tren *tree cover loss* 2001–2025, probabilitas lonjakan deforestasi 2026–2030, estimasi $\text{tCO}_2\text{e}$ berisiko lepas, dan kontribusi pendorongnya (tekanan ekonomi/kemiskinan, tren karhutla SIPONGI+, tren historis). | **LightGBM / Random Forest + SHAP** dengan validasi ketat ***expanding-window temporal split*** (latih 2001–2021, uji 2022–2025; zero *data leakage*!). |
| **3. *Interactive EFT Formula Sandbox* (Simulator TANE / TAPE / TAKE)** | Pengguna mengatur **Total Pool Dana Insentif Ekologis (mis. Rp5 T – Rp20 T)** dan 4 slider bobot formula (total 100%): *(1) Stok Hutan & Serapan Karbon Eksisting*, *(2) Kinerja Penurunan Deforestasi 3 Tahun Terakhir*, *(3) Beban Kemiskinan ($P_1$) & Indeks Kemahalan Konstruksi (IKK)*, *(4) Kinerja Desa Hijau (IKL IDM)*. Secara *real-time* muncul: **(a) Peta Perubahan Pagu per Kabupaten**, **(b) Pergeseran Indeks Gini/Theil Fiskal Antar-Pulau**, **(c) Audit "Pemenang vs Terdampak"** (untuk memitigasi resistensi politik daerah!), dan **(d) *Carbon-at-Risk* yang Terkompensasi**. | Kalkulator formula fiskal deterministik + **Dekomposisi Indeks Gini & Theil** + analisis sensitivitas bobot. |
| **4. Generator Artefak: "Naskah Ringkas & Tabel Pagu Simulasi EFT"** | 1 klik mengunduh tabel CSV/PDF proyeksi pagu EFT per kabupaten/provinsi beserta justifikasi statistik & indeks keadilan fiskal—siap dipakai dalam diskusi *Policy Brief* DJPK / Musrenbang Provinsi (TAPE) / Kabupaten (TAKE). | Ekspor terstruktur 100% sinkron dengan slider aktif. |
| **5. Panel *Quality Gate* & "Batasan Jujur"** | Menjelaskan secara transparan bahwa model membuktikan *re-alokasi fiskal & penargetan risiko karbon*, sedangkan elastisitas perilaku pemda terhadap insentif EFT (*additionality*) bersifat asumsi simulasi yang perlu diuji melalui evaluasi dampak (*DiD*) pada pilot daerah seperti Bulungan/Kaltim. | Standar kejujuran ilmiah *Deciqo/Neurogaze*. |

### 4. Integrasi Infografis A3 & Momen Demo 5 Detik
- **Zona Bawah Infografis A3 (40%)**: Screenshot *Bivariate Map 3×3* + Tampilan 4 Slider Formula EFT beserta kartu KPI *Before vs After Gini Fiskal* + QR Code.
- **Momen Demo Final (90 detik)**: Klik 1 kabupaten di Kalimantan/Papua dengan hutan luas tapi PAD minim → bandingkan penerimaannya di skema konvensional vs skema **EFT Reweighted** → geser bobot "Kinerja Penurunan Deforestasi + Kemiskinan $P_1$" dan tunjukkan langsung kurva ketimpangan fiskal turun sementara kabupaten berisiko deforestasi tinggi mendapat insentif konservasi!

---

## TOP #4 · ***ParaRisk-ID / SIAGA-PFB*** — *Actuarial Climate Fiscal Gap & Parametric PFB Allocator*

> **Topik**: *Climate Fiscal Vulnerability Gap* & Optimasi *Pooling Fund Bencana* (PFB Rp8,3 T) + Asuransi Parametrik Daerah (514 Kab/Kota)  
> **Jangkar Regulasi Nyata**: **Perpres 75/2021 (PFB BPDLH Kemenkeu Rp8,3 T di 2026)** × **Peraturan BNPB No. 1 Tahun 2024** (*Penelaahan, Verifikasi, dan Evaluasi Penyaluran PFB*) × **Ekspansi Skema *Co-Financing* APBD & Asuransi Parametrik Pemda 2026**.

### 1. Celah Solusi Eksisting (*Jujur terhadap Kompetitor*)
| Sistem Eksisting | Kuat di... | Celah yang Belum Diselesaikan |
|---|---|---|
| **InaRISK & DIBI BNPB** | Menyajikan peta bahaya, skor IRBI, dan catatan historis bencana seluruh Indonesia. | Tidak menerjemahkan risiko fisik ke dalam **harga aktuaria (*Expected Annual Loss / VaR*)**, tidak membandingkannya dengan **Belanja Tidak Terduga (BTT) APBD**, dan tidak menghitung pemicu asuransi parametrik. |
| **Mekanisme PFB Konvensional (Proposal PVE)** | Menjamin akuntabilitas penggunaan dana lewat verifikasi BNPB–BPDLH. | Proses proposal dan verifikasi kerugian pascabencana memakan waktu; sementara untuk **asuransi parametrik pemda 2026**, belum ada alat bantu terbuka untuk menghitung **besaran subsidi premi berjenjang** & meminimalkan ***basis risk*** (risiko salah pemicu) di tiap kabupaten. |

### 2. Konsep Solusi & Alur 4 Kata Kerja
- **1 Kalimat Pitch**: *"ParaRisk-ID menghitung celah fiskal bencana iklim 514 kabupaten/kota dengan model aktuaria EVT, mengkalibrasi pemicu asuransi parametrik berisiko-basis terendah, dan menyimulasikan alokasi subsidi PFB Rp8,3 triliun secara berkeadilan."*
- **Alur 4 Kata Kerja**: **`Price`** (Hitung EAL & VaR Aktuaria) → **`Detect`** (Celah Fiskal BTT APBD) → **`Calibrate`** (Uji *Trigger* & *Basis Risk* Parametrik) → **`Allocate`** (Subsidi Premi PFB Berjenjang).

### 3. Spesifikasi Modul Prototipe Web App (Full-Digital)
| Modul UI | Fungsi & Interaksi Pengguna (BPDLH Kemenkeu/BNPB/BPKAD) | Mesin Statistik/AI di Baliknya |
|---|---|---|
| **1. Peta Kuadran Risiko–Fiskal 514 Kab/Kota (*Fiscal Coverage Ratio*)** | Memetakan rasio **`BTT APBD ÷ Expected Annual Loss (EAL)`** untuk seluruh 514 kab/kota ke dalam 4 kuadran: *Mandiri Fiskal*, *Siaga Moderat*, *Terpapar Tinggi*, dan **Zona Merah Defisit Fiskal (Prioritas Subsidi Premi PFB)** + dampak ke kedalaman kemiskinan ($P_1, P_2$). | **Compound Poisson / NegBin × Generalized Pareto Distribution (GPD–EVT)** + **Monte Carlo (10.000 simulasi)** + **Fixed-Effects Panel Regression** dampak bencana ke kemiskinan. |
| **2. *Parametric Trigger Lab* & *Time-Machine Backtest* (2010–2025)** *(Fitur Paling Mematikan!)* | Pilih 1 kabupaten → juri dapat menggeser ambang batas pemicu satelit *(mis. Curah Hujan Ekstrem 5 Hari / `Rx5day` persentil ke-95 vs ke-98, atau indeks kekeringan)* → sistem langsung memutar ulang **15 tahun sejarah aktual (2010–2025)** melawan data kejadian DIBI BNPB dan menampilkan: **(a) *Hit Rate* (bencana besar yang berhasil cair otomatis)**, **(b) *False Alarm Rate***, **(c) Skor *Basis Risk***, dan **(d) Kurva *Payout* vs Kerugian Aktual**. | Optimasi ambang berbasis **ROC / F-beta** dengan validasi ***rolling out-of-sample*** atas deret harian NASA POWER vs DIBI BNPB. |
| **3. *Quality Gate / Abstain Rule* Otomatis** *(Pembeda Kelas Juara!)* | Jika korelasi antara sinyal hujan/iklim satelit dan kejadian bencana historis suatu kabupaten lemah (***Basis Risk* > ambang aman**, mis. banjir kiriman hulu atau longsor geologi lokal), sistem secara tegas **MENAHAN (*ABSTAIN*) rekomendasi asuransi parametrik** dan mengalihkannya ke **skema Hibah Pra-Bencana PFB konvensional (Peraturan BNPB 1/2024)**! | *Statistical reliability gate* otomatis per kabupaten. |
| **4. Simulator Alokasi PFB Rp8,3 Triliun (*Tiered Co-Financing*)** | Geser porsi alokasi PFB: *(a) Cadangan Subsidi Premi Asuransi Parametrik (berjenjang 90% subsidi untuk fiskal sangat rendah s.d. 20% untuk fiskal tinggi)* vs *(b) Dana Pra-Bencana/Mitigasi* → tampil penurunan **Unfunded National Fiscal Gap** & jumlah penduduk miskin di kab/kota rentan yang terlindungi. | Model *actuarial pricing* + alokasi berjenjang berbasis kapasitas fiskal DJPK. |
| **5. Generator Artefak: "Term Sheet Simulasi Parametrik & Profil PVE PFB"** | 1 klik menghasilkan ringkasan 1 halaman berisi profil EAL/VaR 95%, rekomendasi *trigger* optimal (atau status *Abstain*), estimasi premi & porsi *co-financing* APBD vs PFB, serta skor kelayakan PVE (IRB & SPM) ala **Peraturan BNPB No. 1/2024**. | Ekspor PDF/Print deterministik. |

### 4. Integrasi Infografis A3 & Momen Demo 5 Detik
- **Zona Bawah Infografis A3 (40%)**: Screenshot Peta Kuadran *Fiscal Coverage Ratio* + Grafik *Backtest Time-Machine 2010–2025* (garis curah hujan memotong garis *trigger* → titik pencairan otomatis!) + lencana *"Abstain Rule"* + QR Code.
- **Momen Demo Final (90 detik)**: Buka 1 kabupaten rawan hidrometeorologi dengan BTT tipis → geser *slider* ambang hujan ekstrem dan tunjukkan *trade-off* langsung antara **Premi vs Basis Risk** pada *Backtest 2010–2025* → lalu tunjukkan 1 kabupaten yang sengaja di-**ABSTAIN** oleh sistem karena *basis risk*-nya tinggi! *(Dosen Statistika & Aktuaria FMIPA UGM akan sangat terkesan dengan kedewasaan metodologis ini!)*

---

## TOP #5 · ***NusaAir*** — *Indonesia Dual Water-Scarcity Atlas & Hulu–Hilir CMIP6 Allocator*

> **Topik**: Paradoks Ganda Krisis Air (*Dual Water Scarcity*): Stres Air Fisik Jawa–Bali–NTT vs Kelangkaan Akses Ekonomi Luar Jawa (Proyeksi CMIP6)  
> **Jangkar Regulasi & Anggaran Nyata**: **Pagu Kemen PU TA 2026 Rp118,5 T** — sinkronisasi **Hulu: Ditjen SDA (Rp34,73 T — Embung/Konservasi DAS/Air Baku)** vs **Hilir: Ditjen Cipta Karya (Rp12,03 T — SPAM/IPA/Perpipaan)** × **Jakstranas SPAM & RPJMN Bappenas**.

### 1. Celah Solusi Eksisting (*Jujur terhadap Kompetitor*)
| Sistem Eksisting | Kuat di... | Celah yang Belum Diselesaikan |
|---|---|---|
| **WRI Aqueduct 4.0 Web Map** | Sangat akurat memetakan stres air fisik & proyeksi kekeringan CMIP6 2030/2050 pada level sub-DAS (*HydroBASINS*). | Tidak punya data akses air minum layak rumah tangga (BPS Susenas), tidak tahu beban *stunting* (SSGI), dan batas poligonnya DAS (bukan batas administratif 514 kab/kota tempat APBD/APBN dialokasikan). |
| **Statistik Air Minum BPS / SIPSPAM** | Memantau persentase akses air layak dan kinerja PDAM tingkat kab/kota. | Buta terhadap proyeksi defisit sumber air fisik 2030–2050; akibatnya investasi perpipaan (Cipta Karya) berisiko dibangun di wilayah yang air bakunya (SDA) sedang sekarat, dan sebaliknya. |

### 2. Konsep Solusi & Alur 4 Kata Kerja
- **1 Kalimat Pitch**: *"NusaAir memisahkan kabupaten yang kekurangan sumber air dari kabupaten yang kekurangan pipa hingga 2050, lalu menyinkronkan investasi Hulu (Ditjen SDA) dan Hilir (Ditjen Cipta Karya) secara adil berbasis IKK."*
- **Alur 4 Kata Kerja**: **`Classify`** (4 Rezim Krisis Air 514 Kab/Kota) → **`Project`** (Migrasi Risiko CMIP6 2030/2050) → **`Prescribe`** (Resep Hulu vs Hilir) → **`Allocate`** (Sinkronisasi Anggaran PU Berbobot IKK).

### 3. Spesifikasi Modul Prototipe Web App (Full-Digital)
| Modul UI | Fungsi & Interaksi Pengguna (Bappenas/Kemen PU/Bappeda) | Mesin Statistik/AI di Baliknya |
|---|---|---|
| **1. Peta *ATLAS* 4 Rezim Krisis Air + *CMIP6 Time Slider* (2025 → 2030 → 2050)** | Memetakan 514 kab/kota ke 4 rezim kontras: **(1) Krisis Ganda (*Dual Crisis*)**, **(2) *Physical Water Stress* (Jawa–Bali–NTT)**, **(3) *Economic/Access Scarcity* (Papua–Maluku–Kalimantan–Sumatra)**, dan **(4) Tangguh**. Pengguna dapat mengganti skenario **SSP1-2.6 / SSP3-7.0 / SSP5-8.5** dan menyaksikan secara animatif kabupaten mana yang jatuh ke zona krisis ganda pada 2030 dan 2050! | *Population-weighted Zonal Overlay* (**HydroBASINS WRI Aqueduct 4.0 × 514 Kab/Kota BIG**) + indeks kekeringan **SPEI (NASA POWER)** + **GMM 4-Regime Clustering**. |
| **2. Diagnostik Air–*Stunting*–Kemiskinan per Kabupaten** | Klik kab/kota → muncul skor stres fisik 2025/2030/2050, % akses air minum layak (Susenas), Indeks Kualitas Air (IKA), prevalensi *stunting* (SSGI), dan panel **SHAP** yang membedah seberapa kuat defisit air mendorong kerentanan gizi & kemiskinan di klaster wilayah tersebut. | **Spatial Error Model (SEM)** + **XGBoost + SHAP** lintas 514 kab/kota. |
| **3. Sinkronisator Anggaran Hulu (SDA) vs Hilir (Cipta Karya) Berbobot IKK** | Mengacu proporsi nyata **Kemen PU TA 2026 (SDA Rp34,73 T vs Cipta Karya Rp12,03 T)**, pengguna dapat menyimulasikan alokasi dana ketahanan air daerah dengan 2 keranjang tepat resep: *(a) Keranjang Hulu (Embung, Konservasi DAS, Pembatasan Air Tanah & Daur Ulang)* dikunci ke zona *Physical Stress* & *Dual Crisis*, dan *(b) Keranjang Hilir (SPAM/Perpipaan/Sambungan Rumah)* dikunci ke zona *Access Scarcity* & *Dual Crisis*—seluruh estimasi biaya konstruksi dinormalisasi memakai **IKK BPS** agar wilayah 3T/Papua tidak *under-budgeted*! | *Cost-effectiveness optimization* (jumlah rumah tangga & balita berisiko *stunting* yang tertolong per Rp 1 Miliar ternormalisasi IKK). |
| **4. Generator Artefak: "Profil Sinkronisasi Hulu–Hilir Air Kabupaten"** | 1 klik mencetak profil 1 halaman untuk Bappeda / Rakorbangwil Kemen PU: status rezim 2025–2050, rekomendasi pembagian porsi proyek SDA vs Cipta Karya, estimasi kebutuhan biaya riil berbasis IKK, dan proyeksi manfaat sosial. | *Template engine* deterministik berbasis JSON tervalidasi. |

### 4. Integrasi Infografis A3 & Momen Demo 5 Detik
- **Zona Bawah Infografis A3 (40%)**: Screenshot Peta 4 Rezim Krisis Air (kontras warna Jawa–Bali–NTT vs Luar Jawa sangat mencolok!) + Mini-panel perubahan 2025 → 2050 + Diagram Sinkronisasi Hulu (SDA) vs Hilir (Cipta Karya) + QR Code.
- **Momen Demo Final (90 detik)**: Geser *CMIP6 Time Slider* dari 2025 → 2050 (SSP3-7.0) untuk memperlihatkan lonjakan kabupaten di zona *Dual Crisis* → klik 1 kabupaten di Jawa (resep otomatis: Konservasi DAS & Air Baku) lalu klik 1 kabupaten di Papua/NTT (resep otomatis: SPAM/Embung dengan koreksi biaya IKK!) → jalankan simulator alokasi untuk melihat lonjakan jumlah penduduk tertolong dibanding alokasi seragam!

---

## 5. Matriks Perbandingan Teknis Build (< 7 Hari) & Stack Prototipe

Semua 5 prototipe menggunakan **satu *tech stack* ramping yang sama** (dibangun di Fase 2 selama 5–7 hari):
- **Offline Data & AI Engine**: `Python` (`pandas`, `geopandas`, `scipy`, `statsmodels`, `pysal/libpysal`, `scikit-learn`, `lightgbm/xgboost`, `shap`, `pulp`) → output **`data_master_514.json`** (~1–3 MB terkompresi) + **`topojson_514.json`** (*simplified* BIG <800 KB agar cepat di HP!).
- **Frontend Web App (Zero-Backend / Zero-Login)**: `Next.js` atau `Vite + React + TypeScript` + `Tailwind CSS` + `MapLibre GL / Leaflet` (peta 514 kab/kota) + `Recharts / ECharts` (grafik statistik & SHAP) + *client-side solver* ringan (JS/TS) → **Deploy gratis di Vercel** → pasang tautan pada **QR Code** di kanvas A3.

| Aspek Build & Risiko | #1 ***TEDUH-ID*** | #2 ***TPA-Optima*** | #3 ***RimbaFiskal*** | #4 ***ParaRisk-ID*** | #5 ***NusaAir*** |
|---|---|---|---|---|---|
| **Kecepatan Akuisisi Data (Fase 0–1)** | ⭐⭐⭐⭐⭐ Tercepat (NASA POWER API 1 skrip + BPS) | ⭐⭐⭐⭐ Cepat (SIPSN `.xlsx` + Climate TRACE `.csv` + DJPK) | ⭐⭐⭐⭐⭐ Sangat cepat (GFW `.csv` + DJPK + BPS + IDM) | ⭐⭐⭐⭐ Sedang (DIBI perlu pembersihan nama kab + DJPK BTT) | ⭐⭐⭐⭐ Sedang (butuh *spatial overlay* GeoPandas HydroBASINS × BIG) |
| **Kompleksitas *Client-Side Simulator*** | Rendah–Sedang (kurva WBGT + *backtest* 2024) | Sedang (*LP/Knapsack* alokasi DAK di browser) | Rendah–Sedang (formula bobot EFT + Gini/Theil *real-time*) | Sedang–Tinggi (*Trigger backtest* + *Abstain gate* + *co-financing*) | Sedang (*CMIP6 slider* + alokasi SDA vs Cipta Karya berbobot IKK) |
| **Daya "5-Detik" di Kanvas A3** | ⭐⭐⭐⭐⭐ Kontras $T_{\max}$ vs WBGT-Informal | ⭐⭐⭐⭐⭐ Peta TPA *Super-Emitter* + kurva biaya metana | ⭐⭐⭐⭐⭐ *Bivariate Map 3×3* Karbon × Kemiskinan | ⭐⭐⭐⭐ Kuadran Fiskal + Grafik *Backtest* Pencairan | ⭐⭐⭐⭐⭐ Peta 4 Rezim Air + Proyeksi 2025→2050 |
| **Kesiapan Bertahan di Q&A FMIPA UGM** | Sangat kuat (EVT, validasi BMKG, *spatial CV*, Permenaker) | Sangat kuat (IPCC FOD, *Isolation Forest*, GWR, MILP) | Sangat kuat (SLM/SEM, *temporal CV*, Theil/Gini) | **Terkuat secara Statistika/Aktuaria** (GPD–EVT, VaR, *Basis Risk* & *Abstain*) | Sangat kuat (Zonal GIS, SPEI, SEM, IKK cost-effectiveness) |

---

> **Rekomendasi Keputusan Cepat**:  
> Setiap blueprint di atas sudah punya **jangkar regulasi nyata, celah kompetitor yang jujur, 4 kata kerja yang tajam, *interactive simulator/backtest*, panel *"Buka Hitungannya"*, dan artefak PDF siap pakai**. Pilih **1 topik final** yang paling cocok dengan *skillset* tim (Data/Aktuaria/GIS/Kebijakan), lalu kita langsung eksekusi **Fase 0–1: skrip Python pengunduh data + uji empiris paradoks data + `CLAIMS_REGISTER.md`!**
