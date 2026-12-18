# Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada
`[Nama Perguruan Tinggi]`
`"[Nama Tim]"`

**Tema**: *Indonesia in Data: Towards Inclusive and Sustainable National Development* (*ATLAS — Art That Lets Analysis Speak*)
**Subtema**: Ketimpangan Sosial (*Social Inequality*), dengan Transformasi Digital sebagai lensa penyampaian
**Target SDGs**:
- **SDG 10.2**: inklusi tanpa memandang umur dan disabilitas
- **SDG 3.8**: cakupan kesehatan semesta, termasuk rehabilitasi
- **SDG 3.c**: tenaga kesehatan

**Judul**: **LANGKAH YANG HILANG: Memetakan Ketimpangan Kemandirian Lansia, Menyalakan Latihan di Tangan Keluarga**
**Nama kerja platform**: **LANGKAH-ID**

> **Aturan angka.** Setiap angka di bawah merujuk ID baris `analysis/exports/CLAIMS_REGISTER_SI1.md` (misalnya `[SI1-05]`). Angka tanpa ID dilarang naik ke kanvas. Angka `[SIMULASI/ASUMSI]` wajib tampil berlabel di poster.

---

## Research Questions
1. Seberapa besar dan seberapa timpang lansia Indonesia kehilangan kemandirian, setelah umur dan ketidakpastian survei diperhitungkan?
2. Apakah tenaga rehabilitasi berada di tempat lansia paling membutuhkannya? Wilayah mana yang konsisten paling tertinggal?
3. Bagaimana latihan fungsi harian dipindahkan ke tangan keluarga dan kader tanpa kehilangan pengawasan profesional, dan bagaimana dampaknya diukur dengan jujur?

---

## Bagian Infografis
- **Header**: 15%
- **Latar Belakang**: 20%
- **Pembahasan**: 25% (8% + 11% + 6%)
- **Solusi dan Kesimpulan**: 40%

**Alur data storytelling:**
1. ***Ilusi aman.*** 95% lansia tercatat mandiri.
2. ***Plot twist.*** Dari lansia 65+ yang tak aktif secara fisik, 88,7% beralasan "sudah tua". Ketergantungan naik 5,6 kali pada usia 80+. Hanya 1,3% lansia tergantung berat yang dirawat tenaga terlatih.
3. ***Bukti ruang.*** Tenaga rehabilitasi tersebar tanpa mengikuti kebutuhan (ρ ≈ 0). Papua Pegunungan hanya punya 3,9 tenaga per 100 ribu lansia. Jawa Timur, Jawa Barat, dan NTB konsisten di kuadran rawan.
4. ***Aksi.*** **LANGKAH-ID** memindahkan latihan terbukti ke rumah, dikerjakan bersama pendamping dan dipantau statistik.

---

## Isi Infografis

### Bagian I: Header (15%)

#### Header
**Prelude**: Kakek-nenek kita jarang tiba-tiba tak bisa berjalan. Kemampuan itu pelan-pelan hilang, dari bangun dari kursi, naik tangga, sampai ke kamar mandi. Hampir semuanya terjadi di rumah, ditemani keluarga yang tak pernah diajari cara melatihnya.

**Data**:
- SKI 2023 (BKPK Kemenkes; 97.339 lansia, Barthel ADL)
- BPS SUPAS 2025 (38 provinsi + 514 kab/kota)
- Susenas Maret 2025 (Statistik Penduduk Lanjut Usia 2025)
- BPS Nakes 2025
- Tabel hidup WHO 2023

**Link**: `analysis/03_SI1_LANSIA_EndToEnd.ipynb`

**Visualisasi**:
- Siluet seorang lansia yang bangkit dari kursi, diurai menjadi jejak langkah. Jejak makin samar ke kanan sebagai metafora "langkah yang hilang".
- Seorang anggota keluarga memegang HP di sampingnya.
- 3 badge SDG: 10, 3.8, dan 3.c.
- **Dilarang** memakai maskot hewan, peta petualangan, dan pohon progres, supaya tidak mirip Allo/Nyambung (lihat `Knowledge Base/10_UJI_GO_NO_GO_PLATFORM_INKLUSIF.md`).

