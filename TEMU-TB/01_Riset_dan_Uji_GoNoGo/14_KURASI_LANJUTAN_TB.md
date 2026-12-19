# 14 · Kurasi Lanjutan Riset TB "Kasus Hilang": Statistik Makro, Metode, Arsitektur, User, Stakeholder, Implementasi

> Lanjutan dari [13_UJI_GO_NO_GO_TB.md](13_UJI_GO_NO_GO_TB.md). Tanggal: 19 Desember 2026 (deadline karya 6 Januari 2027).
> Analisis kuantitatif: `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb` **Bagian II, Seksi 15–22** (Seksi 23 = ekspor).
> Parameter luar data resmi: `analysis/data/raw_gonogo/tb/parameter_literatur_tb.csv` (55 parameter; tiap baris punya nilai, rentang, label, dan sumber).
> Register klaim: `analysis/exports/CLAIMS_REGISTER_TB.md` (bagian "Klaim lanjutan"). Register hipotesis: `analysis/exports/REGISTER_HIPOTESIS_TB.csv`. Sidik data: `analysis/exports/REPRO_TB.json`.
> Label angka: `[DATA RESMI]` · `[LITERATUR]` · `[HASIL HITUNG TIM]` · `[ASUMSI]` · `[SIMULASI]`.

---

## 0. Ringkasan untuk tim (baca ini dulu)

Riset sebelumnya sudah kuat di sisi **diagnosis masalah**: di mana kasus hilang, apakah mengikuti kemiskinan, dan seberapa tahan peringkatnya. Kurasi ini menutup enam celah yang biasanya ditanyakan juri:

| # | Celah sebelum kurasi | Yang ditambahkan | Temuan terpenting |
|---|---|---|---|
| 1 | Tidak ada pandangan ke depan | Proyeksi target 2030 (Seksi 15) | Target Perpres (65/100.000) menuntut penurunan **25,6%/tahun**, padahal tren 2015–2024 **naik 1,8%/tahun** |
| 2 | Penyebut rapuh hanya "diakui" | Estimasi area kecil Fay–Herriot + triangulasi SKI vs notifikasi; Bayesian hierarkis kab/kota (Seksi 16) | Ada **dua jenis kasus hilang**: 8 provinsi celah **pelaporan**, 22 provinsi celah **penemuan** |
| 3 | Faktor risiko hanya sebagai korelat | PAF nasional (WHO) dan provinsi (Seksi 17) | Merokok terkait ±152 ribu kasus (14% insidensi); 7 provinsi prioritas skrining TB–DM |
| 4 | Dampak solusi tidak dikuantifikasi | Model transmisi terkalibrasi (Seksi 18) + CEA (Seksi 19) | Penemuan 90% mencegah ±0,67 juta kematian 2025–2035 `[SIMULASI]`, **tetapi tidak cukup** untuk target 65. Rontgen+CAD: ICER ±0,07–0,08× PDB/kapita per DALY |
| 5 | Klaim CAD tidak punya protokol uji | Protokol validasi CAD + ukuran sampel lokal (Seksi 20) | CAD perlu AUC ≥ 0,90 untuk lolos TPP WHO. Model demo tim di TBX11K: AUC 0,998, lolos TPP (`[PROTOTIPE]`, bukan kinerja Indonesia). Validasi lokal butuh ±13.800 orang disaring |
| 6 | Inferensi ekologis rawan disalahbaca | DAG + d-separation + E-value + register hipotesis FDR (Seksi 21–22) | Efek kemiskinan **tidak teridentifikasi** dari data provinsi. Hanya 2 dari 16 uji lolos FDR |

Selain itu, dokumen ini menyusun **arsitektur sistem TEMU-TB** (§4), **segmentasi user** (§5), **peta stakeholder** (§6), dan **rencana implementasi beranggaran** (§7).

**Dampak ke narasi kanvas.** Pesan utama bergeser dari "kirim rontgen ke tempat yang tepat" menjadi:

> **"Temukan yang hilang dengan cara yang tepat untuk tiap jenis kehilangan, karena penemuan saja tidak akan membawa kita ke 2030."**

Narasi ini lebih jujur dan lebih sulit dibantah juri.

---

## 1. Audit kurasi: kelemahan riset sebelumnya dan cara menutupnya

| Kelemahan | Risiko di mata juri | Penanganan | Status |
|---|---|---|---|
| Panel provinsi hanya 2 titik (2024–2025) | "Tidak ada tren" | Proyeksi nasional dari WHO 2000–2024 + skenario laju provinsi eksplisit | ✅ Seksi 15 |
| Estimasi subnasional rapuh (TC > 100%) | "Angka tidak bisa dipercaya" | Sumber penyebut independen (SKI 2023) + EBLUP + rasio diagnosis/notifikasi | ✅ Seksi 16a |
| Kab/kota hanya Jateng, TC mentah berisik | "Klaten outlier karena noise?" | Hierarki Poisson–Gamma penuh-Bayes; P(TC < 70%) per kab/kota | ✅ Seksi 16b |
| Faktor risiko tidak dikaitkan ke beban | "Mengapa DM/rokok relevan?" | PAF nasional WHO + PAF provinsi Levin + kalibrasi silang RR | ✅ Seksi 17 |
| Manfaat solusi hanya "kasus ditemukan" | "Lalu dampaknya ke kematian?" | Model S–E–L–I–T–R terkalibrasi + PSA 150 tarikan | ✅ Seksi 18 |
| Tidak ada analisis biaya | "Mahal, siapa yang bayar?" | CEA pohon keputusan + PSA 5.000 + tornado + biaya program Jateng | ✅ Seksi 19 |
| CAD hanya dari parameter ilustratif | "Bukti AI-nya mana?" | Protokol validasi (DeLong, Wilson, kalibrasi, DCA, subgrup) + ukuran sampel | ✅ Seksi 12a + 20 (TBX11K diunduh, model demo dilatih) |
| Korelasi ekologis tanpa kerangka kausal | "Korelasi bukan kausalitas" | DAG + uji identifikasi + E-value | ✅ Seksi 21 |
| Banyak uji tanpa koreksi | "*p-hacking*?" | Register H1–H4 (pra-spesifikasi) + Holm + BH-FDR | ✅ Seksi 22 |
| Belum ada data primer (wawancara G5) | "Masalah divalidasi siapa?" | Dikesampingkan sesuai keputusan tim; diganti triangulasi sekunder + instrumen tetap disiapkan (§8) | ⚠️ Celah terbuka |

---

## 2. Statistik makro

### 2.1 Proyeksi target eliminasi 2030 (Seksi 15) — `tb_11_proyeksi_target_2030.png`

| Indikator | 2024 `[DATA RESMI]` | Target 2030 (Perpres 67/2021 Ps. 4) | Laju historis 2015–2024 | Laju yang dibutuhkan | Proyeksi 2030 `[SIMULASI]` | P(capai) |
|---|---|---|---|---|---|---|
| Insidensi /100.000 | 382 | 65 | +1,8%/th | **−25,6%/th** | 365 (P5–P95 276–502) | ≈ 0 |
| Kematian /100.000 | 44,4 | 6 | +0,6%/th | **−28,4%/th** | 43,2 (35,6–57,4) | ≈ 0 |

- **CDR nasional** naik cepat sejak 2022. Logit CDR bertambah **+0,168/tahun** (95% CI 0,099–0,236), sehingga **CDR 90% nasional tercapai sekitar 2030** bila tren berlanjut.
- **Provinsi:** dengan laju nasional, hanya **11 dari 38** provinsi mencapai TC 90% pada 2030. Dengan laju campuran (50% laju provinsi sendiri), hanya **6**, dan **3** provinsi tidak pernah mencapainya karena trennya turun. Kepulauan Riau, Kalimantan Timur, dan Bengkulu baru mencapai 90% sekitar 2038; Papua Pegunungan sekitar 2040.
- **Pesan:** kesenjangan ke target bukan soal "sedikit lagi". Penemuan nasional membaik, tetapi provinsi tertinggal terus tertinggal, dan insidensi tidak turun.

