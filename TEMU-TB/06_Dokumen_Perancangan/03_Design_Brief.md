# 03. Design Brief TB Catch (versi 3.0)

> Seri dokumen: [01 PRD](01_PRD.md), [02 TRD](02_TRD.md), **03 Design Brief (v3.0)**, [04 App Flow](04_App_Flow.md), [05 Backend Schema](05_Backend_Schema.md), [06 Implementation Plan](06_Implementation_Plan.md)
> Diperbarui 23 Desember 2026. Menggantikan v2.0 (*Warm Pulmonology Editorial*).

**Yang berubah dari v2.0**

| Hal | v2.0 | v3.0 |
|---|---|---|
| Nama | TEMU·TB | **TB Catch** |
| Hero | Kartu gradasi merah muda, teks di kiri, paru di kanan | Tanpa kartu. Paru melayang di tengah, menimpa huruf raksasa |
| Paru 3D | Bentuk rekaan, kaca, stetoskop | Mesh anatomi HuBMAP, spesimen klinis solid, tanpa stetoskop |
| Latar | Krem `#F4E9E5` | Putih (terang) atau oxblood gelap (gelap) |
| Tema | Terang saja | Terang dan gelap, mengikuti perangkat pengguna |
| Hiasan | Pil di atas judul, bilah dua warna, titik tengah | Dihapus |

---

## 1. Inti kreatif

**Gagasan:** *Angka sama, jalan berbeda.* Dua provinsi dapat mencatat angka penemuan TB yang sama, tetapi hasil pengobatannya berjauhan. TB Catch menunjukkan perbedaan itu dan langkah berikutnya.

**Tiga kata kunci:** Tegas, jernih, jujur.

**Bahasa visual:** satu objek, satu kalimat, satu tindakan per layar pembuka. Ruang kosong dipakai dengan sengaja. Angka tampil besar dan selalu disertai asalnya.

## 2. Audiens dan konteks pakai

| Peran | Konteks | Implikasi desain |
|---|---|---|
| Juri | Membuka dari QR, 2–5 menit, ponsel atau laptop | Cerita terbaca dalam 10 detik dari hero; peran bisa dicoba tanpa login |
| Dinkes | Rapat bulanan, laptop atau proyektor | Kontras tinggi, peta 38 provinsi dan panel detail, angka dengan label asal |
| Lapangan | Unit keliling atau puskesmas, ponsel, sinyal lemah | Sasaran sentuh ≥ 44 px, satu keputusan per layar, 3D tidak dimuat otomatis di ponsel |
| Audit | Pemeriksaan teliti, desktop | Tabel lengkap, grafik aman buta warna, kotak Batasan Jujur permanen |

## 3. Tema

- **Default mengikuti setelan perangkat** (`prefers-color-scheme`). Pengguna dapat memilih Sistem, Terang, atau Gelap lewat tombol di bilah atas. Pilihan disimpan di perangkat itu (`tbcatch-tema`).
- **Terang** berasal dari sketsa S3: putih bersih, huruf raksasa Wine.
- **Gelap** berasal dari sketsa S1: oxblood studio, huruf raksasa blush.
- Kedua tema memakai token yang sama. Komponen **dilarang** menulis kode warna langsung; pakai token.
- Cetak selalu memakai tema terang.

### 3.1 Permukaan dan tinta

| Token | Terang | Gelap | Peran |
|---|---|---|---|
| `canvas` | `#FFFFFF` | `#1D0C11` | Latar halaman |
| `panel` | `#F8F5F5` | `#241017` | Blok di dalam halaman |
| `card` | `#FFFFFF` | `#2B151C` | Kartu di layar kerja |
| `fill` | `#F1EBEB` | `#3D222A` | Pil netral, kepala tabel, pilihan aktif |
| `line` / `line-strong` | `#E6DAD9` / `#8A6A69` | `#553540` / `#A98284` | Pemisah / batas input |
| `ink` | `#3B1B22` | `#F8E7E1` | Teks utama |
| `ink-strong` / `ink-soft` | `#5A3137` / `#6B484E` | `#F1D3CC` / `#D3AFA9` | Penekanan / teks sekunder |
| `primary` | `#3B1B22` | `#F8E7E1` | Tombol utama, satu per bagian |
| `on-fill` | `#FFFFFF` | `#1D0C11` | Teks di atas warna isi |

