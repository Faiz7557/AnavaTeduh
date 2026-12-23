# TB Catch • Angka Sama, Jalan Berbeda

## Lima alternatif edisi lengkap

Untuk membandingkan lima rancangan, buka [galeri](opsi/Galeri.html) atau [PDF A3 lima halaman](opsi/Lima_Opsi.pdf). [Paket kerja](opsi/TB_Catch_5_Opsi.zip) memuat kelima poster, pembahasan dan data pendamping. Ekstrak seluruh paket agar tautan lokal di galeri tetap berfungsi.

| Opsi | Titik awal | Fokus |
| --- | --- | --- |
| [01 Sama-sama 80%](opsi/01_Sama_Sama_80.pdf) | Sulawesi Barat dan Maluku Utara | Selisih hasil pengobatan dan tindak lanjut |
| [02 Atlas akses](opsi/02_Atlas_Akses.pdf) | Peta 38 provinsi | Kesenjangan wilayah dan pemilihan lokasi |
| [03 Perjalanan pasien](opsi/03_Perjalanan_Pasien.pdf) | Ilustrasi pertanyaan pekerja | Jam layanan dan alur pendampingan |
| [04 Empat mobil](opsi/04_Empat_Mobil.pdf) | Simulasi 880 hari layanan | Biaya, estimasi temuan dan jangkauan |
| [05 Dua celah](opsi/05_Dua_Celah.pdf) | Kasus yang belum terdiagnosis atau belum dilaporkan | Tindakan yang sesuai dengan jenis hambatan |

Setiap opsi menyajikan 12 bagian. Nomor panel menyesuaikan urutan baca, sedangkan nomor sumber dalam kurung siku tetap sama. Petunjuk panel di bawah mengacu pada poster induk. Untuk menghasilkan ulang lima alternatif setelah data disiapkan, jalankan `node TB-Catch/poster.mjs --lima` lalu `python -X utf8 -B TB-Catch/lengkap/cetak_lima.py`. Perintah ini memerlukan Pembahasan.pdf dan Pembahasan.md untuk pengemasan.

Edisi lengkap KIS ANAVA #21, tim Niche. Buka TB_Catch.pdf untuk poster A3, TB_Catch.png untuk hasil cetak 300 ppi, atau Pembahasan.pdf untuk uraian lima halaman. Versi SVG memuat grafik vektor, tampilan aplikasi dan bingkai resmi yang disematkan. Versi HTML poster maupun pembahasan dapat dibaca secara luring. Untuk menyunting teks gunakan SVG atau Pembahasan.md. Huruf utama pada poster menggunakan Segoe UI.

## Cara membaca
1. Panel 1–3 menjelaskan perkembangan notifikasi, sebaran penemuan dan dua jenis kesenjangan.
2. Panel 4–6 membandingkan penemuan dan keberhasilan pengobatan. Lihat halaman dua dan lima untuk metode pemilihan kelompok.
3. Panel 7–9 menunjukkan enam prioritas awal, dua usulan pemeriksaan dan peran petugas dalam prototipe.
4. Panel 10–12 memisahkan pilihan sasaran dari pilihan jatah hari. Tabel di halaman empat membandingkan lima skenario lengkap, termasuk perubahan jadwal di Semarang dan Kebumen.

## Batas penggunaan
KIS21-NICHE mengikuti draf tim. Nomor peserta belum terverifikasi. QR poster membuka studi inventori WHO. Tampilan ponsel berasal dari simulator lokal. Prediksi jumlah kasus dan biaya belum diuji di lapangan. ZIP ini berisi bahan kerja dan bukan arsip pengumpulan resmi.

## Reproduksi di repositori
Jalankan perintah berikut dari akar proyek dengan lingkungan Python proyek, Chrome, Playwright, Node, SciPy, qrcode, PyMuPDF dan OpenCV. Skrip menggunakan data dan ilustrasi dasar dari folder TB-Catch serta aplikasi yang telah dibangun di prototype-tb/dist. Pembaruan data memerlukan pemeriksaan ulang kalimat editorial.

1. `python -X utf8 -B TB-Catch/lengkap/siapkan.py` untuk statistik, matriks QR dan tangkapan tampilan simulasi.
2. `node TB-Catch/poster.mjs --lengkap` untuk membuat SVG dan HTML. Opsi ini tidak menulis ulang poster 01–05. Nomor dapat dipasok dengan variabel lingkungan KIS_TEAM.
3. `python -X utf8 -B TB-Catch/lengkap/cetak.py` untuk PDF dan PNG.
4. `python -X utf8 -B TB-Catch/lengkap/bacaan.py` untuk naskah pendamping.
5. `python -X utf8 -B TB-Catch/lengkap/paket.py` untuk validasi dan pengemasan.

Register.md menjabarkan asumsi model lama dan baru. temuan.json memuat data tambahan, daftar pasangan dan keanggotaan kelompok. Seluruh berkas hasil utama dapat dibuka tanpa menjalankan skrip.