### 2.2 Estimasi area kecil & dua jenis kasus hilang (Seksi 16) — `tb_12_sae_triangulasi.png`, `tb_13_bayes_kabkota_jateng.png`

**16a. Fay–Herriot EBLUP** pada prevalensi TBC terdiagnosis SKI 2023:
- σ²_u (REML) = 0,127. Bobot γ median 0,75 (Kalimantan Utara 0,45, Papua Tengah 0,66).
- Galat baku turun median 12%. Interval Tanah Papua menyempit paling banyak.
- Kemiskinan berasosiasi positif dengan prevalensi **terdiagnosis** (koefisien +0,38 logit per SD).

**Triangulasi.** Diagnosis TBC dalam setahun menurut SKI (849 ribu) hampir sama dengan notifikasi nasional 2023 (805 ribu; rasio **1,06**). Namun per provinsi, rasionya menyebar:

| Tipe celah | Kriteria | Provinsi | Intervensi utama |
|---|---|---|---|
| **Celah pelaporan** | TC < 90% dan rasio diagnosis/notifikasi ≥ 1,2 | Papua (1,98), NTT (1,72), Kalimantan Selatan (1,60), DIY (1,46), Sulawesi Barat (1,37), NTB (1,34), Bengkulu (1,30), Aceh (1,26) | Integrasi pelaporan RS/klinik swasta (DPPM), *bridging* SIMRS → SITB/SATUSEHAT |
| **Celah penemuan** | TC < 90% dan rasio < 1,2 | 22 provinsi, termasuk Sumut, Sumsel, Lampung, Riau, Kepri, Kaltim, Jatim, Jateng, Bali | ACF rontgen + CAD di lokasi ber-*yield* tinggi |
| Penemuan memadai | TC ≥ 90% (2022) | DKI, Jabar, Banten, Gorontalo | Pertahankan; audit kualitas diagnosis (overdiagnosis klinis) |

> Catatan wajib: rasio ini **indikator**, bukan angka *under-reporting* resmi. SKI berbasis laporan diri dan bisa mencakup pasien yang masih berobat. Notifikasi provinsi 2023 adalah proksi (2022 × rasio nasional). Bandingkan dengan *Inventory Study* 2017 yang menemukan sekitar 41% kasus tidak ternotifikasi (angka nasional; verifikasi sebelum dikutip).

**16b. Bayesian hierarkis kab/kota Jateng.**
- Hiperparameter: μ = 0,90 (90% CrI 0,82–0,99), α = 9,1.
- Tujuh kabupaten tetap punya **P(TC < 70%) ≥ 0,9** setelah *shrinkage*: Klaten (30%), Kab. Semarang (56%), Wonogiri (56%), Magelang (59%), Boyolali (60%), Banjarnegara (62%), Purworejo (67%).
- Karena jumlah kasus per kabupaten besar, *shrinkage* kecil. Artinya celah kabupaten ini **bukan noise**. Catatan artefak lokasi fasilitas dari Seksi 10 tetap berlaku.

### 2.3 Atribusi faktor risiko (Seksi 17) — `tb_14_paf_faktor_risiko.png`

| Faktor (WHO 2024) | Kasus terkait | 95% UI | % insidensi |
|---|---|---|---|
| Merokok (15+) | 152.000 | 42.000–331.000 | 14,1% |
| Gizi kurang | 84.000 | 57.000–117.000 | 7,8% |
| Diabetes (18+) | 77.000 | 45.000–118.000 | 7,1% |
| HIV | 31.000 | 21.000–43.000 | 2,9% |
| Alkohol (15+) | 17.000 | 5.300–34.000 | 1,6% |

- **Kalibrasi silang.** RR implisit WHO dihitung dari PAF dan prevalensi SKI: merokok 1,75 (literatur 1,6); diabetes 1,79 (literatur WHO 1,5; Jeon & Murray 3,11). Konsisten, jadi data SKI layak dipakai untuk PAF provinsi.
- **PAF gabungan merokok + DM** per provinsi: median 17,2% (rentang 9,0–20,9%).
- **Prioritas integrasi skrining TB–DM** (PAF DM ≥ median dan TC < median): Kepulauan Riau, Kalimantan Timur, Bangka Belitung, Kalimantan Utara, Sulawesi Selatan, Sulawesi Utara, Aceh. Daftar ini hampir sama dengan kelompok "kaya tapi hilang". Masuk akal: provinsi makmur cenderung punya beban DM lebih tinggi. Ini memberi **pintu masuk operasional**: skrining TB lewat layanan DM (Prolanis/Posbindu/CKG).

### 2.4 Dampak epidemiologis (Seksi 18) — `tb_15_model_transmisi_skenario.png`

Model S–E–L–I–T–R dikalibrasi ke WHO 2024. Hasil kalibrasi: β = 13,3/th, d = 0,65/th, μ_TB = 0,079/th.

| Skenario | Insidensi 2030 | Kematian 2030 | Kasus dicegah 2025–35 | Kematian dicegah 2025–35 |
|---|---|---|---|---|
| SQ (penemuan tetap) | 382 | 44,4 | — | — |
| S1 CDR 90% pada 2030 | 244 | 22,9 | 3,8 juta | 574 ribu |
| **S2 CDR 90% pada 2027** | **195** | **16,5** | **4,6 juta** | **682 ribu** |
| S3 S2 + TSR 90% | 187 | 15,0 | 4,7 juta | 717 ribu |
| S4 S2 + TPT kontak | 148 | 12,8 | 5,7 juta | 761 ribu |

- **PSA** (150 tarikan, semua berhasil dikalibrasi ulang), skenario S2: kematian dicegah median **669 ribu (584–723 ribu)**; insidensi 2030 **198 (164–229)**.
- **Bahkan CDR 99% tidak cukup:** insidensi 2030 terendah 96/100.000, masih di atas target 65. Penemuan adalah **syarat perlu, bukan syarat cukup**. Platform harus menempatkan diri sebagai satu pilar dari paket penemuan + TPT + gizi + DM/rokok.
- **Keterbatasan:** model homogen tanpa struktur umur/HIV/MDR dan diasumsikan setimbang pada 2024. Prevalensi laten implisit 80% (terlalu tinggi), sehingga respons insidensi cenderung **optimistis**. Di kanvas, pakai **arah dan urutan skenario**, bukan angka tunggal.

### 2.5 Beban ekonomi & biaya-efektivitas (Seksi 19) — `tb_16_cea_beban_ekonomi.png`

Kasus dasar per 10.000 orang berisiko disaring (prevalensi 0,86% dari Zero TB Yogyakarta). Biaya rontgen per orang Rp57 ribu. DALY dicegah per kasus ditemukan: 4,27.

| Strategi | Kasus ditemukan | Tes TCM | Biaya (Rp juta) | Biaya/kasus | ICER vs pasif (× PDB/kapita per DALY) |
|---|---|---|---|---|---|
| B. Gejala → TCM | 51,9 | 3.630 | 1.303 | Rp25,1 jt | 0,07 |
| C. Rontgen + radiolog jarak jauh → TCM | 55,9 | 3.031 | 1.844 | Rp33,0 jt | 0,10 (**didominasi** oleh D) |
| **D. Rontgen + CAD → TCM** | **63,8** | **2.939** | 1.727 | **Rp27,1 jt** | **0,08**; inkremental vs B 0,11 |

