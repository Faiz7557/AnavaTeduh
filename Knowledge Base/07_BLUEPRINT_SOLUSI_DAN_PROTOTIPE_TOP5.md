# 07 · Blueprint Mendalam Solusi & Prototipe Full-Digital Top 5 Topik (*Digital Transformation* — KIS ANAVA #21)

> **Lanjutan Langsung dari**: [06_DEEP_RESEARCH_TOP5_DIGITAL_TRANSFORMATION.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/06_DEEP_RESEARCH_TOP5_DIGITAL_TRANSFORMATION.md)  
> **Standar Desain Diadaptasi dari**: Audit langsung arsitektur pemenang Juara 1 di `ref-lomba` ([COMPFEST-18/docs/PITCH.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/ref-lomba/COMPFEST-18/docs/PITCH.md) *Deciqo* & [CALIBER-2026/final/docs/04_SCOPE_FINAL.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/ref-lomba/CALIBER-2026/final/docs/04_SCOPE_FINAL.md) *PartPulse*) serta [04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md).

---

## 1. Standar Arsitektur "Prototipe Juara" (Berlaku untuk Kelima Topik)

Agar prototipe web/dashboard kita **benar-benar menyelesaikan masalah** (bukan sekadar mockup HP kosong seperti kelemahan Top 5 tahun lalu) sekaligus **layak dibangun dalam 5–7 hari** oleh tim 2–3 orang, kelima blueprint di bawah mengunci 6 aturan arsitektur yang sama:

1. **Satu Hero, Satu Kalimat, Alur ≤ 4 Kata Kerja**: Semua model statistik/AI (clustering, GWR, SHAP, SARIMA, SFA/DEA, PuLP optimizer) bekerja sebagai **mesin di balik satu layar utama (*Hero*)** — bukan 5 modul terpisah yang membingungkan.
2. **100% Deterministik & Tanpa API Key / Tanpa Login**: Seluruh pemodelan berat (geospasial, ML, optimasi *Pareto frontier*, backtest) dijalankan *offline* di Python dan diekspor ke berkas JSON ringan (`< 2–3 MB`). Webapp dibangun sebagai situs statis (**Next.js / React + Vite + MapLibre/Leaflet + Recharts/D3**) yang di-deploy gratis di **Vercel / GitHub Pages**, langsung terbuka cepat di HP juri saat memindai **QR Code di Infografis A3**!
3. **Tiga Lapis Pembeda yang Selalu Kosong pada Tim Lain** *(diadaptasi dari `PartPulse §8` & `Deciqo PITCH`)*:
   - ***Buka Hitungannya***: Klik wilayah/kartu mana pun → sistem membuka angka mentah resmi, komponen rumus, dan bobot model persis hingga juri bisa menghitung ulang sendiri.
   - **Bukti Historis (*Time-Machine Backtest*) atau Bahasa Ekonomi (*Cost–Risk / Rupiah Simulator*)**: Membuktikan dampak lewat simulasi *what-if* deterministik dengan label tegas `[DATA RESMI]` · `[HASIL MODEL]` · `[ASUMSI — DAPAT DIGESER]`.
   - ***Last-Mile Native Export***: Satu tombol ekspor dokumen kerja (`.csv` / `.pdf` print-ready) dalam format yang langsung masuk ke alur kerja instansi target (Bappeda, OJK Regional, Kemenkes–BAKTI, DJPK/Bapenda, Kemnaker/BPSDM Komdigi).
4. **Menyebut Sistem Eksisting Secara Jujur ("Yang Ada Berhenti Terlalu Awal")**: Tidak pernah mengklaim "pertama di Indonesia"; sebaliknya menunjukkan persis celah operasional dari dashboard pemerintah yang sudah ada.
5. **Panel *Data Trust, Validasi & Keterbatasan***: Tab khusus di dalam web berisi metrik validasi model (*CV/Silhouette/AUC/Spearman*), pengakuan jujur atas bias/keterbatasan data, dan daftar pustaka lengkap — sehingga QR Code tunggal pada A3 otomatis merangkap **Live Prototype + Data Audit**.
6. **Disiplin Scope P0 / P1 / P2 + Daftar "Sengaja Dipotong"**: Memastikan fitur inti (*P0*) hidup di hari ke-3, fitur pembeda (*P1*) selesai sebelum *feature freeze* hari ke-6, dan menolak tegas fitur pemakan waktu tanpa nilai tambah (login, database berat, LLM chatbot runtime, aplikasi mobile native).

---

## 2. Blueprint Solusi & Prototipe Mendalam per Topik

---

