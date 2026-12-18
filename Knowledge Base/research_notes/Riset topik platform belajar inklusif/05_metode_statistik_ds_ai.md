# Metode Statistik, Data Science & AI: (A) Diagnosis Ketimpangan Akses Rehabilitasi/Pendidikan Anak Tuli/HoH dan (B) Platform Vokalisasi Adaptif di Rumah

Scope note: method catalog for a statistics-infographic competition (judges: FMIPA UGM statistics faculty). Each method has: what it does, why it fits, data, validation metrics, pitfalls, key reference, and a feasibility rating for a student team in about 2 weeks with public data (**H** = doable, **M** = doable with scoping, **L** = proposal or design only). Classic method references are given as DOI/arXiv links. These are standard citations, but I did not re-open them in this session; they are marked "(std ref)". Everything Indonesia-specific comes from this session's searches.

---

## A1. Spatial accessibility (2SFCA / E2SFCA) for access to SLB, therapists, audiologists

### Takeaway
E2SFCA is the strongest headline method for showing *where* access is short. Indonesian precedents exist, including a Politeknik Statistika STIS paper that uses E2SFCA, which lends credibility with statistics judges. The bottleneck is facility coordinates, not the math. For 2 weeks, run it for 1–2 pilot provinces at desa/kecamatan resolution, not all 514 kab/kota.