- **PSA 5.000 tarikan:** ICER D vs pasif median 0,07× PDB/kapita (P5–P95 0,04–0,13). D optimal pada **100%** simulasi untuk WTP ≥ 0,5× PDB.
- **Tornado:** parameter paling berpengaruh adalah ***yield* skrining**, lalu percepatan diagnosis dan fatalitas tanpa terapi. Jadi nilai ekonomi CAD bergantung pada **ketepatan lokasi**. Inilah alasan modul Petakan/Prioritaskan tidak bisa dipisah dari modul Baca.
- **Program Jateng** (4 unit × 220 hari, 132.000 orang disaring, ±Rp19,2 miliar): alokasi optimal **Rp16,0 juta/kasus**, alokasi proporsional **Rp38,3 juta/kasus**.
- **Beban kasus hilang 2024:** ±1,19 juta DALY (0,57–1,91), setara **±Rp93 triliun (45–150)** dengan nilai 1 DALY = 1× PDB/kapita. Pendekatan modal manusia; untuk kanvas sebut sebagai "nilai kehilangan kesehatan", bukan biaya kas negara.
- **Catatan jujur:** CEA ini tidak memasukkan biaya pasien, MDR-TB, dan biaya pengembangan platform. Ambang Indonesia berbasis *opportunity cost* (Ochalek dkk. 2018) jauh di bawah 1× PDB. ICER ±0,08× tetap di bawah ambang itu, tetapi angka ambangnya perlu diverifikasi sebelum dikutip.

### 2.6 Rangkuman statistik makro untuk kanvas (kandidat angka baru)

1. "Untuk mencapai target 2030, insidensi harus turun **25,6% per tahun**. Selama 2015–2024, insidensi justru naik 1,8% per tahun." `[HASIL HITUNG TIM]`
2. "**8 provinsi** kasusnya sudah terdiagnosis tetapi tidak tercatat; **22 provinsi** kasusnya belum terdiagnosis." `[HASIL HITUNG TIM]`
3. "Menemukan 90% kasus pada 2027 dapat mencegah **±670 ribu kematian** dalam 10 tahun, tetapi tidak cukup untuk target 2030 tanpa pencegahan." `[SIMULASI]`
4. "Rontgen + AI menemukan lebih banyak kasus dengan biaya lebih rendah daripada rontgen + radiolog jarak jauh." `[SIMULASI]`

---

## 3. Penguatan metode ilmiah

### 3.1 Kerangka kausal (Seksi 21) — `tb_18_dag_kausal.png`

- DAG memuat 13 simpul. Variabel teramati: kemiskinan, kepadatan, DM & merokok, TC. Tidak teramati: geografi/keterpencilan, akses faskes, kapasitas fiskal, PPM, deteksi aktif, insidensi sebenarnya. Simpul artefak: **model estimasi penyebut**.
- **Uji d-separation terprogram:** tidak ada himpunan penyesuaian dari variabel teramati yang menutup pintu belakang kemiskinan → TC. Himpunan {geografi, kepadatan, DM & merokok} valid **bila geografi terukur**.
- **Konsekuensi penulisan:** ganti "kemiskinan tidak memengaruhi penemuan" dengan **"tidak ada asosiasi yang terdeteksi antara kemiskinan dan penemuan di tingkat provinsi"**. Hook "bukan karena miskin, tetapi karena tidak dicari" tetap boleh sebagai **framing**, didukung bukti deskriptif (Kepri, Kaltim), bukan sebagai klaim kausal.
- **E-value:**
  - Semua CI koefisien *fractional logit* mencakup null (E-value CI = 1).
  - Kemiskinan: RR ≈ 1,01 per SD.
  - Agar efek kemiskinan sebenarnya RR 0,80 per SD tampak sebagai null, dibutuhkan pengacau dengan RR ±1,83 terhadap paparan dan hasil. Itu plausibel (misalnya keterpencilan). Jadi hasil null **rapuh** dan harus disampaikan dengan rendah hati.
- **Rekomendasi lanjutan (bila waktu cukup):** tambah proksi keterpencilan, misalnya % desa tanpa akses jalan dari PODES 2024 atau waktu tempuh ke faskes, lalu ulang uji identifikasi.

### 3.2 Register hipotesis & koreksi uji berganda (Seksi 22)

| Keluarga | Uji | Lolos |
|---|---|---|
| Pra-spesifikasi (H1–H4, ditulis di dok. 13 sebelum notebook) — koreksi Holm | H1 beda antarwilayah (Kruskal–Wallis p = 0,009; Holm 0,034); H2a/H2b kemiskinan/IPM; H3 TC–TSR; H4 stabilitas peringkat | **H1, H4** |
| Eksploratori (12 uji) — BH-FDR di seluruh 16 uji | Kepadatan, DM, rokok, prevalensi SKI, Moran's I (p = 0,044 → q = 0,23), rasio dx/notif, PAF DM, 4 koefisien GLM | **Tidak ada** |

**Konsekuensi:** Moran's I (autokorelasi spasial lemah) **tidak lolos FDR**. Di kanvas, sebut sebagai "indikasi lemah" atau tampilkan hanya klaster LISA yang lolos FDR (DIY, DKI, Jateng, Jabar), seperti yang sudah dilakukan.

### 3.3 Protokol validasi CAD (Seksi 20) — `tb_17_validasi_cad.png`

1. **Prasyarat matematis.** Pada ROC binormal sama-varians, titik TPP WHO (Se 90%, Sp 70%) baru tercapai bila **AUC ≥ 0,899**. CAD komersial dengan AUC ±0,90 (Qin dkk. 2021) berada tepat di batas. Ambang harus disetel per lokasi, dan klaim "lolos TPP" butuh data lokal.
2. **Pipa validasi sudah siap** dan teruji pada kohort sintetis. Isinya: AUC + CI DeLong; Se/Sp pada ambang Se ≥ 90% + CI Wilson; kalibrasi (Brier, *slope*, *intercept*, Platt); *decision curve*; subgrup umur > 60 (Qin 2021: kinerja turun pada lansia dan riwayat TB).
3. **Ukuran sampel studi validasi lokal** (Buderer 1996, presisi ±5%): 139 kasus TB. Pada prevalensi 1%, itu setara **13.830 orang disaring**; pada prevalensi 5% (kontak/klinik), 2.766 orang. Ini menjadi KPI fase pilot (§7).
4. **Model demo nyata pada TBX11K** (CC BY 4.0; diunduh 19 Des 2026, 3,3 GB, tidak di-commit):
   - Skrip: `analysis/gonogo/latih_cad_tbx11k.py`. ResNet-18 pralatih ImageNet, *fine-tune* penuh 4 epoch di CPU (24 menit).
   - Data: latih pada split **train** resmi (6.600 citra, 600 TB); uji pada split **val** resmi (1.800 citra, 200 TB). Label split **test** resmi tidak dipublikasikan.
   - Hasil `[PROTOTIPE]`: **AUC 0,998 (95% CI DeLong 0,996–0,999)**. Pada ambang sensitivitas ≥ 90%: Se 90,5% (CI 85,6–93,8%) dan Sp 99,7% (99,3–99,9%), sehingga **lolos TPP pada data ini**.
   - Kalibrasi: *slope* 0,98, *intercept* −3,1. Skor terlalu tinggi akibat bobot kelas, dan rekalibrasi Platt menurunkan Brier dari 0,026 ke 0,009.
   - **Mengapa tidak boleh diklaim sebagai kinerja lapangan:** (a) citra berasal dari populasi dan perangkat di luar Indonesia; (b) prevalensi uji 11%, jauh di atas skrining komunitas (±1%); (c) tanpa metadata umur, jadi subgrup lansia tidak bisa diuji; (d) satu split, tanpa validasi eksternal. AUC CAD komersial di skrining nyata ±0,90 (Qin 2021), dan angka itulah yang dipakai di CEA, bukan 0,998.
   - Metrik lengkap: `analysis/exports/CAD_METRIK_TBX11K.json`; prediksi: `analysis/data/processed/tb_cad_prediksi.csv`.

### 3.4 Ancaman validitas & mitigasinya

