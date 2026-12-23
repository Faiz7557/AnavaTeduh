# TB Catch • Angka Sama, Jalan Berbeda

Karya aktif KIS ANAVA #21 tim Niche tersedia di [TB-Catch](TB-Catch/README.md). Buka [galeri lima poster](TB-Catch/Galeri.html), [rancangan isi](TB-Catch/Blueprint.pdf), [register](TB-Catch/Register.md) atau [prototipe](prototype-tb/README.md). Materi TEMU-TB dan Teduh disimpan sebagai riwayat riset.

## Arsip Teduh — Atlas Stres Panas Kerja & Proteksi Pekerja Informal Indonesia

> **Karya Ilmiah Statistika (KIS) ANAVA #21 FMIPA UGM 2026** · Subtema Perubahan Iklim (SDG 1, SDG 8, SDG 13)  
> **Live Prototype:** https://anava-teduh.vercel.app

## Struktur Repositori

| Folder | Deskripsi |
| :--- | :--- |
| `prototype/` | Aplikasi web interaktif **Teduh** (React + TypeScript + Vite + Tailwind CSS + D3 + Recharts + ECharts), lengkap dengan Atlas 38 Provinsi, Kalender 12×12 & GEV, Simulator APBD BPJS TK BPU, Mode Pekerja (`TEDUH-Clock`), dan paket **Brand Kit** (`prototype/brand-kit/teduh-brand-kit.zip`). |
| `analysis/` | Pipeline analisis statistik & biometeorologi yang 100% *reproducible*: notebook end-to-end (`02_CC1_TEDUH_ID_EndToEnd.ipynb`), skrip akuisisi data (`fetch_all_data.py`), dataset mentah & terolah (`data/`), ekspor JSON (`exports/`), figur ilmiah (`figures/`), serta rancangan infografis (`infografis/`). |
| `Knowledge Base/` | Dokumentasi riset mendalam, katalog dataset, strategi metodologi, dan cetak biru solusi KIS ANAVA #21. |
| `Penyisihan/` | Panduan resmi babak penyisihan KIS ANAVA #21. |
| `Referensi Top 5 tahun lalu/` | Referensi visual karya Top 5 tahun sebelumnya. |

## Menjalankan Prototype Secara Lokal

```bash
cd prototype
npm install
npm test
npm run dev
```

## Validasi Ilmiah Utama (0 Data Sintetis)

- **Fisika WBGT:** Stull (2011) + Liljegren et al. (2008) + konservasi tekanan uap harian (paritas Python–TypeScript `< 10⁻⁶ °C`).
- **Validasi Jam-Jaman 2024:** `n = 13.908` provinsi-hari (`r = 0,981`, `RMSE = 0,50°C`).
- **Dasar Hukum K3:** Permenaker RI No. 5 Tahun 2018 (NAB Iklim Kerja ISBB/WBGT).