---

### Bagian II: Latar Belakang (20%)
> **PITA CERITA 1 — INDONESIA SEDANG MENUA. SIAPA YANG MENJAGA LANGKAH MEREKA?**

#### Tahukah Kamu? Separuh Kabupaten/Kota Kita Sudah "Tua"
**Tahukah kamu?** Indonesia kini punya **34,0 juta lansia** (11,97% penduduk). Sebanyak **16 dari 38 provinsi** dan **286 dari 514 kab/kota (56%)** sudah berstruktur penduduk tua `[SI1-02]`. Kab/kota tertua:
- **Gunung Kidul** 21,49%
- **Wonogiri** 21,22%
- **Pacitan** 21,11%

9 dari 10 kab/kota tertua ada di Jawa Tengah, DIY, dan Jawa Timur `[SI1-03]`. Menjelang 2045, porsi lansia diproyeksikan mendekati **~20% (61–66 juta orang)** `[SI1-04]`.

**Prelude**: Menua itu wajar. Yang tidak wajar adalah menua tanpa ada yang melatih tubuh agar tetap mandiri.

**Data**: BPS SUPAS 2025 (tabel Mjc3OSMy, Mjc3OCMy); proyeksi BPS 2020–2050.
**Link**: `analysis/data/raw_si1/extracted/bps_lansia_pct_kabkota_2025.csv`; figur `analysis/figures/si1_01_peta_penuaan_38prov_514kab.png`.
**Visualisasi**:
- Peta choropleth % lansia per provinsi.
- Di sampingnya, *strip plot* 514 kab/kota per provinsi.
- Garis ambang 10% dan anotasi tiga kab/kota tertua.

#### "Sudah Tua, Buat Apa Olahraga?" — Alasan yang Mengunci Langkah
**Prelude**: Di antara lansia 65+ yang tidak beraktivitas fisik, **88,7%** beralasan **"sudah lansia"**. Porsi lansia yang kurang aktivitas fisik naik dari **38,4%** (60–64) ke **52,8%** (65+) `[SI1-20]`. Olahraga hanya menjadi aktivitas utama **1,55%** lansia, kalah jauh dari menonton TV (**22,37%**) `[SI1-21]`.

Padahal, latihan keseimbangan dan fungsional adalah salah satu intervensi berkepastian tertinggi di kesehatan masyarakat. Latihan semacam ini menurunkan laju jatuh **23%** (Cochrane 2019, 108 RCT, kepastian tinggi) `[KONTEKS LITERATUR]`.

**Data**: SKI 2023 Tabel 11.104 & 11.106; Susenas Maret 2025 (MjMxMSMx); Sherrington dkk. (2019).
**Link**: figur `si1_06_perilaku_pendamping_dan_jalur_layanan.png` (panel A–B).
**Visualisasi**:
- Kotak *hook* berisi kutipan "Sudah tua…" dengan donat besar **88,7%**.
- Garis kecil "kurang aktivitas fisik" menurut umur, menanjak setelah 60.

#### Dari Mandiri ke Bergantung: 1,3 Tahun Hidup di Tangan Orang Lain
**Prelude**: Ketergantungan dalam aktivitas dasar (Barthel ADL) naik tajam menurut umur `[SI1-05]`:
- **3,0%** pada usia 60–69
- **6,4%** pada usia 70–79
- **16,7%** pada usia 80+ (**5,6 kali lipat**)

Model Sullivan memperkirakan lansia usia 60 masih hidup **19,3 tahun** lagi. **±1,29 tahun** di antaranya dijalani dalam ketergantungan, yaitu **±1,58 tahun** pada perempuan dan **±1,02 tahun** pada laki-laki `[SI1-06]`. Perempuan lebih tergantung (5,6% vs 4,4%), tetapi sebagian besar karena hidup lebih lama. Setelah umur diperhitungkan, rasio perempuan/laki-laki turun dari **1,27** menjadi **1,08** `[SI1-07]`.

