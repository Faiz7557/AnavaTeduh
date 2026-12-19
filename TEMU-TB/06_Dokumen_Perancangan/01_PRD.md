# 01 · PRD — Product Requirements Document TEMU-TB (Demo Lomba + Jalur Pilot)

> Seri dokumen: **01 PRD** · [02 TRD](02_TRD.md) · [03 Design Brief](03_Design_Brief.md) · [04 App Flow](04_App_Flow.md) · [05 Backend Schema](05_Backend_Schema.md) · [06 Implementation Plan](06_Implementation_Plan.md)
> Dasar riset: `Knowledge Base/13_UJI_GO_NO_GO_TB.md`, `Knowledge Base/14_KURASI_LANJUTAN_TB.md`, notebook `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb`.
> Versi 1.0 · 19 Desember 2026 · Deadline karya KIS ANAVA #21: **6 Januari 2027**.

---

## 1. Ringkasan produk

**TEMU-TB** adalah dasbor keputusan dan alat lapangan untuk menemukan kasus TB yang hilang. Produk ini menjawab tiga pertanyaan dengan data:
1. **Di mana** kasus hilang, dan **jenis** kehilangannya apa: belum terdiagnosis atau sudah terdiagnosis tetapi tidak tercatat?
2. **Ke mana** unit rontgen keliling dikirim agar kasus per rupiah maksimal?
3. **Siapa** yang harus dites TCM hari ini, dan siapa yang hilang dari rantai tindak lanjut?

Produk ini punya dua wujud yang berbagi satu desain:

| Wujud | Tujuan | Pengguna nyata | Data |
|---|---|---|---|
| **Demo lomba** (dibangun sekarang) | Membuktikan bahwa temuan statistik di poster bisa dioperasikan; diakses juri lewat QR | Juri, tim | Agregat resmi (BPS, WHO, SKI, Profil Kesehatan, Portal Data Jateng) + **data individu sintetis berlabel `[SIMULASI]`** + model CAD demo TBX11K `[PROTOTIPE]` |
| **Pilot** (2027–2028, hanya dirancang) | Operasional di 2 kawasan | Dinkes, puskesmas, radiografer, kader | SITB/SATUSEHAT, rontgen nyata, CAD berizin |

## 2. Masalah & bukti

| Bukti | Angka | Sumber |
|---|---|---|
| Kasus tidak ternotifikasi 2024 | ±241 ribu (66–391 ribu) | WHO + hitung tim (Seksi 2) |
| Provinsi yang mencapai TC 90% (2025) | 2 dari 38 | BPS |
| Kasus hilang tidak berasosiasi dengan kemiskinan | ρ(TC, P0) = −0,11; ρ(TC, IPM) = −0,03 | Seksi 6 (ekologis; lihat DAG Seksi 21) |
| Dua jenis kasus hilang | 8 provinsi celah pelaporan, 22 provinsi celah penemuan | Seksi 16a |
| Kab/kota tertinggal nyata (bukan noise) | 7 kab Jateng P(TC < 70%) ≥ 0,9 | Seksi 16b |
| Alokasi menentukan biaya | Rp38 jt → Rp16 jt per kasus (proporsional vs optimal) | Seksi 19 `[SIMULASI]` |
| Rontgen + CAD paling hemat biaya | ICER ±0,08× PDB/kapita per DALY | Seksi 19 `[SIMULASI]` |

## 3. Tujuan & ukuran keberhasilan

### 3.1 Tujuan demo lomba

| ID | Tujuan | Metrik keberhasilan |
|---|---|---|
| G1 | Juri memahami "dua jenis kasus hilang" dan "ke mana rontgen dikirim" dalam < 2 menit | Uji 5 pengguna: ≥ 4 dari 5 bisa menyebut 1 provinsi celah pelaporan dan 1 kab prioritas Jateng tanpa bantuan |
| G2 | Setiap angka di layar bisa dilacak ke register klaim | 100% angka bertanda label asal; tautan ke `CLAIMS_REGISTER_TB.md` |
| G3 | AI terasa nyata tetapi jujur | Inferensi CAD di browser < 2 detik per citra pada laptop juri; badge `[PROTOTIPE]` selalu tampil |
| G4 | Demo dapat dibuka dari QR poster | URL publik Vercel; LCP < 2,5 s di 4G; tidak butuh login |
| G5 | Konsisten dengan poster & notebook | Tidak ada angka yang berbeda dari register klaim (cek otomatis di build) |

