# 13 · Uji Go/No-Go: TB "Kasus Hilang" + Triase Rontgen AI

> Lanjutan dari [12_TOPIK_URGENSI_TERTINGGI_SOLUSI_DIGITAL_AI.md](12_TOPIK_URGENSI_TERTINGGI_SOLUSI_DIGITAL_AI.md) §4.
> Tanggal uji: 19 Desember 2026 (deadline karya 6 Januari 2027, sisa 18 hari).
> Data & kode: `analysis/gonogo/uji_paradoks_tb.py`, `analysis/data/raw_gonogo/tb/` (berisi `SUMBER.md`), `analysis/data/processed/gonogo_tb_provinsi_38.csv`.
> Jalankan ulang: `py -P -X utf8 analysis/gonogo/uji_paradoks_tb.py`. Semua angka berlabel `[HASIL HITUNG TIM]` kecuali disebut lain.

---

## Ringkasan vonis

**GO BERSYARAT.** Empat dari enam gerbang lolos (G1, G3, G4, G6 bersyarat). G2 lolos sebagian. G5 (wawancara) belum bisa diuji tanpa tim.

Temuan paling penting dari data mentah: **kasus TB yang hilang bukan cerita kemiskinan.** Cakupan penemuan (TC) per provinsi hampir tidak berkorelasi dengan kemiskinan (ρ = −0,12) maupun IPM (ρ = −0,03). Provinsi kaya seperti Kepulauan Riau (IPM 80,5) dan Kalimantan Timur (IPM 79,4) justru termasuk lima terendah. Artinya, celahnya ada di **sistem deteksi**. Itulah titik yang diserang triase rontgen AI.