**Data**: SKI 2023 Tabel 8.18 × tabel hidup WHO GHO 2023 (Monte Carlo 10.000).
**Link**: figur `si1_02_kontinum_fungsi_dan_dfle60.png`.
**Visualisasi**:
- Batang bertumpuk tingkat ketergantungan (ringan → total) per kelompok umur.
- Bilah "19,3 tahun" per jenis kelamin dengan segmen merah "tahun bergantung".

---

### Bagian III: Pembahasan (25%)
> **PITA CERITA 2 — DI BALIK "95% MANDIRI", TIGA TEMUAN YANG MENGUBAH CARA KITA MENOLONG**

#### Temuan 1 — Ketimpangan Nyata, dan Datanya Sempat Salah Label
**Prelude**: Variasi ketergantungan antarprovinsi **bukan kebetulan sampling**. Cochran Q = 144,4, dengan **I² = 74%** `[SI1-09]`.

**Setelah struktur umur diperhitungkan**, provinsi dengan ketergantungan signifikan di atas harapan adalah `[SI1-10]`:
- **Papua Tengah** (3,1 kali)
- **Papua Pegunungan** (2,9 kali)
- **Aceh** (1,6)
- **Papua** (1,5)
- **Riau** (1,5)

**Estimasi area kecil Fay–Herriot** menstabilkan provinsi bersampel kecil `[SI1-11]`:
- Papua Pegunungan **10,6%** (6,9–15,8)
- Papua Tengah **9,9%** (6,6–14,5)

**Kotak "Detektif Data"**: label enam baris Tanah Papua di PDF resmi SKI 2023 ternyata tergeser. Kami memulihkannya dengan mencocokkan bobot sampel ke jumlah lansia BPS (rata galat 0,657 → 0,065). Hasilnya, angka 14,6% yang selama ini dikutip sebagai Papua Pegunungan sebenarnya milik Papua Tengah `[SI1-01]`.

**Data**: SKI 2023 Tabel 8.17 (CI 95%, N tertimbang); struktur umur BPS 2026; Fay–Herriot REML.
**Link**: figur `si1_03_ketergantungan_eblup_dan_smr.png`.
**Visualisasi** (8% poster; visual 75%, teks 25%):
- *Caterpillar plot* 38 provinsi: titik abu-abu untuk estimasi langsung, berlian merah untuk EBLUP. Nama provinsi diwarnai menurut wilayah.
- Peta mini SMR dengan garis tebal pada provinsi yang signifikan.
- Kotak kecil "Detektif Data".

#### Temuan 2 — Tenaga Rehabilitasi "Buta" Kebutuhan
**Prelude**: Indonesia hanya punya **±52 tenaga keterapian fisik per 100 ribu lansia** `[SI1-12]`. Angka ini sudah batas atas, karena kategorinya juga mencakup okupasi terapis, terapis wicara, dan akupunktur.

- **Ketimpangan antar-ujung ekstrem.** **Papua Pegunungan** hanya punya **5 tenaga untuk ±128 ribu lansia** (**3,9 per 100 ribu**), sedangkan DKI Jakarta **169** `[SI1-12]`.
- **Bukan soal Jawa vs luar Jawa.** Per lansia, Jawa (**53,7**) setara luar Jawa (**51,1**). Porsi ketimpangan antarwilayah hanya **1,7%** dari Theil; sisanya **di dalam** wilayah `[SI1-13]`.
- **Pasokan tidak mengikuti kebutuhan.** Korelasi indeks kebutuhan lansia dengan pasokan tenaga ρ = **0,07** (P5–P95: −0,14 s.d. 0,22) pada **5.000 kombinasi metode** `[SI1-15]`.
- **Konsisten paling timpang** (≥95% skema): **Jawa Barat, NTB, dan Jawa Timur** `[SI1-16]`. Papua Pegunungan menempati **peringkat 1** kesenjangan (P5–P95: 1–8) `[SI1-17]`.

