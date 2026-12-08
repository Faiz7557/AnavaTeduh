# Audit Data & Status Ketersediaan — Folder Terpadu `analysis/`

**Kompetisi**: KIS ANAVA #21 FMIPA UGM  
**Topik Tercakup**: `DT-2` (*IMUN-FIN ATLAS* — Transformasi Digital) & `CC-1` (*TEDUH-ID* — Perubahan Iklim)  
**Prinsip Integritas**: **Nol data sintetis/palsu** untuk statistik resmi. Seluruh angka yang masuk ke model, grafik, JSON prototipe, dan `CLAIMS_REGISTER_*.md` diberi label ketat `[DATA RESMI]`, `[HASIL MODEL]`, `[SIMULASI/ASUMSI]`, atau `[KONTEKS MAKRO]`.

---

## 1. Struktur Folder Terpadu

```text
analysis/
├── DATA_AUDIT_DAN_STATUS.md                  # Dokumen ini (audit sumber & panduan drop-in)
├── fetch_all_data.py                         # Skrip penarik data publik resmi (idempoten)
├── 01_DT2_IMUN_FIN_ATLAS_EndToEnd.ipynb      # Notebook end-to-end DT-2 (7 seksi)
├── 02_CC1_TEDUH_ID_EndToEnd.ipynb            # Notebook end-to-end CC-1 (7 seksi)
├── data/
│   ├── fetch_manifest.json                   # Log teknis status unduhan seluruh endpoint
│   ├── shared/
│   │   ├── master_wilayah_38.csv             # Master 38 prov (dual kode BPS/Kemendagri + 34↔38 + koordinat + Quality Gate elevasi)
│   │   ├── bps_provinsi_38_indicators.csv    # 12 indikator resmi BPS 38 prov (Informal, Kemiskinan, NEET, TPT, Pop, PDRB/kap, UMP 2025-26, IPM 2024-25)
│   │   └── indo_38_prov.geojson              # Peta batas administrasi 38 provinsi (BIG/Kemendagri, EPSG:4326)
│   ├── raw_dt2/
│   │   ├── ojk_lpbbti/                       # 36 file Excel bulanan resmi OJK (Jan 2023 – Des 2025, memuat panel 48 bln Jan 2022–Des 2025) + Mapping Statistik LPBBTI.xlsx
│   │   ├── macro_context_dt2.json            # Angka makro resmi 2024–2026 (OJK Sep 2026, SNLIK 2026, BI QRIS, PPATK Judol, IASC OJK, IMDI 2025)
│   │   ├── snlik_2026_published_highlights.csv
│   │   ├── imdi_2025_published_highlights.csv
│   │   ├── imdi/                             # [OPSIONAL DROP-IN] Taruh Excel IMDI 2025 penuh (38 prov / 514 kab) di sini
│   │   └── snlik/                            # [OPSIONAL DROP-IN] Taruh tabel 38 prov SNLIK 2026 jika OJK/BPS telah merilis penuh
│   ├── raw_cc1/
│   │   ├── nasa_power/                       # Parquet harian 1981–2025 (624.568 baris), harian 2026 YTD (11.552 baris), jam-jaman 2024 38 prov (333.792) & 8 kota (70.272)
│   │   ├── cckp_cmip6/                       # 9 seri JSON resmi World Bank CCKP CMIP6 (SSP2-4.5 & SSP5-8.5, 2015–2100)
│   │   ├── cities_8_case_studies.csv         # 8 kota studi kasus (termasuk Yogyakarta/UGM & Boven Digoel)
│   │   ├── macro_context_cc1.json            # BMKG 2024–Agu 2026, Permenaker 5/2018 Lampiran I, BPJS TK BPU, benchmark FEB UGM & Lancet Countdown
│   │   └── bmkg/                             # [OPSIONAL DROP-IN] Taruh CSV/XLSX stasiun BMKG dari dataonline.bmkg.go.id untuk kalibrasi bias langsung
│   └── processed/                            # Dataset bersih hasil eksekusi notebook (.parquet & .csv)
├── exports/
│   ├── imun_fin_38.json                      # Bundel JSON statis prototipe web DT-2
│   ├── teduh_id.json                         # Bundel JSON statis prototipe web CC-1
│   ├── CLAIMS_REGISTER_DT2.md                # Register klaim otomatis DT-2 (anti-halusinasi)
│   └── CLAIMS_REGISTER_CC1.md                # Register klaim otomatis CC-1 (anti-halusinasi)
└── figures/                                  # Grafik 300 DPI siap kurasi infografis A3 (dt2_*.png & cc1_*.png)
```

---

## 2. Tabel Audit Sumber Data Resmi