| # | Gerbang | Status | Bukti singkat |
|---|---|---|---|
| G1 | Notifikasi/TC 38 provinsi terunduh | **Lolos** | BPS 2024 dan 2025, 38 prov, TC + keberhasilan pengobatan (TSR) |
| G2 | Estimasi insidensi subnasional | **Lolos sebagian** | Estimasi absolut per provinsi hanya untuk 2022 (34 prov). Empat provinsi punya TC > 100%, jadi estimasi subnasional rapuh |
| G3 | Uji paradoks | **Lolos** | Tiga paradoks kuat (lihat §3). Bingkai "Jawa vs luar Jawa" kali ini didukung data, tetapi dengan catatan penyebut |
| G4 | Dataset rontgen berlisensi | **Lolos** | TBX11K, CC BY 4.0 ([halaman resmi](https://mmcheng.net/tb/)) |
| G5 | Wawancara praktisi | **Belum diuji** | Panduan di §5 |
| G6 | Build ≤12 hari kerja | **Lolos bersyarat** | Perkiraan 12–13 hari kerja (§6). Ketat, tetapi analisis inti sudah jalan |

---

## 1. G1 — Data cakupan penemuan per provinsi

**Sumber:** tabel BPS "Kasus Penyakit Menurut Provinsi dan Jenis Penyakit" 2024 dan 2025. Kolom "Angka Penemuan TBC" adalah treatment coverage (kasus ternotifikasi ÷ estimasi insidensi). Kolom "Angka Keberhasilan Pengobatan TBC" adalah TSR.

- TC nasional **79%** (2024 dan 2025). TSR nasional **85%** (2025).
- Hanya **2 dari 38 provinsi** mencapai target 90%: Banten (112%) dan Jawa Barat (97%). Ini cocok dengan laporan GoodStats yang mengutip Profil Kesehatan 2025.
- TC 2025 terendah: **Papua Pegunungan 41**, Bengkulu 48, Kepulauan Riau 50, Kalimantan Timur 52, Papua 58, NTB 60.
- Peringkat sangat stabil antartahun: ρ(TC 2024, TC 2025) = **+0,95**.

Bonus: tabel BPS yang sama memuat HIV, kusta, malaria, dan DBD per provinsi. Data ini berguna untuk topik cadangan DBD.

---

## 2. G2 — Estimasi insidensi subnasional

**Yang berhasil:** Profil Kesehatan 2023, Lampiran 56.a (data **2022**, 34 provinsi) memuat notifikasi, CNR, estimasi insidensi, dan TC per provinsi. Hasil ekstraksi dicek: jumlah provinsi sama dengan baris nasional.
- Nasional 2022: notifikasi **724.309**, estimasi **969.000** (cocok dengan angka WHO untuk 2022), TC **74,7%**.
- Kasus hilang absolut terbesar 2022: **Sumatera Utara 31.681**, Jawa Timur 29.213, Riau 18.245, Sumatera Selatan 17.330, Lampung 15.588, Jawa Tengah 15.444.

**Yang rapuh:**
- Empat provinsi punya TC > 100% pada 2022: **Jawa Barat 124,5**, Banten 111,1, Gorontalo 101,5, DKI 100,5. Pada 2025, Banten masih 112. Artinya estimasi di provinsi itu lebih kecil dari kasus yang dilaporkan. Penyebabnya bisa estimasi yang salah alokasi, pasien lintas provinsi (DKI–Jabar–Banten), atau overdiagnosis tanpa konfirmasi bakteriologis (peringatan WHO).
- Jumlah celah per provinsi 2022 (285.577, provinsi TC>100 dinolkan) lebih besar dari celah nasional (244.691). Selisih ini adalah ukuran salah alokasi estimasi antarprovinsi.
- Estimasi absolut per provinsi untuk 2024/2025 **tidak ditemukan**. Pola URL Profil Kesehatan 2024/2025 menghasilkan 404. Lonjakan Jawa Barat dari TC 124,5 (2022) ke 96–97 (2024–2025) menunjukkan estimasinya sudah dirombak, jadi angka 2022 dan 2025 **tidak boleh dicampur**.

**Konsekuensi untuk kanvas:** peta utama memakai **porsi hilang (100 − TC) 2025**, bukan jumlah absolut. Jumlah absolut 2022 boleh dipakai sebagai panel pendukung berlabel tahun. Kerapuhan estimasi subnasional diangkat terbuka sebagai temuan, bukan disembunyikan.

---

## 3. G3 — Uji paradoks

| # | Hipotesis | Hasil `[HASIL HITUNG TIM]` | Vonis | Dampak ke kanvas |
|---|---|---|---|---|
| H1 | Kasus hilang terkonsentrasi di luar Jawa | TC tertimbang penduduk: Jawa **88,5**, luar Jawa lain **68,0**, Tanah Papua **65,1**. Komponen antarwilayah = **46%** Theil porsi hilang | **Didukung, dengan catatan** | Kali ini bingkai wilayah berdiri, berbeda dengan topik SLB. Catatan: TC Jawa ikut terangkat oleh Jabar/Banten yang penyebutnya rapuh. Wajib disebut |
| H2 | Kasus hilang mengikuti kemiskinan | ρ(TC, P0) = **−0,12** (boot −0,46..+0,24); ρ(TC, IPM) = **−0,03** | **Gugur** | Ini justru hook utama: "TB hilang bukan karena miskin, tetapi karena tidak dicari" |
| H3 | Provinsi yang menemukan lebih banyak juga mengobati lebih baik | ρ(TC, TSR) = **−0,00** | **Gugur** | Penemuan dan pengobatan adalah dua masalah terpisah. Fokus platform: penemuan |
| H4 | Peringkat stabil (bukan noise satu tahun) | ρ(TC 2024, TC 2025) = **+0,95** | **Didukung** | Peta prioritas bisa dibela |
| H5 | Celah terbesar ada di wilayah yang paling sulit dijangkau aplikasi | Papua Pegunungan: TC 41, TSR 56, P0 30,0, IPM 54,9. Tetapi Kepri, Kaltim, Babel, Sumbar (IPM ≥75) juga di bawah 65 | **Sebagian** | Dua cluster: "terpencil-miskin" (Papua Pegunungan) dan "kaya-tapi-hilang" (Kepri, Kaltim). Solusi rontgen keliling tidak bergantung pada HP pasien, jadi tidak jatuh ke jebakan topik SLB |

**Tiga hook yang lolos uji:**
1. **"Kaya tapi hilang":** Kepulauan Riau (IPM 80,5) menemukan hanya 50% kasus TB, sedangkan Banten 112%.
2. **"Sumatra, bukan Papua, menyumbang kasus hilang terbanyak":** lima dari enam provinsi dengan kasus hilang absolut terbesar 2022 ada di Sumatra atau Jawa. Papua punya porsi hilang tinggi tetapi jumlah absolutnya kecil.
3. **"Dua celah di Papua Pegunungan":** hanya 41% kasus ditemukan, dan dari yang ditemukan hanya 56% berhasil diobati.

**Batas analisis:** n = 38 provinsi adalah populasi, bukan sampel, jadi bootstrap hanya indikatif. Semua korelasi bersifat ekologis. IMDI hanya tersedia 7 provinsi di master DT-2, jadi akses digital belum diuji langsung.

---

## 4. G4 — Dataset rontgen untuk demo

| Dataset | Isi | Lisensi | Status |
|---|---|---|---|
| **TBX11K** (Nankai) | ±11 ribu rontgen dada, label TB + kotak lesi | **CC BY 4.0** ([mmcheng.net/tb](https://mmcheng.net/tb/)) | Dipakai. Wajib sitasi Liu dkk. CVPR 2020 |
| Shenzhen + Montgomery (NLM) | 662 + 138 citra | Tidak ditemukan teks lisensi eksplisit | Hanya untuk validasi eksternal, setelah syaratnya dicek |
| TB Chest X-ray Database (Rahman dkk., Kaggle/IEEE DataPort) | 3.500 TB + 3.500 normal | Hanya permintaan atribusi | Jangan dipakai sampai lisensi jelas |

**Aturan klaim:** akurasi model tim pada dataset luar negeri **bukan** bukti kinerja di Indonesia. Klaim kinerja CAD di pitch mengutip rekomendasi WHO dan studi CAD4TB Indonesia, bukan model tim.

---

## 5. G5 — Wawancara (belum dilakukan)

Target minimum sebelum keputusan final:
- 1 pengelola program TB puskesmas atau Dinkes kab/kota
- 1 radiografer atau dokter yang membaca rontgen skrining (idealnya pernah ikut skrining dengan rontgen portabel)

Pertanyaan inti (validasi **masalah**):
1. Saat skrining aktif, langkah mana yang paling lambat: mengumpulkan orang, rontgen, membaca rontgen, atau tes dahak/TCM?
2. Berapa lama hasil bacaan rontgen sampai ke peserta? Berapa yang hilang sebelum tes lanjutan?
3. Bagaimana lokasi skrining dipilih hari ini? Apakah ada data yang dipakai?
4. Pernahkah memakai CAD (CAD4TB, qXR, atau lainnya)? Apa hambatannya?
5. Mengapa menurut Anda TC di wilayah Anda di bawah target?

**Gerbang:** bila ≥2 narasumber menyebut membaca rontgen **bukan** hambatan, fitur CAD diturunkan jadi pelengkap dan fokus pindah ke **optimasi lokasi + pelacakan tindak lanjut**.

---

## 6. G6 — Keterlacakan fitur & kelayakan build

| Alur | Fitur | Keluaran statistik penggerak | Status data |
|---|---|---|---|
| Petakan | Peta porsi kasus hilang 38 prov | TC BPS 2024–2025, Theil, stabilitas peringkat | ✅ |
| Prioritaskan | Skor prioritas kab/kota | TC + kepadatan + faktor risiko (DM SKI 2023) + Monte Carlo bobot | ⚠️ Kab/kota perlu Profil Kesehatan provinsi (tambal sulam) |
| Jadwalkan | Rute rontgen keliling | Location-allocation: maksimalkan perkiraan kasus ditemukan per hari | ⚠️ Lokasi unit dan kapasitas: `[ASUMSI]` |
| Baca | Triase CAD | Model demo di TBX11K + ambang sensitivitas | ✅ data latih ada. `[PROTOTIPE]` |
| Lacak | Tindak lanjut sampai tes dahak/TCM | Kaplan–Meier "hilang sebelum tes" | ❌ `[SIMULASI]` |

**Perkiraan build (sisa 18 hari, tim 2–3 orang):**

| Pekerjaan | Hari kerja |
|---|---|
| Lengkapi data (kab/kota 1–2 provinsi pilot, DM SKI 2023) | 2 |
| Analisis (sebagian besar sudah jalan) + validasi | 2 |
| Demo CAD (fine-tune model kecil di TBX11K, GPU Colab/Kaggle) | 2–3 |
| Dasbor peta + rute (pakai ulang kerangka `prototype/`) | 3 |
| Desain A3 + deskripsi | 3 |
| **Total** | **12–13**, sisa ±5 hari buffer |

---

## 7. Perbandingan cepat dengan topik lansia (GO BERSYARAT juga)

| Aspek | Lansia | TB |
|---|---|---|
| Urgensi | Tinggi (34 juta lansia, ketergantungan 80+) | **Lebih tinggi** (±134 ribu kematian/tahun; celah notifikasi terbesar dunia) |
| Peran AI | Lemah (pose estimation belum tervalidasi) | **Kuat** (CAD direkomendasikan WHO) |
| Data need 38 prov | Barthel SKI 2023 | TC BPS 2024–2025 |
| Kerapuhan data | Pasokan "keterapian fisik" gabungan | Penyebut estimasi subnasional rapuh |
| Orisinalitas | Lebih tinggi | **Lebih rendah** (TBScreen.AI UGM sudah ada); pembeda harus dari lapisan statistik |
| Jebakan "Papua + aplikasi" | Ada | **Hindari**: rontgen keliling tidak butuh HP pasien |

---

## 8. Langkah berikut (urut)

1. Tim memilih antara lansia dan TB. Kriterianya: lebih penting **urgensi + AI terbukti** (TB) atau **orisinalitas** (lansia).
2. Bila TB: lakukan 2 wawancara G5 dalam 48 jam.
3. Ekstrak dari PDF SKI 2023 yang sudah ada di `raw_gonogo/lansia/`: **Tabel 6.14 (hal. 214 PDF) prevalensi TBC paru berdasarkan diagnosis dokter per provinsi, dengan 95% CI**. Tabel ini memberi pembanding independen untuk penyebut Kemenkes. Tabel DM berbasis gula darah per provinsi belum ditemukan lewat pemindaian judul halaman, jadi perlu dicari manual.
4. Ambil notifikasi TB per kab/kota untuk 1–2 provinsi pilot (kandidat: Kepulauan Riau untuk cluster "kaya-tapi-hilang", Sumatera Utara untuk kasus hilang absolut terbesar).
5. Cari Profil Kesehatan 2024/2025 versi lengkap untuk estimasi absolut terbaru.

6. **Selesai 19 Des 2026:** kurasi lanjutan (proyeksi 2030, SAE, PAF, model transmisi, CEA, validasi CAD, DAG, register hipotesis, arsitektur, user, stakeholder, implementasi) ada di [14_KURASI_LANJUTAN_TB.md](14_KURASI_LANJUTAN_TB.md).
