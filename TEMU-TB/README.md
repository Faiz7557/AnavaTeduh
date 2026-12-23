# Arsip TEMU·TB v2.0

**Edisi aktif bernama [TB Catch](../TB-Catch/README.md)**. Gunakan [rancangan isi terbaru](../TB-Catch/Blueprint.pdf), [register BC01–15](../TB-Catch/Register.md) dan [lima desain](../TB-Catch/Galeri.html). Berkas berlabel final di bawah merupakan versi terdahulu.

> **Judul Karya (v2.0)**: *YANG TAK TERHITUNG: Membedah Dua Jenis Kasus TB yang Hilang di Indonesia & Mengarahkan Orkestrasi Skrining Berbasis Data Menuju 2030*  
> **Tim**: Tim **Niche** · Universitas Airlangga  
> **Kompetisi**: Kompetisi Infografis Statistika (KIS) ANAVA #21 — FMIPA Universitas Gadjah Mada  
> **Subtema**: *Social Inequality* · **Target SDGs**: SDG 3 (3.3 & 3.8) & SDG 10 (10.2)

Seluruh berkas riset, pemodelan 4 lapisan v2 (`analysis/modeling_v2/`), register **50 klaim** & **68 parameter**, sidik reproduksibilitas `REPRO_TB_V2.json`, rancangan isi infografis v2.1, Deskripsi Karya resmi (A4 Times New Roman 12 pt, 150–300 kata), aset grafik vektor *Warm Pulmonology Editorial 2.0*, tangkapan layar asli `prototype-tb` v2.0, serta poster final A3 300 PPI (`3508×4961 px`) disatukan dan disinkronkan di folder ini.

---

## Struktur Folder

| Folder | Isi Utama |
| :--- | :--- |
| **`01_Riset_dan_Uji_GoNoGo/`** | Uji Go/No-Go (`13_UJI_GO_NO_GO_TB.md`), kurasi lanjutan (`14_KURASI_LANJUTAN_TB.md`), **`CLAIMS_REGISTER_TB.md` (50 klaim)**, **`REPRO_TB_V2.json`**, `REPRO_TB.json`, `CAD_METRIK_TBX11K.json`, `REGISTER_HIPOTESIS_TB.csv`, dan `SUMBER_DATA_TB.md`. |
| **`02_Blueprint_Infografis/`** | Blueprint isi v2.1 (`Rancangan_Isi_Infografis_TB_KASUS_HILANG.md` & `.docx`), Deskripsi Karya siap kirim (`KIS_Deskripsi_KIS21-NICHE_Niche.pdf` & `.docx`), + `svg_tb/` berisi seluruh aset grafik *Warm Pulmonology Editorial* (`.svg` + `.png` 300 DPI). |
| **`03_Poster_A3_5_Desain/`** | Poster final v2.0 (`06_TEMU_TB_v2_Warm_Pulmonology_Editorial.png` & salinan siap submisi `KIS_Karya_KIS21-NICHE_Niche.png`, `3508×4961 px` @ 300 DPI) + arsip 5 variasi awal (`01`–`05`) + tangkapan layar asli `prototype-tb` v2.0 (`screenshots/`) + skrip build (`scripts/`). |
| **`04_Notebook_dan_Figur_Analisis/`** | Notebook analisis end-to-end (`03_TB_KASUS_HILANG_EndToEnd.ipynb`), skrip pra-analisis & demo CAD, dan seluruh figur ilmiah (`figures/`). |
| **`05_Dataset_TB/`** | Dataset terolah v1 (`processed/`), keluaran 4 lapisan pemodelan v2 (`processed/v2/`, 13 berkas), dan sumber mentah + `parameter_literatur_tb.csv` (**68 parameter**) di `raw/`. |
| **`06_Dokumen_Perancangan/`** | `00_STATEMENT_OF_INTENT_V2.md`, `01_PRD.md` (v2.0), `02_TRD.md`, `03_Design_Brief.md`, `04_App_Flow.md` (v2.0), `05_Backend_Schema.md`, & `06_Implementation_Plan.md`. |

---

## Poster Unggulan & Berkas Siap Submisi (`03_Poster_A3_5_Desain/` & `02_Blueprint_Infografis/`)

- **★ `KIS_Karya_KIS21-NICHE_Niche.png`** (= `06_TEMU_TB_v2_Warm_Pulmonology_Editorial.png`, **3508×4961 px @ 300 DPI**) — Selaras penuh dengan `prototype-tb` v2.0 (*Warm Pulmonology Editorial* Blush–Oxblood–Wine), 3D Paru Kaca-Koral, 6 Segmen Paket Intervensi MATCH + koreksi DOB Papua 2022, keterpencilan geografis (`ρ TSR −0,56` vs `ρ TC −0,19`), MILP Adil v2b (`2.602` kasus · `Rp7,4 jt/kasus` · `3,90×` · *Price of Fairness* `2,26%`), uji eksternal CAD 3 negara (`AUC 0,998→0,684`), transmisi v2 berstruktur risiko (laten `30%`, `−753 s.d. −883 rb` kematian), 2 tangkapan layar nyata `prototype-tb` v2.0, dan QR Code Audit 50 klaim.
- **★ `KIS_Deskripsi_KIS21-NICHE_Niche.pdf` & `.docx`** — Deskripsi Karya A4 Times New Roman 12 pt, spasi 1,15, rata kanan-kiri, 150–300 kata sesuai ketentuan KIS ANAVA #21.