| Ancaman | Jenis | Mitigasi yang sudah ada | Sisa risiko |
|---|---|---|---|
| Kesalahan ekologis | Internal | DAG, framing deskriptif, E-value | Tidak bisa dihilangkan dengan data provinsi |
| Penyebut estimasi | Pengukuran | Monte Carlo (Seksi 4), SKI independen (16a), porsi bukan absolut | Estimasi 2024/2025 per provinsi belum ada |
| Lokasi fasilitas vs domisili | Pengukuran | Agregasi kawasan (Solo Raya), funnel plot | Butuh data domisili SITB |
| Parameter asumsi CEA/model | Kesimpulan | PSA, tornado, label `[ASUMSI]` | Biaya lokal perlu kalibrasi pilot |
| Generalisasi CAD | Eksternal | Larangan klaim kinerja; protokol validasi | Belum ada data rontgen Indonesia |
| Uji berganda | Kesimpulan | Register + Holm + FDR | — |
| Reproduksibilitas | Prosedural | Seed tetap, SHA-256 masukan, versi pustaka | Pustaka Python di luar kendali (dicatat) |

---

## 4. Arsitektur & model sistem prototipe TEMU-TB

### 4.1 Prinsip desain

1. **Offline-first di lapangan.** Unit rontgen keliling sering beroperasi tanpa sinyal, jadi inferensi CAD berjalan di perangkat (*edge*) dan sinkronisasi dilakukan saat ada koneksi.
2. **Manusia tetap memutuskan.** CAD hanya triase; keputusan rujuk TCM tetap oleh petugas, dengan ambang yang bisa disetel Dinkes.
3. **Interoperabilitas, bukan aplikasi baru.** Data mengalir ke SITB dan SATUSEHAT (HL7 FHIR R4), bukan membuat silo baru.
4. **Privasi sejak desain.** Data kesehatan termasuk data pribadi spesifik (UU 27/2022 tentang Pelindungan Data Pribadi). Analitik dasbor memakai data agregat; data individu hanya ada di modul Lacak dengan kontrol akses berbasis peran.
5. **Setiap angka di dasbor punya label asal**, sama seperti di register klaim.

### 4.2 Konteks sistem (C4 Level 1)

```mermaid
flowchart LR
  subgraph Pengguna
    D[Pengelola program TB<br/>Dinkes kab/kota & provinsi]
    P[Petugas puskesmas<br/>& kader]
    R[Radiografer / dokter<br/>unit keliling]
    W[Warga berisiko /<br/>terduga TB]
  end
  T((TEMU-TB))
  D -- prioritas, jadwal, KPI --> T
  P -- daftar sasaran, tindak lanjut --> T
  R -- citra rontgen, hasil triase --> T
  W -- notifikasi jadwal & hasil (SMS/WA) --> T
  T <-- FHIR R4 --> SS[SATUSEHAT]
  T <-- bridging --> SITB[SITB Kemenkes]
  T -- tarik berkala --> SRC[Data terbuka:<br/>BPS, WHO, SKI, Portal Data Daerah]
  T <-- hasil TCM --> LAB[Lab TCM / SITB]
```

### 4.3 Kontainer (C4 Level 2)

```mermaid
flowchart TB
  subgraph Cloud["Cloud pemerintah (PDN / cloud tersertifikasi Kominfo)"]
    API[API Gateway + IAM<br/>OAuth2, RBAC]
    DW[(Gudang data analitik<br/>agregat kab/kota)]
    ODS[(Basis data operasional<br/>individu, terenkripsi)]
    ETL[Pipa ETL & kualitas data<br/>BPS, WHO, SKI, SITB]
    AN[Mesin analitik<br/>Monte Carlo, SAE Bayes,<br/>funnel, PAF, optimasi]
    REG[Model registry CAD<br/>versi, ambang, metrik]
    FH[Adaptor FHIR R4<br/>SATUSEHAT]
    DASH[Dasbor web<br/>Petakan, Prioritaskan, Jadwalkan, KPI]
  end
  subgraph Edge["Unit rontgen keliling (offline-first)"]
    CXR[Rontgen digital portabel<br/>DICOM]
    EDGE[Laptop edge + CAD<br/>inferensi lokal]
    APP[Aplikasi lapangan<br/>registrasi, consent, antrian]
    Q[(Antrian sinkron<br/>terenkripsi)]
  end
  subgraph Komunitas
    KAD[Aplikasi kader / WA bot<br/>pelacakan tindak lanjut]
  end
  ETL --> DW --> AN --> DASH
  CXR --> EDGE --> APP --> Q -- sinkron --> API
  API --> ODS
  ODS --> FH --> SATUSEHAT[(SATUSEHAT)]
  REG -- unduh model + ambang --> EDGE
  EDGE -- metrik drift anonim --> REG
  KAD <--> API
  DASH <--> API
```

### 4.4 Lima modul dan model statistik penggeraknya

| Modul | Pengguna | Masukan | Model/algoritme (sudah di notebook) | Keluaran |
|---|---|---|---|---|
| **Petakan** | Dinkes provinsi | TC BPS, notifikasi, SKI, WHO | Porsi hilang, Monte Carlo penyebut (S4), EBLUP (S16a), Bayes kab/kota (S16b), LISA+FDR (S7) | Peta porsi hilang + interval, tipe celah (pelaporan vs penemuan) |
| **Prioritaskan** | Dinkes kab/kota | Keluaran Petakan + PAF + kepadatan | Funnel plot (S10), PAF (S17), skor prioritas + MC bobot | Daftar kawasan prioritas + alasan |
| **Jadwalkan** | Koordinator unit keliling | Kawasan prioritas, kapasitas unit | Alokasi *greedy* optimal untuk fungsi hasil cekung (S11); nanti ditambah rute (VRP) | Jadwal hari-unit per kawasan, perkiraan kasus |
| **Baca** | Radiografer/dokter | Citra rontgen DICOM | CAD (S12a) + ambang adaptif terhadap kapasitas TCM; validasi (S20) | Skor, rekomendasi rujuk TCM, *heatmap* |
| **Lacak** | Puskesmas, kader | Hasil CAD, hasil TCM, mulai OAT | Kaskade *time-to-event* (rontgen → TCM → OAT); peringatan bila > 7 hari | Daftar peserta hilang, KPI kaskade |

### 4.5 Model data inti

```mermaid
erDiagram
  WILAYAH ||--o{ KAWASAN_LAYANAN : berisi
  WILAYAH ||--o{ INDIKATOR_WILAYAH : punya
  KAWASAN_LAYANAN ||--o{ JADWAL_UNIT : dijadwalkan
  UNIT_RONTGEN ||--o{ JADWAL_UNIT : menjalankan
  JADWAL_UNIT ||--o{ SESI_SKRINING : menghasilkan
  PESERTA ||--o{ SESI_SKRINING : mengikuti
  SESI_SKRINING ||--|| CITRA_RONTGEN : menghasilkan
  CITRA_RONTGEN ||--|| HASIL_CAD : dinilai
  MODEL_CAD ||--o{ HASIL_CAD : versi
  HASIL_CAD ||--o| RUJUKAN_TCM : memicu
  RUJUKAN_TCM ||--o| HASIL_TCM : berujung
  HASIL_TCM ||--o| MULAI_PENGOBATAN : berujung
  PESERTA { string id_satusehat "IHS number" string nik_hash string kelompok_risiko date tgl_lahir }
  HASIL_CAD { float skor float ambang string versi_model bool rujuk }
  INDIKATOR_WILAYAH { string kode_bps int tahun string indikator float nilai float lo float hi string label_asal }
```

### 4.6 Pemetaan ke SATUSEHAT (FHIR R4)

