# 05 · Katalog Master Dataset Resmi KIS ANAVA #21 (6 Kategori · 93 Dataset)

> **Tujuan Dokumen**: Direktori lengkap dataset publik yang **valid, resmi/terverifikasi, dan dapat dipertanggungjawabkan** untuk riset paradoks data, analisis statistik & spasial (*ATLAS*), serta pasokan data asli bagi prototipe interaktif KIS ANAVA #21.  
> **Struktur**: **6 Kategori** — **0. Umum (Lintas Subtema)** dan **1–5. Masing-masing Subtema KIS ANAVA #21**.  
> **Legenda Kesiapan Ekstraksi**: `🟢 Tier 1` = langsung `.xlsx`/`.csv`/Parquet/GeoJSON/API · `🟡 Tier 2` = publikasi PDF/tabel interaktif/butuh registrasi gratis.

---

## Ringkasan Kapasitas Dataset per Kategori

| Kategori | Jumlah Dataset | Granularitas Terdalam | Dataset "Senjata Rahasia" (Jarang Dipakai Tim Lain) |
|---|---:|---|---|
| **0. Umum (Backbone)** | **16** | **75.000+ Desa**, **514 Kab/Kota**, **100m Raster** | IDSD BRIN (514 kab/kota × 12 pilar), IDM Kemendesa, IKK BPS (514 kab/kota), WorldPop, HDX |
| **1. Social Inequality** | **15** | **514 Kab/Kota** & **38 Provinsi** | Rapor Pendidikan (terbuka publik 2025), IKG BPS, Pemuda NEET Sakernas, Disabilitas & JKN, SSGI/SKI 514 kab/kota |
| **2. Climate Change** | **16** | **514 Kab/Kota**, **Aset/Pabrik**, **Grid/Stasiun** | SIPSN KLHK (sampah 514 kab/kota), Climate TRACE (emisi satelit per aset), WRI Aqueduct 4.0, NASA POWER API, SIDIK CMIP6 |
| **3. Food Sustainability** | **15** | **514 Kab/Kota** & **Harian Pasar** | Satu Data KKP (*Blue Food* & NTN/NTPi), PIHPS BI (`hargapangan.id`), Lahan Baku Sawah (LBS/LSD), NTP/NTN bulanan, ST2023 |
| **4. Digital Transformation** | **15** | **Tile 610×610m**, **514 Kab/Kota × 4 Pilar** | Ookla Speedtest Open Data (Parquet 610m se-Indonesia), IMDI 514 kab/kota (`.xlsx`), OJK Fintech P2P TWP90, EV-DCI, IETPD BI |
| **5. Renewable Energy** | **16** | **Unit Pembangkit (Lat/Lon)**, **Raster GIS**, **38 Prov** | Global Energy Monitor (*Captive Coal* vs Solar/Wind Tracker per unit!), APBN Subsidi Energi Kemenkeu, Global Solar/Wind Atlas, Ember CSV |
| **TOTAL** | **93** | — | — |

---

## Kategori 0 · UMUM (Dipakai Lintas Semua Subtema)

Dataset *backbone* untuk **peta spasial (*ATLAS*)**, **normalisasi per kapita**, **variabel kontrol makro/sosial**, **kapasitas fiskal**, dan **daya saing wilayah**.

