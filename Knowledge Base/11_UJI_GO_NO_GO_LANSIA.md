# 11 · Uji Go/No-Go: Platform Latihan Fungsi Lansia (Cegah Jatuh)

> Lanjutan dari [reports/Riset lansia latihan fungsi cegah jatuh.md](reports/Riset%20lansia%20latihan%20fungsi%20cegah%20jatuh.md). Format gerbang G1–G6 mengikuti § "Daftar akuisisi data, uji go/no-go 48 jam".
> Tanggal uji: 19 Desember 2026. Deadline karya 6 Januari 2027, sisa 18 hari.
> Data & kode:
> - `analysis/gonogo/ekstrak_ski_barthel.py` dan `analysis/gonogo/uji_paradoks_lansia.py`
> - `analysis/data/raw_gonogo/lansia/` (berisi `SUMBER.md`)
> - `analysis/data/processed/gonogo_lansia_provinsi_38.csv`

---

## Ringkasan vonis

**GO BERSYARAT.** Kesimpulan ini berlaku untuk tiga gerbang data (G1–G3), yang tersandung di topik SLB:
- **Gerbang data:** semuanya lolos, satu di antaranya bersyarat.
- **G4 (wawancara):** belum bisa diuji oleh AI.
- **G5:** lolos sebagian.
- **G6:** lolos tipis.

Keputusan akhir untuk berpindah dari DT-2/CC-1 bergantung pada **dua wawancara G4 dalam 48 jam** dan kesanggupan tim mengerjakan prototipe baru dalam 5–6 hari.

Tiga temuan menentukan bingkai karya. Ketiganya berasal dari data mentah dan berlabel `[HASIL HITUNG TIM]`.
1. **Pasokan terapis tidak mengikuti kebutuhan.**
   - Spearman ρ antara indeks kebutuhan lansia dan tenaga keterapian fisik per lansia = **−0,016** (P5–P95 Monte Carlo: −0,064 sampai 0,012).
   - Hal ini menjadi *hook* utama yang paling bisa dibela.
2. **Narasi "Jawa vs luar Jawa" gugur lagi.** Pola ini sama dengan topik SLB.
   - Per lansia, pasokan Jawa (53,7 per 100 ribu lansia) setara dengan luar Jawa non-Papua (51,1).
   - Porsi ketimpangan antarwilayah hanya **1,7%** dari Theil T.
   - **Sekitar 98% ketimpangan terjadi di dalam wilayah**, contohnya Jawa Timur ke-7 terendah, sedangkan DKI tertinggi.
3. **Gurun layanan di Tanah Papua nyata, tetapi kembali memukul balik solusi berbasis HP.**
   - Papua Pegunungan hanya punya 5 tenaga keterapian fisik untuk ±128 ribu lansia (**3,9 per 100 ribu lansia**, sekitar 13 kali di bawah rata-rata nasional 51,4).
   - Ketergantungan Barthel di sana 13,0%, dua kali lipat lebih dari angka nasional.
   - Bedanya dengan topik SLB, kuadran "kebutuhan tinggi, pasokan rendah" juga berisi **provinsi besar yang lebih terjangkau digital**: Jawa Timur, Sumatera Utara, Lampung, Kalimantan Barat, dan Sulawesi Tengah. Karena itu, ada wilayah pilot yang realistis.

**Koreksi penting untuk laporan riset.** Label enam baris Tanah Papua di Tabel 8.17 PDF SKI 2023 tergeser. Angka "Papua Pegunungan 14,6% tergantung" yang dikutip laporan riset dan Ghazali & Ediyono (2026) sebenarnya milik **Papua Tengah**. Nilai Papua Pegunungan yang benar adalah **13,0%**. Bukti dan cara pemulihannya ada di §1.

| # | Gerbang | Status | Bukti singkat |
|---|---|---|---|
| G1 | Barthel SKI 2023 per 38 provinsi terekstrak | **Lolos** | 38 provinsi + nasional (95,0% mandiri, cocok). CI 95% dan N tertimbang tersedia. Label Papua dikoreksi. 6 provinsi ber-N <300 sehingga CI-nya lebar |
| G2 | XLSX keterapian fisik 38 provinsi utuh | **Lolos bersyarat** | BPS memotong angka ≥1.000 di sumbernya, termasuk XLSX/CSV. Empat provinsi Jawa dipulihkan sebagai interval + kendala total nasional (Monte Carlo 20.000 draw). Peringkat provinsi stabil |
| G3 | Uji H2 (Theil per lansia) dan H1 (ρ + standarisasi umur) | **Lolos (dijalankan)**. Bingkai ditetapkan | H2: Jawa bukan yang terendah, dan ketimpangan 98% di dalam wilayah. H1: ρ −0,325, CI memuat 0, sehingga **tidak terbukti**. Standarisasi umur tidak bisa dilakukan (tidak ada data provinsi × umur) |
| G4 | Wawancara 1 fisioterapis puskesmas + 1 kader | **Belum diuji** | Butuh tim. Panduan di §4 |
| G5 | ≥4 fitur punya keluaran statistik penggerak | **Lolos sebagian** | 1 fitur berbasis data resmi, 2 berbasis aturan klinis, 3 berbasis `[SIMULASI]` |
| G6 | Analisis + mockup ≤12 hari, sisa ≥4 hari untuk A3 & buffer | **Lolos tipis** | Estimasi 13,5–14,5 dari 18 hari. Data sudah siap, sehingga lebih ringan dari topik SLB (16–17 dari 19 hari) |

