# Paket lengkap TB Catch

Karya tim 49/51 (KIS_015) untuk Kompetisi Infografis Statistika ANAVA #21, subtema Social Inequality.

| Folder | Isi |
|---|---|
| `01_karya/` | Poster A3 (PNG, 300 ppi) dan deskripsi karya (PDF) |
| `02_aset_figma/` | Poster, panel, ilustrasi, dan komponen dalam SVG yang bisa diedit di Figma |
| `03_analisis_statistik/` | Data, skrip, notebook, hasil, dan uji ulang analisis |
| `04_dokumen_editable/` | Rancangan cerita dan deskripsi dalam Word |

Prototipe aplikasi ada di `prototype-tb/`, dan kode pembuat poster ada di `TB-Catch/rancangan/`.

Untuk merakit ulang, jalankan dari akar repositori:

```
python -X utf8 TB-Catch/rancangan/draf/figma.py
npx svgo@4.1.0 --config TB-Catch/rancangan/draf/svgo.config.mjs -r -f TB-Catch/paket_lengkap/02_aset_figma
python -X utf8 TB-Catch/rancangan/paket.py
```

Surat orisinalitas tidak disertakan karena memuat data pribadi.
