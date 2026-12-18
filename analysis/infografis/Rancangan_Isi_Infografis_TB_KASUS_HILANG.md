# Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada
`[Nama Perguruan Tinggi]`  
`“[Nama Tim]”`

**Tema** : *Indonesia in Data: Towards Inclusive and Sustainable National Development* (*ATLAS — Art That Lets Analysis Speak*)  
**Subtema** : Ketimpangan Sosial (*Social Inequality*), dengan lensa Transformasi Digital  
**Target SDGs** : **SDG 3** (Target 3.3: Akhiri epidemi TB · Target 3.8: Cakupan kesehatan semesta) · **SDG 10** (Target 10.2: Inklusi sosial)  
**Judul** : **YANG TAK TERHITUNG: Memetakan Ratusan Ribu Kasus TB yang Hilang, Mengirim Rontgen ke Tempat yang Tepat**

> Semua angka di dokumen ini berasal dari `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb` dan tercatat di `analysis/exports/CLAIMS_REGISTER_TB.md`. Label wajib dipertahankan di poster: `[DATA RESMI]`, `[HASIL HITUNG TIM]`, `[SIMULASI]`, `[ASUMSI]`.

---

## Research Questions
1. Seberapa besar celah antara kasus TB yang diperkirakan dan yang benar-benar ditemukan di Indonesia, dan di provinsi mana kasus paling banyak hilang?
2. Apakah kasus hilang mengikuti kemiskinan, atau justru mengikuti lemahnya sistem pencarian kasus?
3. Lantas, bagaimana data dipakai untuk memutuskan ke mana rontgen keliling dan triase AI harus dikirim agar kasus yang ditemukan maksimal?

---

## Bagian Infografis
- **Header**: 15%
- **Latar Belakang**: 20%
- **Pembahasan**: 25% *(9% + 10% + 6%)*
- **Solusi dan Kesimpulan**: 40%

**Alur Data Storytelling**: *Ilusi Tertangani* (839 ribu kasus ditemukan pada 2024, terbanyak dalam seri WHO 2000–2024) → *Plot Twist* (±241 ribu kasus tetap tak ditemukan per tahun; hanya 2 dari 38 provinsi mencapai target) → *Bukti Tak Terduga* (kasus hilang tidak mengikuti kemiskinan; 9 provinsi "kaya tapi hilang"; Papua Pegunungan dengan dua celah) → *Aksi Terarah* (TEMU-TB: peta prioritas + rontgen keliling + triase AI, menemukan ±2,4× lebih banyak kasus daripada alokasi proporsional penduduk `[SIMULASI]`).

---

## Isi Infografis

### Bagian I: Header (15%)

#### Header
**Prelude**: Tahun 2024, Indonesia menemukan lebih banyak penderita TB daripada tahun mana pun dalam catatan WHO sejak 2000. Kedengarannya seperti kabar baik, sampai kita menghitung siapa yang masih tertinggal: setiap tahun, ratusan ribu orang batuk berminggu-minggu, menularkan, dan tidak pernah tercatat.

**Data**: WHO Global TB Programme 2000–2024; BPS *Kasus Penyakit Menurut Provinsi* 2024–2025 (38 provinsi); Profil Kesehatan Indonesia 2023 (data 2022, 34 provinsi); SKI 2023 Dalam Angka; Portal Data Jawa Tengah 2024 (35 kab/kota); BPS Jawa Tengah 2024.  
**Link**: `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb`.  
**Visualisasi**: Ilustrasi kerumunan warga di gang padat. Sebagian besar sosok berwarna penuh (sudah ditemukan), sedangkan sekitar seperlima tampil sebagai siluet transparan bertanda tanya (belum ditemukan). Tiga badge kecil **SDG 3.3, 3.8, & 10.2**.

---

### Bagian II: Latar Belakang (20%)
> **PITA CERITA 1 — TB BUKAN PENYAKIT MASA LALU, DAN CELAH TERBESARNYA ADA PADA KASUS YANG TIDAK DITEMUKAN**

