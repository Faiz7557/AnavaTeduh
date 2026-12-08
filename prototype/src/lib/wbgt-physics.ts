import type {
  BpuTariffScheme,
  HeatmapMatrix12x12,
  PermenakerStatus,
  ProvinceRecord,
  SymptomSeverity,
  WorkerProfession,
  WorkloadWatts,
} from "@/types/teduh";

/**
 * Deterministic biometeorological & occupational heat-stress physics engine.
 * Ported 1:1 from `analysis/02_CC1_TEDUH_ID_EndToEnd.ipynb` (Cell 6 & Cell 10)
 * so browser calculations match the validated Python pipeline to < 1e-6 °C.
 */

export function satVaporPressureHpa(taC: number): number {
  return 6.1121 * Math.exp((18.678 - taC / 234.5) * (taC / (257.14 + taC)));
}

/** Stull (2011), J. Appl. Meteor. Climatol. 50(11):2267-2269. */
export function stullTw(taC: number, rhPct: number): number {
  const rh = Math.min(100.0, Math.max(5.0, rhPct));
  return (
    taC * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) +
    Math.atan(taC + rh) -
    Math.atan(rh - 1.676331) +
    0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) -
    4.686035
  );
}

export interface WbgtPhysicsOutput {
  wbgtOut: number;
  wbgtShade: number;
  tgC: number;
  twNat: number;
  twPsych: number;
}

/**
 * Liljegren et al. (2008) / Whitaker (1972) 150 mm black-globe energy balance
 * + Stull (2011) / Kong & Huber (2022) natural wet-bulb adjustment.
 */
export function computeWbgtLiljegren(
  taC: number,
  rhPct: number,
  swWm2: number,
  wsMs: number,
  latDeg: number,
  doy: number,
  hourLst = 13.0,
  pHpa = 1013.25,
): WbgtPhysicsOutput {
  const ta = Number(taC);
  const rh = Math.min(100.0, Math.max(5.0, rhPct));
  const sw = Math.max(0.0, swWm2);
  const ws = Math.max(0.5, wsMs);
  const latR = (latDeg * Math.PI) / 180.0;

  const taK = ta + 273.15;
  const ea = (rh / 100.0) * satVaporPressureHpa(ta);

  // Solar zenith angle
  const decl = ((23.44 * Math.sin((2.0 * Math.PI * (284.0 + doy)) / 365.0)) * Math.PI) / 180.0;
  const ha = ((15.0 * (hourLst - 12.0)) * Math.PI) / 180.0;
  const cosZ = Math.min(
    1.0,
    Math.max(0.08, Math.sin(latR) * Math.sin(decl) + Math.cos(latR) * Math.cos(decl) * Math.cos(ha)),
  );

  // Clearness index & direct beam fraction f_db (Liljegren 2008)
  const sToa = 1367.0 * cosZ;
  const kt = Math.min(1.0, Math.max(0.0, sw / Math.max(sToa, 1.0)));
  const fDb =
    sw > 5.0
      ? Math.min(0.9, Math.max(0.0, Math.exp(3.0 - 1.34 * kt - 1.65 / Math.max(kt, 0.15))))
      : 0.0;

  const epsA = Math.min(0.98, Math.max(0.6, 0.575 * Math.pow(Math.max(ea, 1.0), 1.0 / 7.0)));
  const sigma = 5.670374419e-8;
  const epsG = 0.95;
  const albG = 0.05;
  const albSfc = 0.2;
  const dG = 0.15;

  // Convective heat transfer coefficient for 150mm sphere
  const kAir = 0.0241 + 7.5e-5 * ta;
  const nuAir = 1.328e-5 * Math.pow(taK / 273.15, 1.75) * (1013.25 / pHpa);
  const re = (ws * dG) / nuAir;
  const pr = 0.71;
  const nuSph = 2.0 + (0.4 * Math.pow(re, 0.5) + 0.06 * Math.pow(re, 2.0 / 3.0)) * Math.pow(pr, 0.4);
  const hCg = (kAir / dG) * nuSph;

  const qSwAbs =
    (1.0 - albG) *
    sw *
    (fDb / (4.0 * Math.max(cosZ, 0.25)) + 0.5 * (1.0 - fDb) + 0.5 * albSfc);
  const qLwIn = epsG * 0.5 * sigma * (epsA + 1.0) * Math.pow(taK, 4);
  const rhs = qSwAbs + qLwIn + hCg * taK;

  // 8-iteration Newton-Raphson (precision < 1e-9 K)
  let tgK = taK + (sw > 10.0 ? 4.0 : 0.0);
  for (let i = 0; i < 8; i += 1) {
    const fVal = epsG * sigma * Math.pow(tgK, 4) + hCg * tgK - rhs;
    const dfVal = 4.0 * epsG * sigma * Math.pow(tgK, 3) + hCg;
    tgK = tgK - fVal / dfVal;
  }
  const tgC = tgK - 273.15;

  const twPsych = stullTw(ta, rh);
  const twNat = twPsych + Math.min(2.2, Math.max(0.0, (0.002 * sw) / Math.sqrt(ws + 0.5)));

  const wbgtOut = 0.7 * twNat + 0.2 * tgC + 0.1 * ta;
  const wbgtShade = 0.7 * twPsych + 0.3 * ta;
  return { wbgtOut, wbgtShade, tgC, twNat, twPsych };
}

