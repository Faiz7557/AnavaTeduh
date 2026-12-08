import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  classifyPermenaker,
  computeCollectiveBpuCost,
  computeCrewHydrationPlan,
  computeWbgtLiljegren,
  evaluateSymptomTriage,
  kjellstromWlf,
  runProvinceSimulation,
  stullTw,
} from "./wbgt-physics";
import type { TeduhMasterV2 } from "@/types/teduh";

const dataPath = path.resolve(__dirname, "../../public/data/teduh_master_v2.json");
const master = JSON.parse(fs.readFileSync(dataPath, "utf-8")) as TeduhMasterV2;

describe("Teduh Deterministic Biometeorology & Parity Tests", () => {
  it("passes Stull (2011) standard reference case: T=20°C, RH=50% => Tw ≈ 13.70°C", () => {
    const tw = stullTw(20.0, 50.0);
    expect(Math.abs(tw - 13.7)).toBeLessThan(0.05);
  });

  it("matches Python 02_CC1_TEDUH_ID_EndToEnd.ipynb Liljegren outputs within < 1e-6 °C", () => {
    for (const ref of master.physics_reference_cases) {
      const res = computeWbgtLiljegren(ref.ta, ref.rh, ref.sw, ref.ws, ref.lat, ref.doy, ref.hour);
      expect(Math.abs(res.twPsych - ref.expected.tw_stull)).toBeLessThan(1e-6);
      expect(Math.abs(res.wbgtOut - ref.expected.wbgt_out)).toBeLessThan(1e-6);
      expect(Math.abs(res.wbgtShade - ref.expected.wbgt_shade)).toBeLessThan(1e-6);
      expect(Math.abs(res.tgC - ref.expected.tg_c)).toBeLessThan(1e-6);
      expect(Math.abs(res.twNat - ref.expected.tw_nat)).toBeLessThan(1e-6);
    }
  });

  it("enforces Permenaker RI No. 5/2018 Lampiran I thresholds accurately", () => {
    expect(classifyPermenaker(26.5, 400).tier).toBe("safe");
    expect(classifyPermenaker(27.8, 400).tier).toBe("caution");
    expect(classifyPermenaker(29.4, 400).tier).toBe("danger");
    expect(classifyPermenaker(30.8, 400).tier).toBe("stop");
    expect(classifyPermenaker(27.8, 300).tier).toBe("safe");
    expect(classifyPermenaker(28.5, 300).tier).toBe("caution");
  });

  it("computes bounded Kjellstrom/ILO sigmoid WLF monotonically", () => {
    const wLow = kjellstromWlf(24.0, 400);
    const wMid = kjellstromWlf(32.47, 400);
    const wHigh = kjellstromWlf(38.0, 400);
    expect(wLow).toBeLessThan(0.05);
    expect(Math.abs(wMid - 0.5)).toBeLessThan(0.005);
    expect(wHigh).toBeGreaterThan(0.85);
    expect(wHigh).toBeLessThanOrEqual(0.9);
  });

  it("validates integrity of exported teduh_master_v2.json (38 prov, 8 cities, Quality Gate)", () => {
    expect(master.provinces_38).toHaveLength(38);
    expect(master.cities_8).toHaveLength(8);
    const papuaPeg = master.provinces_38.find((p) => p.provinsi === "Papua Pegunungan");
    const diy = master.provinces_38.find((p) => p.provinsi === "DI Yogyakarta");
    expect(papuaPeg?.hari_exceed_275_2024).toBe(0);
    expect(papuaPeg?.elev_flag_high).toBe(1);
    expect(diy?.hari_menipu_2024).toBe(344);
    expect(diy?.share_menipu_pct).toBe(100);
  });

  it("computes deterministic BPU tariff schemes (reguler Rp 16.800 vs diskon50 Rp 8.400)", () => {
    const diy = master.provinces_38.find((p) => p.provinsi === "DI Yogyakarta")!;
    const hm = master.heatmaps_38prov[diy.provinsi];
    const reg = runProvinceSimulation(diy, hm, {
      shiftPreset: "teduh",
      shelterPct: 80,
      workloadW: 400,
      outdoorSharePct: 50,
      bpuCoveragePct: 100,
      tariffScheme: "reguler",
    });
    const disc = runProvinceSimulation(diy, hm, {
      shiftPreset: "teduh",
      shelterPct: 80,
      workloadW: 400,
      outdoorSharePct: 50,
      bpuCoveragePct: 100,
      tariffScheme: "diskon50",
    });
    expect(reg.bpuMonthlyTariffRp).toBe(16800);
    expect(disc.bpuMonthlyTariffRp).toBe(8400);
    expect(Math.abs(disc.bpuCostMiliarRpYr - reg.bpuCostMiliarRpYr / 2)).toBeLessThan(1e-9);
  });

  it("computes Role 2 crew hydration logistics & collective BPU costs accurately", () => {
    const pts = Array.from({ length: 12 }, (_, i) => ({
      hour: 6 + i,
      label: `${String(6 + i).padStart(2, "0")}:00`,
      wbgtOut: 26 + (i >= 4 && i <= 8 ? 4.2 : 1.0),
      wbgtShade: 24.5 + (i >= 4 && i <= 8 ? 2.2 : 0.5),
    }));
    const planOut = computeCrewHydrationPlan(pts, 30, 400, false);
    const planShade = computeCrewHydrationPlan(pts, 30, 400, true);
    expect(planOut.crewSize).toBe(30);
    expect(planOut.totalLitersDay).toBeGreaterThan(planShade.totalLitersDay);
    expect(planOut.gallons19L).toBeGreaterThanOrEqual(1);
    expect(planOut.wlfSavedPp).toBeGreaterThan(0);

    const colReg = computeCollectiveBpuCost(50, "reguler");
    const colDisc = computeCollectiveBpuCost(50, "diskon50");
    expect(colReg.monthlyTotalRp).toBe(840000);
    expect(colDisc.monthlyTotalRp).toBe(420000);
  });

  it("evaluates Role 3 30-second symptom triage severity deterministically", () => {
    expect(evaluateSymptomTriage([]).severity).toBe("normal");
    expect(evaluateSymptomTriage(["haus"]).severity).toBe("dehidrasi");
    expect(evaluateSymptomTriage(["haus", "pusing"]).severity).toBe("exhaustion");
    const emergency = evaluateSymptomTriage(["pusing", "linglung"]);
    expect(emergency.severity).toBe("heatstroke");
    expect(emergency.callEmergency).toBe(true);
  });
});
