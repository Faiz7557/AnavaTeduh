export interface ProvinceRecord {
  kode_kemendagri: number;
  kode_bps: number;
  provinsi: string;
  region_pulau: string;
  ibukota: string;
  lat: number;
  lon: number;
  elev_m_approx: number;
  elev_flag_high: number;
  catatan_geografi: string | null;
  informal_pct_2025: number;
  formal_pct_2025: number;
  kemiskinan_p0_mar2025: number;
  pop_2025_ribu: number;
  pdrb_kapita_2024_ribu_rp: number;
  ump_2026_rp: number;
  ipm_2025: number;
  hari_exceed_275_2024: number;
  hari_menipu_2024: number;
  share_menipu_pct: number;
  wbgt_max_mean_2024: number;
  wbgt_p95_2024: number;
  t2m_max_mean_2024: number;
  wbgt_hourly_max_mean_2024: number;
  wbgt_mean_1984_2000: number;
  wbgt_mean_2020_2025: number;
  days275_1984_2000: number;
  days275_2020_2025: number;
  delta_days275_42yr: number;
  days290_1984_2000: number;
  days290_2020_2025: number;
  mk_wbgt_decade_c: number;
  mk_wbgt_p: number;
  mk_d275_decade: number;
  mk_d275_p: number;
  mu0_1984: number;
  mu1_shift_42yr: number;
  sigma: number;
  xi: number;
  lrt_stat: number;
  lrt_p: number;
  rl20_1984_c: number;
  rl20_2025_c: number;
  rp_2025_of_1984_20yr_event: number;
  wbgt_janoct_2026: number;
  days275_janoct_2026: number;
  anom_wbgt_2026_c: number;
  delta_days275_2026: number;
  wlf_300w_pct: number;
  wlf_400w_pct: number;
  wlf_blend_350w_pct: number;
  work_hrs_gt_275_2024: number;
  work_hrs_gt_290_2024: number;
  work_hrs_gt_305_2024: number;
  est_pekerja_informal_ribu: number;
  upah_informal_proxy_rp_bln: number;
  erosi_upah_pekerja_mid_rp_bln: number;
  kerugian_ekonomi_low_triliun_rp: number;
  kerugian_ekonomi_mid_triliun_rp: number;
  kerugian_ekonomi_high_triliun_rp: number;
  idx_hazard: number;
  idx_exposure: number;
  idx_vuln: number;
  teduh_risk_score: number;
  lisa_quad: string;
  lisa_p: number;
  tipologi_gmm: string;
  jam_bahaya_base: number;
  jam_bahaya_shift: number;
  jam_bahaya_shelter: number;
  jam_bahaya_kombinasi: number;
  reduksi_jam_shift_pct: number;
  reduksi_jam_shelter_pct: number;
  reduksi_jam_kombinasi_pct: number;
  wlf400_base_pct: number;
  wlf400_shift_pct: number;
  wlf400_shelter_pct: number;
  wlf400_kombinasi_pct: number;
  hemat_wlf_shift_pp: number;
  hemat_wlf_kombinasi_pp: number;
  target_bpu_outdoor_ribu: number;
  biaya_subsidi_bpu_miliar_rp_thn: number;
  hemat_upah_kombinasi_triliun_rp_thn: number;
  hrs275_ssp245_2050: number;
  wlf400_ssp245_2050: number;
  hrs275_ssp585_2050: number;
  wlf400_ssp585_2050: number;
}

export interface HeatmapMatrix12x12 {
  /** Rows: hours 06..17 (12), Cols: months 1..12 (12) */
  out: number[][];
  shade: number[][];
  ta: number[][];
}

export interface MonthlyHourly24h {
  ta: number[];
  rh: number[];
  out: number[];
  shade: number[];
}

