# Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada
`[Nama Perguruan Tinggi]`  
`“[Nama Tim]”`

**Tema** : *Indonesia in Data: Towards Inclusive and Sustainable National Development* (*ATLAS — Art That Lets Analysis Speak*)  
**Subtema** : Transformasi Digital (*Digital Transformation*)  
**Target SDGs** : **SDG 8** (Target 8.10: Akses & Stabilitas Keuangan) · **SDG 9** (Infrastruktur Digital Tangguh) · **SDG 10** (Mengurangi Kesenjangan)  
**Judul** : **INKLUSI MELAJU, IMUNITAS TERTINGGAL: Memetakan Kerentanan Kredit Digital, Menentukan Prioritas Peringatan Dini**

---

## Research Questions
1. Kapan lonjakan gagal bayar pinjaman daring (LPBBTI) meledak, dan kelompok usia serta tekanan upah mana yang paling terhimpit?
2. Benarkah provinsi paling maju dan melek finansial otomatis kebal, di mana risikonya menumpuk, dan apakah mengelompok secara spasial?
3. Lantas, bagaimana sinyal bulanan diubah menjadi peta prioritas, alarm dini, dan perlindungan peminjam sebelum batas kritis 5% jebol?

---

## Bagian Infografis
- **Header**: 15%
- **Latar Belakang**: 20%
- **Pembahasan**: 25% *(8% + 11% + 6%)*
- **Solusi dan Kesimpulan**: 40%

**Alur Data Storytelling**: *Kabar Baik* (inklusi 93,61% & QRIS 71,9 jt melesat) → *Plot Twist* (provinsi paling melek finansial justru jebol 11,58%!) → *Bukti Waktu & Ruang* (alarm menyala 19 bulan lebih awal; 6 prov Jawa = 86,5% macet) → *Aksi Preventif* (IMUN-FIN ATLAS bergerak dengan protokol P.A.N.T.A.U.).

---

## Isi Infografis

### Bagian I: Header (15%)

#### Header
**Prelude**: Pernahkah kamu melihat pinjaman daring cair dalam tiga menit, tetapi cicilannya menjerat berbulan-bulan? Di balik pesatnya keuangan digital Indonesia, bahkan provinsi paling melek finansial pun bisa jebol. Melindungi peminjam dimulai dari alarm sebelum krisis meledak.

**Data**: OJK Statistik LPBBTI (36 laporan bulanan, Jan 2022–Des 2025), BPS 38 Provinsi (2024–2026), SNLIK 2026, BI QRIS, IASC OJK, & PPATK.  
**Link**: Pembahasan (`analysis/01_DT2_IMUN_FIN_ATLAS_EndToEnd.ipynb`).  
**Visualisasi**: Ilustrasi editorial ponsel pintar dan peta Indonesia: kurva inklusi yang melesat naik berhadapan dengan retakan sinyal peringatan dini di pusat urban padat, disertai 3 badge kecil **SDG 8, 9, & 10**.

---

### Bagian II: Latar Belakang (20%)
> **PITA CERITA 1 — MARI KITA LIHAT SEBERAPA CEPAT KEUANGAN DIGITAL INDONESIA MELAJU — NAMUN APAKAH KITA SUDAH KEBAL?**

#### Tahukah Kamu? Akses Melesat, Sabuk Pengaman Tertinggal
**Tahukah Kamu?**: Keuangan digital Indonesia berkembang sangat cepat—inklusi tembus **93,61%** (SNLIK 2026) dan QRIS sudah menjangkau **71,91 juta pengguna** serta **51,31 juta merchant** (96,5% UMKM, BI 2026). Namun baru **69,57%** penduduk yang memahami risikonya!

**Prelude**: Celah **24,04 poin persentase** itu berarti **hampir 1 dari 4 pengguna** masuk ke ekosistem keuangan digital tanpa sabuk pengaman (perdesaan lebih lebar: 90,39% inklusi vs 64,42% literasi).

Akses cepat tanpa imunitas hanya mempercepat jerat utang.