/** Abramowitz & Stegun 7.1.26 erf approximation (max error < 1.5e-7). */
export function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1.0 / (1.0 + 0.3275911 * ax);
  const y =
    1.0 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-ax * ax);
  return sign * y;
}

/** Kjellstrom et al. (2018) / ILO sigmoid Work Loss Fraction (0..0.90). */
export function kjellstromWlf(wbgt: number, workloadW: 200 | 300 | 400 = 400): number {
  const params: Record<200 | 300 | 400, [number, number]> = {
    200: [35.53, 3.94],
    300: [33.49, 3.94],
    400: [32.47, 4.16],
  };
  const [mid, sd] = params[workloadW];
  const raw = 0.5 * (1.0 + erfApprox((wbgt - mid) / (sd * Math.SQRT2)));
  return Math.min(0.9, Math.max(0.0, raw));
}

/**
 * Permenaker RI No. 5 Tahun 2018 Lampiran I (Pekerja Teraklimatisasi)
 * 4-tier operational classifier for Heavy (400W) and Moderate (300W) workloads.
 */
export function classifyPermenaker(wbgt: number, workloadW: WorkloadWatts = 400): PermenakerStatus {
  if (workloadW === 400) {
    if (wbgt < 27.5) {
      return {
        tier: "safe",
        label: "AMAN — Kerja Normal",
        shortLabel: "Aman",
        cycle: "Kerja 45–60 mnt · Jeda 0–15 mnt",
        hydration: "Minum 1 gelas (250 ml) tiap 30 menit",
        color: "#0A8F9D",
        bgClass: "bg-[#0A8F9D]",
        thresholdUsed: 27.5,
      };
    }
    if (wbgt < 29.0) {
      return {
        tier: "caution",
        label: "WASPADA — Jeda Terjadwal (50–75%)",
        shortLabel: "Waspada",
        cycle: "Kerja 30–45 mnt · Teduh 15–30 mnt",
        hydration: "Minum 250 ml tiap 20 menit + topi/naungan",
        color: "#D98A3A",
        bgClass: "bg-[#D98A3A]",
        thresholdUsed: 27.5,
      };
    }
    if (wbgt < 30.5) {
      return {
        tier: "danger",
        label: "BAHAYA — Pangkas Beban (25–50%)",
        shortLabel: "Bahaya",
        cycle: "Kerja maks 15–30 mnt · Teduh 30–45 mnt",
        hydration: "Minum 250 ml tiap 15 menit + elektrolit",
        color: "#C65A4B",
        bgClass: "bg-[#C65A4B]",
        thresholdUsed: 29.0,
      };
    }
    return {
      tier: "stop",
      label: "STOP KERJA BERAT — Risiko Heatstroke",
      shortLabel: "Stop Berat",
      cycle: "Hentikan kerja berat di terik (< 25% jam)",
      hydration: "Evakuasi ke tempat teduh & pendinginan aktif",
      color: "#B8227B",
      bgClass: "bg-[#B8227B]",
      thresholdUsed: 30.5,
    };
  }

  // 300W Moderate (Ojol / Kurir / PKL)
  if (wbgt < 28.0) {
    return {
      tier: "safe",
      label: "AMAN — Aktivitas Normal",
      shortLabel: "Aman",
      cycle: "Kerja 45–60 mnt · Jeda fleksibel",
      hydration: "Minum 1 gelas (250 ml) tiap 30 menit",
      color: "#0A8F9D",
      bgClass: "bg-[#0A8F9D]",
      thresholdUsed: 28.0,
    };
  }
  if (wbgt < 29.0) {
    return {
      tier: "caution",
      label: "WASPADA — Wajib Jeda Teduh",
      shortLabel: "Waspada",
      cycle: "Ambil jeda 10–15 mnt tiap jam di area teduh",
      hydration: "Minum 250 ml tiap 20 menit; hindari ngetem di aspal",
      color: "#D98A3A",
      bgClass: "bg-[#D98A3A]",
      thresholdUsed: 28.0,
    };
  }
  if (wbgt < 30.0) {
    return {
      tier: "danger",
      label: "BAHAYA — Rotasi Teduh Ketat",
      shortLabel: "Bahaya",
      cycle: "Berteduh 20–30 mnt tiap jam (pangkalan/minimarket)",
      hydration: "Minum 250 ml tiap 15 menit + basahi leher/wajah",
      color: "#C65A4B",
      bgClass: "bg-[#C65A4B]",
      thresholdUsed: 29.0,
    };
  }
  return {
    tier: "stop",
    label: "KRITIS — Kurangi Paparan Langsung",
    shortLabel: "Kritis",
    cycle: "Batasi narik/berjualan di terik; wajib naungan penuh",
    hydration: "Cairan elektrolit rutin & pantau gejala pusing/mual",
    color: "#B8227B",
    bgClass: "bg-[#B8227B]",
    thresholdUsed: 30.0,
  };
}