### 3.2 Warna bermakna

Setiap makna punya tiga token: isi (`sage`), teks (`sage-ink`), dan latar lembut (`sage-soft`).

| Makna | Token | Terang (isi / teks / latar) | Gelap (isi / teks / latar) |
|---|---|---|---|
| Brand, `HASIL HITUNG TIM` | `wine` | `#964848` / `#84363C` / `#FCEDEE` | `#E08F90` / `#F3AEB0` / `#47212A` |
| Celah penemuan, abnormal | `coral` | `#C2444C` | `#F08088` |
| Memadai, ditemukan, `LITERATUR` | `sage` | `#286B5A` / `#1D5245` / `#EBF5F1` | `#6FC2A8` / `#94D6C0` / `#18362E` |
| Celah pelaporan, `SIMULASI` | `ochre` | `#A5621B` / `#7A4610` / `#FBF2E3` | `#E3A353` / `#F0BE7C` / `#402C12` |
| Ekstrem, `PROTOTIPE` | `plum` | `#862B62` / `#6B1F4D` / `#F8EAF3` | `#DD86BD` / `#EFADD6` / `#431D35` |
| Tuntas, sembuh | `olive` | `#567832` / `#3B5420` / `#EFF4E8` | `#9DBC72` / `#BCD596` / `#2C3A1B` |
| Porsi kasus hilang, 5 kelas | `hilang-1..5` | makin gelap = makin besar | makin terang = makin besar |

**Aturan kontras:** semua pasangan teks di atas terukur ≥ 4,5:1 di kedua tema. Warna selalu disertai teks, ikon, atau pola.

### 3.3 Tipografi

| Peran | Font | Pemakaian |
|---|---|---|
| Huruf raksasa | Outfit 800, `clamp(4.5rem, 20.2vw, 21rem)`, spasi −0,045em | Hanya "TB CATCH" di hero |
| Judul | Outfit 600–700 | Judul halaman dan bagian, 24–37 px |
| Angka besar | Outfit 800, `tabular-nums` | Fakta hero dan KPI |
| Isi dan antarmuka | Plus Jakarta Sans 400–700 | Teks, tombol, label |
| Data | JetBrains Mono | Tabel, skor, kode peserta |

## 4. Hero

1. **Huruf raksasa** "TB CATCH" dari tepi ke tepi. Dekoratif (`aria-hidden`); judul sebenarnya adalah `h1` "Angka Sama, Jalan Berbeda".
2. **Paru di tengah, di depan huruf.** Trakea dan puncak paru hanya menutup bagian bawah huruf, sehingga nama tetap terbaca.
3. **Satu arah cahaya** dari kiri atas, dengan bayangan di bawah objek.
4. **Fakta di dua sudut:** Sulawesi Barat dan Maluku Utara. Penemuan dan keberhasilan pengobatan ditulis terpisah karena penyebutnya berbeda. Jangan menulis "87% dari 80%".
5. **Satu dok kaca** di bawah: mode paru, kendali gerak, dan satu tombol utama.
6. **Tidak ada kartu, pil, atau lencana** di sekitar judul.

Di ponsel urutannya: huruf dan paru, judul, dua fakta, lalu dok.

### 4.1 Pola yang sama di bagian lain

Susunan hero diulang di seluruh aplikasi dalam dua bentuk. Bagian baru wajib memakai salah satunya.