| Kode | Nama Dataset | Instansi / Sumber | Granularitas & Rentang | Tier · Format & Akses | Kegunaan Lintas Subtema |
|---|---|---|---|---|---|
| `U-1` | **Batas Administrasi 38 Provinsi & 514 Kab/Kota** | BIG / Kemendagri (repo terkurasi) | 38 Prov & 514 Kab/Kota (WGS 84) | `🟢` `.geojson`, `.gpkg`, `.shp`<br>• [mikysetiawan/indonesia-geojson-maps-38-province-514-cities](https://github.com/mikysetiawan/indonesia-geojson-maps-38-province-514-cities)<br>• [dmxsan/indonesia-admin-boundaries](https://github.com/dmxsan/indonesia-admin-boundaries) *(ada versi simplified)*<br>• [Alf-Anas/batas-administrasi-indonesia](https://github.com/Alf-Anas/batas-administrasi-indonesia)<br>• [tanahair.indonesia.go.id](https://tanahair.indonesia.go.id) (resmi BIG) | **Wajib** untuk peta choropleth/klasterisasi di infografis A3 dan peta interaktif prototipe. |
| `U-2` | **Indeks Pembangunan Manusia (IPM) & 4 Komponennya** *(UHH, HLS, RLS, Pengeluaran/kapita)* | BPS | 38 Prov & **514 Kab/Kota** (tahunan s.d. 2024–2025) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id), [webapi.bps.go.id](https://webapi.bps.go.id)) | Variabel kontrol kualitas SDM di semua subtema. |
| `U-3` | **PDRB ADHB/ADHK, PDRB per Kapita & Pertumbuhan Ekonomi** | BPS | 38 Prov & **514 Kab/Kota** (tahunan/triwulanan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Mengukur kapasitas ekonomi, struktur sektoral (17 lapangan usaha), & dampak ekonomi. |
| `U-4` | **Jumlah, Kepadatan & Struktur Umur Penduduk** *(SP2020 & Proyeksi)* | BPS | 38 Prov & **514 Kab/Kota** | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | *Denominator* wajib (per 100.000 penduduk, per kapita, populasi rentan). |
| `U-5` | **Persentase & Jumlah Penduduk Miskin ($P_0, P_1, P_2$) + Garis Kemiskinan** | BPS (Susenas) | 38 Prov (semesteran) & **514 Kab/Kota** (tahunan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Ukuran inti kemiskinan absolut, kedalaman ($P_1$), dan keparahan ($P_2$). |
| `U-6` | **Ketenagakerjaan (Sakernas): TPT, TPAK, Sektor Usaha, Formal/Informal** | BPS | 38 Prov (semesteran) & **514 Kab/Kota** (tahunan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Penyerapan kerja digital, pekerja informal rentan iklim, & struktur pasar kerja. |
| `U-7` | **Postur & Realisasi APBD, PAD, Belanja Modal, Transfer ke Daerah (TKD/DAK)** | DJPK Kemenkeu (SIKD) | 38 Prov & **514 Kab/Kota** (tahunan) | `🟢` `.xlsx`, `.csv` ([djpk.kemenkeu.go.id](https://djpk.kemenkeu.go.id)) | Basis **simulator alokasi anggaran** & kapasitas fiskal pemda di prototipe. |
| `U-8` | **Indeks Kemahalan Konstruksi (IKK)** | BPS | 38 Prov & **514 Kab/Kota** (tahunan s.d. 2025; acuan Surabaya=100) | `🟡` PDF & Tabel ([bps.go.id](https://www.bps.go.id)) | Normalisasi biaya pembangunan infrastruktur (BTS, PLTS, jalan, sanitasi) antarwilayah Jawa vs 3T/Papua! |
| `U-9` | **Indeks Daya Saing Daerah (IDSD)** *(4 Komponen, 12 Pilar ala WEF GCI)* | BRIN | 38 Prov & **514 Kab/Kota** (2022–2025) | `🟡` Portal & Laporan ([idsd.brin.go.id](https://idsd.brin.go.id) / [brin.go.id](https://www.brin.go.id)) | Mengukur pilar Lingkungan Penguat, SDM, Pasar, & Ekosistem Inovasi di 514 kab/kota. |
| `U-10` | **Indeks Desa Membangun (IDM)** *(IKS, IKE, IKL & Status Desa)* | Kemendesa PDTT | **75.000+ Desa**, 514 Kab/Kota, 38 Prov (s.d. 2024–2025) | `🟢` `.xlsx`/`.csv` ([idm.kemendesa.go.id](https://idm.kemendesa.go.id), [data.go.id](https://data.go.id)) | Status desa (Sangat Tertinggal s.d. Mandiri) + ketahanan sosial, ekonomi, & ekologi tingkat desa. |
| `U-11` | **Statistik Potensi Desa (PODES)** | BPS | 38 Prov, **514 Kab/Kota**, hingga desa | `🟡` PDF/Excel ([bps.go.id](https://www.bps.go.id)) | Infrastruktur dasar desa (listrik, sinyal, faskes, sekolah, pasar, rawan bencana). |
| `U-12` | **Indikator Pencapaian SDGs Indonesia (4 Pilar)** | Kementerian PPN / Bappenas | Nasional & 38 Prov (tahunan) | `🟡` Dashboard & Tabel ([sdgs.bappenas.go.id](https://sdgs.bappenas.go.id)) | Benchmark resmi target SDGs nasional & provinsi. |
| `U-13` | **Humanitarian Data Exchange (HDX) — Indonesia** | UN OCHA / Mitra | Nasional, Kab/Kota, & Spasial | `🟢` `.csv`, `.geojson`, `.shp` ([data.humdata.org/group/idn](https://data.humdata.org/group/idn)) | Kumpulan open data bersih (batas admin COD-AB, populasi, fasilitas kesehatan/sekolah, bencana). |
| `U-14` | **WorldPop Indonesia (High-Res Gridded Population)** | WorldPop | Raster 100m / 1km (estimasi per umur & gender) | `🟢` GeoTIFF / `.csv` ([worldpop.org](https://www.worldpop.org)) | Menghitung populasi riil terdampak bencana/panas/blankspot sinyal secara spasial. |
| `U-15` | **OpenStreetMap Indonesia (Geofabrik)** | OpenStreetMap | Vektor jalan, gedung, sekolah, RS, pasar, pembangkit | `🟢` `.osm.pbf`, `.shp` ([download.geofabrik.de/asia/indonesia.html](https://download.geofabrik.de/asia/indonesia.html)) | Analisis aksesibilitas jarak ke faskes, jaringan jalan logistik, & kepadatan bangunan perkotaan. |
| `U-16` | **World Bank WDI & Portal Satu Data Indonesia** | World Bank & Bappenas | Nasional (benchmark ASEAN/global) & lintas K/L | `🟢` `.csv`, API ([data.worldbank.org](https://data.worldbank.org), [data.go.id](https://data.go.id)) | Konteks perbandingan Indonesia vs ASEAN/global + pencarian cepat dataset lintas K/L. |

---

## Kategori 1 · Subtema *Social Inequality*

Fokus data: **ketimpangan pengeluaran, kualitas belajar, gizi/stunting, akses sanitasi/air, kesenjangan gender, pengangguran pemuda (NEET), disabilitas, perumahan, dan kesehatan**.

| Kode | Nama Dataset | Instansi / Sumber | Granularitas & Rentang | Tier · Format & Akses | Indikator Kunci & Potensi Analisis |
|---|---|---|---|---|---|
| `S-1` | **Gini Ratio & Porsi Pengeluaran 40% Terbawah (Bank Dunia)** | BPS (Susenas) | 38 Prov (urban/rural, Mar & Sep s.d. 2025/2026) + Kab/Kota (BPS Prov) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Tren Gini (0,381 → 0,363–0,368), jurang urban (0,38+) vs rural (0,29+), *Theil Decomposition*. |
| `S-2` | **Survei Status Gizi Indonesia (SSGI) / Survei Kesehatan Indonesia (SKI)** | BKPK Kemenkes & BPS | 38 Prov & **514 Kab/Kota** (s.d. 2024–2025) | `🟡` Buku Data & Tabel ([kemkes.go.id](https://www.kemkes.go.id)) | Prevalensi stunting (~19,8% nasional), *wasting*, *underweight*, JKN, & disparitas gizi anak. |
| `S-3` | **Akses Sanitasi Layak, Air Minum Layak & Rumah Layak Huni** | BPS (Susenas) | 38 Prov & **514 Kab/Kota** (tahunan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Ketimpangan infrastruktur dasar rumah tangga & determinan sensitif stunting. |
| `S-4` | **Indeks Pembangunan Gender (IPG) & Pemberdayaan Gender (IDG)** | BPS | 38 Prov & **514 Kab/Kota** (tahunan) | `🟢` `.xlsx`, JSON ([bps.go.id](https://www.bps.go.id)) | Kesenjangan SDM, keterwakilan parlemen, & sumbangan pendapatan perempuan vs laki-laki. |
| `S-5` | **Indeks Ketimpangan Gender (IKG)** | BPS | Nasional & **38 Provinsi** (s.d. 2025: 0,421 → 0,402) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Mengukur 3 dimensi ketimpangan gender: Kesehatan Reproduksi, Pemberdayaan, & Pasar Kerja. |
| `S-6` | **Rapor Pendidikan Indonesia (Asesmen Nasional / ANBK)** | Kemendikdasmen | Nasional, 38 Prov, & **Kab/Kota** (terbuka publik mulai 2025!) | `🟡` Portal Publik ([raporpendidikan.kemdikbud.go.id](https://raporpendidikan.kemdikbud.go.id) / [kemendikdasmen.go.id](https://www.kemendikdasmen.go.id)) | **Kualitas belajar riil** (skor literasi, numerasi, karakter, iklim keamanan) — jauh lebih tajam dari sekadar lama sekolah! |
| `S-7` | **Neraca Pendidikan Daerah (NPD) & Statistik Pendidikan (Dapodik + BPS)** | Kemendikdasmen & BPS | 38 Prov & **514 Kab/Kota** | `🟡` Dashboard/Excel ([kemendikdasmen.go.id](https://www.kemendikdasmen.go.id), [bps.go.id](https://www.bps.go.id)) | APK/APM (SD–PT), putus sekolah, rasio guru–murid, ruang kelas rusak, anggaran pendidikan daerah. |
| `S-8` | **Pemuda NEET (*Not in Education, Employment, or Training*)** | BPS (Sakernas) | Nasional & **38 Provinsi** (2024: 20,31% → 2025: 19,44%) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Disparitas ekstrem pemuda menganggur/tidak sekolah (mis. Sulut ~29,5% vs Bali ~5,3%) — isu panas Gen-Z! |
| `S-9` | **Profil Kesehatan Indonesia (SDM Kesehatan & Faskes)** | Kementerian Kesehatan | Nasional & **38 Provinsi** (tahunan 2024–2025) | `🟡` PDF & Lampiran Tabel ([kemkes.go.id](https://www.kemkes.go.id)) | Rasio dokter umum/spesialis per penduduk, sebaran Puskesmas/RS, tempat tidur, AKI/AKB, imunisasi. |
| `S-10` | **Cakupan JKN / UHC & Data Kepesertaan BPJS (PBI vs Non-PBI)** | DJSN / BPJS Kesehatan | Nasional & **38 Provinsi / Kab-Kota** (cakupan >98% di 2025) | `🟡` Portal Sismonev ([sismonev.djsn.go.id](https://sismonev.djsn.go.id)) | Paradoks cakupan kepesertaan >98% vs ketimpangan ketersediaan faskes & utilisasi layanan di daerah 3T. |
| `S-11` | **Statistik Penyandang Disabilitas & Akses Layanan** | BPS (Susenas / SUPAS) | Nasional & Provinsi | `🟡` Publikasi/Tabel ([bps.go.id](https://www.bps.go.id)) | Prevalensi ragam disabilitas, partisipasi sekolah/kerja disabilitas, & *extra cost of disability* (inti inklusivitas!). |
| `S-12` | **Upah Minimum (UMP/UMK) & Rata-rata Upah/Gaji Buruh** | BPS / Kemnaker | 38 Prov & Kab/Kota (tahunan) | `🟢` `.xlsx` ([bps.go.id](https://www.bps.go.id)) | Disparitas upah regional, kesenjangan upah formal vs informal, & *gender wage gap*. |
| `S-13` | **Statistik Perumahan, *Backlog* Rumah & Permukiman Kumuh** | BPS (Susenas) / KemenPKP | Nasional & **38 Provinsi** | `🟢` `.xlsx` ([bps.go.id](https://www.bps.go.id)) | Persentase kepemilikan rumah, luas lantai <7,2 m²/kapita, dan ketimpangan hunian layak perkotaan. |
| `S-14` | **Statistik Perlindungan Sosial & Kerangka Regsosek** | Bappenas / BPS / Kemensos | Nasional & Provinsi (agregat publik) | `🟡` Laporan & [data.go.id](https://data.go.id) | Evaluasi ketepatan sasaran (*inclusion/exclusion error*) bansos (PKH, BPNT, PIP, PBI-JKN). |
| `S-15` | **Statistik Kriminalitas & Indeks Kebahagiaan Indonesia** | BPS | Nasional & **38 Provinsi** | `🟡` Publikasi/Tabel ([bps.go.id](https://www.bps.go.id)) | Dimensi kesejahteraan subjektif, rasa aman, dan korelasinya dengan ketimpangan sosial-ekonomi. |

---

## Kategori 2 · Subtema *Climate Change*

Fokus data: **suhu & anomali iklim, proyeksi CMIP6, bencana hidrometeorologi, emisi GRK sektoral & per aset, deforestasi & karhutla, sampah 514 kab/kota, kualitas udara, dan stres air**.

| Kode | Nama Dataset | Instansi / Sumber | Granularitas & Rentang | Tier · Format & Akses | Indikator Kunci & Potensi Analisis |
|---|---|---|---|---|---|
| `C-1` | **Data Iklim Historis Stasiun (Suhu, Hujan, Kelembapan, Angin, Penyinaran)** | BMKG | Level **Stasiun BMKG** se-Indonesia (harian/bulanan s.d. 2025/2026) | `🟡` `.xlsx`/`.csv` — registrasi gratis ([dataonline.bmkg.go.id](https://dataonline.bmkg.go.id)) | Anomali suhu ekstrem (2024: 27,52°C; 2025: +0,36°C), *Heat Index*, *anomaly detection* & *forecasting*. |
| `C-2` | **SIDIK (Indeks Kerentanan Iklim) & Proyeksi CMIP6** | KLHK / KemenLH | Tapak / Desa / Kab-Kota / Prov + proyeksi SSP/CMIP6 | `🟡` WebGIS & Unduhan ([sidik.kemenlh.go.id](https://sidik.kemenlh.go.id)) | Indeks Kerentanan & Risiko Iklim resmi nasional + proyeksi suhu/curah hujan masa depan. |
| `C-3` | **DIBI (Data Informasi Bencana Indonesia)** | BNPB | Per kejadian (**Kab/Kota & Prov**, historis panjang s.d. 2025/2026) | `🟢` `.xlsx`, `.csv` ([dibi.bnpb.go.id](https://dibi.bnpb.go.id)) | Frekuensi, korban, pengungsi, dan kerusakan akibat bencana hidrometeorologi. |
| `C-4` | **IRBI (Indeks Risiko Bencana Indonesia) & InaRISK** | BNPB | **514 Kab/Kota** & 38 Prov (tahunan) | `🟡` PDF Tabel & WebGIS ([inarisk.bnpb.go.id](https://inarisk.bnpb.go.id)) | Skor bahaya, kerentanan, kapasitas, & risiko multi-bencana per kab/kota. |
| `C-5` | **SIPSN (Sistem Informasi Pengelolaan Sampah Nasional)** | KLHK / KemenLH | **514 Kab/Kota** & 38 Prov (tahunan s.d. 2024–2025) | `🟢` `.xlsx`/Tabel Web ([sipsn.menlhk.go.id](https://sipsn.menlhk.go.id) / `sipsn.kemenlh.go.id`) | Timbulan sampah, % sampah terkelola vs tak terkelola (sumber emisi metana $\text{CH}_4$), komposisi sampah makanan & plastik! |
| `C-6` | **IKLH (Indeks Kualitas Lingkungan Hidup: IKA, IKU, IKTL, IKAL)** | KLHK / KemenLH | Nasional, **38 Prov**, & Kab/Kota | `🟡` Portal & Tabel ([satudata.kemenlh.go.id](https://satudata.kemenlh.go.id)) | Indeks kualitas air, udara, tutupan lahan, & ekosistem gambut/laut. |
| `C-7` | **SIPONGI+ (Pemantauan Karhutla — Hotspot & Luas Terbakar)** | Kemenhut / KLHK | **38 Provinsi** (harian/tahunan, satelit Terra/Aqua/SNPP/NOAA-20) | `🟢` Tabel/API ([sipongi.menlhk.go.id](https://sipongi.menlhk.go.id)) | Titik panas (*hotspot*), luas karhutla (ha), dan emisi karbon kebakaran hutan/gambut. |
| `C-8` | **SIGN-SMART (Inventarisasi GRK Nasional) & SRN-PPI** | KLHK / KemenLH | Nasional & Provinsi (per sektor: Energi, IPPU, Pertanian, FOLU, Limbah) | `🟡` Portal ([signsmart.menlhk.go.id](https://signsmart.menlhk.go.id)) | Data resmi inventarisasi emisi & serapan GRK Indonesia untuk pelaporan NDC. |
| `C-9` | **Climate TRACE Indonesia (Asset-Level GHG Emissions)** | Climate TRACE Coalition | **Tingkat Aset/Fasilitas** (pembangkit, smelter, pelabuhan, tambang, kab/kota) | `🟢` `.csv` / GeoJSON langsung ([climatetrace.org](https://climatetrace.org)) | Emisi GRK berbasis satelit & AI hingga titik koordinat fasilitas — sangat kuat untuk peta *ATLAS*! |
| `C-10` | **World Bank Climate Change Knowledge Portal (CCKP)** | World Bank (ERA5/CRU/CMIP6) | Nasional & **Provinsi** Indonesia (1901–2100) | `🟢` `.csv`, `.json` ([climateknowledgeportal.worldbank.org](https://climateknowledgeportal.worldbank.org/)) | Historis suhu/hujan + *heat stress days* (>35°C) + skenario SSP2-4.5 & SSP5-8.5. |
| `C-11` | **NASA POWER API (Meteorologi & Radiasi Harian)** | NASA | **Koordinat Lat/Lon mana pun di Indonesia** (1981–sekarang) | `🟢` JSON / `.csv` API gratis tanpa key ([power.larc.nasa.gov](https://power.larc.nasa.gov)) | Data suhu maks/min, kelembapan relatif (untuk *Heat Index/WBGT*), curah hujan, & radiasi surya 100% bersih tanpa missing value! |
| `C-12` | **Emisi GRK & $\text{CO}_2$ Global/Sektoral Indonesia** | Climate Watch / EDGAR / OWID | Nasional & perbandingan global/ASEAN (1970–2024/2025) | `🟢` `.csv`:<br>• [climatewatchdata.org](https://www.climatewatchdata.org/)<br>• [edgar.jrc.ec.europa.eu](https://edgar.jrc.ec.europa.eu/)<br>• [ourworldindata.org/co2-and-greenhouse-gas-emissions](https://ourworldindata.org/co2-and-greenhouse-gas-emissions) | Tren emisi jangka panjang, emisi per kapita, intensitas karbon per PDB, & posisi global Indonesia. |
| `C-13` | **Global Forest Watch (Deforestasi, Tutupan Pohon & Karbon)** | WRI / UMD | **38 Prov & 514 Kab/Kota** Indonesia (2001–2024/2025) | `🟢` `.csv`, `.xlsx`, GIS ([data.globalforestwatch.org](https://data.globalforestwatch.org)) | Kehilangan hutan primer, emisi karbon hutan, & *fire alerts* per kabupaten/kota. |
| `C-14` | **WRI Aqueduct 4.0 (Water Stress, Kekeringan & Risiko Banjir)** | World Resources Institute | **DAS & Provinsi/Kab-Kota** Indonesia (baseline + 2030/2050 CMIP6) | `🟢` `.csv`, `.gpkg`, `.shp` ([wri.org/aqueduct](https://www.wri.org/aqueduct)) | Risiko kelangkaan air (*baseline water stress*), kekeringan, & banjir pesisir/sungai di Jawa vs luar Jawa. |
| `C-15` | **Kualitas Udara Perkotaan ($PM_{2.5}$, $PM_{10}$, $\text{NO}_2$)** | OpenAQ / IQAir / KLHK ISPU | Per stasiun / kota besar Indonesia | `🟢` API & `.csv` ([openaq.org](https://openaq.org)) | Analisis beban ganda polusi udara + panas perkotaan terhadap kesehatan (ISPA). |
| `C-16` | **EM-DAT International Disaster Database & Statistik Lingkungan BPS** | CRED / UCLouvain & BPS | Nasional (kerugian ekonomi USD & korban, 1900–2025) | `🟡` `.xlsx` — registrasi riset gratis ([emdat.be](https://www.emdat.be), [bps.go.id](https://www.bps.go.id)) | Estimasi kerugian ekonomi bencana iklim dalam USD/Rp untuk perhitungan *cost-benefit* adaptasi. |

---

## Kategori 3 · Subtema *Food Sustainability*

Fokus data: **ketahanan pangan 3 pilar (IKP), harga pangan harian/bulanan, produksi & lahan sawah, demografi petani (ST2023), kesejahteraan petani/nelayan (NTP/NTN), perikanan (*blue food*), *food loss & waste*, dan impor pangan**.

| Kode | Nama Dataset | Instansi / Sumber | Granularitas & Rentang | Tier · Format & Akses | Indikator Kunci & Potensi Analisis |
|---|---|---|---|---|---|
| `F-1` | **Indeks Ketahanan Pangan (IKP) — 12 Indikator, 3 Pilar** | Badan Pangan Nasional (Bapanas) | Nasional, 38 Prov, & **514 Kab/Kota** (s.d. 2024–2025) | `🟢` `.xlsx`, `.csv` ([data.badanpangan.go.id](https://data.badanpangan.go.id), [data.go.id](https://data.go.id)) | Skor komposit + 6 kelas prioritas (Sangat Rentan s.d. Sangat Tahan); dekomposisi Ketersediaan, Keterjangkauan, & Pemanfaatan. |
| `F-2` | **Panel Harga Pangan (Produsen & Konsumen)** | Bapanas | **38 Prov & Kab/Kota** (harian/mingguan/bulanan, 20+ komoditas) | `🟢` `.xlsx`, `.csv`, API ([data.badanpangan.go.id](https://data.badanpangan.go.id)) | Disparitas harga produsen vs konsumen (margin distribusi!), volatilitas harga antarprovinsi. |
| `F-3` | **PIHPS Nasional (Pusat Informasi Harga Pangan Strategis)** | Bank Indonesia | **38 Provinsi & Kota Pasar** (harian sejak 2016–2025) | `🟢` `.xlsx` ([bi.go.id/hargapangan](https://www.bi.go.id/hargapangan) / `hargapangan.id`) | Deret waktu harga pasar tradisional vs modern (beras, cabai, bawang, daging, telur, gula, minyak) untuk *forecasting* & *early warning*. |
| `F-4` | **Sensus Pertanian 2023 (ST2023)** | BPS | Nasional, 38 Prov, & **514 Kab/Kota** | `🟢` `.xlsx`, `.csv` ([st2023.bps.go.id](https://st2023.bps.go.id)) | Penuaan petani (usia 45–64+), proporsi petani gurem (<0,5 ha), adopsi mekanisasi/digital, *urban farming*. |
| `F-5` | **Kerangka Sampel Area (KSA) Padi & Palawija** | BPS | **38 Prov & Kab/Kota** (bulanan & tahunan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Luas panen, produktivitas (ku/ha), dan produksi aktual untuk pemetaan wilayah surplus vs defisit. |
| `F-6` | **Satu Data KKP & Statistik Perikanan (*Blue Food*)** | Kementerian Kelautan & Perikanan (KKP) | Nasional, **38 Provinsi**, & Pelabuhan Perikanan | `🟢` Tabel/Excel ([statistik.kkp.go.id](https://statistik.kkp.go.id)) | Produksi perikanan tangkap & budidaya, konsumsi ikan per kapita, & nilai ekspor — alternatif protein berkelanjutan yang jarang diangkat! |
| `F-7` | **Nilai Tukar Petani (NTP), Nelayan (NTN) & Pembudidaya Ikan (NTPi)** | BPS & KKP | Nasional & **38 Provinsi** (bulanan s.d. 2025/2026) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id), [statistik.kkp.go.id](https://statistik.kkp.go.id)) | Proksi langsung **kesejahteraan produsen pangan** ($I_t / I_b$): membongkar paradoks *"harga pangan naik tapi petani belum tentu sejahtera"*. |
| `F-8` | **Lahan Baku Sawah (LBS) & Lahan Sawah Dilindungi (LSD/LP2B)** | ATR/BPN, BIG & Kementan | Nasional (7,3–7,4 jt ha) & **Provinsi/Kab-Kota** | `🟡` Publikasi & Satu Data ([data.go.id](https://data.go.id), [pertanian.go.id](https://www.pertanian.go.id)) | Laju penyusutan/alih fungsi sawah ke permukiman & industri vs kebutuhan pangan penduduk. |
| `F-9` | **Neraca Bahan Makanan (NBM) & Pola Pangan Harapan (PPH)** | BPS & Bapanas | Nasional & **38 Provinsi** (tahunan) | `🟡` PDF/Excel ([bps.go.id](https://www.bps.go.id), [data.badanpangan.go.id](https://data.badanpangan.go.id)) | Ketersediaan energi/protein per kapita & kualitas diversifikasi pangan (ketergantungan berlebih pada beras). |
| `F-10` | **Kajian *Food Loss and Waste* (FLW) Indonesia** | Kementerian PPN / Bappenas | Nasional (5 tahap rantai pasok & kelompok pangan) | `🟡` Laporan & Tabel (Bappenas / `lcdi-indonesia.id`) | 23–48 juta ton/tahun terbuang (kerugian Rp213–551 T = 4–5% PDB) + kontribusi emisi GRK. |
| `F-11` | **Data Impor & Ekspor Komoditas Pangan Strategis (HS Code)** | BPS | Nasional (bulanan/tahunan: beras, gandum, kedelai, gula, daging) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Mengukur kerentanan ketergantungan impor (mis. kedelai & gandum) terhadap guncangan global/kurs. |
| `F-12` | **Inflasi *Volatile Food* (Komponen Bergejolak) & IHK** | BPS | Nasional & **Kota IHK / Provinsi** (bulanan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Dampak guncangan harga pangan terhadap inflasi daerah & daya beli rumah tangga miskin. |
| `F-13` | **Pengeluaran & Konsumsi Kalori/Protein per Kapita (Susenas)** | BPS | **38 Provinsi & 514 Kab/Kota** (tahunan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Pangsa pengeluaran makanan (>50% pada kelompok miskin — Hukum Engel) & defisit konsumsi protein. |
| `F-14` | **FAOSTAT Indonesia (Food Balances, PoU, FIES, Agrifood Emissions)** | FAO (PBB) | Nasional & perbandingan ASEAN/global (s.d. 2024–2025) | `🟢` `.csv` langsung ([fao.org/faostat](https://www.fao.org/faostat/en/#data)) | *Prevalence of Undernourishment (PoU)*, *Food Insecurity Experience Scale (FIES)*, & emisi rantai pangan. |
| `F-15` | **SIGN-SMART Agrometeorologi & Global Food Security Index (GFSI)** | BMKG & Economist Impact | Peringatan dini iklim tani & skor 4 pilar global | `🟡` Portal BMKG & Laporan GFSI | Pemetaan risiko iklim terhadap jadwal tanam & benchmark posisi ketahanan pangan Indonesia di ASEAN. |

---

## Kategori 4 · Subtema *Digital Transformation*

Fokus data: **indeks masyarakat digital 4 pilar, kecepatan internet spasial resolusi tinggi, blankspot BTS, adopsi e-commerce & QRIS, inklusi vs literasi keuangan, risiko pinjol (TWP90), daya saing digital, dan e-government (SPBE/IETPD)**.

| Kode | Nama Dataset | Instansi / Sumber | Granularitas & Rentang | Tier · Format & Akses | Indikator Kunci & Potensi Analisis |
|---|---|---|---|---|---|
| `D-1` | **Indeks Masyarakat Digital Indonesia (IMDI) — 4 Pilar** *(Infrastruktur, Keterampilan, Pemberdayaan, Pekerjaan)* | Kemenkomdigi | Nasional, 38 Prov, & **514 Kab/Kota** (2022–2025; skor 2025 = 44,53) | `🟢` **`.xlsx` langsung** ([imdi.sdmdigital.id](https://imdi.sdmdigital.id), [data.komdigi.go.id](https://data.komdigi.go.id)) | **Dataset unggulan!** $n=514$ kab/kota × 4 pilar → membongkar paradoks *"Tersambung tapi Belum Produktif"*. |
| `D-2` | **Ookla Open Data (Global Network Performance — Mobile & Fixed Broadband)** | Ookla (via GitHub/AWS Open Data) | **Tile ~610×610 meter** se-Indonesia (kuartalan s.d. 2025/2026) | `🟢` **Parquet / `.shp` gratis** ([github.com/teamookla/ookla-open-data](https://github.com/teamookla/ookla-open-data)) | Kecepatan *download/upload* & *latency* riil di lapangan (bisa diagregasi ke 514 kab/kota!) → membongkar jurang kualitas internet riil Jawa vs 3T! |
| `D-3` | **Indeks Pembangunan TIK (IP-TIK) & Statistik Telekomunikasi** | BPS | Nasional & **38 Provinsi** (s.d. 2024–2025; skor ~6,02) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | 3 subindeks (Akses, Penggunaan, Keahlian) + penetrasi internet menurut urban/rural, gender, & usia. |
| `D-4` | **Statistik Fintech P2P Lending (LPBBTI) & Kredit Macet (TWP90)** | OJK | **38 Provinsi** (bulanan, multi-sheet Excel s.d. 2025/2026) | `🟢` **`.xlsx` langsung** ([ojk.go.id](https://www.ojk.go.id) — Statistik LPBBTI) | Outstanding pinjaman, jumlah rekening borrower, & **tingkat wanprestasi (TWP90)** per provinsi → sisi gelap inklusi digital tanpa literasi! |
| `D-5` | **Survei Nasional Literasi & Inklusi Keuangan (SNLIK 2024–2025)** | OJK & BPS | Nasional & **38 Provinsi** (tahunan; 2025: Inklusi 80,51% vs Literasi 66,46%) | `🟡` Laporan & Tabel ([sikapiuangmu.ojk.go.id](https://sikapiuangmu.ojk.go.id)) | *Gap* 14,05 poin antara inklusi dan literasi keuangan → risiko pinjol ilegal, judi online, & penipuan digital. |
| `D-6` | **Statistik Sistem Pembayaran, QRIS & Uang Elektronik (SPIK)** | Bank Indonesia | Nasional & Regional (bulanan/triwulanan s.d. 2025) | `🟢` `.xlsx` ([bi.go.id](https://www.bi.go.id) — Statistik SPIK) | 57 jt pengguna & 39,3 jt merchant QRIS (93,16% UMKM), Rp579 T transaksi → adopsi pembayaran digital riil. |
| `D-7` | **East Ventures – Digital Competitiveness Index (EV-DCI)** | East Ventures & Katadata Insight Center | **38 Provinsi** & Kota (2020–2025; skor 38,1 → 38,8) | `🟡` Laporan & Tabel ([katadata.co.id](https://katadata.co.id) / `east.vc`) | 3 sub-indeks (Input, Output, Support) & 9 pilar daya saing digital + tren konvergensi Jawa vs luar Jawa. |
| `D-8` | **Indeks SPBE (Sistem Pemerintahan Berbasis Elektronik)** | KemenPANRB | K/L, **38 Prov, & 514 Kab/Kota** (tahunan 2024–2025) | `🟡` Lampiran PDF / [data.go.id](https://data.go.id) | Kematangan transformasi layanan publik digital antar pemerintah daerah. |
| `D-9` | **Indeks Elektronifikasi Transaksi Pemerintah Daerah (IETPD)** | Bank Indonesia / Satgas P2DD | **38 Prov & 514 Kab/Kota** (semesteran) | `🟡` Publikasi P2DD / BI ([bi.go.id](https://www.bi.go.id)) | Digitalisasi pajak, retribusi, & belanja daerah (kategori Pemda Digital vs Maju vs Berkembang). |
| `D-10` | **Survei Penetrasi & Perilaku Internet Indonesia** | APJII | Nasional & **38 Provinsi** (tahunan 2024–2025, $n \approx 8.700$) | `🟡` Laporan & Tabel ([apjii.or.id](https://apjii.or.id)) | Penetrasi internet per provinsi, alasan tidak terkoneksi, adopsi AI, & pengalaman ancaman siber. |
| `D-11` | **Statistik E-Commerce Indonesia** | BPS | Nasional & **38 Provinsi** (tahunan) | `🟡` PDF & Tabel ([bps.go.id](https://www.bps.go.id)) | Proporsi usaha online, hambatan UMKM *go digital*, wilayah konsentrasi penjualan, & metode bayar. |
| `D-12` | **Infrastruktur BTS & Sinyal Seluler Desa (PODES)** | BPS | **38 Prov & 514 Kab/Kota** (agregat jumlah desa per status sinyal) | `🟡` Publikasi/Excel PODES ([bps.go.id](https://www.bps.go.id)) | Jumlah desa *blankspot* (tanpa sinyal) vs 4G/5G per kabupaten/kota. |
| `D-13` | **Kontribusi Sektor Informasi & Komunikasi (Infokom) pada PDRB** | BPS | **38 Provinsi & 514 Kab/Kota** (tahunan) | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Mengukur seberapa besar ekonomi digital benar-benar menyumbang PDRB tiap daerah. |
| `D-14` | **Laporan Lanskap Keamanan Siber Indonesia** | BSSN | Nasional (tahunan 2024–2025) | `🟡` Laporan PDF ([bssn.go.id](https://www.bssn.go.id)) | Jumlah anomali trafik, serangan malware/ransomware, & kebocoran data per sektor. |
| `D-15` | **UN E-Government Development Index (EGDI) & ITU DataHub** | PBB (UNDESA) & ITU | Nasional Indonesia & perbandingan ASEAN/global | `🟢` `.csv` langsung ([datahub.itu.int](https://datahub.itu.int), [publicadministration.un.org](https://publicadministration.un.org)) | Benchmark daya saing transformasi digital Indonesia dibanding Singapura, Malaysia, Thailand, Vietnam. |

---

## Kategori 5 · Subtema *Renewable Energy*

Fokus data: **potensi vs realisasi EBT, data pembangkit tingkat unit (termasuk *captive coal*!), bauran energi & listrik, rasio elektrifikasi 3T, radiasi surya & angin GIS, LCOE, subsidi energi APBN, dan ekosistem EV/SPKLU**.

| Kode | Nama Dataset | Instansi / Sumber | Granularitas & Rentang | Tier · Format & Akses | Indikator Kunci & Potensi Analisis |
|---|---|---|---|---|---|
| `E-1` | **HEESI (*Handbook of Energy & Economic Statistics of Indonesia*)** | Pusdatin Kementerian ESDM | Nasional (*time series* panjang s.d. 2024–2025) | `🟡` PDF & Tabel ([esdm.go.id](https://www.esdm.go.id)) | Neraca energi primer, bauran EBT (~15,75% di 2025), produksi/ekspor/konsumsi batubara, migas, & EBT. |
| `E-2` | **Statistik Ketenagalistrikan & Statistik EBTKE** | Ditjen Gatrik & EBTKE (ESDM) | Nasional & **38 Provinsi** (s.d. 2024–2025) | `🟡` PDF & Tabel ([gatrik.esdm.go.id](https://www.gatrik.esdm.go.id), [esdm.go.id](https://www.esdm.go.id)) | Kapasitas terpasang EBT 15,63 GW (Hidro 7,59; Bioenergi 3,15; Panas Bumi 2,74; Surya 1,49; Angin 0,15 GW), **Rasio Elektrifikasi**, & Rasio Desa Berlistrik. |
| `E-3` | **Global Energy Monitor (GEM) — Coal, Solar, Wind & Geothermal Trackers** | Global Energy Monitor | **Tingkat Unit Pembangkit (Lat/Lon, MW, Status, Pemilik)** se-Indonesia | `🟢` **`.xlsx` gratis** ([globalenergymonitor.org](https://globalenergymonitor.org)) | **Senjata rahasia!** Membongkar paradoks ***Captive Coal* (PLTU off-grid smelter nikel/EV)** vs pipeline PLTS/PLTB lengkap dengan titik koordinat peta! |
| `E-4` | **WRI Global Power Plant Database** | World Resources Institute | **Tingkat Unit Pembangkit (Lat/Lon, MW, Bahan Bakar)** se-Indonesia | `🟢` `.csv` langsung ([datasets.wri.org](https://datasets.wri.org/dataset/globalpowerplantdatabase)) | Peta spasial sebaran pembangkit fosil vs terbarukan di seluruh pulau Indonesia. |
| `E-5` | **Kajian Potensi EBT ESDM (3.687 GW) & Geoportal ESDM / One Map** | Kementerian ESDM & BIG | Per Pulau/Provinsi & Layer GIS | `🟡` WebGIS & Laporan ([geoportal.esdm.go.id](https://geoportal.esdm.go.id), [onemap.big.go.id](https://onemap.big.go.id), [data.go.id](https://data.go.id)) | Jurang potensi teknis (3.687 GW) vs realisasi (<1%) serta sebaran WKP Panas Bumi & potensi surya/angin/hidro. |
| `E-6` | **IESR *Indonesia Energy Transition Outlook* (IETO) & *Bankable Potential* (333 GW)** | IESR | Nasional & Regional/Provinsi (2024–2025) | `🟡` PDF & Data Insight ([iesr.or.id](https://iesr.or.id)) | Potensi EBT layak finansial & dekat grid PLN (333 GW: Angin 167 GW, Surya 166 GW, Mini Hidro 0,7 GW), LCOE, & skenario pensiun dini PLTU. |
| `E-7` | **Global Solar Atlas (Indonesia)** | World Bank Group / Solargis | Raster GIS resolusi tinggi + **Ringkasan per Provinsi** | `🟢` GIS / `.xlsx` ([globalsolaratlas.info](https://globalsolaratlas.info)) | Radiasi surya (*GHI*) & hasil listrik PV (*PVOUT* kWh/kWp) per wilayah untuk optimasi lokasi PLTS & *microgrid*. |
| `E-8` | **Global Wind Atlas (Indonesia)** | DTU / World Bank Group | Raster GIS + statistik wilayah | `🟢` GIS / Statistik ([globalwindatlas.info](https://globalwindatlas.info)) | Kecepatan angin rata-rata & densitas daya angin ($W/m^2$) per wilayah Indonesia. |
| `E-9` | **Ember Electricity Data Explorer (Indonesia)** | Ember Energy | Nasional Indonesia & ASEAN (tahunan & bulanan s.d. 2025) | `🟢` **`.csv` langsung** ([ember-climate.org](https://ember-climate.org)) | Bauran pembangkitan listrik bulanan/tahunan (batubara vs EBT) dan intensitas emisi listrik ($\text{gCO}_2/\text{kWh}$). |
| `E-10` | **Our World in Data (OWID) — Energy Dataset** | Our World in Data | Nasional Indonesia & Global (1965–2025) | `🟢` **`.csv` langsung** ([github.com/owid/energy-data](https://github.com/owid/energy-data)) | Konsumsi energi per kapita, pangsa energi bersih, intensitas karbon, & perbandingan ASEAN. |
| `E-11` | **IRENA Renewable Energy Statistics & LCOE Database** | IRENA | Nasional Indonesia & Global (2000–2024/2025) | `🟢` `.xlsx`, `.csv` ([irena.org/Data](https://www.irena.org/Data)) | Tren penurunan biaya (LCOE) PLTS/PLTB/PLTP vs fosil, kapasitas terpasang, & arus investasi EBT. |
| `E-12` | **APBN Subsidi & Kompensasi Energi (BBM, LPG 3kg, Listrik)** | Kementerian Keuangan (Nota Keuangan / APBN) | Nasional (*time series* tahunan 2015–2025/2026) | `🟡` PDF & Tabel ([kemenkeu.go.id](https://www.kemenkeu.go.id)) | **Paradoks fiskal**: ratusan triliun Rp subsidi energi fosil per tahun vs minimnya insentif/belanja transisi EBT! |
| `E-13` | **Statistik PLN & Dokumen RUPTL PLN** | PT PLN (Persero) / ESDM | Per Unit/Provinsi & Sistem Kelistrikan | `🟡` PDF & Tabel ([web.pln.co.id](https://web.pln.co.id), [gatrik.esdm.go.id](https://www.gatrik.esdm.go.id)) | Penjualan listrik, beban puncak (*mismatch* beban Jawa–Bali vs potensi luar Jawa), susut jaringan, & rencana penambahan pembangkit 10 tahun. |
| `E-14` | **Rasio Rumah Tangga Pengguna Listrik (PLN, Non-PLN, Tanpa Listrik)** | BPS (Susenas & PODES) | **38 Provinsi & 514 Kab/Kota** | `🟢` `.xlsx`, API ([bps.go.id](https://www.bps.go.id)) | Mengukur **keadilan energi (*energy justice*)**: daerah mana yang masih bergantung genset mahal / tanpa listrik (sasaran *microgrid* PLTS). |
| `E-15` | **NASA POWER API (Insolasi Surya & Angin Harian per Koordinat)** | NASA | **Koordinat mana pun di Indonesia** (1981–sekarang) | `🟢` JSON / `.csv` API ([power.larc.nasa.gov](https://power.larc.nasa.gov)) | Menghitung *capacity factor* & variasi musiman PLTS/PLTB secara deterministik untuk simulator prototipe. |
| `E-16` | **Data Adopsi Kendaraan Listrik (EV) & Sebaran SPKLU** | PLN / ESDM / Kemenhub | Nasional & per Provinsi (2022–2025) | `🟡` Publikasi ESDM/PLN & Gaikindo | Menguji paradoks EV: adopsi mobil/motor listrik & SPKLU jika pasokan listrik grid masih didominasi batubara. |

---

## Panduan Teknis Integrasi Multi-Dataset & Audit Kualitas

1. **Penanganan Pemekaran 34 → 38 Provinsi (Papua 2022)**
   - Dataset 2024–2026 sudah memakai **38 provinsi**, sedangkan beberapa seri historis (2020–2023) masih **34 provinsi**.
   - Untuk *cross-section* terbaru, utamakan **level 514 Kabupaten/Kota** karena jauh lebih stabil, memberi $n = 514$ observasi yang kuat secara statistik, dan dapat diagregasi rapi ke 38 provinsi. Untuk *time-series* provinsi, catat aturan harmonisasi 34↔38 secara transparan di `CLAIMS_REGISTER.md`.
2. **Satu *Master Lookup Table* Wilayah (`master_wilayah_514.csv`)**
   - Buat 1 tabel kamus pemetaan sebelum menggabungkan data apa pun: `kode_bps` (`3578`), `kode_kemendagri` (`35.78`), `nama_kabkota_standar`, `nama_provinsi_38`, `region_pulau`. Ini mencegah data hilang (*unmatched join*) saat menyambungkan BPS, Komdigi/Bapanas/KLHK, dan GeoJSON BIG.
3. **Kombinasi Lintas-Kategori = Sumber Paradoks Terbaik**
   - Contoh kombinasi "anti-klise" yang langsung menyala dari katalog ini:
     - **Digital Transformation**: `D-1` (IMDI 514 kab/kota) + `D-2` (Ookla Speedtest 610m) + `D-4` (OJK TWP90 Pinjol) + `U-3/U-6` (PDRB & Sakernas BPS).
     - **Renewable Energy**: `E-3` (GEM *Captive Coal* vs Solar/Wind per unit) + `E-2/E-6` (ESDM/IESR) + `E-12` (Subsidi Energi APBN Kemenkeu) + `E-14` (BPS Rasio Listrik 514 kab/kota).
     - **Social Inequality**: `S-1` (Gini) + `S-6` (Rapor Pendidikan 2025) + `S-8` (Pemuda NEET) + `S-2` (SSGI Stunting 514 kab/kota) + `U-7/U-8` (APBD DJPK & IKK BPS).
     - **Climate Change**: `C-1/C-11` (BMKG/NASA POWER *Heat Stress*) + `C-5` (SIPSN Sampah 514 kab/kota) + `C-9` (Climate TRACE aset) + `C-14` (WRI Aqueduct 4.0) + `U-6` (Pekerja Informal BPS).
     - **Food Sustainability**: `F-1/F-2` (IKP 514 kab/kota & Panel Harga) + `F-6` (Satu Data KKP *Blue Food*) + `F-7` (NTP/NTN bulanan) + `F-10` (FLW Bappenas).
4. **Transparansi & QR Code Audit**
   - Setiap dataset yang akhirnya masuk ke analisis wajib dicatat lengkap (Nama Dataset, Instansi, Tahun Data, URL, Tanggal Akses) ke dalam `CLAIMS_REGISTER.md` dan ditautkan di halaman **QR Code "Prototipe & Sumber Data"** pada infografis A3.
