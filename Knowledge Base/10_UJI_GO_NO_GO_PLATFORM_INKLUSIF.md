# 10 · Uji Go/No-Go: Ide Platform Belajar Inklusif ala "Allo"

> Lanjutan dari [reports/Riset topik platform belajar inklusif.md](reports/Riset%20topik%20platform%20belajar%20inklusif.md).
> Tanggal uji: 18 Desember 2026 (deadline karya 6 Januari 2027, sisa 19 hari).
> Data & kode: `analysis/gonogo/` (scraper + uji), `analysis/data/raw_gonogo/` (data mentah + `SUMBER.md`), `analysis/data/processed/gonogo_slb_provinsi_38.csv`.

---

## Ringkasan vonis

**NO-GO sebagai topik utama.** Hanya 1 dari 6 syarat lolos penuh. Dua lolos sebagian, satu gagal, dan dua belum bisa diuji tanpa kerja manusia.

Temuan yang paling menentukan justru datang dari data mentah. Narasi "ketimpangan Jawa vs luar Jawa" dari laporan riset **tidak didukung data SLB terbaru**. Kekosongan layanan terkonsentrasi di **Tanah Papua**, wilayah dengan akses digital terendah. Artinya, solusi berupa aplikasi justru paling lemah di wilayah yang paling membutuhkannya.

| # | Syarat | Status | Bukti singkat |
|---|---|---|---|
| 1 | Data pasokan tersedia ≥34 provinsi | **Lolos sebagian** | SLB: 38 prov + 514 kab/kota, data Des 2026 ✅. Terapis wicara per provinsi: tidak ada ❌. Prevalensi rungu 38 prov: perlu PDF SKI 2023 (belum diunduh) ⏳ |
| 2 | Paradoks tajam dari data mentah | **Lolos sebagian, dengan koreksi** | Paradoks Papua kuat. Narasi Jawa–luar Jawa terbantah (luar Jawa justru lebih banyak SLB per kapita) |
| 3 | Pembeda dari Allo & Nyambung tertulis | **Lolos (di atas kertas)** | Lihat §3. Pembedanya substantif, tapi pola "anak latihan + pendamping pantau" tetap mirip |
| 4 | 1–3 wawancara praktisi | **Belum diuji** | Butuh tim menghubungi terapis wicara / guru SLB-B. Panduan di §4 |
| 5 | Setiap fitur terlacak ke hasil statistik | **Lolos sebagian** | Bisa untuk Petakan & Rujuk. Fitur Latih tidak punya dasar data Indonesia (tak ada korpus suara anak tuli) |
| 6 | Prototipe web hidup sebelum 1 Jan 2027 | **Gagal (risiko tinggi)** | Mulai dari nol, sementara DT-2/CC-1 sudah punya notebook, figur, dan prototipe jalan |

---

## 1. Syarat 1 — Ketersediaan data pasokan