### 3.2 Tujuan pilot (dirancang, bukan dibangun)

Mengikuti KPI dokumen 14 §7.3: ≥ 90% peserta abnormal dites TCM, median rontgen → keputusan < 10 menit, biaya per kasus ≤ Rp27 juta, Se CAD lokal ≥ 90% dengan batas bawah Sp ≥ 70%.

### 3.3 Non-tujuan (demo)

- Bukan alat diagnosis klinis, dan tidak menyimpan data pasien nyata.
- Tidak ada integrasi SITB/SATUSEHAT sungguhan (hanya dirancang di dokumen 05).
- Tidak ada aplikasi mobile native; Lapangan cukup web responsif.
- Tidak ada login.
- Model transmisi dan CEA tidak dijalankan ulang di browser; hasilnya prakomputasi dari notebook.

## 4. Pengguna & peran

Tiga peran ditambah satu beranda. Peran dipilih di beranda tanpa login. URL: `?peran=dinkes|lapangan|lab`.

| Peran | Persona (dok. 14 §5.1) | Pekerjaan utama (JTBD) | Modul |
|---|---|---|---|
| **Dinkes** (pengambil keputusan) | Bu Ratna, pengelola program TB Dinkes | "Saat anggaran ACF terbatas, saya ingin tahu ke mana unit dikirim agar kasus per rupiah maksimal" | Petakan · Prioritaskan · Jadwalkan · Lapor |
| **Lapangan** (puskesmas, radiografer, kader) | Pak Dodi, Mbak Sari, dr. Fajar, Bu Yuli | "Saat skrining, saya ingin tahu siapa yang harus dites TCM hari ini, dan siapa yang belum kembali" | Baca · Lacak |
| **Lab Riset & Audit** | Tim/juri/akademisi | "Saya ingin memeriksa apakah angka dan AI di aplikasi ini bisa dipercaya" | Validasi CAD · Register klaim · Parameter · Skenario dampak & CEA · Reproduksibilitas |

## 5. Ruang lingkup fitur

Prioritas: **P0** = wajib demo, **P1** = sebaiknya ada, **P2** = bila waktu cukup, **Pilot** = hanya dirancang.

### 5.1 Beranda
| ID | Fitur | Prioritas |
|---|---|---|
| B-1 | Hero cerita "Yang Tak Terhitung": 241 ribu kasus hilang, 2/38 provinsi, CTA tiga peran | P0 |
| B-2 | Empat KPI nasional bertanda label (estimasi 2024, notifikasi, TC 2025, kematian) | P0 |
| B-3 | Kartu tiga peran dengan ringkasan modul | P0 |
| B-4 | Strip "Jalan ke 2030": laju yang dibutuhkan −25,6%/th vs historis +1,8%/th | P1 |
| B-5 | Panel "Tentang data": sumber, label, tautan register klaim, QR balik ke poster | P0 |

