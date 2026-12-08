# 06 · Deep Research Top 5 Masalah & Topik Terbaik: Subtema *Social Inequality* (KIS ANAVA #21)

> **Konteks Kompetisi**: Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada (UGM)  
> **Tema Utama**: *Indonesia in Data: Towards Inclusive and Sustainable National Development*  
> **Tema Cabang**: *ATLAS — Art That Lets Analysis Speak*  
> **Subtema Terpilih**: ***Social Inequality***  
> **Landasan Knowledge Base**: Disusun dengan mengunci seluruh aturan, rubrik, strategi juara, zona terlarang, dan katalog data resmi dari:
> - [01_KNOWLEDGE_BASE_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/01_KNOWLEDGE_BASE_KIS_ANAVA_21.md) — Aturan teknis A3 Portrait 300 ppi, rubrik penilaian (Visual 25%, Kebermanfaatan 25%, Tema 15%, Analisis Data 15%, Orisinalitas 10%, Deskripsi 10%), & Q&A 15 menit FMIPA UGM.
> - [02_pelajaran_sharing_session.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md) — Prinsip *Problem > Solusi*, anti-ide pertama ChatGPT, target pengguna spesifik (*tidak terlalu luas, tidak terlalu niche*), 1 poin impactful, & validasi masalah bukan solusi.
> - [03_pola_juara_repo.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/03_pola_juara_repo.md) — Arsitektur deterministik, *"Buka Hitungannya"*, *Backtest / Policy Simulator*, label asal angka (`[DATA RESMI]` / `[HASIL MODEL]` / `[SIMULASI/ASUMSI]`), & *Quality Gate / Abstain Rule*.
> - [04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md) — Bedah Top 5 ANAVA #20, DNA wajib *ATLAS*, **Zona Terlarang**, Format 4 Kotak, & Matriks Filter Ide.
> - [05_KATALOG_DATASET_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/05_KATALOG_DATASET_KIS_ANAVA_21.md) — Pemetaan kode dataset resmi Indonesia (`U-1`–`U-16`, `S-1`–`S-15`, `D-1`, `C-6`, `C-14`, `F-12`) + verifikasi data dan kebijakan periode **2024–2026**.

---

## 1. Kerangka Seleksi & Audit Anti-Klise (*Guardrails* Khusus *Social Inequality*)

Subtema ***Social Inequality*** merupakan subtema dengan risiko klise tertinggi di lomba infografis mahasiswa: peserta yang bertanya ke AI cenderung langsung membuat "peta kemiskinan biasa", "infografis rasio Gini deskriptif", atau "aplikasi chatbot pengaduan bansos". Oleh karena itu, seluruh kandidat isu ketimpangan sosial Indonesia periode **2024–2026** disaring secara ketat melalui **6 gerbang kualitas** berbasis Knowledge Base:

1. **Lolos Uji Anti-Klise & Berangkat dari Paradoks Data Nyata (`02` I-1, I-4, I-9)**:
   - Wajib membongkar **kontradiksi terukur** di dalam data resmi Indonesia 2024–2026 (*"angka makro/administratif terlihat membaik, namun ketimpangan struktural di bawah permukaan justru melebar atau terbalik"*).
   - Menolak tegas fitur pasaran (*chatbot AI*, portal berita/edukasi warga, atau dashboard monitoring pasif tanpa kalkulasi keputusan).
2. **Mengunci 3 Pilar Tema Sekaligus — Bukan Hanya *Inclusive*! (`01` §2.1)**:
   - ***Indonesia in Data***: Berakar pada data publik resmi Indonesia hingga level **514 Kabupaten/Kota** ($n = 514$), **38 Provinsi + deret waktu**, atau **spasial titik/raster**.
   - ***Inclusive***: Membuka ketimpangan yang tersembunyi di balik rata-rata nasional (Jawa vs 3T/Timur, desa vs kota, kuintil miskin vs kaya, gender, pekerja informal, pemuda NEET).
   - ***Sustainable***: Di subtema *Social Inequality*, banyak tim lupa mengunci pilar *Sustainable*! Seluruh Top 5 di bawah **wajib** menautkan ketimpangan sosial ke **keberlanjutan jangka panjang**—baik efisiensi fiskal APBN/APBD/JKN, penyelamatan Bonus Demografi menuju 2045, pemutusan kemiskinan antargenerasi, maupun keberlanjutan air/sanitasi & permukiman (**SDGs 1, 3, 4, 5, 6, 8, 10, 11**).
3. **100% Solusi Prototipe *Full-Digital* (< 7 Hari Build, Zero Login & Zero API Key)**:
   - Dapat diselesaikan dengan **Web App / Interactive Policy Simulator / Allocation Optimizer** berbasis dataset asli yang sama persis dengan infografis A3, di-deploy statis gratis (Vercel/GitHub Pages), dan langsung bisa diuji juri lewat **QR Code "Live Prototype & Data Audit"** di kanvas A3.
   - Mematuhi prinsip **1 Hero, 1 Kalimat, Alur ≤ 4 Kata Kerja**, *human-in-the-loop* untuk target pengguna spesifik (Bappeda/Disdik, DJSN/Kemenkes, Disnaker/Kemnaker, KemenPKP/BP Tapera, Pokja PPAS/PUPR).
4. **Kesiapan Data Publik Terverifikasi (2024–2026)**:
   - Tidak ada satu pun topik yang bergantung pada mikrodata tertutup/privat (seperti data individu DTSEN/NIK atau rekam medis pasien); seluruh variabel model dapat diunduh legal dan terbuka dari BPS, Kemendikdasmen, DJPK Kemenkeu, DJSN, Kemenkes, WRI, & OSM/WorldPop.
5. **Tahan Bantai Q&A 15 Menit Dosen Statistika FMIPA UGM**:
   - Mampu menjalankan minimal **3 lapis metode Statistika, AI, Data Science, & Riset Operasi yang sahih** (*Spatial Econometrics / LISA / GWR*, *DEA / Stochastic Frontier*, *2SFCA + MCLP*, *Panel FE + GMM/BIC + ETS Backtest*, *Explainable ML + SHAP dengan Spatial/Temporal CV*, *Deterministic Policy Optimization*) serta jujur melaporkan *Confidence Interval (CI 95%)* dan keterbatasan model.
6. **Bebas 100% dari Zona Terlarang (`04` §2.2)**:
   - Nol irisan dengan arsip `ref-lomba` (*Deciqo, Nyambung, Neurogaze, PlantPulse/Sparekit, SINAPS, NSC, SPARC*) maupun Top 5 KIS ANAVA #20 (*SiRASA, LAHANTARA, ALGAERIUM, DSS Padi, STATANI*).

---

## 2. Matriks Perbandingan & Pemeringkatan Top 5 Masalah

Setiap kandidat dinilai pada skala **1–5** sesuai **Matriks Filter Ide (`04` §4.2)** yang diperluas dengan dimensi *Urgensi 2024–2026 & Kesesuaian Tema* (wajib seluruh kriteria **≥ 4,0**, total maksimal **30,0**):

| Peringkat | Topik & Paradoks Inti | Granularitas Data Utama | Urgensi & Kunci Tema (2024–2026) | Ketajaman Paradoks (*Non-Cliché*) | Ketersediaan Data & Granularitas | Kedalaman Statistik, AI & DS | Prototipe *Full-Digital* (<7 Hari) | Daya Visual *ATLAS* | **Total (/30)** | Posisi Strategis |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **#1** | **Paradoks 20% APBN/APBD Pendidikan (Rp758–769 T) vs *Learning Poverty* (<40% di 3T) & Inefisiensi Belanja Daerah** | **514 Kab/Kota** | **5,0** | **5,0** | **5,0** | **5,0** | **5,0** | **5,0** | **30,0** | **Best Overall · Paket Juara Paling Sempurna (`n=514` + Dataset Baru 2025)** |
| **#2** | **Paradoks UHC JKN >98% vs *"Subsidi Silang Terbalik"* (*Inverse Cross-Subsidy*) & *Healthcare Desert* 3T** | **38 Prov + Titik Faskes/WorldPop** | **5,0** | **5,0** | 4,6 | **5,0** | **5,0** | **5,0** | **29,6** | **Co-Champion · Efek Kejut & Resonansi Akademik UGM #1** |
| **#3** | **Bonus Demografi Terjebak: 8,6 Juta Pemuda NEET (19,44%), Dominasi Gender *Care-Trap*, & *SMK Mismatch* (TPT 8,63%)** | **38 Prov (2020–2025) + 514 Kab/Kota** | **5,0** | **4,9** | **5,0** | 4,8 | 4,7 | 4,6 | **29,0** | **Data 100% Excel BPS Paling Bersih & Isu Gen-Z/Gender Paling Kuat** |
| **#4** | **Paradoks Kemiskinan Turun (8,07%) tapi Gini Naik (0,368): *Missing Middle* (10 Jt Turun Kelas) & *Dual Housing Backlog* (27,3 Jt RT)** | **38 Prov (s.d. Mar 2026) + 514 Kab/Kota** | **5,0** | 4,7 | 4,7 | 4,6 | **5,0** | 4,6 | **28,6** | **Data Paling Aktual (Maret 2026) & Relevansi DIY (Gini #3 RI: 0,411!)** |
| **#5** | **Paradoks "Layak 94% tapi Aman 10,3%": *WASH Poverty Penalty* & Ketimpangan Stunting 2,5× (SSGI 2024)** | **514 Kab/Kota** | 4,8 | 4,5 | **4,9** | **5,0** | 4,7 | **4,9** | **28,8** *(28,3 net risiko klise)* | **Terkuat di GWR Spasial `n=514` & Jembatan Sosial–Lingkungan (SDG 6)** |

