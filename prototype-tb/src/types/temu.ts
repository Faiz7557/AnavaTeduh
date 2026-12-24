export type Label = "DATA RESMI" | "HASIL HITUNG TIM" | "SIMULASI" | "PROTOTIPE" | "ASUMSI" | "LITERATUR";

export interface Nilai<T = number> {
  v: T;
  label: Label;
  sumber: string;
  seksi?: string;
  lo?: number;
  hi?: number;
  klaim_id?: string;
}

export interface WhoSeriRow {
  tahun: number;
  estimasi: number;
  lo: number;
  hi: number;
  notifikasi: number;
  kematian: number;
  inc_100k: number;
  mort_100k: number;
  celah: number;
}

export interface ProyeksiSeri {
  indikator: "Insidensi" | "Kematian";
  tahun: number[];
  fc: number[];
  lo: number[];
  hi: number[];
  target: number;
  laju_dibutuhkan: number;
  laju_historis: number;
  p_hit: number;
}

export interface FaktorRisikoRow {
  faktor: string;
  kelompok: string;
  kasus: number;
  lo: number;
  hi: number;
  porsi_insidensi: number;
}

export type SegmenMatchKode = "A" | "B" | "C" | "D" | "E" | "F";

export interface ProvinsiTB {
  provinsi: string;
  kode_bps: string;
  provinsi_induk_34: string;
  wilayah: string;
  tc_2024: number;
  tc_2025: number;
  tsr_2025: number;
  hilang_pct_2025: number;
  berhasil_per100: number;
  ipm: number;
  p0: number;
  kepadatan: number;
  tipologi: string;
  lisa: string;
  lisa_fdr: boolean;
  kaya_tapi_hilang: boolean;
  dob_2022: boolean;
  tipe_celah: string | null;
  rasio_dx_notif: number | null;
  segmen_match: SegmenMatchKode;
  segmen_nama: string;
  paket_intervensi: string;
  kanal_utama: string;
  indeks_keterpencilan: number;
  jarak_hub_km: number;
  paf_dm: number;
  paf_rokok: number;
  paf_gabungan: number;
  tahun_tc90_A: number | null;
  tahun_tc90_B: number | null;
}

export interface MonteCarloRow {
  provinsi: string;
  median: number;
  p5: number;
  p95: number;
  p_top5: number;
  hilang_kemenkes_2022: number;
}

export interface TriangulasiRow {
  provinsi: string;
  tc_2022: number;
  rasio_dx_notif: number;
  tipe_celah: string;
  dx_eblup_pct: number;
  notif_2023_proksi: number;
  dx_survei: number;
}

export interface KabKotaTB {
  kode_bps: string;
  kab_kota: string;
  estimasi: number;
  penemuan: number;
  penduduk: number;
  success_rate: number;
  tc_mentah: number;
  tc_terkoreksi: number;
  hilang_terkoreksi: number;
  tc_post: number;
  tc_lo: number;
  tc_hi: number;
  p_tc_lt70: number;
  artefak_kota: boolean;
  kawasan?: "Solo Raya";
  hari_optimal: number;
  kasus_ditemukan_opt: number;
  porsi_hari_median: number;
  mesin_tcm_est: number;
  kapasitas_tcm_acf_hari: number;
  batas_hari_tcm: number;
  hari_milp_adil_v2b: number;
  kasus_milp_adil_v2b: number;
  orang_kontak_v2b: number;
  orang_dm_v2b: number;
  orang_industri_v2b: number;
  orang_umum_v2b: number;
  lat: number;
  lon: number;
}

export interface SkenarioSeri {
  skenario: string;
  tahun: number[];
  insidensi: number[];
  kematian: number[];
  notif_per_insidensi: number[];
}

export interface SkenarioRingkasan {
  skenario: string;
  insidensi_2030: number;
  kematian_2030: number;
  notif_per_insidensi_2030: number;
  kasus_dicegah_2025_35: number;
  kematian_dicegah_2025_35: number;
}

export interface CeaTabelRow {
  strategi: string;
  kasus: number;
  tes: number;
  biaya: number;
  daly: number;
  dth: number;
  sec: number;
  biaya_per_kasus: number;
  icer_vs_pasif: number;
  icer_inkremental: number | null;
  icer_xpdb: number;
}

export interface CeaTornadoRow {
  parameter: string;
  icer_lo: number;
  icer_hi: number;
  rentang: number;
  icer_dasar: number;
}

export interface RocPoint {
  ambang: number;
  se: number;
  sp: number;
}