| Bentuk | Komponen | Dipakai di | Susunan |
|---|---|---|---|
| **Panggung** | `Panggung` | Beranda | Satu layar. Kata raksasa, satu objek yang menimpa bagian bawah huruf, judul di kiri, fakta di dua sudut, dok bila ada pilihan |
| **Pita** | `KepalaPita` | Kepala halaman Dinkes, Lapangan, Audit | Ringkas (±190 px di desktop). Kata dan objek berdampingan, berselang kiri dan kanan. Menu modul menjadi dok |

| Kata | Objek | Kata | Objek |
|---|---|---|---|
| 4 DARI 5 | Lima siluet, satu putus-putus | PETAKAN | Peta 38 provinsi |
| 80% | Grafik dua provinsi | PRIORITASKAN | 35 titik, 7 terisi |
| 0–50 HARI | 7 kabupaten prioritas | JADWALKAN | 7 kabupaten prioritas |
| 2030 | Grafik tren dan jalur target | LAPOR | 30 faskes, 23 terisi |
| DINKES, LAPANGAN | Tanpa objek, dua sisi | BACA / LACAK / AUDIT | Paru / 6 kapsul / 50 titik |

1. Kata raksasa dekoratif (`aria-hidden`); judul sebenarnya `h1` atau `h2`.
2. Objek harus mewakili data, bukan hiasan. Jika jumlah ikon bisa disalahartikan, tulis artinya ("Tiap ikon = 1 kabupaten prioritas").
3. Grafik memakai ECharts; piktogram dan peta memakai SVG dengan token warna.
4. Rincian, catatan metode, dan tabel berada di bawah panggung sebagai kolom terbuka.
5. Tabel, filter, dan formulir tetap berbentuk panel agar cepat dipakai.
6. Di ponsel, pita hanya menampilkan kata, judul, dan penjelasan, supaya alat kerja langsung terlihat.

## 5. Paru 3D

