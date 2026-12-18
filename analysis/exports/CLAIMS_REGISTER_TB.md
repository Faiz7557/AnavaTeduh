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