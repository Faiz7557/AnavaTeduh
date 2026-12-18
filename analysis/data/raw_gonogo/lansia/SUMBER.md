# Sumber data uji go/no-go lansia (diakses 2026-12-19)

- `ski2023_dalam_angka.pdf` (965 hlm, 44,3 MB; tidak di-commit). "Laporan SKI 2023 Dalam Angka", BKPK Kemenkes. Tautan eprint resmi (badankebijakan.kemkes.go.id/repositori/id/eprint/5539/) mengirim 0 byte. File diambil dari tautan Google Drive yang dipasang di halaman resmi badankebijakan.kemkes.go.id/ski-2023-dalam-angka/ (id 1rjNDG_f8xG6-Y9wmhJUnXhJ-vUFevVJC). Ukurannya identik dengan file eprint (44.325.019 byte).
- `ski2023_dalam_angka_ringkas20hal.pdf` adalah tautan Drive kedua di halaman yang sama (20 hlm). Tidak dipakai.
- `ski_barthel_prov_38.csv` adalah Tabel 8.17 (hlm cetak 313, indeks PDF 351), diekstrak dengan `analysis/gonogo/ekstrak_ski_barthel.py`.
  - **Label 6 baris Tanah Papua di PDF tergeser.** Tercetak: PBD, Papua, PSel, PTeng, PPeg, PBD.
  - Urutan dipulihkan ke urutan baku (PB, PBD, Papua, PSel, PTeng, PPeg) berdasarkan N tertimbang. Dengan urutan ini, rata |log(N / N harapan)| = 0,065, sedangkan dengan label tercetak 0,657. Sebagai pembanding, 32 provinsi lain 0,014.
  - Kolom `provinsi_tercetak` menyimpan label asli.
- `bps_lansia_pct_prov_2025.csv`: BPS tabel Mjc3OSMy, "Persentase Penduduk Berumur 60 Tahun ke Atas menurut Provinsi dan Jenis Kelamin", 2025. Disalin dari DOM halaman bps.go.id. Nasional 11,97% (cocok dengan SUPAS 2025).
- `bps_nakes_prov_2025.csv/.xlsx`: BPS "Jumlah Tenaga Kesehatan Menurut Provinsi, 2025" (diperbarui 24 Feb 2026), diunduh lewat tombol Unduh.
  - **Sumbernya sendiri memotong angka >=1.000 menjadi digit ribuan**, dan CSV/XLSX ikut terpotong. Contoh: DKI "2", Jabar "2", Jateng "3", Jatim "2", Indonesia "17".
  - Header kolom 1 bertuliskan "Tenaga Medis", padahal isinya tenaga keperawatan (Indonesia 583 ribu).
  - Kolom "Jumlah Tenaga Keterapian Fisik" sesuai namanya. Kolom ini menggabungkan fisioterapis, okupasi terapis, terapis wicara, dan akupunktur.
  - Tahun 2024 tidak tersedia ("Gagal Memuat").