| Peristiwa TEMU-TB | Resource FHIR | Catatan |
|---|---|---|
| Registrasi peserta | `Patient` (IHS number), `Consent` | Persetujuan eksplisit pemrosesan data pribadi spesifik |
| Sesi skrining keliling | `Encounter` (kelas: *field*), `Location` | Lokasi = kawasan layanan |
| Gejala & faktor risiko | `Observation` (LOINC/SNOMED), `Condition` (DM) | Kelompok risiko untuk NNS |
| Citra rontgen | `ImagingStudy` (DICOM UID) | Citra disimpan di PACS/penyimpanan objek, bukan di FHIR |
| Hasil CAD | `Observation` + `DiagnosticReport` (metode = AI, versi model) | Tandai sebagai *decision support*, bukan diagnosis |
| Rujukan TCM | `ServiceRequest` → `Specimen` | |
| Hasil TCM | `Observation` (MTB/RIF) | Ditarik dari SITB/lab |
| Mulai OAT | `MedicationRequest` / `EpisodeOfCare` | Episode TB tetap tercatat di SITB |

### 4.7 Keamanan, privasi, & regulasi

| Aspek | Ketentuan rujukan | Implementasi |
|---|---|---|
| Data pribadi spesifik (kesehatan) | UU 27/2022 PDP | DPIA sebelum pilot; minimisasi data; NIK disimpan sebagai *hash*; enkripsi AES-256 *at rest*, TLS 1.3 *in transit*; log akses; petugas pelindungan data |
| Rekam medis elektronik | Permenkes 24/2022 | Integrasi SATUSEHAT; TEMU-TB bukan sistem RME utama |
| Kesehatan umum | UU 17/2023 tentang Kesehatan | Sistem informasi kesehatan terintegrasi |
| Perangkat lunak medis AI (CAD) | Izin edar alat kesehatan Kemenkes (klasifikasi risiko perlu dikonfirmasi) | Pilot memakai CAD berizin edar atau berstatus riset dengan *ethical clearance*; model tim hanya untuk demo |
| Etika penelitian | Komisi etik (KEPK) | *Ethical clearance* untuk studi validasi lokal (§3.3) |
| Rekomendasi klinis | WHO 2021 Module 2: Screening | CAD dapat menggantikan pembaca manusia untuk umur ≥ 15 tahun |

### 4.8 MLOps CAD

- **Registry** menyimpan versi model, dataset latih, ambang per kab/kota, dan metrik validasi (Seksi 20).
- **Pemantauan pergeseran (*drift*):** distribusi skor dan proporsi rujukan per unit per minggu. Alarm bila proporsi rujuk keluar dari ±2 SD.
- **Umpan balik label:** hasil TCM kembali menjadi label untuk memantau Se/Sp di dunia nyata (hanya untuk peserta yang dites; perlu koreksi bias verifikasi).
- **Penyetelan ambang adaptif:** ambang dipilih agar jumlah rujukan ≈ kapasitas TCM harian, dengan batas bawah Se ≥ 90%.

### 4.9 Rencana build prototipe untuk lomba (≤ 12 hari kerja)

| Komponen | Isi demo | Hari |
|---|---|---|
| Dasbor Petakan/Prioritaskan | Peta 38 prov + tipe celah + kab/kota Jateng (posterior Bayes) dari `exports/tb_kasus_hilang.json` | 3 |
| Jadwalkan | Penggeser jumlah unit/hari → alokasi *greedy* dan biaya per kasus | 1,5 |
| Baca | Unggah citra → skor CAD dari bobot `data/raw_tb_cad/resnet18_tbx11k.pt` (sudah dilatih) + peta panas Grad-CAM, berlabel `[PROTOTIPE]` | 1–1,5 |
| Lacak | Tampilan kaskade dari data simulasi | 1 |
| Diagram arsitektur untuk kanvas | Turunan §4.2–4.3 | 0,5 |

---

## 5. Segmentasi & analisis user

### 5.1 Persona

| Persona | Peran | Tujuan | Rasa sakit (*pain*) | Yang dibutuhkan dari TEMU-TB |
|---|---|---|---|---|
| **Bu Ratna, 45** | Pengelola program TB Dinkes kab/kota | Mencapai target TC dan menjelaskan kinerja ke kepala dinas | Target dari pusat tanpa tahu kecamatan mana yang tertinggal; anggaran ACF terbatas | Peta kawasan prioritas, perkiraan kasus per hari-unit, laporan KPI otomatis |
| **Pak Dodi, 38** | Petugas TB puskesmas | Menemukan dan mengobati kasus di wilayahnya | Daftar sasaran manual, hasil rontgen lambat, pasien hilang sebelum TCM | Daftar sasaran berisiko, hasil triase instan, pengingat tindak lanjut |
| **Mbak Sari, 30** | Radiografer unit keliling | Menyelesaikan 150 rontgen/hari dengan aman | Tidak ada radiolog di lapangan; antrean panjang | Skor CAD dalam detik, alur kerja offline |
| **dr. Fajar, 33** | Dokter puskesmas | Memutuskan rujukan TCM | Ragu membaca rontgen tanpa pelatihan radiologi | *Heatmap* CAD + rekomendasi + kalibrasi ambang |
| **Pak Slamet, 58** | Warga berisiko (perokok, DM) | Tetap bekerja; takut stigma | Tidak sadar batuknya TB; tidak punya waktu ke puskesmas | Skrining dekat rumah, cepat, gratis, hasil lewat SMS/WA |
| **Bu Yuli, 41** | Kader TB komunitas | Mendampingi pasien sampai sembuh | Tidak tahu siapa yang harus didatangi | Daftar peserta yang belum TCM/OAT di wilayahnya |

### 5.2 Peta perjalanan & titik bocor

```mermaid
journey
  title Perjalanan terduga TB dalam skrining keliling
  section Sebelum
    Diundang kader (daftar risiko): 3: Kader, Warga
    Datang ke lokasi skrining: 2: Warga
  section Skrining
    Registrasi & consent: 4: Radiografer
    Rontgen dada: 5: Radiografer
    Triase CAD instan: 5: Radiografer, Dokter
  section Konfirmasi
    Dahak untuk TCM: 3: Warga, Petugas
    Hasil TCM keluar: 2: Petugas
  section Pengobatan
    Mulai OAT: 3: Dokter, Warga
    Tuntas 6 bulan: 2: Warga, Kader
```

| Titik bocor | Ukuran saat ini | Fitur penutup | KPI |
|---|---|---|---|
| Diundang → datang | Tidak terukur | Undangan tertarget (kelompok risiko), jadwal dekat rumah | % hadir dari daftar undangan |
| Rontgen → hasil | Hari–minggu bila menunggu radiolog `[ASUMSI ltfu_tunda 15%]` | CAD instan | Median waktu rontgen→keputusan < 10 menit |
| Abnormal → TCM | Kehilangan pra-tes (literatur ACF: substansial; verifikasi) | Pengambilan dahak di tempat + pengingat | % abnormal yang dites TCM ≥ 90% |
| TCM+ → OAT | Kehilangan pra-pengobatan | Notifikasi otomatis ke puskesmas domisili | % mulai OAT ≤ 7 hari |
| OAT → sembuh | TSR nasional 85% (BPS 2025) | Kader + pengingat | TSR ≥ 90% |

### 5.3 Jobs-to-be-done & proposisi nilai

| Segmen | *Job* utama | *Gain* yang dicari | Proposisi nilai TEMU-TB |
|---|---|---|---|
| Dinkes | "Saat anggaran ACF terbatas, saya ingin tahu ke mana unit dikirim agar kasus per rupiah maksimal" | Bukti untuk advokasi anggaran | Biaya per kasus turun dari Rp38 jt menjadi Rp16 jt (simulasi Jateng) |
| Puskesmas | "Saat skrining, saya ingin tahu siapa yang harus dites TCM hari ini" | Kartrid TCM tidak terbuang | Tes TCM per kasus turun ±3–4× dibanding tes semua |
| Radiografer/dokter | "Saat tidak ada radiolog, saya ingin keputusan triase yang bisa dipertanggungjawabkan" | Rasa aman klinis | CAD rekomendasi WHO + ambang tervalidasi |
| Warga | "Saat batuk lama, saya ingin tahu sakit apa tanpa kehilangan upah harian" | Cepat, dekat, gratis | Hasil di tempat dan langsung dirujuk |
| Kader | "Saya ingin tahu siapa yang perlu didampingi minggu ini" | Kerja tidak sia-sia | Daftar tindak lanjut otomatis |

