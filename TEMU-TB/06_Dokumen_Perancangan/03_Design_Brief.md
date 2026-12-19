# 03 · Design Brief — TEMU-TB (Versi 2.0: Warm Pulmonology Editorial)

> Seri dokumen: [01 PRD](01_PRD.md) · [02 TRD](02_TRD.md) · **03 Design Brief (v2.0)** · [04 App Flow](04_App_Flow.md) · [05 Backend Schema](05_Backend_Schema.md) · [06 Implementation Plan](06_Implementation_Plan.md)
> Keputusan v2.0: **Rombakan total identitas visual TEMU·TB** meninggalkan sistem warna lama *Teduh* menuju bahasa desain independen **Warm Clinical Editorial & 3D Translucent Pulmonology** (Alabaster Blush Cream, Coral-Rose Gradient, Deep Wine/Oxblood, dan Warm Clinical Harmony colorblind-safe), seluruh pasangan warna terverifikasi matematis **WCAG 2.2 AA/AAA** & **APCA**.

---

## 1. Inti kreatif

**Gagasan:** *"Yang tak terhitung menjadi terlihat — dan yang ditemukan dapat disembuhkan."* Setiap layar bergerak dari **kasus tak tercatat** (ketidakpastian, siluet putus-putus) menuju **temuan nyata dan pengobatan tuntas** dengan kehangatan manusiawi, bukan estetika rumah sakit yang dingin atau menakutkan.

**Tiga kata kunci:** Hangat · Jernih · Bergerak-ke-aksi.

**Bahasa visual utama:** Kanvas kertas editorial hangat (*Blush Alabaster* `#F4E9E5`), kartu hero gradasi *Blush → Coral → Dusty Rose* (`#FDB3B6 → #F4A0A7 → #D1838E`) dengan objek **3D Paru-Paru Kaca-Koral + Stetoskop** yang menembus tepi bingkai (*frame-breaking pop-out*), pil berlapis (*nested split-pill*), tombol aksi asimetris (`[↘]` kotak *hairline* + kapsul *Warm Wine*), dan bilah pemisah *dual-tone* (`#DA9592` | `#5A3137`).

## 2. Audiens & konteks pakai

| Peran | Konteks | Implikasi desain |
|---|---|---|
| Juri (semua peran) | Membuka dari QR, 2–5 menit, ponsel atau laptop | Hero 3D paru & KPI menjelaskan cerita dalam 10 detik; peran bisa dicoba tanpa login |
| Dinkes | Rapat bulanan, layar laptop/proyektor | Kontras teks Deep Oxblood 12,9–15,2:1 (AAA); peta 38 provinsi + panel detail; angka besar dengan label asal |
| Lapangan | Di unit keliling/puskesmas, ponsel, cahaya terang, sinyal lemah | Sentuhan besar (≥ 44–56 px), bingkai radiologi gelap netral (`#141112`) tanpa bias warna, satu keputusan per layar |
| Lab Riset & Audit | Pemeriksaan teliti, desktop | Tabel lengkap, grafik ilmiah colorblind-safe, kotak Batasan Jujur permanen, tautan ke register klaim |

## 3. Sistem visual (TEMU-TB 2.0 — Warm Clinical Harmony)

### 3.1 Warna — Permukaan, Tinta & Brand (Terukur OKLCH & WCAG 2.2)

