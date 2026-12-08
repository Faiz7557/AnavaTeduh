# Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada
`[Nama Perguruan Tinggi]`  
`“[Nama Tim]”`

**Tema** : *Indonesia in Data: Towards Inclusive and Sustainable National Development* (*ATLAS — Art That Lets Analysis Speak*)  
**Subtema** : Perubahan Iklim (*Climate Change*)  
**Target SDGs** : **SDG 13** (Penanganan Perubahan Iklim) · **SDG 8** (Target 8.8: Lingkungan Kerja Aman) · **SDG 1** (Perlindungan Sosial Pekerja Rentan)  
**Judul** : **PANAS YANG TAK TERBACA TERMOMETER: Memetakan Stres Panas Kerja, Menentukan Prioritas Proteksi Pekerja Informal**

---

## Research Questions
1. Kapan stres panas kerja luar ruang (*WBGT*) memuncak sepanjang hari dan musim, dan seberapa sering bahaya itu luput dari termometer biasa?
2. Di mana beban paparan panas dan erosi pendapatan pekerja informal menumpuk, bagaimana peran elevasi, dan wilayah mana yang paling mendesak dilindungi?
3. Lantas, bagaimana kalender *WBGT* diubah menjadi pergeseran jam kerja, *shelter* teduh, dan perluasan BPJS Ketenagakerjaan BPU yang terukur?

---

## Bagian Infografis
- **Header**: 15%
- **Latar Belakang**: 20%
- **Pembahasan**: 25% *(8% + 11% + 6%)*
- **Solusi dan Kesimpulan**: 40%

**Alur Data Storytelling**: *Ilusi Normal* (32°C di termometer terasa biasa) → *Plot Twist Tersembunyi* (96,8% hari bahaya kerja luput dari termometer; 57,8% pekerja informal tergerus Rp 201,8 T/thn) → *Bukti Jam & Ruang* (9 dari 10 jam kritis di pukul 10–14; 4 klaster + Quality Gate elevasi) → *Aksi Adaptif* (TEDUH-ID pangkas 82,4% jam bahaya & lindungi via BPU Rp 16.800/bln).

---

## Isi Infografis

### Bagian I: Header (15%)

#### Header
**Prelude**: Pernahkah kamu keluar rumah saat termometer menunjuk 32°C dan merasa hari biasa saja? Padahal di bawah terik lembap tropis, tubuh pekerja luar ruang sudah melewati batas aman hukum. Melindungi mereka dimulai dari ukuran panas yang jujur.

**Data**: NASA POWER Harian 1981–Okt 2026 (636.120 baris) & Jam-Jaman 2024 (404.064 baris), BPS 38 Provinsi (2024–2026), World Bank CCKP CMIP6, Permenaker No. 5/2018, BMKG, & BPJS TK.  
**Link**: Pembahasan (`analysis/02_CC1_TEDUH_ID_EndToEnd.ipynb`).  
**Visualisasi**: Lanskap pekerja luar ruang tropis (konstruksi, petani, pengemudi ojol) di bawah matahari siang: kontras angka termometer biasa yang tampak wajar vs lapisan gelombang panas lembap (*WBGT*) yang melingkupi tubuh, disertai 3 badge kecil **SDG 13, 8, & 1**.

---

### Bagian II: Latar Belakang (20%)
> **PITA CERITA 1 — MARI KITA LIHAT SIAPA PENGGERAK EKONOMI KITA — DAN BAHAYA PANAS YANG SEDANG MENGINTAI MEREKA**

#### Tahukah Kamu? Mayoritas Pekerja Kita Terpapar Langsung di Luar Ruang
**Tahukah Kamu?**: Sebanyak **57,80% tenaga kerja Indonesia** (>80 juta orang, BPS 2025) bekerja di sektor informal—sebagian besar di bawah terik matahari dan dibayar harian. Sementara itu, BMKG mencatat **2024 sebagai tahun terpanas Indonesia** (**27,50°C**, +0,80°C) dan **Agustus 2026** kembali melonjak **+0,95°C** (maks **37,9°C** di Boven Digoel).