/** Profession-tailored micro-prescription avoiding the "compliance-as-penalty" trap. */
export function getProfessionGuidance(
  profession: WorkerProfession,
  status: PermenakerStatus,
  wbgtOut: number,
  wbgtShade: number,
): { title: string; bullets: string[]; workloadW: WorkloadWatts } {
  const drop = Math.max(0, wbgtOut - wbgtShade).toFixed(1);
  if (profession === "ojol") {
    return {
      workloadW: 300,
      title: "Panduan Adaptif Ojol · Kurir · PKL (~300W Sedang)",
      bullets: [
        status.tier === "safe"
          ? "Kondisi aman untuk beroperasi normal; tetap bawa botol air 1 liter."
          : `Puncak order siang: jangan berhenti total jika kehilangan order—ambil jeda 10–15 mnt tiap jam di tempat teduh (menurunkan panas tubuh ~${drop}°C WBGT).`,
        status.hydration,
        "Hindari menunggu order di aspal terbuka; gunakan jaket berventilasi & pertimbangkan JKK/JKM BPJS BPU (Rp 16.800/bln).",
      ],
    };
  }
  if (profession === "petani") {
    return {
      workloadW: 400,
      title: "Panduan Adaptif Petani · Perkebunan (~400W Berat)",
      bullets: [
        status.tier === "safe"
          ? "Jendela ideal untuk mencangkul, menanam, atau panen berat."
          : "Geser pekerjaan fisik berat ke 05.30–10.30 & 15.00–17.30; pindahkan sortir/persiapan ke saung teduh.",
        status.hydration,
        `Berteduh di saung/pohon memangkas beban radiasi hingga ~${drop}°C WBGT dan menjaga tenaga harian tetap utuh.`,
      ],
    };
  }
  return {
    workloadW: 400,
    title: "Panduan Adaptif Konstruksi · Proyek (~400W Berat · Permenaker 5/2018)",
    bullets: [
      status.tier === "safe"
        ? "Memenuhi NAB Permenaker 5/2018 untuk pekerjaan berat terjadwal."
        : `${status.cycle} — alihkan pengecoran/angkut material ke shift pagi (06.00–11.00) & sore (15.00–17.00).`,
      status.hydration,
      `Memasang tenda/terpal kerja memotong beban panas ~${drop}°C WBGT; pastikan air galon dingin tersedia dekat titik kerja.`,
    ],
  };
}

