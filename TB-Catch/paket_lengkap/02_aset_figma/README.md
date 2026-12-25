# Aset SVG untuk Figma

| Folder | Isi |
|---|---|
| `TB_Catch_A3.svg` | Poster utuh, tiap bagian menjadi grup bernama |
| `panel/` | 26 bagian poster, diberi nomor sesuai urutan baca |
| `ilustrasi/` | 22 grafik dan ilustrasi |
| `komponen/` | 45 komponen lepas: tokoh, gedung, ruang rumah sakit, ikon modul, paru-paru, kapsul, HP |
| `gambar/` | Tiga gambar PNG: bingkai resmi, layar beranda, dan HP miring |

## Cara pakai

1. Di Figma, pilih **File → Place image** atau seret berkas SVG ke kanvas.
2. Pastikan huruf **Outfit** dan **Plus Jakarta Sans** tersedia. Keduanya ada di Google Fonts, yang tersedia di Figma.
3. Teks tetap berupa teks. Satu baris menjadi satu lapisan teks.

## Yang tidak bisa diedit sebagai vektor

- **Bingkai resmi ANAVA** adalah gambar dari panitia.
- **HP miring** adalah gambar, karena efek perspektif 3D tidak ada di SVG. Pakai `komponen/hp_datar.svg` bila bodi HP perlu diubah.
- **Layar aplikasi** adalah tangkapan layar prototipe.

Bayangan kabur pada panel disederhanakan menjadi bayangan datar, dan titik halus di latar panel ditiadakan.

## Warna

| Warna | Kode | Arti |
|---|---|---|
| Oranye | `#D48A28` | Cocokkan, tak dilaporkan |
| Merah | `#D9465E` | Cari, belum terdiagnosis |
| Hijau | `#45B094` | Kawal, sudah tercatat |
| Ungu | `#A66BD0` | Terjaring, belum tuntas |
| Emas | `#F0BE7C` | Judul dan penekanan |
| Krem | `#F8E7E1` | Teks |
| Latar | `#1D0C11` dan `#2B151C` | Latar halaman dan panel |