**Data**:
- BPS Nakes 2025. Empat provinsi yang angkanya terpotong ≥1.000 di sumber dipulihkan sebagai interval + kendala total nasional.
- Lansia BPS 2025.
- Indikator kebutuhan Susenas 2025: keluhan kesehatan, tinggal sendiri, dan 40% pengeluaran terbawah.

**Link**: figur `si1_04_pasokan_lorenz_theil_peta.png`, `si1_05_kuadran_kebutuhan_pasokan_mc.png`.
**Visualisasi** (11% poster; visual 80%, teks 20%):
- **Visual terbesar Bab III**: scatter kuadran "kebutuhan vs pasokan" (sumbu log). Ukuran titik = jumlah lansia, warna = peluang masuk kuadran rawan.
- Kurva Lorenz (Gini 0,24).
- Batang 3 wilayah dengan anotasi "hanya 1,7%".
- Kartu mini **Jawa Timur**: tertua ke-2, pasokan ke-7 terendah, **±293 ribu lansia tidak mandiri** `[HITUNG dari SI1-02 & SKI]`.

#### Temuan 3 — Tiga Celah yang Membuat Latihan Tak Pernah Sampai ke Rumah
**Prelude**: Ketiga celah ini muncul di semua provinsi.

- **Celah dosis.** Program latihan terbukti (Otago) butuh **±36 sesi per 12 minggu**. Plafon rehabilitasi JKN hanya **24 sesi**, dan itu pun hanya di RS ber-Sp.KFR (**±3,3 Sp.KFR per 100 ribu lansia**). Jalur swasta menelan **±Rp16,2 juta** per 12 minggu `[SI1-29]`.
- **Celah pendamping.** Dari lansia tergantung berat/total `[SI1-22]`:
  - **80,8%** dirawat keluarga
  - **1,3%** dirawat tenaga terlatih
  - **4,7%** tidak dirawat siapa pun
- **Celah data.** Indonesia **tidak punya data jatuh lansia per provinsi**. Data nasional terbaik berasal dari IFLS-5 tahun 2014–15 (12,8% cedera jatuh dalam 2 tahun, usia 50+). Juga tidak ada registri fraktur `[KONTEKS LITERATUR]`.

> **JANGKAR KEBIJAKAN**: *"Permenkes 19/2024 sudah menempatkan fisioterapis sebagai tenaga minimum setiap puskesmas. Yang belum ada adalah cara melipatgandakan jangkauan satu fisioterapis ke puluhan rumah."*

**Transisi**: Lalu bagaimana latihan harian bisa sampai ke rumah tanpa kehilangan pengawasan profesional? Dari sinilah **LANGKAH-ID** hadir.

**Data**: JKN 2018; PERDOSRI 2023; Halodoc 2026; SKI 2023 Tabel 8.19; IFLS-5.
**Visualisasi** (6% poster; visual 60%, teks 40%):
- Tiga donat terakota: **36 vs 24 sesi**, **80,8% vs 1,3%**, dan **0 data jatuh provinsi**.
- Kotak jangkar kebijakan di dasar panel.
- Figur `si1_08` panel B.

---

### Bagian IV: Solusi dan Kesimpulan (40%)
> **PITA CERITA 3 — LANTAS, BAGAIMANA KITA MENGEMBALIKAN LANGKAH YANG HILANG?**

#### Kenalkan LANGKAH-ID: Latihan di Rumah, Tinjauan dari Puskesmas
**Prelude**: **LANGKAH-ID** menjadikan keluarga dan kader sebagai pelatih harian, sementara fisioterapis puskesmas bertindak sebagai peninjau. Platform berjalan di **HP pendamping/kader**, bukan HP lansia. Alasannya, akses internet lansia baru **34,13%** dan hanya **15,06%** di Papua Pegunungan `[SI1-23]`.