/** Non-stationary GEV return level for return period T (years) at yearOffset (0=1984, 41=2025). */
export function gevReturnLevel(
  mu0: number,
  mu1Shift42yr: number,
  sigma: number,
  xi: number,
  returnPeriodYears: number,
  is2025: boolean,
): number {
  const mu = is2025 ? mu0 + mu1Shift42yr : mu0;
  const p = 1.0 - 1.0 / Math.max(1.01, returnPeriodYears);
  const yp = -Math.log(p);
  if (Math.abs(xi) < 1e-5) {
    return mu - sigma * Math.log(yp);
  }
  return mu - (sigma / xi) * (1.0 - Math.pow(yp, -xi));
}

export const BPU_TARIFF_RP: Record<BpuTariffScheme, number> = {
  reguler: 16800,
  diskon50: 8400,
};

export interface SimulationParams {
  shiftPreset: "baseline" | "teduh" | "fajar";
  shelterPct: number; // 0..80 (% solar radiation blocked)
  workloadW: WorkloadWatts;
  outdoorSharePct: 30 | 50 | 70; // Sensitivity Low / Mid / High
  bpuCoveragePct: number; // 10..100 (% of uncovered outdoor informal workers subsidized)
  tariffScheme?: BpuTariffScheme; // default "reguler" (Rp 16.800/bln); "diskon50" = Rp 8.400/bln
}

export interface SimulationResult {
  baseHoursDanger: number;
  simHoursDanger: number;
  hoursSaved: number;
  reductionPct: number;
  baseWlfPct: number;
  simWlfPct: number;
  wlfSavedPp: number;
  bpuWorkersCoveredRibu: number;
  bpuMonthlyTariffRp: number;
  bpuCostMiliarRpYr: number;
  econLossBaseTriliunRp: number;
  econSavedTriliunRp: number;
  benefitCostRatio: number;
}

const SHIFT_HOURS: Record<SimulationParams["shiftPreset"], number[]> = {
  baseline: [8, 9, 10, 11, 12, 13, 14, 15],
  teduh: [6, 7, 8, 9, 10, 15, 16, 17],
  fajar: [6, 7, 8, 9, 15, 16, 17], // 7 cooler hours (or early dawn)
};

/**
 * Real-time client-side En-ROADS style simulator grounded on the verified 2024
 * 12x12 hourly matrices + exact province counterfactual baseline anchors.
 */