**Data**: OJK, BPS, & LPS — SNLIK 2026 (basis keberlanjutan SNLIK 2025: 80,51% vs 66,46%); Bank Indonesia 2026.  
**Link**: `analysis/data/raw_dt2/macro_context_dt2.json`; rilis resmi OJK/BPS/LPS & BI 2026.  
**Visualisasi**: Kotak *hook* *"Tahukah Kamu?"* berikon ponsel-QRIS + batang horizontal dua komponen inklusi (93,61%) vs literasi (69,57%) dengan penanda celah 24,04 pp.

![Kesenjangan Inklusi vs Literasi Keuangan Indonesia 2026](svg_dt2/LB_A_inklusi_vs_literasi.png)

#### Utang Tumbuh 3× Lipat — Lalu Siapa yang Paling Tertekan?
**Prelude**: Pinjaman beredar (*outstanding*) LPBBTI melonjak **3,10×** dalam empat tahun dari Rp 31,21 T (Jan 2022) menjadi **Rp 96,62 triliun** (Des 2025). Tiga provinsi menampung separuh pasar, tetapi beban gagal bayarnya jomplang.

- **Jawa Barat**: Rp 23,94 triliun (24,8% pasar · 7,15 juta rekening aktif · TWP90 3,29%).
- **DKI Jakarta**: Rp 15,62 triliun (16,2% pasar · **TWP90 11,58%** — lebih dari 2,3× ambang aman OJK!).
- **Jawa Timur**: Rp 11,42 triliun (11,8% pasar · **TWP90 5,02%** — ikut menembus batas merah 5%!).

**Data**: OJK Statistik LPBBTI Des 2025, Tabel 9 (38 provinsi). Hanya 3 provinsi ini sudah memuat **52,8%** *outstanding* dan **76,0%** total nilai kredit macet nasional.  
**Link**: `analysis/data/processed/dt2_provinsi_38_des2025_master.csv`; notebook `01_DT2`, Seksi 2.  
**Visualisasi**: Tiga batang perbandingan *outstanding* disertai kartu angka TWP90 beraksen merah untuk DKI & Jatim.

#### Sempat Terlihat Tenang, Lantas Kenapa Tiba-Tiba Meledak?
**Prelude**: Selama tiga tahun penuh, TWP90 nasional tampak anteng di bawah 3% (**2,78%** Des 2022 → **2,93%** Des 2023 → **2,60%** Des 2024), lalu tiba-tiba melompat ke **4,32%** (Des 2025) dan menembus ambang merah **5,36%** pada September 2026 (*outstanding* Rp 106,48 T).

Angka rata-rata nasional membius pengawasan; retakannya ternyata sudah lama menjalar di daerah.

**Data**: Panel 48 bulan resmi OJK LPBBTI (Jan 2022–Des 2025, 34 prov terharmonisasi) + konteks makro RDKB OJK Sep 2026.  
**Link**: `analysis/data/processed/dt2_ojk_panel_34_harmonized_2022_2025.parquet`; notebook `01_DT2`, Seksi 1–2.  
**Visualisasi**: Grafik empat posisi akhir tahun (2022–2025) ditambah titik berlian Sep 2026 (5,36%) dan garis batas merah OJK 5,0%.

---

### Bagian III: Pembahasan (25%)
> **PITA CERITA 2 — DI BALIK LAJU INKLUSI ITU, TERNYATA ADA TIGA FAKTA MENGEJUTKAN**

#### Kapan Macet Meledak — dan Siapa yang Paling Terjepit?
**Prelude**: Hanya dalam dua bulan di penghujung 2025, nilai kredit macet nasional melompat lebih dari dua kali lipat—paling berat menekan anak muda dan provinsi berupah rendah.

![Lonjakan Kredit Macet Tahunan LPBBTI](svg_dt2/P1_A_lonjakan_macet_tahunan.png)