#### 1. Empat Fitur Unggulan
- **LANGKAH-Peta** *(Dinkes)*: Peta prioritas kuadran kebutuhan–pasokan 38 provinsi dengan peluang stabil per wilayah `[SI1-16, SI1-17]`. Fitur ini menentukan di mana pilot dan penempatan fisioterapis didahulukan.
- **LANGKAH-Skrining** *(kader posyandu)*: Tes duduk-berdiri 30 detik dan *Timed Up & Go*, lalu **triase otomatis rendah/sedang/tinggi** mengikuti World Falls Guidelines 2022 dan ambang STEADI `[ATURAN KLINIS]`. Risiko tinggi langsung dirujuk.
- **LANGKAH-Latih** *(pendamping keluarga)*:
  - Program Otago bertahap 3×/minggu dengan video pendek dan aturan berhenti (nyeri, pusing, hampir jatuh).
  - Kenaikan level hanya setelah disetujui fisioterapis.
  - Mode **kartu latihan cetak/SMS** untuk wilayah luring.
- **LANGKAH-Pantau** *(fisioterapis puskesmas)*: Antrean "perlu ditinjau" dari **alarm EWMA**. Pada simulasi, alarm ini salah alarm rata-rata hanya sekali per ±99 minggu dan menangkap penurunan 2 SD dalam ±2,5 minggu `[SI1-25]`. Fitur ini juga menampilkan kurva progres model efek campuran dan pengingat saat log latihan berhenti `[SI1-26]`.

#### 2. Alur Kerja L.A.N.G.K.A.H.
- **L**ihat: kader menyaring lansia di posyandu/ILP (30s-CST, TUG, riwayat jatuh).
- **A**tur: triase otomatis memilah tiga jalur: rujuk, latihan didampingi, atau edukasi.
- **N**yalakan: pendamping keluarga mendapat program latihan level awal.
- **G**erak bersama: latihan 3×/minggu di rumah; pendamping mencatat repetisi dan keluhan.
- **K**irim log: catatan singkat masuk ke dasbor puskesmas (video tidak pernah keluar dari HP).
- **A**wasi: alarm EWMA menandai penurunan fungsi atau putus latihan.
- **H**ubungkan: fisioterapis meninjau, menaikkan level, atau merujuk.

#### 3. Jalur Layanan Berbeda untuk Wilayah Berbeda `[SI1-24]`
- **A — Prioritas digital** *(kebutuhan tinggi, pasokan rendah, internet lansia ≥ median)*: Jawa Barat, Lampung, Sumatera Utara. Kanal: aplikasi pendamping + tele-tinjau.
- **B — Prioritas luring** *(kebutuhan tinggi, pasokan rendah, internet < median)*: Jawa Timur, NTB, Papua Pegunungan, Bengkulu, Gorontalo, Sulawesi Tengah. Kanal: kader + kartu cetak/SMS, sinkron saat ada sinyal.
- **C — Integrasi layanan** *(kebutuhan tinggi, pasokan memadai)*: rujukan ke fisioterapis puskesmas/RS.
- **D — Pencegahan umum**: edukasi dan senam terstruktur.

**Visualisasi**: peta 4 warna jalur layanan (figur `si1_06` panel D) dengan dua mockup HP di sisinya, yaitu "Pendamping" dan "Fisioterapis".

#### 4. Sinergi Stakeholder
- **Kemenkes & Dinkes provinsi/kab**: memakai LANGKAH-Peta untuk prioritas formasi fisioterapis puskesmas (amanat Permenkes 19/2024).
- **Puskesmas (ILP) & kader Posyandu Lansia**: skrining dan triase; fisioterapis menjadi peninjau log.
- **BKKBN (Bina Keluarga Lansia/Sekolah Lansia)**: melatih pendamping keluarga.
- **BPJS Kesehatan**: menimbang "tinjauan jarak jauh" sebagai pelengkap plafon 2 sesi/minggu.
- **Kampus (FMIPA, fisioterapi, FK UGM)**: validasi pose estimation sebagai alat bantu hitung (rencana Bland–Altman) dan uji klaster per posyandu.