| Token CSS | Hex | OKLCH | Peran & Kontras Terukur |
|---|---|---|---|
| `--background` | `#F4E9E5` | `oklch(0.942 0.013 41.2°)` | Kanvas halaman utama (*Blush Alabaster*) |
| `--card` | `#FFFDFC` | `oklch(0.995 0.003 48.7°)` | Kartu & panel elevated (*Warm White*) |
| `--secondary` | `#EFE2DD` | `oklch(0.922 0.016 42.4°)` | Trek segmented control, pil netral, header tabel |
| `--surface-pill` | `#F2E8E2` | `oklch(0.937 0.014 53.3°)` | Pil dalam *eyebrow* (`TEMU·TB · KIS ANAVA #21`) |
| `--border` | `#E3D0CA` | `oklch(0.871 0.023 38.3°)` | Garis pemisah struktural halus |
| `--input` | `#967270` | `oklch(0.588 0.044 19.8°)` | Batas input/select (kontras 3,57:1 di kanvas, 4,19:1 di kartu — lulus WCAG 1.4.11) |
| `--foreground` | `#3B1B22` | `oklch(0.270 0.051 7.1°)` | Tinta utama & judul (**12,91:1** di kanvas; **15,16:1** di kartu; **9,01:1** di kartu Blush Hero — **AAA**) |
| `--ink-oxblood` | `#5A3137` | `oklch(0.367 0.060 11.0°)` | Tab/peran aktif (teks putih **10,89:1 AAA**), outline tombol ikon, separuh kanan *split bar* |
| `--muted-foreground` | `#6B484E` | `oklch(0.443 0.049 8.0°)` | Teks sekunder, label sumbu, keterangan (**6,62:1** di kanvas; **7,78:1** di kartu — **AA+**) |
| `--primary` | `#964848` | `oklch(0.500 0.105 21.6°)` | Tombol aksi utama (*Warm Wine*, teks putih **6,33:1 AA**) |
| `--primary-hover` / `--ring` | `#84363C` | `oklch(0.442 0.107 17.9°)` | Hover CTA utama (**8,16:1 AAA** dgn putih), cincin fokus keyboard (`2px`) |
| Hero Gradient | `#FDB3B6 → #F4A0A7 → #D1838E` | `H ≈ 11°–16°` | Kartu Hero mengambang dengan judul Deep Oxblood `#3B1B22` (lulus WCAG AAA) |
| Dual-Tone Bar | `#DA9592` \| `#5A3137` | — | Garis aksen khas `3px` di bawah logo, kepala seksi, dan footer |

### 3.2 Makna warna khusus TB (Warm Clinical Harmony — Colorblind-Safe)

Semua aksen klinis dipisahkan > 35° dalam ruang OKLCH dari hue brand agar tidak bentrok makna:

| Makna Epidemiologi | Skala / Warna | Teks Tinggi Kontras | Latar Chip / Badge |
|---|---|---|---|
| Porsi kasus hilang (peta 5 kelas) | Monotonik luminansi: `#F7C6C4 → #EC989C → #D6636B → #A63846 → #661E2E` (0–10, 10–20, 20–35, 35–50, > 50%) | `#3B1B22` / `#FFF` | Laut peta: `#FBF5F2` |
| Celah penemuan / abnormal | Coral Wine `#C94D54` | `#84363C` (7,51:1) | `#FEF3F3` |
| Celah pelaporan / `SIMULASI` | Warm Ochre `#C97F2E` | `#7A4610` (6,98:1) | `#FBF2E3` |
| Ditemukan / Memadai / Target 90% / `LITERATUR` | Botanical Sage `#286B5A` | `#1D5245` (8,04:1) | `#EBF5F1` |
| Tuntas / Sembuh (Kaskade) | Warm Olive `#567832` | `#3B5420` (7,59:1) | `#EFF4E8` |
| Ekstrem / `PROTOTIPE` / Destructive | Deep Plum `#862B62` | `#6B1F4D` (9,36:1) | `#F8EAF3` |
| `DATA RESMI` | Deep Oxblood `#3B1B22` | `#3B1B22` (11,77:1) | `#EFE2DD` |
| `HASIL HITUNG TIM` | Warm Wine `#964848` | `#7D2E36` (7,82:1) | `#FCEAEB` |
| `ASUMSI` | Mauve Taupe `#6B484E` | `#543D42` (8,06:1) | `#EFE6E4` |
| Kaskade Lacak (6 tahap) | Disaring `#5A3137` → Abnormal `#C94D54` → Dites TCM `#C97F2E` → TCM+ `#862B62` → Mulai OAT `#286B5A` → Tuntas `#567832` | — | — |
| Ketidakpastian (CrI / P5–P95) | Pita Blush/Rose Clay (`#FDB3B6` / `#DA9592`), titik median solid | — | — |

**Aturan kontras:** Teks putih **tidak pernah** diletakkan di atas latar pastel Blush (`#FDB3B6–#D1838E`). Semua pasangan teks memenuhi WCAG 2.2 AA (≥ 4,5:1) dan kontrol non-teks ≥ 3:1. Warna selalu disertai ikon, pola garis, atau label teks.

### 3.3 Tipografi (Chunky Geometric Clean)

| Peran | Font | Pemakaian |
|---|---|---|
| Display & KPI | Outfit 600–800 (`tracking: -0.03em` pada judul besar) | Judul halaman, Hero headline, angka KPI besar |
| UI & Narasi | Plus Jakarta Sans 400–700 (`text-wrap: pretty`) | Isi, label, tombol, deskripsi |
| Angka & Kode | JetBrains Mono, `tabular-nums` | Tabel, skor CAD, kode peserta `SIM-JT-0412`, SHA-256 |

