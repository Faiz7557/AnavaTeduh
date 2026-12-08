# 07 · Blueprint Pengembangan Solusi & Prototipe *Full-Digital* (Top 5 *Social Inequality* — KIS ANAVA #21)

> **Lanjutan Langsung dari**: [06_DEEP_RESEARCH_TOP5_SOCIAL_INEQUALITY.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/06_DEEP_RESEARCH_TOP5_SOCIAL_INEQUALITY.md)  
> **Standar Desain Diadaptasi dari**: Audit langsung arsitektur pemenang Juara 1 di `ref-lomba` ([COMPFEST-18/docs/PITCH.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/ref-lomba/COMPFEST-18/docs/PITCH.md) *Deciqo* & [CALIBER-2026/final/docs/04_SCOPE_FINAL.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/ref-lomba/CALIBER-2026/final/docs/04_SCOPE_FINAL.md) *PartPulse*), serta [02_pelajaran_sharing_session.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/02_pelajaran_sharing_session.md), [03_pola_juara_repo.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/03_pola_juara_repo.md), dan [04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md](file:///C:/Uner/Lomba/Anava%20UGM/2026/Knowledge%20Base/04_MASTER_STRATEGI_DAN_REFERENSI_KIS_ANAVA_21.md).

---

## 1. Standar Arsitektur "Prototipe Juara" (*Champs-Grade Full-Digital Standard*)

Agar prototipe web/dashboard subtema ***Social Inequality*** benar-benar menyelesaikan masalah secara konkret (bukan sekadar gambar HP kosong atau *dashboard* deskriptif pasif) sekaligus **layak dibangun dalam 4–6 hari** oleh tim 2–3 orang pada Fase 2 (19–25 Desember 2026), seluruh kelima blueprint di bawah mengunci **6 invarian arsitektur wajib**:

1. **Menutup Celah "Dari Laporan Silo ke Keputusan Alokasi"** (*Deciqo/PlantPulse Principle*): Portal resmi pemerintah (Rapor Pendidikan, SIKD DJPK, Sismonev DJSN, SISDMK Kemenkes, BPS) sudah sangat kuat untuk **pelaporan deskriptif per lembaga**, tetapi berhenti sebelum tahap **fusi lintas-instansi, normalisasi biaya wilayah (IKK), dan simulasi keputusan alokasi**. Di celah presisi itulah prototipe kita masuk.
2. **1 Hero · 1 Kalimat (3 Klaim 20-Detik) · Alur ≤ 4 Kata Kerja**: Seluruh pemodelan berat (LISA, DEA/SFA, 2SFCA, MCLP, Panel FE, GMM/BIC, GWR, XGBoost-SHAP, Linear Programming) bekerja sebagai mesin di balik **satu layar keputusan utama (*Hero*)**—bukan aplikasi palugada 5-in-1 dan **bukan chatbot AI generik**.
3. **100% Deterministik & *Zero-Friction Static Deployment***:
   - **Offline Data & AI Engine (Python/R)**: Seluruh olah data spasial, pemodelan statistik/ML, validasi silang, dan kurva optimasi dihitung *offline*, diaudit ke `CLAIMS_REGISTER.md`, lalu diekspor ke JSON ringan (`< 2–3 MB`) + TopoJSON *simplified* (`< 800 KB`).
   - **Frontend Web App Statis (Next.js / Vite + React + TypeScript + Tailwind + MapLibre/Leaflet + ECharts/Recharts)**: Di-deploy gratis di **Vercel / GitHub Pages**, **tanpa login, tanpa database server, tanpa API key berbayar**, dan terbuka **< 2 detik di HP juri** saat memindai **QR Code pada Infografis A3**!
4. **Tiga Lapis Pembeda Kelas Juara (Yang Selalu Kosong pada Tim Lain)**:
   - **Layar "Aha! 5 Detik" (*Visual Contrast Toggle / Split-Curtain*)**: Satu klik/geser yang seketika membongkar paradoks data di peta Indonesia (*Belanja Nominal vs Riil IKK*; *98% Kartu JKN vs Gurun Dokter 2SFCA*; *94% Akses Layak vs 10,3% Sanitasi Aman*).
   - **Drawer *"Buka Hitungannya"*** *(pola Juara 1 COMPFEST 18)*: Klik angka skor/wilayah mana pun → sistem membuka data mentah resmi + sumber + rumus + langkah perkalian deterministik sehingga dosen Statistika FMIPA UGM bisa mengecek ulang dengan kalkulator.
   - ***Quality Gate / Abstain Rule* + CI 95%**: Menandai jujur ketidakpastian estimasi (**CI 95%**), wilayah pemekaran Papua, koefisien lokal yang tidak signifikan secara statistik, serta memisahkan tag **`[DATA RESMI]`**, **`[HASIL MODEL]`**, dan **`[SIMULASI/ASUMSI — EDITABLE]`**.
5. ***Last-Mile Native Policy Export*** *(pola Juara 1 CALIBER 2026)*: Tombol 1-klik mencetak/mengunduh **Nota Kebijakan 1 Halaman (PDF/Print-Ready & CSV)** dalam format yang menempel langsung pada dokumen birokrasi target (Nota PBD/DAK Pendidikan, Nota Penempatan DTPK Perpres 81/2025, Matriks Program BLK/Vokasi, Nota Bauran BSPS–FLPP KemenPKP, Nota Prioritas Pokja PPAS).
6. **Disiplin Scope P0 / P1 / P2 + Daftar "Sengaja Dipotong"**: Fitur inti (*P0*) harus hidup pada hari ke-3, fitur pembeda (*P1*) rampung sebelum *feature freeze* hari ke-5/6, dan menolak tegas fitur pemakan waktu tanpa nilai tambah.

---

## 2. Blueprint Solusi & Prototipe Mendalam per Topik

---

### TOPIK #1 · ***ASIMETRI*** — *Asymmetric Education Equity & Budget Simulator*

> **Masalah Inti**: *Paradoks 20% Anggaran Pendidikan vs Learning Poverty* — APBN Pendidikan 2026 mencapai **Rp757,8–769,1 T** (TKD Rp264,62 T), tetapi **hanya 39,68% ruang kelas SD dalam kondisi baik (10,81% rusak berat; Sulbar 21,35%)**, dan skor literasi-numerasi Rapor Pendidikan 2024–2025 timpang tajam antara **>70% di Jawa/kota** vs **<40% (zona merah) di puluhan kabupaten 3T**.  
> **Jangkar Regulasi Nyata**: **UUD 1945 Pasal 31(4)** × **UU No. 1 Tahun 2022 (HKPD)** × **Kebijakan Perencanaan Berbasis Data (PBD) & Rapor Pendidikan Publik (Kemendikdasmen)** × **Formula BOSP Afirmasi/Kinerja & DAK Fisik Pendidikan (DJPK/KRISNA)**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Platform Rapor Pendidikan (Kemendikdasmen)** | Menampilkan skor resmi literasi, numerasi, karakter, & iklim keamanan per pemda/sekolah. | **Buta fiskal & biaya wilayah**: berhenti pada rapor mutu internal; tidak menghubungkan skor belajar dengan realisasi APBD/DAK maupun kemahalan konstruksi (**IKK BPS**). |
| **Portal SIKD APBD (DJPK Kemenkeu)** | Rinci mencatat realisasi belanja fungsi pendidikan 20% dan TKD di 514 kab/kota. | **Buta *learning outcome***: tidak menunjukkan apakah belanja besar menghasilkan peningkatan kompetensi belajar atau habis di belanja rutin tanpa efisiensi. |
| **LLM Umum (ChatGPT, dll.)** | Mampu merangkum ide perbaikan pendidikan secara normatif. | Tidak mampu menjalankan optimasi alokasi 514 kab/kota terkoreksi IKK dan angkanya tidak deterministik (*tidak bisa diaudit ulang*). |
| **Celah yang Diselesaikan *ASIMETRI*** | Menyatukan **Rapor Pendidikan 2025 + APBD DJPK + IKK BPS 2025 + Dapodik/NPD + Kemiskinan BPS** menjadi **Auditor Efisiensi Belanja & Simulator Alokasi Dana Pendidikan Asimetris 514 Kab/Kota**. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **514-District Real Education Efficiency Auditor & Asymmetric DAK/BOSP Simulator**.
- **Tagline (1 Kalimat, 3 Klaim 20-Detik)**: *"ASIMETRI mengaudit efisiensi belanja pendidikan 514 kabupaten/kota setelah dikoreksi kemahalan konstruksi, membongkar akar masalah literasi-numerasi lokal, dan menyimulasikan alokasi dana afirmasi asimetris—dengan setiap angkanya bisa dihitung ulang."*
- **Alur 4 Kata Kerja**: **`Diagnose`** (Peta LISA & 4-Kuadran Efisiensi + Toggle Nominal vs IKK) → **`Decompose`** (SHAP Lokal + *Positive Deviant Peer* + *"Buka Hitungannya"*) → **`Simulate`** (Optimizer Dana Afirmasi Asimetris vs Seragam) → **`Audit`** (Ekspor Nota PBD/DAK & Model Card).
- **Peran *Human-in-the-Loop***: Perencana **Bappeda, Dinas Pendidikan 514 Kab/Kota, Kemendikdasmen, dan DJPK Kemenkeu** tetap memegang keputusan akhir RKAS/DAK; sistem menyediakan bukti kuantitatif mana daerah yang butuh *reformasi efisiensi belanja* vs mana yang butuh *tambahan dana afirmasi asimetris*.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - Integrasi `n = 514` Kab/Kota via `master_wilayah_514.csv`: Rapor Pendidikan (`S-6`) + Belanja Fungsi Pendidikan DJPK (`U-7`) + IKK 2025 (`U-8`) + Ruang Kelas Rusak & Rasio Guru NPD/BPS (`S-7`) + Kemiskinan $P_1$ (`U-5`) + IMDI (`D-1`).
   - **Deflasi Belanja Riil**: $\text{Belanja Riil per Siswa}_i = \text{Belanja Nominal}_i / (\text{Siswa}_i \times (\text{IKK}_i / 100))$.
   - **Spatial Autocorrelation & Efficiency Frontier**: *Moran's I / LISA* (`libpysal/esda`) untuk klaster *Cold-Spot*, diikuti **Bootstrap DEA (*Output-Oriented VRS*)** dan validasi silang **Stochastic Frontier Analysis (SFA)** untuk menghasilkan skor efisiensi (0–100%) dan **4 Kuadran Kebijakan** (*Efisien, Inefisien/Bocor Rutin, Defisit Afirmatif Riil, Positive Deviant*).
   - **Explainable ML**: **LightGBM + SHAP** dengan ***5-Fold Spatial Block CV*** (bebas *spatial leakage*) untuk menghasilkan koefisien kontribusi faktor lokal per kab/kota serta mencari **1 *Positive Deviant Peer*** (kabupaten dengan kemiskinan & IKK setara yang skor literasinya jauh lebih tinggi).
   - **Optimizer Pre-Compute + Client-Side Solver**: Menyimpan parameter elastisitas (beserta **CI 95%**) dan kurva optimasi alokasi asimetris (`PuLP`) ke `asimetri_514.json` + `indo_514.topojson`.
2. **Client-Side Deterministic Engine**: Menghitung ulang kuadran saat toggle IKK ditekan (<10 ms) dan memecahkan alokasi *what-if* di browser (<50 ms) saat slider dana digeser.

#### D. Peta Layar & Scope Prototipe *Full-Digital* (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Split View: Peta LISA 514 Kab/Kota + Kuadran Efisiensi DEA (*Hero View*)** | Sisi kiri: Peta 514 kab/kota berkode zona merah (<40%) & LISA *Cold-Spot*; Sisi kanan: *Scatter Plot* 4 Kuadran (**Belanja/Siswa vs Skor Literasi-Numerasi + Garis Frontier DEA**). Dilengkapi tombol **Toggle Momen 5-Detik: `Belanja Nominal (Rp)` ↔ `Belanja Riil Terkoreksi IKK`** yang seketika menggeser posisi daerah 3T/Papua ke kuadran *Defisit Riil*! |
| **P0** | **2. Kartu Bedah Kabupaten, SHAP Lokal & *"Buka Hitungannya"*** | Klik 1 dari 514 kab/kota → tampil: (a) Skor Efisiensi DEA & Kuadran, (b) **SHAP Waterfall** akar masalah lokal (*% ruang kelas rusak berat, rasio guru, kemiskinan $P_1$, IMDI, belanja riil*), (c) **Kartu *Positive Deviant Peer*** ("Rujukan Praktik Baik Daerah Setara"), (d) Modal ***"Buka Hitungannya"*** (angka mentah, rumus deflasi IKK, dan lencana *Quality Gate* untuk wilayah pemekaran/outlier). |
| **P0** | **3. Simulator Alokasi Dana Afirmasi Asimetris** | 3 slider: **Tambahan Pagu DAK/BOSP (Rp1 T – Rp15 T)**, **Mode Alokasi (`Seragam per Siswa` vs `Asimetris Optimal Terkoreksi IKK`)**, dan **Bauran Intervensi (`Rehab Kelas` / `Pelatihan Guru` / `Afirmasi Siswa Miskin`)**. Output langsung: penurunan **Indeks Gini Skor Literasi Nasional**, jumlah kabupaten keluar dari **Zona Merah (<40%)**, rentang **CI 95%**, serta Top 20 Kab/Kota Prioritas. |
| **P1** | **4. Panel *Data Trust*, Validasi Model & *Last-Mile Native Export*** | Menampilkan perbandingan *5-Fold Spatial CV* vs *Random CV*, *Spearman correlation* DEA vs SFA, pengakuan jujur batas asosiatif vs kausal, serta tombol 1-klik **Cetak/Unduh "Nota Ringkas PBD & Usulan Afirmasi DAK Pendidikan (.pdf/.csv)"**. |
| **P2** | **5. Komparator 2 Kabupaten + Deep-Link URL** | Bandingkan 2 kabupaten berdampingan (mis. *Kab. Sleman vs Kab. Mamuju/Sulbar vs Kab. Nduga*) dengan tautan langsung (`?kab=7604`). |
| **Dipotong** | Portal absensi/nilai siswa individu, LMS belajar, chatbot konsultasi guru, login akun sekolah. | Menjaga fokus 100% sebagai *Data-Driven Fiscal & Equity Decision Engine* dan waktu build ≤ 5 hari. |

#### E. Integrasi Kanvas Infografis A3 & Momen Demo 60 Detik (Final FMIPA UGM)
- **Zona Bawah A3 (40%)**: Screenshot *Split-View* Peta LISA + Kuadran Efisiensi (menyoroti efek pergeseran IKK pada Papua/3T) + mini-panel perbandingan hasil *Alokasi Seragam vs Asimetris* + **QR Code "Coba ASIMETRI & Audit 514 Kab/Kota"**.
- **Naskah Demo 60 Detik**: *"Anggaran pendidikan kita tembus Rp758 triliun di 2026, tapi di Rapor Pendidikan puluhan kabupaten 3T masih di zona merah <40% dan 1 dari 10 ruang kelas SD rusak berat. Lihat peta ASIMETRI: pada mode belanja nominal, kabupaten di Papua terlihat sudah berbelanja besar. Sekarang klik toggle **Koreksi IKK**—seketika posisinya jatuh ke kuadran Defisit Riil karena biaya konstruksi 3× Surabaya. Klik kabupaten ini: SHAP membongkar pemicunya adalah kelas rusak dan rasio guru, dan di 'Buka Hitungannya' juri bisa cek sendiri pembagian IKK-nya. Geser slider dana Rp5 triliun: alokasi asimetris mengeluarkan lebih banyak kabupaten dari zona merah dibanding bagi rata."*

---

### TOPIK #2 · ***KARTU-ADIL*** — *JKN Equity & Healthcare Desert Allocation Simulator*

> **Masalah Inti**: *Paradoks UHC JKN >98% vs Subsidi Silang Terbalik & Healthcare Desert 3T* — Kepesertaan JKN mencapai **~97–98%** (PBI APBN **96,8 juta jiwa / Rp48–49 T per tahun**), rasio klaim DJS Kesehatan menembus **106%–110%+** dengan beban penyakit katastropik melompat melewati **Rp50 T (2025)**, sementara **~350–400+ Puskesmas tidak punya dokter umum** dan **>59% dokter spesialis menumpuk di Jawa/kota besar**.  
> **Jangkar Regulasi Nyata**: **Perpres No. 81 Tahun 2025** (*Tunjangan Khusus Dokter Spesialis DTPK/3T ~Rp30 jt/bln*) × **UU No. 17 Tahun 2023 tentang Kesehatan** (*PPDS Berbasis RS / Hospital-Based*) × **Monitoring Sismonev DJSN & Transisi KRIS/i-DRG**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Sismonev DJSN** (`sismonev.djsn.go.id`) | Sangat transparan melaporkan kepesertaan PBI/PPU/PBPU, keaktifan, dan rasio klaim (>107%). | **Terputus dari suplai fisik & jarak spasial**: tidak menampilkan Puskesmas tanpa dokter, defisit 7 spesialis dasar RSUD, atau jarak populasi 3T ke FKRTL. |
| **SISDMK & Profil Kesehatan Kemenkes** | Mendata jumlah dokter umum, 7 spesialis dasar, tempat tidur, dan sebaran faskes. | **Tidak menautkan defisit nakes dengan ketimpangan arus pembiayaan JKN** (*inverse cross-subsidy* antara iuran PBI daerah 3T vs klaim katastropik kota besar). |
| **Peta GIS Faskes Statis** | Memperlihatkan titik lokasi RS dan Puskesmas. | Tidak menghitung *catchment population* terbobot jarak (**2SFCA**) dan tidak punya **Location-Allocation Optimizer (MCLP)** untuk memaksimalkan dampak penempatan insentif Perpres 81/2025. |
| **Celah yang Diselesaikan *KARTU-ADIL*** | Mengintegrasikan **Sismonev DJSN + Kemenkes SISDMK/Profil Kesehatan + OSM Faskes + WorldPop 1km + IKK** untuk memetakan *Healthcare Desert* dan mengoptimalkan penempatan nakes 3T. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **JKN Healthcare-Desert Mapper & Perpres 81/2025 Specialist Placement Optimizer**.
- **Tagline (1 Kalimat, 3 Klaim 20-Detik)**: *"KARTU-ADIL membongkar jurang antara 98% kepemilikan kartu JKN dan ketersediaan dokter/RS, mengukur arus subsidi silang terbalik antarwilayah, lalu mengoptimalkan penempatan dokter spesialis & puskesmas untuk memaksimalkan warga PBI 3T yang terbebas dari Healthcare Desert."*
- **Alur 4 Kata Kerja**: **`Map`** (Peta Tirai *98% Kartu* vs *Gurun Dokter 2SFCA*) → **`Reveal`** (Kurva Konsentrasi & Audit *Inverse Cross-Subsidy*) → **`Optimize`** (Simulator MCLP Paket Spesialis Perpres 81/2025 & Dokter Puskesmas) → **`Audit`** (*Buka Hitungannya* & Ekspor Nota DTPK).
- **Peran *Human-in-the-Loop***: Perencana **Kemenkes (Ditjen Nakes), DJSN, BPJS Kesehatan, dan Dinkes Provinsi DTPK** memverifikasi kesiapan infrastruktur RSUD/keamanan lokal; sistem memberi peta objektif titik penempatan dengan *coverage-per-rupiah* tertinggi.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - **2SFCA (*Two-Step Floating Catchment Area*) Spasial**: Menggabungkan titik koordinat RS/Puskesmas (OSM/HDX, diaudit terhadap total resmi Kemenkes) dan populasi grid **WorldPop 1km** dengan fungsi peluruhan jarak (*distance decay*) + **faktor impedansi kepulauan** untuk menghasilkan skor aksesibilitas fisik tiap kabupaten/kota (*Healthcare Desert Score*).
   - **Concentration Curve & Structural Gap Regression**: Menghitung **Indeks Konsentrasi ($C$)** rasio dokter spesialis & utilisasi rujukan terhadap porsi peserta PBI lintas 38 provinsi (Sismonev DJSN + Kemenkes), serta menguji kontribusi defisit *supply-side* lewat regresi spasial.
   - **MCLP (*Maximal Covering Location Problem* via `PuLP`)**: Menyelesaikan optimasi penempatan $k$ paket dokter spesialis (PPDS Berbasis RS / Perpres 81/2025 Rp30 jt/bln) dan $m$ dokter umum pengisi Puskesmas kosong pada grid skenario anggaran (`k = 20..300`, `m = 50..400`) untuk memaksimalkan tambahan populasi PBI 3T yang masuk jangkauan layanan → diekspor ke `kartu_adil.json`.
2. **Client-Side Deterministic Engine**: Menggerakkan tirai peta *Split-Curtain*, kurva konsentrasi interaktif, dan simulasi MCLP + kalkulasi total anggaran tunjangan Perpres 81/2025 (terkoreksi IKK untuk sarana pendukung) secara instan di browser.

#### D. Peta Layar & Scope Prototipe *Full-Digital* (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta Tirai *"Kartu vs Dokter"* (*Hero View*)** | **Split-Curtain Map Indonesia**: Geser tirai kiri = *Cakupan Kepesertaan JKN (%)* (hampir seluruh Indonesia hijau >95%); Geser tirai kanan = *Indeks Aksesibilitas 2SFCA* (Jawa hijau pekat, sementara Papua–Maluku–NTT–perbatasan Kalimantan merah menyala!). Toggle layer titik klaster **Puskesmas Tanpa Dokter** & **RSUD Defisit 7 Spesialis Dasar**. |
| **P0** | **2. Meteran *"Subsidi Silang Terbalik"* & *"Buka Hitungannya"*** | Menampilkan **Kurva Konsentrasi (*Concentration Curve*)** PBI vs Suplai Dokter/Utilisasi Rujukan + *Dumbbell Chart* perbandingan Top 5 Provinsi Surplus Layanan vs Bottom 5 Provinsi *Healthcare Desert* + Modal ***"Buka Hitungannya"*** (rumus 2SFCA, rumus *Concentration Index*, data mentah DJSN & Kemenkes, plus lencana *Quality Gate* wilayah kepulauan). |
| **P0** | **3. Optimizer Penempatan Nakes Perpres 81/2025 (MCLP)** | 3 tuas: **Paket Dokter Spesialis DTPK (`20–300 paket`, acuan Rp30 jt/bln)**, **Pengisian Puskesmas Tanpa Dokter (`50–400 unit`)**, dan **Toggle *Hub Rujukan Kepulauan / RS Kapal***. Output langsung: **Alokasi Merata vs Optimal MCLP** → tambahan ratusan ribu peserta PBI 3T keluar dari *Healthcare Desert*, penurunan *Concentration Index*, estimasi pagu tunjangan tahunan, dan daftar kabupaten/RSUD prioritas! |
| **P1** | **4. Panel *Data Trust* (Audit Agregat vs Mikrodata) & *Native Export*** | Menjelaskan jujur bahwa data berasal dari agregat publik DJSN/Kemenkes & koordinat OSM (bukan rekam medis individu), menampilkan audit cakupan OSM vs total faskes Kemenkes, dan tombol **Unduh "Nota Prioritas Penempatan Nakes DTPK & Pemerataan JKN (.pdf/.csv)"**. |
| **P2** | **5. Simulasi Beban Katastropik & Efek Penguatan FKTP** | Panel skenario sensitivitas yang memperlihatkan ilustrasi penghematan rujukan apabila kasus kronis tertangani lebih dini di FKTP (berlabel tegas `[ASUMSI LITERATUR — EDITABLE]`). |
| **Dipotong** | Aplikasi pendaftaran antrean BPJS, telekonsultasi pasien, klaim e-Klaim/i-DRG operasional, data rekam medis individu. | Bebas isu privasi medis & tetap fokus 100% pada **keadilan struktural pembiayaan & suplai JKN**. |

#### E. Integrasi Kanvas Infografis A3 & Momen Demo 60 Detik (Final FMIPA UGM)
- **Zona Bawah A3 (40%)**: Screenshot 2 peta kontras berdampingan (*"98% Punya Kartu JKN"* vs *"Zona Gurun Dokter 2SFCA"*) + Kurva Konsentrasi *Inverse Cross-Subsidy* + kartu hasil optimasi MCLP + **QR Code "Live KARTU-ADIL & Audit Data"**.
- **Naskah Demo 60 Detik**: *"Indonesia membayar Rp48–49 triliun/tahun untuk 96,8 juta peserta PBI, tapi rasio klaim JKN jebol >107% karena klaim katastropik menembus Rp50 triliun di kota besar. Sekarang geser tirai di KARTU-ADIL: sisi kiri 98% hijau punya kartu; sisi kanan, Papua, Maluku, dan NTT langsung merah karena >59% spesialis menumpuk di Jawa dan hampir 400 Puskesmas tanpa dokter. Lihat Kurva Konsentrasi kami yang membuktikan subsidi silang terbalik itu. Lalu jalankan Optimizer MCLP untuk 100 paket dokter spesialis Perpres 81/2025: penempatan optimal membebaskan jauh lebih banyak warga PBI 3T dibanding pembagian merata."*

---

### TOPIK #3 · ***NEET-ATLAS*** — *Youth NEET Archetype & Targeted Intervention Planner*

> **Masalah Inti**: *Bonus Demografi yang Terjebak* — **19,44% pemuda usia 15–24 (~8,6 juta jiwa di 2025)** berstatus NEET dengan ketimpangan **>24 poin antarprovinsi** (**Sulut 29,52%, Maluku 28,49%, Papua 26,34%** vs **Bali 5,33%, DIY 11,25%**), sementara **TPT tamatan SMK tertinggi nasional (8,63%)** dan **perempuan muda mendominasi NEET (>60% di banyak daerah)** akibat *unpaid care work* & kantong perkawinan anak (4,56% nasional).  
> **Jangkar Regulasi Nyata**: **Perpres No. 68 Tahun 2022** (*Revitalisasi Pendidikan Vokasi & Pelatihan Vokasi* — Tim Koordinasi Nasional Vokasi) × **RPJMN 2025–2029 (Perpres 12/2025)** × **Stranas Pencegahan Perkawinan Anak & SDGs 5.3.1 / 8.6.1**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Portal SIAPkerja / BLK (Kemnaker)** | Menyediakan pelatihan kerja dan informasi lowongan secara nasional. | **Resep seragam (*one-size-fits-all*)**: pelatihan *hard skill* generik tidak memecahkan akar NEET perempuan *inactive* (*care-economy trap* & perkawinan dini) dan sering tidak sinkron dengan struktur sektor PDRB lokal. |
| **Publikasi Sakernas & Statistik Pemuda BPS** | Sangat kredibel menyajikan angka NEET, TPT SMK, IKG, dan upah secara berkala. | **Terpisah antar-tabel**: belum mengelompokkan provinsi ke arketipe akar masalah yang jelas dan belum menghitung *opportunity cost* Bonus Demografi menuju 2030. |
| **Celah yang Diselesaikan *NEET-ATLAS*** | Mengubah 8,6 juta pemuda NEET dari angka monolitik menjadi **4 Arketipe Kebijakan Wilayah** berbasis panel data & *clustering* tervalidasi, plus **Simulator Penyelamatan Bonus Demografi 2030**. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **Youth NEET 4-Archetype Triager & 2030 Demographic-Dividend Simulator**.
- **Tagline (1 Kalimat, 3 Klaim 20-Detik)**: *"NEET-ATLAS mengklasifikasikan 8,6 juta pemuda NEET Indonesia ke dalam 4 arketipe akar masalah wilayah, memproyeksikan biaya hilangnya bonus demografi hingga 2030, dan mencocokkan paket intervensi vokasi serta care-economy yang tepat untuk setiap provinsi."*
- **Alur 4 Kata Kerja**: **`Classify`** (Peta 4 Arketipe NEET + Time-Lapse 2020–2025) → **`Deconstruct`** (Anatomi Gender vs SMK Mismatch + Radar Risiko) → **`Simulate`** (Proyeksi 2030 CI 95% & Valuasi Upah) → **`Match`** (Resep Program Presisi & Ekspor Rencana Aksi Disnaker).
- **Peran *Human-in-the-Loop***: Perencana **Disnaker 38 Provinsi, Tim Vokasi Daerah (Perpres 68/2022), Bappenas, dan Dinas PPPA** menyusun program tahunan; sistem menentukan bauran program paling cocok agar anggaran pelatihan tidak salah resep.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - Menyusun **data panel 2020–2025** (harmonisasi 34 provinsi untuk regresi panel + *cross-section* penuh 38 provinsi 2024–2025 + *drill-down* TPT 514 kab/kota): NEET (`S-8`) + TPT SMK/SMA & TPAK Gender (`U-6`) + IKG/IPG & Perkawinan Anak (`S-4, S-5`) + IMDI (`D-1`) + PDRB 17 Sektor & Upah (`U-3, S-12`).
   - **Panel Fixed/Random Effects (`statsmodels/linearmodels` + Uji Hausman)** & **$\beta/\sigma$-Convergence Test** → mengestimasi elastisitas determinan NEET dengan CI 95%.
   - **Gaussian Mixture Model (GMM) / K-Medoids** (pemilihan $k=4$ divalidasi **BIC & Silhouette Score**) → menghasilkan probabilitas keanggotaan 4 Arketipe: `CARE_ECONOMY_TRAP`, `SMK_SKILL_MISMATCH`, `ACCESS_DEFICIT_3T`, dan `HIGH_ABSORPTION_BENCHMARK`.
   - **ETS / SARIMA Forecasting dengan *Holdout Backtest 2024–2025*** → proyeksi 2026–2030 lengkap dengan **Prediction Interval 95%** → diekspor ke `neet_atlas.json`.
2. **Client-Side Deterministic Engine**: Menghitung pergeseran kurva proyeksi 2026–2030 dan estimasi penyelamatan output upah (`Jumlah Pemuda Keluar NEET × Median Upah Pemuda Sakernas Provinsi × Faktor Penyerapan [EDITABLE]`) secara instan.

#### D. Peta Layar & Scope Prototipe *Full-Digital* (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta 4 Arketipe NEET + *Time-Lapse 2020–2025* (*Hero View*)** | Peta 38 provinsi berwarna tegas per 4 Arketipe + *Time-Lapse Slider* 2020→2025 (menunjukkan konvergensi/divergensi spasial) + *drill-down* layer TPT 514 kab/kota & kartu KPI nasional (19,44% · 8,6 Juta · TPT SMK 8,63%). |
| **P0** | **2. Anatomi NEET Provinsi, Radar Risiko & *"Buka Hitungannya"*** | Klik provinsi mana pun (mis. *Sulut 29,52%* vs *Jabar* vs *Bali 5,33%*) → tampil: (a) Breakdown **Gender (Perempuan vs Laki-Laki) & Desa–Kota** + TPT menurut jenjang pendidikan (SMK tertinggi), (b) **Radar 5 Determinan** vs median nasional (*Perkawinan Anak, IKG, TPT SMK, IMDI Digital, Sektor Formal*), (c) Modal ***"Buka Hitungannya"*** (probabilitas klaster GMM, koefisien *Panel FE*, & catatan harmonisasi 34↔38 provinsi). |
| **P0** | **3. Simulator Bonus Demografi 2030 & Matriks Resep Kebijakan** | 3 slider spesifik arketipe: **(1) Penutupan *SMK–DUDIKA Mismatch* (revitalisasi BLK sesuai top-3 sektor PDRB lokal)**, **(2) Dukungan *Care-Economy* & Pencegahan Perkawinan Anak**, **(3) Akselerasi Keterampilan Digital (IMDI)**. Output: **Fan Chart Proyeksi NEET 2026–2030 (CI 95%)**, estimasi **Output Upah Pemuda Terselamatkan (Rp Triliun, `[SIMULASI/ASUMSI]`)**, dan **Kartu Resep Program Prioritas** (termasuk peringatan *"Kurangi porsi pelatihan generik"* di provinsi bertipe *Care-Trap*!). |
| **P1** | **4. Panel Validasi (*Backtest 2024–2025*, BIC/Silhouette, Hausman) & *Native Export*** | Transparansi penuh metrik akurasi peramalan (MAPE/RMSE), pemisahan definisi NEET vs TPT, serta tombol **Unduh "Matriks Rencana Aksi Vokasi & Pengurangan NEET Provinsi (.pdf/.csv)"**. |
| **P2** | **5. Komparator 2 Provinsi (*Sulut vs Bali Benchmark*)** | Tampilan berdampingan untuk membedah mengapa Bali (5,33%) & DIY (11,25%) jauh lebih menyerap pemuda dibanding provinsi sejenis. |
| **Dipotong** | Portal lowongan kerja live, tes minat bakat Gen-Z, chatbot karier AI, akun pencari kerja. | Tetap fokus sebagai *Policy Triage & Demographic Planning Atlas*, bukan *job board* klise. |

#### E. Integrasi Kanvas Infografis A3 & Momen Demo 60 Detik (Final FMIPA UGM)
- **Zona Bawah A3 (40%)**: Peta 4 Arketipe NEET Indonesia + 4 kartu mini "Satu Masalah, Empat Resep Berbeda" + *Fan Chart* Bonus Demografi 2030 + **QR Code "Buka NEET-ATLAS"**.
- **Naskah Demo 60 Detik**: *"8,6 juta anak muda Indonesia berstatus NEET, tapi melihat mereka sebagai satu kelompok adalah kesalahan kebijakan. Lihat peta NEET-ATLAS: Sulawesi Utara (29,52%) dan Maluku (28,49%) terpaut lebih dari 24 poin dari Bali (5,33%). Klik Sulawesi Utara lalu Jawa Barat—sistem GMM kami membongkar akarnya berbeda: di satu tempat dominan perempuan muda terjebak care-economy, di tempat lain dominan lulusan SMK dengan TPT 8,63% yang tak nyambung industri. Geser 3 tuas resep arketipe: lihat proyeksi 2030 turun beserta CI 95% dan estimasi nilai produktivitas bonus demografi yang terselamatkan."*

---

### TOPIK #4 · ***LAYAK-KOTA*** — *Missing Middle & Dual Housing Backlog Policy Simulator*

> **Masalah Inti**: *Paradoks Kemiskinan Turun Tapi Gini Naik + Dual Housing Backlog 27,3 Juta RT* — Data **BPS Maret 2026**: kemiskinan turun ke **8,07% (22,93 jt)**, namun **Rasio Gini naik ke 0,368** (**Perkotaan 0,387** vs Perdesaan 0,296; tertinggi **DKI 0,435, Jabar 0,413, DIY 0,411!**), **~10 juta kelas menengah turun kelas** (57 jt → 46–47 jt) ke sektor informal (~58–59%), sementara **Backlog 2 Kelayakan Huni (18,01 juta RT / 24,03%) hampir 2× lipat Backlog 1 Kepemilikan (9,29 juta RT / 12,39%)**.  
> **Jangkar Regulasi Nyata**: **Program Prioritas 3 Juta Rumah KemenPKP (PHTC 2025–2026)** × **Ekspansi Kuota KPR FLPP Bunga Tetap 5% (350.000–500.000 unit, inklusi pekerja informal)** × **Program BSPS (Bedah Rumah RTLH)**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Skema KPR Subsidi FLPP Konvensional** | Menawarkan bunga flat 5% jangka panjang untuk rumah pertama MBR. | **Eksklusi pekerja informal**: syarat slip gaji tetap & *credit scoring* formal mengunci mayoritas pekerja informal (~59%) dan *missing middle* di kota dengan harga tanah/IKK mahal. |
| **Fokus Pembangunan Unit Baru (Backlog 1)** | Menambah pasokan rumah baru bagi 9,29 juta RT yang belum punya rumah. | **Kurang proporsional terhadap Backlog 2 (18,01 juta RT!)**: keluarga yang sudah punya rumah namun tidak layak huni (sanitasi 86,73%, ketahanan bangunan/asbes 87,52%) dapat ditolong jauh lebih cepat dan hemat via BSPS terarah. |
| **Publikasi BPS Perumahan & Susenas** | Sumber paling kredibel untuk Gini, kemiskinan, dan 4 indikator rumah layak huni. | Belum terhubung ke kalkulator *affordability stress-test* pekerja informal dan optimizer bauran anggaran BSPS vs FLPP/Rusunawa antarprovinsi. |
| **Celah yang Diselesaikan *LAYAK-KOTA*** | Menyatukan **BPS Susenas Maret 2026 + Backlog 1 & 2 + Upah/Informal Sakernas + IKK + Inflasi Pangan** menjadi **Simulator Daya Cicil Pekerja Informal & Optimizer Bauran BSPS vs KPR Fleksibel**. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **Missing-Middle Housing Stress-Tester & BSPS-vs-FLPP Mix Optimizer**.
- **Tagline (1 Kalimat, 3 Klaim 20-Detik)**: *"LAYAK-KOTA memetakan tekanan 'missing middle' di balik kenaikan Gini 2026, memecah 27,3 juta rumah tangga backlog kepemilikan versus kelayakan huni, dan menguji daya cicil pekerja informal untuk mengoptimalkan bauran subsidi BSPS dan KPR fleksibel."*
- **Alur 4 Kata Kerja**: **`Detect`** (Peta Tekanan *Missing Middle* & Divergensi Kemiskinan–Gini 2026) → **`Split`** (Butterfly Backlog 1 vs Backlog 2 & X-Ray 4 Komponen Hunian) → **`Stress-Test`** (Daya Cicil Pekerja Informal vs Inflasi Pangan) → **`Mix`** (Optimizer Bauran BSPS vs FLPP/Rusunawa + Ekspor Nota).
- **Peran *Human-in-the-Loop***: Perencana **KemenPKP, BP Tapera, Bank Penyalur FLPP, dan Dinas PKP Daerah** menetapkan kuota tahunan daerah; sistem menyajikan pembagian porsi BSPS vs FLPP Mikro yang paling banyak mengeluarkan keluarga dari status *backlog*.

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - Integrasi data **BPS 2020–Maret 2026**: Gini Urban/Rural (`S-1`), Kemiskinan $P_0, P_1, P_2$ (`U-5`), Rumah Layak Huni 4 Komponen + Backlog 1 & 2 (`S-13`), Pekerja Informal & Upah/UMP (`U-6, S-12`), IKK 2025 (`U-8`), dan Inflasi *Volatile Food* (`F-12`).
   - **Indeks Tekanan *Missing Middle* (Entropy Weighting + validasi PCA)**: Menggabungkan Gini urban, % pekerja informal, rasio IKK/UMP, dan intensitas *dual backlog* di 38 provinsi (plus *drill-down* indikator kelayakan hunian & kemiskinan 514 kab/kota).
   - **Panel Quantile Regression**: Mengukur sensitivitas ketimpangan perkotaan dan beban kelayakan hunian terhadap upah riil dan inflasi pangan.
   - **Deterministic Affordability & Mix Engine**: Menyiapkan tabel parameter upah pekerja informal/formal per provinsi + biaya rumah subsidi & BSPS terkoreksi IKK → diekspor ke `layak_kota_2026.json`.
2. **Client-Side Deterministic Engine**: Menghitung real-time *Financing Gap* (batas 30% penghasilan vs cicilan bunga 5% FLPP / KPR Mikro setelah guncangan inflasi pangan) dan bauran optimal unit BSPS vs FLPP pada pagu anggaran pilihan pengguna.

#### D. Peta Layar & Scope Prototipe *Full-Digital* (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta Tekanan *Missing Middle* & Grafik Divergensi 2019–Mar 2026 (*Hero View*)** | Header grafik divergensi tajam (**Kemiskinan turun ke 8,07%** vs **Gini Perkotaan naik ke 0,387 & 10 Juta Kelas Menengah Turun Kelas**) di atas Peta 38 Provinsi **Indeks Tekanan *Missing Middle*** (menyoroti DKI 0,435, Jabar 0,413, **DIY 0,411**!). |
| **P0** | **2. Pemecah *Dual Backlog* & X-Ray 4 Komponen Hunian + *"Buka Hitungannya"*** | Klik provinsi → tampil: (a) **Butterfly Chart**: `Backlog 1 (Kepemilikan: 9,29 jt)` vs `Backlog 2 (Kelayakan: 18,01 jt)`, (b) **X-Ray 4 Komponen BPS** (*Sanitasi, Ketahanan Bangunan/Non-Asbes, Air Layak, Luas ≥7,2 m²*) menandai komponen fisik terparah di provinsi tsb, (c) Modal ***"Buka Hitungannya"*** (bobot Entropy/PCA, sumber BPS Mar 2026, & definisi resmi). |
| **P0** | **3. *Informal Affordability Stress-Test* & Optimizer Bauran BSPS vs FLPP** | **Panel Kiri (*Stress-Test*)**: Pilih Provinsi + Segmen Pekerja (*Buruh Informal / Pedagang Mikro / Formal UMP*) + Slider **Inflasi Pangan (`0%–15%`)** + Toggle **FLPP Slip Gaji** vs **KPR Mikro / *Rent-to-Own* Berbasis Arus Kas QRIS/BPJS TK** → tampil *Affordability Gap (Rp/bln)* & % pekerja informal yang berstatus **"Terbuka Aksesnya (*Unlocked*)"**! **Panel Kanan (*Mix Optimizer*)**: Geser anggaran (`Rp5 T–50 T`) & rasio **BSPS vs FLPP/Rusunawa** (dengan biaya unit *editable* terkoreksi IKK!) → bandingkan total RT yang keluar dari *backlog*. |
| **P1** | **4. Panel *Data Trust* (*Editable Cost Assumptions*) & *Native Export*** | Pemisahan tegas `[DATA RESMI BPS MAR 2026]` vs `[ASUMSI BIAYA UNIT BSPS/FLPP — EDITABLE]` + tombol **Unduh "Nota Prioritas Dual Backlog & Bauran Subsidi Hunian Daerah (.pdf/.csv)"**. |
| **P2** | **5. Simulasi Skor Aksesibilitas Universal (Inklusi Disabilitas)** | Toggle estimasi tambahan biaya adaptasi desain ramah disabilitas (*ramp* & kamar mandi adaptif) pada paket BSPS untuk mengunci inklusivitas kelompok paling rentan. |
| **Dipotong** | Marketplace properti/listing KPR, aplikasi pengajuan kredit bank, chatbot simulasi KPR. | Tetap fokus sebagai *Policy & Equity Allocation Simulator* untuk KemenPKP/Pemda. |

#### E. Integrasi Kanvas Infografis A3 & Momen Demo 60 Detik (Final FMIPA UGM)
- **Zona Bawah A3 (40%)**: Grafik divergensi *Kemiskinan ↓ vs Gini ↑* (soroti DIY #3 tertinggi 0,411!) + *Butterfly Chart Dual Backlog 1:2* + Screenshot Panel *Stress-Test Pekerja Informal & Optimizer BSPS–FLPP* + **QR Code "Uji LAYAK-KOTA"**.
- **Naskah Demo 60 Detik**: *"Rilis BPS Maret 2026 menunjukkan paradoks tajam: kemiskinan turun ke 8,07%, tapi Gini justru naik ke 0,368—dan DI Yogyakarta tempat kita berdiri hari ini adalah #3 paling timpang di Indonesia (0,411)! Di balik itu, 10 juta kelas menengah turun kelas ke sektor informal, dan Backlog Kelayakan Huni (18 juta RT) hampir dua kali lipat Backlog Kepemilikan (9,3 juta RT). Klik DIY atau Jawa Barat di LAYAK-KOTA: saat inflasi pangan naik +8%, pekerja informal langsung terkunci dari cicilan FLPP konvensional. Geser Optimizer bauran BSPS + KPR Mikro fleksibel: lihat berapa ratus ribu keluarga tambahan yang keluar dari backlog dengan anggaran yang sama."*

---

### TOPIK #5 · ***AMAN-WASH*** — *Safe WASH & Stunting Equity Allocator*

> **Masalah Inti**: *Paradoks "Layak 94% Tapi Aman 10,3%" & Ketimpangan Stunting 2,5×* — Stunting SSGI 2024 turun ke **19,8%** (namun **NTT 37,0%** vs **Bali 8,6%–8,7%**; kuintil termiskin hampir **30% vs ~12% terkaya**; 50% balita stunting di 6 provinsi). Sementara akses air minum *layak* **93,71%** dan sanitasi *layak* **86,73%**, standar **aman SDGs 6** baru **30,45%–36,30%** (air aman) dan **10,25%–10,30%** (sanitasi aman)!  
> **Jangkar Regulasi Nyata**: **Perpres No. 72 Tahun 2021** (*Percepatan Penurunan Stunting* / TPPS) × **RPJMN 2025–2029** (*Target Stunting 14,2% di 2029 & 5% di 2045*) × **DAK Fisik Bidang Air Minum & Sanitasi (Pokja PPAS Bappenas/DJPK)**.

#### A. Mengapa Solusi yang Ada Berhenti Terlalu Awal?
| Sistem Eksisting | Kuat di... | Berhenti Terlalu Awal di... |
| :--- | :--- | :--- |
| **Dashboard Pemantauan Stunting Konvensional** | Memantau prevalensi stunting dan capaian intervensi spesifik (PMT, imunisasi, ANC). | **Terjebak "ilusi layar hijau" indikator layak (86–94%)**: menutupi fakta bahwa 9 dari 10 RT belum memiliki sanitasi aman dan air bebas *E. coli* yang memicu diare berulang pada balita miskin. |
| **Model Regresi Nasional Seragam (OLS)** | Menghitung korelasi rata-rata nasional antara sanitasi/kemiskinan dan stunting. | **Mengabaikan non-stasioneritas spasial**: bobot pemicu stunting di kota padat Jawa (kontaminasi tinja/kepadatan) sangat berbeda dengan kabupaten 3T (kemiskinan ekstrem + akses air/stres air). |
| **Celah yang Diselesaikan *AMAN-WASH*** | Memakai **Adaptive GWR (514 Kab/Kota) + *Non-Significance Masking* + WRI Aqueduct + IKK** untuk membongkar jurang *"Layak vs Aman"* dan melokalisasi alokasi DAK Fisik WASH. | — |

#### B. Konsep Solusi (1 Hero · Tagline · 4 Kata Kerja)
- **Hero Tunggal**: **514-District Safe-WASH GWR Microscope & Stunting DAK Allocator**.
- **Tagline (1 Kalimat, 3 Klaim 20-Detik)**: *"AMAN-WASH membongkar jurang antara klaim 94% akses layak dan realitas 10,3% sanitasi aman di 514 kabupaten/kota, melokalisasi akar stunting lewat regresi spasial GWR, dan mengoptimalkan alokasi DAK sanitasi-air aman terkoreksi kemahalan konstruksi."*
- **Alur 4 Kata Kerja**: **`Expose`** (Peta Tirai *Layak* vs *Aman* + Stunting 514 Kab) → **`Localize`** (Koefisien Lokal GWR + *Non-Significance Masking*) → **`Prioritize`** (Matriks *Double-Burden* WASH × Kemiskinan × *Water Stress*) → **`Allocate`** (Simulator DAK Fisik Terkoreksi IKK).
- **Peran *Human-in-the-Loop***: Tim **Pokja PPAS Bappenas, TPPS, Dinas PUPR & Dinkes 514 Kab/Kota** mengombinasikan hasil prioritas *intervensi sensitif WASH* ini dengan intervensi spesifik gizi (bukan menggantikan PMT/imunisasi).

#### C. Cara Kerja Mesin Statistik & AI ke UI (*Data-to-Prototype Pipeline*)
1. **Offline Python Pipeline**:
   - Integrasi `n = 514` Kab/Kota: SSGI 2024 (`S-2`) + Susenas Air/Sanitasi Layak & Estimasi Aman (`S-3`) + Kemiskinan $P_0, P_1, P_2$ (`U-5`) + APBD/DAK (`U-7`) + IKK 2025 (`U-8`) + WRI Aqueduct *Baseline Water Stress* (`C-14`) + IKA (`C-6`).
   - **Multiscale / Adaptive Bisquare GWR (`mgwr`)** dengan seleksi *bandwidth* via **AICc** (wajib adaptif karena kepadatan Jawa vs Papua sangat timpang!) + perbandingan resmi **OLS vs GWR** (*Global vs Local $R^2$*, uji *Monte Carlo Spatial Variability*).
   - **Quality Gate (*Local Non-Significance Masking*)**: Menghitung $t$-statistik lokal per variabel per kabupaten; variabel dengan $|t| < 1{,}96$ ditandai eksplisit tidak signifikan secara lokal!
   - **XGBoost + SHAP Interaction Values** (efek pengali *sanitasi tak aman × kemiskinan × water stress*) + **PuLP DAK Allocator** terkoreksi IKK → diekspor ke `aman_wash_514.json`.
2. **Client-Side Deterministic Engine**: Menggerakkan *Split-Curtain Map 514 Kab/Kota*, menampilkan koefisien GWR ter-masking, dan menghitung alokasi *what-if* DAK SPALD-S/IPLT vs SPAM Air Aman di browser (<50 ms).

#### D. Peta Layar & Scope Prototipe *Full-Digital* (`P0 / P1 / P2`)
| Prioritas | Layar / Komponen UI | Interaksi & Output Nyata untuk Pengguna |
| :---: | :--- | :--- |
| **P0** | **1. Peta Tirai *"Ilusi Layak vs Realitas Aman"* (*Hero View*)** | **Split-Curtain Map 514 Kab/Kota**: Geser tirai kiri = *Air & Sanitasi Layak Susenas* (mayoritas hijau menenangkan 86–94%); Geser tirai kanan = *Realitas Aman & Stunting SSGI 2024* (berubah merah-oranye tajam!). Toggle overlay *Baseline Water Stress (WRI Aqueduct 4.0)*. |
| **P0** | **2. Mikroskop Spasial GWR & *"Buka Hitungannya"*** | Klik 1 dari 514 kab/kota → tampil: (a) **Bar Koefisien Lokal GWR** (*Sanitasi Aman, Air Minum, Kemiskinan $P_1$, Water Stress*) dengan ***Non-Significance Masking*** (variabel $|t| < 1{,}96$ otomatis diredupkan + lencana *"Tidak Signifikan Secara Lokal"*!), (b) *Local $R^2$* & *Illusion Gap (Layak − Aman)*, (c) Modal ***"Buka Hitungannya"*** (perbandingan AICc OLS vs GWR, *bandwidth* adaptif, & tabel data SSGI/Susenas). |
| **P0** | **3. Matriks *Double-Burden* & Simulator DAK Fisik WASH** | *Bubble Matrix* (`Defisit WASH Aman` × `Stunting SSGI` × `Balita Miskin` × `Water Stress`) + Simulator Pagu DAK (`Rp1 T – Rp10 T`), pilihan paket (**SPALD-S/IPLT Komunal** vs **SPAM Air Aman Berfilter**), dan toggle **Koreksi Biaya IKK 2025** → mengeluarkan Top 20 Kab/Kota Prioritas & estimasi balita miskin terlindungi (**CI 95%**, `[SIMULASI INTERVENSI SENSITIF]`). |
| **P1** | **4. Panel *Model Card GWR* (Batas Multifaktorial) & *Native Export*** | Pengakuan tegas bahwa WASH adalah intervensi sensitif (bukan pengganti intervensi gizi spesifik) + tombol **Unduh "Nota Prioritas DAK Sanitasi & Air Aman Pokja PPAS (.pdf/.csv)"**. |
| **P2** | **5. Kalkulator *WASH Poverty Penalty* Rumah Tangga** | Perbandingan deterministik proporsi pengeluaran bulanan keluarga miskin yang membeli air jeriken/galon eceran vs tarif air aman perpipaan PDAM (`[BENCHMARK — EDITABLE]`). |
| **Dipotong** | Aplikasi pemantauan tinggi badan/Posyandu balita, kalkulator gizi harian ibu, chatbot stunting. | Menghindari wilayah klise aplikasi Posyandu & fokus 100% pada **ketimpangan infrastruktur sensitif WASH 514 kab/kota**. |

#### E. Integrasi Kanvas Infografis A3 & Momen Demo 60 Detik (Final FMIPA UGM)
- **Zona Bawah A3 (40%)**: Screenshot *Split-Curtain Map "Layak 94% vs Aman 10,3%"* + perbandingan **2 Kartu Koefisien GWR Kontras** (1 Kota Padat Jawa vs 1 Kabupaten NTT/Papua, termasuk contoh lencana *Tidak Signifikan Secara Lokal*) + **QR Code "Buka AMAN-WASH 514 Kab/Kota"**.
- **Naskah Demo 60 Detik**: *"Angka stunting turun ke 19,8% dan air layak diklaim 94%, tetapi mengapa anak di kuintil termiskin tetap mengalami stunting 2,5 kali lebih tinggi dibanding kuintil terkaya? Geser tirai AMAN-WASH: dari hijau 94% akses layak, peta langsung memerah saat standar dinaikkan ke sanitasi aman (10,3%) dan air aman (36%). Klik kota padat di Jawa lalu klik kabupaten di NTT: model GWR kami membuktikan secara statistik bahwa bobot pemicunya berbeda total—dan sistem kami jujur meredupkan variabel yang tidak signifikan secara lokal sebelum mengoptimalkan DAK Sanitasi terkoreksi IKK."*

---

## 3. Matriks Perbandingan Teknis Build (< 7 Hari), Stack & Risiko

Seluruh 5 prototipe menggunakan **satu *tech stack* ramping yang identik** agar mudah dikerjakan pada **Fase 2 (19–25 Desember 2026)**:
- **Offline Data & AI Engine**: `Python` (`pandas`, `geopandas`, `scipy`, `statsmodels`, `libpysal/esda/mgwr`, `scikit-learn`, `lightgbm/xgboost`, `shap`, `pulp`) → ekspor **`data_master.json`** (`< 2–3 MB`) + **`indo_simplified.topojson`** (`< 800 KB`).
- **Frontend Web App (Zero-Backend / Zero-Login)**: `Next.js` atau `Vite + React + TypeScript` + `Tailwind CSS` + `MapLibre GL / Leaflet` + `ECharts / Recharts` + *client-side solver* ringan → **Deploy gratis di Vercel / GitHub Pages** → tautkan ke **QR Code di Infografis A3**.

| Aspek Build & Risiko | #1 ***ASIMETRI*** *(Pendidikan 514 Kab)* | #2 ***KARTU-ADIL*** *(JKN 3T)* | #3 ***NEET-ATLAS*** *(Pemuda NEET)* | #4 ***LAYAK-KOTA*** *(Missing Middle)* | #5 ***AMAN-WASH*** *(WASH–Stunting)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Stack Python Utama** | `libpysal`, `scipy`/`pulp`, `lightgbm`, `shap` | `geopandas`, `rasterstats` WorldPop, `pulp` (MCLP) | `linearmodels`/`statsmodels` (Panel FE & ETS), `scikit-learn` (GMM) | `scikit-learn` (PCA), `statsmodels` (Quantile), `scipy` | `mgwr` (Adaptive GWR), `xgboost`, `shap`, `pulp` |
| **Estimasi Build (2–3 Orang)** | **4–5 Hari** | **5–6 Hari** | **3–4 Hari** | **3–4 Hari** | **4–5 Hari** |
| **Kesulitan *Data Prep*** | Menengah *(join 514 kab Rapor Pendidikan `.xlsx` + DJPK + IKK)* | Menengah–Tinggi *(spatial overlay WorldPop + audit OSM vs Kemenkes + Sismonev)* | **Rendah — Tercepat!** *(100% tabel Excel BPS + IMDI bersih)* | **Rendah — Sangat Cepat!** *(100% tabel Excel BPS Susenas + Sakernas Mar 2026)* | Menengah *(ekstraksi tabel PDF SSGI 2024 514 kab + Susenas + Aqueduct)* |
| **Daya "5-Detik" di Kanvas A3** | ⭐⭐⭐⭐⭐ Toggle **`Belanja Nominal ↔ Riil IKK`** menggeser peta efisiensi seketika | ⭐⭐⭐⭐⭐ Tirai **`98% Kartu ↔ Gurun Dokter 2SFCA`** paling brutal secara visual! | ⭐⭐⭐⭐☆ Peta **4 Arketipe NEET** (Sulut 29,5% vs Bali 5,3%) | ⭐⭐⭐⭐☆ Divergensi **Kemiskinan ↓ vs Gini ↑ (DIY 0,411!)** + *Butterfly 1:2* | ⭐⭐⭐⭐⭐ Tirai **`94% Layak ↔ 10,3% Sanitasi Aman`** |
| **Daya Tahan Q&A 15 Menit FMIPA UGM** | ⭐⭐⭐⭐⭐ (**Bootstrap DEA/SFA + Spatial Block CV + SHAP + IKK**) | ⭐⭐⭐⭐⭐ (**2SFCA + Concentration Index + MCLP + Perpres 81/2025**) | ⭐⭐⭐⭐⭐ (**Panel FE + Hausman + GMM/BIC + ETS Holdout Backtest**) | ⭐⭐⭐⭐☆ (**Entropy/PCA + Quantile + Editable Stress-Test**) | ⭐⭐⭐⭐⭐ (**Adaptive GWR + AICc + Local Non-Significance Masking**) |

---

## 4. Saran Penguncian Akhir (*Next Step* Fase 0–2)

1. **Pilihan #1 Paling Solid di Semua Rubrik & Data 514 Kab/Kota Terbaru (4–5 hari build)**: ***ASIMETRI*** (**Topik #1**) — memanfaatkan momentum *Rapor Pendidikan publik* yang baru terbuka 2025 + APBD DJPK + IKK BPS 2025, tanpa perlu olah raster geospasial berat namun kedalaman statistiknya (LISA + Bootstrap DEA/SFA + Spatial-CV SHAP + Asymmetric LP) setara jurnal internasional.
2. **Pilihan #2 Efek Kejut & Resonansi Tertinggi di Panggung UGM (5–6 hari build)**: ***KARTU-ADIL*** (**Topik #2**) — pilih ini jika tim nyaman mengolah GeoPandas/WorldPop dan ingin membawakan isu *Inverse Cross-Subsidy* JKN + *Healthcare Desert* + Perpres 81/2025 yang sangat membekas di benak dewan juri UGM.
3. **Pilihan #3 Paling Cepat di *Data Prep* agar Waktu Maksimal untuk Desain A3 & Polish UI (3–4 hari build)**: ***NEET-ATLAS*** (**Topik #3**) atau ***LAYAK-KOTA*** (**Topik #4**) — 100% dataset resmi Excel BPS bersih (bahkan *LAYAK-KOTA* memakai rilis **Maret 2026** dan menyentuh langsung posisi **DI Yogyakarta sebagai provinsi dengan Gini #3 tertinggi nasional 0,411**!).

> **Aksi Segera (Gate 0 — 6–10 Desember 2026)**:  
> Kunci **1 topik final**, selesaikan pendaftaran **Early Bird Rp75.000** sebelum **11 Desember 2026**, lalu langsung jalankan **Fase 1** (*script* Python ekstraksi data + `master_wilayah_514.csv` + verifikasi paradoks angka riil di `CLAIMS_REGISTER.md`) sebelum mulai membangun prototipe web!
