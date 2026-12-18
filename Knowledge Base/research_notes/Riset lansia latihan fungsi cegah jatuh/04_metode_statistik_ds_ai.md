# Metode Statistik, Data Science & AI: (A) Diagnosis Penurunan Fungsi/Jatuh Lansia vs Ketimpangan Suplai Rehabilitasi, dan (B) Platform Latihan Rumah Cegah Jatuh (caregiver + fisioterapis in-the-loop)

Scope note: this is a method catalog for a statistics-infographic competition judged by FMIPA UGM statistics faculty. Each method lists: what it does, why it fits, data (concrete Indonesian public datasets), validation, pitfalls, key reference, and feasibility for a 2–3 student team in about 2 weeks. Feasibility codes: **H** = doable with public data, **M** = doable if scoped (pilot province, simulated data, or one key indicator), **L** = proposal or design only. Classic method references I know but did not re-open this session are marked "(std ref)". Verify page numbers and DOIs before putting them on a poster. Everything Indonesia-specific was searched this session, and anything not found is listed under Gaps.

**Feasibility at a glance (my synthesis, explained in the sections below):**

| Block | Method | Feas. |
|---|---|---|
| A | Projected lansia 2025–2045 (reuse BPS cohort-component projections, do not re-run them) | H |
| A | Physiotherapist stock-flow with Monte Carlo scenarios | M (graduate data is the bottleneck) |
| A | Need–supply composite index + quadrant + Monte Carlo rank stability | H |
| A | Clustering (K-Means/GMM/Ward) with silhouette | H |
| A | Theil T between/within-island decomposition; Gini/Lorenz | H |
| A | Global Moran's I + LISA at kab/kota (514) | M–H (depends on kab/kota supply data) |
| A | E2SFCA (puskesmas/RS rehab medik → lansia grid) | M for 1–2 pilot provinces; L nationally |
| A | Fay–Herriot SAE of lansia dependency at kab/kota | L–M (needs direct estimates and variances from SKI/Susenas microdata) |
| A | Beta / fractional-logit / spatial regression of dependency on supply | M |
| A | Sullivan DFLE/HALE by province | M (needs province × age prevalence) |
| B | On-device pose estimation (MediaPipe/MoveNet) for rep counting and 30s-CST/5xSTS/TUG timing | M as prototype, L as validated tool |
| B | Rule-based fall-risk triage (STEADI / World Falls Guidelines) | H |
| B | ML fall-risk model from smartphone IMU | L (no Indonesian labelled data) |
| B | Rule-based Otago-style dose progression | H |
| B | Contextual bandit for exercise or nudge selection | L (simulation only) |
| B | Adherence KM/Cox, mixed-effects growth curves | M on simulated or pilot-design data |
| B | EWMA/CUSUM decline alerts for the physiotherapist | H (simulation demo) |
| B | cRCT / stepped-wedge by posyandu: power with ICC, NB rate ratio | H (design and power calculation only) |
| B | Responsible AI and UU PDP compliance design | H |

---

## A1. Demographic projection of lansia 2025–2045 by province, and projected physiotherapist need vs supply (stock-flow) with uncertainty

### Takeaway
Do not build a new cohort-component model. BPS already published official SP2020-based projections for 2020–2050, and provincial BPS offices published kab/kota projections for 2020–2035. Re-running cohort-component would be weaker and harder to defend. Spend the effort on a transparent **stock-flow model of physiotherapists** with Monte Carlo scenarios. Its weak link is the supply-side inputs: SISDMK groups physiotherapists under "keterapian fisik", and I found no public fisioterapi graduate-production document.