#### 5. Proyeksi Manfaat & Mitigasi
| Proyeksi manfaat | Mitigasi risiko |
| :--- | :--- |
| **Latihan terbukti sampai ke rumah.** Bila adherence mencapai 60% dari adherence trial, latihan berpotensi mencegah **±6 lansia cedera jatuh per 1.000 peserta per tahun** (P5–P95 4,6–7,2; konservatif 3,6, optimistis 8,2) `[SI1-28, SIMULASI]` | **Lansia jatuh saat berlatih.** Triase merujuk risiko tinggi; ada aturan berhenti; efek samping latihan di Cochrane umumnya ringan |
| **Satu fisioterapis menjangkau lebih banyak rumah.** Tinjauan log 5 menit/pasien/minggu menggantikan sebagian kunjungan | **Latihan berhenti di tengah jalan.** Pengingat pendamping + KM putus latihan. Simulasi: retensi 36% → 55% dengan HR asumsi 0,6 `[SI1-26, SIMULASI]` |
| **Data yang selama ini hilang mulai tercipta.** Log jatuh terstruktur dan tes fungsi per posyandu | **Privasi data kesehatan (UU PDP).** Persetujuan berlapis lansia/wali, video tetap di HP, sel kecil (n<5) disupresi di dasbor |
| **Bukti dampak yang jujur.** Desain uji klaster: **7 posyandu/lengan** untuk luaran 30s-CST; 23–74 untuk laju jatuh `[SI1-27, ASUMSI]` | **Klaim berlebihan.** Efek 23% Cochrane tidak diklaim sebagai efek platform; dampak diukur lewat adherence & 30s-CST |

#### 6. Analisis S.W.O.T
**STRENGTHS**
- **Bukti intervensi berkepastian tinggi**: Cochrane 2019, RaR 0,77.
- **Diagnosis statistik berlapis**: ketidakpastian dikuantifikasi di setiap tahap (CI survei, Fay–Herriot, interval Monte Carlo, analisis sensitivitas 5.000 skema).
- **Mesin transparan tanpa "AI kotak hitam"**: aturan klinis + EWMA + model efek campuran yang tervalidasi pada simulasi.

**WEAKNESSES**
- Bukti keluarga sebagai pendamping utama di negara berpenghasilan menengah **belum ada RCT**; yang ada hanya pilot kecil.
- Pasokan memakai kategori gabungan "keterapian fisik" (batas atas). Norma 30s-CST berasal dari populasi AS.
- Seluruh kinerja mesin baru diuji pada data sintetis.

**OPPORTUNITIES**
- ILP dan Posyandu Lansia sudah ada di ±9 ribu puskesmas, sehingga kanal distribusi tersedia.
- Sekolah Lansia BKKBN dan amanat fisioterapis per puskesmas.
- Uji FAMILY (JAMA 2025) di 128 desa Tiongkok: proporsi lansia yang jatuh turun dari 38,3% ke 29,7% lewat model berbasis komunitas `[KONTEKS LITERATUR]`.

**THREATS**
- Kekurangan ±26 ribu fisioterapis menurut IFI, butuh 10–15 tahun untuk menutupnya.
- Akses digital lansia sangat timpang (15–73%).
- Wilayah dengan kebutuhan terbesar (Papua Tengah/Pegunungan) juga paling sulit dijangkau, sehingga butuh jalur luring.

#### Kesimpulan
**Prelude**: Kehilangan kemandirian lansia di Indonesia timpang. Penyebabnya bukan hanya umur, tetapi juga **di mana** mereka menua: Papua Tengah dan Papua Pegunungan hampir tiga kali di atas harapan umur. Tenaga rehabilitasi pun tersebar tanpa mengikuti kebutuhan. **LANGKAH-ID** tidak menunggu kekurangan fisioterapis tertutup dalam 10–15 tahun. Platform ini melipatgandakan jangkauan mereka lewat keluarga yang dilatih, kader yang menyaring, dan statistik yang menjaga.

