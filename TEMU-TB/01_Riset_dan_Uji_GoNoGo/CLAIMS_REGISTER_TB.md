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

## Klaim Pemodelan v2 (4 Lapisan — Riset & Validasi Mendalam)

| Klaim | Nilai | Label | Sumber/Seksi |
|---|---|---|---|
| Korelasi keterpencilan geografis vs TC & TSR 2025 | rho(TC)=-0.19; rho(TSR)=-0.56 (retensi lebih peka geografi) | `[HASIL HITUNG TIM]` | Model 1 v2 |
| Paket Intervensi MATCH 38 provinsi (koreksi DOB Papua) | Segmen A: 7, B: 7, C: 16, D: 5, E: 1 (Papua Peg.), F: 2 | `[HASIL HITUNG TIM]` | Model 1 v2 |
| Spatial Lag SAR-ML 38 provinsi vs OLS | rho=0.12 (LR p=0.62); AIC OLS 110.6 vs SAR 112.4 | `[HASIL HITUNG TIM]` | Model 1 v2 |
| Transmisi v2 berstruktur risiko (laten 30%, 2024) | 18% populasi risiko tinggi menyumbang 34.1% insidensi | `[SIMULASI]` | Model 1 v2 |
| Transmisi v2: S1 (CDR 90% saja) vs S2 (+TSR 90%) | Kematian dicegah 559 rb -> 753 rb (+194 rb dari retensi TSR) | `[SIMULASI]` | Model 1 v2 |
| Transmisi v2: S3 (+TPT 3HP) & S4 (+Kendali Risiko) | Insidensi 2030: 138 & 132/100k; 867-883 rb kematian dicegah | `[SIMULASI]` | Model 1 v2 |
| Realokasi gravitasi lintas batas 6 kota Jateng | Kab. Semarang 55.4%->86.6%; Klaten tetap 35.7% (nyata tertinggal) | `[SIMULASI]` | Model 2 v2 |
| MILP Adil v2b (Lintas Batas + NNS + TCM + Ekuitas) | 2,602 kasus (Rp7.4 jt/kasus; 3.90x proporsional umum); 7/7 kab Bayes | `[SIMULASI]` | Model 2 v2 |
| Price of Fairness MILP v2a vs v2b Adil | 2.26% (2,663 -> 2,602 kasus untuk menjangkau 7/7 kab tertinggal) | `[SIMULASI]` | Model 2 v2 |
| Nilai tambah penargetan NNS (MILP v2b vs v2c Umum) | 1.85x kasus ditemukan (2,602 vs 1,408 kasus; Rp7.4 jt vs Rp13.6 jt) | `[SIMULASI]` | Model 2 v2 |
| Validasi eksternal CAD zero-leakage (3 negara, n=576) | AUC turun 0.998 (TBX11K) -> 0.684 (AS 0.654, Tiongkok 0.777, India 0.570) | `[PROTOTIPE]` | Model 3 v2 |
| Diagnostik shortcut learning TBX11K (border+intensitas) | AUC 0.717 tanpa anatomi paru; bukti perlunya CAD lokal & kalibrasi | `[HASIL HITUNG TIM]` | Model 3 v2 |
| Simulator CAD-agnostic lapangan (AUC 0.90 vs TBScreen.AI) | TPP 45.4 tes TCM/150 org (AUC 0.90) vs 32.9 (TBScreen.AI); Riwayat TB 114.2 | `[SIMULASI]` | Model 3 v2 |
| Model risiko LTFU/TSR 6 bln & TPT 3HP (Jateng vs Papua 3T) | AUROC 0.71-0.77; Top-30% tangkap 54-58% LTFU; Papua TSR 55.1%->67.5% (+PMO) | `[SIMULASI]` | Model 4 v2 |

**Tidak boleh diklaim (v2):** hasil realokasi gravitasi lintas batas sebagai data domisili resmi SITB; skor risiko LTFU atau proyeksi Papua 3T sebagai data klinis pasien nyata (seluruhnya [SIMULASI] berbasis aHR literatur); performa TBScreen.AI UGM pada kurva binormal sebagai validasi independen tim; OOD quality gate browser sebagai pengganti pemeriksaan kualitas radiografer.
