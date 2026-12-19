import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CAD_INPUT_SIZE, interpolasiRoc, perkiraanRujukanHarian, preprocessRgbaToTensor, sigmoid } from "@/lib/roc";
import type { CadMeta } from "@/types/temu";

const ROOT = path.resolve(__dirname, "../..");
const cadMeta = JSON.parse(fs.readFileSync(path.join(ROOT, "public/cad/meta.json"), "utf-8")) as CadMeta;
const fixture = JSON.parse(
  fs.readFileSync(path.join(ROOT, "tests/fixtures/cad_preprocess_fixture.json"), "utf-8"),
) as {
  width: number;
  height: number;
  rgba: number[];
  sample_coords: [number, number, number][];
  sample_values: number[];
  channel_means: number[];
  channel_stds: number[];
};

describe("ROC interpolasi & paritas pra-proses TS vs Python (TRD §11)", () => {
  it("menginterpolasi Se/Sp cocok dengan titik ambang TPP ONNX", () => {
    const { se, sp } = interpolasiRoc(cadMeta.roc, cadMeta.ambang_tpp);
    expect(Math.abs(se - cadMeta.se_tpp)).toBeLessThan(0.01);
    expect(Math.abs(sp - cadMeta.sp_tpp)).toBeLessThan(0.01);
    expect(se).toBeGreaterThanOrEqual(0.9);
    expect(sp).toBeGreaterThanOrEqual(0.7);

    // Monotonik: ambang lebih rendah -> sensitivitas naik atau tetap, spesifisitas turun atau tetap
    const low = interpolasiRoc(cadMeta.roc, 0.2);
    const high = interpolasiRoc(cadMeta.roc, 0.99);
    expect(low.se).toBeGreaterThanOrEqual(high.se);
    expect(high.sp).toBeGreaterThanOrEqual(low.sp);
  });

  it("menghasilkan tensor pra-proses NCHW identik dengan Python PIL/PyTorch (maks selisih < 1e-3)", () => {
    const tensor = preprocessRgbaToTensor(fixture.rgba, fixture.width, fixture.height, CAD_INPUT_SIZE);
    const area = CAD_INPUT_SIZE * CAD_INPUT_SIZE;
    expect(tensor.length).toBe(3 * area);

    let maxDiff = 0;
    for (let i = 0; i < fixture.sample_coords.length; i += 1) {
      const [c, r, col] = fixture.sample_coords[i];
      const idx = c * area + r * CAD_INPUT_SIZE + col;
      const diff = Math.abs(tensor[idx] - fixture.sample_values[i]);
      if (diff > maxDiff) maxDiff = diff;
    }
    expect(maxDiff).toBeLessThan(1e-3);

    // Cek rata-rata per kanal juga cocok < 1e-3
    for (let c = 0; c < 3; c += 1) {
      let sum = 0;
      for (let i = 0; i < area; i += 1) sum += tensor[c * area + i];
      const mean = sum / area;
      expect(Math.abs(mean - fixture.channel_means[c])).toBeLessThan(1e-3);
    }
  });

  it("sigmoid dan perkiraan rujukan harian berperilaku stabil", () => {
    expect(sigmoid(0)).toBeCloseTo(0.5, 6);
    expect(sigmoid(10)).toBeGreaterThan(0.9999);
    expect(perkiraanRujukanHarian(0.9, 0.95, 150, 0.01)).toBeGreaterThan(0);
  });
});