### TOPIK #1 · ***SINYAL-BIJAK ATLAS***
> **Masalah Inti**: *Ilusi Sinyal 4G & Jebakan "Tersambung Tapi Tak Produktif"* — Kecepatan mobile nasional Ookla melonjak 45–74 Mbps & IMDI Infrastruktur 53,06, tetapi **Pilar Pemberdayaan Ekonomi terendah (34,32–34,42)** dan kualitas riil P10 wilayah timur tertahan 13–20 Mbps.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Dashboard IMDI Kemenkomdigi** (`imdi.sdmdigital.id`) | Skor resmi 4 pilar di 514 kab/kota | Hanya menampilkan angka indeks deskriptif per daerah; tidak mendeteksi kesenjangan kecepatan riil lapangan dan tidak menghitung porsi anggaran infrastruktur vs pelatihan. |
| **Peta Cakupan 4G / PODES / nPerf** | Menunjukkan *apakah* sinyal 4G ada di desa | Mengukur *availability* (ada bar sinyal), bukan *usability* produktif (kecepatan & latensi riil); menyebabkan fenomena ***Phantom 4G***. |
| **Celah yang Diselesaikan *SINYAL-BIJAK*** | Menggabungkan **IMDI 514 + Ookla 610m + PODES + PDRB Infokom + IKK** menjadi **alokator presisi anggaran digital** yang memisahkan kabupaten butuh menara (*hardware*) vs kabupaten butuh pemberdayaan (*humanware*). | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **514-District Digital Investment Allocator** (*Hardware vs Humanware Optimizer*).
- **Tagline**: *"Sinyal 4G di atas kertas tidak otomatis menggerakkan ekonomi. SINYAL-BIJAK memetakan 514 kabupaten/kota, membongkar ilusi kecepatan riil, dan menghitung rasio anggaran terbaik antara menara dan pemberdayaan — lengkap dengan rumusnya."*
- **Alur 4 Kata Kerja**: **Pindai** (Peta Bivariat 514 Kab) → **Diagnosa** (4 Tipologi + SHAP) → **Optimasi** (Simulator Anggaran Berbobot IKK) → **Audit** (*Buka Hitungannya* + Ekspor Nota DAK).
- **Peran *Human-in-the-Loop***: Perencana di **Bappenas, Kemenkomdigi (BAKTI & BPSDM), dan Bappeda/Diskominfo Kab-Kota** tetap memegang keputusan akhir pagu DAK/APBD; sistem menyediakan pemeringkatan prioritas, rasio split anggaran, dan argumen berbasis bukti.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - *Spatial Join* ratusan ribu tile Ookla 610m × WorldPop 100m → 514 poligon BIG → menghasilkan `ookla_dl_popw`, `ookla_p10_dl`, `ookla_lat_ms`, `tile_coverage_pct`, dan `illusion_gap_4g` (selisih % desa 4G PODES vs % area yang memenuhi ambang kecepatan produktif).
   - *Clustering* **GMM/HDBSCAN** (divalidasi *Silhouette* & *Davies-Bouldin*) → menetapkan 1 dari 4 Tipologi: `DIGITAL_ENGINE`, `CONNECTED_UNPRODUCTIVE`, `PHANTOM_4G`, `BLANKSPOT_3T`.
   - **GWR + XGBoost-SHAP** → menghitung kontribusi tiap variabel (*kecepatan riil, literasi, SDM/IPM, IKK, urbanisasi*) terhadap **Pilar Pemberdayaan IMDI & PDRB Infokom** untuk setiap kabupaten.
   - **PuLP / SciPy Linear Optimizer** → menghitung kurva *Pareto Frontier* alokasi anggaran berbobot **IKK BPS** untuk 20 tingkat pagu anggaran & 5 bobot preferensi (*Pemerataan 3T* ↔ *Pertumbuhan Ekonomi*), lalu mengekspor ke `districts_514.json` + `optimizer_frontier.json`.
2. **Client-Side Deterministic Engine**: Membaca JSON langsung di browser; menginterpolasi kurva *frontier* secara *real-time* ketika pengguna menggeser slider anggaran/prioritas.

#### D. Peta Layar & Scope Prototipe Full-Digital (P0 / P1 / P2)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta Bivariat 514 Kab/Kota (*Hero View*)** | Peta choropleth bivariat 3×3 (**Kualitas Broadband Riil Ookla** vs **Pemberdayaan IMDI 2025**) dengan tombol filter instan 4 Tipologi (*Mesin Digital / Tersambung-Tak-Produktif / Phantom 4G / Blankspot 3T*) + kartu KPI nasional. |
| **P0** | **2. Drawer Diagnosa Kabupaten + *"Buka Hitungannya"*** | Klik kabupaten mana pun → tampil: (a) Radar 4 Pilar IMDI, (b) Bar Kontras **"% Desa 4G PODES vs Kecepatan Riil P10 Ookla"**, (c) **SHAP Waterfall** pengurai penghambat pemberdayaan, (d) Modal ***"Buka Hitungannya"*** (angka mentah, z-score, IKK, probabilitas klaster GMM). |
| **P0** | **3. Simulator Alokasi Anggaran Berbobot IKK** | Slider **Total Pagu (Rp100 M – Rp5 T)**, filter **Nasional / Per Pulau / Provinsi**, dan slider **Tujuan Kebijakan (Equitable 3T ↔ High-ROI Growth)**. Output langsung: **(a) Rasio Optimal % Infrastruktur vs % Pemberdayaan**, **(b) Daftar Top 20 Kab/Kota Prioritas + Rekomendasi Intervensi Spesifik**, **(c) Grafik Frontier: Alokasi Merata (Status Quo) vs SINYAL-BIJAK**. |
| **P1** | **4. Panel *Data Trust* & *Last-Mile Export*** | Menampilkan metrik Silhouette, CV R²/RMSE, uji Moran's I, pengakuan jujur bias sampel Ookla (beserta jumlah `tests` & `devices` per kab), dan tombol **Unduh "Kertas Kerja Usulan DAK/Program Digital (.csv / Print Brief)"**. |
| **P2** | **5. Komparator 2 Kabupaten + Deep-Link** | Bandingkan 2 kabupaten berdampingan (mis. *Kota Bandung vs Kab. Maluku Tengah vs Kab. Nduga*) dengan tautan URL dapat dibagikan (`?kab=3573`). |
| **Dipotong** | Login, database server, LLM chatbot, peta 3D berat, aplikasi mobile native (cukup responsif 375px). | Menjaga waktu build ≤ 5 hari & kecepatan buka di HP juri < 2 detik. |

#### E. Momen Demo 60 Detik (Final UGM & Screenshot A3)
> *"Lihat Kabupaten X: di PODES tercatat >85% desa bersinyal 4G, tapi Ookla P10-nya hanya 4,8 Mbps — ini **Phantom 4G**. Sekarang bandingkan dengan Kabupaten Y di Jawa: kecepatan 55 Mbps, tapi Pemberdayaan IMDI-nya cuma 29 — ini **Tersambung Tapi Tak Produktif**. Kalau kita punya Rp500 miliar dan pakai skema bagi rata, keduanya salah obat. Geser slider di Simulator: SINYAL-BIJAK mengalihkan porsi pemberdayaan ke Y dan upgrade backhaul/satelit berbobot IKK ke X — ini rumusnya di 'Buka Hitungannya'."*