export interface ValidasiCadRingkasan {
  nama: string;
  n: number;
  prev: number;
  auc: number;
  auc_lo: number;
  auc_hi: number;
  ambang: number;
  sens: number;
  sens_lo: number;
  spec: number;
  spec_lo: number;
  spec_hi: number;
  lolos_tpp: boolean;
  brier: number;
  brier_platt: number;
  kal_slope: number;
  kal_intercept: number;
}

export interface HipotesisRow {
  id: string;
  hipotesis: string;
  uji: string;
  p: number;
  status: string;
  q_bh: number;
  p_holm: number | null;
  signifikan: boolean;
}

export interface ParameterRow {
  kode: string;
  nilai: number;
  lo: number;
  hi: number;
  satuan: string;
  label: string;
  sumber: string;
}

export interface KlaimRow {
  id: string;
  klaim: string;
  nilai: string;
  label: Label;
  seksi: string;
}

// ============================================================================
// Pemodelan v2 (4 Lapisan — Riset Mendalam & Validasi Eksternal)
// ============================================================================

export interface SpasialKausalV2 {
  dsep_valid_dengan_proksi_geografi: boolean;
  n_provinsi: number;
  distribusi_segmen_match: Record<SegmenMatchKode, number>;
  korelasi_tc_keterpencilan_spearman: number;
  korelasi_tsr_keterpencilan_spearman: number;
  sar_rho: number;
  sar_lr_stat: number;
  sar_lr_pval: number;
  aic_ols: number;
  aic_sar: number;
  moran_resid_ols: number;
  moran_resid_sar: number;
  koef_glm_v2: {
    kovariat: string;
    beta_logit_sd: number;
    se_hc3: number;
    p_value: number;
    rr_approx: number;
    ci_lo: number;
    ci_hi: number;
    e_value_titik: number;
    e_value_ci: number;
  }[];
  koef_sar_beta: Record<string, number>;
  catatan: string;
}

export interface TransmisiV2 {
  meta: {
    kalibrasi_2024: {
      beta: number;
      d_rate: number;
      mu_tb: number;
      clr_laten: number;
      inc_100k: number;
      mort_100k: number;
      cdr: number;
      prevalensi_laten_pct: number;
      porsi_insidensi_strata_risiko_tinggi_pct: number;
      max_err: number;
    };
    psa_valid_draws: number;
    psa_s1_insidensi_2030: { median: number; p5: number; p95: number };
    psa_s1_kematian_dicegah: { median: number; p5: number; p95: number };
    psa_s3_insidensi_2030: { median: number; p5: number; p95: number };
    psa_s3_kematian_dicegah: { median: number; p5: number; p95: number };
    psa_s4_insidensi_2030: { median: number; p5: number; p95: number };
    psa_s4_kematian_dicegah: { median: number; p5: number; p95: number };
    perbandingan_vs_v1: string;
  };
  seri: {
    skenario: string;
    tahun: number[];
    insidensi: number[];
    kematian: number[];
    laten_pct: number[];
  }[];
  ringkasan: {
    skenario: string;
    insidensi_2030: number;
    kematian_2030: number;
    notif_per_insidensi_2030: number;
    laten_2030_pct: number;
    kasus_dicegah_2025_35: number;
    kematian_dicegah_2025_35: number;
  }[];
  sweep_cdr: {
    cdr: number;
    insidensi_2030_tanpa_tpt: number;
    insidensi_2030_dengan_tpt_risiko: number;
  }[];
}

export interface StrategiAlokasiRow {
  strategi: string;
  kasus_ditemukan: number;
  biaya_per_kasus_jt: number;
  kab_menerima: number;
  lagging7_terjangkau: number;
  maks_hari_1kab: number;
}

export interface AlokasiMilpV2 {
  total_hari_unit: number;
  kapasitas_harian: number;
  total_disaring: number;
  total_anggaran_miliar_rp: number;
  price_of_fairness_pct: number;
  nns_targeting_uplift_x: number;
  total_uplift_vs_prop_umum_x: number;
  komposisi_sasaran_v2b_pct: {
    kontak_serumah: number;
    dm_prolanis: number;
    industri_padat: number;
    komunitas_umum: number;
  };
  strata_meta: {
    id: "kontak_serumah" | "dm_prolanis" | "industri_padat" | "komunitas_umum";
    nama: string;
    prev_dasar: number;
    nns_dasar: number;
    sumber: string;
    label: Label;
  }[];
  realokasi_lintas_batas: {
    kota_asal: string;
    surplus_direalokasi: number;
    penerima_utama: [string, number][];
  }[];
  perbandingan_strategi: StrategiAlokasiRow[];
  temuan_kunci: string;
}