**Meledak mendadak di akhir 2025**: Kredit macet >90 hari nasional melonjak **2,1×** dari Rp 2,01 T (Des 2024) menjadi **Rp 4,17 triliun** (Des 2025), dipicu lompatan DKI Jakarta dari **3,61%** (Okt) ke **11,58%** (Des 2025).

![Strip 12 Bulan TWP90 DKI Jakarta 2025](svg_dt2/P1_B_strip_12bln_dki.png)

**Alarm sudah berbunyi 19 bulan lebih awal**: Model *Early-Warning* XGBoost (*Expanding-Window Temporal CV*, *out-of-time* **ROC-AUC = 0,866** vs Logistic L2 0,823) telah menyalakan alarm di DKI sejak **April 2024**—jauh sebelum TWP90 riil tembus 5% pada November 2025.

![Tekanan Rata-Rata Pinjaman vs UMP 2026](svg_dt2/P1_C_tekanan_ump.png)

**Hampir 1,5 bulan gaji habis untuk satu pinjaman**: Di **21 dari 38 provinsi (55,3%)**, rata-rata pinjaman aktif sudah melampaui 100% UMP 2026 (Jatim **147%**, Jabar **144%**, NTB **142%**, DIY **140%**); pendorong SHAP terbesar di luar TWP90 adalah laju pertumbuhan kredit bulanan (`outst_mom_pct`) dan rasio utang terhadap UMP (`ticket_vs_ump_pct`).

**Data**: OJK Statistik LPBBTI 36 berkas bulanan (Jan 2022–Des 2025, Tabel 5, 6, 9, 11); SK Gubernur UMP 2026; validasi *out-of-time* 4 *fold* kronologis (2024–2025).  
**Link**: `https://www.ojk.go.id/id/kanal/iknb/data-dan-statistik/fintech/Default.aspx` ; `analysis/01_DT2_IMUN_FIN_ATLAS_EndToEnd.ipynb` (Seksi 1, 4, & 5); `analysis/exports/CLAIMS_REGISTER_DT2.md`.  
**Visualisasi** *(ruang 8% poster; visual 75%, teks 25%)*: Batang tahunan kredit macet 2022–2025 sebagai visual utama (2025 beraksen terakota), strip 12 bulan DKI Jakarta 2025 (Nov–Des disorot), dan batang perbandingan 100% UMP vs rata-rata pinjaman Jatim/Jabar/DIY. Berkas: `analysis/infografis/svg_dt2/P1_A_lonjakan_macet_tahunan.svg` – `P1_C_tekanan_ump.svg`.

#### Benarkah Provinsi Paling Maju Otomatis Kebal?
**Prelude**: Banyak yang mengira literasi tinggi otomatis menahan gagal bayar. Data 38 provinsi justru membuktikan sebaliknya: risiko menumpuk di pusat kota paling maju dan menjalar ke tetangganya.

![Peta 38 Provinsi Tipologi 4 Kuadran dan Klaster LISA](svg_dt2/P2_A_peta_tipologi_lisa.png)

![Paradoks IPM vs TWP90 38 Provinsi](svg_dt2/P2_B_paradoks_ipm_twp90.png)

