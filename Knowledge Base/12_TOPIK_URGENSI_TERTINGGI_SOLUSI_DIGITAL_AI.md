# 12 · Topik dengan Urgensi Tertinggi yang Feasible untuk Solusi Digital/AI

> Disusun 19 Des 2026, keluar dari formula "pendamping + latihan rumah" di [11_ALTERNATIF_TOPIK_FORMULA_LANSIA.md](11_ALTERNATIF_TOPIK_FORMULA_LANSIA.md).
> Sisa waktu ke deadline karya (6 Jan 2027): **18 hari**.
> Angka di bawah sudah dicek lewat pencarian web, umumnya ke rilis resmi atau media yang mengutip lembaga. Yang masih bertentangan antarsumber diberi tanda **[konflik]**. Skor adalah penilaian kualitatif.

---

## 1. Kriteria

| Kriteria | Arti | Kenapa penting |
|---|---|---|
| **Urgensi** | Skala kematian/kerugian, tren, dan ketimpangan antarwilayah | Hook infografis dan pilar Inklusif |
| **AI terbukti** | Ada rekomendasi WHO, RCT, atau validasi kuat bahwa digital/AI memang mengatasi hambatan utama | Menghindari "AI tempelan" yang mudah diserang juri |
| **Data publik** | Ada data resmi per 38 provinsi / 514 kab/kota untuk diagnosis statistik, dan data latih publik untuk prototipe | Topik SLB gugur di sini |
| **Prototipe ≤18 hari** | Bisa dibangun tanpa data pribadi dan tanpa izin etik | Batas waktu nyata |
| **Orisinal** | Tidak tumpang tindih dengan DT-2, CC-1, atau zona terlarang (Tutur, Allo, Nyambung) | |

---

## 2. Skor

| # | Topik | Urgensi | AI terbukti | Data publik | Prototipe | Orisinal | **Total /25** |
|---|---|---|---|---|---|---|---|
| 1 | **TB "kasus hilang": triase rontgen dada berbasis AI untuk penemuan kasus aktif** | 5 | 5 | 4 | 4 | 3 | **21** |
| 2 | Penipuan digital (scam): deteksi pesan/tautan penipuan | 4 | 5 | 2 | 5 | 4 | **20** |
| 3 | Hipertensi & diabetes tidak terdiagnosis: triase risiko untuk tindak lanjut CKG | 5 | 3 | 4 | 4 | 3 | **19** |
| 4 | DBD: peringatan dini berbasis iklim + machine learning | 4 | 4 | 3 | 4 | 3 | **18** |
| 5 | Anak tidak sekolah: peringatan dini putus sekolah | 4 | 3 | 4 | 4 | 2 | **17** |
| 6 | Kematian ibu: triase risiko kehamilan & rujukan | 5 | 2 | 4 | 3 | 3 | **17** |
| 7 | Judi online: deteksi konten promosi judol | 4 | 4 | 2 | 4 | 2 | **16** |
| 8 | Kanker serviks: skrining + AI baca foto IVA | 4 | 2 | 3 | 3 | 4 | **16** |
| 9 | Kecelakaan lalu lintas motor: pemetaan titik rawan | 4 | 3 | 3 | 3 | 3 | **16** |
| 10 | Kesehatan mental remaja: triase digital | 4 | 2 | 1 | 3 | 3 | **13** |

**Catatan tumpang tindih:** #2 (scam) dan #7 (judol) bersinggungan langsung dengan DT-2 *IMUN-FIN ATLAS*, yang sudah memakai data IASC, PPATK, dan OJK. Keduanya lebih tepat menjadi **modul perluasan DT-2**, bukan topik baru. #4 (DBD-iklim) bisa menjadi perluasan CC-1 di subtema Climate Change.

**Rekomendasi:** **#1 TB** sebagai topik baru terkuat. **#3 PTM tidak terdiagnosis** sebagai cadangan.

---

## 3. Profil kandidat

### #1 TB "kasus hilang" — triase rontgen dada AI untuk penemuan kasus aktif (21/25)

