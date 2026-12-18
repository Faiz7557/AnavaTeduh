# Pasokan layanan rehabilitasi dan perawatan fungsional lansia di Indonesia, dan ketimpangan wilayahnya

Researcher notes, compiled 2026-12-18. Legend: [VERIFIED-FETCH] = page fetched and read; [SNIPPET] = from a search-result snippet or a secondary aggregator only, so check it before citing in the proposal.

## 1. Physiotherapists (fisioterapis): how many, how many needed, per-province data

### Takeaway
The only national count is from the professional body: 16,527 registered physiotherapists (IFI, July 2024), against an estimated need of 35,000–40,000. IFI's 2026 statement put the shortage at about 26,000. I could not get per-province counts in machine-readable form. BPS has a provincial table with a "Tenaga Keterapian Fisik" column, but the web page renders no data for automated fetching.

### Cited Findings
- IFI figure: 16,527 registered physiotherapists as of July 2024; an ideal need of 35,000–40,000 by 2025 [SNIPPET, attributed to IFI via a news search summary] — [CNBC Indonesia, 30 Sep 2024](https://www.cnbcindonesia.com/news/20240930093219-4-575606/kebutuhan-fisioterapis-melonjak-setahun-butuh-22-juta-orang). The same CNBC headline says "2.2 million needed per year", which comes from World Physiotherapy. That number does not fit any national figure, so **do not use it**.
- Conflicting count: detik.com says "more than 25,000 physiotherapists" are spread across Indonesia [SNIPPET] — [detik Health](https://health.detik.com/kebugaran/d-8350551/disangka-mirip-dokter-spkfr-oleh-netizen-asosiasi-fisioterapi-angkat-bicara). The gap with 16,527 likely comes from different definitions or years (IFI-registered vs total including non-members or STR holders). It is not resolved.
- IFI Chair Parmono Dwi Putro (IFI conference, 11–13 June 2026) put the shortage at about **26,000 physiotherapists**, a figure he said was based on BPJS Kesehatan financing and regulation data. He cited the rule of at least 1 physiotherapist per puskesmas and "12,000-something" puskesmas, and estimated 10–15 years to close the gap. The article gives no total headcount and no distribution by region [VERIFIED-FETCH] — [Times Indonesia, ~June 2026](https://timesindonesia.co.id/indonesia-positif/596157/atasi-kekurangan-26000-fisioterapis-ifi-dorong-sinergi-perguruan-tinggi-penuhi-kebutuhan-nasional).
- BPS table "Jumlah Tenaga Kesehatan Menurut Provinsi, 2025" (also a 2023 edition). It is province-level (38 provinces) and annual, and the source data is the Kemenkes compilation. Both the ID and EN pages returned only the title, with no table body and no XLS/CSV link (the page is JS-rendered) [VERIFIED-FETCH: no data] — [BPS 2025 (ID)](https://www.bps.go.id/id/statistics-table/3/YVdwSFJHRjRVVkJqWlRWRU9EQkhNVFY0UjB4VVVUMDkjMyMwMDAw/jumlah-tenaga-kesehatan-menurut-provinsi.html?year=2025); [BPS 2023 (EN)](https://www.bps.go.id/en/statistics-table/3/YVdwSFJHRjRVVkJqWlRWRU9EQkhNVFY0UjB4VVVUMDkjMw==/jumlah-tenaga-kesehatan-menurut-provinsi.html?year=2023). Format: HTML table with a download button (XLSX/CSV) once rendered in a browser. The coordinator warned that the web view truncates values ≥1000, so open the table in a real browser and use "Unduh". Kab/kota tables exist on the provincial BPS sites, e.g. [Jateng 2024](https://jateng.bps.go.id/id/statistics-table/3/YVdwSFJHRjRVVkJqWlRWRU9EQkhNVFY0UjB4VVVUMDkjMw==/jumlah-tenaga-kesehatan-menurut-kabupaten-kota-di-provinsi-jawa-tengah--2024.html?year=2024) and [Kaltim 2024](https://kaltim.bps.go.id/en/statistics-table/3/YVdwSFJHRjRVVkJqWlRWRU9EQkhNVFY0UjB4VVVUMDkjMyM2NDAw/jumlah-tenaga-kesehatan-menurut-kabupaten-kota-di-provinsi-kalimantan-timur.html?year=2024).
- Category definition: the BPS SIRUSA variable for health-worker type includes "Tenaga keterapian fisik", tied to the activity *Kompilasi Data Kesehatan 2024* [SNIPPET] — [SIRUSA BPS](https://sirusa.bps.go.id/metadata/variabel/225198). "Keterapian fisik" covers physiotherapists, occupational therapists, speech therapists and acupuncturists, so it **overstates physiotherapists alone**.
- Example of a provincial figure: NTT, keterapian fisik workers = 165 (2022), 181 (2023), 211 (2024), using the broad category definition [SNIPPET] — [Sasando NTT Satu Data](https://sasando.nttprov.go.id/dataset-sektoral/43dc4dc7-e5aa-4eaf-a7f3-767cdfd2ff7c/download/pdf).

### Inferences
- With roughly 10,200 puskesmas (see section 2) and 16.5k physiotherapists, most of whom work in hospitals and private clinics in big cities, the 1-physiotherapist-per-puskesmas minimum is almost certainly unmet in most puskesmas. I found **no official % of puskesmas that have a physiotherapist**.
- For the inequality analysis, use the BPS provincial XLSX (keterapian fisik), divided by the BPS 60+ population per province. Label it "terapis fisik per 100k lansia" and state that the numerator is the broad category.

### Gaps
- No official Kemenkes (SISDMK / SATUSEHAT SDMK) per-province physiotherapist count was retrieved. The SISDMK dashboard (sisdmk.kemkes.go.id) needs a browser. Also not checked: the Profil Kesehatan Indonesia 2024 annex tables, where the tenaga kesehatan per province tables usually sit. The Profil PDF is usually >5 MB, so it was not downloaded.
- I found no count of occupational therapists (terapis okupasi) on its own.

## 2. Regulation: physiotherapist per puskesmas; puskesmas counts

### Takeaway
Permenkes 19/2024 on puskesmas (set 24 Dec 2024, in force 31 Dec 2024; replaces Permenkes 43/2019) lists **fisioterapis among the minimum health-worker types** for every puskesmas (Pasal 21(1) huruf j). It allows occupational and speech therapists as optional additions. A new puskesmas needs only 75% of the minimum types (50% in remote areas), so a physiotherapist can legally be absent there.

### Cited Findings
- Pasal 21 ayat (1) huruf j lists "fisioterapis" among the minimum health-worker types. Pasal 21 ayat (3) lists "terapis okupasional" (huruf e) and "terapis wicara" (huruf a) as additional types [VERIFIED-FETCH] — [Pasal.id, Permenkes 19/2024](https://pasal.id/peraturan/permen/permenkes-no-19-tahun-2024); official PDF: [JDIH Kemenkes](https://jdih.kemkes.go.id/storage/documents/pdfs/2024permenkes019.pdf).
- Pasal 29: a new puskesmas must have 75% of the Pasal 21(1) worker types in general areas, and 50% in terpencil and sangat terpencil areas [VERIFIED-FETCH] — [Pasal.id](https://pasal.id/peraturan/permen/permenkes-no-19-tahun-2024).
- Pasal 40(2)(c) sets up the cluster that delivers "Pelayanan Kesehatan dewasa dan lanjut usia" (the ILP adult and elderly cluster). Pasal 40(3) requires that services be accessible on their own to groups including "kelompok disabilitas dan lanjut usia" [VERIFIED-FETCH] — [Pasal.id](https://pasal.id/peraturan/permen/permenkes-no-19-tahun-2024).
- Dates and what it replaces: set 24 Dec 2024, in force 31 Dec 2024; revokes Permenkes 43/2019 and parts of 44/2016 [SNIPPET] — [JDIH BPK](https://peraturan.bpk.go.id/Details/312837/permenkes-no-19-tahun-2024).
- Puskesmas counts: about 10,200 puskesmas nationally (RRI, 13 Jun 2026) [SNIPPET] — [RRI](https://rri.co.id/kesehatan/2490417/kemenkes-perluas-puskesmas-ramah-lansia-di-indonesia). The IFI chair said "12,000-something" [VERIFIED-FETCH] — [Times Indonesia](https://timesindonesia.co.id/indonesia-positif/596157/atasi-kekurangan-26000-fisioterapis-ifi-dorong-sinergi-perguruan-tinggi-penuhi-kebutuhan-nasional). **Conflict**: the official count is around 10.2k, and IFI's figure looks inflated.
- Older standard: Permenkes 65/2015 on Standar Pelayanan Fisioterapi [SNIPPET] — [peraturan.go.id bn1662-2015](https://peraturan.go.id/files/bn1662-2015.pdf). Its status after Permenkes 19/2024 is unclear.

### Inferences
- Policy frame for the proposal: the state already *requires* a physiotherapist in every puskesmas and accessible services for lansia, but the supply (~16.5k, mostly not in puskesmas) can't meet it. That gap is what a community, caregiver-led exercise or functional-training programme could fill.

### Gaps
- No official "% puskesmas memenuhi 9 jenis nakes" for 2024–2026 was retrieved. Kemenkes has published this indicator before (Profil Kesehatan). Get it from the Profil Kesehatan Indonesia 2024 annex.
- Puskesmas per province: BPS has "Jumlah Puskesmas menurut provinsi" tables. Not fetched.

## 3. Rehabilitation medicine specialists (Sp.KFR)

### Takeaway
There are about 1,100 Sp.KFR for about 34 million lansia, concentrated in Java and big-city hospitals. Some provinces have only 1–3. JKN pays for medical rehabilitation only at hospitals that have an Sp.KFR, so this specialist shortage gates covered physiotherapy.

### Cited Findings
- About 1,121 Sp.KFR. Every province has at least one, but some have only 1–3. Distribution table cites PERDOSRI Center 2023. About 40 graduates every six months from 7 universities [SNIPPET; page returned 403 to fetch] — [PPDS IKFR FK UB](https://ppds.fk.ub.ac.id/ikfr/en/analisa-kebutuhan-masyarakat/).
- PERDOSRI represents more than 1,000 members across 13 branches [SNIPPET] — [Cochrane Rehabilitation](https://rehabilitation.cochrane.org/indonesian-association-physical-medicine-rehabilitation).
- Need: a Kemenkes curriculum document says about 2,000 Sp.KFR are still needed for public and private hospitals; only 135 KFR subspecialists teach at education centres [SNIPPET, undated] — [SIAKPEL Kemenkes](https://siakpel.kemkes.go.id/upload/akreditasi_kurikulum/kurikulum-1-39313630-3731-4633-b232-343937313136.pdf).
- BPJS rule: medical rehabilitation for JKN-KIS participants can be done only by hospitals that have an SpKFR [SNIPPET] — [Hukumonline](https://www.hukumonline.com/berita/a/bpjs-kesehatan-terbitkan-3-peraturan-terkait-pelayanan-lt5b5fc993707d8?page=all).

### Inferences
- About 1,121 Sp.KFR for about 34 million lansia works out to roughly 3.3 per 100,000 older persons, before counting the rest of the population. This is my own calculation from the cited figures.

### Gaps
- No per-province Sp.KFR table was obtained; the UB page blocked fetch. No count of hospitals with an Instalasi Rehabilitasi Medik was found. Try the Kemenkes SIRS / RS Online "pelayanan rehabilitasi medik" filter.

## 4. Primary elderly care infrastructure: Posyandu Lansia, ILP, Puskesmas Santun Lansia, PJP

### Takeaway
Kemenkes reports wide formal coverage. As of June 2026: 8,911 puskesmas run ILP, 9,013 offer long-term care (PJP), and 7,887 are certified age-friendly. Moderate-to-total dependency is about 2.8% of screened lansia. The last national Posyandu Lansia count I found (100,470) is from 2018 data. Coverage indicators are uneven at kab/kota level.

### Cited Findings
- Indonesia Active Ageing Summit (12 Jun 2026, HLUN ke-30): **8,911 puskesmas** have implemented ILP, **9,013 puskesmas** provide long-term care (PJP), and **7,887** are age-friendly. About 6.8 million lansia had periodic health checks. Lansia population is about 34 million (nearly 12%). 95% of lansia lack physical activity, 58% have above-normal blood pressure, and 51% are overweight [VERIFIED-FETCH] — [Investortrust, 13 Jun 2026](https://investortrust.id/national/106323/kemenkes-gelar-indonesia-active-ageing-summit-2026-demi-transformasi-layanan-lansia). The primary release is at [Kemenkes: Menua dengan Sehat dan Bermartabat](https://www.kemkes.go.id/id/menua-dengan-sehat-dan-bermartabat-kemenkes-perkuat-layanan-untuk-lansia), which returned HTTP 503 when fetched.
- About 2.8% of lansia screened have moderate-to-total dependency and need long-term care [SNIPPET, attributed to the same Kemenkes release] — [Kemenkes (EN)](https://kemkes.go.id/eng/menua-dengan-sehat-dan-bermartabat-kemenkes-perkuat-layanan-untuk-lansia).
- **Conflicting age-friendly numbers**: RRI (13 Jun 2026) says about 8,000 age-friendly puskesmas out of about 10,200. Another outlet says 87% of puskesmas are "Puskesmas Santun Lansia" [SNIPPET] — [RRI](https://rri.co.id/kesehatan/2490417/kemenkes-perluas-puskesmas-ramah-lansia-di-indonesia).
- Older baseline (Dit. Kesehatan Keluarga, 2018 data, cited in a 2024 release): 4,835 of 9,993 puskesmas (48.4%) were age-friendly, and there were **100,470 Posyandu Lansia** [SNIPPET] — [Kemenkes: Indonesia Masuki Periode Aging Population](https://kemkes.go.id/id/indonesia-masuki-periode-aging-population).
- Policy: in March 2024 the Minister asked posyandu cadres to serve the whole life cycle, including lansia (the ILP posyandu model) [SNIPPET] — [Kemenkes](https://www.kemkes.go.id/id/menkes-budi-ajak-kader-posyandu-melayani-ibu-hamil-hingga-lansia).
- Kab/kota inequality example: lansia health service coverage in Riau was 75.8% in 2023 (down). It was lowest in Pelalawan (43.8%), Siak (49.2%) and Kampar (54.1%); the 2024 target was 80% [SNIPPET, journal citing Profil Kesehatan Riau] — [Jurnal UMSB](https://jurnal.umsb.ac.id/index.php/menarailmu/article/download/7523/pdf).

### Inferences
- The "9,013 puskesmas with PJP" figure measures whether a service exists on paper, not its intensity or quality. The binding constraint is staffing: physiotherapists and Sp.KFR. That makes "available but not functional" a credible problem statement, in the same spirit as the reference proposal's "inklusif di atas kertas".

### Gaps
- No current national or provincial Posyandu Lansia count (2023–2026). The Kemenkes SIGIZI/Komdat or Profil Kesehatan 2024 annex should have "persentase lansia mendapat skrining kesehatan sesuai standar" per province. That is the SPM indicator.
- No national figure on caregivers trained under PJP.

## 5. Caregiver and family programmes: Bina Keluarga Lansia (BKL, BKKBN)

### Takeaway
BKL groups exist down to village level and are the family-caregiver channel, and BKKBN's Sekolah Lansia runs within them. I found no national 2024–2026 count of BKL groups. Counts exist at kab/kota level through open-data portals and BKKBN SIGA.

### Cited Findings
- BKL = groups of families who have lansia, plus the lansia themselves. Sekolah Lansia runs within BKL as non-formal education for physical, mental and social health. Regulatory basis cited: Peraturan BKKBN 13/2019 [SNIPPET] — [GovInsider](https://govinsider.asia/indo-id/article/sekolah-lansia-sebagai-strategi-nasional-menghadapi-ageing-population).
- Kab-level examples: Jember had 264 registered BKL groups (Sistem Informasi Keluarga 2025) [SNIPPET]. A Demak open-data dataset "Jumlah Kelompok Bina Keluarga Lansia" (CSV/XLSX on CKAN) lists 1,213 for 2024 [SNIPPET, verify] — [Satu Data Demak](https://data.demakkab.go.id/km/dataset/jumlah-kelompok-bina-keluarga-lansia); [Satu Data Purbalingga: BKL aktif](https://data.purbalingga.go.id/hu/dataset/jumlah-bina-keluarga-lansia-bkl-aktif-di-kabupaten-purbalingga/resource/605059e9-c486-4142-a565-1272a368b43e).
- National compilation exists: BPS activity "Kompilasi Data Kelompok BKB, BKR, BKL, PIK-R, UPPKA dan PPKS 2024" [SNIPPET, metadata only] — [SIRUSA BPS](https://sirusa.web.bps.go.id/metadata/kegiatan/48680).

### Gaps
- No national or provincial BKL total was retrieved. SIGA BKKBN (siga.bkkbn.go.id) needs a browser and has kab/kec/desa granularity. No evidence was found of BKL caregiver training in exercise or functional skills.

## 6. Financing: JKN coverage of physiotherapy and rehabilitation; out-of-pocket costs

### Takeaway
Under JKN, physiotherapy and medical rehabilitation are capped at 2 sessions a week (8 a month) and must go through a hospital that has an Sp.KFR, under Perdirjampelkes BPJS 05/2018. IFI has contested the cap since 2018. Out-of-pocket rates of about Rp30k to Rp500k+ per session are snippet-level only.

### Cited Findings
- Perdirjampelkes BPJS Kesehatan No. 05/2018 (medical rehabilitation guarantee): physiotherapy is "dibatasi 2 kali maksimal dalam sepekan". BPJS letter No. 8920/I.2/0718 (18 Jul 2018). IFI rejected the cap as not evidence-based and driven by cost [VERIFIED-FETCH] — [JawaPos, 27 Jul 2018](https://www.jawapos.com/humaniora/1807270200/batasi-layanan-ikatan-fisioterapi-protes-aturan-baru-bpjs).
- BPJS: covered medical rehab must be done by the rehab-medicine specialist, 2 times a week (8 a month), only at hospitals with an SpKFR [SNIPPET] — [Hukumonline](https://www.hukumonline.com/berita/a/bpjs-kesehatan-terbitkan-3-peraturan-terkait-pelayanan-lt5b5fc993707d8?page=all); [Kontan](https://nasional.kontan.co.id/news/bpjs-kesehatan-batasi-pelayanan-fisioterapi).
- In 2026, IFI urged the government and BPJS to evaluate the physiotherapy referral system [SNIPPET] — search summary; the outlet was not identified, so treat it as unverified.
- Out-of-pocket: about Rp30,000 to Rp500,000+ per session at RSUD or general clinics (consumer-finance article, not official) [SNIPPET] — [Cermati](https://www.cermati.com/artikel/harga-fisioterapi); [Halodoc](https://www.halodoc.com/artikel/cek-harga-fisioterapi-dari-rp30-ribu-sampai-jutaan).
- JKN tariff standard: Permenkes 3/2023 on JKN service tariffs — [peraturan.go.id](https://www.peraturan.go.id/files/permenkes+-no-3-tahun-2023.pdf). Its rehab-specific line items were not extracted.

### Gaps
- Whether the 2018 cap was revised under KRIS / Permenkes 3/2023 is unknown. No price data for home-care physiotherapy was found. No 2024–2026 check of whether the 05/2018 rule is still in force.

## 7. Access barriers: digital literacy and phone ownership among lansia

### Takeaway
About a quarter to a third of lansia use the internet (26.42% in 2024, 34.13% in 2025), and about half use a mobile phone (52.23% in 2025). A digital-only intervention would therefore miss most lansia. Delivery should go through a caregiver or family smartphone, or a cadre.

### Cited Findings
- Lansia accessing the internet: 14.10% (2021), 19.42% (2022), 22.87% (2023), 26.42% (2024), 34.13% (2025). Lansia using a mobile phone: 52.23% in 2025. Source: BPS *Statistik Penduduk Lanjut Usia 2025* (released Dec 2025), via GoodStats, 16 Jan 2026 [VERIFIED-FETCH of the aggregator] — [GoodStats](https://data.goodstats.id/statistic/akses-internet-lansia-terus-meningkat-capai-34-pada-2025-FxJIB); primary: [BPS Statistik Penduduk Lanjut Usia 2025](https://www.bps.go.id/id/publication/2025/12/12/868d335b088dcddc3ddee052/statistik-penduduk-lanjut-usia-2025.html). The HTML viewer was empty when fetched; the PDF is likely >5 MB.
- **Conflict**: the 2024 lansia internet figure is 26.42% (GoodStats) vs 26.24% (other outlet) [SNIPPET] — [Katadata](https://katadata.co.id/digital/teknologi/6b0ad9e2c641c/studi-soroti-kesenjangan-digital-lansia-hanya-26-bisa-akses-internet). Mobile-phone use among lansia was reportedly 49.27% in 2024 [SNIPPET] — [GoodStats: 52% lansia menggunakan HP 2025](https://data.goodstats.id/statistic/52-lansia-indonesia-menggunakan-hp-pada-2025-mPzl6).
- National internet use for ages 5+: 72.78% in 2024 vs 69.21% in 2023 (Susenas 2024) [SNIPPET] — [BPS Statistik Telekomunikasi Indonesia 2024](https://www.bps.go.id/id/publication/2025/08/29/beaa2be400eda6ce6c636ef8/statistik-telekomunikasi-indonesia-2024). Provincial × urban/rural internet table: [BPS table 2/NDA2](https://www.bps.go.id/en/statistics-table/2/NDA2IzI=/persentase-penduduk-usia-5-tahun-ke-atas-yang-pernah-mengakses-internet-dalam-3-bulan-terakhir-menurut-provinsi-dan-klasifikasi-daerah.html). Format: HTML or XLSX, province × K/D, annual.
- Statistik Penduduk Lanjut Usia 2024 (released 31 Dec 2024; Susenas March 2024 + Sakernas August 2024) — [BPS](https://www.bps.go.id/id/publication/2024/12/31/a00d4477490caaf0716b711d/statistik-penduduk-lanjut-usia-2024.html). Its living-alone %, JKN ownership % and morbidity were not extracted.

### Inferences
- The 2025 jump (26% to 34%) may partly reflect a change in survey or method. Confirm against the BPS table before claiming a trend.
- Design implication: put the caregiver's phone at the centre (family or BKL member), with cadre-assisted Posyandu sessions as the offline channel.

### Gaps
- No province-level lansia internet or phone figures. The BPS publication has province annex tables; get the PDF manually.
- No data on smartphone ownership in households caring for lansia. No APJII 60+ breakdown was retrieved.
- No data on distance or travel time to rehab facilities for lansia. Possible proxy: the BPS Podes "jarak ke puskesmas / RS" village table — [BPS desa dengan sarana kesehatan menurut provinsi 2024](https://www.bps.go.id/id/statistics-table/3/TXpoNlpEWjNWWGczYnpSdFVVVnRSa1pPWlVwWmR6MDkjMyMwMDAw/jumlah-desa-sup-1--sup--kelurahan-yang-memiliki-sarana-kesehatan-menurut-provinsi.html?year=2024).