export interface ValidasiEksternalRow {
  kohort: string;
  n: number;
  n_tb: number;
  prevalensi: number;
  auc: number;
  auc_lo: number;
  auc_hi: number;
  ambang_tetap_tbx11k: number;
  se_ambang_tetap: number;
  se_tetap_ci: [number, number];
  sp_ambang_tetap: number;
  sp_tetap_ci: [number, number];
  lolos_tpp_tanpa_kalibrasi: boolean;
  ambang_lokal_raw: number;
  se_setelah_kalibrasi: number;
  sp_setelah_kalibrasi: number;
  sp_lokal_ci: [number, number];
  lolos_tpp_setelah_kalibrasi: boolean;
  brier_raw: number;
  brier_platt: number;
  brier_temp: number;
  ece_raw: number;
  ece_platt: number;
  ece_temp: number;
  trizone_t_low: number;
  trizone_t_high: number;
  trizone_abu_abu_pct: number;
  trizone_akurasi_otomatis_pct: number;
}

export interface OodBatasBrowser {
  max_chroma_mean: number;
  min_std_lum: number;
  min_dyn_range: number;
  min_entropy: number;
  min_bilateral_corr: number;
  max_edge_mean: number;
  max_frac_clip_hi: number;
}

export interface ProfilCadAgnostic {
  id: "lapangan_standar" | "tbscreen_ugm" | "subgrup_lansia_60" | "subgrup_riwayat_tb";
  nama: string;
  auc: number;
  ambang_tpp: number;
  se_tpp: number;
  sp_tpp: number;
  rujukan_tcm_per150_tpp: number;
  trizone: {
    t_low: number;
    t_high: number;
    langsung_tcm_per150: number;
    zona_abu_dokter_per150: number;
    beban_dokter_dihemat_pct: number;
  };
  sumber: string;
  label: Label;
  catatan_klinis: string;
  roc: RocPoint[];
}

export interface CadEksternalOodV2 {
  kalibrasi_onnx_tbx11k: {
    platt_a: number;
    platt_b: number;
    temperature_T: number;
    ambang_tpp_raw: number;
    ambang_tpp_platt: number;
    shortcut_border_intensity_auc_tbx11k: number;
    penurunan_auc_eksternal: number;
  };
  validasi_multi_pusat: ValidasiEksternalRow[];
  ood_quality_gate: {
    auroc_deteksi_non_cxr: number;
    cxr_nyata_lolos_pct: number;
    non_cxr_ditolak_pct: number;
    n_cxr_uji: number;
    n_non_cxr_uji: number;
    ambang_penalti: number;
    batas_browser: OodBatasBrowser;
    distribusi_cxr_nyata: Record<string, { p05: number; median: number; p95: number }>;
  };
  profil_lapangan_cad_agnostic: ProfilCadAgnostic[];
}

export interface EvaluasiSurvivalRow {
  wilayah: string;
  intervensi_pmo: boolean;
  n_kohort: number;
  tsr_tercapai_pct: number;
  ltfu_gagal_pct: number;
  auroc_skor_risiko: number;
  top30_tangkap_ltfu_pct: number;
  distribusi_strata_pct: Record<"Tinggi" | "Sedang" | "Rendah", number>;
  km_bulanan: { bulan: number; hari: number; retensi_pct: number }[];
}

export interface KaskadeTpt {
  wilayah: string;
  kasus_indeks_tcm_pos: number;
  total_kontak_serumah: number;
  kontak_anak_lt15_jalur_klinis: number;
  kontak_dewasa_ge15_jalur_cxr: number;
  kontak_diinvestigasi: number;
  tb_aktif_sekunder_ditemukan: number;
  layak_tpt: number;
  mulai_tpt_3hp: number;
  tuntas_tpt_3hp: number;
  estimasi_tb_masa_depan_dicegah: number;
}

export interface PesertaPapua3T {
  peserta_id: string;
  kode: string;
  status: "tertunda_tcm" | "tertunda_oat" | "risiko_putus_oat" | "kontak_tpt";
  hari_tertunda: number;
  kelompok_risiko: string;
  kelompok_umur: string;
  skor_risiko_ltfu: number;
  strata_risiko: "Tinggi" | "Sedang" | "Rendah";
  faktor_risiko: string[];
  aksi_prioritas: string;
}