| Dataset | Topik | Status | Cakupan Aktual | Sumber Resmi | Catatan Teknis |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **GeoJSON 38 Provinsi** | Shared | **TERSEDIA (100%)** | 38 poligon provinsi (termasuk 4 DOB Papua) | BIG/Kemendagri via `ardian28/GeoJson-Indonesia-38-Provinsi` | Join 38/38 terverifikasi (`Daerah Istimewa Yogyakarta` → `DI Yogyakarta`). |
| **BPS 38 Provinsi (12 Indikator)** | Shared | **TERSEDIA (100%)** | 38 provinsi (2024–2026) | BPS Sakernas, Susenas, PDRB, IPM, & SK Gubernur UMP | Informal 2025, Kemiskinan Mar 2025, NEET 2025, TPT Feb/Agu 2025, Populasi 2025, PDRB/kap 2024, UMP 2025–2026, IPM 2024–2025. |
| **OJK Statistik LPBBTI (Excel)** | `DT-2` | **TERSEDIA (48 BLN)** | **Jan 2022 – Des 2025** (36 file `.xlsx`, 1.704 baris prov-bln; 0 baris gagal *parse*) | `ojk.go.id` (Kanal IKNB/Fintech) | Transisi resmi **34 prov** (Jan 2022–Jun 2024, 30 bln) → **38 prov** (Jul 2024–Des 2025, 18 bln). Memuat Tabel 5 (Lender), Tabel 6 (Disbursement), Tabel 9 (Outstanding & TWP90), Tabel 11 (Gender & Usia `<19`, `19-34`, `35-54`, `>54`). |
| **OJK SJKPublic (Jan–Sep 2026)** | `DT-2` | **PORTAL INTERAKTIF** | Angka makro Sep 2026 tersedia (`Rp106,48 T`, `TWP90 5,36%`) | `https://data.ojk.go.id/SJKPublic` | Mulai Jan 2026 OJK migrasi ke portal ekspor dinamis. Taruh hasil ekspor CSV/XLSX 2026 ke `data/raw_dt2/ojk_lpbbti/` bila ingin memperpanjang panel sampai Sep 2026. |
| **IMDI 2025 (Komdigi)** | `DT-2` | **HIGHLIGHT + DROP-IN** | Skor nasional (`44,53`), 4 pilar, Top 5 & Bottom 2 terverifikasi | `https://imdi.sdmdigital.id` | Excel penuh 38 prov/514 kab mensyaratkan formulir email 1 menit. Notebook otomatis mendeteksi dan menggabungkannya jika file ditaruh di `data/raw_dt2/imdi/`. |
| **SNLIK 2026 (OJK/BPS/LPS)** | `DT-2` | **HIGHLIGHT + DROP-IN** | Nasional (`93,61%` vs `69,57%`), urban/rural, Top 3 literasi & inklusi | Rilis Resmi OJK/BPS/LPS 2026 | Tabel 38 provinsi penuh belum diterbitkan sebagai bulk CSV publik. Notebook otomatis memuat jika file ditaruh di `data/raw_dt2/snlik/`. |
| **NASA POWER Harian (38 Prov)** | `CC-1` | **TERSEDIA (100%)** | **1 Jan 1981 – 31 Okt 2026** (`636.120` baris prov-hari; 0 NaN pada suhu/RH/angin) | NASA Langley POWER API (`AG`) | Radiasi surya satelit CERES/SRB lengkap mulai **1 Jan 1984** (42 tahun penuh + 2026 YTD = **0 NaN** untuk WBGT luar ruang Liljegren; 45 tahun penuh 1981–2025 untuk Stull $T_w$). |
| **NASA POWER Jam-Jaman (2024 LST)** | `CC-1` | **TERSEDIA (100%)** | **38 prov** (`333.792` baris) + **8 kota studi kasus** (`70.272` baris), 0 NaN | NASA Langley POWER API (`RE`, `LST`) | Dipakai untuk kalibrasi termodinamika harian vs jam-jaman (13.908 hari), peta panas Permenaker 12×12 jam, dan *backtest* kontrafaktual rekor panas 2024. |
| **World Bank CCKP CMIP6** | `CC-1` | **TERSEDIA (100%)** | 9 seri resmi (`SSP2-4.5` & `SSP5-8.5`, 2015–2100 + anomali 2020–2039 & 2040–2059) | `cckpapi.worldbank.org/cckp/v1` | Anomali ensemble median Indonesia (`tas` & `tasmax`): SSP2-4.5 `+0,61°C` (2030s) / `+1,09°C` (2050s); SSP5-8.5 `+0,64°C` / `+1,48°C`. |
| **BMKG Stasiun Harian** | `CC-1` | **LOGIN-GATED DROP-IN** | Anomali nasional 2024–Agu 2026 & rekor 37,9°C Boven Digoel tersedia | `https://dataonline.bmkg.go.id` | Registrasi peneliti gratis diperlukan. Taruh file CSV/XLSX stasiun ke `data/raw_cc1/bmkg/` agar Seksi 1 notebook `02_CC1` otomatis menghitung RMSE & bias koreksi stasiun. |

---

## 3. Panduan Singkat Drop-In Opsional (Jika Ingin Memperkaya Sebelum Final)

1. **OJK 2026 (Jan–Sep 2026)**: Buka [data.ojk.go.id/SJKPublic](https://data.ojk.go.id/SJKPublic) → pilih *LPBBTI / Outstanding & TWP90 per Lokasi* → ekspor `.xlsx`/`.csv` ke `analysis/data/raw_dt2/ojk_lpbbti/` → jalankan ulang `01_DT2_IMUN_FIN_ATLAS_EndToEnd.ipynb`.
2. **IMDI 2025 Penuh**: Buka [imdi.sdmdigital.id](https://imdi.sdmdigital.id) → unduh tabel Excel 38 provinsi/514 kab → simpan ke `analysis/data/raw_dt2/imdi/` → jalankan ulang notebook `01_DT2`.
3. **BMKG Stasiun (Kalibrasi WBGT)**: Daftar gratis di [dataonline.bmkg.go.id](https://dataonline.bmkg.go.id) → unduh suhu maks (`Tx`), RH rata-rata, dan lama penyinaran (`ss`) 2020–2025 untuk 5–8 stasiun kunci (Sleman/Adi Sutjipto, Juanda Surabaya, Ahmad Yani Semarang, Sultan Mahmud Palembang, Hasanuddin Makassar, El Tari Kupang, Tanah Merah Boven Digoel) → simpan ke `analysis/data/raw_cc1/bmkg/` → jalankan ulang notebook `02_CC1`.