**Prelude**: Riset **FEB UGM** membuktikan tiap kenaikan **+1°C** menggerus omzet usaha kecil **13–14%** dan pendapatan pekerja hingga **20%**—artinya **1 dari 5 rupiah penghasilan harian** bisa hilang hanya karena cuaca makin panas!

Panas ekstrem bukan sekadar urusan cuaca; ia memotong isi piring pekerja harian.

**Data**: BPS Sakernas 2025 (38 prov); BMKG 2024–Agu 2026; Nugroho, Satriawan, & Asyahid (FEB UGM & College of William & Mary).  
**Link**: `analysis/data/raw_cc1/macro_context_cc1.json`; `analysis/data/shared/bps_provinsi_38_indicators.csv`.  
**Visualisasi**: Kotak *hook* *"Tahukah Kamu?"* berikon topi proyek-helm ojol + batang horizontal dua komponen pekerja informal (57,80%) vs formal (42,20%).

![Komposisi Tenaga Kerja Formal vs Informal Indonesia 2025](svg_cc1/LB_A_formal_vs_informal.png)

#### Rugi Ratusan Triliun — Di Provinsi Mana Bebannya Menumpuk?
**Prelude**: Simulasi produktivitas ILO menaksir stres panas menggerus **Rp 201,8 triliun/tahun** pendapatan pekerja informal luar ruang (rentang sensitivitas **Rp 98,2–335,9 T/thn**; selaras *Lancet Countdown* USD 21,7 miliar/thn). Beban terbesarnya menumpuk di provinsi padat tenaga kerja.

- **Jawa Timur**: Rp 27,1 triliun/tahun (13,4% nasional · 360 hari >27,5°C).
- **Jawa Tengah**: Rp 23,8 triliun/tahun (11,8% nasional · 349 hari >27,5°C).
- **Sumatera Utara**: Rp 13,8 triliun/tahun (6,8% nasional · 354 hari >27,5°C).

**Data**: Simulasi Kjellstrom (2018)/ILO (skenario tengah: 50% informal luar ruang, 350W) × BPS 2025 × UMP 2026. Top 5 memuat **44,0%** dan Top 10 memuat **66,0%** potensi kerugian nasional.  
**Link**: `analysis/data/processed/cc1_provinsi_38_master.csv`; notebook `02_CC1`, Seksi 4.  
**Visualisasi**: Tiga batang perbandingan kerugian ekonomi provinsi teratas disertai garis rentang sensitivitas Low–High.

#### Panas 20-Tahunan Kini Datang Hampir Setiap Tahun — Kenapa Masih Luput?
**Prelude**: Selama 42 tahun (1984–2025), **35 dari 38 provinsi** memanas signifikan (**+0,139°C/dekade**, Hamed–Rao MK $p = 3{,}9\times 10^{-6}$). Panas ekstrem **"1-dalam-20-tahun"** era 1984 (32,16°C) kini datang rata-rata setiap **~1,1 tahun** (*GEV LRT = 25,66*, $p = 4{,}1\times 10^{-7}$; **32/38 prov** signifikan).

Namun peringatan cuaca masih terpaku pada suhu kering—gagal membaca sengatan lembap dan radiasi matahari.

**Data**: NASA POWER Harian 1984–2025 (42 tahun penuh, 0 nilai hilang radiasi) + 2026 YTD (Jan–Okt: +0,47°C, +11,3 hari >27,5°C); validasi harian vs jam-jaman 2024 ($n=13.908$ prov-hari: $r = 0{,}981$, RMSE 0,50°C).  
**Link**: `analysis/02_CC1_TEDUH_ID_EndToEnd.ipynb` (Seksi 2 & 3); `analysis/exports/CLAIMS_REGISTER_CC1.md`.  
**Visualisasi**: Grafik tren 42 tahun (1984–2025) bergaris Theil–Sen dan kurva pergeseran *return period* GEV 1984 vs 2025.

---

### Bagian III: Pembahasan (25%)
> **PITA CERITA 2 — DI BALIK ANGKA TERMOMETER YANG TAMPAK WAJAR, INI TIGA TEMUAN KUNCINYA**

#### Kapan Panas Paling Memukul — dan Mengapa Termometer Menipu?
**Prelude**: Hampir seluruh jam berbahaya menumpuk di lima jam tengah hari—dan nyaris semuanya terjadi ketika termometer masih tampak normal.