### Yang berhasil diambil
**Jumlah program/layanan SLB per kab/kota (514) dan per provinsi (38).** Sumber: [referensi.data.kemendikdasmen.go.id/program/slb](https://referensi.data.kemendikdasmen.go.id/program/slb), diakses 18 Des 2026.
- Diambil dengan `analysis/gonogo/scrape_slb_kabkota.py`.
- Jumlah per kab/kota sudah dicek sama dengan total provinsi (assert lolos).
- SDLB dipakai sebagai proksi jumlah SLB. Data ini terbaru dan granular, **lebih baik** dari angka 2020/21 di laporan riset.

### Yang gagal
- **Terapis wicara per provinsi.** Tabel BPS "Jumlah Tenaga Kesehatan Menurut Provinsi, 2025" punya kolom "Keterapian Fisik". Tapi kolom itu menggabungkan fisioterapis, okupasi terapis, terapis wicara, dan akupunktur. Tampilan web BPS juga memotong angka ≥1.000 (DKI "2", Indonesia "17"). Tidak bisa dipakai tanpa unduh XLS manual, dan tetap bukan data khusus terapis wicara.
- **THT per provinsi**: hanya 2022, sebagian provinsi (PERHATI-KL).

### Yang tertunda
- **Prevalensi rungu SKI 2023, 38 provinsi.** Perlu PDF "Laporan SKI 2023 Dalam Angka" (~44 MB, [repositori BKPK](https://www.badankebijakan.kemkes.go.id/repositori/id/eprint/5539/)). Saat ini yang terverifikasi hanya 3 provinsi teratas dan angka nasional ([Databoks, 16 Jul 2024](https://databoks.katadata.co.id/en/consumer-services/statistics/66a13e9eb02df/indonesias-disability-prevalence-in-2023)):
  - Papua Pegunungan 1,1%
  - DIY 0,8%
  - Papua Tengah 0,7%
  - nasional 0,4% (usia ≥1)

**Konsekuensi.** Sisi *supply* pendidikan kuat. Sisi *supply* kesehatan lemah. Sisi *need* belum lengkap. Kuadran Need–Supply 38 provinsi baru bisa dihitung setelah PDF SKI diunduh.

---

## 2. Syarat 2 — Uji paradoks dari data mentah

Jalankan: `python -I analysis/gonogo/uji_paradoks_slb.py`. Seluruh angka di bawah berlabel `[HASIL HITUNG TIM]` dari data SLB Des 2026 × penduduk BPS 2025.

| Wilayah | Layanan SDLB | Per 1 juta penduduk | Kab/kota tanpa SLB | Pangsa SDLB vs pangsa penduduk |
|---|---|---|---|---|
| Jawa (6 prov) | 1.254 | 7,93 | 1 dari 119 | 52,1% vs 55,6% |
| Luar Jawa lain | 1.132 | **9,39** | 10 dari 353 | 47,0% vs 42,4% |
| **Tanah Papua (6 prov)** | **21** | **3,61** | **28 dari 42 (67%)** | 0,9% vs 2,0% |
| **Nasional** | **2.407** | **8,46** | **39 dari 514** | — |

**Statistik ketimpangan** (provinsi, bobot penduduk):
- Gini pasokan SDLB per kapita **0,262** (bootstrap 95%: 0,157–0,370).
- Theil T **0,139**. Porsi antarwilayah (Jawa / luar Jawa / Papua) hanya **5,7%**. Sekitar **94% ketimpangan terjadi di dalam wilayah**.
- Spearman ρ SDLB per juta vs kemiskinan P0 = **−0,244** (n = 38). Arahnya negatif (provinsi lebih miskin cenderung lebih sedikit SLB per kapita), tapi lemah.

**Rentang provinsi.**
- Terendah: Papua Pegunungan 0, Papua Barat 1,70, Lampung 3,57, Bali 3,59, Papua Selatan 3,64.
- Tertinggi: Sumatera Barat 32,29, Sulawesi Tenggara 28,55, DIY 21,16.

### Tafsir jujur
1. **Narasi Jawa vs luar Jawa gugur.** Luar Jawa (non-Papua) justru punya SLB per kapita lebih tinggi dari Jawa. Jika infografis memakai bingkai ini, juri statistika bisa membantahnya dengan data resmi yang sama.
2. **Paradoks Papua kuat dan baru.**
   - Seluruh 8 kab/kota Papua Pegunungan tidak punya satu pun layanan SLB.
   - Provinsi ini juga tercatat dengan prevalensi disabilitas rungu tertinggi nasional (1,1%, SKI 2023).
   - Dua per tiga kab/kota di Tanah Papua tidak punya SLB.
   - Ini *hook* yang tajam.
3. **Tetapi paradoks itu memukul balik solusi aplikasi.** Papua Pegunungan punya:
   - IMDI 2025 31,11 (Jawa Barat 52,05)
   - kemiskinan 30,03%
   - IPM 54,91 (data tim DT-2: `dt2_provinsi_38_des2025_master.csv`)

   Wilayah dengan kesenjangan layanan terbesar adalah wilayah dengan akses digital terendah. Aplikasi belajar di HP adalah intervensi yang paling sulit sampai ke sana. Juri hampir pasti menanyakan ini.
4. **Ketimpangan di dalam provinsi dominan (94%).** Cerita yang benar ada di level kab/kota, misalnya:
   - Kab. Bogor (populasi >5 juta) hanya 6 SDLB, setara Kota Sukabumi 4.
   - Sumut punya 6 kab tanpa SLB, termasuk Nias, Nias Selatan, Nias Utara, dan Samosir.

   Analisis yang benar butuh populasi anak per kab/kota, dan data itu belum ada di repo.
5. **Batas proksi.** SDLB adalah jumlah layanan, bukan daya tampung atau mutu. Data tidak membedakan SLB-B (tunarungu). Sumbar tinggi karena banyak SLB swasta kecil.

---

## 3. Syarat 3 — Pembeda dari Allo dan Nyambung

| Dimensi | Allo (UINIC 8.0, publik 19 Nov 2026) | Nyambung (IFest 2026, zona terlarang) | Usulan kita |
|---|---|---|---|
| Titik awal | Desain UI | Kebutuhan komunikasi anak autis nonverbal | **Peta ketimpangan layanan** (SLB 514 kab/kota + prevalensi SKI) |
| Pengguna utama | Anak + orang tua/guru | Anak + orang tua + terapis | **ULD pendidikan kab/kota** sebagai pemilik dasbor; keluarga & GPK sebagai pelaksana |
| Fungsi hero | Latihan vokal bergamifikasi | Papan AAC offline | **Rujuk & pantau**: menemukan anak di wilayah tanpa layanan, menautkannya ke layanan terdekat/tele-sesi, dan mengukur progres |
| Sikap bahasa | Vokal saja | AAC simbol | **Bilingual**: BISINDO + latihan suara opsional |
| Data | Tidak ada | Log penggunaan | **Menghasilkan indikator habilitasi kab/kota** yang belum ada di statistik resmi |

**Larangan visual:**
- maskot hewan
- peta petualangan berunit
- pohon progres
- nama mode "Lihat/Rasakan Suara"
- ID bergaya "ALLO-xxxx"

**Catatan jujur.** Pembeda ini kuat di atas kertas. Tapi bila komponen "latihan di rumah + pendamping memantau" ditampilkan di mockup, juri yang pernah melihat Allo atau Nyambung tetap akan melihat kemiripan pola. Risiko orisinalitas berkurang, tapi tidak hilang.

---

## 4. Syarat 4 — Wawancara praktisi (belum dilakukan)

Ini tidak bisa diuji oleh AI. Target minimal sebelum keputusan final:
- 1 terapis wicara (IKATWI / RS daerah)
- 1 guru SLB-B
- opsional 1 orang tua anak tuli atau perwakilan komunitas Tuli (Gerkatin)

Pertanyaan inti (validasi **masalah**, bukan solusi):
1. Berapa anak tuli yang Anda tangani, dan berapa yang menunggu atau tidak terlayani? Dari mana mereka datang (jarak/biaya)?
2. Di antara sesi terapi, apa yang benar-benar dilakukan keluarga di rumah? Apa yang membuat latihan rumah gagal?
3. Bagaimana Anda mengukur kemajuan anak hari ini? Apakah ada data yang dikirim ke dinas/ULD?
4. Di wilayah tanpa SLB/terapis, ke mana anak tuli biasanya berakhir (sekolah umum, di rumah, tidak sekolah)?
5. Bagaimana sikap Anda terhadap latihan bicara vs BISINDO? Apa yang dikhawatirkan komunitas Tuli?
6. Jika ada satu angka yang Anda harap tersedia untuk pemerintah daerah, angka apa itu?

**Gate:** bila ≥2 narasumber tidak mengonfirmasi bahwa "latihan rumah tanpa umpan balik" adalah hambatan nyata, komponen Latih dibuang.

---

## 5. Syarat 5–6 — Keterlacakan fitur & kelayakan build

| Alur | Fitur | Hasil statistik penggeraknya | Status data |
|---|---|---|---|
| Petakan | Peta prioritas kab/kota | SLB 514 kab/kota (✅) × prevalensi SKI 38 prov (⏳) × populasi anak kab/kota (❌ belum ada) | Sebagian |
| Latih | Umpan balik suara (intensitas, F0, durasi) | Tidak ada data Indonesia; hanya dapat disimulasikan | ❌ `[SIMULASI]` |
| Pantau | Kurva progres + EWMA | Data sintetis | ❌ `[SIMULASI]` |
| Rujuk | Layanan terdekat | Titik SLB per kab/kota (✅); THT/terapis (❌) | Sebagian |

**Estimasi build (19 hari tersisa, tim 2–3 orang):**

| Pekerjaan | Hari kerja |
|---|---|
| Lengkapi data (SKI PDF, populasi anak kab/kota) | 2 |
| Analisis + validasi | 3 |
| Prototipe web baru | 5–6 |
| Desain A3 + deskripsi | 4 |
| Buffer submisi | 2 |
| **Total** | **16–17** |

Ini memakan hampir seluruh sisa waktu, tanpa ruang untuk wawancara atau iterasi. DT-2 dan CC-1 sudah punya notebook end-to-end, 12 figur, claims register, dan prototipe `prototype/` yang jalan. **Syarat 6 dinilai gagal secara risiko.**

---

## 6. Keputusan & langkah berikut

1. **Tetap pada DT-2 atau CC-1** sebagai karya utama.
2. **Simpan temuan SLB sebagai aset cadangan.** Temuan "39 kab/kota tanpa SLB, 28 di Tanah Papua; ketimpangan 94% di dalam wilayah" valid, segar (Des 2026), dan sudah reproducible. Cocok untuk:
   - lomba lain bersubtema Social Inequality dengan waktu lebih panjang, atau
   - topik ANAVA tahun depan.
3. **Bila tim tetap ingin mengejar ide ini**, syarat minimum dalam 48 jam:
   - Unduh PDF SKI 2023 (~44 MB) dan ekstrak tabel prevalensi rungu 38 provinsi.
   - Lakukan 2 wawancara (§4).
   - Ubah bingkai dari "Jawa vs luar Jawa" menjadi "gurun layanan Tanah Papua + ketimpangan dalam provinsi".
   - Ubah solusi dari aplikasi latihan menjadi **alat rujuk & pemantauan untuk ULD/GPK** yang bisa berjalan offline atau lewat kader, bukan HP anak.