---

### TOPIK #2 · ***IMUN-FIN ATLAS***
> **Masalah Inti**: *Inklusi Tanpa Imunitas* — Inklusi keuangan 80,51% vs literasi 66,46% (gap 14,05 poin), sementara **TWP90 P2P jebol ke 5,36% (Sep 2026)**, **70% deposit judol mengalir via QRIS** (~12 jt pemain), dan **pemulihan dana scam IASC baru 22%** dari ~740 ribu laporan.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Portal Data OJK LPBBTI & Laporan SNLIK** | Sumber resmi *outstanding*, TWP90, dan skor literasi | Data disajikan terpisah antar-tabel; bersifat *lagging indicator* (baru terlihat merah *setelah* TWP90 menembus batas 5%). |
| **IASC OJK / Patroli Siber Satgas PASTI** | Pemblokiran cepat rekening scam (51% rekening diblokir) | Bersifat reaktif pasca-kejadian; pemulihan dana baru 22% karena dana keburu dipecah lintas kanal — butuh pencegahan berbasis peta kerentanan hulu. |
| **Celah yang Diselesaikan *IMUN-FIN*** | Menyatukan **OJK LPBBTI bulanan + SNLIK + IMDI Keamanan Digital + BPS NEET/Kemiskinan** menjadi **Radar Peringatan Dini Provinsi (3–6 bulan sebelum jebol 5%)** & simulator intervensi pencegahan. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **Regional Digital Financial Immunity & TWP90 Early-Warning Radar**.
- **Tagline**: *"Inklusi tanpa imunitas adalah kebocoran ekonomi. IMUN-FIN mendeteksi provinsi yang mendekati zona merah pinjol dan kerentanan scam 3–6 bulan lebih awal — lalu mengarahkan intervensi literasi dan guardrail yang tepat."*
- **Alur 4 Kata Kerja**: **Pindai** (Peta Risiko 38 Prov + *Time-Machine* TWP90) → **Diagnosa** (SHAP Pemicu Kerentanan) → **Simulasi** (*What-If* Penutupan Gap Literasi & Batas Eksposur) → **Tindak** (Ekspor *Early Warning Brief* OJK Regional & Satgas PASTI).
- **Peran *Human-in-the-Loop***: Analis **OJK Kantor Regional, Satgas PASTI, TP2DD Bank Indonesia, dan Diskominfo Provinsi** menentukan operasi edukasi & pengawasan lokal; sistem memberi peringatan dini, faktor pemicu dominan per provinsi, dan daftar target intervensi.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - Menyusun **dataset panel bulanan (`38 provinsi × 36–48 bulan`)** OJK LPBBTI (*outstanding*, rekening *borrower*, TWP90, rasio pertumbuhan kredit vs pengeluaran) digabung dengan *gap* SNLIK, IMDI Literasi & Keamanan Digital, NEET & TPT Sakernas, dan Kemiskinan BPS.
   - **Temporal Early-Warning Engine (SARIMA/Prophet + Isolation Forest + XGBoost Classifier dengan *Time-Series Split* anti-leakage)** → memprediksi probabilitas provinsi memasuki status *Waspada (>3,5%)* atau *Zona Merah (>5,0%)* dalam horizon 3–6 bulan ke depan, sekaligus menghasilkan arsip ***Time-Machine Backtest* (2023–2026)**.
   - **SHAP Local Attribution** → mengurai 3 pemicu terbesar kerentanan tiap provinsi (*Gap Literasi, Lonjakan Kredit Agresif, Tekanan NEET/Pengangguran, atau Rendahnya Keamanan Digital*).
   - **Spatial Durbin / Panel Regression Counterfactual** → menghasilkan koefisien elastisitas beserta **95% Confidence Interval** untuk menggerakkan simulator *What-If* secara jujur secara statistik.
   - *(Lapisan Tambahan Transparan)*: Indeks Proxy Kerentanan 514 Kab/Kota dari IMDI + Susenas + Sakernas, dikunci dengan lencana **`[ESTIMASI PROKSI — BUKAN TWP90 KABUPATEN]`**.

#### D. Peta Layar & Scope Prototipe Full-Digital (P0 / P1 / P2)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta Risiko 38 Provinsi + *Time-Machine Scrubber* (*Hero View*)** | Peta 38 provinsi dengan **Pemutar Waktu Bulanan (2022 → Sep 2026)**. Menunjukkan langsung momen *lampu peringatan dini* menyala sebelum TWP90 aktual melewati 5% + banner metrik makro kontekstual (TWP90 5,36%, 70% QRIS Judol, 22% Scam Recovery). |
| **P0** | **2. Bedah Profil Imunitas Provinsi + *"Buka Hitungannya"*** | Klik provinsi mana pun → tampil: (a) Grafik garis TWP90 aktual vs kurva prediksi *Early Warning*, (b) *Dumbbell Chart* Inklusi vs Literasi SNLIK, (c) **SHAP Driver Card** ("Kenapa provinsi ini rawan?"), (d) Modal ***"Buka Hitungannya"*** (data OJK mentah + koefisien panel + hasil *backtest* provinsi tsb). |
| **P0** | **3. Simulator Intervensi Imunitas (*What-If Counterfactual*)** | Pilih provinsi/nasional → geser slider **Target Penutupan Gap Literasi (+2 s.d. +10 poin)**, **Segmen Sasaran (Gen-Z/NEET 18–35 vs Merchant QRIS)**, dan **Batas Pertumbuhan Kredit Konsumtif**. Output: perubahan probabilitas Zona Merah + *Fan Chart* ber-**CI 95%** + estimasi nilai *outstanding at risk* yang teredam. |
| **P1** | **4. Panel *Backtest Scorecard*, *Data Trust* & *Native Export*** | Menampilkan akurasi historis (*Recall*, *False Alarm Rate*, rata-rata *lead time* bulan peringatan dini sebelum tembus 5%), pemisahan tegas data OJK vs konteks makro PPATK/IASC, dan tombol **Unduh "Early Warning Policy Brief OJK Regional / Satgas PASTI (.pdf/.csv)"**. |
| **P2** | **5. Cek Imunitas Mikro (Simulasi Edukasi Publik)** | Mini-kalkulator *Debt-Service Ratio* pinjol terhadap UMP provinsi terpilih (deterministik, 3 input) untuk menunjukkan sisi inklusivitas langsung bagi publik. |
| **Dipotong** | Scraping real-time situs judol, integrasi API live OJK, chatbot konsultasi utang, autentikasi user. | Menghindari risiko hukum/privasi & menjaga kestabilan 100% saat demo. |