**Urgensi (tertinggi di daftar):**
- WHO memperkirakan ±1,09 juta kasus TB di Indonesia pada 2023 (387 per 100 ribu) dan 130.927 kematian. Perkiraan 2025: ±134 ribu kematian per tahun ([WHO Indonesia, Jan 2026](https://www.who.int/indonesia/news-room/item/08-01-2026-indonesia-charts-next-phase-of-tb-response-through-national-programme-review); [WHO Indonesia, Mar 2026](https://www.who.int/indonesia/news/detail/27-03-2026-building-indonesia-s-tuberculosis-strategy-with-evidence-and-partnership)).
- Indonesia punya **celah notifikasi terbesar di dunia**: 10% dari celah global antara kasus yang diperkirakan dan yang dilaporkan, di atas India 8,8% ([WHO Global TB Report 2025](https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2025/tb-diagnosis-and-treatment/2-3-tb-treatment-coverage-outcomes)).
- Catatan: angka dari edisi laporan WHO yang berbeda tidak boleh dibandingkan langsung (WHO sendiri memperingatkan ini).

**Kenapa AI benar-benar mengatasi hambatan:**
- WHO merekomendasikan software *computer-aided detection* (CAD) **menggantikan pembaca manusia** untuk membaca rontgen dada digital dalam skrining dan triase TB usia ≥15 tahun ([WHO TB Knowledge Sharing Platform](https://tbksp.who.int/en/node/1317)). Ini salah satu dukungan resmi terkuat untuk AI di bidang kesehatan.
- Hambatannya nyata: radiolog langka di daerah. Pemerintah dilaporkan sudah mengirim 25 unit rontgen portabel ke 15 kabupaten di 8 provinsi prioritas, tetapi masih bergantung pada CAD buatan luar negeri ([Unimelb Find an Expert](https://findanexpert.unimelb.edu.au/news/152152-deteksi%20tuberkulosis%20pakai%20ai%20cepat%20dan%20akurat-%20mampukah%20menjawab%20keterbatasan%20dokter%20di%20daerah); satu sumber berita, **[verifikasi]**).
- Studi Indonesia: CAD4TB berpotensi menjadi alat triase pada penyandang diabetes dan memangkas kebutuhan tes mikrobiologi ([LSHTM](https://researchonline.lshtm.ac.uk/id/eprint/4648851)).

**Pesaing/mitra:** UGM sudah mengembangkan TBScreen.AI ([UGM](https://ugm.ac.id/en/news/ugm-develops-indonesias-first-ai-powered-tuberculosis-screening-app/)). Karena itu, **jangan menjual "AI pembaca rontgen" sebagai kebaruan.** Kebaruannya ada di lapisan statistik:

**Sudut statistik yang orisinal: "ke mana mobil rontgen harus pergi?"**
1. **Peta celah kasus per provinsi/kab-kota:** estimasi insidensi vs notifikasi (SITB/Profil Kesehatan) → di mana kasus paling banyak "hilang".
2. **Model prioritas lokasi:** skor risiko kab/kota (kepadatan, kemiskinan, prevalensi DM SKI 2023, celah notifikasi) dengan Monte Carlo stabilitas peringkat. Pipeline kuadran topik lansia/SLB bisa dipakai ulang.
3. **Optimasi alokasi:** jadwal 25 unit rontgen portabel sebagai masalah *location-allocation* (maksimalkan perkiraan kasus yang ditemukan per hari kerja).
4. **Prototipe:** demo CAD memakai dataset rontgen publik (mis. Shenzhen/Montgomery, TBX11K **[cek lisensi]**), ambang skor disetel ke sensitivitas target WHO, plus dasbor rute untuk Dinkes.

**Subtema:** Social Inequality (utama) + Digital Transformation.

**Risiko:**
- Data notifikasi per kab/kota mungkin harus diambil dari Profil Kesehatan provinsi (tambal sulam).
- Klaim akurasi CAD wajib mengutip studi, bukan hasil model tim pada dataset luar negeri.
- Notifikasi bisa terinflasi oleh diagnosis tanpa konfirmasi bakteriologis (peringatan WHO).

### #2 Penipuan digital — deteksi pesan/tautan scam (20/25) → modul DT-2

- IASC menerima 411.055 laporan dengan kerugian **Rp9 triliun** sejak November 2024 sampai 23 Des 2025 ([Bisnis, Jan 2026](https://finansial.bisnis.com/read/20260112/90/1943681/iasc-ojk-terima-ratusan-ribu-laporan-penipuan-sektor-keuangan-kerugian-capai-rp9-triliun)). Angka ini kumulatif laporan, bukan kerugian final terverifikasi.
- AI-nya sangat feasible (klasifikasi teks/URL berbahasa Indonesia), tetapi **data per provinsi tidak ditemukan**. Topik ini juga sudah berada di wilayah DT-2.

### #3 Hipertensi & diabetes tidak terdiagnosis (19/25)

- SKI 2023: hipertensi **30,8%** berdasarkan pengukuran; diabetes **11,7%** berdasarkan gula darah, sementara yang pernah didiagnosis dokter hanya sekitar **2%** ([Factsheet PTM SKI 2023](https://repository.badankebijakan.kemkes.go.id/5536/1/07%20factsheet%20PTM_bahasa.pdf); [Jakarta Post](https://www.thejakartapost.com/opinion/2024/12/21/the-undiagnosed-majority-a-call-to-action-for-indonesias-health-system)).
- CKG menemukan kasus hipertensi ±2,2× dan diabetes ±1,7× lebih banyak dibanding yang pernah didiagnosis menurut SKI ([Kumparan](https://kumparan.com/kumparannews/ckg-temukan-2-2-kali-lipat-kasus-hipertensi-dibanding-jumlah-diagnosis-2023-27v8rtatWNY)).
- **Hook:** "mayoritas tidak tahu dirinya sakit". **Solusi digital:** triase risiko + pengingat tindak lanjut setelah CKG. CKG menemukan kasus, tetapi tidak menjamin pengobatan.
- **Kelemahan:** AI di sini sebatas skor risiko. Skor tervalidasi (WHO/ISH risk chart) lebih bisa dibela daripada model ML baru. Hati-hati agar tidak bergeser ke stroke (zona Tutur).

### #4 DBD — peringatan dini iklim + ML (18/25) → bisa perluasan CC-1

- 2024: hampir 250 ribu kasus. Pada minggu ke-43 sudah 210.644 kasus dan 1.239 kematian, melampaui total kematian 2022 ([Kemenkes](https://kemkes.go.id/eng/waspada-kenaikan-kasus-dbd-belum-mencapai-puncak); [Detik](https://health.detik.com/berita-detikhealth/d-7786945/angka-dbd-ri-ngegas-di-awal-2025-kemenkes-catat-10-ribu-kasus-48-kematian)).
- Bukti metode: studi PLoS NTD 2026 (provinsi, 2010–2024, ERA5) menunjukkan hubungan iklim–dengue berbeda antarwilayah, sehingga peringatan dini harus per provinsi. Studi kota (Banda Aceh, Semarang) melaporkan ML efektif ([ORA Oxford](https://ora.ox.ac.uk/objects/uuid:5bc0d789-c3a9-441c-bc4e-858094f8b935/files/r0g354h67r); [MDPI 2026](https://www.mdpi.com/2076-3417/16/3/1436)).
- **Kelemahan:** data mingguan per kab/kota tidak jelas tersedia publik. Peramalan dengue juga cukup sering dipakai peserta lomba data.

### #5–#10 ringkas

| # | Topik | Angka kunci | Kenapa tidak di atas |
|---|---|---|---|
| 5 | Anak tidak sekolah | ±2,8 juta (usia 6–18, Okt 2026) sampai 3.966.858 (Apr 2026), beda cakupan **[konflik]**; Jabar terbanyak ([Bloomberg Technoz](https://www.bloombergtechnoz.com/detail-news/78165/3-9-juta-anak-tidak-sekolah-2025-terbanyak-jawa-barat); [dashboard ATS](https://pd.data.kemdikbud.go.id/ATS/index.php/rangkuman/ats-by-sekolah/000000)) | Prediksi putus sekolah butuh data siswa individual (tidak publik). Narasi umum |
| 6 | Kematian ibu | AKI 189/100 rb KH (LF SP2020); Papua 565 vs DKI 48; 4.129 kematian (MPDN 2023) ([BPS](https://www.bps.go.id/id/statistics-table/1/MjIxOSMx/angka-kematian-ibu-aki--maternal-mortality-rate-mmr---hasil-long-form-sp2020-menurut-provinsi--2020); [Bappenas](https://perpustakaan.bappenas.go.id/e-library/file_upload/koleksi/dokumenbappenas/konten/Dokumen%202025/Konten/%5Blores%5D%20Final%20Report%20AKI_%20tanpa%20lampiran%20C_2025.pdf)) | Urgensi tertinggi, tetapi bukti bahwa AI/aplikasi menurunkan kematian ibu lemah. Risiko keselamatan |
| 7 | Judi online | Pemain aktif 2025: 12,3 juta vs 3,1 juta (semester I) **[konflik]**; 36.400 anak <11 th; Kab. Bogor 103.092 pemain ([GoodStats](https://data.goodstats.id/statistic/10-wilayah-dengan-pemain-judi-online-terbanyak-2025-1JIsS); [CNN](https://www.cnnindonesia.com/teknologi/20251218125044-192-1308204/komdigi-68-persen-pemain-judol-pensiun-transaksi-turun-drastis)) | Wilayah DT-2. Angka PPATK saling bertentangan |
| 8 | Kanker serviks | 36.964 kasus baru, >20 rb kematian (GLOBOCAN 2022); ±70% stadium lanjut; cakupan skrining 9,3% (2020) ([Kemenkes](https://kemkes.go.id/id/kemenkes-tegaskan-komitmen-eliminasi-kanker-serviks-36-ribu-kasus-baru-terdeteksi-setiap-tahun); [Unimelb policy brief](https://mspgh.unimelb.edu.au/__data/assets/pdf_file/0008/4745483/CC-Policy-brief-Bahasa-Indo_-Final.pdf)) | AI baca foto IVA belum direkomendasikan WHO, dan program beralih ke tes DNA HPV |
| 9 | Kecelakaan motor | ±26 rb meninggal 2024, ±24 rb 2025; motor 73–76% kendaraan terlibat ([Detik](https://oto.detik.com/motor/d-7613736/3-nyawa-melayang-di-jalan-setiap-hari-gegara-kecelakaan-lalu-lintas)) | Data titik kecelakaan (IRSMS) tidak publik |
| 10 | Kesehatan mental remaja | ±1/3 remaja bermasalah, hanya 2,6% memakai layanan (I-NAMHS 2022) ([UGM](https://ugm.ac.id/id/berita/23086-hasil-survei-i-namhs-satu-dari-tiga-remaja-indonesia-memiliki-masalah-kesehatan-mental/)) | Tidak ada data provinsi. Chatbot krisis berisiko keselamatan |

---

## 4. Uji go/no-go 48 jam untuk #1 TB

| # | Gerbang | Lolos bila | Gagal → tindakan |
|---|---|---|---|
| G1 | Notifikasi TB per 38 provinsi (+ kab/kota bila ada) terunduh | Tabel lengkap dari Profil Kesehatan/SITB, tahun ≥2023 | Gagal: pakai provinsi saja |
| G2 | Estimasi insidensi subnasional tersedia | Ada estimasi per provinsi (studi inventori/WHO/Kemenkes) untuk menghitung celah | Gagal: celah diproksikan rasio notifikasi vs prevalensi survei 2013–14, beri label tegas |
| G3 | Uji paradoks | Hitung korelasi celah vs kemiskinan, DM, dan kepadatan; tetapkan bingkai dari hasil uji | Narasi wilayah gugur: ubah bingkai |
| G4 | Dataset rontgen publik dengan lisensi jelas | Ada dataset berlisensi terbuka untuk demo | Gagal: demo memakai skor CAD dari literatur, tanpa model sendiri |
| G5 | Wawancara | 1 petugas TB puskesmas + 1 radiografer/dokter: membaca rontgen memang jadi hambatan | Gagal: geser fokus ke optimasi rute penemuan kasus |
| G6 | Build | Analisis + dasbor + demo CAD selesai ≤12 hari kerja | Gagal: jadikan aset cadangan |