export interface CityCaseStudy {
  city_id: string;
  kota: string;
  provinsi: string;
  lat: number;
  lon: number;
  elev_m: number;
  zona_iklim: string;
  alasan_studi_kasus: string;
  backtest_2024: {
    jam_bahaya_base: number;
    jam_bahaya_shift: number;
    jam_bahaya_shelter: number;
    jam_bahaya_kombinasi: number;
    reduksi_jam_shift_pct: number;
    reduksi_jam_shelter_pct: number;
    reduksi_jam_kombinasi_pct: number;
    wlf400_base_pct: number;
    wlf400_shift_pct: number;
    wlf400_shelter_pct: number;
    wlf400_kombinasi_pct: number;
    hemat_wlf_shift_pp: number;
    hemat_wlf_kombinasi_pp: number;
  };
  heatmap_12x12: HeatmapMatrix12x12;
  hourly_24h_by_month: Record<string, MonthlyHourly24h>;
}

export interface AnnualProvinceSeries {
  d275: number[];
  d290: number[];
  wmax: (number | null)[];
  wmean: (number | null)[];
  tmax: (number | null)[];
  ddec: number[];
}

export interface ClaimRow {
  id: string;
  claim: string;
  tag: string;
  source: string;
}

export interface Cmip6Scenario {
  Skenario: string;
  Delta_T_vs_2024_C: number;
  Rata2_Jam_WBGT_gt275_per_thn: number;
  Rata2_Jam_WBGT_gt290_per_thn: number;
  Rata2_Jam_WBGT_gt305_per_thn: number;
  Rata2_WLF_400W_pct: number;
}

export interface TeduhMasterV2 {
  metadata: {
    app: string;
    generated_by: string;
    coverage: string;
    calibration_validation_2024: {
      n_province_days: number;
      pearson_r: number;
      rmse_calibrated_c: number;
      mae_calibrated_c: number;
      rmse_naive_rhmean_c: number;
    };
    national_summary: {
      sen_slope_days275_per_decade: number;
      mk_p_value: number;
      gev_lrt_stat: number;
      gev_lrt_p: number;
      gev_rp_2025_of_1984_20yr_event: number;
      morans_i_risk: number;
      morans_p_risk: number;
      econ_loss_triliun_rp_low: number;
      econ_loss_triliun_rp_mid: number;
      econ_loss_triliun_rp_high: number;
      bpu_subsidy_triliun_rp_yr: number;
    };
  };
  macro_context: Record<string, unknown>;
  claims_register: ClaimRow[];
  cmip6_projections: Cmip6Scenario[];
  provinces_38: ProvinceRecord[];
  annual_panel: {
    years: number[];
    by_province: Record<string, AnnualProvinceSeries>;
  };
  heatmaps_38prov: Record<string, HeatmapMatrix12x12>;
  cities_8: CityCaseStudy[];
  physics_reference_cases: Array<{
    name: string;
    ta: number;
    rh: number;
    sw: number;
    ws: number;
    lat: number;
    doy: number;
    hour: number;
    expected: {
      tw_stull: number;
      wbgt_out: number;
      wbgt_shade: number;
      tg_c: number;
      tw_nat: number;
    };
  }>;
}

export interface IndoGeoFeature {
  type: "Feature";
  properties: {
    KODE_PROV: string;
    provinsi: string;
  };
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: unknown;
  };
}

export interface IndoGeoCollection {
  type: "FeatureCollection";
  features: IndoGeoFeature[];
}

export type TeduhRole = "hub" | "kebijakan" | "koordinator" | "pekerja" | "riset";
export type WorkerProfession = "ojol" | "konstruksi" | "petani";
export type CoordinatorTrack = "konstruksi" | "ojol" | "petani";
export type BpuTariffScheme = "reguler" | "diskon50";
export type FundingMixPreset = "apbd_only" | "sleman_blend" | "gotong_royong";
export type SymptomSeverity = "normal" | "dehidrasi" | "exhaustion" | "heatstroke";
export type WorkloadWatts = 300 | 400;
export type PermenakerTier = "safe" | "caution" | "danger" | "stop";

export interface PermenakerStatus {
  tier: PermenakerTier;
  label: string;
  shortLabel: string;
  cycle: string;
  hydration: string;
  color: string;
  bgClass: string;
  thresholdUsed: number;
}