*(Catatan: Topik #5 secara teknis sangat kuat di 514 kab/kota dan GWR, namun ditempatkan di peringkat #5 karena tema stunting secara umum banyak diminati peserta lain—sehingga menuntut disiplin penuh mempertahankan framing "Ilusi Layak 94% vs Realitas Aman 10,3% + Aqueduct Water Stress").*

---

## 3. Bedah Mendalam Top 5 Masalah & Topik Terbaik

---

### PERINGKAT #1 (Skor 30,0/30) · *BEST OVERALL & PAKET STATISTIKA `n = 514` TERKUAT*
## Paradoks 20% Anggaran Pendidikan (Rp758–769 T) vs *Learning Poverty* & Inefisiensi Belanja Pendidikan di 514 Kabupaten/Kota

#### A. Urgensi Nyata & Jangkar Kebijakan Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Mandat Fiskal Raksasa**: Mematuhi UUD 1945 Pasal 31 ayat (4) (minimal 20% belanja negara), alokasi APBN Pendidikan meningkat dari **Rp690–724,2 triliun (2025)** menjadi sekitar **Rp757,8–769,1 triliun (2026)**—terdiri dari Belanja Pusat (~Rp470,46 T termasuk dukungan program prioritas BGN/MBG), **Transfer ke Daerah / TKD (~Rp264,62 T** mencakup BOSP/BOS, TPG, dan DAK Fisik Pendidikan), serta Pembiayaan (~Rp34 T).
- **Krisis Infrastruktur Kelas yang Tersembunyi**: Data BPS dan Dapodik Kemendikdasmen tahun ajaran **2024/2025** membongkar bahwa secara nasional hanya **39,68%–39,7% ruang kelas SD yang berada dalam kondisi baik**, sementara **10,81% (1 dari 10 ruang kelas SD!) berada dalam kategori rusak berat**—bahkan menembus **21,35% di Sulawesi Barat**, dengan sekitar 20 provinsi di atas rata-rata nasional.
- **Ketimpangan Tajam Mutu Belajar (*Rapor Pendidikan* 2024–2025)**: Di permukaan, proporsi nasional murid mencapai kompetensi minimum literasi berada di kisaran **68%–70%** dan numerasi mendekati **68%**. Namun angka rata-rata ini menutupi jurang geografis dan sosial-ekonomi yang ekstrem: daerah perkotaan/Jawa-Bali (DIY, DKI, kota-kota Jawa) banyak menembus **>70%**, sementara puluhan kabupaten/kota 3T (terutama di **Papua, Maluku, dan NTT**) masih terperangkap **di bawah 40% (zona merah)**!
- **Jangkar Regulasi Nyata**: **UUD 1945 Pasal 31(4)**, **UU No. 1 Tahun 2022 (HKPD)**, kebijakan **Perencanaan Berbasis Data (PBD) & Rapor Pendidikan Publik (Kemendikdasmen)**, serta mekanisme alokasi **BOSP Afirmasi/Kinerja & DAK Fisik Pendidikan (DJPK/KRISNA)**.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Bappeda & Dinas Pendidikan 514 Kabupaten/Kota** (penyusun RKAS & Perencanaan Berbasis Data), **Kemendikdasmen** (perancang BOSP Afirmasi/Kinerja), serta **DJPK Kemenkeu** (perancang formula DAK Pendidikan).
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Lebih dari Rp750 triliun anggaran pendidikan mengalir setiap tahun, tetapi mengapa di satu sisi Jawa >70% siswa mencapai kompetensi minimum, sementara di 3T masih <40% dan 1 dari 10 ruang kelas SD rusak berat?"*
   - `[HIPOTESIS UJI DATA]`: Ada **dua distorsi struktural** yang tidak pernah terlihat jika hanya membaca tabel anggaran nominal atau Rapor Pendidikan secara terpisah:
     1. **Ilusi Belanja Nominal vs Kemahalan Konstruksi (IKK)**: Rp1 miliar anggaran pendidikan di Papua Pegunungan/3T memiliki daya beli pembangunan riil 2–4× lebih kecil dibanding Rp1 miliar di Surabaya/Jawa. Setelah dideflasi dengan **IKK BPS 2025**, daerah 3T yang tampak "belanja per siswanya tinggi" ternyata mengalami **defisit fiskal riil**!
     2. **Inefisiensi Alokasi & Resep Seragam**: Di kelompok kabupaten lain (terutama non-3T), belanja pendidikan tinggi gagal berkonversi ke skor literasi/numerasi karena terserap di belanja rutin pegawai ketimbang perbaikan pedagogi dan rehabilitasi kelas—sehingga kebijakan dana transfer yang seragam (*one-size-fits-all*) memperlebar ketimpangan *learning outcome* antargenerasi!
3. **Metode Statistik, AI & Data Science Pengungkap Akar Masalah (4 Lapis)**:
   - **Lapis 1 — *Spatial Autocorrelation (Moran's I & LISA)* + *Theil Inequality Decomposition***: Membuktikan secara inferensial keberadaan klaster *Cold-Spot* (*Low-Low* literasi/numerasi) pada peta **514 kabupaten/kota** serta memecah total ketimpangan belajar menjadi ketimpangan *antarpulau* vs *dalam pulau*.
   - **Lapis 2 — *Fiscal Efficiency Frontier (DEA — Output-Oriented VRS / Stochastic Frontier Analysis)* Terkoreksi IKK**: Mengukur skor efisiensi teknis (0–100%) tiap kabupaten/kota dengan input *(Belanja Pendidikan per Siswa terkoreksi IKK, Rasio Guru–Murid, % Ruang Kelas Baik)* terhadap output *(Skor Literasi & Numerasi Rapor Pendidikan)* → memetakan 514 kab/kota ke **4 Kuadran Aksi**: *(1) Efisien, (2) Inefisien / Bocor Rutin, (3) Defisit Fiskal Riil / Prioritas Afirmasi Asimetris, dan (4) Positive Deviant (Benchmark Lokal)*.
   - **Lapis 3 — *Explainable ML (LightGBM/XGBoost + SHAP)* dengan *5-Fold Spatial Block CV***: Mengurai kontribusi lokal tiap faktor (*ruang kelas rusak berat, rasio guru, kemiskinan $P_1$, belanja riil, dan kesiapan digital IMDI*) per kabupaten tanpa *spatial data leakage*!
   - **Lapis 4 — *Asymmetric Budget Allocation Optimizer (Linear / Convex Programming via SciPy/PuLP)***: Menghitung alokasi optimal tambahan dana afirmasi/DAK asimetris terkoreksi IKK untuk memaksimalkan reduksi ketimpangan (Gini Skor Literasi) dan mengeluarkan sebanyak mungkin kabupaten dari zona merah (<40%).
4. **Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***ASIMETRI*** (*Asymmetric Education Equity & Budget Simulator*) — *"Mengaudit efisiensi belanja pendidikan 514 kabupaten/kota terkoreksi kemahalan konstruksi, membongkar akar masalah literasi-numerasi lokal, dan menyimulasikan alokasi anggaran asimetris — lengkap dengan rumusnya."*
   - **Alur 4 Kata Kerja**: **`Diagnose`** (Peta LISA & 4-Kuadran Efisiensi + Toggle Nominal vs IKK) → **`Decompose`** (SHAP Lokal + *Positive Deviant Peer* + *"Buka Hitungannya"*) → **`Simulate`** (Optimizer Dana Afirmasi Asimetris vs Seragam) → **`Audit`** (Ekspor Nota PBD/DAK & Model Card).
   - **Tech Stack**: Python offline pipeline (`libpysal`, `esda`, `scipy`/`pulp`, `lightgbm`, `shap`) → `asimetri_514.json` + TopoJSON 514 kab/kota → Next.js/Vite React + MapLibre + ECharts (100% statis gratis di Vercel, 0 login, 0 API key).

#### C. Peta Dataset Resmi (Merujuk Katalog `05`)
| Kode Katalog | Dataset & Instansi | Granularitas & Tahun | Tier · Format & Akses | Peran dalam Analisis |
|---|---|---|---|---|
| `S-6` | **Rapor Pendidikan Publik (ANBK Literasi, Numerasi, Karakter, Iklim Keamanan)** — Kemendikdasmen | **514 Kab/Kota** (2024–2025) | `🟢` `.xlsx` di Portal Data Kemendikdasmen *(terbuka publik!)* | Variabel *outcome* mutu belajar (bukan sekadar lama sekolah). |
| `U-7` | **Realisasi Belanja APBD Fungsi Pendidikan & TKD/DAK** — DJPK Kemenkeu (SIKD) | **514 Kab/Kota** (2024–2025) | `🟢` `.xlsx`/`.csv` di `portaldata.djpk.kemenkeu.go.id` | Variabel *input* fiskal per siswa / penduduk usia sekolah. |
| `U-8` | **Indeks Kemahalan Konstruksi (IKK) 2025** *(acuan Surabaya = 100)* — BPS | **514 Kab/Kota** (2025) | `🟢/🟡` Tabel BPS & Katalog `7102025` | **Senjata rahasia** deflasi biaya riil antarwilayah Jawa vs 3T/Papua! |
| `S-7` | **Neraca Pendidikan Daerah (NPD) & Statistik Pendidikan Dapodik/BPS** | **514 Kab/Kota** (2024/2025) | `🟡` `npd.kemendikdasmen.go.id` & `bps.go.id` | % ruang kelas rusak berat, rasio guru–murid, dana BOSP, APK/APM. |
| `U-1, U-4, U-5, D-1` | **GeoJSON 514 Kab/Kota, Penduduk Usia Sekolah, Kemiskinan ($P_0, P_1, P_2$), & IMDI** | **514 Kab/Kota** (2024–2025) | `🟢` `.geojson`, `.xlsx`, API | Peta *ATLAS*, variabel kontrol sosial-ekonomi & literasi digital. |

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (`n = 514` lintas 4 kementerian/lembaga!) · *Inclusive* (membuka ketimpangan mutu belajar daerah 3T & status sosial ekonomi bawah) · *Sustainable* (memutus kemiskinan antargenerasi & efisiensi fiskal 20% APBN/APBD) · **SDG 4 & SDG 10**.
- **Visual Utama A3**: Peta *ATLAS* 514 Kab/Kota **Klaster Efisiensi & Zona Merah Literasi** + *Scatter 4-Kuadran* (Nominal vs Terkoreksi IKK) + *SHAP Beeswarm* + Screenshot **ASIMETRI** (*Toggle IKK + Simulator Asimetris*) + QR Code.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Sensitivitas DEA terhadap outlier & data pemekaran Papua* → Lakukan **Bootstrap DEA (Simar-Wilson)** atau validasi silang dengan **Stochastic Frontier Analysis (SFA)** agar tahan terhadap *measurement noise*, dan tandai kabupaten pemekaran dengan *Quality Gate* khusus! *(2) Korelasi vs Kausalitas pada SHAP & Simulator* → Nyatakan tegas bahwa elastisitas di simulator bersifat asosiatif-counterfactual (`[SIMULASI/ASUMSI, CI 95%]`), bukan klaim eksperimen acak (RCT).

---

### PERINGKAT #2 (Skor 29,6/30) · *CO-CHAMPION · EFEK KEJUT & RESONANSI AKADEMIK UGM #1*
## Paradoks UHC JKN >98% vs *"Subsidi Silang Terbalik"* (*Inverse Cross-Subsidy*) & *Healthcare Desert* di Wilayah 3T

#### A. Urgensi Nyata & Jangkar Kebijakan Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **UHC Administratif vs Ancaman Keberlanjutan Fiskal JKN**: Cakupan kepesertaan JKN telah mendekati universal (**~97%–98% penduduk**), di mana negara menanggung kuota konsisten **96,8 juta jiwa PBI APBN** senilai **Rp48–49 triliun/tahun** (>Rp4 T/bulan) ditambah puluhan juta PBI APBD. Namun laporan **Sismonev DJSN 2024–2025** mencatat **rasio klaim JKN secara konsisten menembus >100% (106%–110%+)** sehingga menggerus aset neto Dana Jaminan Sosial (DJS) Kesehatan—didorong lonjakan biaya **penyakit katastropik** (jantung, gagal ginjal, kanker, stroke, dll.) dari **~Rp37 triliun (2024)** melampaui **Rp50 triliun (2025)**!
- **Krisis Fisik & Maldistribusi Tenaga Medis**: Data **Profil Kesehatan & SISDMK Kemenkes** menunjukkan masih ada **~350–400+ Puskesmas (~3,5%–4,6%) tanpa dokter umum**, sebagian besar Puskesmas belum memenuhi standar 9 jenis nakes lengkap, dan **>59% dokter spesialis menumpuk di Pulau Jawa & kota besar** sehingga banyak RSUD DTPK belum memiliki 7 dokter spesialis dasar.
- **Fenomena *"Subsidi Silang Terbalik"* (*Inverse Cross-Subsidy*)**: Kajian kebijakan kesehatan (termasuk catatan DJSN & **PKMK FK-KMK UGM**) mengonfirmasi bahwa layanan rujukan & katastropik bernilai tinggi jauh lebih banyak dinikmati peserta non-PBI/mampu di perkotaan yang dikelilingi RS lengkap, sedangkan iuran PBI APBN bagi warga miskin di wilayah 3T tidak terserap optimal karena ketiadaan faskes dan ongkos transportasi rujukan yang tidak ditanggung BPJS!
- **Jangkar Regulasi Nyata**: **Perpres No. 81 Tahun 2025** (ditandatangani Juli 2025: tunjangan khusus dokter spesialis/subspesialis di DTPK/3T **~Rp30 juta/bulan**!), **UU No. 17 Tahun 2023 tentang Kesehatan** (PPDS Berbasis RS / *Hospital-Based*), serta transisi **KRIS & i-DRG** oleh DJSN–BPJS Kesehatan.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Dewan Jaminan Sosial Nasional (DJSN)**, **BPJS Kesehatan**, **Kementerian Kesehatan (Ditjen Nakes & Transformasi Layanan Rujukan)**, serta **Dinas Kesehatan Provinsi/Kab-Kota DTPK**.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"98% warga punya kartu JKN dan APBN membayar Rp48–49 triliun untuk 96,8 juta warga miskin (PBI), tapi mengapa iuran dari daerah 3T justru secara de facto mensubsidi klaim penyakit katastropik Rp50 triliun di kota besar?"*
   - `[HIPOTESIS UJI DATA]`: Kesenjangan JKN Indonesia bukan lagi masalah *kepemilikan kartu (demand-side)*, melainkan **ketimpangan ekstrem *supply-side* (dokter spesialis, Puskesmas tanpa dokter, dan jarak fisik ke FKRTL)**. Tanpa pemetaan spasial *Healthcare Desert* dan optimasi penempatan insentif dokter spesialis Perpres 81/2025, subsidi PBI APBN akan terus mengalami kebocoran keadilan (*inverse cross-subsidy*) sementara defisit rasio klaim >107% mengancam keberlanjutan dana JKN.
3. **Metode Statistik, AI & Data Science Pengungkap Akar Masalah (4 Lapis)**:
   - **Lapis 1 — *Spatial Accessibility Modeling (2SFCA — Two-Step Floating Catchment Area)* + *Concentration Curve/Index***: Menggabungkan koordinat faskes (**OSM/HDX**) dan populasi grid **WorldPop 1km** untuk menghitung skor aksesibilitas riil layanan kesehatan di seluruh kabupaten/kota (**Peta *Healthcare Desert***), serta menghitung **Indeks Konsentrasi ($C$)** ketimpangan distribusi dokter spesialis & utilisasi rujukan terhadap porsi peserta PBI lintas 38 provinsi.
   - **Lapis 2 — *Spatial Regression & Structural Bottleneck Modeling***: Menguji secara statistik hubungan antara rasio utilisasi/klaim wilayah dengan porsi PBI, rasio 7 dokter spesialis dasar, jumlah Puskesmas tanpa dokter, dan rasio tempat tidur RS—mengkuantifikasi seberapa besar *supply deficit* menjelaskan ketimpangan penyerapan JKN.
   - **Lapis 3 — *Typology Clustering (GMM / HDBSCAN)***: Mengelompokkan provinsi/kab-kota ke 4 profil keadilan JKN (*Surplus Layanan–Klaim Tinggi*, *Seimbang*, *Rujukan Terbebani*, dan *Zona Healthcare Desert PBI*).
   - **Lapis 4 — *Location-Allocation Optimization (Maximal Covering Location Problem — MCLP via PuLP)***: Menentukan titik/kabupaten paling optimal untuk alokasi paket dokter spesialis **Perpres 81/2025 (Rp30 jt/bln)**, dokter umum untuk 350–400+ Puskesmas kosong, dan *hub* rujukan kepulauan guna **memaksimalkan jumlah peserta PBI 3T yang terbebas dari *Healthcare Desert*** di bawah batas anggaran tertentu!
4. **Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***KARTU-ADIL*** (*JKN Equity & Healthcare Desert Allocation Simulator*) — *"Punya kartu JKN tidak otomatis punya dokter. KARTU-ADIL memetakan Healthcare Desert, membuktikan subsidi silang terbalik, dan mengoptimalkan penempatan nakes Perpres 81/2025 agar jumlah warga PBI 3T terlayani maksimal."*
   - **Alur 4 Kata Kerja**: **`Map`** (Peta Tirai *98% Kartu JKN* vs *Gurun Dokter 2SFCA*) → **`Reveal`** (Kurva Konsentrasi & Audit *Inverse Cross-Subsidy*) → **`Optimize`** (Simulator MCLP Penempatan Paket Spesialis & Dokter Puskesmas) → **`Audit`** (*Buka Hitungannya* & Ekspor Nota Prioritas DTPK).
   - **Tech Stack**: Python offline (`geopandas`, `rasterstats`, `scipy`, `pulp`) → `kartu_adil.json` + TopoJSON → Next.js/Vite React + MapLibre GL (*Split-Curtain Map*) + ECharts (100% statis gratis di Vercel).

#### C. Peta Dataset Resmi (Merujuk Katalog `05`)
| Kode Katalog | Dataset & Instansi | Granularitas & Tahun | Tier · Format & Akses | Peran dalam Analisis |
|---|---|---|---|---|
| `S-10` | **Sismonev DJSN** *(Kepesertaan PBI APBN/APBD, PPU, PBPU, Keaktifan, Faskes FKTP/FKRTL, Rasio Klaim)* | **38 Prov & Kab/Kota** (s.d. 2025) | `🟢/🟡` `.xlsx`/`.csv` di `sismonev.djsn.go.id` | Bukti ketimpangan segmen PBI vs Non-PBI & tekanan rasio klaim >107%. |
| `S-9` | **Profil Kesehatan Indonesia 2024–2025 & SISDMK** — Kementerian Kesehatan | **38 Prov** (+ rekap RS/Puskesmas/nakes) | `🟡` PDF & Lampiran Tabel (`kemkes.go.id`) | Rasio dokter spesialis (>59% di Jawa), 350–400+ Puskesmas tanpa dokter, TT RS, AKI/AKB. |
| `U-14, U-15, U-13` | **WorldPop Indonesia (1km) + OpenStreetMap / HDX Health Facilities** | **Titik faskes & raster populasi** | `🟢` GeoTIFF / `.geojson` / `.shp` | Menghitung jarak/radius tangkapan **2SFCA** dan populasi PBI di zona *Healthcare Desert*. |
| `U-5, U-7, U-8` | **Kemiskinan BPS, APBD Fungsi Kesehatan DJPK, & IKK BPS 2025** | **514 Kab/Kota** | `🟢` `.xlsx` / `.csv` | Estimasi populasi rentan dan normalisasi biaya pengadaan faskes/insentif DTPK. |

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **Pagar Pembeda dari Subtema *Digital Transformation* (`06` Topik #3 *SEHAT-SINYAL*)**: Jika *Digital Transformation* fokus pada **kecepatan internet Ookla & bandwidth SATUSEHAT**, maka **KARTU-ADIL** fokus 100% murni pada **ketimpangan hak kesehatan, keadilan finansial JKN (*Inverse Cross-Subsidy* PBI vs Non-PBI), dan optimasi penempatan tenaga medis fisik (Perpres 81/2025)**!
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (DJSN × Kemenkes × OSM/WorldPop) · *Inclusive* (hak sehat 96,8 juta peserta PBI & warga 3T) · *Sustainable* (menjaga kesehatan finansial DJS Kesehatan & mencegah eskalasi beban katastropik Rp50 T lewat penguatan layanan primer) · **SDG 3 & SDG 10**.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Apakah kalian memakai klaim individu BPJS?* → Jawab tegas & jujur: **tidak**—kita memakai data agregat publik resmi Sismonev DJSN & Kemenkes (*bukan data privat pasien*), serta melabeli analisis subsidi silang sebagai *analisis struktural tingkat wilayah (`[DATA RESMI DJSN + HASIL MODEL]`)*! *(2) Asumsi jarak Euclidean pada 2SFCA di negara kepulauan* → Akui secara proaktif! Gunakan **penalti jarak perairan/kepulauan** (*island impedance factor*) atau validasi dengan indeks geografis/IKK, dan sediakan *Quality Gate* khusus wilayah kepulauan!

---

### PERINGKAT #3 (Skor 29,0/30) · *DATA BPS TERBERSIH & ISU GEN-Z + GENDER TERKUAT*
## Bonus Demografi yang Terjebak: Krisis 8,6 Juta Pemuda NEET (19,44%), Dominasi Gender *Care-Trap*, & *SMK Mismatch* (TPT 8,63%)

#### A. Urgensi Nyata & Jangkar Kebijakan Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Bom Waktu di Puncak Bonus Demografi**: Meskipun persentase pemuda **NEET (*Not in Education, Employment, or Training*, usia 15–24)** perlahan turun dari **24,28% (2020)** → **23,22% (2022)** → **20,31% (Agu 2024, ~9 juta jiwa)** → **19,44% (2025)**, secara absolut masih ada sekitar **8,6 juta anak muda Indonesia (~1 dari 5 pemuda)** yang sama sekali tidak bersekolah, tidak bekerja, dan tidak mengikuti pelatihan!
- **Ketimpangan Spasial >24 Poin Persentase (BPS Sakernas 2025)**: Kesenjangan ekstrem terjadi antarprovinsi—tertinggi di **Sulawesi Utara (~29,52%)**, **Maluku (~28,49%)**, dan **Papua (~26,34%)** (dengan Aceh & Jawa Barat juga tinggi >23%–24%), kontras tajam terhadap **Bali (~5,33%)** dan **DI Yogyakarta (~11,25%)**.
- **Beban Ganda Gender & *Vocation Mismatch***:
  1. **Jebakan Vokasi (TPT SMK Tertinggi Nasional)**: Data Sakernas BPS konsisten mencatat **tamatan SMK memiliki Tingkat Pengangguran Terbuka (TPT) tertinggi di angka ~8,63%** (disusul SMA)—membuktikan friksi parah (*skill mismatch*) antara kurikulum vokasi dan pasar kerja lokal (DUDIKA).
  2. **Jebakan Gender (*Care Economy & Glass Ceiling*)**: Komposisi pemuda NEET secara konsisten **didominasi perempuan muda** (>60% di berbagai wilayah—terjebak *inactive NEET* karena beban domestik tanpa upah dan sisa kantong **perkawinan anak**, yang secara nasional sudah turun dari **5,90% ke 4,56%** namun masih tinggi di daerah perdesaan). Dampaknya berlanjut sepanjang siklus hidup: **TPAK perempuan tertahan di ~56% vs laki-laki 84%**, dan rata-rata upah buruh perempuan (**Rp2,8–2,9 jt**) tetap tertinggal dari laki-laki (**Rp3,6+ jt**) meski pendidikan perempuan kini menyamai/melampaui laki-laki!
- **Jangkar Regulasi Nyata**: **Perpres No. 68 Tahun 2022** (*Revitalisasi Pendidikan Vokasi dan Pelatihan Vokasi* — Tim Koordinasi Nasional Vokasi), **RPJMN 2025–2029 (Perpres 12/2025)**, Strategi Nasional Pencegahan Perkawinan Anak, & target **SDGs 5.3.1 dan 8.6.1**.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Kementerian Ketenagakerjaan (Pengelola BLK & Pasar Kerja Daerah)**, **Tim Koordinasi Nasional Vokasi (Perpres 68/2022)**, **Disnaker 38 Provinsi**, **Bappenas**, serta **KemenPPPA**.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Di puncak Bonus Demografi, 1 dari 5 pemuda Indonesia (8,6 juta jiwa) menghilang dari sekolah dan kerja—dan provinsi dengan NEET tertinggi justru bukan semata provinsi termiskin!"*
   - `[HIPOTESIS UJI DATA]`: Pemuda NEET di Indonesia **bukan satu kelompok homogen**. Menyamaratakan mereka dengan program pelatihan vokasi/BLK generik gagal menyelesaikan masalah karena tiap wilayah didominasi akar berbeda: di satu wilayah dipicu **perempuan muda keluar dari pasar kerja akibat beban pengasuhan & pernikahan dini (*Care-Trap*)**, di wilayah urban/industri dipicu **lulusan SMK tidak terserap (*Skill-Mismatch*)**, dan di wilayah 3T dipicu **putus sekolah & nihilnya lapangan kerja formal (*Access-Deficit*)**.
3. **Metode Statistik, AI & Data Science Pengungkap Akar Masalah (4 Lapis)**:
   - **Lapis 1 — *Panel Data Regression (Fixed/Random Effects + Uji Hausman)* & *$\beta/\sigma$-Convergence Analysis* (2020–2025)**: Menguji pada data panel 38 provinsi × 6 tahun apakah ketimpangan NEET mengecil atau melebar, serta mengestimasi elastisitas NEET terhadap perkawinan anak, IKG, TPT SMK, struktur 17 sektor PDRB, dan skor keterampilan digital (IMDI).
   - **Lapis 2 — *Archetype Clustering (Gaussian Mixture Model / K-Medoids + Silhouette & BIC Validation)***: Memetakan 38 provinsi (diperdalam TPT 514 kab/kota) ke **4 Arketipe Kebijakan**: *(1) Care-Economy & Early-Marriage Trap*, *(2) Vocation/SMK Skill-Mismatch*, *(3) Structural Access-Deficit 3T*, dan *(4) High-Absorption Benchmark (Bali/DIY)*.
   - **Lapis 3 — *Time-Series Forecasting (ETS / SARIMA dengan CI 95% & Holdout Backtest 2024–2025)***: Memproyeksikan lintasan NEET menuju **2030** pada tiap arketipe.
   - **Lapis 4 — *Demographic Dividend Opportunity-Cost Simulator***: Menghitung estimasi konservatif potensi output upah yang hilang (atau terselamatkan bila arketipe tertinggal menyusul median nasional) menggunakan median upah pekerja muda Sakernas (berlabel tegas `[SIMULASI/ASUMSI]`).
4. **Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***NEET-ATLAS*** (*Youth NEET Archetype & Targeted Intervention Planner*) — *"8,6 juta pemuda NEET tidak punya satu wajah. NEET-ATLAS memetakan 4 arketipe akar masalah wilayah, menghitung risiko hilangnya bonus demografi 2030, dan mencocokkan resep intervensi yang tepat untuk setiap provinsi."*
   - **Alur 4 Kata Kerja**: **`Classify`** (Peta 4 Arketipe NEET + Time-Lapse 2020–2025) → **`Deconstruct`** (Anatomi Gender vs SMK Mismatch + Radar Faktor) → **`Simulate`** (Proyeksi 2030 CI 95% & Valuasi Bonus Demografi) → **`Match`** (Matriks Resep Kebijakan BLK/Care-Economy + Ekspor Rencana Aksi).

#### C. Peta Dataset Resmi (Merujuk Katalog `05` — Hampir 100% `🟢 Tier 1`!)
| Kode Katalog | Dataset & Instansi | Granularitas & Tahun | Tier · Format & Akses | Peran dalam Analisis |
|---|---|---|---|---|
| `S-8` | **Pemuda NEET (15–24 Th) menurut Provinsi, Gender, & Desa/Kota** — BPS (*Statistik Pemuda Indonesia* / Sakernas) | **38 Provinsi** (2020–2025) | `🟢` `.xlsx`, API (`bps.go.id`) | Variabel target utama deret waktu & disparitas spasial-gender. |
| `U-6` | **TPT per Kab/Kota, TPT menurut Pendidikan (SMK 8,63%), TPAK Gender, Formal/Informal** — BPS (Sakernas) | **514 Kab/Kota** & **38 Prov** (2020–2025) | `🟢` `.xlsx`, API (`bps.go.id`) | Mengukur *SMK mismatch*, *gender labor gap*, & kedalaman pengangguran kab/kota. |
| `S-4, S-5` | **IKG (0,402), IPG, IDG & Prevalensi Perkawinan Anak (<18 Th)** — BPS | **38 Prov** & **514 Kab/Kota** (IPG/IDG) | `🟢` `.xlsx`, API (`bps.go.id`) | Variabel determinan struktural beban gender & *care-trap*. |
| `U-3, S-12, D-1` | **PDRB 17 Sektor, Rata-rata Upah/UMP per Gender, & IMDI (Keterampilan/Pekerjaan)** | **514 Kab/Kota** & **38 Prov** | `🟢` `.xlsx` (`bps.go.id`, `imdi.sdmdigital.id`) | Penyelarasan jurusan BLK ke sektor lokal + dasar valuasi *opportunity cost*. |

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (panel 38 prov 2020–2025 + 514 kab/kota TPT) · *Inclusive* (pemuda terpinggirkan & perempuan muda *care-economy*) · *Sustainable* (menyelamatkan Bonus Demografi sebelum Indonesia menua) · **SDG 5, SDG 8, SDG 10**.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Harmonisasi pemekaran 34 → 38 provinsi Papua pada data panel 2020–2025* → Jelaskan eksplisit aturan harmonisasi (agregasi balik 4 provinsi DOB Papua ke Papua induk khusus untuk regresi panel 2020–2025, sementara pemetaan *cross-section* 2024–2025 penuh 38 provinsi — sangat jujur & metodologis!). *(2) Perbedaan NEET vs TPT* → Tunjukkan formula konseptual tegas bahwa NEET mencakup *Unemployed + Economically Inactive* non-sekolah agar tidak rancu dengan TPT.

---

### PERINGKAT #4 (Skor 28,6/30) · *DATA PALING AKTUAL (MARET 2026) & RESONANSI KUAT DI DIY (UGM!)*
## Paradoks "Kemiskinan Turun (8,07%), Tapi Gini Naik (0,368)": Kerentanan *Missing Middle* (10 Juta Turun Kelas) & *Dual Housing Backlog* (27,3 Juta RT) Pekerja Informal

#### A. Urgensi Nyata & Jangkar Kebijakan Indonesia (2025–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Paradoks Makro Rilis BPS Maret 2026**: Di satu sisi, tingkat kemiskinan nasional berhasil turun ke **8,07% (~22,93 juta jiwa)** (membaik dari 8,47% Maret 2025) dan kemiskinan ekstrem berada di bawah 1%. **Namun di sisi lain, Rasio Gini Maret 2026 berbalik naik ke 0,368** (dari 0,363 pada September 2025), didorong tajam oleh ketimpangan perkotaan (**Gini Perkotaan 0,387 vs Perdesaan 0,296**)! Provinsi dengan ketimpangan tertinggi adalah **DKI Jakarta (0,435)**, **Jawa Barat (0,413)**, dan **DI Yogyakarta (0,411 — #3 tertinggi nasional, lokasi kampus UGM!)**, jauh di atas Kepulauan Bangka Belitung (0,214) dan Kalimantan Utara (0,253).
- **Erosi 10 Juta Kelas Menengah & *Missing Middle***: Populasi kelas menengah menyusut drastis dari **~57 juta (2019)** menjadi **~46–47 juta (2024–2025)**, bergeser menjadi *aspiring middle class* / kelompok rentan yang mayoritas bekerja di **sektor informal (~58%–59%)**—terlalu "kaya" untuk mendapat bansos desil 1–4, namun terlalu rapuh menghadapi PHK, inflasi pangan, dan harga hunian perkotaan.
- **Paradoks *Dual Housing Backlog* BPS 2026 (27,3 Juta RT!)**: BPS memisahkan *backlog* menjadi dua wajah yang sangat kontras:
  - **Backlog 1 (Kepemilikan Rumah)**: **12,39% (~9,29 juta RT)** pada 2026 (turun dari 13,00% / 9,64 juta di 2025).
  - **Backlog 2 (Kelayakan Huni — Punya Rumah Tapi Tak Layak)**: **24,03% (~18,01 juta RT)** pada 2026 (turun dari 25,33% / 18,77 juta di 2025) — **hampir 2× lipat Backlog 1!** Akses rumah layak huni nasional baru **70,30%**, dengan komponen terlemah pada sanitasi layak (86,73%) dan ketahanan bangunan/atap non-asbes (87,52%).
- **Jangkar Regulasi Nyata**: **Program Prioritas 3 Juta Rumah KemenPKP (PHTC 2025–2026)**, ekspansi kuota **KPR FLPP bunga tetap 5% (target 350.000–500.000 unit)** yang mulai didorong membuka akses bagi **pekerja informal tanpa slip gaji**, serta program **BSPS (Bedah Rumah RTLH)**.

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Kementerian Perumahan dan Kawasan Permukiman (KemenPKP)**, **BP Tapera & Bank Penyalur FLPP**, **Bappenas**, serta **Dinas Perumahan & Kawasan Permukiman Provinsi/Kota**.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"Kemiskinan turun ke 8,07%, tapi Gini perkotaan naik ke 0,387 (DIY 0,411!), 10 juta kelas menengah turun kelas, dan 18 juta keluarga yang 'sudah punya rumah' ternyata tinggal di hunian tidak layak—sementara pekerja informal terkunci dari KPR subsidi!"*
   - `[HIPOTESIS UJI DATA]`: Kebijakan perumahan yang terlalu terfokus pada pembangunan unit baru berbasis KPR slip gaji formal meleset dari dua realitas utama data 2026: (1) **beban terbesar adalah Backlog 2 (18,01 juta RT tidak layak huni)** yang jauh lebih efisien diselesaikan lewat BSPS per komponen fisik, dan (2) **pekerja informal di kota dengan Gini tinggi & biaya konstruksi mahal** mengalami *affordability wall* ganda saat inflasi pangan menggerus daya cicil mereka.
3. **Metode Statistik, AI & Data Science Pengungkap Akar Masalah (3 Lapis)**:
   - **Lapis 1 — *Composite Index (Entropy-Weighted / PCA)*: Indeks Tekanan *Missing Middle* & Hunian**: Menggabungkan Gini perkotaan, % pekerja informal, rasio biaya konstruksi (IKK) terhadap upah/UMP, serta *Backlog 1 + Backlog 2* di 38 provinsi (plus *drill-down* indikator rumah layak Susenas & kemiskinan di 514 kab/kota).
   - **Lapis 2 — *Panel Quantile Regression & Component Bottleneck Decomposition***: Membedah determinan ketimpangan perkotaan (2020–2026) serta mengurai 4 komponen rumah tidak layak huni BPS per provinsi agar ketahuan komponen fisik mana (sanitasi vs atap/dinding vs luas lantai <7,2 m²) yang dominan di tiap wilayah.
   - **Lapis 3 — *Deterministic Affordability Stress-Test & Subsidy Mix Optimizer (BSPS vs KPR Mikro/Rusunawa)***: Simulasi daya cicil pekerja informal (batas sehat cicilan ≤30% pendapatan Sakernas vs angsuran subsidi terkoreksi IKK + guncangan inflasi *volatile food*) dan optimasi porsi anggaran **BSPS** (Backlog 2) vs **FLPP Mikro/Rusunawa** (Backlog 1) untuk memaksimalkan total rumah tangga keluar dari *backlog*.
4. **Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***LAYAK-KOTA*** (*Missing Middle & Dual Housing Backlog Policy Simulator*) — *"Terlalu 'kaya' untuk bansos, terlalu rapuh untuk KPR formal. LAYAK-KOTA memecah 27,3 juta rumah tangga backlog dan menguji bauran BSPS versus KPR fleksibel bagi pekerja informal."*
   - **Alur 4 Kata Kerja**: **`Detect`** (Peta Tekanan *Missing Middle* & Divergensi Kemiskinan vs Gini 2026) → **`Split`** (Butterfly Backlog 1 vs Backlog 2 & X-Ray 4 Komponen Hunian) → **`Stress-Test`** (Daya Cicil Pekerja Informal vs Inflasi Pangan) → **`Mix`** (Optimizer Bauran BSPS vs FLPP/Rusunawa + Ekspor Nota).

#### C. Peta Dataset Resmi (Merujuk Katalog `05`)
| Kode Katalog | Dataset & Instansi | Granularitas & Tahun | Tier · Format & Akses | Peran dalam Analisis |
|---|---|---|---|---|
| `S-1, U-5` | **Rasio Gini (Urban/Rural), Porsi 40% Terbawah, Kemiskinan ($P_0, P_1, P_2$) & Garis Kemiskinan** — BPS | **38 Prov** (s.d. **Mar 2026**) & **514 Kab/Kota** | `🟢` `.xlsx`, API (`bps.go.id`) | Bukti paradoks kemiskinan turun (8,07%) vs Gini naik (0,368; urban 0,387). |
| `S-13` | **Statistik Perumahan: Rumah Layak Huni (4 Komponen), Backlog 1 & Backlog 2** — BPS & KemenPKP | **38 Prov** (2020–**2026**) + indikator Susenas kab/kota | `🟢` `.xlsx` (`bps.go.id`, `pkp.go.id`) | Dekomposisi 9,29 jt Backlog 1 vs 18,01 jt Backlog 2 & 4 komponen fisik. |
| `U-6, S-12` | **Pekerja Informal, UMP/UMK, & Rata-rata Upah/Pendapatan Bersih Pekerja** — BPS (Sakernas) | **38 Prov** & Kab/Kota (s.d. 2025/2026) | `🟢` `.xlsx`, API (`bps.go.id`) | Input deterministik kalkulator daya cicil (*affordability gap*) pekerja informal. |
| `U-8, F-12, U-3` | **IKK 2025, Inflasi *Volatile Food* / IHK, & PDRB per Kapita** — BPS | **514 Kab/Kota** & Kota IHK | `🟢` `.xlsx` | Koreksi biaya rumah/renovasi regional & skenario *food-inflation stress test*. |

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **3 Pilar Tema & SDGs**: *Indonesia in Data* (rilis teranyar BPS Maret 2026!) · *Inclusive* (membuka akses hunian bagi *missing middle* & ~59% pekerja informal) · *Sustainable* (permukiman perkotaan layak huni & menjaga fondasi kelas menengah ekonomi nasional) · **SDG 1, SDG 10, SDG 11**.
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Sensitivitas asumsi harga rumah & biaya BSPS per unit antarprovinsi* → Jadikan parameter biaya unit BSPS & harga rumah FLPP (terkoreksi IKK) **dapat diedit sendiri oleh juri (*editable assumption*)** di UI dengan label `[ASUMSI KEBIJAKAN KEMENPKP]`! *(2) Perbedaan definisi kelas menengah Bank Dunia/BPS (3,5–17× Garis Kemiskinan)* → Cantumkan definisi resmi BPS secara presisi di panel *"Buka Hitungannya"*.

---

### PERINGKAT #5 (Skor 28,8 / Net Anti-Klise 28,3/30) · *TERKUAT DI GWR SPASIAL `n = 514` & JEMBATAN SOSIAL–LINGKUNGAN*
## Paradoks "Layak 94%, Tapi Aman 10,3%": *WASH Poverty Penalty* & Ketimpangan Beban Stunting 2,5× di 514 Kabupaten/Kota

#### A. Urgensi Nyata & Jangkar Kebijakan Indonesia (2024–2026) `[DATA RESMI / RISET TERVERIFIKASI]`
- **Capaian Makro SSGI 2024 vs Ketimpangan Ekstrem**: Prevalensi stunting nasional dalam **SSGI 2024** turun ke **19,8%** (dari 21,5% di 2023—melampaui proyeksi 20,1% dan pertama kali <20% WHO), menuju target **RPJMN 2025–2029 sebesar 14,2% (2029)** dan 5% (2045). **Namun disparitas wilayah & ekonominya masih sangat ganas**:
  - **Ketimpangan Spasial >4× Lipat**: **NTT tertinggi di 37,0%** (diikuti Sulawesi Barat 35,4% & Papua Barat Daya 30,5%) dibanding **Bali terendah di 8,6%–8,7%** (Jawa Timur 14,7%, Kepri 15,0%), sementara **50% balita stunting Indonesia menumpuk di 6 provinsi padat/prioritas** (Jabar, Jateng, Jatim, Sumut, NTT, Banten).
  - **Ketimpangan Kuintil Ekonomi 2,5× Lipat**: Balita pada **kuintil pendapatan termiskin mengalami stunting hampir 30%**, dibanding **~12% pada kuintil terkaya**!
- **Paradoks Tersembunyi: "Layak" ≠ "Aman" (SDGs 6)**: Sementara statistik akses **air minum layak sudah 93,71%** dan **sanitasi layak 86,73%**, begitu diuji dengan standar **aman** (bebas cemaran bakteri *E. coli* dan lumpur tinja terolah aman di IPLT/SPALD-T), angkanya terjun bebas: **air minum aman baru 30,45% (2024) – 36,30% (2025)** (SKAMRT Kemenkes) dan **sanitasi aman baru ~10,25%–10,30%**! Keluarga miskin pun menanggung ***WASH Poverty Penalty***: harus membeli air eceran/galon lebih mahal per liter sekaligus rentan diare berulang yang menghambat penyerapan gizi balita.
- **Jangkar Regulasi Nyata**: **Perpres No. 72 Tahun 2021** (*Percepatan Penurunan Stunting* / TPPS), **RPJMN 2025–2029 (Perpres 12/2025)**, serta **DAK Fisik Bidang Air Minum & Sanitasi** (Pokja PPAS Bappenas / Kemenkeu).

#### B. Format 4 Kotak Ide (`02` I-8 & `04` §4.1)
1. **Target Pengguna Spesifik**: **Bappenas (Pokja PPAS & Sekretariat TPPS)**, **Dinas PUPR & Dinas Kesehatan 514 Kab/Kota**, serta **DJPK Kemenkeu (Penentu DAK Fisik Sanitasi & Air Minum)**.
2. **Paradoks Data Indonesia (*Hook*)**:
   > *"94% rumah tangga diklaim punya air layak dan stunting turun ke 19,8%, tapi 9 dari 10 rumah tangga belum punya sanitasi aman—dan balita termiskin menanggung risiko stunting 2,5× lipat lebih tinggi!"*
   - `[HIPOTESIS UJI DATA]`: Penurunan stunting di kantong-kantong miskin mulai menemui "dinding tebal" (*diminishing returns*) jika hanya mengandalkan bantuan pangan sesaat tanpa memutus jalur infeksi lingkungan (*E. coli* / sanitasi tak aman). Terlebih, **determinan utama stunting tidak seragam di seluruh Indonesia**: di kota padat Jawa, kontaminasi sanitasi aman & kepadatan dominan; di 3T/NTT/Papua, kemiskinan ekstrem & akses air dasar/stres air dominan.
3. **Metode Statistik, AI & Data Science Pengungkap Akar Masalah (3 Lapis)**:
   - **Lapis 1 — *Geographically Weighted Regression (GWR / Multiscale GWR)* pada $n = 514$ Kab/Kota**: Membuktikan secara statistik adanya **non-stasioneritas spasial** (*koefisien determinan berbeda antar-kabupaten*) dibandingkan regresi global OLS (diuji lewat *AICc* & *Monte Carlo Spatial Variability Test*), dilengkapi *Local Significance Masking* ($|t| < 1{,}96$ ditandai tidak signifikan secara lokal!).
   - **Lapis 2 — *XGBoost + SHAP Interaction Values***: Mengukur efek interaksi non-linear (*compounding effect*) antara *defisit WASH aman × kemiskinan ($P_1$) × water stress (WRI Aqueduct)* terhadap probabilitas kabupaten masuk zona stunting >20%.
   - **Lapis 3 — *Double-Burden Priority Index & IKK-Adjusted DAK Allocator (Linear Programming)***: Mengoptimalkan pagu DAK Fisik Sanitasi (SPALD-S/IPLT) dan Air Aman (SPAM) terkoreksi IKK 2025 untuk memaksimalkan jumlah balita miskin yang keluar dari zona risiko tinggi WASH.
4. **Prototipe *Full-Digital* (1 Hero, 4 Kata Kerja)**:
   - **Nama & Tagline**: ***AMAN-WASH*** (*Safe WASH & Stunting Equity Allocator*) — *"Membongkar ilusi 94% akses layak vs 10% sanitasi aman di 514 kabupaten/kota, melokalisasi akar stunting lewat regresi spasial GWR, dan mengoptimalkan DAK air-sanitasi aman terkoreksi IKK."*
   - **Alur 4 Kata Kerja**: **`Expose`** (Peta Tirai *Layak* vs *Aman* + Stunting 514 Kab) → **`Localize`** (Koefisien Lokal GWR + *Non-Significance Masking*) → **`Prioritize`** (Matriks *Double-Burden* WASH × Kemiskinan × *Water Stress*) → **`Allocate`** (Simulator DAK Fisik Terkoreksi IKK).

#### C. Peta Dataset Resmi (Merujuk Katalog `05`)
| Kode Katalog | Dataset & Instansi | Granularitas & Tahun | Tier · Format & Akses | Peran dalam Analisis |
|---|---|---|---|---|
| `S-2` | **SSGI 2024 Dalam Angka** *(Stunting, Wasting, Underweight & Determinan Gizi)* — BKPK Kemenkes & BPS | **514 Kab/Kota** (2024) | `🟡` PDF Buku Data gratis di Repositori BKPK Kemenkes | Variabel target ketimpangan gizi balita 514 kab/kota. |
| `S-3` | **Akses Air Minum Layak/Aman & Sanitasi Layak/Aman** — BPS (Susenas) & Kemenkes (SKAMRT) | **514 Kab/Kota** & **38 Prov** (2024–2026) | `🟢` `.xlsx`, API (`bps.go.id`) | Mengukur *Illusion Gap* ("Layak" vs "Aman"). |
| `U-5, U-7, U-8` | **Kemiskinan ($P_0, P_1, P_2$), APBD/DAK Perumahan & Fasum, & IKK 2025** — BPS & DJPK | **514 Kab/Kota** | `🟢` `.xlsx`/`.csv` | Pembobotan kemiskinan balita & deflasi biaya infrastruktur DAK. |
| `C-14, C-6` | **WRI Aqueduct 4.0 (*Baseline Water Stress*) & Indeks Kualitas Air (IKA)** — WRI & KLHK | **DAS / 514 Kab/Kota** | `🟢` `.csv`, `.gpkg` | Mengunci dimensi keberlanjutan air & beban ganda sosial-lingkungan. |

#### D. Kesesuaian Tema, Visual *ATLAS* & Antisipasi Q&A FMIPA UGM
- **Pagar Anti-Klise & Anti-Overlap**: Wajib mengunci sudut pandang pada **ketimpangan kelas ekonomi stunting 2,5× & jurang "Layak 94% vs Aman 10,3%"** (berbeda dari `Climate Change` #5 *NusaAir* yang berporos pada CMIP6 2050 & Ditjen SDA, serta berbeda dari `Food Sustainability` #1 *NutriAtlas* yang berporos pada *Cost of a Healthy Diet*).
- **Antisipasi Q&A Dosen Statistika FMIPA UGM**: *(1) Stunting bersifat multifaktorial, bukan hanya WASH* → Akui tegas di infografis & UI (*"WASH adalah intervensi sensitif; harus berjalan paralel dengan intervensi spesifik gizi/ANC/imunisasi"*), serta laporkan *Local $R^2$* GWR secara jujur! *(2) Pemilihan bandwidth GWR* → Gunakan *Adaptive Bisquare Kernel* berbasis minimasi **AICc** karena kepadatan kab/kota Jawa vs Papua sangat berbeda (bandwidth tetap/*fixed* akan error di Papua!).

---

## 4. Transparansi Seleksi: Mengapa 3 Kandidat Populer Lain Sengaja Dieliminasi?

Mengikuti disiplin *Core vs Skip* dari `CALIBER-2026` (`03` §4) dan prinsip kejujuran data (`02` I-3), tiga isu *Social Inequality* populer berikut turut diriset mendalam namun **sengaja tidak dimasukkan ke Top 5**:

| Kandidat yang Dieliminasi | Alasan Kritis Berlandaskan Knowledge Base |
| :--- | :--- |
| **1. Deteksi *Inclusion / Exclusion Error* Bansos & DTSEN (Anggaran Perlinsos ~Rp500 T)** | **Melanggar Prinsip I-3 ("Jangan janji lebih dari datanya")**: Meski sangat mendesak (transisi DTKS/Regsosek ke **DTSEN 2025–2026** dan pencoretan jutaan KPM salah sasaran), **mikrodata rumah tangga DTSEN tertutup bagi publik** karena perlindungan data pribadi (UU PDP). Tanpa label *ground truth* penerima vs bukan penerima di level individu/RT, model deteksi salah sasaran rawan dibantai juri FMIPA UGM soal validitas. |
| **2. Ketimpangan *Gender Reversal* Pendidikan vs *Gender Wage Gap* (IKG 0,402)** | Paradoksnya kuat (perempuan menyamai/melampaui laki-laki di pendidikan tinggi, tapi TPAK tertahan ~56% vs 84% & upah terpaut ~20%+ bahkan di jenjang sarjana). Namun data *gender wage gap* & IKG terbatas di 38 provinsi, dan akar struktural *care-economy trap*-nya sudah terintegrasi jauh lebih kuat bersama krisis pemuda di **Peringkat #3 (*NEET-ATLAS*)**. |
| **3. Inklusi Penyandang Disabilitas & *Extra Cost of Disability*** | Sangat kuat secara moral dan dimensi *Inclusive*, **namun gagal pada syarat granularitas data publik (`04` §4.2 — Wajib ≥ 4)**: tabel terbuka BPS mengenai partisipasi kerja formal, pendidikan, dan akses layanan penyandang disabilitas belum tersedia seragam di level 514 kab/kota lintas sektor untuk pemodelan spasial *ATLAS* yang mendalam. |

---

## 5. Rekomendasi Eksekusi Strategis & Antisipasi 5 Pertanyaan "Pembantai" Juri FMIPA UGM

### 5.1 Panduan Pemilihan 1 Topik Final (Keputusan Gate 0: 6–10 Desember 2026)

| Jika Kekuatan Utama Tim Adalah... | Pilih Topik | Alasan Strategis Utama |
|---|---|---|
| **Ingin Peluang Juara 1 Paling Aman & Merata di Semua Rubrik (30/30)** | **#1 · *ASIMETRI*** *(Rapor Pendidikan × APBD × IKK 514 Kab/Kota)* | Granularitas penuh $n = 514$, dataset *Rapor Pendidikan publik* baru terbuka 2025 (sangat segar!), kombinasi **LISA + DEA/SFA + Spatial-CV SHAP + LP Optimizer** sangat memanjakan juri Statistika UGM, dan koreksi IKK memberi momen visual 5 detik yang telak. |
| **Ingin Efek Kejut Tertinggi di Panggung UGM & Kuat di Geospasial** | **#2 · *KARTU-ADIL*** *(Paradoks JKN Inverse Cross-Subsidy & Healthcare Desert)* | Isu *Inverse Cross-Subsidy* JKN memiliki resonansi kebijakan sangat tinggi di UGM, jangkar regulasi segar (**Perpres 81/2025 Rp30 jt/bln**), serta peta tirai *"98% Kartu vs Gurun Dokter 2SFCA"* + optimasi **MCLP** nyaris tak tertandingi secara visual *ATLAS*. |
| **Ingin Akuisisi Data Tercepat (100% Excel BPS) + Isu Dekat Gen-Z & Gender** | **#3 · *NEET-ATLAS*** *(8,6 Juta Pemuda NEET & 4 Arketipe)* | Minim hambatan *data wrangling* (semua tabel BPS Sakernas/IKG/IMDI bersih), kuat di pemodelan panel 2020–2025 + *GMM/BIC* + *ETS Backtest*, memberi ruang waktu lebih lega untuk memoles A3 & UI Webapp. |
| **Ingin Momentum Berita Paling Segar (Data Maret 2026!) + *Relate* ke Publik Urban & DIY** | **#4 · *LAYAK-KOTA*** *(Missing Middle & Dual Housing Backlog 27,3 Jt RT)* | Memakai rilis paling mutakhir (**BPS Maret 2026**: Kemiskinan 8,07%, Gini naik 0,368, **DIY #3 tertinggi RI 0,411!**), menyentuh langsung Program 3 Juta Rumah KemenPKP (FLPP vs BSPS), dan *Stress-Test* daya cicil pekerja informal sangat intuitif didemokan. |
| **Kuat di Statistika Spasial (GWR) & Ingin Jembatan Sosial–Lingkungan** | **#5 · *AMAN-WASH*** *(Layak 94% vs Aman 10,3% & Stunting 2,5×)* | $n = 514$ kab/kota dengan metode **Adaptive GWR + Local Significance Masking** yang sangat dihargai dosen FMIPA UGM—dengan syarat disiplin menjaga framing anti-klise *"Layak vs Aman"*. |

### 5.2 Antisipasi 5 Pertanyaan "Pembantai" Juri Statistika FMIPA UGM (Berlaku untuk Semua Topik)
1. **"Kenapa tidak cukup pakai dashboard Rapor Pendidikan / Sismonev DJSN / BPS yang sudah ada?"**  
   → *Jawaban Kunci*: Portal instansi pemerintah bersifat **silo & deskriptif** (melaporkan angka per lembaga secara terpisah). Prototipe kita menggabungkan lintas-kementerian (*outcome* sosial × belanja APBD/DJPK × daya beli IKK BPS × spasial) ke dalam **mesin keputusan preskriptif** (*DEA / MCLP / Optimizer / Stress-Test*) yang mengubah laporan statis menjadi simulasi alokasi yang bisa diuji skenarionya.
2. **"Angka proyeksi di simulator kalian itu hasil nyata di lapangan atau karangan asumsi?"**  
   → *Jawaban Kunci*: Setiap angka di infografis, deskripsi, dan prototipe dikunci di **`CLAIMS_REGISTER.md`** dengan label eksplisit **`[DATA RESMI]`**, **`[HASIL MODEL]`**, atau **`[SIMULASI/ASUMSI — CI 95%]`**. Kita memvalidasi **urgensi masalah** dengan data resmi (bukan mengklaim solusi sudah berhasil di lapangan sebelum pilot) dan mengizinkan juri mengeklik **"Buka Hitungannya"** untuk memverifikasi rumusnya.
3. **"Bagaimana kalian menangani pemekaran 34 → 38 provinsi Papua dan potensi *missing values*?"**  
   → *Jawaban Kunci*: Mengikuti protokol [05_KATALOG_DATASET](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/05_KATALOG_DATASET_KIS_ANAVA_21.md#L172-L176): gunakan `master_wilayah_514.csv` untuk analisis lintas-seksi terbaru (stabil di $n=514$), lakukan harmonisasi balik 34 provinsi khusus untuk regresi panel historis 2020–2025, dan tampilkan *Quality Gate* otomatis pada wilayah dengan keterbatasan observasi.
4. **"Apakah model ML/Statistika kalian bebas *data leakage* dan lolos uji asumsi?"**  
   → *Jawaban Kunci*: Untuk data spasial 514 kab/kota (#1, #5) wajib gunakan ***Spatial Block Cross-Validation*** (bukan *random K-fold* yang bocor oleh autokorelasi tetangga!) + uji Moran's I residual & VIF; untuk deret waktu/panel (#3) wajib pakai ***expanding/rolling-origin temporal split*** + Uji Hausman; untuk klasterisasi wajib laporkan ***Silhouette & BIC***.
5. **"Apa yang terjadi jika koefisien model tidak signifikan atau korelasi tidak sama dengan kausalitas?"**  
   → *Jawaban Kunci*: Terapkan **Kejujuran Ilmiah ala *Deciqo / Neurogaze*** (`03`): tandai variabel yang tidak signifikan secara lokal (*Non-Significance Masking* pada GWR / *Quality Gate*), pisahkan tegas antara asosiasi prediktif (SHAP/regresi) dengan kausalitas eksperimental (RCT/DiD), dan cantumkan tab **"Keterbatasan yang Kami Akui"** di dalam prototipe.

---

> **Langkah Lanjutan**: Rincian arsitektur teknis, celah kompetitor, 4 layar UI (P0/P1/P2), *offline-to-static pipeline*, integrasi kanvas A3, dan naskah demo 60 detik untuk kelima topik di atas tersedia di dokumen pendamping: [07_BLUEPRINT_SOLUSI_DAN_PROTOTIPE_TOP5_SOCIAL_INEQUALITY.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/07_BLUEPRINT_SOLUSI_DAN_PROTOTIPE_TOP5_SOCIAL_INEQUALITY.md).