#### E. Momen Demo 60 Detik (Final UGM & Screenshot A3)
> *"September 2026, TWP90 nasional jebol garis merah 5% ke 5,36%, sementara 70% deposit judol lewat QRIS dan hanya 22% dana scam kembali. Sekarang tekan tombol **Play Time-Machine** di IMUN-FIN: lihat 4 bulan sebelum krisis memuncak, radar kami sudah menyalakan alarm di provinsi-provinsi ini. Klik salah satunya — SHAP membongkar pemicunya bukan semata kemiskinan, melainkan lebarnya jurang inklusi-literasi di tengah tingginya NEET. Geser slider intervensi literasi: inilah dampaknya lengkap dengan batas ketidakpastian CI 95%."*

---

### TOPIK #3 · ***SEHAT-SINYAL ATLAS***
> **Masalah Inti**: *"Double Desert" Telemedisin & SATUSEHAT di Wilayah 3T* — JKN sudah >98% & Perpres 81/2025 memberi insentif spesialis 3T Rp30 jt/bln, tetapi **745 Puskesmas tanpa internet + 1.475 internet terbatas** menumpuk persis di daerah defisit/kosong dokter spesialis.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Dashboard SATUSEHAT & Profil Kesehatan Kemenkes** | Memetakan sebaran RS, Puskesmas, rasio dokter spesialis, & kepesertaan JKN | Tidak mengukur kecepatan *upload* & *latency* riil di sekitar Puskesmas (apakah cukup untuk video konsultasi / tele-radiologi atau hanya *offline sync*?). |
| **Pemetaan Blankspot BTS BAKTI Komdigi** | Memetakan desa tanpa sinyal & proyek menara BTS/satelit | Prioritas pembangunan telekomunikasi tidak dikaitkan langsung dengan **indeks defisit dokter spesialis & populasi tangkapan Puskesmas (WorldPop)**. |
| **Celah yang Diselesaikan *SEHAT-SINYAL*** | Menjembatani **Kemenkes × Komdigi** dalam satu mesin geospasial yang menghitung **Indeks *Double Desert*** dan **teknologi konektivitas paling hemat biaya (Fiber vs Satelit LEO/Starlink berbobot IKK)** per kabupaten/Puskesmas 3T. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **3T Telemedicine Connectivity Readiness & Fiber-vs-LEO Cost Optimizer**.
- **Tagline**: *"Telemedisin diciptakan untuk menyelamatkan daerah tanpa dokter spesialis, tetapi lumpuh tepat di wilayah yang paling membutuhkannya. SEHAT-SINYAL memetakan titik Double Desert dan menghitung kombinasi termurah Fiber vs Satelit LEO untuk menghubungkannya."*
- **Alur 4 Kata Kerja**: **Petakan** (Peta Geospasial *Double Desert*) → **Diagnosa** (Cek Ambang Teknis Telemedisin & SATUSEHAT) → **Optimasi** (Simulator Fiber vs Satelit LEO Berbobot IKK) → **Prioritaskan** (Ekspor Daftar Pengadaan Bersama Kemenkes–BAKTI).
- **Peran *Human-in-the-Loop***: Tim **DTO Kemenkes, BAKTI Komdigi, dan Dinkes Kab-Kota 3T** memverifikasi kondisi topografi lapangan & listrik; sistem menyaring ribuan titik menjadi daftar prioritas terurut berdasarkan nyawa/penduduk terlayani per Rp1 miliar.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - *Spatial Join* koordinat fasilitas kesehatan (**HDX/HOTOSM Indonesia Health Facilities**) terhadap **Ookla 610m** (khusus metrik **`avg_u_kbps` upload** dan **`avg_lat_ms` latensi**) + **WorldPop 100m** (*buffer catchment* 5 km & 15 km), sekaligus melakukan **Audit Cakupan (*Coverage Check*)** terhadap jumlah resmi Puskesmas & Rasio 7 Spesialis Kemenkes per provinsi/kabupaten.
   - **Telemedicine Technical Readiness Classifier**: Membandingkan performa jaringan terhadap ambang teknis deterministik (mis. *Tier Merah = Blankspot / Upload < 2 Mbps / Latensi > 150 ms*; *Tier Kuning = Cukup Sync Offline SATUSEHAT*; *Tier Hijau = Siap Video Konsultasi HD & Tele-Radiologi*).
   - **Indeks *Double Desert* (PCA / Entropy Weighting)**: Menggabungkan (a) Defisit Spesialis Kemenkes, (b) Defisit Upload/Latensi & Blankspot PODES, dan (c) Populasi Terisolasi WorldPop.
   - **PuLP Set-Covering Cost Optimizer (Fiber vs LEO Satellite)**: Membandingkan estimasi biaya tarik serat optik (berbobot jarak jaringan jalan OSM × **IKK BPS**) vs instalasi terminal satelit LEO (CAPEX + OPEX 3 tahun berlabel `[ASUMSI BENCHMARK — EDITABLE]`) → menentukan teknologi optimal per kabupaten/klaster Puskesmas!

