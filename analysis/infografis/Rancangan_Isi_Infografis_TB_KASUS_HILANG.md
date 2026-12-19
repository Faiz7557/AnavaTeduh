# Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada
`[Nama Perguruan Tinggi]`  
`“[Nama Tim]”`

**Tema** : *Indonesia in Data: Towards Inclusive and Sustainable National Development* (*ATLAS — Art That Lets Analysis Speak*)  
**Subtema** : Ketimpangan Sosial (*Social Inequality*)  
**Target SDGs** : **SDG 3** (Target 3.3: Akhiri Epidemi TB · Target 3.8: Cakupan Kesehatan Semesta) · **SDG 10** (Target 10.2: Inklusi & Pemerataan Akses)  
**Judul** : **YANG TAK TERHITUNG: Memetakan Ratusan Ribu Kasus TB yang Hilang, Mengirim Rontgen ke Tempat yang Tepat**

---

## Research Questions
1. Seberapa besar celah antara kasus TB yang diperkirakan dan yang benar-benar ditemukan di Indonesia, dan di provinsi mana porsi kasus hilang paling menumpuk?
2. Apakah kasus TB hilang mengikuti kemiskinan, atau justru mengungkap paradoks lemahnya sistem deteksi aktif—termasuk perbedaan celah penemuan vs celah pengobatan?
3. Lantas, bagaimana data spasial, uji ketidakpastian penyebut, optimasi jadwal rontgen keliling, dan triase AI (CAD) dipadukan menjadi sistem prioritas skrining yang adil dan terukur?

---

## Bagian Infografis
- **Header**: 15%
- **Latar Belakang**: 20%
- **Pembahasan**: 25% *(9% + 10% + 6%)*
- **Solusi dan Kesimpulan**: 40%

**Alur Data Storytelling**: *Ilusi Tertangani* (839 ribu kasus TB ditemukan pada 2024—tertinggi sejak 2000) → *Plot Twist Tersembunyi* (±241 ribu kasus tetap tak tercatat tiap tahun; 36 dari 38 provinsi belum capai target 90%) → *Bukti Paradoks & Ruang* (kasus hilang tak mengikuti kemiskinan, ρ = −0,03 terhadap IPM; 9 provinsi "kaya tapi hilang"; 4 klaster K-Means & dua celah ekstrem Papua Pegunungan) → *Aksi Terarah* (**TEMU-TB**: peta prioritas tahan ketidakpastian + optimasi rute rontgen keliling yang menemukan ±2,4× lebih banyak kasus dalam simulasi Jateng + triase CAD yang menghemat ±3–4× tes TCM per kasus) → *Realitas 2030* (kurasi lanjutan: target 65/100.000 menuntut insidensi turun 25,6% per tahun; menemukan 90% kasus pada 2027 mencegah ±670 ribu kematian dalam 10 tahun tetapi belum cukup tanpa pencegahan; lihat `Knowledge Base/14_KURASI_LANJUTAN_TB.md`).

---

## Isi Infografis

### Bagian I: Header (15%)

#### Header
**Prelude**: Tahun 2024, Indonesia menemukan lebih banyak penderita TB daripada tahun mana pun dalam catatan WHO sejak 2000. Kedengarannya seperti kemenangan—sampai kita menghitung siapa yang masih tertinggal: setiap tahun, ratusan ribu orang batuk berminggu-minggu, menularkan di sekitarnya, dan tak pernah tercatat. Menemukan mereka dimulai dari memetakan di mana sistem pencarian kita masih buta.

**Data**: WHO Global TB Programme 2000–2024; BPS *Kasus Penyakit Menurut Provinsi* 2024–2025 (38 provinsi); Profil Kesehatan Indonesia 2023 (data 2022, 34 provinsi); SKI 2023 Dalam Angka; Portal Data & BPS Jawa Tengah 2024 (35 kab/kota).  
**Link**: Pembahasan (`analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb`).  
**Visualisasi**: Panorama warga di permukiman padat Indonesia: sekitar empat per lima sosok tampil utuh berwarna penuh (kasus TB ditemukan), sedangkan seperlima sisanya tampil sebagai siluet transparan bertanda tanya yang mulai tersinari pancaran pemindai rontgen keliling, disertai badge **SDG 3.3, 3.8 & SDG 10.2**.

---

### Bagian II: Latar Belakang (20%)
> **PITA CERITA 1 — DI BALIK REKOR PENEMUAN TB TERBESAR SEJAK 2000, RATUSAN RIBU PENDERITA MASIH TAK TERCATAT**

#### Tahukah Kamu? TB Masih Merenggut Lebih dari 300 Nyawa Setiap Hari
**Tahukah Kamu?**: WHO memperkirakan **1,08 juta orang** di Indonesia terkena TB pada 2024 (rentang 905 ribu–1,23 juta) dengan **126 ribu kematian**—setara **±345 orang meninggal setiap hari** (hitung tim: 126.000 ÷ 365). Indonesia sekaligus memikul celah notifikasi terbesar di dunia, menyumbang sekitar **10% dari celah global** (WHO *Global TB Report* 2025).

**Prelude**: Tuberkulosis bukan penyakit yang tak bisa diobati—obat 6 bulan menyembuhkan mayoritas pasien. Masalahnya, pengobatan hanya menjangkau orang yang **ditemukan**; setiap penderita yang tak terdiagnosis terus menyambung rantai penularan di rumah dan tempat kerja.

**Data**: WHO Global TB Programme 2000–2024 (`tb_who_idn_2000_2024.csv`).  
**Link**: `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb` (Seksi 2); `analysis/exports/CLAIMS_REGISTER_TB.md`.  
**Visualisasi**: Kotak *hook* *"Tahukah Kamu?"* berikon paru-paru + angka penarik perhatian **345 jiwa/hari** dan grafik area 25 tahun (2000–2024) yang memperlihatkan selisih antara kurva estimasi WHO (+ pita interval) dan kurva kasus ternotifikasi.