![Profil 12 Jam WBGT Rata-Rata 8 Kota 2024](svg_cc1/P1_A_profil_jam_wbgt.png)

**9 dari 10 jam paling kritis jatuh di pukul 10.00–14.00**: Di 8 kota studi kasus 2024, **89,9%** jam kritis *stop-work* (`WBGT > 30,5°C`) dan **73,1%** jam bahaya (`> 29,0°C`) menumpuk di lima jam siang itu—menggeser kerja sebelum pukul 11.00 langsung memotong jantung bahayanya.

![Strip 12 Bulan Rata-Rata WBGT 8 Kota 2024](svg_cc1/P1_B_strip_12bln_wbgt.png)

**Dua puncak musim & ancaman sepanjang tahun**: Puncak nasional muncul pada **Februari–Mei** dan **Oktober–November**, sedangkan kota ekuatorial lembap (**Pekanbaru & Palembang**) masuk zona merah (>30,5°C) **12 bulan penuh**.

![Hari Bahaya WBGT vs Hari Termometer Menipu](svg_cc1/P1_C_hari_termometer_menipu.png)

**"Hari Termometer Menipu"**: **96,8%** hari melampaui NAB beban berat Permenaker No. 5/2018 (`WBGT > 27,5°C`) pada 2024 terjadi saat suhu udara $T_{\max} \le 33^\circ\text{C}$ (rata-rata **319,7 hari/tahun**; Kalbar, Jambi, dan Riau mencapai 366 hari).

**Data**: NASA POWER Jam-Jaman 2024 LST (38 prov = 333.792 jam + 8 kota = 70.272 jam, 0 nilai hilang); Stull (2011) + Liljegren et al. (2008); Permenaker RI No. 5/2018 Lampiran I.  
**Link**: `https://power.larc.nasa.gov/` ; `analysis/02_CC1_TEDUH_ID_EndToEnd.ipynb` (Seksi 2 & 5); `analysis/figures/cc1_04_kalender_permenaker_8kota.png`.  
**Visualisasi** *(ruang 8% poster; visual 75%, teks 25%)*: Batang profil 12 jam (`06:00–17:00`) sebagai visual utama (`10:00–14:00` beraksen terakota + garis NAB 27,5°C), strip 12 bulan (Feb–Mei & Okt–Nov disorot), dan batang perbandingan total hari bahaya vs Hari Termometer Menipu (96,8%). Berkas: `analysis/infografis/svg_cc1/P1_A_profil_jam_wbgt.svg` – `P1_C_hari_termometer_menipu.svg`.

#### Panas Merata Lintas Pulau — Lantas, Apakah Semua Daerah Butuh Cara Sama?
**Prelude**: Dari Sumatera hingga Papua Selatan, 34 dari 38 provinsi menembus 300 hari panas per tahun—kecuali kantong pegunungan. Namun beban ekonomi dan daya adaptasinya terbelah tajam ke empat klaster.

![Peta 38 Provinsi Tipologi 4 Klaster WBGT dan Quality Gate Elevasi](svg_cc1/P2_A_peta_tipologi_wbgt.png)

![Kontras Yogyakarta UGM vs Pekanbaru 2024](svg_cc1/P2_B_kontras_yogya_pekanbaru.png)

**Sistemik lintas pulau, terjaga Quality Gate elevasi**: Global Moran's I tidak signifikan ($I = -0{,}021, p = 0{,}412$) karena panas tropis merata lintas kepulauan—**kecuali dataran tinggi** (*Quality Gate*: **Papua Pegunungan/Wamena 1.650 m** mencatat **0,0 hari/tahun** >27,5°C).

**Separuh provinsi menanggung 81,7% kerugian**: **19 provinsi Klaster 2 (50% provinsi)** menampung **65,4% pekerja informal** dan **81,7% potensi kerugian ekonomi**; sementara perbedaan iklim monsun vs ekuator menentukan seberapa jauh pergeseran *shift* mampu menolong.

