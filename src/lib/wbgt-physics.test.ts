import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { classifyPermenaker, computeWbgtLiljegren, kjellstromWlf, stullTw } from "./wbgt-physics";
import type { TeduhMasterV2 } from "@/types/teduh";

const dataPath = path.resolve(__dirname, "../../public/data/teduh_master_v2.json");
const master = JSON.parse(fs.readFileSync(dataPath, "utf-8")) as TeduhMasterV2;

describe("TEDUH-ID Deterministic Biometeorology & Parity Tests", () => {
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
});