### Cited Findings
- **2SFCA (Luo & Wang 2003).** Step 1: for each facility j, compute supply/demand ratio R_j = S_j / Σ(P_k within d0). Step 2: for each population location i, sum R_j over the facilities within d0. The output is a per-capita accessibility score (e.g., SLB seats or therapists per 1,000 children) — [Luo & Wang 2003, Environ. Plan. B 30(6):865–884 (std ref)](https://doi.org/10.1068/b29120)
- **E2SFCA (Luo & Qi 2009)** adds distance-decay weights across travel-time zones (e.g., 0–10/10–20/20–30 min), which fixes the binary-catchment weakness of 2SFCA — [Luo & Qi 2009, Health & Place 15(4):1100–1107 (std ref)](https://doi.org/10.1016/j.healthplace.2009.06.002)
- Indonesian precedent (STIS): Gufron & Pramana computed an E2SFCA accessibility index for health facilities in DIY and paired it with ML site-suitability models. Random forest performed best at 85.71% accuracy. They state that 2SFCA "does not consider distance decay and only looks at a single catchment" — [Gufron & Pramana, Inferensi (ITS)](https://journal.its.ac.id/index.php/inferensi/article/download/10083/9030/30798)
- Indonesian precedent (Papua): 2SFCA for puskesmas in Asmat District with 5–25 km thresholds; at 5 km, 74% of villages had zero access — [Efriandi 2021, J. Public Health Policy (record)](https://core.ac.uk/works/67778459)
- Indonesian precedent (Jakarta): road-network-based catchments instead of buffers for COVID-19 facilities. Accessibility declined with distance from the city centre — [Jumadi et al. 2022, Sustainability 14(21):14478](https://eprints.whiterose.ac.uk/193657/1/Jumadi-Sust-2022.pdf)
- Demand layer: WorldPop gridded population (100 m, age/sex-disaggregated) is the standard open source — [WorldPop](https://www.worldpop.org)
- Travel time: OSRM, an open-source routing engine on OpenStreetMap — [OSRM](http://project-osrm.org)

**Catalog entry, E2SFCA**
- *Why it fits:* ratios such as "SLB per province" hide within-province distance barriers. E2SFCA measures the supply-to-demand ratio that a child at a given location can actually reach.
- *Data:* facility points (SLB from Kemendikdasmen school reference/Dapodik; hospitals with audiology/ENT services; therapist practices); demand = children aged 5–18 from WorldPop age bands, optionally scaled by the disability prevalence from A3; road network (OSM).
- *Validation:* sensitivity analysis over d0 (e.g., 30/60/90 min) and decay function (Gaussian vs. step); report the % of children with zero access under each choice. Compare the spatial pattern against an independent outcome (e.g., kab-level school participation of children with disabilities) with Spearman ρ.
- *Pitfalls:* edge effects at province borders (include a buffer of neighbouring facilities); supply measured as "number of schools" rather than capacity or teachers; deaf-specific SLB (type B) vs. general SLB is often not distinguished in data; Euclidean distance underestimates barriers in archipelagic areas (ferries).

### Inferences
- Feasibility **M**: one province (e.g., DIY plus one eastern-Indonesia contrast like NTT) in 2 weeks with Python (`geopandas`, `osmnx`/OSRM) is realistic. A national 514-kab run with network travel time is **L**. A national version with Euclidean distance and a step function is **M**, but must be labelled as approximate.
- Pairing a "Java vs. eastern Indonesia" E2SFCA map with sensitivity bands is a strong rigor signal for statistics judges.

### Gaps
- Not verified this session whether the Kemendikdasmen school reference portal (referensi.data.kemdikbud.go.id / Dapodik) exposes SLB **coordinates** and **type (A/B/C…)** in bulk. Check before committing.
- No public registry found of speech therapists (terapis wicara) or audiologists with locations. Supply for "rehabilitation" may have to be proxied by hospitals with ENT/rehab units.
- No Indonesian 2SFCA study specifically on SLB or deaf services was found.

---

## A2. Inequality and spatial clustering: Gini/Lorenz, Theil decomposition, concentration index, Moran's I and LISA

### Takeaway
Use a three-layer inequality story: (1) Lorenz/Gini for "how unequal", (2) Theil decomposition for "how much is Java vs. non-Java (between) vs. within-region", and (3) Moran's I/LISA for "is it spatially clustered, and where". All of these are **H** feasibility on 38-province or 514-kab aggregates.

### Cited Findings
- **Global Moran's I** tests whether neighbouring areas have similar values — [Moran 1950, Biometrika 37:17–23 (std ref)](https://doi.org/10.2307/2332142)
- **LISA (Local Moran)** decomposes global I into local contributions and classifies areas as High-High, Low-Low, High-Low, or Low-High clusters, tested with conditional permutation — [Anselin 1995, Geogr. Anal. 27(2):93–115 (std ref)](https://doi.org/10.1111/j.1538-4632.1995.tb00338.x)
- **Theil index decomposition**: Theil T is additively decomposable into between-group and within-group components (generalized-entropy class) — [Shorrocks 1980, Econometrica 48(3):613–625 (std ref)](https://doi.org/10.2307/1913126)
- **Concentration index / curve**: measures whether a service is concentrated among better-off areas (rank by e.g. per-capita expenditure or poverty rate) — [Wagstaff, Paci & van Doorslaer 1991, Soc. Sci. Med. 33(5):545–557 (std ref)](https://doi.org/10.1016/0277-9536(91)90212-U)

**Catalog entries**
- *Gini + Lorenz* (e.g., SLB per 10k children across kab/kota, population-weighted). Data: counts plus population. Validation: bootstrap 95% CI for Gini. Pitfall: unweighted Gini treats a tiny kab like Jakarta; always population-weight. Feasibility **H**.
- *Theil T with Java/non-Java (or 7 island-groups) decomposition*. Report the between-group share in %. Pitfall: Theil is undefined at zero values (kab with 0 SLB). Use Theil L/T with a small-constant sensitivity check or Atkinson index as a robustness check. Feasibility **H**.
- *Concentration index* of SLB/therapist supply ranked by kab poverty rate (BPS). Shows a "pro-rich" distribution if the index is > 0. Feasibility **H**.
- *Global Moran's I + LISA*. Weights matrix: Indonesia has island kab with no contiguous neighbours, so use k-nearest-neighbours (k = 4–6) or distance-band weights, not Queen contiguity alone. Inference via 999+ permutations, with FDR/Bonferroni correction for LISA multiple testing. Tools: PySAL `esda`, GeoDa, or R `spdep`. Feasibility **H**.

### Inferences
- With only 38 provinces, Moran's I has low power and a weights matrix that is arbitrary between islands. Do the spatial statistics at kab/kota level (n = 514) and use provinces only for descriptive maps.
- The "between-group share" from Theil decomposition is a single, judge-friendly number ("X% of inequality is Java vs. non-Java").
- LISA maps should report the weights choice and permutation p-threshold in a footnote. Statistics judges commonly probe this.

### Gaps
- I did not find a published Indonesian Theil/LISA analysis specifically on SLB or deaf-service supply. This would be original work, so frame it as such.

---

## A3. Composite need-vs-supply index, clustering, and small area estimation (SAE)

### Takeaway
Build a **Need index** (disability prevalence among children, poverty, rurality) and a **Supply index** (SLB, teachers, E2SFCA score, health facilities). Then compute a gap/mismatch quadrant and cluster kab/kota. SAE (Fay–Herriot / HB) is the methodologically "correct" way to get kab-level disability prevalence from Susenas. Indonesian STIS precedents exist, but a full run needs microdata access, so for 2 weeks it is **M→L**.

### Cited Findings
- Composite indicator methodology (normalization, weighting via PCA/factor analysis or equal weights, aggregation, sensitivity/uncertainty analysis) — [OECD/JRC Handbook on Constructing Composite Indicators 2008 (std ref)](https://doi.org/10.1787/9789264043466-en)
- TOPSIS (ranking by closeness to an ideal solution) is from Hwang & Yoon's MADM framework — [Hwang & Yoon 1981 (std ref)](https://doi.org/10.1007/978-3-642-48318-9)
- Silhouette coefficient for choosing/validating cluster number — [Rousseeuw 1987, J. Comput. Appl. Math. 20:53–65 (std ref)](https://doi.org/10.1016/0377-0427(87)90125-7)
- **Fay–Herriot area-level model**: direct survey estimate = true value + sampling error (known variance), with true value = Xβ + area random effect; EBLUP shrinks noisy direct estimates toward a regression prediction — [Fay & Herriot 1979, JASA 74:269–277 (std ref)](https://doi.org/10.1080/01621459.1979.10482505); textbook [Rao & Molina 2015 (std ref)](https://doi.org/10.1002/9781118735855)
- R implementations: `sae` package — [Molina & Marhuenda 2015, R Journal 7(1) (std ref)](https://doi.org/10.32614/RJ-2015-007); `emdi` — [Kreutzmann et al. 2019, JSS 91(7) (std ref)](https://doi.org/10.18637/jss.v091.i07)
- Indonesian need for SAE: Susenas disability respondents are a small subpopulation, so kab-level samples are often below the minimum for direct estimation — [UPN Jatim proceedings (SENADA)](https://prosiding-senada.upnjatim.ac.id/index.php/senada/article/download/155/78)
- Indonesian precedent: twofold hierarchical-Bayes **beta** SAE estimating **out-of-school children with disabilities** at province and kab/kota levels using Susenas + Podes; lower RSE than direct estimates — [Jurnal Aplikasi Statistika & Komputasi Statistik (STIS)](https://jurnal.stis.ac.id/index.php/jurnalasks/article/view/851)
- Indonesian precedent: HB SAE for school participation of children with disabilities aged 7–17 in Nusa Tenggara kab/kota, flagging Sumba Barat and Rote Ndao — [search result, Unisba Statistika](https://journals.unisba.ac.id/index.php/statistika/article/download/4536/2240/37724)
- Indonesian precedent: HB Poisson-Gamma SAE for workers with disabilities (overdispersed counts) — [CORE record](https://core.ac.uk/outputs/693257703)
- Disability prevalence estimates in Indonesia vary widely by definition (secondary source; Riskesdas 2007 at 11.05% under one definition) — [Wikipedia: Disability in Indonesia (secondary)](https://en.wikipedia.org/wiki/Disability_in_Indonesia)

**Catalog entries**
- *Entropy-weight + TOPSIS*: data-driven weights from dispersion. Pitfall: entropy weights reward variance, not importance, so compare against equal weights and PCA weights and report rank stability (Spearman ρ between rankings, or Monte Carlo weight perturbation). Feasibility **H**.
- *PCA index*: check KMO > 0.6 and Bartlett's test; report the variance explained by PC1. Pitfall: PC1 may load mainly on population size, so use per-capita indicators. Feasibility **H**.
- *Need–Supply quadrant*: z-score Need vs. z-score Supply, highlighting "high need–low supply" kab. Most infographic-friendly. Feasibility **H**.
- *K-Means / GMM / Ward hierarchical*: standardize first; choose k by silhouette, gap statistic, and (for GMM) BIC; check stability with bootstrap or adjusted Rand index between methods. Pitfall: K-Means assumes spherical clusters and is sensitive to outliers (DKI Jakarta), so try robust scaling or K-Medoids. Feasibility **H**.
- *Fay–Herriot / HB beta SAE*: needs the direct estimate **and its sampling variance** per kab, plus auxiliary covariates (Podes, BPS kab indicators). Validation: RSE/CV reduction vs. direct, residual normality, benchmarking to province totals. Pitfall: published Susenas tables rarely give kab-level disability-by-age direct estimates with variances. Feasibility **L** without microdata; **M** if reusing published SAE outputs from the STIS papers with citation.

### Inferences
- The lowest-risk path for 2 weeks: use the published Indonesian SAE results (cite them) as the "need" layer, or use province-level direct estimates with explicit CIs, rather than producing new SAE.
- Robustness of composite rankings (weight sensitivity) is the item statistics judges most often check. Include a small "rank uncertainty" bar or interval per province.

### Gaps
- Access terms for Susenas microdata (BPS Silastik request and fee) were not verified this session.
- No confirmed public kab-level table of *hearing* disability among children was found. Susenas/SP2020 functional-difficulty items exist, but publicly available kab disaggregation for "hearing difficulty, age 5–17" was not confirmed.

---

## A4. Regression for determinants of school participation of children with disabilities

### Takeaway
The outcome is a proportion (APS/participation rate per area), so use fractional logit or beta regression, not OLS. Test residual spatial autocorrelation, then escalate to SAR/SEM, and use GWR only as exploratory. At n = 38 provinces, keep to ≤ 3–4 predictors. At n = 514 kab, models are well-powered if the outcome exists at that level.

### Cited Findings
- **Fractional logit (quasi-likelihood)** for proportions in [0, 1], robust to the boundary values 0/1 — [Papke & Wooldridge 1996, J. Appl. Econometrics 11(6):619–632 (std ref)](https://doi.org/10.1002/(SICI)1099-1255(199611)11:6%3C619::AID-JAE418%3E3.0.CO;2-1)
- **Beta regression** for rates in the open interval (0, 1), with a precision parameter — [Ferrari & Cribari-Neto 2004, J. Appl. Stat. 31(7):799–815 (std ref)](https://doi.org/10.1080/0266476042000214501)
- **GWR** allows coefficients to vary over space — [Brunsdon, Fotheringham & Charlton 1996, Geogr. Anal. 28(4):281–298 (std ref)](https://doi.org/10.1111/j.1538-4632.1996.tb00936.x)
- Spatial Bayesian alternative (BYM2 random effects, INLA) — [Riebler et al. 2016, Stat. Methods Med. Res. (std ref)](https://doi.org/10.1177/0962280216660421)

**Catalog entries**
- *Fractional logit / beta regression*: covariates such as poverty rate, E2SFCA score, SLB per child, % rural, road density, regional fiscal capacity. Report average marginal effects. Validation: RESET-type link test, Pearson residuals, leave-one-province-out cross-validation. Feasibility **H**.
- *Spatial lag (SAR) / spatial error (SEM)*: run Moran's I on OLS/GLM residuals, then LM-lag/LM-error tests (Anselin's decision rule). Report direct/indirect (spillover) effects for SAR, not raw ρ-scaled coefficients. Feasibility **H** (PySAL `spreg`, R `spatialreg`).
- *GWR / MGWR*: bandwidth by AICc; check local multicollinearity (local VIF / condition number). Pitfall: with 38 units, GWR is unstable, so use only at kab level and present it as exploratory. Feasibility **M**.
- *Robustness*: alternative outcome definitions, excluding DKI and Papua outliers, bootstrap SEs, comparing fractional logit vs. beta vs. OLS-logit-transformed. Feasibility **H**.

### Inferences
- Ecological fallacy must be stated explicitly: area-level associations do not imply that the same holds for individual children.
- Causal language should be avoided ("associated with", not "causes"). Statistics judges will penalise causal claims from cross-sectional aggregates.

### Gaps
- Not verified which official table gives participation of children with disabilities at kab level publicly (vs. only province). Another researcher's data-source notes should settle this.

---

## B1. Speech recognition and pronunciation assessment for deaf / child speech in Bahasa Indonesia

### Takeaway
No public Indonesian deaf-speech corpus was found, and Indonesian child speech data is tiny (about 4.5 h in ASR-INDOCSC) or commercial. Off-the-shelf ASR degrades strongly on atypical speech. The realistic design is: (1) a **pretrained multilingual phoneme recognizer** (wav2vec2/XLS-R) for **phoneme-level GOP-style scoring** of target words, (2) **per-child personalization** from a small number of recordings (Euphonia-style), and (3) a **therapist in the loop** for labels. For the competition, this is **L** (design and simulation) except for a small proof of concept on adult Indonesian data (**M**).

### Cited Findings
- **wav2vec 2.0** (self-supervised speech representations; strong with little labelled data) — [Baevski et al. 2020 (std ref)](https://arxiv.org/abs/2006.11477); **XLS-R** (128-language pretraining) — [Babu et al. 2021 (std ref)](https://arxiv.org/abs/2111.09296); **Whisper** (weakly supervised multilingual ASR, includes Indonesian) — [Radford et al. 2022 (std ref)](https://arxiv.org/abs/2212.04356)
- Zero-shot cross-lingual **phoneme** recognition with wav2vec2-XLSR fine-tuned on multilingual phoneme labels; this enables phoneme output for languages with grapheme-to-phoneme rules, such as Indonesian — [Xu, Baevski & Auli 2021 (std ref)](https://arxiv.org/abs/2109.11680)
- **GOP (Goodness of Pronunciation)**: the log posterior ratio of the canonical phone vs. the best competing phone, normalized by duration; thresholded per phone for mispronunciation detection — [Witt & Young 2000, Speech Commun. 30:95–108 (std ref)](https://doi.org/10.1016/S0167-6393(99)00044-8)
- Transformer pronunciation scoring on GOP features (phone/word/utterance, multi-aspect) — [Gong et al. 2022, GOPT (std ref)](https://arxiv.org/abs/2205.03432); benchmark dataset speechocean762 (L2 English, includes children) — [Zhang et al. 2021 (std ref)](https://arxiv.org/abs/2104.01378)
- **Indonesian datasets (verified):**
  - TITML-IDN: 20 speakers (11 M / 9 F), 343 read sentences each, 16 kHz; research use, no fee; DOI 10.32130/src.TITML-IDN; must cite Lestari et al. 2006 — [NII SRC catalogue](https://research.nii.ac.jp/src/en/TITML-IDN.html); mirrored at [SEACrowd/titml_idn](https://huggingface.co/datasets/SEACrowd/titml_idn)
  - Common Voice (includes Indonesian) — [Ardila et al. 2020 (std ref)](https://arxiv.org/abs/1912.06670); FLEURS (includes Indonesian) — [Conneau et al. 2022 (std ref)](https://arxiv.org/abs/2205.12446)
  - Indonesian child speech: ASR-INDOCSC, about 4.5 h of children's conversational speech, described as the only one found via NusaCrowd/SEACrowd — [BabyBabelLM, arXiv 2510.10159](https://arxiv.org/pdf/2510.10159)
  - Nexdata "Indonesian Children Spontaneous Speech Data", 100 h, commercial-style listing; license not verified — [Hugging Face listing](https://huggingface.co/datasets/Nexdata/Indonesian_Children_Spontaneous_Speech_Data)
  - Indonesian XLSR-53 ASR study (uses Common Voice, TITML-IDN, etc.) — [arXiv 2308.11589](https://arxiv.org/pdf/2308.11589)
  - Indonesian disordered-speech data is scarce: a UMN thesis notes most disordered-speech data is English and unavailable in Indonesian — [UMN BAB I](https://kc.umn.ac.id/id/eprint/27364/3/BAB_I.pdf); stuttering-aware Indonesian ASR is an emerging topic — [arXiv 2601.03727](https://arxiv.org/pdf/2601.03727)
- **Deaf speech corpora:** an English corpus of pre-/post-lingually deafened and normal-hearing adults reading standard passages, about 11 h — [Mendel et al. 2017, JASA (record)](https://digitalcommons.memphis.edu/facpubs/15338). No Indonesian deaf-speech corpus found.
- **Child ASR is hard zero-shot:** Whisper fine-tuned on MyST reduced WER from 13.93% to 9.11% (Small) and from 13.23% to 8.61% (Medium) — [Kid-Whisper, arXiv 2309.07927](https://arxiv.org/abs/2309.07927v3); zero-shot WER near 25% for most Whisper/Conformer models on MyST — [arXiv 2311.04936](https://arxiv.org/pdf/2311.04936); child ASR benchmark across the Whisper series and SSL models — [arXiv 2406.10507](https://arxiv.org/pdf/2406.10507)
- **Atypical speech and personalization:** Project Euphonia: base model on typical speech, then personalization on a small per-user set. Median WER for severely impaired speakers on short home-automation phrases dropped from about 89% to 13% — [Google Research blog 2021](https://research.google/blog/personalized-asr-models-from-a-large-and-diverse-disordered-speech-dataset/); method paper — [Shor et al. 2019, arXiv 1907.13511](https://arxiv.org/pdf/1907.13511)
- Speech Accessibility Project (US English, dysarthria): a baseline ASR with 3.4% WER on typical speech had 36.3% WER on the test speech, reduced to 23.7% after fine-tuning. Euphonia data cannot be redistributed under its original consent — [Hasegawa-Johnson et al. 2024, JSLHR](https://pubs.asha.org/doi/10.1044/2024_JSLHR-24-00122)
- **Hearing-loss child intelligibility via ASR:** 58 five-year-olds (CI, HA, NH); AI-transcription-based intelligibility vs. naïve listeners gave ICC > 0.9 in all groups. Speech of children with severe–profound HL averaged about 19–20% intelligible to naïve listeners — [J. Clin. Med. 2025, PMC12347393](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12347393/); an earlier ASR-based intelligibility score correlated with listeners at r² = .83 — [Interspeech 2014](https://doi.org/10.21437/Interspeech.2014-376); a Shanghai study found r = 0.895 but ASR means were lower (64.3 vs. 81.5) — [Sinica PDF](https://www.ling.sinica.edu.tw/upload/researcher_manager_result/2ef8e6db1e04ddcbdda3cbcdba29e570.pdf)
- Wav2vec2 features for pathological speech assessment in data-scarce settings (ASR-fine-tuned wav2vec2 performed best) — [Nguyen et al. 2024, arXiv 2403.20184](https://arxiv.org/html/2403.20184v1)
- Indonesian deaf-related speech tech is mostly speech-to-sign (SIBI) translators and prototypes, not articulation trainers; a UNY project on a visual-speech-recognition-based speech practice tool for deaf children was found (abstract only) — [UNY abstract](https://simppm.drpm.uny.ac.id/data-publik/download-abstrak/RzFQVERNcVI2QXdoblNYZWltcG96dz09); [Unismuh AINET](https://journal.unismuh.ac.id/index.php/ainet/article/view/4025/8730)

**Catalog entries**
- *Phoneme-level GOP with a wav2vec2 phoneme CTC model*: canonical phoneme sequence for the target word (Indonesian G2P is near-regular) → forced alignment / CTC posteriors → per-phoneme score. Validation: agreement with speech-therapist ratings (Cohen's/weighted κ, ICC, Pearson/Spearman with human scores), phone-level detection F1, ROC-AUC. Pitfalls: GOP calibrated on adult typical speech will label most deaf-child phones "wrong", so thresholds must be per-child or relative (improvement vs. own baseline); posterior over-confidence; noisy home recordings. Feasibility **M** for a proof of concept on adult Indonesian data (TITML-IDN/Common Voice) and **L** for validated deaf-child scoring.
- *Whisper/XLS-R fine-tuning for deaf child ASR*: **L**. No data, and ethics approval is required.
- *Speaker adaptation / personalization* (fine-tune the last layers or adapters on 50–200 utterances per child, Euphonia-style): **L** now; a design element for a future pilot.
- *Intelligibility proxy* (ASR WER/CER against the known target prompt): validated against listeners in the hearing-loss child study above; usable as a coarse progress metric. Feasibility **M** as a concept demo.

### Inferences
- For the infographic, present B1 as an **architecture plus validation plan** (what would be measured against therapist ratings), not as a working accuracy claim. Any numbers from a proof of concept must be labelled "adult typical speech proof of concept, not deaf children".
- The better-suited target for early-stage deaf learners is **relative progress** (child vs. own baseline) and **suprasegmentals** (voicing, loudness, duration, pitch contour), which are robust to ASR failure. This is in line with B3.

### Gaps
- **Not found:** any public Indonesian deaf/hard-of-hearing speech corpus; any public, permissively licensed Indonesian child read-speech corpus with phoneme labels.
- License and access terms of ASR-INDOCSC and the Nexdata set were not verified.
- No study found reporting GOP/wav2vec2 pronunciation scoring specifically on deaf children's speech (in any language).

---

## B2. Visual articulation feedback (lip landmarks, viseme classification)

### Takeaway
MediaPipe Face Landmarker (478 3D landmarks + 52 blendshapes, runs in the browser) is a production-ready, free basis for **lip-shape feedback** (mouth opening, rounding, spreading) compared against a reference template. Indonesian viseme/lip-reading studies and a small Indonesian AV dataset (LUMINA) exist. Simple geometric features with rule/template matching are **H/M** feasibility; a trained VSR model is **L**.

### Cited Findings
- MediaPipe Face Landmarker outputs "478 3-dimensional face landmarks" and "52 facial expression coefficients" (blendshapes, e.g., `jawOpen`); available on Web (JS `@mediapipe/tasks-vision`), Android, iOS/macOS, Python, Flutter — [Google AI Edge docs](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)
- Underlying face-geometry model — [Kartynnik et al. 2019, arXiv 1907.06724 (std ref)](https://arxiv.org/abs/1907.06724)
- Indonesian dynamic viseme classification with CNN: 5 dynamic visemes, 96.44% validation accuracy — [Nasuha et al. 2018, JNTETI (UGM)](https://jurnal.ugm.ac.id/v3/JNTETI/article/view/2644)
- Indonesian viseme-based lip reading with VGG16 (25 sentences, 50 words, 12 speakers) — [Petra Teknik Informatika](https://publication.petra.ac.id/index.php/teknik-informatika/article/view/12513)
- An LRCN study using MediaPipe Face Mesh lip landmarks reported 95.42% (words) and 95.63% (phrases) test accuracy on its own Indonesian dataset — [Aripin & Setiawan 2024, ACISC (DOAJ)](https://doaj.org/article/700b0f006fac4137897f123181f8dfaf)
- LUMINA Indonesian audio-visual dataset: 14 native speakers (9 M, 5 F), mouth-cropped video, v4 (Feb 2024), DOI 10.17632/8fw93k4rny.4 — [Mendeley Data](https://data.mendeley.com/datasets/8fw93k4rny)

**Catalog entry**
- *Lip-geometry template matching*: features = mouth aspect ratio (vertical/horizontal lip distance), lip width, protrusion proxy (z-depth), `jawOpen`/mouth blendshapes per frame, normalized by inter-ocular distance. Compare the child's trajectory to a reference articulation using DTW distance. Validation: test-retest reliability (ICC) of features; agreement of "correct shape" decisions with therapist judgement (κ); robustness under lighting/pose. Pitfalls: visemes are many-to-one with phonemes (/p/ /b/ /m/ look alike, so voicing is invisible); young children's head movement; reported accuracies are within-dataset and not comparable. Feasibility **H** for a browser demo, **M** for validation on a few volunteers (with consent).

### Inferences
- The visual channel should target **visible articulators** (lips/jaw) and be combined with acoustic features for voicing and nasality, which vision cannot see.
- Processing on-device in the browser (no video upload) is also the strongest privacy design under UU PDP (see B7).

### Gaps
- No Indonesian viseme reference set for children or for deaf speakers was found.
- Whether the legacy "Face Mesh" solution is formally deprecated was not stated on the Face Landmarker page. Use Face Landmarker (the current task API).

---

## B3. Haptic/vibration feedback from audio (signal processing)

### Takeaway
Map robust acoustic features to vibration patterns: RMS intensity/envelope, F0 (pYIN), voicing probability, and duration. These are mature, open-source, explainable DSP methods (**H**). Evidence that vibrotactile feedback improves deaf children's speech production is older and limited; recent work is mostly prototypes. Frame it as "supporting modality", not proven efficacy.

### Cited Findings
- **YIN** F0 estimator (difference function + cumulative mean normalization) — [de Cheveigné & Kawahara 2002, JASA 111(4):1917–1930 (std ref)](https://doi.org/10.1121/1.1458024); **pYIN** (probabilistic YIN + HMM, gives voicing probability) — [Mauch & Dixon 2014, ICASSP (std ref)](https://doi.org/10.1109/ICASSP.2014.6853678); implementation `librosa.pyin` — [librosa docs](https://librosa.org/doc/main/generated/librosa.pyin.html)
- Praat algorithms in Python (pitch, intensity, formants) via Parselmouth — [Jadoul et al. 2018, J. Phonetics 71:1–15 (std ref)](https://doi.org/10.1016/j.wocn.2018.07.001)
- Browser vibration (`navigator.vibrate`) — [MDN Vibration API](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API)
- MeloKids (2025) prototype: real-time cepstrum-based F0 mapped to a vibrotactile actuator array for children with hearing loss (system description, no outcome data seen) — [arXiv 2507.18619](https://arxiv.org/html/2507.18619v1)
- Most speech-training systems in deaf education target suprasegmentals (intensity, pitch), compensating for missing auditory feedback via vision and touch — [Charles University course resource (secondary)](https://dl1.cuni.cz/mod/resource/view.php?id=400523)
- Vibrotactile F0 presentation as a supplement to speechreading (1990; title/abstract only seen) — [PubMed 2146296](https://pubmed.ncbi.nlm.nih.gov/2146296)

**Catalog entry**
- *Feature → haptic mapping*: 20–40 ms frames; RMS dB → vibration intensity/duty cycle; F0 (pYIN, voiced frames only) → pulse rate or actuator position; voicing onset/offset → tap; target-duration match → success pattern. Validation: F0 accuracy vs. Praat on a labelled set (gross pitch error %, RMSE in cents); latency budget (< about 100 ms end-to-end, measured); user test of pattern discriminability. Pitfalls: phone vibration motors have only on/off control in the browser (no amplitude control via the web API), so encode intensity as pulse-width patterns; F0 octave errors in children's high-pitched voices (set fmin/fmax for children, e.g., 150–600 Hz, as a calibration knob); background noise. Feasibility **H** (offline analysis), **M** (real-time web demo).

### Inferences
- The F0/intensity/duration features double as **objective progress metrics** for B5 (e.g., % voiced frames in target range, intensity control SD), which are more defensible than ASR scores for profoundly deaf beginners.

### Gaps
- No controlled trial was found comparing vibrotactile pitch/intensity training against no-feedback for deaf children (recent or older). Efficacy claims should be avoided.
- MDN support details (iOS Safari does not implement `navigator.vibrate`, to my knowledge) were not re-verified this session. Check the MDN compatibility table before design decisions.

---

## B4. Adaptive learning and assessment (IRT, CAT, BKT/DKT, spaced repetition, bandits)

### Takeaway
A defensible, explainable stack for a statistics audience: **Rasch/2PL IRT** for the placement test, then **CAT** for short adaptive placement, **BKT** per skill (phoneme/target) for mastery tracking, **HLR-style spaced repetition** for review scheduling, and **Thompson sampling** bandits for exercise choice. All are simulatable with synthetic learners in 2 weeks (**H/M**). DKT is overkill without large logs (**L**).

### Cited Findings
- **BKT**: a 4-parameter HMM per skill (P(L0), P(T) learn, P(G) guess, P(S) slip) — [Corbett & Anderson 1994/1995, UMUAI 4(4):253–278 (std ref)](https://doi.org/10.1007/BF01099821); Python `pyBKT` — [Badrinath, Wang & Pardos 2021, arXiv 2105.00385 (std ref)](https://arxiv.org/abs/2105.00385)
- **DKT**: an RNN over interaction sequences — [Piech et al. 2015, arXiv 1506.05908 (std ref)](https://arxiv.org/abs/1506.05908)
- **Half-life regression (HLR)**: recall probability p = 2^(−Δ/h), with log half-life h modelled from features; trained on Duolingo logs (public data and code) — [Settles & Meeder 2016, ACL (std ref)](https://doi.org/10.18653/v1/P16-1174); [duolingo/halflife-regression (GitHub)](https://github.com/duolingo/halflife-regression)
- **IRT in R**: `mirt` (Rasch, 2PL, multidimensional) — [Chalmers 2012, JSS 48(6) (std ref)](https://doi.org/10.18637/jss.v048.i06); **CAT**: `catR` — [Magis & Raîche 2012, JSS 48(8) (std ref)](https://doi.org/10.18637/jss.v048.i08)
- **Multi-armed bandits for tutoring** (ZPD-based exercise selection, simulated and real students) — [Clement et al. 2015, JEDM (arXiv 1310.3174) (std ref)](https://arxiv.org/abs/1310.3174)

**Catalog entries**
- *Rasch / 2PL placement test*: items = target sounds/words scored correct/incorrect (therapist- or app-scored). Validation: item fit (infit/outfit MNSQ about 0.7–1.3), unidimensionality (PCA of residuals), local independence (Q3), reliability (person separation), DIF by age/sex/hearing device. Pitfall: needs a calibration sample of about 100–200+ children for stable 2PL; Rasch is more forgiving. Feasibility **M** (simulate data + `mirt` demo); real calibration is **L**.
- *CAT*: maximum Fisher information item selection, EAP ability, stop at SE(θ) < 0.3 or max items. Validation: simulation showing bias/RMSE of θ and test length vs. a fixed test. Feasibility **H** (simulation in `catR`).
- *BKT per phoneme skill*: validation via held-out next-attempt prediction (AUC, RMSE), parameter identifiability check (avoid degenerate P(G) > 0.5). Feasibility **H** on simulated logs.
- *HLR / spaced repetition*: validation via MAE of recall prediction and AUC; pitfall: Duolingo parameters are for adult vocabulary, not motor-speech skills, so use the structure but refit on own data. Feasibility **M**.
- *Thompson sampling (Beta-Bernoulli) bandit*: arms = exercise types/difficulty bands; reward = success or learning gain. Pitfall: optimizing raw success rewards "too easy" exercises, so reward learning progress (ZPD idea from Clement et al.). Validation: cumulative regret in simulation vs. fixed curriculum. Feasibility **H** (simulation).

### Inferences
- A **simulation study** (synthetic learners with known true parameters, showing parameter recovery and the adaptive vs. fixed comparison) is the most rigorous thing a student team can show for B4 without real users, and it uses statistics directly.
- Phrasing for judges: "the adaptive engine is validated by parameter recovery in simulation; real calibration is planned in the pilot."

### Gaps
- No published IRT calibration of an Indonesian speech-articulation item bank for deaf children was found.

---

## B5. Progress monitoring and early warning (growth curves, survival, SPC, anomaly detection)

### Takeaway
Use **linear mixed-effects growth models** (random intercept and slope per child) for progress, **Kaplan–Meier/Cox** for time-to-disengagement, and **EWMA/Shewhart charts** for a parent-friendly "is this week unusual?" dashboard. All are standard and explainable, and **H** on simulated or demo data.

### Cited Findings
- Mixed-effects (random-effects) models for longitudinal data — [Laird & Ware 1982, Biometrics 38(4):963–974 (std ref)](https://doi.org/10.2307/2529876)
- Kaplan–Meier estimator — [Kaplan & Meier 1958, JASA 53:457–481 (std ref)](https://doi.org/10.1080/01621459.1958.10501452); Cox proportional hazards — [Cox 1972, JRSS-B 34(2):187–220 (std ref)](https://doi.org/10.1111/j.2517-6161.1972.tb00899.x)
- Control charts (Shewhart, CUSUM, EWMA) — [NIST/SEMATECH e-Handbook, Process Monitoring section](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc3.htm)
- Isolation Forest anomaly detection — [Liu, Ting & Zhou 2008, ICDM (std ref)](https://doi.org/10.1109/ICDM.2008.17)

**Catalog entries**
- *Growth curve (LMM)*: score_it = (β0 + b0i) + (β1 + b1i)·time + covariates (age at hearing aid/CI fit, practice minutes). Validation: likelihood-ratio test for random slopes, residual diagnostics, ICC; report a per-child slope with a prediction interval. Pitfall: missing-not-at-random (children who struggle stop practising), so run sensitivity analysis. Feasibility **H** (simulated).
- *Survival for disengagement*: event = no session for ≥ 7 days; KM curves by subgroup with log-rank test; Cox with PH check (Schoenfeld residuals). Feasibility **H** (simulated).
- *EWMA chart* (λ ≈ 0.2) on weekly practice minutes or accuracy; phase I baseline per child. Pitfall: autocorrelated, non-normal data inflates false alarms, so use EWMA on aggregated weekly values and tune limits by simulation. Parent-facing language: "perlu perhatian", not "gagal". Feasibility **H**.
- *Anomaly detection (Isolation Forest)*: flags unusual sessions (e.g., device/audio problems). Lower priority than SPC for explainability. Feasibility **M**.

### Inferences
- For a statistics jury, SPC plus LMM is more persuasive than "AI early warning": it has interpretable limits and known false-alarm rates (ARL).

### Gaps
- No published normative growth rates for at-home vocalization practice in Indonesian deaf children were found, so thresholds must come from a pilot.

---

## B6. Evaluation design for a future pilot (RCT, stepped-wedge, SCED, power)

### Takeaway
Recommend a **multiple-baseline single-case experimental design (SCED)** for the first pilot (small n, standard in speech therapy research), followed by a **cluster or stepped-wedge trial** across SLB/therapy centres. Show a power calculation. This is all **H** to *design* on paper.

### Cited Findings
- Single-case design standards (WWC): replication across ≥ 3 points in time/participants, ≥ 3–5 data points per phase — [Kratochwill et al. 2013, Remedial & Special Education 34(1):26–38 (std ref)](https://doi.org/10.1177/0741932512452794)
- Tau-U nonoverlap effect size for SCED (combines nonoverlap with baseline-trend control) — [Parker et al. 2011, Behavior Therapy 42(2):284–299 (std ref)](https://doi.org/10.1016/j.beth.2010.08.006)
- Stepped-wedge cluster design — [Hussey & Hughes 2007, Contemp. Clin. Trials 28(2):182–191 (std ref)](https://doi.org/10.1016/j.cct.2006.05.007); reporting/rationale — [Hemming et al. 2015, BMJ 350:h391 (std ref)](https://doi.org/10.1136/bmj.h391)

**Catalog entries**
- *Multiple-baseline SCED across 3–6 children*: randomized start points; outcome = % target phonemes produced acceptably (therapist-rated, blinded to phase) plus app acoustic metrics. Analysis: visual analysis plus Tau-U/NAP plus multilevel model across cases. Feasibility **H** (design).
- *Cluster RCT / stepped-wedge across SLB*: design effect = 1 + (m − 1)·ICC. Example: with ICC = 0.05 and m = 10 children per SLB, DE = 1.45. Power for effect size d = 0.5, α = 0.05, power 0.8 needs about 64 per arm individually, about 93 per arm with DE 1.45 (illustrative arithmetic; the ICC is an assumption, not sourced). Feasibility **H** (design).
- *Outcomes*: primary = blinded therapist intelligibility or phoneme accuracy; secondary = engagement (B5), parent burden. Pre-register; report Hedges' g with 95% CI.

### Inferences
- Statistics judges will look for: randomization, blinding of the outcome rater, a pre-specified primary outcome, and an ICC assumption with sensitivity. Including those four items is cheap.

### Gaps
- No ICC estimate for speech outcomes clustered within Indonesian SLB was found. Treat it as an assumption with sensitivity (ICC 0.01–0.10).

---

## B7. Responsible AI: children's voice/face data, bias, human-in-the-loop

### Takeaway
Under UU PDP 27/2022, children's data is a **specific** (sensitive) category and processing children's data requires parent/guardian consent. Voice and face recordings of deaf children should therefore be processed **on-device by default**, with explicit parental consent for any upload, data minimization, and a therapist reviewing any automated judgement. ASR bias against atypical speech is well documented, so automated scores must never be the sole basis for clinical decisions.

### Cited Findings
- UU PDP 27/2022 lists specific personal data including health data, biometric data, genetic data, criminal records, **children's data**, and personal financial data (Art. 4); specific data is data whose processing may have a greater impact on the subject (e.g., discrimination) — [UU 27/2022 text, JDIH Kemenkeu](https://jdih.kemenkeu.go.id/download/46c17b53-4a45-411c-9b76-c6799e5769fc/UU_Nomor_27_Tahun_2022%20Perlindungan%20Data%20Pribadi.pdf); [JDIH Komdigi](https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang%2Bnomor%2B27%2Btahun%2B2022)
- Art. 25: processing children's personal data is carried out "secara khusus" and requires consent of the parent and/or guardian — [Wikisource page scan of UU 27/2022 (p.13)](https://id.wikisource.org/wiki/Halaman:UU_Nomor_27_Tahun_2022_Tentang_Perlindungan_Data_Pribadi.pdf/13)
- Commentary: UU PDP classifies biometric data as specific but its rules remain general — [UGM ETD record](https://etd.repository.ugm.ac.id/penelitian/detail/275340)
- ASR error is much higher on disordered speech (SAP: 3.4% typical vs. 36.3% WER) — [JSLHR 2024](https://pubs.asha.org/doi/10.1044/2024_JSLHR-24-00122); personalization helps but the highest-error group was marked by low intelligibility/severity and atypical prosody/articulation/phonation — [same source](https://pubs.asha.org/doi/full/10.1044/2024_JSLHR-24-00122)
- Consent scope matters: Euphonia data cannot be redistributed because the original consent did not cover it — [JSLHR 2024](https://pubs.asha.org/doi/10.1044/2024_JSLHR-24-00122)
- ASR performance disparities across demographic groups (racial disparity, about 2× WER) — [Koenecke et al. 2020, PNAS (std ref)](https://doi.org/10.1073/pnas.1915768117)
- Risk-management framing — [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)

**Catalog entries (controls)**
- *Privacy by design*: on-device feature extraction (store features, not raw audio/video); explicit, granular parental consent (separate consent for research reuse); retention limits; children's data treated as specific data. Feasibility **H** (as design).
- *Fairness audit*: report scoring error stratified by hearing level, device (HA/CI/none), age, sex, and region/dialect; disaggregated metrics with CIs. Feasibility **M** (needs pilot data).
- *Human-in-the-loop*: therapist validates the placement and any "mastered" flag; the app scores are "practice feedback", not diagnosis. Feasibility **H**.

### Inferences
- The UU PDP + on-device processing message is a differentiator and fits the competition's statistics framing ("we measure features, not identities").
- Deaf community perspectives (Bisindo/Deaf culture vs. oral-only approaches) are an ethical consideration; the platform should be framed as complementing, not replacing, sign language. This is outside this researcher's sourced scope; another researcher should cover it.

### Gaps
- Implementing regulation (PP) for UU PDP and the exact consent mechanics for children were not verified this session.
- Ethics approval route (KEPK) for a pilot with deaf children was not researched.