#### Tahukah Kamu? TB Masih Membunuh Lebih dari 300 Orang Setiap Hari
**Tahukah Kamu?**: WHO memperkirakan **1,08 juta orang** di Indonesia terkena TB pada 2024 (rentang 905 ribu–1,23 juta) dan **126 ribu meninggal**, atau sekitar **345 orang per hari** `[DATA RESMI]` `[HASIL HITUNG TIM: 126.000 ÷ 365]`. Indonesia memikul celah notifikasi terbesar di dunia, yaitu **10% dari celah global** (WHO *Global TB Report* 2025).

**Prelude**: TB bisa disembuhkan dengan obat 6 bulan. Masalahnya, obat hanya bekerja untuk orang yang **ditemukan**. Setiap penderita yang tidak terdiagnosis bisa menularkan ke orang-orang di sekitarnya.

**Data**: WHO GTB (unduhan Des 2026), `tb_who_idn_2000_2024.csv`.  
**Link**: Seksi 2 notebook.  
**Visualisasi**: Kotak *hook* "Tahukah Kamu?" dengan ikon paru-paru + angka besar "345/hari".

#### 241 Ribu Kasus Hilang dalam Setahun
**Prelude**: Notifikasi melonjak dari 384 ribu (2020, masa COVID-19) ke **839 ribu** (2024). Tetapi garis estimasi tetap di atasnya. Selisih 2024 mencapai **±241 ribu kasus** (rentang **66–391 ribu**), dan sepanjang **2015–2024** terkumpul **±3,8 juta** kasus yang tidak tercatat `[HASIL HITUNG TIM]`. Untuk mencapai target penemuan 90%, Indonesia masih harus menemukan **±133 ribu kasus tambahan per tahun**.

**Data**: WHO GTB 2000–2024.  
**Link**: `figures/tb_01_celah_nasional_2000_2024.png`.  
**Visualisasi**: Grafik area 25 tahun. Pita merah transparan = estimasi WHO dengan interval, garis biru = kasus ditemukan, area di antaranya diarsir dan diberi label "kasus hilang". Pita abu-abu menandai COVID-19.

![Celah nasional](../figures/tb_01_celah_nasional_2000_2024.png)

#### Hanya 2 dari 38 Provinsi yang Mencapai Target
**Prelude**: Angka penemuan kasus (*treatment coverage*/TC) nasional **79%** pada 2024 dan 2025. Hanya **Jawa Barat (97%)** dan **Banten (112%)** yang melewati target 90%. Di ujung lain, **Papua Pegunungan hanya 41%**, disusul Bengkulu 48%, Kepulauan Riau 50%, dan Kalimantan Timur 52% `[DATA RESMI]`. Peringkatnya bukan kebetulan satu tahun: korelasi peringkat 2024–2025 = **0,95** `[HASIL HITUNG TIM]`.

**Data**: BPS, *Kasus Penyakit Menurut Provinsi dan Jenis Penyakit* 2024–2025.  
**Link**: Seksi 1 & 3 notebook.  
**Visualisasi**: Baris 38 "termometer" kecil berurutan dari TC terendah ke tertinggi, dengan garis target 90%. Dua yang melewati garis diwarnai biru, sisanya gradasi merah.

---

### Bagian III: Pembahasan (25%)
> **PITA CERITA 2 — DI MANA KASUS HILANG, DAN MENGAPA BUKAN DI TEMPAT YANG KITA DUGA?**