- Skala: 12 / 14 / 16 (dasar) / 20 / 24 / 32 / 48–54 px.
- Input & `<select>` menggunakan `text-base sm:text-xs` untuk mencegah auto-zoom iOS Safari.

### 3.4 Bentuk, ruang, elevasi

- Radius konsentris: Hero Card `28–36 px`; kartu konten & KPI `20 px`; kotak dalam `12–16 px`; tombol & tab utama `9999 px` (pil); tombol ikon aksi editorial `12 px` (`rounded-xl`).
- Grid 12 kolom desktop (maks 1280 px), 4 kolom ponsel; jarak dasar 4 px.
- Elevasi hangat berlapis berbasis *oxblood-rose* (`--shadow-card`, `--shadow-hero`), hover hanya aktif di `@media (hover: hover) and (pointer: fine)`.

### 3.5 Identitas TEMU-TB 2.0

- **Wordmark "TEMU·TB"**: Outfit 800, Deep Oxblood `#3B1B22`. Titik tengah berwarna Warm Wine `#964848` dengan bilah *dual-tone* di bawahnya.
- **Simbol (`temu-tb-symbol.svg`):** Squircle alabaster berbingkai Oxblood berisi paru-paru geometris (lobus kiri siluet lembut, lobus kanan solid terungkap pancaran rontgen koral-wine) + titik nadi koral `#EB5252` di sudut kanan atas.
- **Aset Hero 3D (`hero-lungs-3d.webp` / `.png`):** Ilustrasi 3D paru-paru kaca transparan dengan pohon bronkus koral menyala dan stetoskop medis, terpotong alfa bersih (74 KB WebP) melayang menembus tepi kartu Hero.
- **Akrostik T·E·M·U** (Telusuri, Evaluasi, Mobilisasi, Ukur) sebagai stepper interaktif di Beranda.

### 3.6 Ikonografi & citra

- Ikon: `lucide-react`, garis `1,75–2 px`, mewarisi `currentColor`.
- Citra rontgen hanya dari TBX11K dalam bingkai radiologi gelap netral (`#141112`) ber-outline `outline-black/10` agar tidak terdistorsi nuansa warna antarmuka, wajib menyertakan atribusi *"TBX11K, CC BY 4.0, Liu dkk. 2020"*.
- Tidak ada foto pasien nyata; proporsi epidemiologi 4-dari-5 tetap menggunakan siluet netral.

## 4. Komponen kunci

| Komponen | Spesifikasi v2.0 |
|---|---|
| `Hero Card` | `.hero-blush-card` (`#FDB3B6 → #F4A0A7 → #D1838E`), nested split-pill `#F2E8E2`/`#975356`, floating corner badge `#964042`, 3D lungs pop-out, kartu mikro `ProporsiSiluetMini`, baris aksi asimetris `[↘]` + kapsul Wine CTA |
| `LabelAsal` | Chip berlatar lembut berkontras ≥ 6,98:1 (`DATA RESMI`, `HASIL HITUNG TIM`, `SIMULASI`, `PROTOTIPE`, `ASUMSI`, `LITERATUR`) + popover sumber & seksi |
| `PitaSimulasi` & `BannerCadangan` | Palet Warm Ochre `#FBF2E3` / `#7A4610` |
| `MetricTile` | Kartu `#FFFDFC` berradius `20px`, *warm shadow ring*, angka Deep Oxblood `tabular-nums`, slot wajib `LabelAsal` |
| `Peta38` | d3-geo SVG di atas laut `#FBF5F2`, choropleth 5-kelas Blush→Oxblood, tab lapisan `radiogroup`, tabel alternatif |
| `PenampilCAD` | Bingkai gelap `#141112`, slider opasitas Grad-CAM, keputusan Coral-Wine (`RUJUK`) vs Botanical Sage (`TIDAK RUJUK`), disclaimer Deep Plum |
| `KaskadeBar` & `DaftarTindakLanjut` | Corong 6 warna *Warm Clinical Harmony*, daftar tertunda mobile-first (sentuh ≥ 44 px) |
| `RingkasanKebijakanPrint` | Cetak 1 halaman A4 bertinta Oxblood `#3B1B22` di atas kertas putih murni |

## 5. Pedoman grafik (ECharts)