#### D. Peta Layar & Scope Prototipe Full-Digital (P0 / P1 / P2)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta Geospasial *Double Desert* Indonesia (*Hero View*)** | Peta 514 kab/kota + *toggle* titik klaster Faskes HDX/OSM berkode 3 warna kesiapan telemedisin (*Lumpuh/Double Desert*, *Offline-Sync SATUSEHAT*, *Siap Video HD*) dengan filter cepat wilayah DTPK/3T & pulau. |
| **P0** | **2. Inspektor Kabupaten & Kelayakan Teknis + *"Buka Hitungannya"*** | Klik satu kabupaten 3T → tampil: (a) Status 3 layanan digital (**Sync RME SATUSEHAT · Video Konsultasi · Tele-Radiologi** — lulus/gagal berbasis upload & latensi riil!), (b) Rasio Dokter Spesialis & Populasi Terisolasi, (c) Rekomendasi Teknologi (**Satelit LEO vs Fiber**), (d) Modal ***"Buka Hitungannya"*** (upload/latensi Ookla, IKK, rumus skor *Double Desert* & kalkulasi biaya). |
| **P0** | **3. Simulator Optimasi Fiber vs Satelit LEO/Starlink** | Slider **Anggaran Total (Rp25 M – Rp500 M)**, pilih **Target Layanan (SATUSEHAT Sync vs Video HD)**, dan **Slider Sensitivitas Biaya LEO vs Fiber (`[ASUMSI — EDITABLE]`)**. Output: grafik **Kurva Penduduk 3T Terhubung per Rp1 Miliar** membandingkan *Fiber-Only* vs *LEO-Only* vs *Hybrid SEHAT-SINYAL*, lengkap dengan daftar kabupaten prioritas! |
| **P1** | **4. Panel *Coverage Audit* (OSM vs Kemenkes), *Data Trust* & *Native Export*** | Tabel audit kejujuran rasio cakupan titik OSM dibanding total resmi Puskesmas Kemenkes per provinsi, sumber data resmi, dan tombol **Unduh "Daftar Prioritas Konektivitas Puskesmas 3T Kemenkes–BAKTI (.csv)"**. |
| **P2** | **5. Kalkulator *Offline-Sync Window* SATUSEHAT** | Menghitung kebutuhan kapasitas cache/jadwal sinkronisasi berkala bagi Puskesmas *Tier Kuning* (daerah sinyal intermiten) sebelum upgrade konektivitas permanen. |
| **Dipotong** | Aplikasi konsultasi pasien-dokter, sistem RME rumah sakit, chatbot diagnosis gejala, data pasien individu. | Menghindari isu privasi medis & tetap fokus 100% pada **Digital Transformation (Infrastruktur Kesehatan Digital)**. |

#### E. Momen Demo 60 Detik (Final UGM & Screenshot A3)
> *"JKN kita sudah mencakup >98% penduduk, tapi 2.220 Puskesmas terkendala internet justru menumpuk di daerah tanpa dokter spesialis. Lihat koridor Papua–Maluku di peta SEHAT-SINYAL: klik kabupaten ini — upload riilnya gagal memenuhi syarat video konsultasi, sementara IKK konstruksinya 3× Surabaya. Sekarang lihat Simulator: dengan Rp150 miliar, strategi **Hybrid (Satelit LEO untuk kepulauan ber-IKK ekstrem + Fiber untuk daratan)** menjangkau penduduk 3T jauh lebih banyak dibanding fiber-only — bahkan kalau juri menggeser asumsi harga Starlink, perhitungannya langsung diperbarui real-time."*

---

### TOPIK #4 · ***FISKAL-GOV ATLAS***
> **Masalah Inti**: *Digitalisasi Birokrasi Formalitas & Jebakan Fiskal Daerah* — **91,8% (501/546) Pemda** sudah berlabel *"Tahap Digital"* (IETPD) & rata-rata SPBE naik ke **3,12** di tengah ~27.000 aplikasi silo, tetapi **porsi PAD nasional masih mandek di 28–29%** (65–70% tetap bergantung TKD).

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Portal Evaluasi SPBE (KemenPANRB) & IETPD (P2DD/BI)** | Menilai kepatuhan tata kelola, kebijakan, & kanal transaksi non-tunai Pemda | Mengukur *input/kepatuhan administratif*, bukan **outcome efisiensi fiskal (PAD)** — memungkinkan skor tinggi secara formalitas tanpa mengurangi kebocoran kas daerah. |
| **Portal SIKD APBD (DJPK Kemenkeu)** | Data realisasi PAD, TKD, dan belanja 514 kab/kota sangat lengkap | Tidak menyandingkan realisasi PAD dengan kematangan digital Pemda (SPBE/IETPD), kesiapan warga (IMDI), dan batas efisiensi potensi PDRB Non-Migas. |
| **Celah yang Diselesaikan *FISKAL-GOV*** | Mengukur **Efisiensi Konversi Digital-ke-PAD (*DEA/SFA Frontier*) di 514 Pemda** untuk membongkar *Formalitas Digital* vs *Jebakan 3T* serta mengarahkan konsolidasi **INA Digital & Dana Insentif Fiskal (DIF)**. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **514-Pemda Digital-to-Fiscal Efficiency Frontier & INA Digital Consolidation Auditor**.
- **Tagline**: *"91,8% Pemda sudah berlabel 'Digital', tetapi PAD nasional masih mandek di 28–29%. FISKAL-GOV mengaudit efisiensi SPBE & IETPD terhadap potensi PAD di 514 kabupaten/kota — memisahkan digitalisasi produktif dari formalitas di atas kertas."*
- **Alur 4 Kata Kerja**: **Audit** (Skor Efisiensi DEA/SFA 514 Pemda) → **Deteksi** (4 Kuadran *Formalitas Digital* vs *Jebakan 3T*) → **Simulasi** (Penutupan *Digital Tax Gap* & Kelayakan DIF) → **Konsolidasi** (Rekomendasi Migrasi INA Digital & Ekspor Kertas Kerja).
- **Peran *Human-in-the-Loop***: Tim **KemenPANRB, DJPK Kemenkeu, Satgas P2DD BI, dan Bapenda/Diskominfo 514 Pemda** menggunakan hasil audit efisiensi untuk menentukan Pemda mana yang wajib konsolidasi aplikasi dan Pemda 3T mana yang butuh infrastruktur berbagi (*shared PDN/INA Digital*).

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - Integrasi `n = 514` Kab/Kota: **SPBE (KepmenPANRB 663/2024)** + **IETPD (P2DD/BI)** + **APBD/PAD/Pajak Daerah/TKD (DJPK SIKD)** + **PDRB Non-Migas/Non-Tambang (BPS)** *(krusial agar daerah kaya SDA tidak terdistorsi!)* + **IMDI & Ookla**.
   - **Stochastic Frontier Analysis (SFA) + Data Envelopment Analysis (DEA — *Output-Oriented VRS*)**: Mengestimasi *batas efisiensi PAD potensial* pada setiap tingkat PDRB Non-Migas, populasi, dan kematangan digital → menghasilkan **Skor Efisiensi (0–100%)** dan ***Digital Tax Gap* (Rp Miliar)** + **3 Pemda *Peer* Acuan Terdekat** yang telah mencapai efisiensi tinggi dengan struktur ekonomi serupa!
   - **PLS-SEM / Spatial Regression**: Menguji efek moderasi — membuktikan bahwa SPBE/IETPD baru maksimal mendongkrak PAD bila ditopang literasi warga (IMDI) & jaringan riil (Ookla).
   - **Isolation Forest + 4-Kuadran Tipologi**: Memisahkan `GOVTECH_PRODUKTIF`, `FORMALITAS_DIGITAL`, `POTENSI_TERPENDAM`, dan `JEBAKAN_FISKAL_3T`.