export function runProvinceSimulation(
  prov: ProvinceRecord,
  heatmap: HeatmapMatrix12x12,
  params: SimulationParams,
): SimulationResult {
  const nabThreshold = params.workloadW === 400 ? 27.5 : 28.0;
  const shelterFrac = Math.min(0.8, Math.max(0, params.shelterPct / 100));

  // Compute monthly-hourly metrics from 12x12 matrix (rows 0..11 => hours 06..17)
  const evalHours = (hours: number[], shFrac: number) => {
    let dangerCells = 0;
    let totalCells = 0;
    let wlfSum = 0;
    for (const hr of hours) {
      const rIdx = hr - 6;
      if (rIdx < 0 || rIdx > 11) continue;
      for (let m = 0; m < 12; m += 1) {
        const wOut = heatmap.out[rIdx][m];
        const wSh = heatmap.shade[rIdx][m];
        const wEff = wOut * (1 - shFrac) + wSh * shFrac;
        if (wEff > nabThreshold) dangerCells += 1;
        wlfSum += kjellstromWlf(wEff, params.workloadW) * 100;
        totalCells += 1;
      }
    }
    return {
      dangerShare: totalCells > 0 ? dangerCells / totalCells : 0,
      avgWlf: totalCells > 0 ? wlfSum / totalCells : 0,
    };
  };

  const baseEval = evalHours(SHIFT_HOURS.baseline, 0);
  const simEval = evalHours(SHIFT_HOURS[params.shiftPreset], shelterFrac);

  // Anchor exactly to verified 2024 hourly backtest totals when on standard 400W presets!
  let baseHoursDanger = prov.jam_bahaya_base;
  let simHoursDanger: number;
  let baseWlfPct = params.workloadW === 400 ? prov.wlf400_base_pct : prov.wlf_300w_pct;
  let simWlfPct: number;

  if (params.workloadW === 400 && params.shiftPreset === "baseline" && params.shelterPct === 0) {
    simHoursDanger = prov.jam_bahaya_base;
    simWlfPct = prov.wlf400_base_pct;
  } else if (params.workloadW === 400 && params.shiftPreset === "teduh" && params.shelterPct === 0) {
    simHoursDanger = prov.jam_bahaya_shift;
    simWlfPct = prov.wlf400_shift_pct;
  } else if (params.workloadW === 400 && params.shiftPreset === "baseline" && params.shelterPct === 80) {
    simHoursDanger = prov.jam_bahaya_shelter;
    simWlfPct = prov.wlf400_shelter_pct;
  } else if (params.workloadW === 400 && params.shiftPreset === "teduh" && params.shelterPct === 80) {
    simHoursDanger = prov.jam_bahaya_kombinasi;
    simWlfPct = prov.wlf400_kombinasi_pct;
  } else if (params.workloadW === 400 && params.shiftPreset === "teduh") {
    // Smooth linear interpolation between verified shift-only (0%) and shift+shelter (80%)
    const t = shelterFrac / 0.8;
    simHoursDanger = Math.round(prov.jam_bahaya_shift * (1 - t) + prov.jam_bahaya_kombinasi * t);
    simWlfPct = prov.wlf400_shift_pct * (1 - t) + prov.wlf400_kombinasi_pct * t;
  } else if (params.workloadW === 400 && params.shiftPreset === "baseline") {
    const t = shelterFrac / 0.8;
    simHoursDanger = Math.round(prov.jam_bahaya_base * (1 - t) + prov.jam_bahaya_shelter * t);
    simWlfPct = prov.wlf400_base_pct * (1 - t) + prov.wlf400_shelter_pct * t;
  } else {
    // General ratio scaling for 300W or Fajar preset from verified 12x12 hourly matrices
    const scaleBase = params.workloadW === 300 ? 0.78 : 1.0;
    baseHoursDanger = Math.round(prov.jam_bahaya_base * scaleBase);
    const ratioH = baseEval.dangerShare > 0.001 ? simEval.dangerShare / baseEval.dangerShare : 0;
    simHoursDanger = Math.round(baseHoursDanger * Math.min(1, Math.max(0, ratioH)));
    const ratioW = baseEval.avgWlf > 0.01 ? simEval.avgWlf / baseEval.avgWlf : 1;
    simWlfPct = Math.max(0, baseWlfPct * Math.min(1, ratioW));
  }

  const hoursSaved = Math.max(0, baseHoursDanger - simHoursDanger);
  const reductionPct = baseHoursDanger > 0 ? (hoursSaved / baseHoursDanger) * 100 : 0;
  const wlfSavedPp = Math.max(0, baseWlfPct - simWlfPct);

  // BPU APBD calculator: Rp 16.800 (reguler) or Rp 8.400 (diskon 50% informal/ojol); 80% uncovered outdoor informal
  const tariffScheme: BpuTariffScheme = params.tariffScheme ?? "reguler";
  const bpuMonthlyTariffRp = BPU_TARIFF_RP[tariffScheme];
  const outdoorWorkersRibu = prov.est_pekerja_informal_ribu * (params.outdoorSharePct / 100);
  const uncoveredOutdoorRibu = outdoorWorkersRibu * 0.8;
  const bpuWorkersCoveredRibu = uncoveredOutdoorRibu * (params.bpuCoveragePct / 100);
  const bpuCostMiliarRpYr = (bpuWorkersCoveredRibu * 1000 * bpuMonthlyTariffRp * 12) / 1e9;

  // Economic loss anchored to verified Low (30%), Mid (50%), High (70%)
  const econLossBaseTriliunRp =
    params.outdoorSharePct === 30
      ? prov.kerugian_ekonomi_low_triliun_rp
      : params.outdoorSharePct === 70
        ? prov.kerugian_ekonomi_high_triliun_rp
        : prov.kerugian_ekonomi_mid_triliun_rp;

  const annualWagePoolTriliun =
    (outdoorWorkersRibu * 1000 * prov.upah_informal_proxy_rp_bln * 12) / 1e12;
  const econSavedTriliunRp = Math.min(
    econLossBaseTriliunRp,
    annualWagePoolTriliun * (wlfSavedPp / 100),
  );
  const benefitCostRatio =
    bpuCostMiliarRpYr > 0.001 ? (econSavedTriliunRp * 1000) / bpuCostMiliarRpYr : 0;

  return {
    baseHoursDanger,
    simHoursDanger,
    hoursSaved,
    reductionPct,
    baseWlfPct,
    simWlfPct,
    wlfSavedPp,
    bpuWorkersCoveredRibu,
    bpuMonthlyTariffRp,
    bpuCostMiliarRpYr,
    econLossBaseTriliunRp,
    econSavedTriliunRp,
    benefitCostRatio,
  };
}