1. Satu pesan per grafik; judul berbentuk kalimat temuan.
2. Tema ECharts `temu` (`src/lib/echarts-tema.ts`) memakai `TEMU_COLORS`: tinta `#3B1B22`, sumbu `#6B484E`, grid `#EFE2DD`, tooltip kartu hangat `#FFFDFC`.
3. Interval ketidakpastian selalu tampil bila ada. Label `[SIMULASI]` tampil pada keluaran model.
4. Tooltip memuat nilai, interval, label asal, dan sumber.
5. Setiap grafik menyediakan `aria-label` dan tombol *"Lihat tabel data (aksesibilitas)"*.
6. Tidak ada grafik pai; komposisi menggunakan batang bertumpuk atau corong.

## 6. Pola layar per peran

| Peran | Kerangka |
|---|---|
| Beranda | Hero Blush 3D Pop-Out + baris aksi asimetris, 4 KPI, strip "Jalan ke 2030", 3 kartu peran, T·E·M·U stepper, panel "Tentang data" + *split footer bar* |
| Dinkes | Bilah atas tetap hangat + tab modul pil Oxblood. Petakan (peta 8/12 + panel 4/12), Prioritaskan (caterpillar + funnel + saklar Solo Raya), Jadwalkan (penggeser 4/12 + hasil 8/12), Lapor (rasio 34 prov + alur FHIR terminal Oxblood) |
| Lapangan | Desktop: 2 kolom. Ponsel: tab bawah hangat `≥ 56px` (Baca · Lacak · Jadwal) |
| Lab | Navigasi samping + kotak Batasan Jujur Deep Plum permanen (7 tab audit) |

## 7. Suara & mikrokopi

- Bahasa Indonesia baku tetapi ramah & optimis berbasis bukti; kalimat ≤ 20 kata; angka lebih dulu.
- Pesan inti hero: *"Bila ditemukan & diobati tepat waktu, TB dapat disembuhkan."*
- Tetap jujur terhadap batasan: hindari *"AI mendiagnosis"*; gunakan *"AI membantu memilih siapa yang dites TCM"*.

## 8. Gerak

- Easing kustom `--ease-out-snappy: cubic-bezier(0.23, 1, 0.32, 1)`, durasi interaksi `150–240 ms`.
- Feedback tekan taktil `active:scale-[0.97]` pada tombol dan kartu klikabel.
- Pernapasan organik sangat halus pada 3D paru Hero (`scale 1 → 1.018`, 5,8 dtk, GPU `transform` only), otomatis mati pada `prefers-reduced-motion: reduce`.

## 9. Aksesibilitas (WCAG 2.2 AA)

- Seluruh pasangan teks ≥ 4,5:1 (mayoritas AAA ≥ 7:1); komponen non-teks & border input ≥ 3:1.
- Fokus keyboard terlihat (`2px solid #84363C`, offset `2px`) pada semua kontrol.
- Scroll overlay terisolasi (`overscroll-behavior: contain`).
- Diverifikasi otomatis dengan `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag22aa`) dan uji nol overflow di viewport `360px`.

## 10. Yang harus dan tidak boleh

| Lakukan | Hindari |
|---|---|
| Pakai tinta Deep Oxblood `#3B1B22` di atas permukaan Blush/Cream | Menaruh teks putih langsung di atas pink pastel `#FDB3B6` (gagal kontras) |
| Pisahkan warna positif (Botanical Sage) dari warna brand/hilang (Rose/Wine) | Memakai warna merah/pink yang sama untuk kasus hilang dan status berhasil |
| Pertahankan bingkai gelap netral `#141112` pada citra rontgen TBX11K | Memberi tint merah muda pada area tampilan rontgen medis |
| Tampilkan interval ketidakpastian & label asal di setiap angka | Menyembunyikan batasan model atau memakai data pasien nyata |

## 11. Deliverable desain v2.0

1. Token CSS & utilitas visual: `prototype-tb/src/index.css` & `prototype-tb/index.html`.
2. Tema ECharts & palet: `prototype-tb/src/lib/echarts-tema.ts` & `src/lib/label.ts`.
3. Aset brand & 3D hero: `public/brand/hero-lungs-3d.{webp,png}`, `public/brand/temu-tb-{symbol,wordmark}.svg`, `public/favicon.svg`, `public/manifest.json`.
4. Rombakan penuh seluruh 33+ berkas komponen, modul Dinkes, Lapangan, Lab Audit, dan cetak A4.
5. Verifikasi penuh: zero legacy hex audit, `npm run build`, Vitest, Playwright E2E + axe-core WCAG 2.2 AA, dan inspeksi visual browser desktop & mobile.