**Mini-Kasus Nyata di Lapangan**:
- **Kasus 1 — Yogyakarta / Sleman (Tuan Rumah UGM)**: Beriklim monsun (sejuk Juni–Agustus); kombinasi *shift* pagi + *shelter* teduh memangkas **-93,8%** jam bahaya pada cuaca riil 2024 (**2.260 → 140 jam/thn**)!
- **Kasus 2 — Boven Digoel & Pekanbaru (Ekuatorial Panas Sepanjang Tahun)**: Tanah Merah (Boven Digoel) mencetak rekor BMKG Agustus 2026 **37,9°C** (2.765 jam bahaya/thn), sedangkan Pekanbaru menembus **2.857 jam/thn**—reduksi *shift+shelter* (-65,7% s.d. -69,9%) wajib ditopang proteksi sosial BPJS BPU.

![Konsentrasi 50% Provinsi Klaster 2 Memuat 81,7% Kerugian Ekonomi](svg_cc1/P2_C_konsentrasi_kerugian.png)

![Kartu 4 Klaster Tipologi TEDUH-ID](svg_cc1/P2_D_kartu_4klaster.png)

- **Klaster 2, Dataran Rendah Padat (Prioritas Ekonomi)**: 19 prov (Jatim, Jateng, Sumsel, Kalbar, NTB, dkk.); **81,7%** kerugian; median **359 hr/thn** >27,5°C & WLF 400W **24,8%**.
- **Klaster 1, Kritis Ganda (Panas + Rentan Sosial)**: 14 prov (Papua Tengah, Papua Selatan, NTT, Maluku, Aceh, dkk.); **12,6%** kerugian; median kemiskinan **12,8%** & informal **64,2%**.
- **Klaster 3, Transisi Tropis**: 3 prov (Jabar/Bandung 710 m, Sumbar, Sulut); median 260 hr/thn—**catatan**: pesisir Pantura/Bodebek jauh lebih panas dibanding Bandung.
- **Klaster 4, Dataran Tinggi Sejuk (*Quality Gate*)**: 2 prov (Papua Pegunungan 1.650 m & Papua Barat/Arfak); median hanya **19 hr/thn**—jangan diklasifikasikan panas ekstrem.

*Kartu: angka = median provinsi per klaster; bulatan = kuartil relatif antar-klaster. Evaluasi GMM $k=2..6$ mencapai BIC minimum eksak pada $k = 4$ (BIC = 230,06).*

**Data**: NASA POWER 1984–2025 & 2024 jam-jaman; BPS 38 Provinsi 2024–2026; GeoJSON 38 Provinsi; GMM optimal $k=4$; LISA *k-NN = 4* (999 permutasi).  
**Link**: `analysis/02_CC1_TEDUH_ID_EndToEnd.ipynb` (Seksi 4 & 5); tabel `analysis/data/processed/cc1_provinsi_38_master.csv` & `cc1_counterfactual_8cities_2024.csv`.  
**Visualisasi** *(ruang 11% poster; visual 80%, teks 20%)*: Peta 38 provinsi 4 klaster bergaris tepi biru tua pada *Quality Gate Elevasi* sebagai visual terbesar Bab III, grafik mini kontras Yogyakarta (UGM) vs Pekanbaru + 2 kartu mini-kasus nyata, batang konsentrasi `50% prov → 81,7% kerugian`, dan 4 kartu klaster. Berkas: `analysis/infografis/svg_cc1/P2_A_peta_tipologi_wbgt.svg` – `P2_D_kartu_4klaster.svg`.

#### Lantas, Apa Tiga Celah yang Membiarkan Pekerja Tetap Terpanggang?
**Prelude**: Kalender *WBGT* sudah menunjuk jam merahnya dengan presisi. Tiga celah inilah yang masih membiarkan jutaan pekerja terpanggang di lapangan.

![Tiga Celah Lapangan Proteksi Stres Panas Kerja](svg_cc1/P3_A_tiga_celah_donat.png)

