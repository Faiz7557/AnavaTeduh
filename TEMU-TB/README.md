# TEMU-TB — Paket Lengkap Riset, Data & Infografis KIS ANAVA #21

> **Judul Karya**: *YANG TAK TERHITUNG: Memetakan Ratusan Ribu Kasus TB yang Hilang, Mengirim Rontgen ke Tempat yang Tepat*  
> **Kompetisi**: Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada  
> **Subtema**: *Social Inequality* · **Target SDGs**: SDG 3 (3.3 & 3.8) & SDG 10 (10.2)

Seluruh berkas riset, audit klaim, dataset, notebook, figur ilmiah, rancangan isi infografis, aset grafik vektor, dan 5 variasi poster A3 300 DPI disatukan di folder ini.

---

## Struktur Folder

| Folder | Isi Utama | Jumlah File |
| :--- | :--- | :---: |
| **`01_Riset_dan_Uji_GoNoGo/`** | Uji Go/No-Go (`13_UJI_GO_NO_GO_TB.md`), kurasi arsitektur & implementasi (`14_KURASI_LANJUTAN_TB.md`), `CLAIMS_REGISTER_TB.md`, `CAD_METRIK_TBX11K.json`, `REGISTER_HIPOTESIS_TB.csv`, `REPRO_TB.json`, `tb_kasus_hilang.json`, dan `SUMBER_DATA_TB.md`. | 8 |
| **`02_Blueprint_Infografis/`** | Dokumen blueprint isi lengkap (`Rancangan_Isi_Infografis_TB_KASUS_HILANG.docx` & `.md`) + subfolder `svg_tb/` berisi 10 aset grafik poster editorial (`.svg` + `.png` 260 DPI). | 22 |
| **`03_Poster_A3_5_Desain/`** | 5 variasi desain poster A3 portrait 300 DPI (`3508×4960 px`, `.png` + `.html`) beserta `scripts/` pembuat aset, DOCX, dan poster. | 16 |
| **`04_Notebook_dan_Figur_Analisis/`** | Notebook analisis end-to-end (`03_TB_KASUS_HILANG_EndToEnd.ipynb`), skrip pra-analisis & demo CAD (`siapkan_data_tb.py`, `uji_paradoks_tb.py`, `latih_cad_tbx11k.py`), dan seluruh 18 figur ilmiah (`figures/tb_01`–`tb_18`). | 22 |
| **`05_Dataset_TB/`** | Seluruh 18 dataset CSV terolah (`processed/`, termasuk `tb_cad_prediksi.csv`) dan 10 berkas sumber mentah (`raw/`, termasuk data WHO, BPS, Jateng, SKI, parameter literatur, & `profil_2023_bab6.pdf`). | 28 |

---

## Daftar 5 Variasi Desain Poster A3 (`03_Poster_A3_5_Desain/`)

1. **`01_TEMU_TB_Clinical_Panoramic_Architectural.png`** — Hero panoramik klinis + *analytical bento* + skema *cross-section* mobil rontgen `T→E→M→U` + mockup `TEMU-Rute`.
2. **`02_TEMU_TB_Editorial_Ribbon_Storytelling.png`** — 3 pita cerita penuh + kartu berbingkai + 3 layar mockup (`Peta`, `Rute`, `Baca`) + akrostik vertikal `T·E·M·U`.
3. **`03_TEMU_TB_HighContrast_Magazine_DarkBand.png`** — Majalah data kontras tinggi + blok bernomor `01–11` + pita gelap radiologis penuh di tengah.
4. **`04_TEMU_TB_DualTone_Systems_Atlas.png`** — Kontras 2 *mega-frame* (Atlas Masalah Krimson vs Sistem Solusi Teal) + tangga implementasi `01–04` + matriks 4 klaster.
5. **`05_TEMU_TB_Humanist_Illustrated_Dashboard.png`** — Ilustrasi hero warga (4/5 tercatat vs 1/5 tak terhitung + pancaran rontgen) + *leaderboard* 5 provinsi hilang tertinggi + dua mockup miring.

> **Catatan Reproduksibilitas**: Berkas asli di `analysis/` dan `Knowledge Base/` tetap dipertahankan agar path relatif notebook dan skrip build tetap berjalan tanpa error.