### 5.2 Peran Dinkes
| ID | Modul | Fitur | Prioritas |
|---|---|---|---|
| D-1 | Petakan | Peta 38 provinsi dengan lapisan yang bisa diganti: porsi hilang 2025 · tipe celah (pelaporan/penemuan/memadai) · tipologi K-Means · LISA (hanya klaster lolos FDR) | P0 |
| D-2 | Petakan | Panel provinsi: TC 2024–2025, TSR, IPM, P0, tipe celah, rasio diagnosis/notifikasi, PAF DM & rokok, tahun proyeksi capai TC 90% | P0 |
| D-3 | Petakan | Interval Monte Carlo kasus hilang 2022 (top 20) dengan P(top-5) | P1 |
| D-4 | Prioritaskan | Daftar 35 kab/kota Jateng: TC mentah vs posterior Bayes (90% CrI), P(TC < 70%), penanda artefak kota (TC > 100%) | P0 |
| D-5 | Prioritaskan | Funnel plot kab/kota dengan batas 95% dan 99,8% | P1 |
| D-6 | Prioritaskan | Saklar "baca per kawasan": gabungan Solo Raya | P1 |
| D-7 | Jadwalkan | Penggeser: jumlah unit (1–8), hari/unit (100–240), kapasitas/hari (80–250), faktor pengayaan ε (3–20) | P0 |
| D-8 | Jadwalkan | Hasil alokasi *greedy* optimal vs proporsional vs rata: hari-unit per kab, kasus ditemukan, **biaya per kasus** | P0 |
| D-9 | Jadwalkan | Simpan jadwal ke Supabase (sesi demo) dan tampilkan di Lapangan sebagai "jadwal minggu ini" | P1 |
| D-10 | Lapor | Peta/diagram rasio diagnosis SKI ÷ notifikasi 34 provinsi + daftar 8 provinsi celah pelaporan | P0 |
| D-11 | Lapor | Alur *bridging* SIMRS/klinik → SITB (diagram langkah + contoh payload FHIR yang dimock) | P1 |
| D-12 | Lapor | Daftar fasilitas swasta sintetis dengan status pelaporan (tercatat/belum) di 1 kab demo | P2 |
| D-13 | Semua | Unduh ringkasan kebijakan 1 halaman (PDF cetak browser) | P2 |

### 5.3 Peran Lapangan
| ID | Modul | Fitur | Prioritas |
|---|---|---|---|
| L-1 | Baca | Galeri ±20 citra contoh TBX11K: skor CAD, keputusan rujuk, peta panas (prakomputasi) | P0 |
| L-2 | Baca | Unggah citra rontgen sendiri → inferensi ONNX **di browser** (citra tidak dikirim ke server) | P0 |
| L-3 | Baca | Penggeser ambang dengan indikator "kapasitas TCM hari ini" → jumlah rujukan dan perkiraan Se/Sp pada ambang itu (dari kurva ROC validasi) | P0 |
| L-4 | Baca | Badge tetap: `[PROTOTIPE] Model dilatih pada TBX11K. Bukan alat diagnosis.` | P0 |
| L-5 | Lacak | Kaskade per kab/kota: disaring → abnormal → dites TCM → TCM+ → mulai OAT (data sintetis Supabase) | P0 |
| L-6 | Lacak | Daftar peserta tertunda > 7 hari, dengan aksi "catat tindak lanjut" (RPC Supabase) | P0 |
| L-7 | Lacak | Tampilan kader mobile-first: daftar kunjungan minggu ini | P1 |
| L-8 | Lacak | Jadwal unit minggu ini (dari D-9) | P1 |

### 5.4 Peran Lab Riset & Audit
| ID | Fitur | Prioritas |
|---|---|---|
| R-1 | Validasi CAD: ROC + zona TPP, Se/Sp + CI, kalibrasi, *decision curve*, ukuran sampel validasi lokal | P0 |
| R-2 | Register klaim interaktif (filter per label & seksi) | P0 |
| R-3 | Tabel parameter literatur (55 baris) dengan sumber | P0 |
| R-4 | Skenario model transmisi (SQ/S1–S4) vs target 2030 + sapuan CDR | P1 |
| R-5 | CEA: tabel strategi, CEAC, tornado | P1 |
| R-6 | DAG kausal + register hipotesis (Holm/FDR) | P1 |
| R-7 | Unduh JSON audit + sidik SHA-256 data (`REPRO_TB.json`) | P1 |
| R-8 | "Batasan jujur": daftar hal yang tidak boleh diklaim | P0 |

### 5.5 Jalur pilot (hanya dirancang)
| ID | Kemampuan pilot | Dokumen |
|---|---|---|
| X-1 | Login berbasis peran (Supabase Auth/OIDC Kemenkes), RLS per wilayah | 05 §6 |
| X-2 | Integrasi FHIR R4 SATUSEHAT + *bridging* SITB | 05 §7, dok. 14 §4.6 |
| X-3 | Aplikasi lapangan offline-first (PWA) + CAD edge berizin | 02 §8 |
| X-4 | Registry model + pemantauan *drift* | 02 §8, dok. 14 §4.8 |
| X-5 | DPIA, *ethical clearance*, audit log | 02 §7 |