#### D. Peta Layar & Scope Prototipe Full-Digital (P0 / P1 / P2)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Split View: Peta 514 Pemda + *Efficiency Frontier Plot* (*Hero View*)** | Sisi kiri: Peta 514 Kab/Kota berkode 4 kuadran efisiensi; Sisi kanan: Scatter interaktif **Kematangan Digital (SPBE/IETPD)** vs **Skor Efisiensi PAD (DEA/SFA)** — klik titik di grafik otomatis menyorot wilayah di peta (dan sebaliknya!). |
| **P0** | **2. Kartu Audit Pemda, *Peer Benchmark* & *"Buka Hitungannya"*** | Klik 1 Pemda → tampil: (a) Skor Efisiensi DEA/SFA & Estimasi ***Digital Tax Gap* (Rp Miliar)**, (b) Profil 4 Domain SPBE + IETPD + Rasio Kemandirian PAD/TKD, (c) **3 Pemda *Peer* Terbaik** ("Pemda setara PDRB Non-Migas yang PAD-nya jauh lebih efisien"), (d) Modal ***"Buka Hitungannya"*** (bobot DEA, koefisien SFA, dan kontrol Non-Migas). |
| **P0** | **3. Simulator Kemandirian Fiskal & Konsolidasi INA Digital** | Pilih 1 Pemda atau 1 Provinsi → geser **Target Penutupan *Efficiency Gap* (25% / 50% / 75%)** & **Estimasi Penghematan Silo Aplikasi (`[ASUMSI BENCHMARK — EDITABLE]`)**. Output: proyeksi kenaikan Rasio Kemandirian Fiskal (PAD/APBD), pengurangan ketergantungan TKD, dan indikator proksi kelayakan **Dana Insentif Fiskal (DIF)**. |
| **P1** | **4. Panel *Robustness Check* (SFA vs DEA), *Data Trust* & *Native Export*** | Menampilkan korelasi peringkat *Spearman* SFA vs DEA, uji sensitivitas Non-Migas, pengakuan batasan endogenitas, serta tombol **Unduh "Kertas Kerja Audit Efisiensi Digital-Fiskal Pemda (.csv/.pdf)"**. |
| **P2** | **5. Mode Afirmasi 3T (*Shared Infrastructure Priority*)** | Filter khusus klaster Nusampapua/3T yang meranking Pemda prioritas penerima layanan *shared PDN / INA Digital* gratis agar tidak terbebani biaya bangun aplikasi & CSIRT mandiri. |
| **Dipotong** | Sistem e-Budgeting / perpajakan operasional, integrasi API SIPD Kemendagri, audit korupsi transaksional. | Menjaga fokus penuh pada *Decision Support* berbasis data publik resmi. |

#### E. Momen Demo 60 Detik (Final UGM & Screenshot A3)
> *"Lihat dua kabupaten ini di Frontier Plot: keduanya punya PDRB Non-Migas dan skor SPBE/IETPD yang hampir kembar — sama-sama berlabel 'Digital'. Tapi Kabupaten A mencapai efisiensi PAD 89%, sedangkan Kabupaten B hanya 42% dengan potensi *Digital Tax Gap* ratusan miliar rupiah — inilah **Digitalisasi Formalitas**. Klik 'Peer Benchmark': sistem menunjuk langsung kabupaten setara yang bisa ditiru praktiknya, lalu geser Simulator untuk melihat kenaikan kemandirian PAD tanpa menaikkan tarif pajak."*

---

