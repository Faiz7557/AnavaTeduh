# 03 · Design Brief — TEMU-TB

> Seri dokumen: [01 PRD](01_PRD.md) · [02 TRD](02_TRD.md) · **03 Design Brief** · [04 App Flow](04_App_Flow.md) · [05 Backend Schema](05_Backend_Schema.md) · [06 Implementation Plan](06_Implementation_Plan.md)
> Keputusan: **memakai ulang brand-kit dan design system Teduh** (`prototype/src/index.css`, `prototype/src/components/ui/`, `prototype/brand-kit/`), lalu memetakan ulang maknanya untuk TB.

---

## 1. Inti kreatif

**Gagasan:** *"Yang tak terhitung menjadi terlihat."* Setiap layar bergerak dari **siluet** (kasus hilang, ketidakpastian) menuju **sosok utuh** (kasus ditemukan dan diobati). Visualnya klinis dan tenang, tetapi tetap hangat. Ini alat kerja Dinkes, bukan iklan.

**Tiga kata kunci:** Jernih · Jujur · Bergerak-ke-aksi.

**Kesinambungan dengan poster:** Hook, angka, dan istilah (Petakan, Prioritaskan, Jadwalkan, Baca, Lacak, Lapor; T·E·M·U) sama dengan kanvas A3, sehingga juri yang memindai QR langsung mengenali ceritanya.

## 2. Audiens & konteks pakai

| Peran | Konteks | Implikasi desain |
|---|---|---|
| Juri (semua peran) | Membuka dari QR, 2–5 menit, ponsel atau laptop | Beranda harus menjelaskan diri dalam 10 detik; peran bisa dicoba tanpa penjelasan |
| Dinkes | Rapat bulanan, layar laptop/proyektor | Kepadatan informasi sedang-tinggi; peta + panel; angka besar dengan label asal |
| Lapangan | Di unit keliling/puskesmas, ponsel, cahaya terang, sinyal lemah | Sentuhan besar (≥ 44 px), kontras tinggi, satu keputusan per layar |
| Lab Riset & Audit | Pemeriksaan teliti, desktop | Tabel lengkap, grafik ilmiah, tautan ke sumber |

## 3. Sistem visual (dipakai ulang dari Teduh)

### 3.1 Warna — token dasar (tidak diubah)

| Token Teduh | Hex | Peran di TEMU-TB |
|---|---|---|
| `--foreground` / lagoon | `#063b4d` | Teks utama, peta batas, label `DATA RESMI` |
| `--primary` / tropical-teal | `#0a8f9d` | **Ditemukan / diobati**, aksi utama, label `HASIL HITUNG TIM` |
| turquoise | `#4cc6c3` | Aksen sekunder, posterior Bayes |
| seafoam | `#a6e3e0` | Latar sorotan, interval kepercayaan |
| blush-sand | `#f6b7b4` | Ujung bawah skala "hilang" |
| terracotta | `#e38f7a` | Skala "hilang" tengah |
| coral-heat | `#c65a4b` | **Hilang / celah penemuan**, peringatan |
| bougainvillea | `#b8227b` | Ekstrem (Papua Pegunungan), label `PROTOTIPE`, *destructive* |
| mango | `#d98a3a` | **Celah pelaporan**, label `SIMULASI` |
| canopy | `#6b8f3d` | Status "tuntas/sembuh" di kaskade |
| `--background` | `#f7faf9` | Latar halaman |
| `--muted-foreground` | `#466873` | Teks sekunder, label `ASUMSI` |

### 3.2 Makna warna khusus TB

| Makna | Skala / warna |
|---|---|
| Porsi kasus hilang (peta) | Sekuensial 5 kelas: `#f6b7b4 → #e38f7a → #c65a4b → #a8324a → #b8227b` (0–10, 10–20, 20–35, 35–50, > 50%) |
| Tipe celah | Penemuan `#c65a4b` · Pelaporan `#d98a3a` · Memadai `#0a8f9d` |
| TC vs target 90% | Garis target lagoon putus-putus; di atas target teal, di bawah coral |
| Kaskade Lacak | Disaring lagoon → Abnormal coral → Dites TCM mango → TCM+ bougainvillea → Mulai OAT teal → Tuntas canopy |
| Ketidakpastian | Interval/CrI sebagai pita seafoam 40% opasitas; titik median solid |

**Aturan kontras:** teal, mango, dan coral **tidak dipakai untuk teks kecil** di atas latar putih karena kontrasnya < 4,5:1. Teks selalu lagoon atau putih di atas blok warna gelap. Warna tidak pernah menjadi satu-satunya pembawa makna: selalu ada ikon, pola arsir, atau teks.