export interface CrewHydrationPlan {
  crewSize: number;
  safeHoursCount: number;
  cautionHoursCount: number;
  dangerHoursCount: number;
  stopHoursCount: number;
  litersPerWorkerDay: number;
  totalLitersDay: number;
  gallons19L: number;
  electrolyteSachets: number;
  avgWlfOutPct: number;
  avgWlfShadePct: number;
  wlfSavedPp: number;
  meanShadeDropC: number;
  peakHourLabel: string;
  peakWbgtOut: number;
  recommendedShiftLabel: string;
}

/**
 * Deterministic Crew Operations & Hydration Logistics Calculator for Role 2 (Coordinator).
 * Grounded on Permenaker 5/2018 hydration intervals (250 ml per 15-30 min) and Kjellstrom/ILO WLF.
 */
export function computeCrewHydrationPlan(
  daytimePoints: Array<{ hour: number; label: string; wbgtOut: number; wbgtShade: number }>,
  crewSize: number,
  workloadW: WorkloadWatts,
  withShade: boolean,
): CrewHydrationPlan {
  const safeCrew = Math.max(1, Math.round(crewSize));
  const pts = daytimePoints.length
    ? daytimePoints
    : [{ hour: 12, label: "12:00", wbgtOut: 29.2, wbgtShade: 26.8 }];

  let safeHoursCount = 0;
  let cautionHoursCount = 0;
  let dangerHoursCount = 0;
  let stopHoursCount = 0;
  let litersPerWorker = 0;
  let oralitPerWorker = 0;
  let wlfOutSum = 0;
  let wlfShadeSum = 0;
  let shadeDropSum = 0;
  let peak = pts[0];

  // Evaluate standard 8-hour daytime operation window (08-15) or full available 06-17 slice
  for (const pt of pts) {
    if (pt.wbgtOut > peak.wbgtOut) peak = pt;
    const effWbgt = withShade ? pt.wbgtShade : pt.wbgtOut;
    const st = classifyPermenaker(effWbgt, workloadW);
    if (st.tier === "safe") safeHoursCount += 1;
    else if (st.tier === "caution") cautionHoursCount += 1;
    else if (st.tier === "danger") dangerHoursCount += 1;
    else stopHoursCount += 1;

    // Only count active shift hours (8-hour operational budget: 06-10 + 15-17 or 08-15) for daily water need
    if (pt.hour >= 8 && pt.hour <= 15) {
      // Permenaker / NIOSH hydration rate: safe 0.5 L/hr, caution 0.75 L/hr, danger/stop 1.0 L/hr
      if (st.tier === "safe") {
        litersPerWorker += 0.5;
      } else if (st.tier === "caution") {
        litersPerWorker += 0.75;
      } else {
        litersPerWorker += 1.0;
        oralitPerWorker += 0.5; // ~1 sachet per 2 danger/stop hours
      }
      wlfOutSum += kjellstromWlf(pt.wbgtOut, workloadW) * 100;
      wlfShadeSum += kjellstromWlf(pt.wbgtShade, workloadW) * 100;
      shadeDropSum += Math.max(0, pt.wbgtOut - pt.wbgtShade);
    }
  }

  const activeHrs = pts.filter((p) => p.hour >= 8 && p.hour <= 15).length || 1;
  const litersPerWorkerDay = Number(Math.max(2.0, Math.min(8.0, litersPerWorker)).toFixed(1));
  const totalLitersDay = Math.ceil(litersPerWorkerDay * safeCrew);
  const gallons19L = Math.max(1, Math.ceil(totalLitersDay / 19));
  const electrolyteSachets = Math.ceil(Math.max(1, oralitPerWorker) * safeCrew);
  const avgWlfOutPct = Number((wlfOutSum / activeHrs).toFixed(1));
  const avgWlfShadePct = Number((wlfShadeSum / activeHrs).toFixed(1));
  const wlfSavedPp = Number(Math.max(0, avgWlfOutPct - avgWlfShadePct).toFixed(1));
  const meanShadeDropC = Number((shadeDropSum / activeHrs).toFixed(1));

  const recommendedShiftLabel =
    dangerHoursCount + stopHoursCount >= 3
      ? "Wajib Shift TEDUH (06:00–11:00 + 15:00–17:00) & jeda puncak siang"
      : cautionHoursCount >= 3
        ? "Kerja normal dengan rotasi teduh 15 mnt/jam di pukul 10:00–14:00"
        : "Kondisi terkendali · pertahankan hidrasi tiap 30 menit";

  return {
    crewSize: safeCrew,
    safeHoursCount,
    cautionHoursCount,
    dangerHoursCount,
    stopHoursCount,
    litersPerWorkerDay,
    totalLitersDay,
    gallons19L,
    electrolyteSachets,
    avgWlfOutPct,
    avgWlfShadePct,
    wlfSavedPp,
    meanShadeDropC,
    peakHourLabel: peak.label,
    peakWbgtOut: Number(peak.wbgtOut.toFixed(1)),
    recommendedShiftLabel,
  };
}