## 6. Kebutuhan konten & kejujuran data

1. Setiap angka memiliki **label asal** yang terlihat: `DATA RESMI` · `HASIL HITUNG TIM` · `SIMULASI` · `PROTOTIPE` · `ASUMSI`.
2. Data individu **selalu sintetis**: kode peserta acak (mis. `SIM-JT-0412`), tanpa nama, NIK, atau alamat. Setiap layar yang memuatnya menampilkan pita `[SIMULASI]`.
3. Skor CAD pada data sintetis Lacak dibangkitkan dari ROC binormal **AUC 0,90** (kinerja lapangan literatur), **bukan** AUC 0,998 dari TBX11K.
4. Daftar "tidak boleh diklaim" dari register klaim ditampilkan di Lab (R-8) dan di "Tentang data" (B-5).
5. Bahasa: Indonesia. Istilah teknis diberi tooltip penjelasan (mis. TC, TCM, CAD, posterior).

## 7. Kebutuhan non-fungsional (ringkas; rinci di TRD)

| Aspek | Kebutuhan |
|---|---|
| Kinerja | LCP < 2,5 s (4G); JS awal < 300 KB gzip; ONNX dimuat malas hanya di Baca |
| Aksesibilitas | WCAG 2.2 AA: kontras ≥ 4,5:1, navigasi keyboard, peta punya alternatif tabel |
| Privasi | Unggahan citra diproses lokal; tidak ada PII; anon key Supabase hanya untuk tabel demo |
| Ketahanan | Bila Supabase tidak terjangkau, Lacak jatuh ke salinan statis (`public/data/lacak_cadangan.json`) |
| Reproduksibilitas | `npm run export-data` membangun ulang JSON dari notebook; uji paritas algoritma TS vs Python |
| Perangkat | Desktop 1280+ untuk Dinkes/Lab; 360–414 px untuk Lacak kader |

## 8. Asumsi, ketergantungan, risiko

| Item | Jenis | Mitigasi |
|---|---|---|
| Free tier Supabase (500 MB DB, jeda saat tidak aktif 7 hari) | Ketergantungan | Ping terjadwal sebelum penjurian; cadangan statis |
| Ukuran ONNX (±22 MB FP16) di jaringan juri | Risiko | Unduh malas + indikator progres; galeri prakomputasi tetap jalan tanpa ONNX |
| Penyalahgunaan RPC tulis anonim | Risiko | Tulis hanya via RPC tervalidasi, batas per sesi, pembersihan otomatis 24 jam (dok. 05 §5) |
| Angka berubah bila notebook dijalankan ulang | Risiko | JSON diekspor dengan versi dan hash; build gagal bila klaim tidak cocok (TRD §6) |
| Waktu 18 hari, dibagi dengan desain poster | Risiko | Lingkup P0 dikunci; P1/P2 dipotong lebih dulu (dok. 06) |

## 9. Kriteria penerimaan rilis demo

- [ ] Semua fitur P0 berjalan di URL Vercel publik, tanpa login.
- [ ] Ketiga peran dapat dibuka langsung dari *deep link* (`?peran=`), dan QR poster mengarah ke beranda.
- [ ] 0 angka tanpa label asal (cek manual + uji otomatis `label-coverage`).
- [ ] Uji paritas *greedy* TS = Python (selisih kasus ditemukan < 0,5%).
- [ ] Paritas ONNX vs PyTorch pada 1.800 citra val: |ΔAUC| ≤ 0,002.
- [ ] Lighthouse: Performance ≥ 85, Accessibility ≥ 95 untuk beranda.
- [ ] Supabase: RLS aktif di semua tabel; anon tidak bisa `INSERT/UPDATE/DELETE` langsung.
- [ ] Demo tetap berfungsi (mode cadangan) saat Supabase dimatikan.