### 3.3 Tipografi (dari Teduh)

| Peran | Font | Pemakaian |
|---|---|---|
| Display | Outfit 600–700 | Judul halaman, angka KPI besar |
| Teks | Plus Jakarta Sans 400–600 | Isi, label, tombol |
| Angka & kode | JetBrains Mono, `tabular-nums` | Tabel, skor CAD, kode peserta `SIM-JT-0412` |

Skala: 12 / 14 / 16 (dasar) / 20 / 24 / 32 / 48. Angka KPI 48 di desktop, 32 di ponsel.

### 3.4 Bentuk, ruang, elevasi

- Radius `--radius: 0.9rem` untuk kartu; *chip* 999px.
- Grid 12 kolom desktop (maks 1280 px), 4 kolom ponsel; jarak dasar 4 px (4/8/12/16/24/32/48).
- Elevasi rendah: border `#d5e6e5` + bayangan halus pada hover saja.
- Latar `bg-tropical-mist` dari Teduh hanya di beranda.

### 3.5 Identitas TEMU-TB

- **Wordmark "TEMU-TB"**: Outfit 700, lagoon. Tanda hubung diganti titik teal kecil (motif "titik yang ditemukan").
- **Simbol:** lingkaran siluet setengah transparan yang tersapu "pancaran" teal diagonal (pemindai rontgen). Simbol ini digambar ulang dalam gaya garis brand-kit Teduh, tanpa memakai logo Teduh.
- **Akrostik T·E·M·U** (Telusuri, Evaluasi, Mobilisasi, Ukur) dipakai sebagai stepper di beranda, sama dengan poster.

### 3.6 Ikonografi & citra

- Ikon: lucide-react, garis 1,75 px. Pemetaan: Petakan `map`, Prioritaskan `list-ordered`, Jadwalkan `truck`, Baca `scan-line`, Lacak `route`, Lapor `file-check`, Lab `flask-conical`.
- Ilustrasi manusia: siluet datar seperti poster 05 (humanist). **Tidak ada foto pasien.**
- Citra rontgen hanya dari TBX11K, dengan atribusi "TBX11K, CC BY 4.0, Liu dkk. 2020" di bawah setiap citra.

## 4. Komponen kunci

| Komponen | Sumber | Spesifikasi |
|---|---|---|
| `LabelAsal` | Baru | *Chip* kecil di samping angka: `DATA RESMI` (lagoon), `HASIL HITUNG TIM` (teal gelap `#086f7a`), `SIMULASI` (latar mango 15% + teks `#7a4a14`), `PROTOTIPE` (latar bougainvillea 12% + teks `#8a1a5c`), `ASUMSI` (abu). Klik → popover sumber + seksi notebook |
| `PitaSimulasi` | Baru | Pita diagonal di pojok kartu yang memuat data sintetis: "SIMULASI — data fiktif" |
| `MetricTile` | Teduh `metric-tile.tsx` | Tambah *slot* label asal dan rentang (lo–hi) |
| `Peta38` | Adaptasi `TeduhMap` | d3-geo SVG, legenda kelas, *toggle* lapisan, tabel alternatif (aksesibilitas) |
| `PanelProvinsi` | Baru | *Sheet* kanan (desktop) / *drawer* bawah (ponsel) |
| `CaterpillarCrI` | Baru (ECharts) | Titik posterior + pita CrI + penanda TC mentah |
| `PenggeserParameter` | Teduh `slider.tsx` | Nilai + satuan + label `[ASUMSI]` |
| `KartuAlokasi` | Baru | Batang hari-unit per kab + perbandingan tiga strategi + biaya per kasus |
| `PenampilCAD` | Baru | Citra + overlay peta panas (opasitas dapat diatur) + skor meter + keputusan + disclaimer |
| `KaskadeBar` | Baru (ECharts) | Corong 6 tahap dengan persentase konversi antartahap |
| `DaftarTindakLanjut` | Baru | Baris peserta: kode, hari tertunda, tahap; tombol "Catat" |
| `TabelKlaim` | Adaptasi Teduh audit | Filter label/seksi, cari, salin |
| `BannerCadangan` | Baru | "Mode cadangan: data lapangan dibaca dari salinan statis" |

## 5. Pedoman grafik (ECharts)