### 5.4 Segmentasi wilayah → paket intervensi

Dua sumbu: **tipologi K-Means** (Seksi 8) × **tipe celah** (Seksi 16a).

| Segmen wilayah | Contoh provinsi | Diagnosis | Paket TEMU-TB |
|---|---|---|---|
| **A. Celah penemuan, kapasitas cukup** ("kaya tapi hilang") | Kepri, Kaltim, Babel, Sumbar, Sulut, Sulsel, Jambi | Tidak dicari; beban DM/rokok tinggi | ACF rontgen + CAD di kantong urban/industri; integrasi skrining lewat layanan DM |
| **B. Celah pelaporan** | Aceh, Bengkulu, DIY, NTB, NTT, Kalsel, Sulbar, Papua | Sudah didiagnosis, tidak masuk SITB | Modul pelaporan PPM: *bridging* SIMRS/klinik → SITB; audit data, bukan unit rontgen tambahan |
| **C. Volume absolut besar, penemuan sedang** | Jatim, Jateng, Sumut, Lampung | Kantong kab/kota (Klaten, Wonogiri, Boyolali, ...) | Optimasi alokasi per kawasan layanan (bukan per kabupaten tunggal) |
| **D. Terpencil-miskin** | Papua, Papua Barat, Papua Tengah, Papua Selatan, Papua Barat Daya | Akses fisik & logistik | Rontgen ultra-portabel + CAD offline; logistik TCM; retensi OAT |
| **E. Dua celah ekstrem** | Papua Pegunungan | TC 41%, TSR 56% | Paket ganda: penemuan + pendampingan obat (PMO); jangan hanya CAD |
| **F. Penemuan memadai** | DKI, Jabar, Banten | Risiko overdiagnosis klinis | Audit konfirmasi bakteriologis; CAD untuk efisiensi TCM |

### 5.5 Segmentasi populasi risiko: berapa yang perlu disaring per satu kasus (NNS)

NNS = 1 ÷ (prevalensi × Se rontgen 0,90 × retensi 0,97 × Se TCM 0,85) `[HASIL HITUNG TIM]` dari tabel parameter.

| Kelompok | Prevalensi TB aktif | Sumber | NNS (rontgen + CAD → TCM) |
|---|---|---|---|
| Kontak serumah | 3,1% (2,1–4,5%) | Fox dkk. 2013 `[LITERATUR]` | **±43** |
| Penyandang DM (RR 3,11) | ±2,4% | Survei prevalensi 2013–14 × Jeon & Murray 2008 | ±57 |
| Penyandang DM (RR 1,5) | ±1,1% | Survei prevalensi × WHO RR | ±118 |
| Komunitas umum, ACF rontgen | 0,86% | Zero TB Yogyakarta `[LITERATUR]` | ±157 |
| ODHIV, warga binaan lapas, lansia ≥ 60, perokok berat | Lebih tinggi (literatur) | Belum diekstrak ke tabel parameter | Perlu ditambahkan |

**Implikasi:** memprioritaskan kontak serumah dan penyandang DM menurunkan NNS 2,7–3,6× dibanding skrining komunitas umum. Karena *yield* adalah parameter paling berpengaruh di tornado CEA, prioritas ini juga yang paling menurunkan biaya per kasus.

---

## 6. Sinkronisasi stakeholder

### 6.1 Peta kuasa–kepentingan

| Kuadran | Stakeholder | Strategi |
|---|---|---|
| **Kuasa tinggi, kepentingan tinggi** (kelola erat) | Kemenkes Ditjen P2P (Tim Kerja TBC); Dinkes provinsi/kab/kota; DTO Kemenkes (SATUSEHAT) | Ko-desain; TEMU-TB sebagai alat program, bukan proyek paralel |
| **Kuasa tinggi, kepentingan sedang** (jaga kepuasan) | Bappenas/Bappeda; Kemendagri (SPM kesehatan); BPJS Kesehatan; Kemenkeu (DAK/BOK) | Bukti biaya per kasus & CEA; kaitkan ke SPM & indikator RPJMN |
| **Kuasa sedang, kepentingan tinggi** (libatkan) | Puskesmas; RS & klinik swasta (DPPM); organisasi profesi (PDPI, PAPDI, IDAI, PDSRI); KOPI TB | Pelatihan, alur rujukan, pelaporan swasta |
| **Kuasa rendah, kepentingan tinggi** (informasikan & berdayakan) | Pasien & penyintas (POP TB); kader komunitas; Stop TB Partnership Indonesia; LSM penerima hibah komunitas Global Fund (verifikasi PR terkini) | Desain anti-stigma, kanal umpan balik |
| **Pendukung teknis/pendanaan** | Global Fund, USAID (status pendanaan 2025+ perlu dicek), WHO Indonesia; kampus (UGM: TBScreen.AI, Zero TB Yogyakarta); vendor CAD & rontgen portabel; CSR | Validasi, pendanaan pilot, transfer teknologi |

### 6.2 RACI per modul

R = Pelaksana · A = Penanggung jawab akhir · C = Dikonsultasi · I = Diinformasikan

| Aktivitas | Kemenkes P2P | Dinkes prov | Dinkes kab/kota | Puskesmas | Kader/komunitas | RS/klinik swasta | Kampus/tim | Vendor CAD |
|---|---|---|---|---|---|---|---|---|
| Standar data & integrasi SITB/SATUSEHAT | A | C | C | I | I | C | R | C |
| Peta & prioritas (Petakan/Prioritaskan) | C | A | R | I | I | I | R | — |
| Jadwal unit keliling (Jadwalkan) | I | C | A/R | C | C | — | C | — |
| Skrining & triase CAD (Baca) | C | I | A | R | C | — | C | R |
| Validasi lokal CAD | C | C | C | R | I | — | A/R | C |
| Pelacakan tindak lanjut (Lacak) | I | I | A | R | R | C | C | — |
| Pelaporan swasta (segmen B) | C | A | R | I | — | R | C | — |
| Evaluasi & KPI | A | R | R | C | C | C | R | I |

### 6.3 Keselarasan kebijakan

| Rujukan | Isi yang relevan | Kontribusi TEMU-TB |
|---|---|---|
| **Perpres 67/2021** Pasal 4 | Target 2030: insidensi 65 dan kematian 6 per 100.000 | Seksi 15 & 18 menunjukkan jarak ke target dan porsi yang bisa ditutup penemuan |
| Perpres 67/2021, strategi nasional | Komitmen pemda; akses layanan bermutu; intensifikasi upaya kesehatan; riset & inovasi; peran komunitas & multisektor; manajemen program | Modul Petakan/Jadwalkan (intensifikasi + manajemen); validasi CAD (riset & inovasi); Lacak (komunitas) |
| Target TC 90% & TSR 90% | Indikator program | KPI utama dasbor |
| **Transformasi Kesehatan** (pilar layanan primer & teknologi kesehatan) | Penguatan skrining primer; SATUSEHAT | Integrasi FHIR; skrining di layanan primer |
| **Cek Kesehatan Gratis (CKG)** | Skrining massal termasuk TBC (verifikasi cakupan item) | Kanal sasaran: peserta CKG berisiko masuk antrean rontgen |
| **WHO 2021 Module 2** | Rontgen untuk skrining; CAD menggantikan pembaca manusia untuk umur ≥ 15 | Dasar klinis modul Baca |
| **UU 27/2022 PDP**, Permenkes 24/2022 | Data pribadi spesifik; RME | §4.7 |
| **SDG 3.3, 3.8, 10.2** | Akhiri epidemi TB; UHC; inklusi | Bingkai kanvas |