- **Peringatan cuaca masih buta kelembapan**: **97%** (96,8%) hari bahaya WBGT > 27,5°C terjadi saat $T_{\max} \le 33^\circ\text{C}$ sehingga lolos dari peringatan suhu biasa.
- **Jadwal kerja & naungan belum adaptif**: Kombinasi **Geser Shift Pagi (`06–11 + 15–17`) + Shelter Teduh** memangkas **82%** (82,4%; Yogyakarta **93,8%**) jam bahaya pada 2024—padahal proyeksi **CCKP CMIP6 2050** (+1,09°C s.d. +1,48°C) akan mendorong jam bahaya naik dari **2.362** ke **2.613 jam/tahun**.
- **Mayoritas pekerja informal belum berjaring pengaman**: **76–84%** (>70 juta pekerja informal) belum tercakup **BPJS TK BPU** (akhir 2025 baru 14,2 juta)—padahal iurannya hanya **Rp 16.800/bulan, setara seporsi makan siang** (subsidi 50% informal luar ruang belum tercakup = **Rp 6,73 T/thn**, jauh di bawah potensi penghematan produktivitas **Rp 183,1 T/thn**).

> **JANGKAR HUKUM**: *"Permenaker RI No. 5/2018 Lampiran I sudah menetapkan batas aman kerja berat 27,5°C WBGT—tinggal menerjemahkannya dari dokumen regulasi ke layar ponsel pekerja harian dan aturan proyek daerah."*

**Transisi menuju solusi**: Lantas, bagaimana kita meneduhkan jam kerja dan melindungi pekerja harian? Dari sinilah **TEDUH-ID** hadir!

**Data**: NASA POWER 2024 (38 prov & 8 kota); World Bank CCKP CMIP6 (SSP2-4.5 & SSP5-8.5, 2015–2100); BPJS Ketenagakerjaan 2024–2025; Permenaker RI No. 5/2018.  
**Link sumber**:
- NASA Langley POWER API: `https://power.larc.nasa.gov/`
- World Bank CCKP CMIP6: `https://climateknowledgeportal.worldbank.org/`
- BMKG DataOnline (kalibrasi stasiun opsional): `https://dataonline.bmkg.go.id`
- BPS 38 Provinsi: `https://www.bps.go.id`
- Permenaker RI No. 5/2018: `https://jdih.kemnaker.go.id`

**Catatan sumber ringkas untuk poster**: NASA POWER 1984–2026 (38 ibukota prov + 8 kota); World Bank CCKP CMIP6; BPS 38 Prov 2024–2026; Permenaker 5/2018; BPJS TK 2025; BMKG 2024–Agu 2026. Cakupan grid 0,5° dan data makro berbeda.  
**Catatan interpretasi untuk laporan**: Grid NASA POWER (~55 km) mewakili titik ibukota provinsi sehingga ibukota dataran tinggi (Bandung 710 m, Wamena 1.650 m, grid Arfak Manokwari) lebih sejuk dibanding wilayah pesisirnya—*Quality Gate Elevasi* dan 8 kota studi kasus menjaga akurasi interpretasi. Estimasi kerugian ekonomi (Rp 98,2–335,9 T/thn), penghematan shift/shelter, dan proyeksi 2050 (*constant-RH Clausius–Clapeyron*) bersifat simulasi berbasis kurva Kjellstrom/ILO dan asumsi pangsa luar ruang (30–70%), bukan audit kerugian akuntansi lapangan. Kalibrasi stasiun BMKG siap aktif otomatis melalui folder *drop-in* `data/raw_cc1/bmkg/`.

**Visualisasi** *(ruang 6% poster; visual 60%, teks 40%)*: Tiga donat terakota (`97%`, `82%`, `76%`) sebagai pusat, didampingi analogi Rp 16.800/bln setara seporsi makan siang dan kotak kutipan Permenaker di dasar panel sebelum judul **TEDUH-ID**. Berkas: `analysis/infografis/svg_cc1/P3_A_tiga_celah_donat.svg`.

---

### Bagian IV: Solusi dan Kesimpulan (40%)
> **PITA CERITA 3 — LANTAS, BAGAIMANA KITA MELINDUNGI PEKERJA INFORMAL DARI PANAS YANG TAK TERLIHAT?**

#### Kenalkan TEDUH-ID: Beda Jam, Beda Perlindungan
**Prelude**: Sembilan dari sepuluh jam kritis terjadi pukul 10.00–14.00, dan **96,8%** hari bahaya luput dari termometer biasa. **TEDUH-ID** mengubah kalender *WBGT* menjadi *shift* pagi, *shelter* teduh, dan subsidi BPJS BPU Rp 16.800/bln (**-82,4%** jam bahaya pada simulasi 2024; **-93,8%** di Yogyakarta/UGM; siap diuji lewat *pilot* kota).