---

## 1. G1 — Barthel SKI 2023 per provinsi

**Sumber.** Tabel 8.17 "Prevalensi Tingkat Ketergantungan pada Penduduk Umur ≥60 Tahun menurut Provinsi" (hlm. 313, *Laporan SKI 2023 Dalam Angka*).
- Tautan eprint BKPK mengirim 0 byte.
- PDF diambil dari tautan Google Drive yang dipasang di halaman resmi BKPK. Ukurannya identik dengan file eprint.
- Ekstraksi memakai posisi kata (`pdfplumber`). Total nasional cocok: mandiri 95,0% (94,7–95,2), N tertimbang 97.339.

**Koreksi label Tanah Papua.** Di PDF, enam baris terakhir sebelum INDONESIA berlabel PBD, Papua, Papua Selatan, Papua Tengah, Papua Pegunungan, lalu PBD lagi. Nama PBD muncul dua kali dan Papua Barat tidak muncul sama sekali. Uji cocok N tertimbang terhadap jumlah lansia BPS 2025 (rasio nasional ≈ 1:350):

| Penugasan label | Rata-rata \|log(N / N harapan)\| |
|---|---|
| 32 provinsi non-Papua (pembanding) | 0,014 (median) |
| Papua, label **tercetak** | **0,657** (meleset rata-rata ~1,9×) |
| Papua, urutan **baku SKI** (PB, PBD, Papua, PSel, PTeng, PPeg) | **0,065** |

Urutan baku dipakai. Label asli disimpan di kolom `provinsi_tercetak`. Konsekuensinya, laporan riset perlu diralat: 14,6% milik **Papua Tengah**, sedangkan Papua Pegunungan 13,0%.

**Hasil** `[HASIL HITUNG TIM]`:
- **Tertinggi:**
  - Papua Tengah 14,6% (CI 7,9–25,6)
  - Papua Pegunungan 13,0% (6,9–23,0)
  - Aceh 8,5% (7,3–9,8)
  - Papua 7,3%
  - Riau 7,2%
- **Terendah:**
  - Kepulauan Riau 1,8%
  - Papua Barat Daya 3,2%
  - Kalimantan Utara 3,6%
  - Gorontalo 3,9%
  - Bengkulu 4,0%
- **Signifikan di atas nasional** (CI bawah provinsi > CI atas nasional): Aceh, Riau, Papua Tengah, dan Papua Pegunungan.
- **N tertimbang <300** (CI lebar, beri catatan di kanvas): Kalimantan Utara, Papua, Papua Barat, Papua Barat Daya, Papua Selatan, dan Papua Tengah.
- **Rentang ekstrem** Papua Tengah vs Kepri ≈ **8×**. Angka ini sama dengan laporan riset, hanya provinsinya yang berbeda.

**Batas.** Barthel per provinsi × umur tidak ada di laporan. Tabel 8.18 hanya memuat rincian nasional menurut umur, yaitu 60–69: 3,0%, 70–79: 6,4%, dan 80+: 16,7%.

---

## 2. G2 — Pasokan tenaga keterapian fisik

**Masalah.** Tabel BPS "Jumlah Tenaga Kesehatan Menurut Provinsi, 2025" (diperbarui 24 Feb 2026) menyimpan angka sebagai teks yang terpotong di digit ribuan. Contohnya DKI "2", Jabar "2", Jateng "3", Jatim "2", dan Indonesia "17". Masalah ini sudah ada di sumbernya, dan unduhan CSV maupun XLSX ikut terpotong. Data tahun 2024 tidak tersedia. WebAPI BPS memerlukan kunci akun, sehingga tidak dipakai.

**Pemulihan.**
- 34 provinsi bernilai <1.000 dan utuh, dengan jumlah 7.916.
- Empat provinsi terpotong diperlakukan sebagai interval [k·1.000, k·1.000 + 999].
- Kendala: total nasional 17.000–17.999. Akibatnya, empat provinsi itu harus berjumlah 9.084–10.083.
- 20.000 draw diambil dengan *rejection sampling*.

**Hasil** `[HASIL HITUNG TIM]`, per 100 ribu lansia, median [P5–P95]:

