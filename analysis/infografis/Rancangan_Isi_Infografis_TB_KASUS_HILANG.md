# Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada
`Universitas Airlangga`  
`“Niche”` *(Ketua: Faiz Iqbal I’tishom · Anggota: Quinnaira Aqila Afza Azwa)*

**Tema** : *Indonesia in Data: Towards Inclusive and Sustainable National Development* (*ATLAS — Art That Lets Analysis Speak*)  
**Subtema** : Ketimpangan Sosial (*Social Inequality*)  
**Target SDGs** : **SDG 3** (Target 3.3: Akhiri Epidemi TB · Target 3.8: Cakupan Kesehatan Semesta) · **SDG 10** (Target 10.2: Inklusi & Pemerataan Akses)  
**Judul** : **YANG TAK TERHITUNG: Membedah Dua Jenis Kasus TB yang Hilang di Indonesia & Mengarahkan Skrining Berbasis Data Menuju 2030**  
**Versi Blueprint** : **v2.0 (Warm Pulmonology Editorial · Terintegrasi Kurasi Lanjutan Seksi 15–22 & Prototipe Hidup `prototype-tb`)**

---

## Research Questions
1. Seberapa lebar celah kasus TB yang hilang di Indonesia hari ini—dan seberapa jauh jarak kita dari target eliminasi Perpres No. 67/2021 pada 2030?
2. Apakah kasus TB yang hilang berasosiasi dengan kemiskinan, atau justru mengungkap **dua jenis kehilangan yang berbeda** (belum terdiagnosis vs sudah terdiagnosis tetapi tidak tercatat) serta pemisahan antara celah penemuan dan celah pengobatan?
3. Bagaimana pemetaan tahan ketidakpastian, *bridging* pelaporan swasta, optimasi jadwal rontgen keliling per kawasan, dan triase AI (CAD) dipadukan menjadi sistem keputusan **TEMU·TB** yang hemat biaya, inklusif, dan jujur terhadap batasannya?

---

## Bagian Infografis
- **Zona I · Header & Hero Hook**: 13%
- **Zona II · Latar Belakang (Masa Lalu → 2030)**: 17%
- **Zona III · Pembahasan (Atlas Ketimpangan & 2 Plot Twist)**: 33% *(14% + 12% + 7%)*
- **Zona IV · Solusi TEMU·TB, Bukti Simulasi & Kesimpulan Jujur**: 37% *(8% + 21% + 8%)*