### 6.4 Pembiayaan & keberlanjutan

| Komponen biaya | Sumber potensial | Logika |
|---|---|---|
| Unit rontgen keliling (capex Rp3–4 miliar/unit) | APBN/DAK fisik, hibah Global Fund, CSR (pertambangan/industri di Kepri dan Kaltim) | Segmen A di wilayah industri: CSR relevan |
| Operasional harian, SDM, BBM | APBD, DAK nonfisik (BOK) | Masuk RKA Dinkes setelah pilot terbukti |
| Kartrid TCM | Program nasional (logistik Kemenkes; harga kartrid US$7,97 sejak 2023) | Triase CAD menghemat kartrid, jadi argumen efisiensi |
| Lisensi CAD per bacaan | APBN (pengadaan terpusat lebih murah), hibah | Negosiasi harga per bacaan nasional |
| Pengobatan | Program nasional (OAT), JKN untuk layanan | Sudah berjalan |
| Dana Desa / kader | Dana Desa (kesehatan), insentif kader | Modul Lacak |
| Platform (cloud, pemeliharaan) | DTO Kemenkes / Dinkes provinsi | Bagian ekosistem SATUSEHAT |

---

## 7. Rencana implementasi

### 7.1 Theory of Change

```mermaid
flowchart LR
  I[Input<br/>data terbuka + SITB,<br/>unit rontgen, CAD,<br/>kader, anggaran] --> A[Aktivitas<br/>peta & prioritas,<br/>jadwal optimal,<br/>triase CAD, pelacakan,<br/>pelaporan PPM]
  A --> O[Output<br/>orang berisiko disaring,<br/>abnormal dites TCM,<br/>kasus ditemukan,<br/>laporan swasta masuk SITB]
  O --> OC[Outcome<br/>TC naik ke 90%,<br/>biaya/kasus turun,<br/>waktu diagnosis lebih pendek,<br/>kesenjangan antarwilayah menyempit]
  OC --> IM[Dampak<br/>insidensi & kematian TB turun,<br/>beban ekonomi berkurang<br/>SDG 3.3]
  AS1{{Asumsi: pemda mau<br/>mengikuti prioritas data}} -.-> A
  AS2{{Asumsi: kapasitas TCM<br/>& OAT cukup}} -.-> O
  AS3{{Asumsi: penemuan dipadukan<br/>TPT & gizi}} -.-> IM
```

### 7.2 Roadmap bertahap dengan gerbang keputusan

| Fase | Waktu | Cakupan | Kegiatan utama | Gerbang keluar (harus terpenuhi untuk lanjut) |
|---|---|---|---|---|
| **0. Lomba & bukti konsep** | Des 2026–Jan 2027 | Data sekunder | Notebook, kanvas, demo dasbor | Kanvas terkirim; semua angka ada di register klaim |
| **1. Persiapan** | Feb–Apr 2027 | 1 provinsi mitra | MoU Dinkes; DPIA; *ethical clearance*; akses SITB agregat; wawancara G5 (≥ 5 narasumber) | Dinkes setuju; data kab/kota tersedia; ≥ 2 narasumber mengonfirmasi bahwa bacaan rontgen atau prioritas lokasi adalah hambatan |
| **2. Pilot** | Mei 2027–Apr 2028 | 2 kawasan: 1 celah penemuan (misalnya Solo Raya/Klaten) + 1 celah pelaporan (misalnya NTB atau DIY) | 1–2 unit keliling + CAD; modul pelaporan PPM; studi validasi CAD lokal | Validasi CAD: ≥ 139 kasus TB terkonfirmasi, Se ≥ 90% dengan Sp ≥ 70%; biaya/kasus ≤ Rp30 juta; ≥ 90% abnormal dites TCM |
| **3. Perluasan provinsi** | 2028–2029 | 1–2 provinsi penuh (segmen A, misalnya Kepri/Kaltim) | Integrasi ke RKA Dinkes; pengadaan CAD terpusat | TC provinsi naik ≥ 10 poin; dasbor dipakai rapat bulanan Dinkes |
| **4. Nasional** | 2029–2030 | Provinsi prioritas (TC < 70%) | Bagian sistem SATUSEHAT/SITB; standar nasional | Diadopsi sebagai alat program Kemenkes |

### 7.3 KPI & logframe

| Tingkat | Indikator | Baseline | Target pilot (12 bulan, per kawasan) | Sumber verifikasi |
|---|---|---|---|---|
| Output | Orang berisiko disaring | 0 | 33.000 per unit-tahun | Aplikasi lapangan |
| Output | % abnormal CAD yang dites TCM | — | ≥ 90% | Lacak + SITB |
| Output | Median waktu rontgen → keputusan rujuk | Hari (radiolog) | < 10 menit | Log aplikasi |
| Output | Laporan swasta masuk SITB (segmen B) | Baseline audit | +50% | SITB |
| Outcome | Kasus TB terkonfirmasi dari ACF | 0 | ±210 per unit-tahun `[SIMULASI]` | SITB |
| Outcome | % TCM+ yang mulai OAT ≤ 7 hari | — | ≥ 95% | SITB |
| Outcome | TC kawasan | Klaten 30%, Solo Raya 70% | +10 poin | Dinkes |
| Efisiensi | Biaya per kasus ditemukan | Simulasi proporsional Rp38 jt | ≤ Rp27 jt | Akuntansi program |
| Efisiensi | Tes TCM per kasus ditemukan | ±137 bila semua dites TCM (prev 0,86%); ±46 pada simulasi D | ≤ 50 | SITB |
| Kualitas AI | Se/Sp CAD lokal (CI 95%) | Belum ada | Se ≥ 90%, batas bawah Sp ≥ 70% | Studi validasi |
| Keadilan | Rasio TC kawasan terburuk/terbaik | Baseline | Menyempit | Dasbor |

### 7.4 Risk register

| # | Risiko | Kemungkinan | Dampak | Mitigasi | Pemilik |
|---|---|---|---|---|---|
| R1 | CAD tidak mencapai TPP pada populasi lokal (lansia, riwayat TB) | Sedang | Tinggi | Validasi lokal sebelum adopsi; ambang per subgrup; tetap ada pembaca manusia untuk kasus meragukan | Kampus + vendor |
| R2 | Kapasitas TCM/kartrid tidak cukup untuk lonjakan rujukan | Sedang | Tinggi | Ambang adaptif sesuai kapasitas; koordinasi logistik pusat | Dinkes |
| R3 | Data SITB tidak bisa diakses atau tertunda | Tinggi | Sedang | Mulai dengan agregat publik; MoU data; fitur bekerja tanpa SITB | Tim + Kemenkes |
| R4 | Penyebut estimasi berubah (revisi WHO/Kemenkes) | Tinggi | Sedang | Peta berbasis porsi + interval; pipa ETL versi | Tim analitik |
| R5 | Kebocoran data pribadi | Rendah | Sangat tinggi | DPIA, enkripsi, RBAC, minimisasi, audit log, uji penetrasi | Petugas PDP |
| R6 | Stigma menurunkan partisipasi | Sedang | Sedang | Skrining terintegrasi (CKG/DM), komunikasi oleh kader/penyintas | Komunitas |
| R7 | Kehilangan peserta setelah abnormal | Sedang | Tinggi | Dahak di tempat; pengingat WA; kader | Puskesmas |
| R8 | Ketergantungan vendor CAD dan biaya lisensi naik | Sedang | Sedang | Standar antarmuka terbuka; pengadaan terpusat; opsi model lokal (TBScreen.AI) | Kemenkes |
| R9 | Overdiagnosis klinis tanpa konfirmasi bakteriologis | Sedang | Sedang | KPI % konfirmasi bakteriologis; audit | Dinkes |
| R10 | Izin edar CAD belum terbit | Sedang | Tinggi | Pilot berstatus riset dengan *ethical clearance*; pilih produk berizin | Tim + vendor |
| R11 | Pemda tidak mengikuti rekomendasi alokasi (politik lokal) | Sedang | Sedang | Tampilkan biaya per kasus tiap opsi; libatkan Bappeda | Dinkes prov |
| R12 | Pendanaan donor berkurang | Sedang | Tinggi | Bukti CEA untuk APBD/DAK; CSR | Dinkes + Bappeda |
| R13 | Dampak dilebih-lebihkan (model optimistis) | Sedang | Sedang | Komunikasi rentang & label `[SIMULASI]`; evaluasi independen | Tim |

