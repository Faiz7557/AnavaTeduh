# Analisis statistik TB Catch

Susunan folder sengaja sama dengan repositori, sehingga skrip berjalan tanpa diubah. Dibuat dengan Python 3.13.

## Menjalankan ulang

Jalankan dari folder ini:

```
pip install -r requirements.txt
python -X utf8 -W ignore TB-Catch/rancangan/perkuat.py
python -X utf8 -B TB-Catch/rancangan/analisis.py
python -X utf8 -W ignore TB-Catch/rancangan/uji_serangan.py 1
python -X utf8 -W ignore TB-Catch/rancangan/uji_model.py
```

`uji_serangan.py` menerima bagian 1, 2, atau 3.

## Metode dan hasil

| Pertanyaan | Metode | Hasil | Skrip |
|---|---|---|---|
| Berapa kasus yang tak terlihat? | Capture–recapture (angka resmi studi), dua model | Dari 100 kasus: 14 belum terdiagnosis (7–20), 13 tak dilaporkan | `analisis.py` |
| Siapa yang lebih sering tak dilaporkan? | Rasio risiko, rentang 95% dari simulasi | Swasta 2,6; klinis 2,7; anak 1,7; luar paru 1,4 | `perkuat.py` |
| Seberapa timpang? | Porsi kasus dibanding porsi yang hilang | Swasta 35% dan 58%; anak 20% dan 29% | `perkuat.py` |
| Apa ciri daerah yang bocor? | Meta-regresi dua faktor (REML), 31 daerah | R² 0,51; uji silang 0,36 | `perkuat.py`, `uji_model.py` |
| Cukupkah satu jalur? | Plafon satu jalur, dua model | Laporan 86% (80–93); skrining 87% (86–88) | `perkuat.py` |
| Ada berapa wajah TB? | K-Means k = 4, diperiksa dengan Ward | 20, 10, 7, dan 1 provinsi; siluet 0,41; ARI 0,86 | `analisis.py`, `uji_serangan.py 2` |
| Apakah keberhasilan mengelompok? | Moran's I dan LISA | 0,30, berasal dari Tanah Papua | `analisis.py`, `uji_serangan.py 2` |
| Daerah mana yang bocornya bukan kebetulan? | Diagram corong, koreksi FDR 5% | 5 dari 31 daerah | `perkuat.py` |
| Berapa resep untuk mengenali RS senyap? | Uji binomial, daya 80% | ±21 resep | `perkuat.py` |
| Seberapa besar uji coba? | Ukuran sampel, selisih dalam selisih | ±370 catatan per daerah per tahap | `perkuat.py` |

Rasio risiko belum disesuaikan antarfaktor, dan seluruh hubungan di sini bukan sebab-akibat. Porsi kasus dihitung dari jumlah kasus studi sehingga bersifat indikatif.

## Isi

- `TB-Catch/rancangan/data/`: data studi per daerah dan per fasilitas, `hasil.json`, `perkuat.json`, dan keluaran uji di `hasil_uji/`.
- `TB-Catch/rancangan/gambar/`: grafik kerja K0–K11 (PNG dan SVG).
- `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb`: eksplorasi awal dari data mentah.
- `analysis/modeling_v2/`: empat model pendukung prototipe.
- `analysis/data/`: data mentah, data olahan, dan peta. Asal datanya ada di `raw_gonogo/tb/SUMBER.md`.

Dataset rontgen TBX11K (3,3 GB) tidak disertakan. Cara mengunduhnya ada di `SUMBER.md`.

## Sumber utama

Studi Inventori TBC 2023–2024 dan Laporan Kinerja Ditjen P2 2026 (Kemenkes), WHO 2024–2025, serta BPS 2025.