![25 Tahun Celah Estimasi vs Notifikasi TB Indonesia 2000–2024](svg_tb/LB_A_celah_nasional_25thn.png)

#### 241 Ribu Kasus Hilang dalam Setahun — Akumulasi 3,8 Juta dalam Satu Dekade
**Prelude**: Setelah anjlok saat COVID-19 (384 ribu notifikasi pada 2020), penemuan TB melonjak tajam hingga **839.018 kasus** pada 2024. Namun garis estimasi WHO tetap jauh di atasnya: selisih tahun 2024 masih **±241 ribu kasus** (rentang 66–391 ribu), dan sepanjang **2015–2024** menumpuk **±3,80 juta kasus** yang tidak pernah masuk catatan resmi.

- **Tambahan minimal menuju target 90%**: Indonesia masih harus menemukan **±133 ribu kasus baru tambahan per tahun** (basis WHO 2024; setara ±213 ribu pada penyebut estimasi Kemenkes 2022).
- **Kesenjangan 38 provinsi**: Cakupan penemuan (*Treatment Coverage*/TC) nasional bertahan di **79%** pada 2024 dan 2025. Hanya **2 dari 38 provinsi**—Jawa Barat (97%) dan Banten (112%)—yang melampaui target 90%.
- **Ketimpangan yang menetap**: Peringkat antarprovinsi bukan fluktuasi satu tahun (korelasi Spearman 2024–2025 = **0,95**; 7 dari 10 provinsi terbawah tetap sama di kedua tahun).

**Data**: WHO GTB 2000–2024; BPS *Kasus Penyakit Menurut Provinsi* 2024–2025 (38 provinsi).  
**Link**: `analysis/data/processed/tb_provinsi_38_master.csv`; notebook `03_TB`, Seksi 2 & 3.  
**Visualisasi**: Baris 38 batang terurut cakupan penemuan (TC) 2025 dari **Papua Pegunungan (41%)** hingga **Banten (112%)** dengan garis vertikal target **90%**—menyorot bahwa 36 dari 38 provinsi (95%) masih berada di bawah target.

![Cakupan Penemuan TB 38 Provinsi 2025 vs Target 90%](svg_tb/LB_B_strip_38prov_target90.png)

---

### Bagian III: Pembahasan (25%)
> **PITA CERITA 2 — DI MANA KASUS HILANG MENUMPUK, DAN MENGAPA BUKAN DI TEMPAT YANG KITA DUGA?**

#### Peta Kasus Hilang & Uji Kejujuran Penyebut: Bukan Hanya Soal Papua (9%)
**Prelude**: Secara persentase, porsi kasus yang belum ditemukan paling tinggi di **Papua Pegunungan (59%)**, **Bengkulu (52%)**, **Kepulauan Riau (50%)**, dan **Kalimantan Timur (48%)**. Rata-rata tertimbang penduduk di Jawa sudah mencapai **88,5%**, sedangkan luar Jawa lain baru **68,0%** dan Tanah Papua **65,1%**.

![Peta 38 Provinsi Porsi Kasus Hilang TB 2025 dan Klaster LISA](svg_tb/P1_A_peta_kasus_hilang_lisa.png)

![Uji Ketahanan Penyebut Monte Carlo 20.000 Skenario Top 6 Provinsi](svg_tb/P1_B_montecarlo_top6.png)