#### Peta Kasus yang Hilang: Bukan Hanya Papua (9%)
**Prelude**: Porsi kasus yang belum ditemukan paling tinggi di Papua Pegunungan (59%), Bengkulu (52%), Kepulauan Riau (50%), dan Kalimantan Timur (48%). Provinsi di Jawa rata-rata menemukan **88,5%** kasus, luar Jawa **68,0%**, dan Tanah Papua **65,1%** (tertimbang penduduk). Perbedaan antarwilayah menjelaskan sekitar **46%** ketimpangan (Theil; bootstrap 26–81%). Jawa–Bali membentuk klaster spasial penemuan tinggi (LISA, lolos koreksi FDR), sementara Moran's I nasional lemah (**0,14; p = 0,044**) `[HASIL HITUNG TIM]`.

**Catatan jujur di poster:** jumlah absolut kasus hilang bergantung pada penyebut. Dengan estimasi Kemenkes 2022, Sumatera Utara menempati urutan pertama (±31,7 ribu). Ketika penyebut diuji ulang dalam 20.000 skenario, **Jawa Timur dan Jawa Tengah selalu masuk 5 besar** (P ≥ 0,99), sedangkan peringkat Sumatera Utara berayun dari 2 sampai 19 `[SIMULASI]`. Karena itu, peta utama menampilkan **porsi** dari data resmi, dan jumlah absolut ditampilkan bersama intervalnya.

**Data**: BPS 2025; Profil Kesehatan 2023; WHO 2022.  
**Link**: `figures/tb_02_peta_kasus_hilang_lisa_2025.png`, `figures/tb_03_montecarlo_kasus_hilang_2022.png`, `figures/tb_09_theil_konsentrasi.png`.  
**Visualisasi**: Peta choropleth 38 provinsi (gradasi merah = porsi hilang) sebagai elemen visual terbesar di bagian ini. Sisipan kecil: grafik "titik + interval" 5 provinsi teratas kasus hilang absolut dengan label `[SIMULASI]`.

![Peta kasus hilang](../figures/tb_02_peta_kasus_hilang_lisa_2025.png)

#### Plot Twist: Kasus Hilang Tidak Mengikuti Kemiskinan (10%)
**Prelude**: Dugaan awal kita adalah provinsi miskin paling banyak kehilangan kasus. Data membantahnya. Angka penemuan kasus **tidak berkorelasi** dengan kemiskinan (ρ = **−0,11**) maupun IPM (ρ = **−0,03**), dan tidak ada faktor yang bermakna dalam model regresi *fractional logit* `[HASIL HITUNG TIM]`. Ada **9 provinsi "kaya tapi hilang"**, yaitu IPM di atas median tetapi penemuan di bawah median: Bengkulu, **Kepulauan Riau** (IPM 80,5; TC 50%), **Kalimantan Timur** (IPM 79,4; TC 52%), Sumatera Barat, Bangka Belitung, Jambi, Sulawesi Selatan, Sulawesi Utara, dan Aceh.

**Kesimpulan antara:** kasus tidak hilang karena warganya miskin, tetapi karena **tidak dicari secara aktif**. Inilah celah yang bisa diisi oleh data dan teknologi.

**Data**: BPS 2025 (TC, IPM, kemiskinan); SKI 2023 (DM, merokok).  
**Link**: `figures/tb_04_paradoks_kaya_tapi_hilang.png`, `figures/tb_10_korelasi_spearman.png`.  
**Visualisasi**: Diagram sebar IPM (sumbu X) vs TC (sumbu Y), ukuran gelembung = penduduk. Sembilan provinsi "kaya tapi hilang" dilingkari hitam. Judul tegas: "ρ = −0,03".

![Kaya tapi hilang](../figures/tb_04_paradoks_kaya_tapi_hilang.png)

#### Dua Celah yang Berbeda: Ditemukan ≠ Disembuhkan (6%)
**Prelude**: Provinsi yang pandai menemukan kasus belum tentu pandai menyembuhkan. Korelasi penemuan (TC) dan keberhasilan pengobatan (TSR) ≈ **0** `[HASIL HITUNG TIM]`. Secara nasional, dari 100 kasus yang diperkirakan, hanya sekitar **67 yang ditemukan dan berhasil diobati**. Di Papua Pegunungan, angkanya hanya **23 dari 100**, satu-satunya provinsi dengan dua celah sekaligus (TC 41%, TSR 56%).