#### 2. Empat Fitur Unggulan TEDUH-ID
- **TEDUH-Map**: Peta *WBGT* 38 provinsi dan 4 klaster kerentanan, lengkap dengan *Quality Gate* elevasi agar bantuan tidak salah alamat.
- **TEDUH-Clock**: Kalender jam kerja aman **12 bulan × 12 jam** merujuk Permenaker No. 5/2018 + kartu status HP warna (**Hijau Aman / Kuning Waspada / Oranye Bahaya / Merah Stop**).
- **TEDUH-Shift**: Simulator penghematan jam bahaya dan produktivitas (*WLF*) ketika jam kerja digeser ke `06–11 + 15–17` dan ditambah *shelter* penahan 80% radiasi.
- **TEDUH-BPU**: Kalkulator anggaran subsidi APBD BPJS TK BPU (Rp 16.800/bln) per provinsi + radar proyeksi CMIP6 2030–2050.

#### 3. Alur Kerja
Dari pembacaan cuaca hingga perlindungan pekerja, **TEDUH-ID** bergerak secara **T.E.D.U.H.**
- **Telusuri**: Pantau prakiraan harian *WBGT* (bukan hanya suhu udara) serta kalender bulan puncak daerah lewat **TEDUH-Map**.
- **Evaluasi**: Cocokkan jam kerja dengan beban fisik (300W sedang vs 400W berat) merujuk Permenaker No. 5/2018 dan elevasi setempat.
- **Dorong Shift & Naungan**: Terapkan kerja pagi (`06.00–11.00` + `15.00–17.00`) pada proyek publik serta pasang *shelter* teduh + air minum di pangkalan ojol, pasar, dan lahan tani.
- **Upgrade Proteksi BPU**: Perluas subsidi BPJS TK BPU (Rp 16.800/bln) bagi pekerja informal luar ruang di Klaster 1 & 2 lewat APBD/CSR.
- **Hitung Ulang**: Kalibrasi *WBGT* dengan stasiun BMKG setempat, catat keluhan kelelahan panas di puskesmas/proyek, dan perbarui jadwal tiap musim.

#### 4. Sinergi Stakeholder
- **BMKG & Dinas Kesehatan / Puskesmas**: Menyediakan peringatan dini berbasis *WBGT* dan memantau keluhan *heat exhaustion* musiman.
- **Kemnaker, Disnakerda, & Kontraktor Proyek**: Memasukkan klausul *shift* adaptif panas dan *shelter* wajib mengacu Permenaker No. 5/2018.
- **Pemda (APBD) & BPJS Ketenagakerjaan**: Mengalokasikan subsidi iuran BPU (Rp 16.800/bln) bagi pekerja informal luar ruang rentan.
- **Komunitas Ojol, Kelompok Tani, & Kampus**: Memvalidasi iklim mikro lapangan dan mengevaluasi *pilot* kota (mulai dari koridor Sleman/Yogyakarta).

#### 5. Proyeksi Manfaat & Mitigasi
| Proyeksi Manfaat | Mitigasi Risiko |
| :--- | :--- |
| **Paparan panas terpangkas tajam**: Kombinasi *shift* pagi + *shelter* memangkas **-82,4%** jam bahaya pada *backtest* 2024 (**-93,8%** di Yogyakarta/UGM). | **Pekerja terikat jam ramai**: Bagi pengemudi ojol dan PKL, fokus pada *shelter* teduh, hidrasi, dan rotasi istirahat ketimbang larangan kerja. |
| **Perlindungan sangat efisien**: Subsidi BPU Rp 16.800/bln (Rp 6,73 T/thn nasional) jauh di bawah potensi erosi upah (Rp 201,8 T/thn). | **Salah sasaran penerima**: Padankan data P3KE/DTKS dan verifikasi komunitas pekerja luar ruang di Klaster 1 & 2. |
| **Alokasi bebas salah klasifikasi**: *Quality Gate Elevasi* menjaga wilayah sejuk (Papua Pegunungan = 0 hari >27,5°C) dari salah sasaran anggaran. | **Keragaman elevasi dalam provinsi**: Pisahkan zona pesisir/dataran rendah dari pegunungan (Jabar, Sumbar, Papua Tengah) saat implementasi daerah. |
| **Kesiapan iklim 2030–2050**: Radar CMIP6 membantu kota menanam kanopi teduh dan merancang perda K3 sebelum jam bahaya mencapai 2.613 jam/thn. | **Klaim penghematan berlebihan**: Nyatakan angka kerugian/hemat sebagai rentang simulasi; *pilot* mengukur produktivitas dan keluhan aktual. |