export interface CollectiveBpuEstimate {
  crewSize: number;
  monthlyPerWorkerRp: number;
  monthlyTotalRp: number;
  annualTotalRp: number;
  dailyPerWorkerRp: number;
}

/** Deterministic collective BPJS TK BPU / SERTAKAN CSR cost calculator. */
export function computeCollectiveBpuCost(
  crewSize: number,
  scheme: BpuTariffScheme,
): CollectiveBpuEstimate {
  const n = Math.max(1, Math.round(crewSize));
  const monthlyPerWorkerRp = BPU_TARIFF_RP[scheme];
  const monthlyTotalRp = n * monthlyPerWorkerRp;
  const annualTotalRp = monthlyTotalRp * 12;
  const dailyPerWorkerRp = Math.round(monthlyPerWorkerRp / 30);
  return {
    crewSize: n,
    monthlyPerWorkerRp,
    monthlyTotalRp,
    annualTotalRp,
    dailyPerWorkerRp,
  };
}

export interface SymptomOption {
  id: string;
  label: string;
  severity: Exclude<SymptomSeverity, "normal">;
}

export const HEAT_SYMPTOM_OPTIONS: SymptomOption[] = [
  { id: "haus", label: "Haus berat & mulut kering", severity: "dehidrasi" },
  { id: "kram", label: "Kram otot kaki/lengan & keringat deras", severity: "dehidrasi" },
  { id: "pusing", label: "Pusing berputar, lemas, atau mual", severity: "exhaustion" },
  { id: "jantung", label: "Jantung berdebar cepat & napas pendek", severity: "exhaustion" },
  { id: "kering", label: "Kulit sangat panas/merah & berhenti berkeringat", severity: "heatstroke" },
  { id: "linglung", label: "Linglung, bicara melantur, atau hampir pingsan", severity: "heatstroke" },
];

