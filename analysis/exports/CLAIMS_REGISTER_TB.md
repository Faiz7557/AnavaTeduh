# Register Klaim — TB Kasus Hilang

Setiap angka di kanvas wajib ada di tabel ini. Dihasilkan otomatis oleh `03_TB_KASUS_HILANG_EndToEnd.ipynb`.

| Klaim | Nilai | Label | Sumber/Seksi |
|---|---|---|---|
| Estimasi TB Indonesia 2024 | 1,080,000 (905,000-1,230,000) | `[DATA RESMI]` | WHO GTB |
| Kematian TB 2024 | 126,000 | `[DATA RESMI]` | WHO GTB |
| Kasus ternotifikasi 2024 | 839,018 | `[DATA RESMI]` | WHO GTB |
| Celah estimasi-notifikasi 2024 | 240,982 (65,982-390,982) | `[HASIL HITUNG TIM]` | Seksi 2 |
| Akumulasi celah 2015-2024 | 3,797,628 | `[HASIL HITUNG TIM]` | Seksi 2 |
| Tambahan kasus ke CDR 90% (2024) | 132,982 | `[HASIL HITUNG TIM]` | Seksi 2 |
| TC nasional 2025 | 79% | `[DATA RESMI]` | BPS |
| Provinsi TC 2025 >= 90% | 2 dari 38 | `[DATA RESMI]` | BPS |
| TC terendah 2025 | Papua Pegunungan 41% | `[DATA RESMI]` | BPS |
| Kepulauan Riau: IPM vs TC | IPM 80.5, TC 50% | `[DATA RESMI]` | BPS |
| rho(TC 2025, kemiskinan) | -0.11 | `[HASIL HITUNG TIM]` | Seksi 6 |
| rho(TC 2025, IPM) | -0.03 | `[HASIL HITUNG TIM]` | Seksi 6 |
| rho(TC 2024, TC 2025) | 0.95 | `[HASIL HITUNG TIM]` | Seksi 3 |
| Provinsi kaya tapi hilang | Bengkulu, Kepulauan Riau, Kalimantan Timur, Sumatera Barat, Kepulauan Bangka Belitung, Jambi, Sulawesi Selatan, Sulawesi Utara, Aceh | `[HASIL HITUNG TIM]` | Seksi 8 |
| Theil antar 3 wilayah | 46% | `[HASIL HITUNG TIM]` | Seksi 5 |
| Konsentrasi 80% kasus hilang 2022 | 16 dari 34 provinsi | `[HASIL HITUNG TIM]` | Seksi 5 |
| Moran's I porsi hilang | 0.14 (p=0.044) | `[HASIL HITUNG TIM]` | Seksi 7 |
| Provinsi P(top-5 hilang) >= 0,8 | Jawa Timur, Jawa Tengah | `[SIMULASI]` | Seksi 4 |
| Optimal vs proporsional (Jateng) | +139%; median skenario 2.36x | `[SIMULASI]` | Seksi 11 |
| Tambahan kasus ke TC 90% (2022) | 213,153 | `[HASIL HITUNG TIM]` | Seksi 13 |

**Tidak boleh diklaim:** akurasi CAD model tim sebagai kinerja di Indonesia; penurunan kematian akibat platform; kausalitas dari korelasi provinsi; angka WHO edisi berbeda dicampur; parameter akurasi Seksi 12b sebagai fakta.

## Klaim lanjutan (Seksi 15-22)

| Klaim | Nilai | Label | Sumber/Seksi |
|---|---|---|---|
| Insidensi 2030 bila tren berlanjut | 365/100k (P5-P95 276-502) vs target 65 | `[SIMULASI]` | Seksi 15 |
| Laju penurunan insidensi yang dibutuhkan | -25.6%/th (historis 2015-2024 +1.8%/th) | `[HASIL HITUNG TIM]` | Seksi 15 |
| Kematian 2030 bila tren berlanjut | 43.2/100k vs target 6 | `[SIMULASI]` | Seksi 15 |
| Provinsi TC>=90% pada 2030 (laju nasional) | 11 dari 38 | `[SIMULASI]` | Seksi 15 |
| Rasio diagnosis SKI / notifikasi nasional | 1.06 | `[HASIL HITUNG TIM]` | Seksi 16a |
| Provinsi tipe celah pelaporan | Aceh, Bengkulu, DI Yogyakarta, Nusa Tenggara Barat, Nusa Tenggara Timur, Kalimantan Selatan, Sulawesi Barat, Papua | `[HASIL HITUNG TIM]` | Seksi 16a |
| Kab/kota Jateng P(TC<70%)>=0,9 | Kab. Banjarnegara, Kab. Purworejo, Kab. Magelang, Kab. Boyolali, Kab. Klaten, Kab. Wonogiri, Kab. Semarang | `[HASIL HITUNG TIM]` | Seksi 16b |
| Kasus TB terkait merokok 2024 | 152,000 | `[DATA RESMI]` | WHO / Seksi 17 |
| Kasus TB terkait diabetes 2024 | 77,000 | `[DATA RESMI]` | WHO / Seksi 17 |
| Insidensi 2030, CDR 90% pada 2027 (model) | 195/100k | `[SIMULASI]` | Seksi 18 |
| Kematian dicegah 2025-2035, CDR 90% pada 2027 | 669,432 (P5-P95 583,727-723,073) | `[SIMULASI]` | Seksi 18 |
| ICER rontgen+CAD vs pasif | 0.07x PDB/kapita; P(<1x PDB) 100% | `[SIMULASI]` | Seksi 19 |
| Beban ekonomi kasus hilang 2024 | Rp93 triliun (P5-P95 45-150) | `[SIMULASI]` | Seksi 19 |
| Sampel validasi CAD lokal (prev 1%, +-5%) | 13,830 orang disaring | `[HASIL HITUNG TIM]` | Seksi 20 |
| Uji lolos FDR q<0,10 | 2 dari 16 | `[HASIL HITUNG TIM]` | Seksi 22 |
| CAD demo tim di TBX11K (split val resmi) | AUC 0.998 (0.996-0.999); Se 90.5% / Sp 99.7% pada ambang TPP; n=1,800 | `[PROTOTIPE]` | Seksi 12a & 20 |

**Tidak boleh diklaim (lanjutan):** angka CEA dan model transmisi sebagai hasil terukur (semuanya [SIMULASI]); rasio diagnosis/notifikasi sebagai angka under-reporting resmi; kinerja CAD dari kohort sintetis Seksi 20.