**Data**: Rancangan produk berbasis SKI 2023, Susenas & SUPAS 2025, BPS Nakes 2025, dan WHO 2023. Efektivitas di lapangan belum diukur.
**Link**: `analysis/03_SI1_LANSIA_EndToEnd.ipynb`, `analysis/exports/langkah_id.json`, `analysis/exports/CLAIMS_REGISTER_SI1.md` (tampilkan lewat **QR Code Sumber Data & Notebook** di sudut kanan bawah).
**Visualisasi**:
- Skema 3 lapis: **Skrining di Posyandu → Latihan di Rumah bersama Keluarga → Tinjauan Fisioterapis**.
- Mockup layar HP pendamping berisi kartu latihan hari ini dan tombol "catat repetisi".
- Dasbor fisioterapis dengan antrean "perlu ditinjau" dan grafik EWMA.
- QR Code.

---

## Lampiran A — Peta Figur ke Panel Kanvas
| Panel | Figur notebook | Klaim |
|---|---|---|
| Latar: Penuaan | `figures/si1_01_peta_penuaan_38prov_514kab.png` | SI1-02, 03, 04 |
| Latar: Kontinum & DFLE60 | `figures/si1_02_kontinum_fungsi_dan_dfle60.png` | SI1-05, 06, 07, 08 |
| Temuan 1 | `figures/si1_03_ketergantungan_eblup_dan_smr.png` | SI1-01, 09, 10, 11 |
| Temuan 2 | `figures/si1_04_pasokan_lorenz_theil_peta.png`, `si1_05_kuadran_kebutuhan_pasokan_mc.png` | SI1-12, 13, 15, 16, 17 |
| Latar hook & solusi jalur | `figures/si1_06_perilaku_pendamping_dan_jalur_layanan.png` | SI1-20, 21, 22, 23, 24 |
| Solusi: mesin | `figures/si1_07_mesin_platform_simulasi.png` | SI1-25, 26, 27 |
| Temuan 3 & manfaat | `figures/si1_08_skenario_dampak_dan_celah_dosis.png` | SI1-28, 29 |

## Lampiran B — Yang Boleh dan Tidak Boleh Ditulis di Kanvas
| Boleh | Tidak boleh |
|---|---|
| "Latihan menurunkan laju jatuh 23% (Cochrane, kepastian tinggi)" | "LANGKAH-ID menurunkan jatuh 23%" |
| "±52 tenaga keterapian fisik per 100 ribu lansia (batas atas)" | "±52 fisioterapis per 100 ribu lansia" |
| "Pasokan tidak mengikuti kebutuhan (asosiasi tingkat provinsi)" | "Kurangnya fisioterapis menyebabkan ketergantungan" |
| "Papua Tengah 14,6% (CI 7,9–25,6), sampel kecil" | "Papua Pegunungan 14,6%" (label lama yang salah) |
| "Hipotesis 'tua tapi mandiri' hanya muncul karena Tanah Papua" `[SI1-18]` | "Provinsi tua lebih mandiri" tanpa catatan |
| "Simulasi: alarm mendeteksi penurunan dalam ±2,5 minggu" | "AI mendeteksi risiko jatuh" |

## Lampiran C — Pertanyaan Juri yang Paling Mungkin
1. **"Kenapa kuadran stabil hanya 3 provinsi, padahal Papua Tengah paling tergantung?"**
   - Indeks kebutuhan juga memuat volume penuaan (% lansia), keluhan, tinggal sendiri, dan kemiskinan lansia.
   - Papua Tengah tinggi pada ketergantungan, tetapi rendah pada % lansia dan keluhan.
   - Kami menampilkan keduanya: SMR (intensitas) dan kuadran (beban total).
2. **"Model fractional logit menunjukkan kemiskinan signifikan, tapi Spearman tidak?"**
   - Setelah dikontrol struktur umur dan bobot sampel, kemiskinan berasosiasi positif (OR 1,21 per SD) `[SI1-19]`. Tanpa kontrol, hubungannya tertutup oleh efek umur.
   - Keduanya asosiasi ekologis, n=38.
3. **"Data nakes terpotong?"** Kami tunjukkan interval Monte Carlo dengan kendala total nasional. Peringkat Jawa Timur berada di rentang 6–16 pada semua draw.