### 7.5 Anggaran & unit economics

**Satu unit keliling per tahun** (parameter dasar, `[SIMULASI]`; 150 orang/hari × 220 hari = 33.000 disaring):

| Pos | Rp juta/tahun | Catatan |
|---|---|---|
| Anuitas unit rontgen (Rp3,5 miliar, 7 th, 3%) | 562 | GovInsider 2025 (Semarang) |
| Operasional (Rp6 juta/hari × 220) | 1.320 | `[ASUMSI]` |
| Lisensi CAD (Rp15 ribu × 33.000) | 495 | `[ASUMSI]` |
| Tes TCM (±9.700 tes × Rp250 ribu) | 2.424 | Tes per disaring dari CEA strategi D |
| Pengobatan (±211 kasus × Rp3 juta) | 632 | `[ASUMSI]` |
| **Total** | **±5.433** | **±Rp25,8 juta per kasus ditemukan**, ±Rp165 ribu per orang disaring |

**Pilot 2 kawasan × 12 bulan (indikatif):** 2 unit (±Rp10,9 miliar termasuk TCM dan OAT) + modul pelaporan PPM dan integrasi (±Rp1,5 miliar `[ASUMSI]`) + studi validasi CAD (±Rp0,5 miliar `[ASUMSI]`) + manajemen dan evaluasi 10% → **±Rp14 miliar**. Bila memakai unit dan TCM yang sudah ada di program, biaya tambahan riil jauh lebih kecil (CAD + platform + operasional ±Rp4–5 miliar).

**Sensitivitas utama:** *yield* skrining. Memprioritaskan kontak serumah dan penyandang DM (NNS 43–57 vs 157) dapat menurunkan biaya per kasus kira-kira ke sepertiganya.

---

## 8. Instrumen data primer (siap bila tim berubah keputusan)

Keputusan tim tetap: wawancara dikesampingkan. Panduan G5 di dokumen 13 §5 tetap berlaku. Tambahan pertanyaan dari kurasi ini:
1. (Dinkes) "Apakah kasus yang didiagnosis RS/klinik swasta di wilayah Anda masuk SITB? Berapa perkiraan yang tidak masuk?" — menguji tipe celah pelaporan (§2.2).
2. (Puskesmas) "Berapa persen peserta dengan rontgen abnormal yang akhirnya dites TCM?" — kalibrasi `ltfu_tunda`.
3. (Radiografer) "Berapa lama rata-rata dari rontgen sampai hasil bacaan diterima peserta?" — kalibrasi `dt_early`.
4. (Dinkes) "Berapa biaya operasional harian unit rontgen keliling?" — kalibrasi `op_hari_rp`.

---

## 9. Keterbatasan & pekerjaan lanjutan

| Item | Prioritas | Catatan |
|---|---|---|
| ~~Unduh TBX11K dan jalankan Seksi 12a + 20~~ | Selesai 19 Des | AUC demo 0,998 pada split val; berikutnya validasi eksternal (Shenzhen/Montgomery setelah lisensi dicek) dan integrasi ke demo modul Baca |
| Estimasi insidensi provinsi 2024/2025 (Profil Kesehatan lengkap) | Tinggi | URL pola lama 404 |
| Proksi keterpencilan (PODES) untuk DAG | Sedang | Memungkinkan identifikasi efek kemiskinan |
| Data kab/kota provinsi pilot lain (Kepri, Sumut) | Sedang | Untuk segmen A dan C |
| Prevalensi provinsi HIV dan gizi kurang untuk PAF | Rendah | Tabel BPS memuat HIV kasus baru |
| Model transmisi berstruktur umur, HIV, dan MDR | Rendah | Untuk mengurangi optimisme dampak |
| Verifikasi kutipan WHO Module 2 (akurasi gejala), Inventory Study 2017, ambang Ochalek | Tinggi sebelum kanvas | Ditandai "verifikasi" di teks |

---

## 10. Daftar pustaka (dipakai di Bagian II)

- Andrews JR, dkk. Risk of progression to active tuberculosis following reinfection with *Mycobacterium tuberculosis*. *Clin Infect Dis* 2012;54:784–91.
- Buderer NM. Statistical methodology: incorporating the prevalence of disease into the sample size calculation for sensitivity and specificity. *Acad Emerg Med* 1996;3:895–900.
- DeLong ER, DeLong DM, Clarke-Pearson DL. Comparing the areas under two or more correlated ROC curves. *Biometrics* 1988;44:837–45.
- Fay RE, Herriot RA. Estimates of income for small places: an application of James–Stein procedures to census data. *JASA* 1979;74:269–77.
- Fox GJ, dkk. Contact investigation for tuberculosis: a systematic review and meta-analysis. *Eur Respir J* 2013;41:140–56.
- Horne DJ, dkk. Xpert MTB/RIF and Xpert MTB/RIF Ultra for pulmonary tuberculosis and rifampicin resistance in adults. *Cochrane Database Syst Rev* 2019;6:CD009593.
- Jeon CY, Murray MB. Diabetes mellitus increases the risk of active tuberculosis: a systematic review of 13 observational studies. *PLoS Med* 2008;5:e152.
- Prasad NGN, Rao JNK. The estimation of the mean squared error of small-area estimators. *JASA* 1990;85:163–71.
- Qin ZZ, dkk. Tuberculosis detection from chest x-rays for triaging in a high tuberculosis-burden setting: an evaluation of five artificial intelligence algorithms. *Lancet Digit Health* 2021;3:e543–54.
- Ragonnet R, dkk. Optimally capturing latency dynamics in models of tuberculosis transmission. *Epidemics* 2017;21:39–47.
- Spiegelhalter DJ. Funnel plots for comparing institutional performance. *Stat Med* 2005;24:1185–202.
- Tiemersma EW, dkk. Natural history of tuberculosis: duration and fatality of untreated pulmonary tuberculosis in HIV negative patients. *PLoS One* 2011;6:e17601.
- VanderWeele TJ, Ding P. Sensitivity analysis in observational research: introducing the E-value. *Ann Intern Med* 2017;167:268–74.
- Vynnycky E, Fine PEM. The natural history of tuberculosis: the implications of age-dependent risks of disease and the role of reinfection. *Epidemiol Infect* 1997;119:183–201.
- WHO. *High-priority target product profiles for new tuberculosis diagnostics*. Geneva: WHO; 2014.
- WHO. *Consolidated guidelines on tuberculosis. Module 2: Screening – systematic screening for tuberculosis disease*. Geneva: WHO; 2021.
- WHO. *Global Tuberculosis Report 2021* (bagian 6.3, faktor risiko) dan data WHO GTB (unduhan Des 2026).
- Peraturan Presiden RI No. 67 Tahun 2021 tentang Penanggulangan Tuberkulosis; UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi; UU No. 17 Tahun 2023 tentang Kesehatan; Permenkes No. 24 Tahun 2022 tentang Rekam Medis.
- BPS. Berita Resmi Statistik 5 Februari 2025 (PDB per kapita 2024); Kemenkes. SKI 2023 (fact sheet PTM).
- Zero TB Yogyakarta / Kulon Progo ACF (Trop Med Infect Dis 2023–2024); GovInsider (2025) tentang rontgen keliling AI Kota Semarang; Global Fund/Stop TB (Sep 2023) tentang harga kartrid Xpert.
