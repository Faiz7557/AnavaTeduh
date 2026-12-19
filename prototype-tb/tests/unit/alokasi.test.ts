import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { hitungAlokasi } from "@/lib/alokasi";
import { hitungBiayaProgram } from "@/lib/biaya";
import type { TemuTB } from "@/types/temu";

const ROOT = path.resolve(__dirname, "../..");
const temuData = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/temu_tb.json"), "utf-8")) as TemuTB;
const csvPath = path.resolve(ROOT, "../analysis/data/processed/tb_jateng_alokasi_rontgen.csv");

function parseNotebookCsv(): Map<string, { hari: number; kasus: number }> {
  const lines = fs.readFileSync(csvPath, "utf-8").trim().split(/\r?\n/);
  const headers = lines[0].split(",");
  const iKab = headers.indexOf("kabupaten_kota");
  const iHari = headers.indexOf("hari_optimal");
  const iKasus = headers.indexOf("kasus_ditemukan_opt");
  const m = new Map<string, { hari: number; kasus: number }>();
  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(",");
    m.set(cols[iKab], { hari: Math.round(Number(cols[iHari])), kasus: Number(cols[iKasus]) });
  }
  return m;
}

describe("Paritas alokasi greedy TS vs Python notebook (TRD §5.1 & §11)", () => {
  it("menghasilkan hari-unit identik per kab dan selisih total kasus < 0,5% pada parameter dasar", () => {
    const nbMap = parseNotebookCsv();
    expect(nbMap.size).toBe(35);

    const hasil = hitungAlokasi(temuData.jateng, temuData.alokasi_default);
    expect(hasil.total_hari_unit).toBe(880);
    expect(hasil.per_kab).toHaveLength(35);

    let totalKasusNb = 0;
    for (const row of hasil.per_kab) {
      const ref = nbMap.get(row.kab_kota);
      expect(ref, `Kabupaten ${row.kab_kota} harus ada di CSV notebook`).toBeDefined();
      expect(row.hari_optimal).toBe(ref!.hari);
      totalKasusNb += ref!.kasus;
    }

    const relDiff = Math.abs(hasil.optimal.kasus - totalKasusNb) / totalKasusNb;
    expect(relDiff).toBeLessThan(0.005);
    expect(Math.round(hasil.optimal.kasus)).toBe(1198);
    expect(hasil.rasio_opt_vs_prop).toBeGreaterThan(2.3);
  });

  it("menghitung biaya per kasus konsisten dengan Seksi 19 (~Rp16 jt optimal vs ~Rp38 jt proporsional)", () => {
    const hasil = hitungAlokasi(temuData.jateng, temuData.alokasi_default);
    const biaya = hitungBiayaProgram(hasil, temuData.biaya);

    expect(biaya.per_kasus_optimal / 1e6).toBeCloseTo(16.0, 0);
    expect(biaya.per_kasus_proporsional / 1e6).toBeCloseTo(38.3, 0);
    expect(biaya.per_kasus_optimal).toBeLessThan(biaya.per_kasus_proporsional);
  });
});