export interface FasilitasDppmRow {
  id: number;
  kab_kode: string;
  nama_sintetis: string;
  jenis: "rs_swasta" | "klinik" | "dpm";
  didiagnosis_2024: number;
  klaim_bpjs_oat_2024: number;
  dilaporkan_sitb_2024: number;
  selisih_rekonsiliasi: number;
  cakupan_lapor_pct: number;
  rujukan_balik_puskesmas_pct: number;
  satusehat_terhubung: boolean;
  prioritas_pembinaan: "Kritis" | "Sedang" | "Baik";
}

export interface LtfuTsrTptDppmV2 {
  prediktor_ltfu: {
    kode: string;
    nama: string;
    ahr: number;
    label: Label;
    sumber: string;
  }[];
  evaluasi_survival_6bulan: EvaluasiSurvivalRow[];
  kaskade_tpt_jateng_tahun: KaskadeTpt;
  simulasi_papua_3t: {
    kode_wilayah: string;
    nama: string;
    indikator_resmi_prov: { tc_2025: number; tsr_2025: number; p0: number; ipm: number };
    kaskade: KaskadeStep[];
    proyeksi_tuntas_dengan_pmo: number;
    kaskade_tpt_kontak: KaskadeTpt;
    peserta_prioritas: PesertaPapua3T[];
  };
  audit_dppm_swasta: FasilitasDppmRow[];
  ringkasan_dppm: {
    total_faskes: number;
    total_dx: number;
    total_bpjs_oat: number;
    total_sitb: number;
    total_selisih_rekon: number;
    faskes_kritis: number;
  };
}

export interface ModelingV2 {
  spasial_kausal: SpasialKausalV2;
  transmisi: TransmisiV2;
  alokasi_milp: AlokasiMilpV2;
  cad_eksternal_ood: CadEksternalOodV2;
  ltfu_tsr_tpt_dppm: LtfuTsrTptDppmV2;
}

export interface TemuTB {
  meta: { versi: string; dibuat: string; notebook_sha: string; klaim_sha: string };
  nasional: {
    kpi: Record<"estimasi_2024" | "notifikasi_2024" | "celah_2024" | "kematian_2024" | "tc_2025", Nilai>;
    tambahan: Record<string, Nilai>;
    who_seri: WhoSeriRow[];
    proyeksi: ProyeksiSeri[];
    faktor_risiko: FaktorRisikoRow[];
  };
  provinsi: ProvinsiTB[];
  montecarlo_2022: MonteCarloRow[];
  triangulasi: TriangulasiRow[];
  jateng: KabKotaTB[];
  alokasi_default: { unit: number; hari: number; c: number; eps: number };
  biaya: {
    cxr_per_orang: number;
    cad_per_bacaan: number;
    tcm_per_tes: number;
    tes_per_disaring: number;
    gdp_kapita_rp: number;
  };
  skenario: SkenarioSeri[];
  skenario_ringkasan: SkenarioRingkasan[];
  sweep_cdr: { cdr: number; insidensi_2030: number }[];
  cea: {
    tabel: CeaTabelRow[];
    ceac: { wtp_x_pdb: number[]; seri: Record<string, number[]> };
    tornado: CeaTornadoRow[];
  };
  validasi_cad: {
    ringkasan: ValidasiCadRingkasan[];
    roc: RocPoint[];
    kalibrasi: { desil: number; pred_mentah: number; obs_mentah: number; pred_platt: number; obs_platt: number }[];
    dca: { pt: number; nb_model: number; nb_semua: number }[];
    ukuran_sampel: { prevalensi: number; presisi: number; n_tb: number; n_total_sens: number; n_total_spec: number }[];
  };
  kausal: {
    evalue: { kovariat: string; rr: number; ci_lo: number; ci_hi: number; e_titik: number; e_ci: number }[];
    penyesuaian: { himpunan: string; valid: boolean }[];
  };
  hipotesis: HipotesisRow[];
  parameter: ParameterRow[];
  klaim: KlaimRow[];
  larangan_klaim: string[];
  repro: {
    seed_rng: number;
    python: string;
    pustaka: Record<string, string>;
    sha256_16: Record<string, string>;
  };
  modeling_v2: ModelingV2;
}

export interface CadMeta {
  model: string;
  label: "PROTOTIPE";
  onnx: string;
  ukuran_mb: number;
  opset: number;
  input: {
    nama: string;
    bentuk: [number, number, number, number];
    grayscale_ulang_3: boolean;
    mean: [number, number, number];
    std: [number, number, number];
    resize: string;
  };
  output: { nama: string; aktivasi: string };
  ambang_tpp: number;
  se_tpp: number;
  sp_tpp: number;
  auc_val: number;
  n_val: number;
  tb_val: number;
  roc: RocPoint[];
  paritas: {
    auc_pytorch: number;
    auc_onnx: number;
    delta_auc: number;
    korelasi_skor: number;
    maks_selisih_skor: number;
    lulus: boolean;
  };
}