| Hal | Ketentuan |
|---|---|
| Sumber | [HuBMAP Human Reference Atlas](https://hubmapconsortium.github.io/ccf/pages/ccf-3d-reference-library.html), organ acuan pria v1.4, CC BY 4.0. Atribusi wajib tampil di Beranda |
| Bentuk | 5 lobus, trakea, bronkus utama dan lobar, arteri dan vena pulmonalis. Dilarang mengubah proporsi. Penghalusan menggeser permukaan paling jauh 2,9 mm |
| Tampilan | Spesimen klinis solid dan lembap. Arteri biru dan vena merah mengikuti konvensi atlas |
| Berkas | `public/3d/paru.glb` (1,9 MB), dibuat ulang dengan `scripts/bangun_paru_glb.py` |
| Gambar diam | `public/brand/paru-hero.webp`. Tampil sebelum 3D siap, di ponsel, dan di perangkat tanpa akselerasi grafis atau di bawah ±8 fps |

**Tiga mode**

| Mode | Yang terjadi | Keterangan wajib |
|---|---|---|
| Anatomi | Tampak depan, bernapas pelan | – |
| Pindai | Paru berputar, contoh lesi muncul di segmen apikal-posterior kanan | "Ilustrasi, bukan hasil pindai pasien" |
| 4 dari 5 | Lobus membuka, empat lobus meredup, lobus kanan atas tetap berwarna | "Kiasan visual, bukan ukuran organ" |

**Batas akurasi yang harus diakui:** bentuk berasal dari satu orang, bukan rata-rata populasi. Warna dan pola permukaan adalah interpretasi, bukan hasil pindai.

## 6. Aturan "tanpa ciri templat"

| Hindari | Gantinya |
|---|---|
| Pil atau tulisan kecil di atas judul | Judul langsung |
| Titik tengah di antara kata | Koma, titik dua, atau baris baru |
| Latar krem | `canvas` |
| Semua isi dibungkus kartu | Di Beranda: kolom terbuka dan garis pemisah. Kartu hanya di layar kerja |
| Tiga atau empat kartu ikon berjajar | Daftar baris atau kolom teks |
| Nomor 01, 02, 03 sebagai hiasan | Nama langkah saja. Nomor boleh di Lampiran Audit sebagai rujukan |
| Garis tebal berwarna di kiri kutipan | Garis tipis di atas |
| Cahaya kabur tanpa sumber | Satu arah cahaya pada objek |
| Bagian muncul perlahan saat digulir | Tidak ada animasi gulir |
| Angka tanpa sumber | `LabelAsal` |

**Pengecualian tetap:** `LabelAsal` (`DATA RESMI`, `HASIL HITUNG TIM`, `SIMULASI`, `PROTOTIPE`, `ASUMSI`, `LITERATUR`) wajib ada di dekat setiap angka. Ini bukti kejujuran data, bukan hiasan.

## 7. Komponen kunci

| Komponen | Ketentuan |
|---|---|
| `HeroCatch` | Lihat bagian 4 |
| `PemilihTema` | Satu tombol di bilah atas: Sistem, Terang, Gelap |
| `MetricTile` | `polos` di Beranda (tanpa kartu), berkartu di layar kerja. Slot `LabelAsal` wajib |
| `LabelAsal` | Chip dan popover berisi sumber, seksi, dan nomor klaim |
| `Peta38` | SVG d3-geo, semua warna dari token, tabel alternatif tersedia |
| `PenampilCAD` | Bingkai netral gelap `#141112` di kedua tema agar rontgen tidak terpengaruh warna antarmuka |
| `EChartBox` | Modul menulis palet terang; `warnaGrafik` menukarnya di tema gelap |
| `RingkasanKebijakanPrint` | Satu halaman A4, selalu terang |

## 8. Grafik

1. Satu pesan per grafik; judul berupa kalimat temuan.
2. Interval ketidakpastian selalu tampil bila ada. Keluaran model diberi label `[SIMULASI]`.
3. Setiap grafik punya `aria-label` dan tabel data.
4. Tidak ada grafik pai.

## 9. Suara dan mikrokopi

- Bahasa Indonesia baku dan ramah. Kalimat ≤ 20 kata. Angka lebih dulu.
- Hindari "AI mendiagnosis". Tulis "AI membantu memilih siapa yang dites TCM".
- Selisih estimasi dan notifikasi bukan jumlah pasti orang yang hilang; sebutkan ketidakpastiannya.

## 10. Gerak

- **Hanya paru yang bergerak:** bernapas (5,8 detik per siklus) dan membuka lobus.
- Interaksi antarmuka 150–300 ms, tanpa animasi masuk.
- Tombol jeda selalu tersedia. `prefers-reduced-motion` mematikan napas dan membuat perpindahan mode langsung.
- 3D berhenti menggambar saat tidak terlihat.

## 11. Aksesibilitas (WCAG 2.2 AA)

- Teks ≥ 4,5:1, komponen non-teks ≥ 3:1, di kedua tema.
- Putaran paru dapat dilakukan dengan tombol, tidak hanya dengan seret.
- Titik anatomi berupa tombol berlabel; kanvas disembunyikan dari pembaca layar dan diwakili teks.
- Fokus terlihat 2 px di semua kontrol.
- Diuji otomatis dengan axe-core di tema terang dan gelap, serta tanpa gulir horizontal pada 360 px.

## 12. Aset

| Aset | Lokasi |
|---|---|
| Token dua tema | `prototype-tb/src/index.css` |
| Tema dan grafik | `src/lib/tema.ts`, `src/lib/echarts-tema.ts` |
| Hero dan paru | `src/features/beranda/HeroCatch.tsx`, `src/components/hero-3d/` |
| Panggung, pita, dan objek | `src/components/panggung.tsx`, `src/components/objek.tsx`, `src/components/peta-mini.tsx` |
| Opsi yang dipertimbangkan | [`opsi_bagian/opsi_bagian.html`](opsi_bagian/opsi_bagian.html) |
| Logo | `public/brand/temu-tb-symbol.svg`, `temu-tb-wordmark.svg` (nama berkas lama, isi TB Catch) |
| Key visual dan sketsa | [`key_visual_paru/`](key_visual_paru/) |