#### 6. Analisis S.W.O.T
**STRENGTHS**
- **Fisika Tervalidasi Ketat**: Stull + Liljegren + konservasi tekanan uap lolos uji 13.908 hari jam-jaman 2024 ($r = 0{,}981$, RMSE 0,50°C, bias 0,01°C).
- **Berlandaskan Hukum Nasional**: Ambang 27,5°C / 29,0°C / 30,5°C merujuk langsung Lampiran I Permenaker RI No. 5/2018.
- **Biaya Adaptasi Sangat Rendah**: Geser jam kerja minim infrastruktur baru dan iuran BPU setara seporsi makan siang (Rp 16.800/bln).

**WEAKNESSES**
- **Resolusi Grid Satelit (~55 km)**: Belum menangkap *Urban Heat Island* aspal jalan tanpa kalibrasi sensor/stasiun lokal BMKG.
- **Fleksibilitas Sektor Beragam**: Konstruksi & tani mudah bergeser ke pagi, sedangkan ojol & PKL terikat jam permintaan.
- **Belum Diuji di Lapangan**: Penurunan kelelahan panas aktual perlu dibuktikan lewat *pilot* berbekal sensor WBGT portabel.

**OPPORTUNITIES**
- **Momentum Rekor Panas 2024–2026**: Rekor 27,50°C (2024) dan lonjakan Agu 2026 (+0,95°C) memperkuat urgensi kebijakan K3 panas.
- **Relevansi Tuan Rumah Final**: Studi kasus **Yogyakarta/Sleman (UGM)** (-93,8% jam bahaya) siap menjadi *pilot* kolaborasi kampus–pemda.
- **Integrasi BMKG Otomatis**: Pipeline notebook siap membaca berkas stasiun BMKG secara otomatis untuk kalibrasi bias lokal.

**THREATS**
- **Eskalasi Pemanasan CMIP6**: Di bawah SSP5-8.5 (+1,48°C pada 2050), jam pagi ikut memanas sehingga *shift* saja tidak cukup.
- **Ruang Fiskal Daerah Timpang**: Provinsi Klaster 1 berkemiskinan tinggi (median 12,8%) memiliki keterbatasan APBD untuk subsidi BPU mandiri.
- **Kepatuhan Rendah**: Tanpa klausul tender proyek pemerintah dan insentif kepesertaan, panduan jam aman berisiko diabaikan.

#### Kesimpulan
**Prelude**: Panas yang menggerus hidup pekerja jarang tampak garang di termometer. Data 42 tahun membuktikan panas ekstrem kini hadir hampir tiap tahun dan **96,8%** hari bahayanya tak terbaca suhu kering. **TEDUH-ID** mengajak bertindak nyata: baca *WBGT*-nya, geser kerja sebelum pukul 11.00, teduhkan ruang tunggunya, dan lindungi pekerjanya lewat BPU.

**Data**: Rancangan produk berbasis NASA POWER 1984–2026, CCKP CMIP6, & BPS 2025; efektivitas intervensi di lapangan belum diukur.  
**Link**: `analysis/02_CC1_TEDUH_ID_EndToEnd.ipynb`, `analysis/exports/teduh_id.json`, & `analysis/exports/CLAIMS_REGISTER_CC1.md` *(tampilkan via **QR Code Sumber Data & Notebook** di sudut kanan bawah poster)*.  
**Visualisasi**: Diagram skema 3 lapis **T.E.D.U.H.** (*Kerja Pagi 06–11 → Istirahat di Shelter Teduh 11–14 → Proteksi BPJS BPU*) + mockup layar HP **TEDUH-Clock** (`Aman / Waspada / Bahaya / Stop`) untuk Yogyakarta/UGM & Pekanbaru + QR Code Referensi.
