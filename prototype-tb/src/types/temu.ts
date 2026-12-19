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
  tipe_celah: string | null;
  rasio_dx_notif: number | null;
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
  tc_post: number;
  tc_lo: number;
  tc_hi: number;
  p_tc_lt70: number;
  artefak_kota: boolean;
  kawasan?: "Solo Raya";
  hari_optimal: number;
  kasus_ditemukan_opt: number;
  porsi_hari_median: number;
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
  status: "tertunda_tcm" | "tertunda_oat" | "abnormal" | "tcm_positif";
  hari_tertunda: number;
  kelompok_risiko?: string;
  kelompok_umur?: string;
  skor_cad?: number;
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
  parameter: { unit: number; hari: number; c: number; eps: number };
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

export type PeranId = "beranda" | "dinkes" | "lapangan" | "lab";
export type DinkesModul = "petakan" | "prioritaskan" | "jadwalkan" | "lapor";
export type LapanganModul = "baca" | "lacak";
export type LabModul = "validasi" | "klaim" | "parameter" | "skenario" | "cea" | "kausal" | "unduh";
export type PetaLapisan = "hilang" | "celah" | "tipologi" | "lisa";