### Cited Findings
- BPS publication *Proyeksi Penduduk Indonesia 2020–2050 Hasil Sensus Penduduk 2020*, released May 2023 (catalog 2101040). It is updated with SP2020 age structure and Long Form SP2020 demographic parameters. This is the official cohort-component output to reuse — [BPS](https://www.bps.go.id/id/publication/2023/05/16/fad83131cd3bb9be3bb2a657/proyeksi-penduduk-indonesia-2020-2050-hasil-sensus-penduduk-2020); PDF mirror at [UNFPA Indonesia](https://indonesia.unfpa.org/sites/default/files/pub-pdf/2025-02/Proyeksi%20Penduduk%20Indonesia%202020-2050%20Hasil%20Sensus%20Penduduk%202020.pdf)
- Provincial BPS offices publish kab/kota projections for 2020–2035 (e.g., Sumatera Utara, Kalimantan Tengah). Papua's kab/kota projections for 2020–2050 were reconciled with BPS pusat — [BPS Sumut](https://sumut.bps.go.id/en/publication/2023/07/17/4445463eeb479a89b2f62335/proyeksi-penduduk-kabupaten-kota-provinsi-sumatera-utara-2020-2035-hasil-sensus-penduduk-2020.html); [BPS Kalteng](https://kalteng.bps.go.id/en/publication/2023/07/14/1877e84022abf8b2fe5e5c66/proyeksi-penduduk-kabupaten-kota-provinsi-kalimantan-tengah-2020-2035-hasil-sensus-penduduk-2020.html); [BPS Papua](https://papua.bps.go.id/en/news/2023/04/10/111/rekonsiliasi-angka-proyeksi-penduduk-kabupaten-kota-tahun-2020-2050-provinsi-papua.html)
- Supply stock: *Profil Kesehatan Indonesia 2023* tables of health workers by province, sourced from SISDMK (Ditjen Nakes). In earlier editions, physiotherapists sit inside the "tenaga keterapian fisik" table — [Kemenkes Profil 2023 bab 3](https://layanandata.kemkes.go.id/file/profil-kesehatan/2023/bab-3.pdf); [Profil 2021 bab 3](https://layanandata.kemkes.go.id/file/profil-kesehatan/2021/bab-3.pdf)
- Pitfall, aggregation: a regional sectoral dataset (NTT) defines "keterapian fisik" as including fisioterapis, okupasi terapis, terapis wicara, and akupunktur. If a table reports only the group total, it overstates physiotherapist supply — [Satu Data NTT](https://sasando.nttprov.go.id/dataset-sektoral/43dc4dc7-e5aa-4eaf-a7f3-767cdfd2ff7c/download/pdf)
- BPS also hosts a table "Jumlah Tenaga Kesehatan Menurut Provinsi, 2023". I could not confirm its contents or whether physiotherapists are separated — [BPS table](https://www.bps.go.id/en/statistics-table/3/YVdwSFJHRjRVVkJqWlRWRU9EQkhNVFY0UjB4VVVUMDkjMw==/jumlah-tenaga-kesehatan-menurut-provinsi--2023.html?year=2023)
- Graduate flow: Ditjen Nakes publishes a series "Pemetaan Produksi (Supply) dan Tempat Kerja Lulusan Baru" for several professions (okupasi terapis, gizi, ATLM, dokter gigi, etc.). I did not find a fisioterapi edition — [Repositori Ditjen Nakes (OT edition)](https://repositori-ditjen-nakes.kemkes.go.id/765/1/CETAK_Okupasi_Terapis_Final_Dokumen_Pemetaan_Produksi_%20%283%29.pdf); [Blueprint SDMK](https://kms.kemkes.go.id/contents/1753773521691-FinalBlueprintPengelolaanSumberDayaManusiaKesehatanSDMKcompressed.pdf)
- Need anchor (news only, not an official document): the head of Ikatan Fisioterapi Indonesia cites a shortage of about 26,000 physiotherapists, linked to a norm of at least one physiotherapist per puskesmas — [Times Indonesia](https://timesindonesia.co.id/indonesia-positif/596157/atasi-kekurangan-26000-fisioterapis-ifi-dorong-sinergi-perguruan-tinggi-penuhi-kebutuhan-nasional)
- Puskesmas count for a "per-puskesmas" norm: the Kemenkes dashboard shows 10,292 puskesmas. Other sources give 10,374 (2022) and 10,382 (Rifaskes 2019), so state which baseline and year you use — [Kemenkes dashboard](https://kemkes.go.id/eng/dashboard-puskesmas); [Rifaskes 2019 lapnas](https://repository.badankebijakan.kemkes.go.id/id/eprint/4390/1/lapnas_puskesmas_rifas19.pdf)

### Inferences
- **Stock-flow model (what to build):** S_{p,t+1} = S_{p,t}·(1 − a) + G_{p,t}·e·r_p − M_{p,t}, where a is the attrition/retirement rate, G is graduates, e is the share entering practice, r_p is a retention/migration factor into province p, and M is outmigration. Need N_{p,t} = lansia_{p,t} × service-norm. A defensible norm could be a need-based ratio: (dependent or high-fall-risk lansia) × visits per year ÷ visits per physiotherapist-FTE. Alternatively, use the normative one-per-puskesmas floor, reported as a separate scenario. The gap is N − S.
- **Uncertainty:** use Monte Carlo (≥10,000 draws) over a, e, r, graduate growth, and the prevalence of need, with triangular or uniform priors elicited from the literature. Report fan charts (P10/P50/P90), tornado plots, and Sobol or one-at-a-time sensitivity. Statistics judges will reward explicit scenario design (baseline, accelerated production, retention policy) over a single deterministic line.
- **BPS projection uncertainty:** BPS projections are deterministic. You can add a crude uncertainty band by using the UN WPP 2024 probabilistic projections for Indonesia (national only) as a scaling envelope. Label it as approximate.
- Feasibility: lansia projection **H**; stock-flow **M**, with graduate counts entered as an assumption range unless the PDDikti prodi fisioterapi counts are compiled.

### Gaps
- Not found: a public fisioterapi-specific SISDMK count by province (separated from the other keterapian fisik professions) for 2023–2025. It must be checked in the Profil Kesehatan lampiran Excel.
- Not found: an annual fisioterapi graduate count by province. PDDikti (pddikti.kemdiktisaintek.go.id) lists prodi and student numbers, but I did not verify that it gives graduate counts in downloadable form.
- Not found: an official Kemenkes physiotherapist-to-population or physiotherapist-to-lansia standard. The "26,000 shortage" is a professional-association figure reported in the press.
- Not verified: whether the national 2020–2050 BPS publication tabulates province × 5-year age group for every year, or only selected years.

---

## A2. Need–supply composite index and quadrant (PCA/entropy/TOPSIS) with Monte Carlo rank stability; clustering; Theil/Gini decomposition

### Takeaway
The repo already uses this pattern (the gonogo SLB 38-province CSV). The fully **H** core is: a need sub-index (lansia share and growth, dependency, disability, falls/injury), a supply sub-index (physiotherapists, RS with rehab medik, puskesmas per lansia), a 2×2 quadrant, and Monte Carlo rank stability over weights and normalisation choices. The OECD/JRC composite-indicator checklist plus Saisana–Saltelli uncertainty analysis is the language that statistics judges recognise.

### Cited Findings
- Sources for the need-side indicators. SKI 2023 measured Barthel-ADL dependency in 97,339 people aged ≥60. About 95.0% were independent, dependency rose to 16.7% at age 80+, and 37.6% of lansia with stroke were dependent. Family members were the primary carers for 80.8% of dependent lansia; only 1.3% were cared for by trained elderly-care providers — [Ghazali & Ediyono 2026, J. Hygeia Public Health 4(3):181–190, DOI 10.37676/jhph.v4i3.11650](https://jurnal.unived.ac.id/index.php/jhph/article/view/11650)
- A Kemenkes spokesperson, citing SKI 2023, said about 5% of lansia have mild, moderate, or severe dependency. This is consistent with the 95% independent figure, but check the exact indicator definition — [Antara](https://megapolitan.antaranews.com/berita/532267/kemenkes-sebut-infrastruktur-ramah-lansia-investasi-hale-nasional)
- Composite-indicator uncertainty and sensitivity: Monte Carlo over the choice of weights, normalisation, and aggregation, reporting the median rank and the 5th–95th percentile rank interval per unit — Saisana, Saltelli & Tarantola 2005, JRSS A 168(2):307–323, [DOI 10.1111/j.1467-985X.2005.00350.x](https://doi.org/10.1111/j.1467-985X.2005.00350.x) (std ref); OECD/JRC *Handbook on Constructing Composite Indicators* 2008 (std ref)
- Spatial-accessibility precedent with ML from STIS (Gufron & Pramana; random forest best at 85.71% accuracy). Shows Indonesian statistics-faculty acceptance of index-plus-ML pipelines — [Inferensi ITS](https://journal.its.ac.id/index.php/inferensi/article/download/10083/9030/30798) (found in the companion note `Riset topik platform belajar inklusif/05_metode_statistik_ds_ai.md`)

### Inferences
- **Weighting options to compare:** equal weights, PCA first-component loadings (check KMO > 0.6 and Bartlett's test; with n=38 PCA is fragile, so say so), entropy weights (data-driven dispersion), and TOPSIS closeness to the ideal. Present one as primary and the others as robustness checks. Report Spearman ρ between rankings and the share of provinces whose quadrant changes across ≥X% of Monte Carlo draws ("quadrant stability").
- **Clustering:** with 38 provinces, use Ward hierarchical clustering plus K-Means (k=3–5). Choose k with silhouette, gap statistic, and Calinski–Harabasz, and test stability by bootstrap (Jaccard, `fpc::clusterboot`). Use GMM (`mclust`, BIC) as a soft-membership check. At n=38 do not oversell. Clusters are descriptive typologies, not inference.
- **Inequality decomposition:** use Theil T (or GE(0)) of physiotherapists-per-lansia, decomposed into between-island-group (Sumatera, Jawa-Bali, Kalimantan, Sulawesi, Nusa Tenggara, Maluku-Papua) and within-group components. Add a Lorenz curve and population-weighted Gini of physiotherapists vs lansia ("concentration curve"). Theil is additively decomposable and Gini is not, which is a nice rigor point for the poster. Reference: Shorrocks 1980, Econometrica 48(3) (std ref, DOI not verified).
- Pitfall: mixing counts and rates, and double-counting correlated indicators (e.g., lansia share and old-age dependency ratio). Run a correlation screen (|r| > 0.9 → drop one).
- Feasibility: **H** with Profil Kesehatan + BPS + SKI tables.

### Gaps
- Not verified this session: whether the SKI 2023 public report gives *province-level* Barthel dependency for 60+. The Ghazali & Ediyono paper says province distributions were examined but does not show them in the accessible text.
- Not found: a provincial table of lansia falls or injury prevalence from SKI 2023. Riskesdas 2018 had an injury module, but I did not verify a falls-among-lansia table by province.

---

## A3. Spatial autocorrelation (Moran's I, LISA) at kab/kota and spatial accessibility (E2SFCA) using puskesmas coordinates

### Takeaway
Global Moran's I and LISA hot/cold spots are **H** at province level and **M** at kab/kota level, because kab/kota supply data is patchy. E2SFCA is the most persuasive "where exactly" method, but **there is no confirmed national public file of puskesmas coordinates**. The realistic route is 1–2 pilot provinces using regional open-data portals, OSM/healthsites, or extraction from the Pusdatin "Data Dasar Puskesmas" PDF.

### Cited Findings
- Kemenkes publishes the registered-puskesmas list each semester (KMK, e.g., KMK HK.01.07/MENKES/2099/2023 for Semester I 2023 and a Semester I 2024 page). I could not confirm a lat/long column in it — [KMK 2099/2023 PDF](https://jdih.kemkes.go.id/common/dokumen/KMK%20No.%20HK.01.07-MENKES-2099-2023%20ttg%20Data%20Puskesmas%20Teregistrasi%20Semester%20I%20Th%202023-signed.pdf); [Kemenkes Semester I 2024 page](https://kemkes.go.id/id/data-puskesmas-teregistrasi-semester-i-tahun-2024)
- The Pusdatin "Data Dasar Puskesmas" (2015 edition seen) lists each puskesmas with code, address, type, and coordinate point. It is PDF only and possibly outdated — [medbox mirror](https://medbox.org/index.php/dl/5e148832db60a2044c2d3954)
- Some regional open-data portals publish puskesmas with Latitude/Longitude fields (e.g., Belitung Timur, Surabaya CKAN, Malinau) — [Satu Data Beltim](https://data.beltim.go.id/dataset/fasilitas-kesehatan/resource/e3177b26-b141-4aba-9dad-5d7e0cc52691); [Surabaya CKAN](https://ckan.surabaya.go.id/tl/dataset/1700-5366-156/resource/4a20ed74-76be-4dbc-8670-893b3e560e47)
- A WHO–Kemenkes geotagging pilot in Pontianak mapped 393 health facilities. This suggests national coordinates are not yet reliable or complete — [WHO Indonesia 2025](https://www.who.int/indonesia/news/detail/25-02-2025-health-care--mapped--pontianak-s-geotagging-pilot-project)
- OSM/healthsites.io is an open alternative (OSM is the data infrastructure; HOTOSM exports exist, e.g., West Papua). I found no published completeness estimate for Indonesian puskesmas in OSM — [OSM wiki: Global Healthsites Mapping Project](https://wiki.openstreetmap.org/wiki/Global_Healthsites_Mapping_Project); [HOTOSM West Papua export](https://geo.btaa.org/catalog/ca9eb295-a5d2-40f1-82d3-ce740777a587)
- E2SFCA method: a two-step supply/demand ratio with distance-decay weights by travel-time zone — Luo & Qi 2009, Health & Place 15(4):1100–1107, [DOI 10.1016/j.healthplace.2009.06.002](https://doi.org/10.1016/j.healthplace.2009.06.002) (std ref). Indonesian 2SFCA precedents include Asmat, Papua (at a 5 km threshold, 74% of villages had zero access) — [Efriandi 2021 (CORE record)](https://core.ac.uk/works/67778459) — and Jakarta with network catchments — [Jumadi et al. 2022, Sustainability](https://eprints.whiterose.ac.uk/193657/1/Jumadi-Sust-2022.pdf) (both via the companion note)
- LISA: Anselin 1995, Geographical Analysis 27(2):93–115, [DOI 10.1111/j.1538-4632.1995.tb00338.x](https://doi.org/10.1111/j.1538-4632.1995.tb00338.x) (std ref)

### Inferences
- **Moran/LISA design:** variable = need–supply gap (or physiotherapists per 10k lansia) at kab/kota. Use Queen contiguity plus a k-nearest-neighbour (k=4–6) weights matrix, because island kab/kota have no contiguous neighbours. This "island problem" is a must-mention pitfall for Indonesia. Get pseudo-p values from 999 permutations, apply FDR or Bonferroni correction for LISA multiple testing, and report the Moran scatterplot. Tools: `spdep` (R), `esda`/PySAL (Python), GeoDa.
- **Boundaries:** BIG/Badan Informasi Geospasial administrative boundaries or GADM. Note the 2022–2023 Papua pemekaran: 38 provinces, and check the kab/kota count used by your data source (514 may not match newer tables).
- **E2SFCA design:** demand = WorldPop 100 m age-sex grid (60+ bands) aggregated to desa centroids. Supply = puskesmas weighted by physiotherapist presence, or RS with rehab medik. Travel time from OSRM/OSM roads, or Euclidean with decay as a fallback (document it). Use zones of 0–15/15–30/30–60 min with Gaussian weights. Sensitivity: vary the catchment and the decay β.
- Feasibility: Moran/LISA at province level **H**, at kab/kota **M**; E2SFCA **M** for a pilot province with a coordinate file, **L** nationally.

### Gaps
- Not found: a national, current, machine-readable puskesmas coordinate file from Kemenkes. Check whether the KMK semester Excel lampiran has lat/long, and whether the SATUSEHAT facility registry (Fasyankes) exposes coordinates publicly. Neither was verified.
- Not found: facility-level physiotherapist staffing (which puskesmas actually have a physiotherapist). Without it, E2SFCA supply weights are proxies.
- Not found: a completeness audit of OSM puskesmas for Indonesia.

---

## A4. Small area estimation of lansia disability/dependency at kab/kota (Fay–Herriot, HB); regression of dependency on supply; ecological-fallacy caveats

### Takeaway
SAE is methodologically the most impressive item for UGM statistics judges. It requires **direct estimates with design-based variances** per kab/kota, which means access to SKI 2023 or Susenas microdata (BPS microdata is paid or requested; SKI microdata goes through a BKPK request). Without microdata, present SAE as a design (methodology slide), and run the regression part at **province level** with beta or fractional-logit models plus explicit ecological-fallacy language.

### Cited Findings
- Fay–Herriot area-level model: θ̂_d = x_d'β + u_d + e_d, with known sampling variance ψ_d, giving EBLUP shrinkage toward the synthetic estimate — Fay & Herriot 1979, JASA 74(366):269–277, [DOI 10.1080/01621459.1979.10482505](https://doi.org/10.1080/01621459.1979.10482505) (std ref)
- R tooling: `sae` (Molina & Marhuenda 2015, R Journal) implements the basic Fay–Herriot and spatial FH models; `msae` implements multivariate FH; `sae.prop` (maintainer with a BPS address) implements FH for proportions with an additive logistic transformation — [sae, R Journal RJ-2015-007](https://journal.r-project.org/articles/RJ-2015-007/); [msae, RJ-2021-096](https://journal.r-project.org/articles/RJ-2021-096); [sae.prop CRAN](https://cran.r-project.org/web/packages/sae.prop/refman/sae.prop.html)
- Indonesian precedents: a DKI Jakarta study says direct Susenas estimates at kecamatan level are inaccurate and applies EBLUP and a Hierarchical Bayes Beta model. A Central Java study notes Susenas March 2020 covered 573 of 576 kecamatan, so out-of-sample areas need synthetic estimation — [MDPI Mathematics 11(1):135](https://mdpi.com/2227-7390/11/1/135); [ICDSOS STIS proceedings](https://proceedings.stis.ac.id/icdsos/article/download/497/196)
- Recent extension (non-linear FH via MARS) for poverty in Java, an Indonesian arXiv preprint — [arXiv 2609.21987](https://arxiv.org/pdf/2609.21987)
- Beta regression for proportions in (0,1) — Ferrari & Cribari-Neto 2004, J Appl Stat 31(7):799–815, [DOI 10.1080/0266476042000214501](https://doi.org/10.1080/0266476042000214501) (std ref). Fractional logit (quasi-likelihood, handles 0 and 1) — Papke & Wooldridge 1996, J Appl Econometrics 11(6):619–632 (std ref)
- Ecological fallacy — Robinson 1950, Am Sociol Rev 15(3):351–357 (std ref)

### Inferences
- **SAE target:** the kab/kota proportion of 60+ with Barthel dependency (SKI 2023), or with Washington-Group mobility difficulty (Susenas KOR, which carries disability questions). Auxiliaries: Podes 2021/2024 (facilities, puskesmas, posyandu lansia per desa, aggregated), SP2020/projection age structure, poverty rate, and night lights. Validation: MSE via the Prasad–Rao or bootstrap MSE, RRMSE of FH vs direct (BPS uses an RRMSE < 25% guideline in its SAE publications; verify before quoting), and a benchmarking check that kab/kota estimates aggregate to the province direct estimate.
- **Rare-event issue:** with dependency around 5% among 60+ and small kab/kota samples, many direct estimates will be 0 or have unstable variances. Use an arcsine or logit transformation (sae.prop), or HB beta/binomial-logit models. Variance smoothing (GVF) is standard practice.
- **Regression of dependency on supply (province):** a beta regression with physiotherapists per lansia, RS-rehab access, and poverty as covariates, plus a spatial lag/error variant (`spatialreg`) with LM tests to choose. Present coefficients as *associations of area-level rates*. State explicitly that "kab/kota with fewer physiotherapists have higher dependency" ≠ "an individual without access becomes dependent" (ecological fallacy), and flag reverse causation (supply follows need).
- Feasibility: SAE **L–M** (H only if microdata are already in hand); province-level beta regression **M**.

### Gaps
- Not verified: the access procedure and timeline for SKI 2023 raw data (BKPK layanan data). Possibly too slow for 2 weeks.
- Not verified: whether Susenas KOR 2023/2024 disability items are released with kab/kota identifiers in the public-use file.
- The `saeHB` package (BPS/STIS) was not confirmed in this session's search results; only `sae`, `msae`, and `sae.prop` were.

---

## A5. Healthy-ageing metrics: Sullivan disability-free / healthy life expectancy by province; LE–HALE gap decomposition

### Takeaway
The Sullivan method is simple, classic, and very defensible: DFLE_x = (1/l_x) Σ (1 − π_i)·L_i. Its data constraint is **age-specific disability or dependency prevalence by province** (from SKI 2023) paired with **provincial abridged life tables**. GBD 2019 already gives provincial HALE for Indonesia, so a team-computed Sullivan DFLE at age 60 can be cross-validated against GBD HALE. That validation step is attractive to judges.

### Cited Findings
- The Sullivan method subtracts the expected years lived with disability from life expectancy, using survey prevalence and a period life table — [Sullivan's index (overview)](https://en.wikipedia.org/wiki/Sullivan%27s_Index); original: Sullivan 1971, HSMHA Health Rep 86(4):347–354 (std ref)
- GBD 2019 subnational analysis of all 34 Indonesian provinces includes HALE. The male LE gap between the best and worst province was 9.9 years and the female gap 13.7 years. Bali had the highest male LE (74.4), Papua the lowest male LE (64.5), North Kalimantan the highest female LE (77.7), and North Maluku the lowest female LE (64.0) — [GBD 2019 Indonesia subnational, Lancet Glob Health 2022 (open access)](https://openaccess.city.ac.uk/28991/1/PIIS2214109X22003710.pdf); [UI Scholar record](https://scholar.ui.ac.id/en/publications/the-state-of-health-in-indonesias-provinces-19902019-a-systematic/)
- Comparable Asia-Pacific health-expectancy work mostly uses GBD HALE or the Sullivan method — [PMC7079535](https://pmc.ncbi.nlm.nih.gov/articles/PMC7079535)
- Age gradient for the prevalence input (national): disability 5.4% at 65–74 and 15.1% at ≥75; Barthel dependency 16.7% at 80+ — [Ghazali & Ediyono 2026](https://jurnal.unived.ac.id/index.php/jhph/article/view/11650)

### Inferences
- **Compute:** DFLE60 and DLE60 (dependent life expectancy) per province, and the share of remaining life lived independent. Get CIs from binomial variance of π_i (Jagger et al. REVES practical guide, std ref) or by bootstrap.
- **Decomposition:** decompose the between-province difference in DFLE60 into a mortality component and a disability-prevalence component (Nusselder & Looman 2004, Demography, std ref; the Arriaga-type method). This answers whether province X is worse because people die earlier or because they live longer dependent, and the latter is what rehabilitation can change.
- Life tables: BPS publishes provincial e0 (AHH) from SP2020 LF. If full provincial abridged life tables are not published, build model life tables (e.g., Coale–Demeny West, or a Brass logit relational model anchored on provincial e0). Label this as modelled.
- Pitfall: SKI 2023 Barthel is household-based and excludes institutionalised lansia (a small share in Indonesia). Cross-sectional prevalence violates Sullivan's stationarity assumption when the population is ageing quickly; state it.
- Feasibility: **M**, or **H** if only national DFLE plus GBD provincial HALE re-plotted.

### Gaps
- Not found: published province-level Sullivan DFLE or HALE computed from Indonesian national survey data (only GBD-modelled HALE was found).
- Not verified: availability of provincial abridged life tables from BPS (only provincial e0 is known to be routinely published).
- Not verified: SKI 2023 public tables of Barthel dependency by province × age group.

---

## B1. On-device pose estimation (MediaPipe Pose/BlazePose, MoveNet) for counting repetitions and timing sit-to-stand / TUG on a phone; accuracy in older adults; privacy

### Takeaway
Technically feasible as a prototype, since MediaPipe Pose runs on-device in a browser or Android. **Validation evidence in older adults on a single smartphone camera is thin and small-sample.** Most validated smartphone sit-to-stand tools use the accelerometer or manually timed video, not pose estimation. Position pose-based counting as "assistive measurement, physiotherapist-verified", and plan a validation study (Bland–Altman vs stopwatch or rater) rather than claiming clinical accuracy.

### Cited Findings
- A MediaPipe vs VICON comparison for the five-times sit-to-stand in patients with degenerative lumbar disease (mean age 70, n=10) plus 11 young controls used a *dual-camera triangulation* setup, not a single phone. It reported correlation, systematic bias, and RMSE — [Sensors 2025, 25(10):3122 (from search result; not fully opened)](https://mdpi.com/1424-8220/25/10/3122)
- A large US study of at-home smartphone sit-to-stand videos with pose estimation found movement parameters associated with osteoarthritis, health, BMI, age, and race. The authors note uncertainty about pose accuracy from self-recorded video, and it was not validated against a reference system — [npj Digital Medicine 2023, s41746-023-00775-1](https://www.nature.com/articles/s41746-023-00775-1.pdf)
- A smartphone app (accelerometer, not pose) was valid and reliable for stand-up time and total time in the single sit-to-stand in 40 institutionalised older adults (mean age ~79) — [Sensors 2021, PMC8000467](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8000467/)
- Asynchronous smartphone-video 5xSTS (34 community adults ≥60, manually timed offline) showed acceptable agreement with the lab test, good reliability, and moderate concurrent validity with isokinetic knee strength — [JMIR Aging 2026;9:e108345 (preprint page)](https://preprints.jmir.org/preprint/108345)
- A MediaPipe-based single monocular camera study during TUG in 34 community-dwelling older adults: total TUG time did *not* distinguish fallers from non-fallers, and a trunk-smoothness metric showed a non-significant signal — [J. Biomech. Sci. Eng. 21(2), 26-00068 (search-snippet level)](https://www.jstage.jst.go.jp/article/jbse/21/2/21_26-00068/_article/-char/en)
- Conventional video (not necessarily pose estimation) was valid and reliable for TUG subtask speed in 20 community older adults vs a motion-analysis system — [PLOS ONE 2023, PMC10237454](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10237454/)
- Model references: BlazePose (33 landmarks, on-device), Bazarevsky et al. 2020, [arXiv:2006.10204](https://arxiv.org/abs/2006.10204) (std ref); MediaPipe framework, Lugaresi et al. 2019, [arXiv:1906.08172](https://arxiv.org/abs/1906.08172) (std ref). MoveNet (17 COCO keypoints) via TensorFlow Hub (std ref).

### Inferences
- **What the platform computes on-device:** (1) the 30-s chair-stand count, using a hip-y or knee-angle threshold state machine with hysteresis; (2) 5xSTS time; (3) TUG total time (start/stop on sit→stand and the return to sit, from the hip-height trajectory); (4) form flags such as knee valgus or trunk flexion; (5) rep counts for Otago strength moves. Only derived numbers (counts, times, flags) are uploaded; raw video never leaves the device. This is a strong UU PDP data-minimisation argument.
- **Validation plan (for the proposal):** compare against a physiotherapist stopwatch or rater on n≈30–50 lansia. Report ICC(2,1) with 95% CI, Bland–Altman bias and limits of agreement, MAE in seconds, and rep-count exact-agreement %. Pre-specify an acceptable LoA (e.g., ±1 rep, ±1 s). Stratify by sarung/long-clothing, lighting, camera angle, and walking aid.
- Pitfalls: occlusion by chair or furniture; side vs frontal camera; caregiver framing; low-end Android FPS; clothing hiding knees; the TUG walking segment leaving the frame in small Indonesian rooms (3 m needed). A *caregiver-held* phone adds motion.
- Feasibility: prototype rep counter **M** (MediaPipe JS demo in a week is realistic); validated clinical measurement **L**.

### Gaps
- Not found: a published validation of *single-smartphone* MediaPipe/BlazePose for 30-s chair stand or TUG timing in older adults with ICC/Bland–Altman vs a reference standard (the PMC12762308 TUG computer-vision paper could not be opened in this session).
- Not found: any Indonesian validation of pose estimation in lansia.
- Not found: evidence on pose-model accuracy differences by skin tone, body habitus, or clothing in Southeast Asian older adults.

---

## B2. Fall-risk scoring: validated clinical tools (STEADI, TUG cutoffs, 30-s chair stand norms, SPPB) vs ML models; calibration; smartphone accelerometer gait features

### Takeaway
Use **validated clinical rules** for triage (STEADI-style screening plus TUG/30s-CST/SPPB), not a novel ML classifier. No Indonesian labelled prospective-falls dataset exists for training. The sensor-ML literature reports high accuracies that reviewers say are inflated by small samples and poor validation. The statistics contribution is to be honest about predictive accuracy (TUG alone predicts falls modestly) and to show **calibration and decision-curve thinking**.

### Cited Findings
- CDC STEADI 30-Second Chair Stand: age- and sex-specific below-average cutoffs (e.g., <14 stands for men 60–64, <12 for women 60–64) indicate fall risk. Norms come from Rikli & Jones' community-dwelling adults aged 60–94 — [STEADI 30-Sec form (NJ mirror)](https://www.nj.gov/humanservices/doas/forms/STEADI-Assessment-30Sec-508.pdf); [bpacnz chair-stand sheet](https://bpac.org.nz/falls/docs/The_30-Second_Chair_Stand_Test.pdf); Rikli & Jones 1999, J Aging Phys Act 7(2):129–161 (std ref)
- TUG ≥12 s suggests higher fall risk (MedlinePlus; the threshold depends on age). I did not open the CDC STEADI TUG form itself — [MedlinePlus](https://medlineplus.gov/lab-tests/fall-risk-assessment). Original TUG: Podsiadlo & Richardson 1991, JAGS 39(2):142–148 (std ref). A meta-analysis found that TUG alone has limited ability to predict falls in community-dwelling older adults — Barry et al. 2014, BMC Geriatr 14:14, [DOI 10.1186/1471-2318-14-14](https://doi.org/10.1186/1471-2318-14-14) (std ref)
- SPPB (balance + gait speed + 5 chair stands, 0–12) — Guralnik et al. 1994, J Gerontol 49(2):M85–M94 (std ref). World Falls Guidelines 2022 risk stratification (low/intermediate/high, using gait speed/TUG and fall history) — Montero-Odasso et al. 2022, Age Ageing 51(9):afac205, [DOI 10.1093/ageing/afac205](https://doi.org/10.1093/ageing/afac205) (std ref; verify exact cutoffs before use)
- Sensing-technology review (22 included studies): devices including smartphones are promising, accurate, inexpensive fall-risk tools. It also cites concerns about over-inflated diagnostic accuracy due to small samples, questionable modelling, and inappropriate validation, and calls for prospective designs — [Sun & Sosnoff 2018, BMC Geriatr, DOI 10.1186/s12877-018-0706-6](https://doi.org/10.1186/s12877-018-0706-6)
- Inertial-sensor reviews report accuracy 62–100%, specificity 35–100%, and sensitivity 55–99%, a wide range that signals heterogeneity — [Howcroft et al. 2013, PMC3751184](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3751184/); wearable fall-risk classification review, 33 studies — [Kristoffersson et al. 2021, PMC8434325](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8434325/)
- A smartphone held to the chest (30 older adults) measured postural stability and discriminated fall-risk strata vs a force plate. This is cross-sectional, not prospective falls — [Gait Posture 2019, PubMed 30340129](https://pubmed.ncbi.nlm.nih.gov/30340129/)

### Inferences
- **Platform scoring:** use a transparent points or rule score (fall history + fear of falling + TUG/30s-CST band + SPPB if a physiotherapist is present) that maps to the World Falls Guidelines tiers, which map to Otago level or physiotherapist referral. Any probability shown should be *calibrated*. If you ever fit logistic regression on pilot data, report the calibration slope and intercept, the calibration plot, the Brier score, AUC with CI, and decision-curve net benefit. Follow TRIPOD+AI reporting (std ref).
- **ML option, kept honest:** gradient boosting or logistic regression on smartphone gait features (cadence, step-time variability, harmonic ratio) only with prospective fall outcomes over ≥6–12 months and grouped CV by person. Feasibility **L**. Do not fabricate an AUC with no data.
- Pitfall: the 30s-CST norms are US/Western (Rikli & Jones). Indonesian norms were not found, so state the limitation.
- Feasibility: rule-based triage **H**; ML **L**.

### Gaps
- Not found: Indonesian normative values for 30s-CST, TUG, or SPPB in community lansia (one may exist in local journals but was not searched in this session).
- Not found: a pooled AUC for prospective smartphone-only fall prediction.
- Not opened: the CDC STEADI TUG form, to confirm the official ≥12 s wording.

---

## B3. Adaptive exercise progression (Otago levels, Bayesian/IRT, contextual bandits), adherence prediction (KM/Cox), nudges, mixed-effects growth curves, EWMA/CUSUM decline alerts

### Takeaway
Build the "brain" in tiers. (1) **Rule-based Otago-style progression** that the physiotherapist approves (H). (2) **Mixed-effects growth curves** and **EWMA/CUSUM control charts** to flag decline or plateau to the physiotherapist. This is very fitting for statistics judges and demonstrable on simulated data (H/M). (3) **Contextual bandits** only as a future-phase design informed by HeartSteps (L). Adherence is the key effect modifier, so survival analysis of dropout is the right adherence model.

### Cited Findings
- Exercise reduces the rate of falls by 23% in community-dwelling older people (RaR 0.77, 95% CI 0.71–0.83; 59 studies, 12,981 participants; high certainty). The number of people falling dropped 15% (RR 0.85). Balance and functional exercise: RaR 0.76; Tai Chi: RaR 0.81 (low certainty) — [Sherrington et al. 2019, Cochrane CD012424, PubMed 30703272](https://pubmed.ncbi.nlm.nih.gov/30703272/); [Cochrane DOI 10.1002/14651858.CD012424.pub2](https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD012424.pub2/pdf/CDSR/CD012424/CD012424_abstract.pdf). The 2020 BJSM update (64 studies) kept RaR 0.77 — [IJBNPA/BJSM update](https://link.springer.com/article/10.1186/s12966-020-01041-3)
- Home-based Otago, delivered via about five physiotherapist home visits, reduced falls and injurious falls by 35%, vs a pooled ~16% (RaR 0.84) across 54 trials in the 2011 update — [Sherrington et al. 2011 update (NSW mirror)](https://www.activeandhealthy.nsw.gov.au/assets/pdf/Exercise_to_prevent_falls_in_older_adults_Update_Sherington_2011.pdf); recent Otago meta-analyses — [Wang & Kim 2025, PMC12172654](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12172654/); [Otago and fear of falling, PMC11177432](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11177432/)
- HeartSteps micro-randomised trial: 44 adults over 6 weeks, 5 decision points a day, randomising whether and what type of activity suggestion to send. Contextually tailored walking suggestions increased near-term steps — [Klasnja et al. 2019, Ann Behav Med, PubMed 30192907](https://pubmed.ncbi.nlm.nih.gov/30192907/); [NCT03225521](https://clinicaltrials.gov/study/NCT03225521). Later HeartSteps versions deployed a Thompson-sampling contextual bandit, though framing as bandit vs MDP is debated — [arXiv 2508.10060](https://arxiv.org/pdf/2508.10060); [MRT design/analysis, arXiv 2107.03544](https://arxiv.org/pdf/2107.03544)
- Control charts: EWMA — Roberts 1959, Technometrics 1(3):239–250 (std ref); CUSUM — Page 1954, Biometrika 41(1–2):100–115 (std ref). Cox model — Cox 1972, JRSS B 34(2):187–220 (std ref)

### Inferences
- **Rule-based progression:** Otago has strength exercises with ankle-weight levels and balance exercises with support levels (A/B/C/D). Encode a decision table: progress when RPE ≤ moderate *and* ≥2 sessions completed at the current level *and* no pain or near-fall reported. Regress on a symptom report or a decline alert. The physiotherapist approves any level jump (human-in-the-loop). I did not retrieve the official Otago level table in this session, so take it from the Otago manual.
- **Functional-ability latent trait:** a Bayesian or IRT approach (e.g., a Rasch/graded-response model over items such as 30s-CST band, balance-level achieved, and gait speed) yields one "functional ability" θ with uncertainty, aligned to WHO ICOPE's "intrinsic capacity" concept (WHO ICOPE handbook 2019, std ref). Without calibration data this is design-only (**L**).
- **Mixed-effects growth curves:** y_it (30s-CST reps, TUG s) = β0 + β1·week + b0i + b1i·week + ε, with random intercept and slope per lansia (`lme4`/`nlme`), and a quadratic or piecewise term for plateaus. Add covariates for adherence dose. Use person-specific slope BLUPs for "responder" vs "non-responder". Demonstrate on simulated data with realistic parameters, labelled as simulation (**M**).
- **EWMA/CUSUM decline alerts:** z_t = λx_t + (1−λ)z_{t−1}, with λ≈0.2–0.3, on per-person standardised TUG (baseline mean and SD from the first 3–4 sessions). Alarm when z_t crosses L·σ√(λ/(2−λ)). Tune L by in-control ARL (e.g., ARL0 ≈ 50 sessions) via simulation, and report ARL1 for a decline of 1 SD. Pair with the TUG minimal detectable change so that alerts are clinically meaningful. This is a showcase item for statistics judges (**H** as a simulation demo).
- **Adherence:** event = dropout (e.g., ≥14 days with no logged session). Plot KM curves by caregiver presence or by baseline risk tier, and fit Cox PH with a Schoenfeld-residual PH check. With recurrent sessions, consider Andersen–Gill or a negative-binomial count of sessions per week. No real platform data exists yet, so use simulation or design-only.
- **Nudges and bandits:** start with fixed reminder rules (WhatsApp to the caregiver). A contextual bandit (Thompson sampling over message type × time-of-day, reward = session completed in 24 h) is a Phase-2 design. MRT methodology is the principled way to *learn* nudge effects. Feasibility **L**.

### Gaps
- Not retrieved: the official Otago level/progression table (Otago Exercise Programme manual).
- Not found: adherence or dropout rates of home exercise among Indonesian lansia (needed to parameterise simulations).
- Not found: published MDC/MCID for TUG and 30s-CST specific to Indonesian lansia.

---

## B4. Evaluation design for a future pilot: cluster RCT by posyandu, stepped-wedge, sample size with ICC, primary outcome analysis

### Takeaway
Randomise **posyandu lansia** (cluster) to avoid contamination between neighbours and kader. The primary outcome is the **falls rate**, analysed with **negative binomial regression with a person-time offset**, reporting the rate ratio. The secondary outcome is TUG / 30s-CST change via a mixed model. Use a stepped-wedge if every posyandu must eventually receive the platform, which is often a political requirement for Dinkes partners. The design effect is driven by ICC, which is outcome- and setting-specific, so take it from comparable data and run sensitivity over a range.

### Cited Findings
- ICCs for planning cluster RCTs in community-dwelling older adults (On the Move trial): mobility performance measures had ICC 0.05–0.10, self-reported disability >0.10, and a cognitive measure 0.11 — [PubMed 30522389](https://pubmed.ncbi.nlm.nih.gov/30522389); [PCORI summary](https://www.pcori.org/research-results/pcori-literature/intraclass-correlation-coefficients-planning-cluster-randomized-trials-community-dwelling-older)
- Australian/NZ trials: ICCs for QoL and psychological variables in primary care were <0.018, while functional status in residential care ranged 0.025–0.514. ICC varies by venue, outcome, and intervention — [Family Practice 20(1):77](https://academic.oup.com/fampra/article/20/1/77/498922)
- The MRC older-people trial (>30,000 people, 106 practices) is a broad source of older-person ICCs at the practice level — [LSHTM record](https://researchonline.lshtm.ac.uk/17426); ICC estimation background — [PubMed 9572764](https://pubmed.ncbi.nlm.nih.gov/9572764/)
- Expected effect size anchor: exercise RaR 0.77 (Sherrington 2019, above). Home-based Otago −35% (Sherrington 2011, above)
- Stepped-wedge design and analysis: Hussey & Hughes 2007, Contemp Clin Trials 28(2):182–191 (std ref); Hemming et al. 2015, BMJ 350:h391 (std ref). CONSORT extension for cluster trials (std ref)

### Inferences
- **Sample size (parallel cRCT):** n_individual × DE, with DE = 1 + (m̄ − 1)·ICC (add a CV-of-cluster-size correction if sizes vary). Illustrative arithmetic only: m=20 lansia per posyandu with ICC=0.05 gives DE=1.95. With ICC=0.10, DE=2.9. Show a power curve over ICC 0.01–0.10 and RaR 0.70–0.85. For count outcomes, use the NB-based formula (or simulation with `simr`/custom code) with an assumed control fall rate and overdispersion k. These are assumptions, to be labelled as such, and the baseline Indonesian lansia falls rate must come from a cited source (the falls-prevalence note) or be shown as a range.
- **Analysis:** NB GLMM with a posyandu random intercept and offset log(person-years), reporting the RaR and 95% CI. Sensitivity: Poisson with robust SE, and zero-inflation check. For TUG, a linear mixed model with time × arm, adjusted for baseline (ANCOVA-type). Use multiple imputation for missing data, with a falls calendar as the outcome ascertainment (ProFaNE definition, std ref).
- **Stepped-wedge:** e.g., 12 posyandu in 4 steps of 3 months. The analysis must adjust for secular time trends (Hussey–Hughes). Power can be computed with `swCRTdesign` or `steppedwedge` (R) (std ref; verify package names).
- Feasibility: the design plus power calculation is **H** and fits a proposal well. Execution is out of scope.

### Gaps
- Not found: a published ICC for *falls rate* specifically in Southeast Asian community cluster trials, or for posyandu-level clustering of any lansia outcome in Indonesia.
- The baseline falls rate among Indonesian community lansia is not covered in this note (it belongs to the prevalence or epidemiology note).

---

## B5. Responsible AI: UU PDP 27/2022 and health data, consent from older adults with cognitive impairment, bias, human-in-the-loop

### Takeaway
Health data is **"data pribadi yang bersifat spesifik"** under UU PDP. Article 26 requires that processing data of persons with disabilities be done "secara khusus", with consent from the person *and/or their wali*. The implementing details ("khusus") are still under-specified. Design for compliance: on-device pose processing (no video upload), minimised derived metrics, layered consent (lansia assent + caregiver/wali consent), physiotherapist sign-off on every risk tier change, and a published bias/limitations card.

### Cited Findings
- UU 27/2022: health data (records related to physical and mental health and/or health services) is a category of specific personal data (per the elucidation) — [UU 27/2022 PDF (JDIH Kemenkeu)](https://jdih.kemenkeu.go.id/download/46c17b53-4a45-411c-9b76-c6799e5769fc/UU_Nomor_27_Tahun_2022%20Perlindungan%20Data%20Pribadi.pdf); [Wikisource text](https://id.wikisource.org/wiki/Undang-Undang_Republik_Indonesia_Nomor_27_Tahun_2022)
- Article 25: processing children's data is done specially, with consent from parents/wali. Article 26: processing data of persons with disabilities is done specially, via particular means of communication, and requires consent from the person and/or wali — [Wikisource p.13](https://id.wikisource.org/wiki/Halaman:UU_Nomor_27_Tahun_2022_Tentang_Perlindungan_Data_Pribadi.pdf/13)
- Critiques: the UU does not define the "khusus" procedure, and derivative regulation specific to health-data protection is urgently needed — [Hukumonline on patient data](https://www.hukumonline.com/berita/a/implikasi-uu-pdp-terhadap-data-pasien-lt634fd7122856c?page=all); [Hukumonline critiques](https://www.hukumonline.com/berita/a/sejumlah-kritik-penyusunan-dan-potensi-problematika-uu-pdp-lt63a19975d931b/)
- Caregiving reality supports the caregiver-in-the-loop design: 80.8% of dependent lansia are cared for by family and only 1.3% by trained carers — [Ghazali & Ediyono 2026](https://jurnal.unived.ac.id/index.php/jhph/article/view/11650)

### Inferences
- **Consent flow:** capacity screen (e.g., a simple orientation check). If capacity is intact, the lansia consents and the caregiver is added as a co-user with the lansia's permission. If capacity is impaired, the wali consents and the lansia gives verbal assent, re-asked at each session ("mau latihan sekarang?"). Log consent versions. Do a DPIA (data protection impact assessment) because specific data is processed at scale; the exact article reference for the DPIA obligation was not verified this session.
- **Data minimisation:** keep video in device RAM only. Store counts, times, flags, and RPE. Use pseudonymous IDs and keep the posyandu/kab code, not GPS. For aggregate dashboards, use small-cell suppression (e.g., n<5) or differential-privacy-style noise so individual lansia cannot be re-identified in small desa.
- **Bias audit (pre-registration level):** stratify pose-measurement error by sex, age band (60–69/70–79/80+), BMI, clothing (sarung/kain panjang), walking aid, lighting, and device tier. Stratify triage-score calibration by sex and urban/rural.
- **Human-in-the-loop:** the AI never auto-escalates exercise level or clears a lansia as "low risk". The physiotherapist confirms, and the caregiver gets plain-language safety stop rules (pain, dizziness, a near-fall).
- Feasibility: **H** (documented as a governance design).

### Gaps
- Not verified: the status of UU PDP implementing regulations (PP PDP) as of Dec 2026, and any Kemenkes rule on health apps or the SATUSEHAT integration requirement.
- Not found: Indonesian guidance on consent for research or digital health with older adults with dementia or cognitive impairment.
- Not found: empirical studies of pose-estimation bias in Indonesian or Southeast Asian older populations.