**Data**: BPS 2025.  
**Link**: `figures/tb_05_kaskade_tc_tsr.png`.  
**Visualisasi**: Diagram corong 100 ikon orang: 100 sakit → 79 ditemukan → 67 sembuh (nasional), berdampingan dengan versi Papua Pegunungan: 100 → 41 → 23.

---

### Bagian IV: Solusi dan Kesimpulan (40%)
> **PITA CERITA 3 — LANTAS, BAGAIMANA KITA MENEMUKAN MEREKA YANG TAK TERHITUNG?**

#### Kenalkan TEMU-TB: Cari di Tempat yang Tepat, Baca dengan Cepat
**Prelude**: Jika kasus hilang karena tidak dicari, solusinya adalah **mencari dengan cerdas**. **TEMU-TB** adalah dasbor keputusan untuk Dinas Kesehatan yang menggabungkan peta kasus hilang, optimasi jadwal rontgen keliling, dan triase rontgen berbantuan AI. WHO sudah merekomendasikan *computer-aided detection* (CAD) untuk menggantikan pembaca manusia dalam skrining TB usia ≥15 tahun. Pada studi kasus Jawa Tengah, alokasi hari rontgen yang dioptimalkan menemukan **±2,4× lebih banyak kasus** dibanding alokasi proporsional penduduk (median 500 skenario 2,36×; rentang 1,9–2,7×) `[SIMULASI]`.

#### 2. Empat Fitur Unggulan TEMU-TB
- **TEMU-Peta**: Peta porsi kasus hilang 38 provinsi dan kab/kota, lengkap dengan interval ketidakpastian penyebut dan *funnel plot* yang membedakan kinerja buruk nyata dari variasi acak.
- **TEMU-Rute**: Pengoptimal jadwal rontgen keliling (alokasi *greedy* pada fungsi hasil yang menurun, yang optimal untuk masalah ini) yang menyarankan kab/kota dan jumlah hari kerja per unit.
- **TEMU-Baca**: Triase rontgen dengan CAD. Ambang skor bisa digeser sesuai kapasitas tes cepat molekuler (TCM) yang tersedia hari itu.
- **TEMU-Lacak**: Pelacakan dari rontgen ke TCM sampai mulai pengobatan, sehingga orang yang "hilang di tengah jalan" terlihat di dasbor.

#### 3. Alur Kerja
**TEMU-TB** bergerak secara **T.E.M.U.**
- **Telusuri**: Petakan di mana kasus paling banyak hilang, memakai TC resmi BPS/Kemenkes dan uji ketahanan penyebut.
- **Evaluasi**: Bedakan kab/kota yang benar-benar tertinggal dari yang hanya tampak rendah karena pasiennya berobat di kota tetangga (*funnel plot* + analisis kawasan).
- **Mobilisasi**: Kirim rontgen keliling ke lokasi dengan hasil tertinggi per hari kerja, sasarkan kelompok berisiko (kontak serumah, lansia, penyandang DM), lalu baca hasilnya dengan CAD di tempat.
- **Ukur**: Lacak setiap hasil abnormal sampai TCM dan pengobatan, lalu perbarui peta setiap bulan.

**Visualisasi**: Diagram alur 4 langkah berbentuk jalur mobil rontgen + mockup dasbor Dinkes: peta kab/kota (kiri), daftar "minggu ini kirim ke…" (kanan), dan penggeser ambang CAD (bawah).

![Optimasi rontgen Jateng](../figures/tb_07_optimasi_rontgen_jateng.png)