**Alur Data Storytelling**: *Rekor yang Menipu* (839 ribu kasus TB ditemukan pada 2024—tertinggi sejak 2000, namun ±241 ribu orang tetap tak tercatat dan 345 jiwa meninggal setiap hari) → *Realitas 2030* (target insidensi 65/100rb menuntut turun −25,6%/tahun padahal tren historis naik +1,8%/tahun; 36/38 provinsi belum capai 90%) → *Atlas & Kejujuran Penyebut* (peta 38 prov porsi hilang + LISA Jawa lolos FDR + Theil 46% + Monte Carlo 20.000 skenario) → *Dua Plot Twist Data* (**#1** tak ada asosiasi terdeteksi antara kemiskinan/IPM dan penemuan di tingkat provinsi; 9 provinsi "kaya tapi hilang" beririsan erat dengan beban DM tinggi; **#2** triangulasi SKI 2023 mengungkap **8 provinsi celah pelaporan** vs **22 provinsi celah penemuan**, plus celah ganda Papua Pegunungan 23/100 sembuh) → *Aksi Tepat Sasaran* (**TEMU·TB**: 5 modul **Peta, Rute, Baca, Lapor, Lacak** sesuai jenis kehilangan; simulasi Jateng +139% / Rp38,3 jt → Rp16,0 jt per kasus; CAD hemat 70–83% TCM & ICER ±0,08× PDB/kapita per DALY) → *Kejujuran 2030* (CDR 90% pada 2027 mencegah ±670 ribu kematian dalam 10 tahun, namun penemuan saja tetap tidak cukup tanpa TPT, gizi, dan kendali rokok/DM).

> **Tagline Inti v2.0**: *"Temukan yang hilang dengan cara yang tepat untuk tiap jenis kehilangan — karena penemuan saja tidak akan membawa kita ke 2030."*

---

## Isi Infografis

### Bagian I: Header & Hero Hook (13%)

#### Header — Yang Tak Terhitung
**Prelude**: Tahun 2024, Indonesia mencetak rekor penemuan **839 ribu kasus TB**—tertinggi sepanjang catatan WHO sejak 2000. Namun di balik rekor itu, sekitar **±241 ribu orang per tahun** tetap tak tercatat, menularkan di sekitarnya, dan **36 dari 38 provinsi** masih gagal menembus target penemuan 90%.

- **KPI 1 — ±241 ribu kasus/tahun tak tercatat** *(rentang 66–391 ribu; akumulasi 3,80 juta sejak 2015 · WHO 2024 & hitung tim)*
- **KPI 2 — ±345 jiwa meninggal setiap hari** *(126 ribu kematian pada 2024 · menyumbang ~10% celah notifikasi global · WHO 2024)*
- **KPI 3 — Hanya 2 dari 38 provinsi capai 90%** *(TC nasional stagnan 79% di 2024–2025 · stabilitas peringkat ρ = +0,95 · BPS 2025)*

**Data**: WHO Global TB Programme 2000–2024; BPS 2024–2025 (38 provinsi); Kemenkes Profil Kesehatan 2023 (data 2022) & SKI 2023; Portal Data & BPS Jawa Tengah 2024 (35 kab/kota); TBX11K (CC BY 4.0).  
**Link**: Notebook `03_TB_KASUS_HILANG_EndToEnd.ipynb` (23 seksi) & prototipe web hidup `prototype-tb`.  
**Visualisasi**: Kartu Hero Editorial *Warm Pulmonology* bergradasi Blush–Coral (`#FDB3B6 → #D1838E`) dengan objek **3D Paru-Paru Kaca-Koral + Stetoskop** (`hero-lungs-3d.png`) yang menembus tepi bingkai (*frame-breaking pop-out*), mikro-piktogram **4 dari 5 warga tercatat vs 1 dari 5 siluet tak terhitung**, 3 kartu KPI bertinta Deep Oxblood `#3B1B22`, badge **SDG 3.3, 3.8 & SDG 10.2**, serta Nomor Tim.

---

### Bagian II: Latar Belakang — Skala & Realitas 2030 (17%)
> **PITA CERITA 1 — DI BALIK REKOR PENEMUAN TERBESAR SEJAK 2000, JARAK MENUJU ELIMINASI 2030 MASIH TERBENTANG LEBAR**

#### 25 Tahun Celah Nasional & "Jalan ke 2030" (WHO 2000–2024)
**Prelude**: WHO memperkirakan **1,08 juta orang** di Indonesia terkena TB pada 2024 (rentang 905 ribu–1,23 juta) dengan **126 ribu kematian** (±345 jiwa/hari). Setelah anjlok saat pandemi (384 ribu pada 2020), notifikasi melonjak ke **839.018 kasus** pada 2024—tetapi tetap menyisakan celah **±241 ribu/tahun** (akumulasi **±3,80 juta kasus** sepanjang 2015–2024) dan membutuhkan tambahan minimal **±133 ribu penemuan baru/tahun** untuk mencapai 90%.

- **Jarak brutal ke target 2030 (Perpres No. 67/2021 Ps. 4)**: Insidensi TB Indonesia pada 2024 berada di **382 per 100.000 penduduk** (kematian 44,4/100.000). Untuk mencapai target eliminasi 2030 sebesar **65 per 100.000** (kematian 6/100.000), insidensi wajib turun **−25,6% per tahun**. Faktanya, sepanjang 2015–2024 tren insidensi justru **naik +1,8% per tahun** (proyeksi 2030 bila tren berlanjut: **365/100.000**, P5–P95 276–502; $P(\text{capai}) \approx 0$).
- **Ketimpangan 38 provinsi yang menetap**: Cakupan penemuan (*Treatment Coverage*/TC) nasional bertahan di **79%** pada 2024 dan 2025. Hanya **2 dari 38 provinsi**—Jawa Barat (97%) dan Banten (112%\*, *indikasi penyebut rapuh*)—yang melampaui target 90%; **95% provinsi (36/38) gagal**. Peringkat antarprovinsi sangat stabil (**Spearman ρ = +0,95**, Holm $p = 8{,}2 \times 10^{-20}$; 7 dari 10 terbawah tetap sama). Dengan laju nasional saat ini, hanya **11 dari 38 provinsi** diproyeksikan mencapai TC 90% pada 2030.

**Data**: WHO GTB 2000–2024 (`tb_who_idn_2000_2024.csv`); proyeksi Holt teredam (`tb_proyeksi_nasional_seri.csv`); BPS 2024–2025 (`tb_provinsi_38_master.csv`).  
**Link**: Notebook `03_TB` Seksi 2, 3, & 15; `CLAIMS_REGISTER_TB.md`.  
**Visualisasi**:
1. **Grafik 1 (`G1_celah_25thn_jalan2030.png`)**: Grafik berpasangan—panel kiri area 25 tahun WHO (estimasi+interval vs notifikasi + arsir 241 rb & 3,80 jt); panel kanan proyeksi *Jalan ke 2030* (382 → proyeksi 365 vs jalur target −25,6%/thn ke 65).
2. **Grafik 2 (`G2_strip_38prov_target90.png`)**: 38 batang terurut TC 2025 dari Papua Pegunungan (41%) hingga Banten (112%\*) terhadap garis target 90% dan garis nasional 79%.

![Grafik 1 — 25 Tahun Celah WHO & Jalan Menuju Target Eliminasi 2030](svg_tb/G1_celah_25thn_jalan2030.png)

![Grafik 2 — Cakupan Penemuan TB 38 Provinsi 2025 vs Target 90%](svg_tb/G2_strip_38prov_target90.png)

---

### Bagian III: Pembahasan — Atlas Ketimpangan & Dua Plot Twist Data (33%)
> **PITA CERITA 2 — DI MANA KASUS HILANG MENUMPUK, DAN MENGAPA CARA MENEMUKANNYA TIDAK BISA SERAGAM?**

#### 1. Atlas Porsi Hilang 38 Provinsi & Uji Kejujuran Penyebut Monte Carlo (14%)
**Prelude**: Secara persentase (100% − TC BPS 2025), porsi kasus belum ditemukan tertinggi berada di **Papua Pegunungan (59%)**, **Bengkulu (52%)**, **Kepulauan Riau (50%)**, dan **Kalimantan Timur (48%)**. Rata-rata tertimbang penduduk di Jawa mencapai **88,5%**, kontras tajam dengan Luar Jawa lain (**68,0%**) dan Tanah Papua (**65,1%**).

- **Ketimpangan antarwilayah teruji (lolos koreksi Holm & FDR)**: Uji Kruskal–Wallis mengonfirmasi perbedaan antar-3 wilayah (Holm $p = 0{,}034$, $q_{\text{BH}} = 0{,}069$), dan dekomposisi **Theil** menunjukkan **46%** ketimpangan porsi hilang berasal dari jurang antar-3 wilayah (interval bootstrap 26–81%). Uji spasial **LISA (lolos FDR)** menangkap klaster penemuan tinggi terkumpul di Jawa (DKI, Jabar, Jateng, DIY). *(Catatan disiplin: autokorelasi global Moran's I = 0,14, $p = 0{,}044$ tidak lolos FDR dengan $q = 0{,}235$, sehingga tidak dijadikan klaim utama di peta).*
- **Uji ketahanan penyebut Monte Carlo (20.000 skenario, data 2022)**: Karena estimasi subnasional rapuh (4 provinsi 2022 & Banten 2025 mencatat TC > 100%), volume absolut diuji ulang lewat 20.000 skenario realokasi. Estimasi Kemenkes 2022 menempatkan Sumatera Utara #1 (±31,7 ribu), namun dalam simulasi Monte Carlo **Jawa Timur** dan **Jawa Tengah** hampir selalu masuk 5 besar (**$P(\text{Top-5}) \ge 99\%$**), sedangkan peringkat Sumatera Utara berayun lebar dari **2 hingga 19**. Konsentrasi tetap tajam: **16 dari 34 provinsi (47%)** menampung **80%** kasus hilang 2022.

**Data**: BPS 2025 (38 prov); Profil Kesehatan 2023 (data 2022, 34 prov); LISA FDR; Monte Carlo 20.000 skenario (`tb_montecarlo_kasus_hilang_2022.csv`).  
**Link**: Notebook `03_TB` Seksi 4, 5, 7, & 22; `REGISTER_HIPOTESIS_TB.csv`.  
**Visualisasi**: **Grafik 3 (`G3_peta_atlas_montecarlo.png`)** — Jangkar visual terbesar kanvas: Peta choropleth 38 provinsi (skala Blush → Deep Oxblood 5 kelas) + garis batas klaster LISA Jawa (lolos FDR) + pin penanda **8 provinsi celah pelaporan** + strip Theil 46% (H1 Holm $p = 0{,}034$), didampingi sisipan *dot-and-interval* Top-6 Monte Carlo 20.000 skenario.

![Grafik 3 — Atlas Porsi Hilang 38 Provinsi, Klaster LISA Jawa & Uji Penyebut Monte Carlo](svg_tb/G3_peta_atlas_montecarlo.png)

#### 2. Dua Plot Twist Statistik: "Kaya Tapi Hilang" & "Dua Jenis Kehilangan" (12%)
**Prelude**: Dua temuan paling kontra-intuitif muncul saat data penemuan disilangkan dengan indikator pembangunan dan survei kesehatan independen (SKI 2023).

- **Plot Twist #1 — Tidak Ada Asosiasi Terdeteksi dengan Kemiskinan/IPM di Tingkat Provinsi**: Korelasi Spearman TC 2025 terhadap kemiskinan ($\rho = -0{,}11$, $p = 0{,}50$) maupun IPM ($\rho = -0{,}03$, $p = 0{,}85$) nyaris nol, dan tak satu pun variabel makro bermakna pada regresi *fractional logit* (DAG Seksi 21 menegaskan efek kausal kemiskinan tidak teridentifikasi dari data agregat provinsi). Justru muncul **9 provinsi "kaya tapi hilang"** (IPM > median 74,8 namun TC < median 72%)—dipimpin **Kepulauan Riau** (IPM 80,5; TC 50%) dan **Kalimantan Timur** (IPM 79,4; TC 52%), bersama Bengkulu, Sumbar, Babel, Jambi, Sulsel, Sulut, dan Aceh.
- **Pintu Masuk Operasional TB–DM (Atribusi Faktor Risiko WHO & SKI 2023)**: WHO 2024 mencatat kasus TB Indonesia terkait **merokok (152 ribu / 14,1%)**, **gizi kurang (84 ribu / 7,8%)**, dan **diabetes (77 ribu / 7,1%)**. Menariknya, **7 provinsi prioritas skrining TB–DM** (PAF DM $\ge$ median & TC $<$ median: Kepri, Kaltim, Babel, Kaltara, Sulsel, Sulut, Aceh) hampir identik dengan kelompok "kaya tapi hilang"—membuka kanal skrining langsung lewat layanan DM (Prolanis/Posbindu/CKG).
- **Plot Twist #2 — Ada Dua Jenis Kasus Hilang (SAE Fay–Herriot + Triangulasi SKI 2023)**: Membandingkan prevalensi TB terdiagnosis dokter dari SKI 2023 (diperhalus dengan EBLUP Fay–Herriot, galat baku turun median 12%) terhadap notifikasi (rasio nasional = **1,06**) memecah provinsi bermasalah menjadi dua tipe intervensi berbeda:
  - **8 Provinsi "Celah Pelaporan"** (TC < 90% & rasio diagnosis/notifikasi $\ge 1{,}2$): **Papua (1,98), NTT (1,72), Kalimantan Selatan (1,60), DI Yogyakarta (1,46), Sulawesi Barat (1,37), NTB (1,34), Bengkulu (1,30), dan Aceh (1,26)**. Pasien sudah terdiagnosis di faskes/swasta tetapi tidak masuk catatan SITB—**butuh *bridging* pelaporan swasta (DPPM), bukan sekadar menambah unit rontgen!**
  - **22 Provinsi "Celah Penemuan"** (TC < 90% & rasio $< 1{,}2$): termasuk **Kepri, Kaltim, Sumut, Jatim, Jateng, Riau, Sumsel, Lampung, Bali**. Pasien memang belum terdiagnosis—**butuh pencarian aktif rontgen keliling + CAD**. *(Catatan jujur: rasio ini merupakan indikator triangulasi laporan diri SKI & proksi notifikasi 2023, bukan angka under-reporting resmi).*

**Data**: BPS 2025; SKI 2023; WHO GTB faktor risiko 2024; SAE Fay–Herriot & triangulasi (`tb_triangulasi_dx_notifikasi_34.csv`, `tb_paf_provinsi_38.csv`).  
**Link**: Notebook `03_TB` Seksi 6, 8, 16a, 17, & 21.  
**Visualisasi**:
- **Grafik 4 (`G4_paradoks_kaya_tapi_hilang.png`)**: Scatter IPM vs TC 2025 menyorot 9 provinsi "kaya tapi hilang", penanda 7 provinsi ber-PAF DM tinggi, dan label disiplin `ρ IPM = −0,03 · ρ P0 = −0,11 (ekologis)`.
- **Grafik 5 (`G5_dua_jenis_kasus_hilang.png`)**: Kuadran TC 2022 vs Rasio Diagnosis SKI ÷ Notifikasi memisahkan tegas **8 Provinsi Celah Pelaporan (Warm Ochre)** vs **22 Provinsi Celah Penemuan (Coral Wine)** vs **4 Penemuan Memadai (Botanical Sage)**.

![Grafik 4 — Plot Twist #1: 9 Provinsi Kaya Tapi Hilang & Irisan Beban Diabetes](svg_tb/G4_paradoks_kaya_tapi_hilang.png)

![Grafik 5 — Plot Twist #2: Dua Jenis Kasus Hilang (Celah Pelaporan vs Celah Penemuan)](svg_tb/G5_dua_jenis_kasus_hilang.png)

#### 3. Celah Ganda (TC ≠ TSR) & Peta Jembatan 4 Tipologi Wilayah (7%)
**Prelude**: Menemukan pasien tidak otomatis menyembuhkan mereka: korelasi TC dan TSR nyaris nol (**ρ = +0,02**, $p = 0{,}91$). Secara nasional, baru **67 dari 100** kasus estimasi yang ditemukan dan sembuh tuntas (33% tak tuntas). Di **Kepulauan Riau**, hambatannya di penemuan (50 ditemukan → 41 sembuh), sedangkan **Papua Pegunungan** memikul **dua celah ekstrem** sekaligus: hanya **41%** ditemukan dan **56%** sembuh, sehingga baru **23 dari 100** kasus tertangani tuntas.

**Tipologi 4 Klaster K-Means (ARI median 0,71) → Jembatan Paket Aksi**:
- **Klaster 1 — Penemuan Rendah, Pengobatan Baik (25 prov · 40,8% penduduk):** median TC **65%**, TSR **84%**, IPM **74,9** (memuat seluruh 9 prov kaya-hilang) → *Aksi:* ACF rontgen + CAD + skrining TB–DM.
- **Klaster 2 — Penemuan Tinggi Jawa–Bali (7 prov · 57,1% penduduk):** median TC **84%**, TSR **86%**, sembuh **68/100**, namun Jatim & Jateng tetap memikul volume hilang absolut terbesar → *Aksi:* Optimasi per kawasan layanan (*funnel* & Bayes).
- **Klaster 3 — Terpencil–Miskin Papua non-Pegunungan (5 prov · 1,5% penduduk):** median TC **81%**, TSR **75%**, P0 **19,7%** → *Aksi:* Rontgen ultra-portabel offline + logistik & retensi OAT.
- **Klaster 4 — Dua Celah Ekstrem Papua Pegunungan (1 prov · 0,5% penduduk):** TC **41%**, TSR **56%**, sembuh **23/100**, P0 **30,0%** → *Aksi:* Paket ganda rontgen portabel + pendampingan obat (PMO).
- **Segmen Lintas-Klaster — 8 Provinsi Celah Pelaporan:** *Aksi:* Modul **TEMU-Lapor** (*bridging* SIMRS/klinik swasta → SITB/SATUSEHAT).

> **JANGKAR HUKUM & GLOBAL**: *"Perpres RI No. 67/2021 menetapkan target eliminasi TB 2030 (65/100.000) & penemuan 90%, sementara pedoman skrining WHO (Module 2) merekomendasikan triase rontgen berbantuan AI (CAD) bagi usia ≥15 tahun."*

**Data**: BPS 2025 (TC, TSR, IPM, P0); K-Means $k=4$ (200 inisialisasi); Perpres 67/2021; WHO Module 2.  
**Visualisasi**: **Kaskade Kontras 100 Kasus (`G5b_kaskade_3kontras.png`)** yang ramping (Nasional 79→67 vs Kepri 50→41 vs Papua Pegunungan 41→23) didampingi pita matriks ringkas 4 Klaster → Paket Aksi.

![Kaskade Kontras 100 Kasus Estimasi: Nasional vs Kepulauan Riau vs Papua Pegunungan](svg_tb/G5b_kaskade_3kontras.png)

---

### Bagian IV: Solusi TEMU·TB, Bukti Simulasi & Kesimpulan Jujur (37%)
> **PITA CERITA 3 — TEMU·TB: SESUAIKAN INTERVENSI DENGAN JENIS KEHILANGANNYA, DAN BUKTIKAN DAMPAKNYA DENGAN DATA**

#### 1. Arsitektur Solusi: Alur 4 Kata Kerja T·E·M·U & 5 Modul Terpadu (8%)
**Prelude**: **TEMU·TB** adalah dasbor keputusan Dinas Kesehatan dan alat lapangan *offline-first* (tidak bergantung pada ponsel pasien) yang terintegrasi ke **SITB** & **SATUSEHAT (HL7 FHIR R4)**. Solusinya bergerak dalam siklus 4 kata kerja **T·E·M·U** yang memetakan 5 modul secara presisi ke diagnosis di Bagian III:

- **T — Telusuri (`TEMU-Peta`):** Peta porsi kasus hilang 38 provinsi & kab/kota dilengkapi interval Monte Carlo 20.000 skenario dan lapisan pemisah **celah pelaporan vs celah penemuan**.
- **E — Evaluasi (`TEMU-Rute`):** Saring bias lintas batas (`TC > 100%`) lewat Bayesian hierarkis, *funnel plot*, dan agregasi kawasan layanan; jadwalkan unit rontgen keliling lewat algoritma *greedy* (optimal pada kurva hasil menurun).
- **M — Mobilisasi & Laporkan (`TEMU-Baca` & `TEMU-Lapor`):** Di **22 provinsi celah penemuan**, jalankan rontgen portabel + triase AI (**CAD**) di tempat dengan ambang skor adaptif sesuai kuota TCM harian (prioritas kontak serumah & DM). Di **8 provinsi celah pelaporan**, aktifkan **TEMU-Lapor** (*bridging* pelaporan RS/klinik swasta ke SITB) tanpa memboroskan unit rontgen.
- **U — Ukur (`TEMU-Lacak`):** Kawal rantai rontgen abnormal → konfirmasi TCM → mulai OAT ≤ 7 hari → tuntas sembuh (PMO kader), menutup celah ganda seperti di Papua Pegunungan.

#### 2. Bukti Kuantitatif: Studi Kasus Jawa Tengah, CEA & Realitas Transmisi 2030 (21%)
- **Studi Kasus 35 Kab/Kota Jawa Tengah (Bayesian Hierarkis + Optimasi Rute & Biaya):**
  - Meski TC Jawa Tengah 2024 tercatat **89,5%** (14.662 kasus hilang), model **Bayesian hierarkis Poisson–Gamma** membuktikan **7 kabupaten punya $P(\text{TC} < 70\%) \ge 0{,}9$** setelah *shrinkage*—bukan *noise*: **Klaten (30%, *outlier funnel* 99,8%)**, Kab. Semarang (56%), Wonogiri (56%), Magelang (59%), Boyolali (60%), Banjarnegara (62%), dan Purworejo (67%).
  - Enam kota mencatat TC > 100% akibat pencatatan lokasi faskes (Kota Tegal 227%, Kota Surakarta 117%), tetapi saat Kota Surakarta dan 6 kabupaten penyangganya digabung, **kawasan Solo Raya tetap hanya 70%**—membuktikan jadwal rontgen wajib ditetapkan per kawasan layanan.
  - Pada simulasi **4 unit × 220 hari = 880 hari-unit** (Klaten 377 hr, Wonogiri 216 hr, Boyolali 165 hr, Banjarnegara 122 hr), alokasi optimal menemukan **1.198 kasus** vs **502 kasus** pada alokasi proporsional penduduk (**+139%**; median 500 skenario **2,36×**, rentang 1,9–2,7×) sekaligus memangkas biaya program dari **Rp38,3 juta** menjadi **Rp16,0 juta per kasus ditemukan** `[SIMULASI]`.
- **Efisiensi Triase CAD, CEA & NNS (`[SIMULASI]`):**
  - Triase rontgen+CAD (prev. ilustratif 1%) menghemat **70% tes TCM** pada sensitivitas 90% (~3× lebih hemat) hingga **83%** pada sensitivitas 80% (~4,6×).
  - Dalam evaluasi biaya-efektivitas per 10.000 orang berisiko (prev. 0,86% Zero TB Yogyakarta), **Rontgen + CAD → TCM** menemukan kasus terbanyak (**63,8 kasus**; **Rp27,1 juta/kasus**), dengan **ICER ±0,08× PDB/kapita per DALY** (PSA 5.000: median 0,07×, **100% optimal** pada WTP $\ge 0{,}5\times$ PDB), dan **mendominasi** strategi rontgen + radiolog jarak jauh (55,9 kasus; Rp33,0 jt/kasus).
  - Memprioritaskan kelompok berisiko menurunkan *Number Needed to Screen* (NNS) 2,7–3,6×: **kontak serumah ±43** dan **penyandang DM ±57–118** vs komunitas umum **±157**. Nilai kehilangan kesehatan kasus hilang 2024 diperkirakan **±1,19 juta DALY ≈ Rp93 triliun** (rentang Rp45–150 T).
- **Dampak Epidemiologis & Kejujuran Target 2030 (Model Transmisi S–E–L–I–T–R, `[SIMULASI]`):**
  - Mencapai **CDR 90% pada 2027 (S2)** mencegah **±670 ribu kematian** sepanjang 2025–2035 (PSA 150 tarikan: P5–P95 **584–723 ribu**), menurunkan insidensi 2030 ke **±195/100.000** (dan **148/100.000** bila dipadukan TPT kontak, S4).
  - **Kejujuran penting:** bahkan pada CDR 99%, insidensi 2030 tersisa **≥ 96/100.000** (masih di atas target 65). Penemuan adalah **syarat perlu, bukan syarat cukup**—TEMU·TB harus diposisikan sebagai satu pilar bersama TPT, perbaikan gizi, dan pengendalian rokok/DM.
- **Bukti Prototipe Hidup (`prototype-tb`) & Demo CAD Nyata:**
  - Aplikasi web interaktif berjalan penuh di browser tanpa login (3 peran: **Dinkes · Lapangan · Lab Audit**) lengkap dengan model demo CAD **ResNet-18 ONNX FP16** + peta panas Grad-CAM (`[PROTOTIPE]`, dilatih pada TBX11K CC BY 4.0: AUC 0,998 pada split val $n = 1.800$; **bukan kinerja lapangan Indonesia**). Validasi klinis lokal (presisi ±5%, prev. 1%) memerlukan **13.830 orang disaring** (139 kasus TB).

**Visualisasi**:
- **Grafik 6 (`G6_jateng_optimasi_biaya.png`)**: Perbandingan alokasi 4 unit rontgen Jateng (**1.198 kasus · Rp16,0 jt/kasus** vs **502 kasus · Rp38,3 jt/kasus** vs **456 kasus** rata) + strip 7 kabupaten prioritas posterior Bayes $P(\text{TC}<70\%)\ge 0{,}9$.
- **Grafik 7 (`G7_cea_transmisi_2030.png`)**: 2 sub-panel—atas: perbandingan efisiensi tes TCM & CEA (Rontgen+CAD mendominasi radiolog jarak jauh, ICER ±0,08× PDB/DALY); bawah: kurva model transmisi 2025–2035 (SQ 382 → S2 195 cegah ±670 rb kematian → S4 +TPT 148 vs bintang Target 65).
- **Tangkapan Layar Nyata `prototype-tb`** (Dinkes *Peta/Rute* + Lapangan *Baca CAD Grad-CAM* dalam bingkai gelap `#141112`) + **QR Code Live Demo & Audit Data**.

![Grafik 6 — Studi Kasus Jawa Tengah: Optimasi Rute, Biaya/Kasus & Posterior Bayes](svg_tb/G6_jateng_optimasi_biaya.png)

![Grafik 7 — Biaya-Efektivitas CAD & Skenario Model Transmisi Menuju 2030](svg_tb/G7_cea_transmisi_2030.png)

#### 3. Ekosistem Implementasi, Batasan Jujur & Kesimpulan (8%)
- **Ekosistem & Keberlanjutan**: Kemenkes Ditjen P2P & Dinkes (pemilik dasbor SITB/SATUSEHAT) · Puskesmas, Kader & program **CKG/Prolanis** (kanal sasaran kontak serumah & DM) · RS/Klinik Swasta (**DPPM**, fokus 8 provinsi celah pelaporan) · Kampus (**TBScreen.AI UGM**, studi validasi klinis lokal 13.830 sampel sebelum adopsi penuh).
- **Batasan Jujur (Disiplin Statistik)**: Korelasi provinsi bersifat ekologis (DAG: efek kemiskinan tak teridentifikasi); hanya **2 dari 16 uji lolos koreksi FDR** (H1 & H4); angka alokasi rute, CEA, dan model transmisi adalah **simulasi** berbasis parameter literatur/asumsi; model CAD TBX11K berstatus **prototipe** dan wajib divalidasi pada populasi Indonesia.
- **Kesimpulan**: Indonesia mencetak rekor penemuan TB, tetapi **±241 ribu orang per tahun masih tak terhitung**—terpecah antara **8 provinsi celah pelaporan** dan **22 provinsi celah penemuan**. **TEMU·TB** menerjemahkan data spasial dan uji ketidakpastian menjadi aksi tepat sasaran: *bridging* pelaporan swasta di wilayah celah pelaporan, serta jadwal rontgen keliling bertriase AI yang dalam simulasi Jawa Tengah memangkas biaya penemuan dari **Rp38,3 juta menjadi Rp16,0 juta per kasus**. Penemuan saja belum cukup untuk mencapai target 2030, tetapi tanpa penemuan, target itu mustahil.

**Link**: `03_TB_KASUS_HILANG_EndToEnd.ipynb` · `tb_kasus_hilang.json` · `CLAIMS_REGISTER_TB.md` · Live Prototype `prototype-tb` *(diakses lewat QR Code di kanan bawah poster)*.

---

## Lampiran 1: Materi Pendukung Deck Final & Web Audit (Tidak Dipadatkan ke Poster A3)

> Agar kanvas A3 Portrait tetap lega, komunikatif dalam 5 detik, dan mengikuti pola Top 5 ANAVA, tabel SWOT, RACI Stakeholder, dan Risk Register berikut disimpan sebagai materi **Presentasi Final FMIPA UGM** dan tab **Lab Audit** di prototipe web.

#### Analisis S.W.O.T TEMU·TB
**STRENGTHS**
- **Menyesuaikan intervensi dengan jenis kehilangan**: Memisahkan paket **TEMU-Lapor** (8 provinsi celah pelaporan) dari **TEMU-Rute/Baca** (22 provinsi celah penemuan), plus paket ganda **TEMU-Lacak** di Papua Pegunungan.
- **Disiplin statistik & kejujuran metodologi**: Menggabungkan Monte Carlo 20.000 skenario, SAE Fay–Herriot, Bayesian hierarkis, PSA 5.000 tarikan, DAG kausal, dan koreksi uji berganda Holm/BH-FDR.
- **Inklusif & *offline-first* tanpa gawai pasien**: Infrastruktur analitik dan inferensi CAD berjalan di sisi Dinkes/unit keliling, menjangkau wilayah tertinggal tanpa sinyal.

**WEAKNESSES**
- **Penyebut estimasi subnasional masih rapuh**: Menghasilkan TC > 100% di Banten dan 6 kota Jawa Tengah akibat aliran pasien lintas batas.
- **Efek kemiskinan tidak teridentifikasi dari data provinsi (DAG)** & hanya **2 dari 16 uji lolos FDR**; seluruh asosiasi provinsi bersifat ekologis.
- **Demonstrasi alokasi kab/kota baru 1 provinsi (Jateng)** dan angka rute, CEA, serta transmisi masih berupa simulasi berbasis parameter literatur/asumsi.

**OPPORTUNITIES**
- **Sinergi Cek Kesehatan Gratis (CKG), Prolanis DM & pengadaan rontgen portabel Kemenkes**: Kanal sasaran risiko tinggi (NNS 43–57) tersedia untuk langsung diumpankan ke TEMU-Rute.
- **Ekosistem CAD lokal (mis. TBScreen.AI UGM)**: Memungkinkan validasi klinis prospektif lokal (13.830 sampel) dan kemandirian teknologi tanpa ketergantungan vendor tunggal.
- **Replikasi cepat via standar FHIR R4 SATUSEHAT**: Begitu data SITB kab/kota provinsi prioritas (Kepri, Kaltim, Jatim, Sumut) terhubung, pipa analitik langsung berjalan.

**THREATS**
- **Stigma sosial TB di masyarakat**: Dapat menurunkan tingkat kehadiran warga pada hari skrining rontgen keliling bila tidak dibingkai melalui skrining umum (CKG/DM) dan kader komunitas.
- **Kemacetan kartrid TCM & logistik OAT**: Lonjakan deteksi tanpa kesiapan kartrid dan PMO berisiko menciptakan kebocoran pra-pengobatan baru.
- **Risiko *overdiagnosis* radiologis & perizinan alat kesehatan**: Wajib disiplin konfirmasi bakteriologis TCM serta *ethical clearance* / izin edar Kemenkes sebelum adopsi klinis.

---

## Lampiran 2: Audit Register Klaim & Peta Aset Grafik v2.0

> **Aturan Penyajian Poster**: Pada kanvas A3, status sumber disampaikan secara naratif alami (*"data BPS 2025"*, *"simulasi 500 skenario"*, *"prototipe TBX11K"*), sedangkan register klaim lengkap berikut diverifikasi 1-to-1 terhadap `CLAIMS_REGISTER_TB.md` dan dapat diaudit juri via **QR Code**.

| Klaim Utama | Nilai Terverifikasi | Kategori Integritas | Sumber / Seksi Notebook |
| :--- | :--- | :--- | :--- |
| Estimasi insidensi TB Indonesia 2024 | 1.080.000 (905.000–1.230.000) · 382/100rb | `[DATA RESMI]` | WHO GTB (2024) |
| Kematian akibat TB 2024 | 126.000 (±345 jiwa/hari) · 44,4/100rb | `[DATA RESMI]` + `[HASIL HITUNG TIM]` | WHO GTB / Seksi 2 |
| Kasus ternotifikasi 2024 | 839.018 (vs 384.025 pada 2020) | `[DATA RESMI]` | WHO GTB |
| Celah estimasi–notifikasi 2024 & akumulasi 2015–2024 | 240.982 (65.982–390.982) · akumulasi 3.797.628 | `[HASIL HITUNG TIM]` | Seksi 2 |
| Tambahan kasus menuju CDR 90% (2024) | 132.982/tahun (213.153 basis Kemenkes 2022) | `[HASIL HITUNG TIM]` | Seksi 2 & 13 |
| Jarak ke target eliminasi 2030 (65/100rb) | Butuh −25,6%/th (historis +1,8%/th); proyeksi 365/100rb | `[HASIL HITUNG TIM]` + `[SIMULASI]` | Seksi 15 |
| TC & TSR nasional 2025 | TC 79% · TSR 85% · hanya 2/38 prov ≥90% (95% belum) | `[DATA RESMI]` | BPS 2024–2025 |
| Stabilitas peringkat 2024–2025 (H4) | Spearman ρ = +0,95 (Holm p = 8,2×10⁻²⁰, lolos FDR) | `[HASIL HITUNG TIM]` | Seksi 3 & 22 |
| Ketimpangan antar-3 wilayah (H1) & Theil | Kruskal–Wallis Holm p = 0,034 · Theil 46% (boot 26–81%) | `[HASIL HITUNG TIM]` | Seksi 5 & 22 |
| Uji penyebut Monte Carlo (20.000 skenario, 2022) | Jatim & Jateng P(Top-5) ≥ 99% · Sumut rank 2–19 | `[SIMULASI]` | Seksi 4 |
| Korelasi TC 2025 vs Kemiskinan, IPM & TSR | ρ(P0) = −0,11 · ρ(IPM) = −0,03 · ρ(TC, TSR) = +0,02 | `[HASIL HITUNG TIM]` | Seksi 6 & 9 |
| 9 Provinsi "Kaya Tapi Hilang" | Kepri (80,5; 50%), Kaltim (79,4; 52%), Bengkulu, Sumbar, Babel, Jambi, Sulsel, Sulut, Aceh | `[HASIL HITUNG TIM]` | Seksi 8 |
| Dua jenis kasus hilang (SKI 2023 / notifikasi = 1,06) | 8 prov celah pelaporan (rasio ≥ 1,2) · 22 prov celah penemuan | `[HASIL HITUNG TIM]` | Seksi 16a |
| TB terkait faktor risiko 2024 | Merokok 152 rb · gizi kurang 84 rb · DM 77 rb · HIV 31 rb · alkohol 17 rb | `[DATA RESMI]` | WHO / Seksi 17 |
| Kaskade nasional vs Papua Pegunungan (2025) | Nasional 67/100 sembuh · Kepri 41/100 · Papua Peg. 23/100 (TC 41%, TSR 56%) | `[HASIL HITUNG TIM]` | Seksi 9 |
| Kab/kota Jateng prioritas (Bayesian hierarkis) | 7 kab P(TC < 70%) ≥ 0,9 (Klaten 30%, Semarang, Wonogiri, Magelang, Boyolali, Banjarnegara, Purworejo) | `[HASIL HITUNG TIM]` | Seksi 16b |
| Optimasi rute & biaya Jateng (4 unit × 220 hr) | 1.198 vs 502 kasus (+139%; med 2,36×) · biaya Rp16,0 jt vs Rp38,3 jt/kasus | `[SIMULASI]` + `[ASUMSI]` | Seksi 11 & 19 |
| Efisiensi CAD, CEA & beban 2024 | Hemat 70–83% TCM; Rp27,1 jt/kasus; ICER ±0,08× PDB/DALY (med PSA 0,07×); beban ±Rp93 T (45–150 T) | `[SIMULASI]` | Seksi 12b & 19 |
| Dampak CDR 90% pada 2027 (Model Transmisi) | Cegah ±670 rb kematian 2025–2035 (584–723 rb); insidensi 2030 ±195/100rb (S4 +TPT: 148) | `[SIMULASI]` | Seksi 18 |
| Demo CAD TBX11K & sampel validasi lokal | AUC 0,998 (0,996–0,999), Se 90,5%/Sp 99,7%, n = 1.800 `[PROTOTIPE]`; lokal butuh 13.830 sampel | `[PROTOTIPE]` + `[HASIL HITUNG TIM]` | Seksi 12a & 20 |
| Koreksi uji berganda (Register Hipotesis) | Hanya 2/16 uji lolos FDR (H1 & H4); Moran's I tidak lolos FDR (q = 0,235) | `[HASIL HITUNG TIM]` | Seksi 22 |

**Larangan klaim wajib ditaati**: jangan menyebut akurasi CAD TBX11K sebagai kinerja di Indonesia; jangan menulis "kemiskinan tidak berpengaruh" (tulis: *tidak ada asosiasi yang terdeteksi di tingkat provinsi*); jangan menonjolkan Moran's I sebagai temuan signifikan (gagal FDR); jangan menyebut rasio diagnosis/notifikasi sebagai angka *under-reporting* resmi; jangan mencampur data 2022 dengan 2025; jangan menyajikan angka optimasi rute, CEA, atau model transmisi tanpa konteks simulasi.

### Peta Aset Grafik Poster v2.0 (`svg_tb/` — Palet Warm Pulmonology Editorial)

| Bagian Poster | Berkas Aset (`svg_tb/`) | Peran Visual Utama |
| :--- | :--- | :--- |
| Zona II — Skala & 2030 | `G1_celah_25thn_jalan2030.svg/.png` | Grafik 2 panel: 25 tahun WHO (241 rb & 3,80 jt) + Proyeksi Jalan ke 2030 (−25,6%/th vs +1,8%/th) |
| Zona II — 38 Provinsi | `G2_strip_38prov_target90.svg/.png` | 38 batang terurut TC 2025 vs target 90% (2/38 lolos; ρ = +0,95; tanda `*` Banten) |
| Zona III — Peta Utama + MC | `G3_peta_atlas_montecarlo.svg/.png` | Choropleth 38 prov Blush→Oxblood + LISA Jawa (FDR) + pin 8 prov pelaporan + Monte Carlo Top-6 |
| Zona III — Plot Twist #1 | `G4_paradoks_kaya_tapi_hilang.svg/.png` | Scatter IPM vs TC 2025 menyorot 9 prov "kaya tapi hilang" & irisan 7 prov PAF DM tinggi |
| Zona III — Plot Twist #2 | `G5_dua_jenis_kasus_hilang.svg/.png` | Kuadran TC 2022 vs Rasio SKI/Notifikasi (8 prov Celah Pelaporan vs 22 prov Celah Penemuan) |
| Zona III — Kaskade Kontras | `G5b_kaskade_3kontras.svg/.png` | Kaskade ramping 100 kasus: Nasional (79→67) vs Kepri (50→41) vs Papua Pegunungan (41→23) |
| Zona IV — Studi Kasus Jateng | `G6_jateng_optimasi_biaya.svg/.png` | Optimasi 4 unit rontgen Jateng (+139%; Rp16,0 jt vs Rp38,3 jt/kasus) + 7 kab posterior Bayes |
| Zona IV — CEA & Transmisi | `G7_cea_transmisi_2030.svg/.png` | Efisiensi CAD/CEA (ICER ±0,08× PDB, hemat 70–83% TCM) + kurva model transmisi 2025–2035 vs target 65 |