| Wilayah | Pasokan per 100 ribu lansia |
|---|---|
| Jawa (6 prov) | 53,7 [51,8–54,4] |
| Luar Jawa non-Papua | 51,1 |
| **Tanah Papua** | **27,9** |
| Nasional | ≈51,4 |

- Gini (bobot lansia) **0,240** [0,221–0,262]. Theil T 0,114 [0,097–0,145].
- **Porsi antarwilayah** Jawa/luar/Papua **1,7%** [1,3–2,2%]. Porsi antar-6 pulau 2,8%.
- **Peringkat terendah:**
  1. Papua Pegunungan 3,9
  2. Papua Tengah 21,0
  3. Papua Barat Daya 26,1
  4. Gorontalo 30,0
  5. Lampung 30,2
  6. Sumatera Utara 31,9
  7. **Jawa Timur 33,4** (rentang peringkat MC: 6–16)
- **Tertinggi:**
  - DKI 169,4
  - Kalimantan Timur 105,1
  - Aceh 90,0
  - DIY 88,8

**Batas jujur.**
1. Kategori "keterapian fisik" menggabungkan fisioterapis, okupasi terapis, terapis wicara, dan akupunktur. Angka ini menjadi **batas atas** pasokan fisioterapis.
2. Penyebutnya hanya lansia, padahal terapis melayani semua umur. Ini rasio cakupan, bukan beban kerja.
3. Data nakes 2025 dan Barthel 2023 berbeda tahun.

---

## 3. G3 — Uji hipotesis paradoks

| Hipotesis | Hasil `[HASIL HITUNG TIM]` | Vonis | Dampak ke kanvas |
|---|---|---|---|
| **H2** Pasokan terpusat di Jawa | Per lansia, Jawa 53,7 ≈ luar Jawa 51,1. P(Jawa < luar Jawa) = 0,012. Theil antarwilayah 1,7% | **Gugur** | Jangan memakai bingkai pulau. Pakai "pasokan acak terhadap kebutuhan" + "gurun Papua" + "Jawa Timur: tertua ke-2 (15,45%), pasokan ke-7 terendah" |
| **H1** "Tua tapi mandiri" | ρ(% lansia, % tergantung) = −0,325 [bootstrap −0,648 s.d. 0,083], n=38. Dengan N≥300 saja: −0,280 [−0,633 s.d. 0,144]. DIY 17,83% lansia, 4,3% tergantung (nasional 5,0%) | **Tidak terbukti** (arah sesuai, CI memuat 0). Standarisasi umur tidak bisa dilakukan | Boleh tampil sebagai pengamatan DIY, bukan sebagai temuan statistik. Bias survival tetap dicatat |
| **H5** Gradien kemiskinan (provinsi) | ρ(P0, % tergantung) = 0,281 [−0,119 s.d. 0,592] | **Tidak terbukti** | Gradien ekonomi hanya dari tingkat individu SKI (kuintil, selisih tipis). Jangan dibesar-besarkan |
| **Baru** Kebutuhan vs pasokan | ρ(indeks need, pasokan per lansia) = −0,016 [−0,064 s.d. 0,012] | **Kuat dan stabil** | *Hook* utama: "pasokan terapis tidak mengikuti di mana lansia paling membutuhkan" |

**Kuadran "kebutuhan tinggi, pasokan rendah".** Indeks *need* = a·z(% lansia) + (1−a)·z(% tergantung), dengan a ∈ {0,25; 0,5; 0,75} diacak, lalu dibelah median. Provinsi yang stabil di kuadran ini pada **100% draw**:
- Jawa Timur
- Sumatera Utara
- Lampung
- Kalimantan Barat
- Sulawesi Tengah
- Papua Tengah
- Papua Pegunungan

Jawa Barat masuk pada 67% draw.

**Skala absolut sebagai bahan pilot** `[HITUNG]`. Jawa Timur punya ±6,50 juta lansia × 4,5% tergantung ≈ **293 ribu lansia tidak mandiri**. Jumlah tenaga keterapian fisiknya hanya ±2.200, padahal tenaga itu melayani semua umur.

---

## 4. G4 — Wawancara praktisi (belum dilakukan)

Gerbang ini tidak bisa diuji oleh AI. Target minimal dalam 48 jam:
- 1 fisioterapis puskesmas atau RS daerah. Utamakan Jawa Timur atau Sumatera Utara (kuadran prioritas).
- 1 kader Posyandu Lansia/ILP.
- Opsional: 1 anggota keluarga yang merawat lansia.