#### 4. Studi Kasus: Jawa Tengah
- Di provinsi dengan penemuan relatif tinggi pun, **Kab. Klaten hanya menemukan 30%** kasus estimasi dan menjadi satu-satunya kab/kota di bawah batas kontrol *funnel plot* 99,8% `[HASIL HITUNG TIM]`.
- Keenam kota justru menemukan **lebih dari 100%** (Kota Tegal 227%), karena kasus dicatat menurut lokasi fasilitas tempat pasien berobat. Ketika Kota Surakarta dan enam kabupaten sekitarnya digabung, **Solo Raya tetap hanya menemukan 70%**. Celahnya nyata di tingkat kawasan.
- **Pesan:** keputusan sebaiknya diambil per kawasan layanan, bukan per batas administrasi.

#### 5. Sinergi Stakeholder
- **Kemenkes (Ditjen P2P) & Dinas Kesehatan provinsi/kab-kota**: Pemilik dasbor, penentu jadwal rontgen keliling, dan penyedia data SITB.
- **Puskesmas & kader TB komunitas**: Menyiapkan daftar kontak serumah dan kelompok berisiko, serta mengantar hasil abnormal ke TCM.
- **BPJS Kesehatan & program CKG**: Mengintegrasikan skrining TB berbasis rontgen ke Cek Kesehatan Gratis untuk kelompok berisiko.
- **Kampus & pengembang CAD lokal (misalnya TBScreen.AI UGM)**: Validasi CAD pada populasi Indonesia dan kalibrasi ambang per lokasi.

#### 6. Proyeksi Manfaat & Mitigasi
| Proyeksi Manfaat | Mitigasi Risiko |
| :--- | :--- |
| **Lebih banyak kasus per hari kerja**: alokasi optimal menemukan ±2,4× kasus dibanding alokasi proporsional penduduk pada studi kasus Jateng `[SIMULASI]`. | **Asumsi parameter**: hasil bergantung pada kapasitas harian dan pengayaan risiko `[ASUMSI]`. Rentang 500 skenario (1,9–2,7×) ditampilkan, dan kalibrasi dilakukan saat *pilot*. |
| **Tes molekuler lebih hemat**: triase rontgen memangkas kebutuhan TCM per kasus ditemukan ±3–4× dibanding "tes semua" dalam simulasi ilustratif `[SIMULASI]`. | **Akurasi CAD di Indonesia belum terbukti**: parameter akurasi bersifat ilustratif. Validasi lokal (misalnya dengan TBScreen.AI/CAD4TB) diwajibkan sebelum klaim. |
| **Prioritas tahan ketidakpastian**: provinsi prioritas dipilih dari interval Monte Carlo, bukan satu angka estimasi yang rapuh. | **Estimasi subnasional rapuh** (TC > 100% di Banten dan kota-kota): tampilkan porsi resmi + interval, dan baca kab/kota per kawasan. |
| **Menjangkau tanpa HP pasien**: rontgen keliling dan CAD bekerja di lapangan, sehingga tidak bergantung pada akses digital warga di wilayah tertinggal. | **Papua Pegunungan butuh lebih dari rontgen**: celah pengobatan (TSR 56%) memerlukan pendampingan minum obat, bukan hanya penemuan. |

#### 7. Analisis S.W.O.T
**STRENGTHS**
- **Rekomendasi WHO**: CAD direkomendasikan WHO untuk skrining dan triase TB usia ≥15 tahun.
- **Statistika yang jujur pada ketidakpastian**: interval WHO, Monte Carlo 20.000 skenario untuk penyebut, *funnel plot* dengan koreksi *overdispersion*, dan bootstrap Theil.
- **Data resmi berlapis**: WHO (nasional), BPS (38 provinsi), Kemenkes (34 provinsi), dan Jateng (35 kab/kota).

**WEAKNESSES**
- **Penyebut subnasional rapuh**: estimasi insidensi provinsi dan kab/kota menghasilkan TC > 100% di beberapa wilayah.
- **Data kab/kota baru satu provinsi**: optimasi baru didemokan di Jawa Tengah.
- **Asosiasi ekologis**: korelasi tingkat provinsi tidak membuktikan sebab-akibat.

