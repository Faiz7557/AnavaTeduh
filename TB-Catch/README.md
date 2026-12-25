# TB Catch • Angka Sama, Jalan Berbeda

**Versi terbaru (Desember 2026)** ada di [paket_lengkap](paket_lengkap/): karya, aset SVG untuk Figma, analisis statistik, dan dokumen Word. Bagian di bawah ini menjelaskan edisi sebelumnya.

**Edisi lengkap** — [poster A3](lengkap/TB_Catch.pdf), [PNG 300 ppi](lengkap/TB_Catch.png), [pembahasan 12 bagian](lengkap/Pembahasan.pdf) dan [paket edisi lengkap](lengkap/TB_Catch_Lengkap.zip). Lima versi ringkas masih dapat dibandingkan di galeri. QR pada edisi lengkap merujuk ke studi inventori WHO.

Tim Niche, Universitas Airlangga. KIS ANAVA #21, subtema ketimpangan sosial. Identitas publik baru untuk proyek TEMU-TB.

**Mulai dari [galeri interaktif](Galeri.html)** setelah berkas diekstrak. [Poster 01](poster/01_Rute_Layanan.png) merupakan rekomendasi utama. Kolom sumber dan seruan akhir ditempatkan di atas bingkai resmi. Pembagian ruang masalah dan solusi mendekati seimbang di luar judul, sumber dan bingkai. Belum ada publikasi atau pengumpulan karya.

## Hasil
- [Blueprint lengkap](Blueprint.pdf) dan [dokumen sunting](Blueprint.docx) berisi strategi cerita, peta panel, naskah, register dan sumber. Markdown dipisah menjadi [strategi](Blueprint.md), [naskah siap tempel](Naskah.md) dan [register](Register.md).
- [Deskripsi PDF](Deskripsi.pdf) dan [Word](Deskripsi.docx) memakai templat resmi, sampul dan 199 kata isi.
- [Poster](poster/) memuat lima rancangan dalam HTML mandiri, SVG dan PNG A3 300 ppi. [Aset](aset/) memuat G1–G8 dan dua ilustrasi dalam SVG dan PNG. Gunakan versi PNG untuk menjaga tampilan huruf lintas perangkat.
- [Data](data/) mencakup 38 provinsi, pasangan dengan selisih penemuan hingga dua poin, uji proksi, simulasi dan hari layanan. [Prototipe](../prototype-tb/README.md) tersedia di repositori. Kode dan data asli v2 masih tersedia untuk reproduksi riset. Galeri ini dapat dibuka tanpa menjalankan aplikasi.
- [Bingkai dan templat](sumber/) dari [panitia](https://drive.google.com/drive/folders/1EdStCZwxP6kGvkvked0m-ohVfq2yobIH). Nomor KIS21-NICHE berasal dari proyek lama, belum terverifikasi sebagai nomor resmi. Kode QR lama dihilangkan karena tautan publik TB Catch belum dikonfirmasi. Materi ini untuk evaluasi internal, bukan arsip pengumpulan.

## Pertimbangan desain

| Desain | Cara membaca | Kekuatan | Kompromi |
|---|---|---|---|
| [01 Rute layanan](poster/01_Rute_Layanan.html) | Empat persinggahan sepanjang jalan | Narasi dan ilustrasi menyatu, pembagian informasi seimbang | Teks metode tetap ringkas |
| [02 Atlas Nusantara](poster/02_Atlas_Nusantara.html) | Dari peta ke contoh dan tampilan jadwal | Ketimpangan wilayah paling cepat terlihat | Tiga kolom lebih kecil |
| [03 Dua jalur](poster/03_Dua_Jalur.html) | Percabangan dua pertanyaan lapangan | Peran dinas dan petugas paling eksplisit | Ilustrasi kendaraan lebih sedikit |
| [04 Buku lapangan](poster/04_Buku_Lapangan.html) | Kiri masalah, kanan solusi | Mudah membandingkan dua babak di A3 | Perlu membaca per kolom |
| [05 Di balik 80%](poster/05_Di_Balik_80.html) | Angka besar di antara dua petugas | Pembuka paling menonjol pada pratinjau kecil | Penjelasan alur produk lebih pendek |

Rekomendasi ini berupa penilaian editorial internal. Belum dilakukan uji pembaca atau pilot klinis.

## Reproduksi dari akar repositori Windows
1. Jalankan `python -X utf8 -B TB-Catch/analisis.py` dengan pandas, NumPy, SciPy dan PuLP CBC. Skrip memanggil fungsi model 2 v2. Masukan yang dipakai tercatat pada [sidik berkas](data/input_sha256.json).
2. Jika nomor resmi tersedia, tetapkan variabel lingkungan PowerShell `$env:KIS_TEAM`. Variabel ini digunakan bersama oleh generator poster dan dokumen.
3. Jalankan `node TB-Catch/poster.mjs`, lalu `python -X utf8 -B TB-Catch/render.py` dengan Chrome dan Playwright Python. SVG memakai font Windows, peta lokal dan bingkai panitia. Nilai naratif yang ditulis editorial harus diperiksa ulang jika data berubah.
4. Jalankan `python -X utf8 -B TB-Catch/dokumen.py --pdf` dengan python-docx, PyMuPDF, pywin32 dan Word. Hilangkan opsi PDF untuk hanya menghasilkan Word.
5. Jalankan `python -X utf8 -B TB-Catch/periksa.py`. Periksa juga komposisi visual di galeri.
6. Gunakan petunjuk di prototype-tb untuk menjalankan aplikasi. Analisis baru tidak menimpa ekspor v2. Setelah pembaruan dataset dasar, jalankan ulang analisis TB Catch sebelum build aplikasi.

## Batas penggunaan

Nomor tim resmi diperlukan sebelum penamaan akhir KIS_Karya_NomorTim_NamaTim.png dan KIS_Deskripsi_NomorTim_NamaTim.pdf. Pengumpulan resmi hanya memerlukan satu poster, satu deskripsi dan surat orisinalitas bertanda tangan sesuai pedoman, maksimum 15 MB dalam arsip. Jangan mengirim paket kerja lima desain sebagai arsip lomba.