Pertanyaan inti (validasi **masalah**):
1. Berapa lansia yang Anda tangani per minggu, dan berapa yang seharusnya latihan rutin tetapi tidak datang? Apa sebabnya (jarak, biaya, kuota JKN 2×/minggu, tidak ada pendamping)?
2. Bila Anda memberi latihan rumah, berapa persen yang masih menjalankannya setelah 1 bulan? Bagaimana Anda tahu?
3. Apakah Anda bersedia meninjau log latihan singkat (5 menit/pasien/minggu) dari keluarga atau kader? Dalam format apa (WA, kertas, aplikasi)?
4. Apakah kader sudah melakukan tes fungsi (misalnya TUG atau duduk-berdiri)? Apa yang dicatat, dan ke mana datanya dikirim?
5. Di desa tanpa fisioterapis, siapa yang menangani lansia pascajatuh atau yang mulai sulit berjalan?
6. Angka apa yang Anda harap dimiliki Dinkes tetapi belum ada?

**Gerbang.** Jika ≥2 narasumber tidak membenarkan bahwa "latihan rumah berhenti tanpa umpan balik" **dan** fisioterapis tidak mau meninjau log, fitur log dibuang. Solusi kemudian menyempit menjadi peta prioritas + triase kader.

---

## 5. G5–G6 — Keterlacakan fitur dan kelayakan build

| Fitur | Penggerak | Status |
|---|---|---|
| Peta prioritas kab/prov untuk Dinkes | Kuadran need–supply + stabilitas Monte Carlo (§3) | ✅ `[HASIL HITUNG TIM]` dari data resmi |
| Skrining/triase di posyandu | Ambang STEADI/WFG (30s-CST, TUG) | ✅ `[ATURAN KLINIS]`. Norma AS, bukan norma Indonesia |
| Progresi latihan Otago | Tabel keputusan + persetujuan fisioterapis | ✅ `[ATURAN KLINIS]` |
| Antrean "perlu ditinjau" | EWMA/CUSUM per orang | ⚠️ `[SIMULASI]` |
| Pengingat risiko putus | Kaplan–Meier putus latihan | ⚠️ `[SIMULASI]` |
| Laporan agregat posyandu | Adherence agregat + supresi sel kecil | ⚠️ `[DESAIN]` |

Hanya satu fitur yang digerakkan statistik dari data resmi. Ini lebih baik dari topik SLB (yang setara 0–1 fitur), tetapi belum memenuhi syarat "≥4 berbasis data". Karena itu, statusnya **lolos sebagian**.

**Estimasi build (18 hari, tim 2–3 orang):**

| Pekerjaan | Hari kerja |
|---|---|
| Sisa data (tabel hidup untuk DFLE60 Sullivan; opsional fisioterapis murni dari Profil Kesehatan) | 0,5 |
| Analisis + validasi (kuadran, Theil/Lorenz, DFLE60, figur) | 2 |
| Prototipe web baru (HP pendamping/kader + dasbor fisioterapis) | 5–6 |
| Desain A3 + deskripsi | 4 |
| Buffer submisi | 2 |
| **Total** | **13,5–14,5** |

Sisa waktu 3,5–4,5 hari cukup untuk wawancara G4 dan satu putaran iterasi. Syaratnya, tim tidak sekaligus memoles DT-2/CC-1. **Lolos tipis.**

---

## 6. Keputusan & langkah berikut

1. **Dalam 48 jam: lakukan dua wawancara G4.** Inilah satu-satunya gerbang yang menentukan apakah topik ini menggantikan DT-2/CC-1.
   - **Lolos:** pindah. Mulai prototipe paling lambat 21 Des.
   - **Gagal:** tetap pada DT-2/CC-1, dan simpan temuan §2–§3 sebagai aset.
2. **Ralat laporan riset** (✅ selesai 19 Des 2026: kotak ralat di laporan + catatan riset 01).
   - "Papua Pegunungan 14,6%" → Papua Tengah 14,6%; Papua Pegunungan 13,0%.
   - Hapus bingkai Jawa vs luar Jawa (H2 gugur).
   - Turunkan H1 dan H5 menjadi pengamatan, bukan temuan.
3. **Bingkai kanvas yang lolos uji:**
   - (a) Pasokan terapis tidak mengikuti kebutuhan (ρ ≈ 0).
   - (b) Gurun layanan Papua Pegunungan (3,9 per 100 ribu lansia; 13,0% tergantung).
   - (c) Provinsi tua dengan pasokan rendah (Jawa Timur, Lampung, Sumatera Utara) sebagai wilayah pilot yang realistis secara digital.
4. **Jangan mengklaim:**
   - "Fisioterapis per lansia" (data yang ada adalah keterapian fisik gabungan, batas atas).
   - Ranking Papua tanpa catatan N kecil.
   - Kausalitas pasokan → ketergantungan.
5. **Jalankan ulang hasil:**
   - `python analysis/gonogo/uji_paradoks_lansia.py`
   - Ekstraksi ulang: `python -P analysis/gonogo/ekstrak_ski_barthel.py <pdf>`