**OPPORTUNITIES**
- **Program CKG & penemuan kasus aktif nasional**: infrastruktur skrining massal sedang dibangun dan butuh alat penentu prioritas.
- **Rontgen portabel yang sudah dikirim ke daerah prioritas** dapat langsung dijadwalkan dengan TEMU-Rute.
- **CAD buatan dalam negeri** (TBScreen.AI UGM) membuka jalan validasi dan kemandirian teknologi.

**THREATS**
- **Stigma TB** dapat menurunkan partisipasi skrining.
- **Kapasitas TCM & logistik obat** bisa menjadi hambatan baru ketika penemuan kasus meningkat.
- **Overdiagnosis tanpa konfirmasi bakteriologis** dapat menggelembungkan notifikasi tanpa menambah kasus nyata.

#### Kesimpulan
**Prelude**: Indonesia sudah menemukan lebih banyak penderita TB daripada sebelumnya, tetapi **±241 ribu orang per tahun masih tak terhitung**. Data menunjukkan mereka hilang bukan karena miskin, melainkan karena tidak dicari di tempat yang tepat. **TEMU-TB** mengubah data menjadi jadwal: ke mana rontgen dikirim, siapa yang disaring, dan bagaimana AI mempercepat pembacaan. Setiap kasus yang ditemukan adalah satu rantai penularan yang diputus.

**Data**: WHO GTB 2000–2024; BPS 2024–2025; Profil Kesehatan 2023; SKI 2023; Portal Data Jateng 2024. Efektivitas di lapangan belum diukur; angka optimasi dan triase adalah `[SIMULASI]`.  
**Link**: `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb`, `analysis/exports/tb_kasus_hilang.json`, & `analysis/exports/CLAIMS_REGISTER_TB.md` *(tampilkan via **QR Code Sumber Data & Notebook** di sudut kanan bawah poster)*.  
**Visualisasi**: Siluet-siluet transparan dari Header kini berubah berwarna penuh saat dilewati mobil rontgen bertanda TEMU-TB + mockup layar dasbor + QR Code.

---

## Lampiran Desain: Peta Aset Grafik

| Bagian poster | File grafik | Catatan desain |
|---|---|---|
| Latar Belakang — celah nasional | `figures/tb_01_celah_nasional_2000_2024.png` | Gambar ulang sebagai vektor; pertahankan pita interval WHO |
| Pembahasan — peta utama | `figures/tb_02_peta_kasus_hilang_lisa_2025.png` (panel kiri) | Elemen visual terbesar di Pembahasan |
| Pembahasan — uji penyebut | `figures/tb_03_montecarlo_kasus_hilang_2022.png` | Sisipan kecil 5 provinsi teratas saja |
| Pembahasan — plot twist | `figures/tb_04_paradoks_kaya_tapi_hilang.png` | Lingkari 9 provinsi "kaya tapi hilang" |
| Pembahasan — dua celah | `figures/tb_05_kaskade_tc_tsr.png` | Ubah jadi corong 100 ikon orang |
| Solusi — studi kasus Jateng | `figures/tb_06_funnel_provinsi_kabkota.png`, `figures/tb_07_optimasi_rontgen_jateng.png` | Tampilkan catatan "kota > 100% karena lokasi fasilitas" |
| Solusi — triase CAD | `figures/tb_08_simulasi_triase_cad.png` | Wajib berlabel `[SIMULASI]` + `[ASUMSI]` |

**Larangan klaim di poster:** jangan menyebut akurasi CAD dari model tim sebagai kinerja di Indonesia; jangan menyebut platform "menurunkan kematian"; jangan menulis korelasi provinsi sebagai sebab-akibat; jangan mencampur angka WHO dari edisi laporan berbeda; jangan menulis parameter akurasi simulasi CAD sebagai fakta.