**Paradoks pembangunan & efek tetangga**: Korelasi Spearman(**IPM 2025, TWP90**) = **+0,506** ($p = 0{,}0012$)—makin maju wilayahnya, justru makin tinggi tingkat gagal bayarnya! Risiko juga mengelompok secara spasial (**Moran's I TWP90 = 0,188**, $p = 0{,}007$; **DSR/UMP = 0,459**, $p = 0{,}001$) membentuk klaster HH di Jawa–Lampung, sementara uji Mundlak ($\chi^2 = 14{,}33, p = 0{,}0063$) menegaskan karakter struktural daerah.

**16% provinsi memikul 86,5% kredit macet**: Hanya **6 provinsi Pulau Jawa** menanggung **Rp 3,61 triliun (86,5%)** kredit macet nasional, dan **3 provinsi Kuadran 1 (7,9%)** memuat **66,4%** di antaranya—sementara luar Jawa memunculkan kantong panas tersembunyi.

**Mini-Kasus Nyata di Lapangan**:
- **Kasus 1 — DKI Jakarta (Paradoks Literasi)**: Peringkat #1 nasional Literasi SNLIK (84,01%) & IPM (85,05), tetapi TWP90 melompat **3,61% (Okt) → 11,58% (Des 2025)** pada outstanding Rp 15,62 T.
- **Kasus 2 — DI Yogyakarta & Kalimantan Utara (Risiko di Luar Sorotan)**: DIY (tuan rumah final UGM) masuk **klaster HH LISA** dengan rata-rata pinjaman **140% UMP 2026** (Rp 3,38 jt vs UMP Rp 2,42 jt), sementara **Kalimantan Utara** diam-diam naik ke peringkat **#3 TWP90 nasional (4,45%)** dengan skor alarm Q1 2026 tertinggi (95,4%).

![Konsentrasi 16% Provinsi Jawa Memuat 86,5% Kredit Macet](svg_dt2/P2_C_konsentrasi_macet.png)

![Kartu 4 Kuadran Tipologi IMUN-FIN](svg_dt2/P2_D_kartu_4kuadran.png)

- **Kuadran 1, Episenter Krisis Kredit**: 3 prov (DKI, Jabar, Banten); **66,4%** macet nasional; median penetrasi 14,7% & NEET 23,7%.
- **Kuadran 2, Tekanan Utang–UMP**: 15 prov (Jatim, NTB, DIY, Jateng, Bali, dkk.); **24,5%** macet; median pinjaman tertinggi **137% UMP 2026**.
- **Kuadran 3, Transisi Ekspansi**: 18 prov (Kaltara, Sumsel, Sulut, dkk.); **9,1%** macet; wajib pantau *outlier* tumbuh cepat luar Jawa.
- **Kuadran 4, Penetrasi Awal**: 2 prov (Papua Tengah & Pegunungan); penetrasi 0,5%, pekerja informal 90,0%—fokus edukasi preventif.

*Kartu: angka = median provinsi per kuadran; bulatan = kuartil relatif antar-kuadran, bukan skor bahaya absolut. DKI Jakarta jauh di atas median Kuadran 1 akibat lonjakan Nov–Des 2025.*

**Data**: Panel OJK 38 Provinsi Des 2025 (Tabel 9) × BPS 38 Provinsi 2024–2026; GeoJSON 38 Provinsi; tipologi GMM ($k=4$); Moran's I *k-NN = 4* (999 permutasi).  
**Link**: `analysis/01_DT2_IMUN_FIN_ATLAS_EndToEnd.ipynb` (Seksi 2, 3, & 5); tabel `analysis/data/processed/dt2_provinsi_38_des2025_master.csv`.  
**Visualisasi** *(ruang 11% poster; visual 80%, teks 20%)*: Peta 38 provinsi 4 kuadran bergaris tepi merah tua pada klaster HH LISA sebagai visual terbesar Bab III, grafik mini paradoks IPM vs TWP90 + 2 kartu mini-kasus nyata (DKI & DIY/Kaltara), batang konsentrasi `16% prov → 86,5% macet`, dan 4 kartu kuadran. Berkas: `analysis/infografis/svg_dt2/P2_A_peta_tipologi_lisa.svg` – `P2_D_kartu_4kuadran.svg`.

#### Lantas, Mengapa Gejala yang Terlihat Tetap Jebol?
**Prelude**: Sinyal kerentanan sebenarnya sudah tampak di data bulanan OJK. Tiga celah inilah yang membuat krisis tetap lolos ke permukaan.

![Tiga Celah Lapangan Kredit Digital Indonesia](svg_dt2/P3_A_tiga_celah_donat.png)

- **Utang melampaui gaji bulanan**: **55%** provinsi (21/38) mencatat rata-rata pinjaman aktif >100% UMP 2026 tanpa pembatasan agregat lintas-aplikasi yang mudah dicek publik.
- **Anak muda memikul separuh gagal bayar**: **48%** (48,06% Des 2025; naik menjadi **50,69%** Sep 2026) kredit perseorangan macet >90 hari ditanggung usia **19–34 tahun** (Rp 1,03 T).
- **Uang korban penipuan nyaris tak kembali**: **98%** (97,68%) kerugian yang dilaporkan ke IASC OJK (780.706 laporan · Rp 9,1 T, Nov 2024–Nov 2026) belum kembali—**dari tiap Rp 100 ribu yang raib ditipu, rata-rata hanya Rp 2.320 (2,32%) yang kembali**—di tengah tekanan makro judi daring (PPATK: 12–12,3 juta pemain; deposit via QRIS naik **78,5% → 88,6%**).

> **JANGKAR KEBIJAKAN**: *"POJK 10/2022 & SEOJK 19/2023 sudah mengatur batas maksimal 3 platform dan rasio manfaat ekonomi—namun tanpa peta alarm dini per provinsi, penegakannya selalu datang setelah angka 5% terlanjur jebol."*

**Transisi menuju solusi**: Lantas, bagaimana kita menjaga masyarakat sebelum krisis meledak? Dari sinilah **IMUN-FIN ATLAS** hadir!

**Data**: OJK LPBBTI Tabel 9 & 11 Des 2025; RDKB OJK Sep 2026; IASC OJK (Nov 2024–Nov 2026); PPATK 2025–S1 2026.  
**Link sumber**:
- OJK Statistik Fintech/LPBBTI (arsip 2023–2025): `https://www.ojk.go.id/id/kanal/iknb/data-dan-statistik/fintech/Default.aspx`
- Portal Data OJK (mulai Jan 2026): `https://data.ojk.go.id/SJKPublic`
- BPS 38 Provinsi: `https://www.bps.go.id`
- IASC & SNLIK 2026: `https://www.ojk.go.id`

**Catatan sumber ringkas untuk poster**: OJK LPBBTI 48 bln (Jan 2022–Des 2025, 34→38 prov); BPS 38 Prov 2024–2026; makro terpisah: OJK Sep 2026, SNLIK 2026, BI QRIS, IASC OJK, PPATK. Cakupan unit berbeda.  
**Catatan interpretasi untuk laporan**: Angka PPATK (judol/QRIS) dan IASC OJK berskala nasional dan disajikan murni sebagai konteks makro terpisah—**tidak** masuk regresi panel provinsi demi mencegah *ecological fallacy*. Transisi 34→38 provinsi (Jul 2024) diharmonisasi dengan TWP90 tertimbang *outstanding*. Skor EWS adalah probabilitas sinyal dini berbasis data historis, bukan kepastian gagal bayar; estimasi penghematan simulasi (Rp 224 M; CI 95%: Rp 48–446 M) merupakan hasil simulasi kontrafaktual berbasis asumsi elastisitas transmisi 50%, bukan eksperimen lapangan.

**Visualisasi** *(ruang 6% poster; visual 60%, teks 40%)*: Tiga donat terakota (`55%`, `48%`, `98%`) sebagai pusat, didampingi analogi Rp 2.320 per Rp 100 ribu dan kotak kutipan kebijakan di dasar panel sebelum judul **IMUN-FIN ATLAS**. Berkas: `analysis/infografis/svg_dt2/P3_A_tiga_celah_donat.svg`.

---

### Bagian IV: Solusi dan Kesimpulan (40%)
> **PITA CERITA 3 — LANTAS, BAGAIMANA KITA MENJAGA IMUNITAS KEUANGAN SEBELUM KRISIS MELEDAK?**

#### Kenalkan IMUN-FIN ATLAS: Beda Kuadran, Beda Penjagaan
**Prelude**: Enam provinsi Jawa memuat **86,5%** kredit macet, sementara kantong baru memanas di Kaltara dan NTB. **IMUN-FIN ATLAS** mengubah data bulanan OJK menjadi peta risiko, alarm 3 bulan lebih awal, dan panduan pengawasan terarah (simulasi paket terpadu: **-12,3%** skor alarm, hemat **Rp 224 M**; dampak nyatanya perlu diuji lewat *pilot* daerah).

#### 2. Empat Fitur Unggulan IMUN-FIN ATLAS
- **IMUN-Map**: Peta interaktif 38 provinsi yang menampilkan TWP90 riil, 4 kuadran GMM, dan batas klaster panas LISA dalam satu pandangan.
- **IMUN-Alert**: Radar *Early-Warning* 3 bulan ke depan (*XGBoost + SHAP*) lengkap dengan kartu status HP (**Aman / Waspada / Kritis**) dan 3 pemicu utamanya.
- **IMUN-Cek**: Kalkulator cepat rasio beban pinjaman terhadap **UMP 2026** lokal—membantu masyarakat usia 19–34 mengecek batas cicilan sehat sebelum berutang.
- **IMUN-Replay**: Pemutar ulang jejak 48 bulan (*Time-Machine*) dan simulator batas pinjaman ≤100% UMP + rem kredit YoY ≤25%, terhubung langsung ke kanal pelaporan cepat IASC OJK.

#### 3. Alur Kerja
Dari sinyal bulanan hingga evaluasi ulang, **IMUN-FIN ATLAS** bergerak secara **P.A.N.T.A.U.**
- **Petakan**: Tarik rilis bulanan SJKPublic OJK dan tempatkan 38 provinsi ke 4 kuadran risiko.
- **Alarm**: Jalankan *Isolation Forest* + *XGBoost* untuk menyalakan peringatan 3 bulan sebelum TWP90 melonjak.
- **Nilai**: Baca pendorong SHAP lokal—apakah karena utang melewati UMP, penyaluran terlalu ngebut, atau kerentanan NEET/informal.
- **Tetapkan**: Terapkan strategi beda kuadran: audit *underwriting* ketat (Kuadran 1), *DSR cap* lintas-aplikasi (Kuadran 2), cek *outlier* luar Jawa (Kuadran 3), edukasi awal (Kuadran 4).
- **Aksi**: Gelar kampanye cek cicilan sehat usia 19–34 (kampus, komunitas pekerja, UMKM QRIS) bersama KOJK dan kanal IASC.
- **Uji-Ulang**: Kalibrasi ulang skor EWS tiap kuartal dari realisasi TWP90 terbaru dan laporkan penurunannya secara terbuka.

#### 4. Sinergi Stakeholder
- **OJK Pusat & Kantor Regional (KOJK)**: Memasok data bulanan SJKPublic, menegakkan batas *DSR/3-platform* (SEOJK 19/2023), dan mengaudit penyelenggara di provinsi berstatus Kritis.
- **Bank Indonesia & Satgas PASTI / IASC**: Memperketat pemantauan penyalahgunaan QRIS dan mempercepat pemblokiran rekening penipuan.
- **AFPI & Penyelenggara LPBBTI Berizin**: Memanfaatkan *Fintech Data Center (FDC)* agar pinjaman bertumpuk tidak melampaui kapasitas UMP lokal.
- **Pemda, Kampus, & Komunitas Muda**: Menyebarkan **IMUN-Cek** ke mahasiswa, pekerja muda 19–34 tahun, dan pelaku UMKM.

#### 5. Proyeksi Manfaat & Mitigasi
| Proyeksi Manfaat | Mitigasi Risiko |
| :--- | :--- |
| **Supervisi lebih cepat**: Alarm EWS (ROC-AUC 0,866) menyala jauh sebelum TWP90 tembus 5%, memfokuskan audit ke Kuadran 1–2 (90,9% macet). | **Alarm palsu (*false positive*)**: Jadikan skor EWS pemicu verifikasi data FDC, bukan sanksi otomatis ke suatu wilayah. |
| **Proteksi berbasis gaji lokal**: **IMUN-Cek** langsung menandai 21 provinsi dengan rata-rata pinjaman melebihi 100% UMP 2026. | **Kredit produktif ikut tertahan**: Pisahkan pengawasan pinjaman konsumtif dari pendanaan produktif UMKM. |
| **Tepat menyasar generasi rentan**: Edukasi tertuju pada segmen 19–34 tahun yang memikul 48–51% kredit macet perseorangan. | **Kesenjangan data mikro**: Dorong tabulasi SJKPublic provinsi × kelompok usia secara anonim dan rutin. |
| **Dampak terukur lewat pilot**: Simulasi memberi tolok ukur awal (-12,3% skor alarm) untuk dievaluasi objektif pada fase *pilot*. | **Klaim berlebihan**: Pisahkan angka simulasi dari hasil uji lapangan; ukur realisasi TWP90 kuartalan pasca-pilot. |

#### 6. Analisis S.W.O.T
**STRENGTHS**
- **Data Resmi 48 Bulan**: Panel OJK Jan 2022–Des 2025 (0 gagal *parse*) dengan harmonisasi 34↔38 provinsi.
- **Tervalidasi Out-of-Time**: *Temporal CV* meraih ROC-AUC 0,866 dan mendeteksi sinyal DKI 19 bulan sebelum tembus 5%.
- **Transparan & Ramah Publik**: SHAP menjelaskan pemicu risiko tiap provinsi + kalkulator **IMUN-Cek** mudah dipakai awam.

**WEAKNESSES**
- **Agregasi Provinsi**: Data publik belum memecah pinjaman konsumtif vs produktif atau usia × provinsi.
- **Migrasi Portal 2026**: Peralihan ke SJKPublic memerlukan jadwal ekspor bulanan yang konsisten.
- **Belum Diuji Lapangan**: Efektivitas protokol P.A.N.T.A.U. pada penurunan TWP90 riil perlu dibuktikan lewat *pilot*.

**OPPORTUNITIES**
- **Regulasi Sudah Ada**: POJK 10/2022, SEOJK 19/2023 (maks 3 platform), dan IASC OJK sudah berjalan.
- **Efisiensi Fokus Tinggi**: Mengawal 6 provinsi Jawa saja sudah menyentuh 86,5% nilai kredit macet nasional.
- **Ekspansi Modular**: Mendukung *drop-in* otomatis saat tabel penuh 38 prov IMDI 2025 & SNLIK 2026 tersedia.

**THREATS**
- **Pelarian ke Pinjol Ilegal**: Pengetatan platform berizin bisa mendorong peminjam terdesak ke entitas ilegal.
- **Revisi Data Retrospektif**: Koreksi pelaporan penyelenggara (seperti Juni 2024) dapat menggeser sinyal bila jarang dimutakhirkan.
- **Salah Tafsir Peta Risiko**: Skor kerentanan dapat disalahpahami sebagai pelarangan kredit wilayah bila narasi kurang hati-hati.

#### Kesimpulan
**Prelude**: Inklusi tanpa imunitas hanya memperbesar ledakan gagal bayar—terbukti bahkan di provinsi paling maju dan paling membebani usia 19–34. **IMUN-FIN ATLAS** mengajak kita bergerak sebelum batas 5% jebol: petakan bebannya, baca alarmnya, dan lindungi peminjamnya.

**Data**: Rancangan produk berbasis panel OJK 2022–2025 & BPS 2024–2026; efektivitas operasional di lapangan belum diukur.  
**Link**: `analysis/01_DT2_IMUN_FIN_ATLAS_EndToEnd.ipynb`, `analysis/exports/imun_fin_38.json`, & `analysis/exports/CLAIMS_REGISTER_DT2.md` *(tampilkan via **QR Code Sumber Data & Notebook** di sudut kanan bawah poster)*.  
**Visualisasi**: Diagram alur **P.A.N.T.A.U.** + mockup layar HP **IMUN-Alert** (status `Aman / Waspada / Kritis` untuk DKI Jakarta & DI Yogyakarta) + **Matriks Aksi 4 Kuadran** + QR Code Referensi.