### TOPIK #5 · ***TALENTA-SHIELD ATLAS***
> **Masalah Inti**: *Jebakan Ganda Pasar Kerja Era AI* — Indonesia defisit **3 juta talenta digital menuju 2030** (kebutuhan 9 juta vs pasokan formal ~6 juta), tetapi **21,7% pekerja terpapar GenAI** (dominan staf administrasi/perempuan — ILO) bersamaan dengan **19,44% pemuda NEET** (Sulut 29,52%, Maluku 28,49% vs Bali 5,33%).

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **SIAPkerja (Kemnaker) & Portal DTS (Komdigi)** | Katalog pelatihan & sertifikasi digital berskala nasional | Bersifat *pull-based* (menunggu warga mendaftar sendiri); tidak memetakan mana provinsi yang butuh *reskilling pekerja perempuan terpapar GenAI* vs mana yang butuh *inklusi vokasi pemuda NEET luar Jawa*. |
| **Laporan Global AI Exposure (ILO / WEF)** | Metodologi ilmiah bobot paparan GenAI per kelompok pekerjaan | Berhenti di angka agregat nasional (21,7%); belum diturunkan ke peta **38 provinsi × gender** di Indonesia dan belum terhubung ke kuota pelatihan DTS/BLK maupun peta transisi skill lokal. |
| **Celah yang Diselesaikan *TALENTA-SHIELD*** | Menurunkan **ILO GenAI Exposure ke 38 Provinsi × Gender (Sakernas)**, menyilangkannya dengan **Youth NEET & IMDI Pekerjaan**, lalu menghubungkannya ke **Simulator Alokasi Kuota DTS/BLK & Peta Jalur Transisi Skill SKKNI**. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **AI Workforce Disruption & Gender-Inclusive NEET Reskilling Allocator**.
- **Tagline**: *"Indonesia defisit 3 juta talenta digital, tetapi pekerja perempuan terancam GenAI sementara 19,44% pemuda NEET tertinggal di luar sistem. TALENTA-SHIELD memetakan dua guncangan itu per provinsi dan mengarahkan setiap kursi pelatihan ke jalur transisi skill yang paling realistis."*
- **Alur 4 Kata Kerja**: **Petakan** (Peta Bivariat 38 Prov AI Risk × NEET × Gender) → **Diagnosa** (Profil Sektor & Kesenjangan Gender) → **Simulasi** (Alokasi Kuota Kursi DTS/BLK) → **Pandu** (Jalur Transisi Skill *Adjacent* SKKNI/DTS).
- **Peran *Human-in-the-Loop***: Perencana **BPSDM Komdigi (DTS), Kemnaker (BLK), Disnaker Provinsi, dan Kampus Vokasi** menyusun kuota & kurikulum tahunan daerah; sistem memberi distribusi kursi optimal dan rekomendasi kurikulum transisi berbasis kemiripan kompetensi.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - **ILO Task-Weighted GenAI Exposure Index (38 Prov × Gender)**: Mengalikan bobot paparan GenAI resmi ILO per kelompok jabatan/sektor dengan komposisi pekerja **Sakernas BPS** menurut provinsi dan jenis kelamin → menghasilkan `genai_exposure_total`, `genai_exposure_female`, `gender_risk_gap`, serta *sensitivity interval* adopsi teknologi lokal (dimoderasi skor IMDI & infrastruktur).
   - **Bivariate Spatial Clustering (Ward / K-Means + Moran's I)**: Mengelompokkan 38 provinsi (plus sub-lapisan 514 kab/kota IMDI Pekerjaan × Literasi) ke 4 Zona Aksi: `AI_DISPLACEMENT_HUB`, `NEET_EXCLUSION_ZONE`, `DOUBLE_BURDEN_ZONE`, dan `RESILIENT_TRANSITION`.
   - **Skill-Adjacency Engine (TF-IDF / Cosine Similarity Matrix)**: Memetakan vektor kompetensi antara profesi rentan GenAI (mis. *Administrasi Kantor, Entri Data, Pembukuan Dasar, Layanan Pelanggan*) dengan kompetensi peran digital tangguh pada taksonomi **SKKNI & kurikulum DTS Komdigi** (*AI-Assisted Data Ops, Cloud Bookkeeping, Digital QA, No-Code Process Automation*) → menghasilkan **3 Jalur Transisi Terdekat** dengan jarak *skill gap* terpendek.
   - **Linear Quota Allocation Optimizer**: Mengoptimalkan sebaran kuota pelatihan DTS/BLK antarprovinsi di bawah target bobot proteksi gender & penurunan NEET.

#### D. Peta Layar & Scope Prototipe Full-Digital (P0 / P1 / P2)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta Bivariat 38 Provinsi (*Disrupsi Dua Kecepatan*) (*Hero View*)** | Peta bivariat **Indeks Paparan GenAI (ILO×Sakernas)** vs **Pemuda NEET (Sakernas)** dengan *toggle* tampilan **Peta Kesenjangan Risiko Gender (Perempuan vs Laki-laki)** + sub-layer 514 kab/kota IMDI Pekerjaan. |
| **P0** | **2. Diagnosa Provinsi & Profil Gender + *"Buka Hitungannya"*** | Klik provinsi mana pun → tampil: (a) *Butterfly Chart* Paparan GenAI Perempuan vs Laki-laki per sektor utama, (b) Kartu Pemuda NEET & IMDI Pilar Pekerjaan/Literasi, (c) Modal ***"Buka Hitungannya"*** (tabel bobot ILO × jumlah pekerja Sakernas + catatan rentang sensitivitas adopsi AI). |
| **P0** | **3. *Skill-Bridge Navigator* & Simulator Alokasi Kuota DTS/BLK** | Dua panel terintegrasi: **(a) Simulator Kuota**: geser total kursi pelatihan (100rb–500rb kursi) & bobot prioritas (*Proteksi Perempuan Terpapar AI* ↔ *Inklusi NEET Luar Jawa*) untuk membandingkan alokasi status quo vs optimal; **(b) *Skill-Bridge* (Diagram Sankey/Card)**: pilih profesi terpapar AI → lihat 3 peran digital tujuan dengan skor *Cosine Similarity* tertinggi & daftar modul DTS/SKKNI minimum! |
| **P1** | **4. Panel *Data Trust* (Catatan *Ecological Fallacy*) & *Native Export*** | Menjelaskan secara transparan bahwa indeks adalah *eksposur struktural tingkat wilayah (`[HASIL MODEL]`)* bukan prediksi PHK individu + tombol **Unduh "Matriks Usulan Kuota Pelatihan DTS/BLK & Kurikulum Provinsi (.csv/.pdf)"**. |
| **P2** | **5. Cek Profil Transisi Pribadi (3 Input Deterministik)** | Warga/mahasiswa memilih **Provinsi + Latar Belakang Bidang + Pendidikan** → langsung melihat konteks risiko wilayah & rekomendasi 3 jalur transisi skill SKKNI/DTS (0 LLM, 100% deterministik). |
| **Dipotong** | Job portal/lowongan kerja live, LMS video kursus, CV-reviewer berbasis LLM berbayar, akun pencari kerja. | Fokus tajam sebagai *Decision & Reskilling Planning Atlas*, bukan portal loker klise. |

#### E. Momen Demo 60 Detik (Final UGM & Screenshot A3)
> *"Indonesia tidak menghadapi satu krisis kerja era AI — melainkan dua guncangan yang berbeda. Lihat peta bivariat TALENTA-SHIELD: **DKI Jakarta** menyala merah pada paparan GenAI pekerja administrasi perempuan, sementara **Sulawesi Utara (29,52%) & Maluku (28,49%)** menyala pada pemuda NEET yang tertinggal di luar jalur pelatihan. Pelatihan seragam pasti meleset. Klik 'Staf Administrasi' di Skill-Bridge: matriks kemiripan SKKNI kami langsung menunjuk 3 peran digital dengan gap belajar terpendek — lalu geser Simulator 200.000 kursi DTS untuk melihat realokasi presisi per provinsi."*

---

## 3. Matriks Perbandingan Build Prototipe (Estimasi Waktu, Stack & Risiko Teknis)

Untuk membantu tim memilih 1 topik final yang paling pas dengan kapasitas coding & batas waktu **Fase 2 (19–25 Desember 2026)**:

| Topik & Nama Prototipe | Stack Teknis Rekomendasi (100% Statis · Gratis di Vercel) | Estimasi Build (2–3 Orang) | Kesulitan Data Prep | Kekuatan *Wow Factor* Saat Demo Live Final UGM |
| :--- | :--- | :---: | :---: | :--- |
| **#1 · *SINYAL-BIJAK ATLAS*** | Python (`geopandas`, `pyarrow`, `libpysal`, `xgboost`, `shap`, `pulp`) → Static JSON → **Next.js + MapLibre/Leaflet + Recharts** | **5–6 hari** | Menengah *(spatial join Parquet Ookla 610m ke 514 kab)* | ⭐⭐⭐⭐⭐ — Peta bivariat 514 kab/kota + Simulator IKK (*Menara vs Pelatihan*) sangat tajam & sulit dibantah juri Statistika! |
| **#2 · *IMUN-FIN ATLAS*** | Python (`statsmodels`, `scikit-learn`, `xgboost`, `shap`) → Static JSON → **Next.js + Leaflet/D3 + Recharts** | **4–5 hari** | Rendah–Menengah *(agregasi bulanan Excel OJK 38 prov)* | ⭐⭐⭐⭐⭐ — ***Time-Machine Scrubber*** yang memutar ulang TWP90 jebol 5% adalah momen demo paling dramatis & emosional! |
| **#3 · *SEHAT-SINYAL ATLAS*** | Python (`geopandas`, `rasterstats` WorldPop, `pulp`) → Static JSON → **Next.js + MapLibre GL + Recharts** | **6–7 hari** | Menengah–Tinggi *(raster WorldPop + verifikasi OSM vs Kemenkes)* | ⭐⭐⭐⭐⭐ — Visual geospasial paling *Blue Ocean* & Simulator **Fiber vs Starlink** sangat memikat secara teknis & kemanusiaan! |
| **#4 · *FISKAL-GOV ATLAS*** | Python (`scipy`/`pyDEA`/`statsmodels` SFA, `semopy`/`scikit-learn`) → Static JSON → **Next.js + Leaflet + Plotly/Recharts** | **5–6 hari** | Menengah *(parsing tabel PDF KepmenPANRB SPBE 514 kab + join DJPK)* | ⭐⭐⭐⭐☆ — *Linked Brush* Peta 514 Pemda ↔ Kurva Frontier DEA/SFA & *Peer Benchmark* paling memanjakan juri ekonometrika/OR! |
| **#5 · *TALENTA-SHIELD ATLAS*** | Python (`pandas`, `scikit-learn` TF-IDF/Cosine, `scipy` linprog) → Static JSON → **Next.js + Leaflet + D3 Sankey/Recharts** | **4–5 hari** | Rendah–Menengah *(mapping sektor Sakernas 38 prov × bobot ILO + matriks SKKNI)* | ⭐⭐⭐⭐☆ — Peta risiko gender era AI + ***Skill-Bridge Sankey*** sangat intuitif & relevan bagi audiens mahasiswa/Gen-Z! |

---

## 4. Saran Penguncian Akhir (*Next Step*)

1. **Paling Cepat Dibangun + *Demo Moment* Paling Dramatis (4–5 hari)**: **#2 (*IMUN-FIN ATLAS*)** — karena *Time-Machine Replay* TWP90 2022–2026 langsung "menampar" perhatian juri dalam 10 detik dan data utamanya berupa tabel bulanan 38 provinsi (tidak perlu olah raster berat).
2. **Paling Solid di Kedalaman Spasial 514 Kab/Kota & Q&A Statistika UGM (5–6 hari)**: **#1 (*SINYAL-BIJAK ATLAS*)** — karena menggabungkan *big spatial data* (Ookla 610m) dengan seluruh 514 kab/kota IMDI 2025 + optimasi anggaran berbobot IKK.
3. **Jika Tim Punya Minat Kuat di GIS/Geospasial & Ingin 100% *Blue Ocean***: **#3 (*SEHAT-SINYAL ATLAS*)**.