**Ketimpangan antarwilayah nyata, namun jumlah absolut sensitif terhadap penyebut**: Dekomposisi Theil menunjukkan **46%** ketimpangan porsi hilang berasal dari jurang antar-3 wilayah (interval bootstrap 26–81%). Uji spasial LISA (lolos koreksi FDR) menangkap klaster penemuan tinggi yang terkumpul di Jawa (DKI, Jabar, Jateng, DIY), sementara autokorelasi nasional lemah (Moran's I = **0,14**, p = 0,044; tidak lolos koreksi FDR, jadi sebut sebagai indikasi lemah).

**Uji ketahanan Monte Carlo (20.000 skenario, data 2022)**: Jika dihitung dengan estimasi Kemenkes 2022, Sumatera Utara tampak nomor satu (±31,7 ribu kasus hilang). Namun ketika penyebut estimasi diuji ulang dalam 20.000 skenario realokasi, **Jawa Timur** dan **Jawa Tengah** hampir selalu menempati 5 besar (probabilitas ≥99%), sedangkan peringkat Sumatera Utara berayun lebar dari 2 hingga 19. Karena itu, peta utama menyajikan **porsi hilang resmi BPS 2025**, sementara volume absolut ditampilkan bersama rentang ketidakpastiannya.

**Data**: BPS 2025 (38 prov); Profil Kesehatan 2023 (data 2022, 34 prov); WHO 2022; LISA *k-NN* & 20.000 simulasi Monte Carlo penyebut.  
**Link**: `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb` (Seksi 4, 5, & 7); `analysis/data/processed/tb_montecarlo_kasus_hilang_2022.csv`.  
**Visualisasi** *(ruang 9% poster; visual 78%, teks 22%)*: Peta choropleth 38 provinsi (gradasi merah-krimson = porsi hilang 2025 + garis batas LISA Jawa) sebagai jangkar visual terbesar Bab III, didampingi sisipan *dot-and-interval* 6 provinsi teratas simulasi Monte Carlo. Berkas: `analysis/infografis/svg_tb/P1_A_peta_kasus_hilang_lisa.svg` & `P1_B_montecarlo_top6.svg`.

#### Plot Twist: Kasus Hilang Tidak Mengikuti Kemiskinan — 4 Tipologi Provinsi (10%)
**Prelude**: Intuisi umum menduga kasus TB hilang menumpuk di provinsi termiskin. Data 38 provinsi membantahnya: cakupan penemuan TB **tidak berkorelasi** dengan kemiskinan (ρ = **−0,11**) maupun IPM (ρ = **−0,03**), dan tidak ada satu pun variabel makro yang bermakna pada regresi *fractional logit*.

![Paradoks Kaya Tapi Hilang: IPM vs Cakupan Penemuan TB 2025](svg_tb/P2_A_paradoks_kaya_tapi_hilang.png)

![Kontras Kaskade 100 Kasus: Nasional vs Kepulauan Riau vs Papua Pegunungan](svg_tb/P2_B_kontras_kepri_papua_jateng.png)

**Sembilan provinsi "kaya tapi hilang"**: Ada **9 provinsi** dengan IPM di atas median nasional (>74,8) namun penemuan kasus di bawah median (<72%)—dipimpin **Kepulauan Riau** (IPM 80,5; TC 50%) dan **Kalimantan Timur** (IPM 79,4; TC 52%), bersama Bengkulu, Sumbar, Babel, Jambi, Sulsel, Sulut, dan Aceh. Pesannya tajam: kasus hilang bukan semata karena warga miskin, melainkan karena **tidak dicari secara aktif**.

**Mini-Kasus Nyata di Lapangan**:
- **Kasus 1 — Kepulauan Riau (*"Kaya Tapi Hilang"*)**: IPM **80,5** (papan atas nasional) dan kemiskinan hanya **4,4%**, tetapi separuh kasus TB tak tercatat (TC **50%**; TSR **82%**; hanya **41/100** tuntas sembuh). Menunjukkan perlunya pencarian aktif berbasis data lokasi—bukan menunggu pasien datang.
- **Kasus 2 — Papua Pegunungan (*"Dua Celah Ekstrem"*)**: Satu-satunya provinsi dengan ketimpangan ganda: hanya **41%** kasus ditemukan dan **56%** yang berhasil sembuh, sehingga baru **23 dari 100** kasus estimasi tertangani tuntas (IPM 54,9; P0 30,0%). Wajib ditangani lewat paket ganda rontgen portabel + pendampingan obat.

![Konsentrasi Kasus Hilang dan Dekomposisi Ketimpangan Theil](svg_tb/P2_C_konsentrasi_theil.png)

![Kartu 4 Klaster Tipologi K-Means TB Indonesia 2025](svg_tb/P2_D_kartu_4klaster_tb.png)

- **Klaster 1, Penemuan Rendah, Pengobatan Baik (Prioritas Skrining Aktif)**: **25 prov** (40,8% penduduk—termasuk seluruh 9 provinsi "kaya tapi hilang"); median TC **65%** (hilang 35%), TSR **84%**, IPM **74,9**, kemiskinan **7,4%**.
- **Klaster 2, Penemuan Tinggi (Fokus Kantong Kawasan)**: **7 prov** (57,1% penduduk—Jawa & Bali); median TC **84%**, TSR **86%**, sembuh **68/100**—namun Jatim & Jateng tetap memikul volume hilang absolut terbesar.
- **Klaster 3, Terpencil–Miskin (Tanah Papua non-Pegunungan)**: **5 prov** (1,5% penduduk—Papua, Papua Barat, Papua Barat Daya, Papua Tengah, Papua Selatan); median TC **81%**, TSR **75%**, kemiskinan **19,7%**; fokus penguatan logistik & retensi obat.
- **Klaster 4, Dua Celah Ekstrem (Intervensi Paket Ganda)**: **1 prov** (0,5% penduduk—Papua Pegunungan); TC **41%**, TSR **56%**, hanya **23/100** sembuh, kemiskinan **30,0%**.

*Kartu: angka = median provinsi per klaster; bulatan = kuartil relatif antar-klaster. Klaster K-Means $k = 4$ mencapai stabilitas ARI median 0,71 terhadap 200 inisialisasi acak.*

**Data**: BPS 2025 (38 prov: TC, TSR, IPM, P0, penduduk); SKI 2023 (prevalensi DM & merokok); K-Means $k=4$; Profil Kesehatan 2023 (konsentrasi 2022: 16/34 prov menampung 80% kasus hilang).  
**Link**: `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb` (Seksi 5, 6, 8, & 9); `analysis/data/processed/tb_provinsi_38_master.csv`.  
**Visualisasi** *(ruang 10% poster; visual 80%, teks 20%)*: Diagram sebar IPM vs TC 2025 menyorot 9 provinsi "kaya tapi hilang" (`ρ = −0,03`), grafik kontras kaskade 100 kasus (Nasional vs Kepri vs Papua Pegunungan) + 2 kartu mini-kasus nyata, batang konsentrasi `47% prov → 80% kasus hilang` & `46% Theil antarwilayah`, serta 4 kartu klaster K-Means. Berkas: `analysis/infografis/svg_tb/P2_A_paradoks_kaya_tapi_hilang.svg` – `P2_D_kartu_4klaster_tb.svg`.

#### Lantas, Apa Tiga Celah yang Membiarkan Kasus TB Terus Hilang? (6%)
**Prelude**: Peta 38 provinsi dan analisis kaskade menunjuk tiga titik bocor utama yang membuat ratusan ribu penderita lolos setiap tahun.

![Tiga Celah Lapangan Penanggulangan TB Indonesia](svg_tb/P3_A_tiga_celah_donat_tb.png)

- **Deteksi belum merata lintas provinsi**: **95%** provinsi (36 dari 38) gagal mencapai target penemuan 90% pada 2025—termasuk provinsi ber-IPM tinggi yang pencariannya masih pasif.
- **Skrining belum terarah & belum bertriase rontgen/AI**: Dalam simulasi ilustratif (prevalensi 1%), triase rontgen+CAD (sensitivitas 90%) memangkas kebutuhan tes cepat molekuler (TCM) hingga **70%** (3.038 vs 10.000 tes; ~3× lebih hemat per kasus, dan hingga 83% atau ~4,6× pada sensitivitas 80%), membebaskan kapasitas lab dari antrean tes berlebih.
- **Dua celah terpisah antara menemukan & menyembuhkan**: Korelasi TC dan TSR nyaris nol (ρ = **+0,02**). Secara nasional, **33%** kasus estimasi belum berujung sembuh (baru **67 dari 100** ditemukan dan berhasil diobati); di Papua Pegunungan, celah gandanya menembus **77%** (baru **23 dari 100**).

> **JANGKAR HUKUM & GLOBAL**: *"Perpres RI No. 67 Tahun 2021 menetapkan target eliminasi TB 2030 dan cakupan penemuan kasus 90%, sementara pedoman skrining WHO merekomendasikan triase rontgen berbantuan AI (CAD) bagi usia ≥15 tahun—tinggal menerjemahkannya menjadi jadwal rontgen keliling berbasis data kawasan."*

**Transisi menuju solusi**: Jika kasus hilang bukan karena kemiskinan melainkan karena tidak dicari di tempat yang tepat, bagaimana data mengubah cara kita mengirim rontgen dan membaca hasilnya? Dari sinilah **TEMU-TB** hadir!

**Data**: BPS 2025 (38 prov); Simulasi triase CAD berbasis parameter ilustratif (prevalensi 0,5%–2%, AUC CAD 0,90); Perpres RI No. 67/2021; WHO Consolidated Guidelines on TB Screening.  
**Link sumber**:
- WHO Global TB Programme: `https://www.who.int/teams/global-tuberculosis-programme/data`
- BPS Kasus Penyakit Menurut Provinsi (2024–2025): `https://www.bps.go.id`
- Kemenkes Profil Kesehatan Indonesia 2023 & SKI 2023: `https://kemkes.go.id`
- Portal Data Jawa Tengah (35 Kab/Kota 2024): `https://data.jatengprov.go.id`
- Perpres RI No. 67 Tahun 2021: `https://peraturan.bpk.go.id`

**Catatan sumber ringkas untuk poster**: WHO GTB 2000–2024; BPS 38 Prov 2024–2025; Profil Kesehatan 2023 (data 2022); SKI 2023; Portal Data Jateng 2024 (35 kab/kota). Angka alokasi rontgen dan triase CAD merupakan hasil simulasi berbasis parameter ilustratif.  
**Catatan interpretasi untuk laporan**: Estimasi insidensi subnasional mengandung ketidakpastian penyebut (4 provinsi 2022 & Banten 2025 mencatat TC >100%; 6 kota di Jateng >100% akibat pencatatan berbasis lokasi fasilitas kesehatan). Karena itu, angka 2022 dan 2025 tidak dicampur, peta utama menampilkan porsi resmi BPS 2025, volume absolut disertai interval Monte Carlo, dan analisis kab/kota dibaca per kawasan layanan. Semua korelasi provinsi bersifat ekologis (tidak membuktikan sebab-akibat langsung).

**Visualisasi** *(ruang 6% poster; visual 62%, teks 38%)*: Tiga donat klinis (`95%`, `70%`, `33%`) sebagai pusat perhatian, didampingi kotak kutipan Jangkar Hukum Perpres 67/2021 & WHO CAD sebelum masuk ke blok solusi **TEMU-TB**. Berkas: `analysis/infografis/svg_tb/P3_A_tiga_celah_donat_tb.svg`.

---

### Bagian IV: Solusi dan Kesimpulan (40%)
> **PITA CERITA 3 — LANTAS, BAGAIMANA KITA MENEMUKAN MEREKA YANG TAK TERHITUNG?**

#### Kenalkan TEMU-TB: Cari di Tempat yang Tepat, Baca dengan Cepat
**Prelude**: Ratusan ribu kasus hilang bukan karena warganya miskin, melainkan karena pencarian masih menunggu di poli. **TEMU-TB** adalah dasbor keputusan bagi Dinas Kesehatan yang memadukan peta prioritas tahan ketidakpastian, pengoptimal jadwal rontgen keliling per kawasan, triase rontgen berbantuan AI (CAD) rekomendasi WHO, dan pelacakan tindak lanjut hingga pengobatan. Pada simulasi studi kasus 35 kab/kota Jawa Tengah (4 unit × 220 hari), alokasi rute optimal menemukan **±2,4× lebih banyak kasus** dibanding alokasi proporsional penduduk (median 500 skenario **2,36×**; rentang 1,9–2,7×).

#### 2. Empat Fitur Unggulan TEMU-TB
- **TEMU-Peta**: Peta porsi kasus hilang 38 provinsi & kab/kota dilengkapi interval ketidakpastian Monte Carlo dan *funnel plot* untuk memisahkan kinerja tertinggal nyata dari variasi acak.
- **TEMU-Rute**: Pengoptimal jadwal rontgen keliling berbasis alokasi *greedy* (optimal pada kurva hasil menurun) yang merekomendasikan kawasan prioritas dan jumlah hari kerja per unit.
- **TEMU-Baca**: Triase rontgen dada berbantuan AI (CAD) di lapangan tanpa menunggu radiolog; ambang skor dapat digeser setiap hari menyesuaikan kapasitas tes cepat molekuler (TCM) setempat.
- **TEMU-Lacak**: Pemantauan berantai dari hasil rontgen abnormal → tes dahak/TCM → mulai minum obat → sembuh, menutup kebocoran *lost to follow-up* khususnya di wilayah celah ganda.

#### 3. Alur Kerja
Dari pemetaan celah hingga rantai penularan terputus, **TEMU-TB** bergerak secara **T.E.M.U.**
- **Telusuri**: Petakan wilayah dengan kasus hilang tertinggi memakai cakupan penemuan resmi BPS/Kemenkes serta uji ketahanan penyebut Monte Carlo.
- **Evaluasi**: Saring anomali batas administrasi lewat *funnel plot* dan agregasi kawasan layanan—membedakan wilayah yang benar-benar tertinggal dari efek pasien lintas kota.
- **Mobilisasi**: Kirim mobil rontgen portabel ke kawasan bernilai hasil tertinggi per hari kerja, sasar kelompok berisiko (kontak serumah, lansia, penyandang DM), dan lakukan triase CAD di tempat.
- **Ukur**: Lacak setiap hasil abnormal hingga konfirmasi TCM dan tuntas pengobatan (TSR), lalu kalibrasi ulang peta prioritas setiap bulan.

![Studi Kasus Jawa Tengah: Optimasi Rontgen Keliling & Efisiensi Triase CAD](svg_tb/S1_A_optimasi_jateng_cad.png)

#### 4. Studi Kasus Nyata: Jawa Tengah & Kawasan Solo Raya (35 Kab/Kota)
- **Ketimpangan tersembunyi di provinsi berkinerja baik**: Meski TC Jawa Tengah tercatat **89,5%** (data 35 kab/kota 2024; 14.662 kasus hilang), **Kab. Klaten hanya menemukan 30%** estimasi dan menjadi satu-satunya daerah di bawah batas kontrol *funnel plot* 99,8%.
- **Artefak lokasi fasilitas & bukti tingkat kawasan**: Keenam kota di Jateng justru mencatat TC **>100%** (Kota Tegal 227%, Kota Surakarta 117%) karena kasus dicatat di lokasi faskes tempat pasien berobat. Namun saat Kota Surakarta dan 6 kabupaten penyangganya digabung, **Solo Raya tetap hanya menemukan 70%**—celahnya nyata di level kawasan.
- **Hasil simulasi alokasi (4 unit × 220 hari = 880 hari-unit)**: Alokasi optimal memusatkan jadwal pada 4 kabupaten prioritas (Klaten 377 hari, Wonogiri 216 hari, Boyolali 165 hari, Banjarnegara 122 hari) dan menemukan **1.198 kasus** vs **502 kasus** pada alokasi proporsional penduduk (**+139%**; median 500 skenario **2,36×**). Pesan utama: penjadwalan rontgen wajib ditetapkan per kawasan layanan, bukan sekat administratif tunggal.

#### 5. Sinergi Stakeholder
- **Kemenkes (Ditjen P2P) & Dinas Kesehatan Provinsi/Kab-Kota**: Pemilik dasbor **TEMU-TB**, pengelola data SITB, dan pengambil keputusan jadwal unit rontgen keliling per kawasan.
- **Puskesmas & Kader TB Komunitas**: Menyiapkan daftar sasaran risiko tinggi (kontak serumah, penyandang DM, lansia) serta mendampingi pasien abnormal menuju TCM hingga tuntas obat.
- **BPJS Kesehatan & Program Cek Kesehatan Gratis (CKG)**: Mengintegrasikan skrining rontgen bertriase CAD ke kanal skrining nasional agar biaya deteksi aktif berkelanjutan.
- **RS & Klinik Swasta (skema DPPM)**: Melaporkan kasus yang sudah didiagnosis ke SITB. Ini kunci di 8 provinsi bertipe "celah pelaporan" (Papua, NTT, Kalsel, DIY, Sulbar, NTB, Bengkulu, Aceh; analisis lanjutan Seksi 16a).
- **Kampus & Pengembang CAD Lokal (mis. TBScreen.AI UGM)**: Melakukan validasi prospektif akurasi CAD pada populasi Indonesia serta kalibrasi ambang skor spesifik tiap daerah.

#### 6. Proyeksi Manfaat & Mitigasi
| Proyeksi Manfaat | Mitigasi Risiko |
| :--- | :--- |
| **Penemuan jauh lebih produktif per hari kerja**: Simulasi Jawa Tengah menemukan **±2,4×** lebih banyak kasus dibanding alokasi proporsional penduduk (rentang 500 skenario 1,9–2,7×). | **Sensitivitas parameter lapangan**: Output bergantung pada kapasitas harian dan faktor pengayaan risiko; sajikan rentang ketidakpastian dan lakukan kalibrasi saat *pilot* kawasan. |
| **Kapasitas TCM lebih efisien**: Simulasi ilustratif triase rontgen+CAD memangkas kebutuhan TCM **±3–4×** per kasus ditemukan (hemat 70%–83% tes dibanding uji semua). | **Validasi lokal CAD belum teruji**: Jangan gunakan akurasi dataset luar negeri sebagai klaim klinis Indonesia; wajib validasi lokal (mis. bersama TBScreen.AI UGM/CAD4TB) sebelum adopsi penuh. |
| **Prioritas tahan kerapuhan penyebut**: Pemilihan provinsi & kawasan memakai porsi resmi + interval Monte Carlo + *funnel plot*, bukan satu angka mentah yang rapuh. | **Bias pencatatan lintas kota (TC >100%)**: Baca kinerja subnasional secara agregat kawasan layanan (seperti Solo Raya) agar kabupaten penyangga tak salah dinilai. |
| **Hemat biaya**: Dalam simulasi per 10.000 orang berisiko, rontgen + CAD menemukan kasus terbanyak (±64) dengan ±Rp27 juta per kasus. ICER-nya ±0,08× PDB per kapita per DALY, dan rontgen + radiolog jarak jauh **didominasi** (analisis lanjutan Seksi 19). | **Angka biaya masih asumsi**: Biaya operasional, lisensi CAD, dan TCM bersumber dari asumsi dan literatur. Tampilkan sebagai simulasi dan kalibrasi saat pilot. |
| **Mencegah kematian dalam skala besar**: Model transmisi terkalibrasi WHO 2024 memperkirakan CDR 90% pada 2027 mencegah ±670 ribu kematian 2025–2035 (rentang 580–720 ribu). | **Penemuan saja tidak cukup untuk 2030**: Bahkan CDR 99% menyisakan insidensi 2030 ≥ 96/100.000 (target 65). Posisikan TEMU-TB sebagai satu pilar bersama TPT, gizi, dan pengendalian DM/rokok. |
| **Inklusif tanpa bergantung HP pasien**: Mobil rontgen portabel & CAD datang langsung ke permukiman dan puskesmas, menjangkau warga tanpa gawai atau akses internet. | **Wilayah celah ganda (Papua Pegunungan)**: Skrining saja tidak cukup saat TSR hanya 56%; kombinasikan rontgen portabel dengan pengawas minum obat (PMO) & jaminan logistik. |

#### 7. Analisis S.W.O.T
**STRENGTHS**
- **Berbasis Rekomendasi WHO & Perpres 67/2021**: Triase CAD direkomendasikan WHO untuk usia ≥15 tahun dan selaras target penemuan 90%.
- **Disiplin Statistik pada Ketidakpastian**: Memadukan interval WHO, Monte Carlo 20.000 skenario, dekomposisi Theil (bootstrap), dan *funnel plot* terkoreksi *overdispersion*.
- **Tidak Bergantung Gawai Warga**: Infrastruktur operasional berada di sisi Dinkes/puskesmas (mobil rontgen + dasbor), cocok untuk wilayah tertinggal.

**WEAKNESSES**
- **Penyebut Subnasional Masih Rapuh**: Estimasi insidensi daerah masih menghasilkan TC >100% di Banten dan 6 kota Jateng akibat aliran pasien lintas batas.
- **Uji Alokasi Kab/Kota Baru 1 Provinsi**: Demonstrasi optimasi rute rontgen saat ini baru menggunakan data 35 kab/kota Jawa Tengah.
- **Korelasi Ekologis & Parameter Ilustratif**: Analisis lintas provinsi tak membuktikan kausalitas; parameter akurasi CAD dan pengayaan risiko masih berupa simulasi.

**OPPORTUNITIES**
- **Momentum Program CKG & Pengadaan Rontgen Portabel**: Unit rontgen portabel Kemenkes di daerah prioritas langsung membutuhkan mesin penjadwalan seperti TEMU-Rute.
- **Ekosistem Riset CAD Dalam Negeri**: Kehadiran inisiatif lokal seperti **TBScreen.AI UGM** membuka jalan validasi klinis Indonesia dan kemandirian alat.
- **Replikasi Lintas Kawasan**: Pipa analisis siap langsung direplikasi ke provinsi "kaya tapi hilang" (Kepri, Kaltim) dan bervolume tinggi (Jatim, Sumut) begitu data SITB kab/kota terhubung.

**THREATS**
- **Stigma Sosial TB di Masyarakat**: Kekhawatiran diskriminasi dapat menurunkan tingkat kehadiran warga pada hari skrining rontgen keliling.
- **Kemacetan Kapasitas TCM & Logistik Obat**: Lonjakan penemuan kasus berisiko memicu antrean kartrid TCM dan putus obat bila tidak disiapkan serentak.
- **Risiko *Overdiagnosis* Tanpa Konfirmasi Lab**: Mengandalkan pembacaan radiologis tanpa disiplin konfirmasi bakteriologis TCM dapat menggelembungkan notifikasi semu.

#### Kesimpulan
**Prelude**: Indonesia sudah menemukan lebih banyak penderita TB daripada sebelumnya, namun **±241 ribu orang per tahun masih tak terhitung**. Data provinsi tidak menemukan kaitan antara kasus hilang dan kemiskinan. Yang tampak justru sistem deteksi yang belum mencari di tempat yang tepat, ditambah kasus yang sudah didiagnosis tetapi tidak tercatat—baik di 9 provinsi ber-IPM tinggi maupun kantong kawasan tertinggal. **TEMU-TB** mengubah peta ketidakpastian menjadi jadwal aksi: ke mana mobil rontgen dikirim, siapa yang diprioritaskan, dan bagaimana triase AI mempercepat rujukan ke TCM hingga tuntas obat. Setiap kasus yang ditemukan adalah satu rantai penularan yang berhasil diputus. Penemuan memang belum cukup untuk target 2030, tetapi tanpa penemuan, target itu mustahil.

**Data**: Sintesis berbasis WHO GTB 2000–2024, BPS 2024–2025, Profil Kesehatan 2023, SKI 2023, & Portal Data Jateng 2024; angka optimasi rute dan triase CAD bersifat simulasi ilustratif dan efektivitas lapangan belum diukur.  
**Link**: `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb`, `analysis/exports/tb_kasus_hilang.json`, & `analysis/exports/CLAIMS_REGISTER_TB.md` *(tampilkan via **QR Code Sumber Data, Notebook & Register Klaim** di sudut kanan bawah poster)*.  
**Visualisasi**: Alur 4 tahap mobil rontgen **T.E.M.U.** mengubah siluet transparan warga dari Header menjadi sosok utuh sehat + mockup dasbor Dinkes (**TEMU-Peta**, **TEMU-Rute Jateng**, & **TEMU-Baca CAD**) + QR Code Audit Data.

---

## Usulan Integrasi Kurasi Lanjutan (dokumen 14)

Pilihan isi baru dari Bagian II notebook. Proporsi ruang poster tidak diubah; usulan ini **menggantikan** atau **menambah sisipan kecil**.

| Bagian poster | Usulan | Aset sumber | Alasan |
| :--- | :--- | :--- | :--- |
| Latar Belakang (setelah 241 ribu) | Sisipan kecil **"Jalan ke 2030"**: insidensi 382 → target 65, laju yang dibutuhkan −25,6%/th vs historis +1,8%/th | `figures/tb_11_proyeksi_target_2030.png` (panel kiri) | Menambah urgensi ke depan, bukan hanya potret |
| Pembahasan 1 (peta) | Ganti atau lengkapi sisipan Monte Carlo dengan **peta 2 jenis kasus hilang** (celah pelaporan vs penemuan) | `figures/tb_12_sae_triangulasi.png` (panel kanan) | Pembeda kuat dari karya lain; langsung menurunkan dua jenis intervensi |
| Pembahasan 3 (tiga celah) | Donat ketiga dapat diganti "**8 provinsi: sudah terdiagnosis, tidak tercatat**" | Seksi 16a | Celah pelaporan lebih baru daripada celah pengobatan yang sudah tampil di kaskade |
| Solusi (fitur) | Tambah fitur **TEMU-Lapor** (*bridging* pelaporan RS/klinik swasta → SITB) untuk segmen celah pelaporan | dok. 14 §4–5 | Solusi mengikuti diagnosis, bukan semua wilayah diberi rontgen |
| Solusi (studi kasus) | Kalimat biaya: "biaya per kasus turun dari Rp38 juta menjadi Rp16 juta dengan alokasi optimal" | Seksi 19 | Menjawab pertanyaan "siapa yang bayar" |
| Solusi (proyeksi manfaat) | Bilah skenario model: SQ / CDR 90% / + TPT vs target 65 | `figures/tb_15_model_transmisi_skenario.png` | Jujur bahwa penemuan perlu dipadukan dengan pencegahan |
| SWOT (Weakness) | Tambah: "Efek kemiskinan tidak teridentifikasi dari data provinsi (DAG); hanya 2/16 uji lolos FDR" | Seksi 21–22 | Menunjukkan disiplin metode |

---

## Lampiran Audit: Register Klaim & Peta Aset Grafik

> **Aturan Penyajian Poster**: Pada kanvas poster A3, status sumber dan simulasi disampaikan secara **naratif alami** (mis. *"data BPS 2025"*, *"simulasi 500 skenario"*, *"estimasi WHO 2024"*) agar desain tetap bersih, sementara daftar label integritas lengkap berikut disimpan di dokumen blueprint ini dan diakses juri melalui **QR Code Register Klaim**.

| Klaim Utama | Nilai Terverifikasi | Kategori Integritas | Sumber / Seksi Notebook |
| :--- | :--- | :--- | :--- |
| Estimasi insidensi TB Indonesia 2024 | 1.080.000 (rentang 905.000–1.230.000) | `[DATA RESMI]` | WHO GTB (2024) |
| Kematian akibat TB 2024 | 126.000 (±345 jiwa/hari) | `[DATA RESMI]` + `[HASIL HITUNG TIM]` | WHO GTB / Seksi 2 |
| Kasus ternotifikasi 2024 | 839.018 kasus (vs 384.025 pada 2020) | `[DATA RESMI]` | WHO GTB |
| Celah estimasi–notifikasi 2024 | 240.982 (rentang 65.982–390.982) | `[HASIL HITUNG TIM]` | Seksi 2 |
| Akumulasi celah 2015–2024 | 3.797.628 kasus tak ternotifikasi | `[HASIL HITUNG TIM]` | Seksi 2 |
| Tambahan kasus menuju CDR 90% (2024) | 132.982 kasus/tahun (213.153 basis Kemenkes 2022) | `[HASIL HITUNG TIM]` | Seksi 2 & 13 |
| TC & TSR nasional 2025 | TC 79% · TSR 85% · hanya 2/38 prov ≥90% (95% belum) | `[DATA RESMI]` | BPS 2024–2025 |
| Stabilitas peringkat 2024–2025 | Spearman ρ = 0,95 (0,955); 7/10 terbawah tetap sama | `[HASIL HITUNG TIM]` | Seksi 3 |
| Korelasi TC 2025 vs Kemiskinan & IPM | ρ(P0) = −0,11 · ρ(IPM) = −0,03 · ρ(TC, TSR) = +0,02 | `[HASIL HITUNG TIM]` | Seksi 6 & 9 |
| 9 Provinsi "Kaya Tapi Hilang" | Kepri (IPM 80,5; TC 50%), Kaltim (79,4; 52%), Bengkulu, Sumbar, Babel, Jambi, Sulsel, Sulut, Aceh | `[HASIL HITUNG TIM]` | Seksi 8 |
| Kaskade nasional vs Papua Pegunungan | Nasional ±67/100 sembuh (33% tak tuntas) · Papua Peg. 23/100 (TC 41%, TSR 56%) | `[HASIL HITUNG TIM]` | Seksi 9 |
| Dekomposisi Theil & Konsentrasi 2022 | 46% antar-3 wilayah (boot 26–81%) · 16/34 prov (47%) = 80% kasus hilang | `[HASIL HITUNG TIM]` | Seksi 5 |
| Uji penyebut Monte Carlo (20.000 skenario) | Jatim & Jateng P(top-5) ≥ 0,99 · Sumut rank 2–19 | `[SIMULASI]` | Seksi 4 |
| Studi kasus Jateng & Solo Raya (35 kab/kota) | Klaten 30% (outlier 99,8%), 6 kota >100% (Tegal 227%), Solo Raya 70% | `[HASIL HITUNG TIM]` | Seksi 10 |
| Optimasi rute rontgen Jateng (4 unit × 220 hr) | 1.198 vs 502 kasus (+139%; median 500 skenario 2,36×, rentang 1,9–2,7×) | `[SIMULASI]` + `[ASUMSI]` | Seksi 11 |
| Efisiensi triase rontgen+CAD (prev. 1%) | Hemat 70% tes TCM (sens 90%) hingga 83% (sens 80%); ±3–4× lebih hemat per kasus | `[SIMULASI]` + `[ASUMSI]` | Seksi 12b |

| Jarak ke target 2030 | Insidensi harus turun 25,6%/th (historis 2015–2024 +1,8%/th); proyeksi 2030 ±365/100.000 | `[HASIL HITUNG TIM]` + `[SIMULASI]` | Seksi 15 |
| Dua jenis kasus hilang | 8 provinsi celah pelaporan · 22 provinsi celah penemuan (rasio diagnosis SKI/notifikasi) | `[HASIL HITUNG TIM]` | Seksi 16a |
| Kab/kota Jateng prioritas (Bayes) | 7 kabupaten P(TC<70%) ≥ 0,9 (Klaten, Semarang, Wonogiri, Magelang, Boyolali, Banjarnegara, Purworejo) | `[HASIL HITUNG TIM]` | Seksi 16b |
| TB terkait faktor risiko 2024 | Merokok 152 rb · gizi kurang 84 rb · DM 77 rb · HIV 31 rb · alkohol 17 rb | `[DATA RESMI]` | WHO / Seksi 17 |
| Dampak CDR 90% pada 2027 | ±670 rb kematian dicegah 2025–2035 (580–720 rb); insidensi 2030 ±198/100.000 | `[SIMULASI]` | Seksi 18 |
| Biaya-efektivitas rontgen + CAD | ±Rp27 jt/kasus; ICER ±0,08× PDB/kapita per DALY; Jateng optimal Rp16 jt vs proporsional Rp38 jt per kasus | `[SIMULASI]` | Seksi 19 |
| Beban kasus hilang 2024 | ±1,2 juta DALY ≈ Rp93 triliun (45–150) | `[SIMULASI]` | Seksi 19 |
| CAD demo tim (TBX11K, split val resmi) | AUC 0,998 (0,996–0,999); Se 90,5% / Sp 99,7% pada ambang TPP; n = 1.800 | `[PROTOTIPE]` | Seksi 12a & 20 |

**Larangan klaim wajib ditaati**: jangan menyebut akurasi CAD dari model tim atau dataset luar sebagai kinerja di Indonesia; jangan mengklaim platform "menurunkan kematian"; jangan menulis korelasi provinsi sebagai hubungan sebab-akibat; jangan mencampur angka WHO dari edisi laporan berbeda atau data 2022 dengan 2025; jangan menyajikan parameter akurasi simulasi CAD sebagai fakta klinis lapangan; jangan menyebut rasio diagnosis/notifikasi sebagai angka *under-reporting* resmi; jangan menulis "kemiskinan tidak berpengaruh" (yang benar: tidak ada asosiasi yang terdeteksi di tingkat provinsi); sajikan angka model transmisi dan CEA selalu dengan rentang dan kata "simulasi".

### Peta Aset Grafik Poster (`analysis/infografis/svg_tb/`)

| Bagian Poster | Berkas Aset (`svg_tb/`) | Peran Visual Utama |
| :--- | :--- | :--- |
| Latar Belakang — Skala Nasional | `LB_A_celah_nasional_25thn.svg/.png` | Grafik area 25 tahun WHO (estimasi+interval vs notifikasi + arsir kasus hilang) |
| Latar Belakang — 38 Provinsi | `LB_B_strip_38prov_target90.svg/.png` | 38 batang terurut TC 2025 vs garis target 90% (hanya 2/38 lolos) |
| Pembahasan 1 — Peta Utama | `P1_A_peta_kasus_hilang_lisa.svg/.png` | Choropleth 38 prov porsi hilang 2025 + outline klaster LISA Jawa |
| Pembahasan 1 — Uji Penyebut | `P1_B_montecarlo_top6.svg/.png` | Grafik titik + interval 90% Monte Carlo 20.000 skenario top-6 |
| Pembahasan 2 — Plot Twist | `P2_A_paradoks_kaya_tapi_hilang.svg/.png` | Scatter IPM vs TC 2025 menyorot 9 provinsi "kaya tapi hilang" (ρ = −0,03) |
| Pembahasan 2 — Kaskade & Kontras | `P2_B_kontras_kepri_papua_jateng.svg/.png` | Kontras kaskade 100 kasus: Nasional vs Kepri vs Papua Pegunungan |
| Pembahasan 2 — Konsentrasi | `P2_C_konsentrasi_theil.svg/.png` | 2 batang konsentrasi (47% prov → 80% hilang; 46% Theil antarwilayah) |
| Pembahasan 2 — Tipologi | `P2_D_kartu_4klaster_tb.svg/.png` | 4 kartu klaster K-Means dengan 4-dot kuartil & angka median riil |
| Pembahasan 3 — Tiga Celah | `P3_A_tiga_celah_donat_tb.svg/.png` | 3 donat klinis: 95% prov < target · 70% hemat TCM · 33% tak tuntas sembuh |
| Solusi — Optimasi & CAD | `S1_A_optimasi_jateng_cad.svg/.png` | 2 panel berdampingan: optimasi 4 unit rontgen Jateng (+139%) & hemat tes TCM |