1. Satu pesan per grafik; judul berbentuk kalimat temuan, misalnya "Klaten menemukan 30% kasus, terendah di Jawa Tengah".
2. Tema ECharts `temu` disusun dari token §3. Teks sumbu `#466873` 12 px; grid `#e3eeed`; tanpa bayangan 3D.
3. Interval selalu tampil bila ada. Label `[SIMULASI]` di subjudul grafik model.
4. Tooltip memuat nilai, interval, label asal, dan sumber.
5. `aria-label` grafik berisi ringkasan temuan; tabel data tersembunyi tersedia untuk pembaca layar.
6. Tidak ada grafik pai. Untuk komposisi gunakan batang bertumpuk 100%.

## 6. Pola layar per peran

| Peran | Kerangka |
|---|---|
| Beranda | Hero (siluet → pancaran), 4 KPI, strip "Jalan ke 2030", 3 kartu peran, T·E·M·U stepper, panel "Tentang data" |
| Dinkes | Bilah atas (logo, pemilih peran, tombol "Tentang data") + tab modul horizontal. Petakan: peta 8/12 + panel 4/12. Prioritaskan: tabel/caterpillar + funnel. Jadwalkan: penggeser kiri 4/12 + hasil 8/12. Lapor: rasio 34 provinsi + alur *bridging* |
| Lapangan | Desktop: 2 kolom. Ponsel: tab bawah (Baca · Lacak · Jadwal). Satu kartu keputusan per layar di ponsel |
| Lab | Navigasi samping (Validasi · Klaim · Parameter · Skenario · CEA · Kausal · Unduh), konten dokumen-panjang |

## 7. Suara & mikrokopi

- Bahasa Indonesia baku tetapi ramah; kalimat ≤ 20 kata; angka lebih dulu.
- Tidak melebih-lebihkan. Hindari "AI mendiagnosis"; gunakan "AI membantu memilih siapa yang dites TCM".

| Situasi | Teks |
|---|---|
| Hero | "Setiap tahun, ±241 ribu orang dengan TB tidak tercatat. Temukan mereka di tempat yang tepat." |
| Disclaimer CAD | "Model dilatih pada dataset TBX11K. Ini prototipe, bukan alat diagnosis." |
| Data sintetis | "Data peserta di layar ini fiktif dan dibangkitkan dari parameter simulasi." |
| Hasil alokasi | "Dengan 4 unit × 220 hari, alokasi optimal menemukan ±1.198 kasus, 2,4× lebih banyak daripada alokasi menurut jumlah penduduk." |
| Unggah citra | "Citra Anda diproses di perangkat ini dan tidak dikirim ke server." |
| Kosong (Lacak) | "Belum ada peserta tertunda di kab/kota ini." |
| Galat jaringan | "Data lapangan tidak bisa dimuat. Kami menampilkan salinan statis." |

## 8. Gerak

- Durasi 150–250 ms, *ease-out*. Transisi peta antar-lapisan dengan *crossfade* 200 ms.
- Hero: siluet memudar menjadi sosok saat "pancaran" melintas (sekali, ±1,2 s). Dinonaktifkan oleh `prefers-reduced-motion`.
- Tidak ada animasi pada angka yang sedang dibaca (hindari *count-up* panjang; maks. 600 ms sekali).

## 9. Aksesibilitas (WCAG 2.2 AA)

- Kontras teks ≥ 4,5:1; elemen grafis ≥ 3:1.
- Semua interaksi bisa lewat keyboard; fokus terlihat (cincin teal 2 px + offset).
- Peta dan grafik punya tabel alternatif; *toggle* lapisan berupa `radiogroup`.
- Target sentuh ≥ 44×44 px di Lapangan.
- Bahasa halaman `lang="id"`; singkatan diberi `<abbr title>` (TC, TSR, TCM, CAD, OAT).

## 10. Yang harus dan tidak boleh

| Lakukan | Hindari |
|---|---|
| Tampilkan interval dan label asal | Angka tunggal tanpa ketidakpastian untuk keluaran model |
| Gunakan istilah poster yang sama | Istilah baru yang tidak ada di poster |
| Sebut keterbatasan di tempat angka muncul | Menyembunyikan keterbatasan di halaman terpisah saja |
| Siluet manusia netral | Foto pasien, warna "menakutkan" berlebihan, stigma |
| Satu aksi utama per kartu | Banyak tombol primer berdampingan |

## 11. Deliverable desain

1. Token CSS `prototype-tb/src/index.css` (salin Teduh + token semantik TB di §3.2).
2. Tema ECharts `src/lib/echarts-tema.ts`.
3. Wordmark & simbol SVG `public/brand/temu-tb-*.svg`.
4. Wireframe 7 layar kunci: Beranda, Petakan, Prioritaskan, Jadwalkan, Baca, Lacak (ponsel), Validasi CAD. Boleh langsung sebagai kode dengan data asli.
5. Checklist QA visual: kontras, label asal, responsif 360/768/1280.