export interface CadSampleItem {
  id: string;
  kode: string;
  orig: string;
  cam: string;
  ground_truth: "tb" | "non_tb";
  subkategori: "tb" | "sehat" | "sakit_non_tb";
  skor_onnx: number;
  rujuk_default: boolean;
  salah_klasifikasi: boolean;
  catatan: string;
  atribusi: string;
}

export interface CadSampleManifest {
  atribusi: string;
  ambang_tpp: number;
  jumlah_sampel: number;
  jumlah_tb: number;
  jumlah_non_tb: number;
  jumlah_salah_klasifikasi: number;
  sampel: CadSampleItem[];
}

export interface KaskadeStep {
  tahap: "disaring" | "abnormal" | "dites_tcm" | "tcm_positif" | "mulai_oat" | "tuntas";
  jumlah: number;
}

export interface PesertaTertunda {
  peserta_id: string;
  kode: string;
  status:
    | "tertunda_tcm"
    | "tertunda_oat"
    | "abnormal"
    | "tcm_positif"
    | "risiko_putus_oat"
    | "kontak_tpt";
  hari_tertunda: number;
  kelompok_risiko?: string;
  kelompok_umur?: string;
  skor_cad?: number;
  skor_risiko_ltfu?: number;
  strata_risiko?: "Tinggi" | "Sedang" | "Rendah";
  faktor_risiko?: string[];
  aksi_prioritas?: string;
  sumber_handoff?: "baca_cad";
}

export interface HandoffBacaItem {
  peserta_id: string;
  kode: string;
  kab_kode: string;
  skor_platt: number;
  profil_cad: string;
  zona: "rendah" | "zona_abu_dokter" | "langsung_tcm" | "jalur_klinis_anak";
  usia: number;
  riwayat_tb: boolean;
  gejala: "bergejala" | "tanpa_gejala";
  aksi_prioritas: string;
  dibuat: string;
}

export interface JadwalDasarRow {
  id?: number;
  unit_id: number;
  kab_kode: string;
  tanggal: string;
}

export interface JadwalSesiRow {
  id: string;
  session_id: string;
  parameter: {
    unit: number;
    hari: number;
    c: number;
    eps: number;
    preset_nns?: string;
    ekuitas_7_bayes?: boolean;
    koreksi_lintas_batas?: boolean;
    batas_tcm?: boolean;
  };
  alokasi: { kab_kode: string; kab_kota?: string; hari: number; kasus: number }[];
  dibuat: string;
}

export interface FasilitasSwastaRow {
  id?: number;
  kab_kode: string;
  nama_sintetis: string;
  jenis: "rs_swasta" | "klinik" | "dpm";
  didiagnosis_2024: number;
  dilaporkan_sitb_2024: number;
}

export interface LacakCadangan {
  meta: {
    label: "SIMULASI";
    seed: number;
    tanggal_acuan: string;
    auc_cad_sintetis: number;
    total_peserta: number;
    catatan: string;
  };
  kab_kota: {
    kode_bps: string;
    nama: string;
    penduduk: number;
    estimasi_2024: number;
    penemuan_2024: number;
    kawasan: string | null;
  }[];
  unit_rontgen: { id: number; nama: string }[];
  jadwal_dasar: JadwalDasarRow[];
  kaskade: Record<string, KaskadeStep[]>;
  tertunda: Record<string, PesertaTertunda[]>;
  fasilitas_swasta: FasilitasSwastaRow[];
}

export interface IndoGeoFeature {
  type: "Feature";
  properties: { KODE_PROV?: string; provinsi: string };
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][] | number[][][][];
  };
}

export interface IndoGeoCollection {
  type: "FeatureCollection";
  features: IndoGeoFeature[];
}

export type PeranId = "beranda" | "dinkes" | "lapangan" | "audit";
export type DinkesModul = "petakan" | "cocokkan" | "prioritaskan" | "jadwalkan";
export type LapanganModul = "baca" | "lacak";
export type AuditSeksi = "validasi" | "skenario" | "cea" | "kausal" | "milp_ltfu" | "klaim" | "parameter" | "unduh" | "swasta" | "segmen";
export type PetaLapisan = "wajah" | "match" | "hilang" | "celah" | "tipologi" | "lisa";