export interface SymptomTriageResult {
  severity: SymptomSeverity;
  title: string;
  color: string;
  actionSummary: string;
  steps: string[];
  callEmergency: boolean;
}

/**
 * Deterministic non-medical 30-second heat-stress first-aid triage for Role 3 (Worker).
 * Explicitly NOT a clinical diagnosis; escalates immediately to 119/112 on red-flag signs.
 */
export function evaluateSymptomTriage(selectedIds: string[]): SymptomTriageResult {
  const picked = HEAT_SYMPTOM_OPTIONS.filter((o) => selectedIds.includes(o.id));
  if (picked.some((p) => p.severity === "heatstroke")) {
    return {
      severity: "heatstroke",
      title: "DARURAT HEATSTROKE — PANGGIL 119 / 112 SEKARANG!",
      color: "#B8227B",
      actionSummary: "Kondisi mengancam nyawa. Hentikan kerja total dan dinginkan tubuh secepat mungkin sambil menunggu bantuan medis.",
      steps: [
        "Pindahkan segera ke tempat teduh/ber-AC, baringkan, dan lepas helm, jaket, atau baju ketat.",
        "Kompres es/air dingin agresif di leher, ketiak, dan selangkangan; basahi seluruh pakaian dan kipasi.",
        "JANGAN memaksa minum jika korban mulai linglung, muntah, atau penurunan kesadaran.",
        "Hubungi 119 / 112 atau bawa langsung ke IGD / Puskesmas terdekat.",
      ],
      callEmergency: true,
    };
  }
  if (picked.some((p) => p.severity === "exhaustion")) {
    return {
      severity: "exhaustion",
      title: "KELELAHAN PANAS (HEAT EXHAUSTION) — WAJIB BERHENTI KERJA",
      color: "#C65A4B",
      actionSummary: "Tubuh Anda mulai gagal membuang panas. Berhenti bekerja minimal 30 menit dan jangan lanjutkan di terik.",
      steps: [
        "Segera berteduh di lokasi berangin/ber-AC dan duduk/berbaring dengan kaki sedikit diangkat.",
        "Longgarkan pakaian/jaket, lalu basahi wajah, leher, dan lengan dengan air dingin.",
        "Minum air dingin atau larutan oralit/elektrolit sedikit demi sedikit (250–500 ml dalam 20 menit).",
        "Jika gejala tidak membaik dalam 30 menit atau mulai muntah, segera ke Puskesmas/Pos UKK terdekat.",
      ],
      callEmergency: false,
    };
  }
  if (picked.some((p) => p.severity === "dehidrasi")) {
    return {
      severity: "dehidrasi",
      title: "DEHIDRASI & KRAM PANAS AWAL — JEDA TEDUH 15 MENIT",
      color: "#D98A3A",
      actionSummary: "Tanda awal tubuh kekurangan cairan dan garam mineral. Ambil jeda sebelum berkembang menjadi kelelahan panas.",
      steps: [
        "Menepi ke bawah naungan/pohon selama 10–15 menit.",
        "Minum 1–2 gelas air dingin (250–500 ml) + tambahkan elektrolit/oralit bila berkeringat sangat deras.",
        "Regangkan perlahan otot yang kram; jangan memijat terlalu keras.",
        "Atur ulang jam kerja berat ke pagi/sore atau perbanyak rotasi teduh.",
      ],
      callEmergency: false,
    };
  }
  return {
    severity: "normal",
    title: "TIDAK ADA GEJALA — TETAP JAGA HIDRASI",
    color: "#0A8F9D",
    actionSummary: "Centang gejala di atas jika Anda atau rekan kerja mulai merasa tidak nyaman di bawah panas.",
    steps: [
      "Minum 1 gelas air (250 ml) tiap 20–30 menit tanpa menunggu haus.",
      "Manfaatkan naungan saat jeda; hindari menunggu/istirahat di atas aspal terbuka.",
      "Saling awasi rekan kerja (*buddy check*) saat puncak panas pukul 10:00–14:00 WIB.",
      "Simpan nomor darurat 119 / 112 dan lokasi Puskesmas / Pos UKK terdekat.",
    ],
    callEmergency: false,
  };
}

export function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / 86400000);
}
