import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  CAD_INPUT_SIZE,
  cekOodQualityGate,
  evaluasiGerbangKlinisWho,
  interpolasiRoc,
  kalibrasiPlatt,
  klasifikasiTriZona,
  perkiraanRujukanHarian,
  preprocessRgbaToTensor,
  sigmoid,
} from "@/lib/roc";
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

describe("ROC interpolasi, paritas pra-proses & logika klinis v2 (TRD §11)", () => {
  it("menginterpolasi Se/Sp cocok dengan titik ambang TPP ONNX", () => {
    const { se, sp } = interpolasiRoc(cadMeta.roc, cadMeta.ambang_tpp);
    expect(Math.abs(se - cadMeta.se_tpp)).toBeLessThan(0.01);
    expect(Math.abs(sp - cadMeta.sp_tpp)).toBeLessThan(0.01);
    expect(se).toBeGreaterThanOrEqual(0.9);
    expect(sp).toBeGreaterThanOrEqual(0.7);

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

    for (let c = 0; c < 3; c += 1) {
      let sum = 0;
      for (let i = 0; i < area; i += 1) sum += tensor[c * area + i];
      const mean = sum / area;
      expect(Math.abs(mean - fixture.channel_means[c])).toBeLessThan(1e-3);
    }
  });

  it("sigmoid, kalibrasi Platt, triase 3-zona, dan rujukan harian lapangan AUC 0,90 berperilaku stabil", () => {
    expect(sigmoid(0)).toBeCloseTo(0.5, 6);
    expect(sigmoid(10)).toBeGreaterThan(0.9999);
    // Profil lapangan AUC 0.90 (Se 90%, Sp 70.2%, prev 0.86%) -> ~45 tes TCM per 150 orang
    const rujukanLapangan = perkiraanRujukanHarian(0.9, 0.7022, 150, 0.0086);
    expect(rujukanLapangan).toBeGreaterThanOrEqual(43);
    expect(rujukanLapangan).toBeLessThanOrEqual(48);

    // Kalibrasi Platt pada ambang TBX11K (0.9809) -> ~0.680
    const pCal = kalibrasiPlatt(0.9809, 0.97378, -3.0829);
    expect(pCal).toBeCloseTo(0.68, 1);

    expect(klasifikasiTriZona(0.2, 0.37, 0.68).zona).toBe("rendah");
    expect(klasifikasiTriZona(0.5, 0.37, 0.68).zona).toBe("zona_abu_dokter");
    expect(klasifikasiTriZona(0.8, 0.37, 0.68).zona).toBe("langsung_tcm");
  });

  it("gerbang klinis WHO memblokir CAD untuk usia < 15 tahun dan mewajibkan baca dokter untuk riwayat TB", () => {
    const anak = evaluasiGerbangKlinisWho({ usia: 9, riwayatTb: false, gejala: "tanpa_gejala" });
    expect(anak.cadDiizinkan).toBe(false);
    expect(anak.level).toBe("blokir");

    const riwayat = evaluasiGerbangKlinisWho({ usia: 45, riwayatTb: true, gejala: "bergejala" });
    expect(riwayat.cadDiizinkan).toBe(true);
    expect(riwayat.wajibBacaDokter).toBe(true);
    expect(riwayat.profilDisarankan).toBe("subgrup_riwayat_tb");

    const dewasa = evaluasiGerbangKlinisWho({ usia: 35, riwayatTb: false, gejala: "tanpa_gejala" });
    expect(dewasa.cadDiizinkan).toBe(true);
    expect(dewasa.wajibBacaDokter).toBe(false);
  });

  it("gerbang kualitas OOD menolak citra berwarna non-CXR dan meloloskan foto grayscale simetris", () => {
    const w = 128;
    const h = 128;
    // Citra berwarna non-CXR
    const colorRgba = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i += 1) {
      colorRgba[i * 4] = 240;
      colorRgba[i * 4 + 1] = 80;
      colorRgba[i * 4 + 2] = 40;
      colorRgba[i * 4 + 3] = 255;
    }
    const resColor = cekOodQualityGate(colorRgba, w, h);
    expect(resColor.lolos).toBe(false);
    expect(resColor.alasan.length).toBeGreaterThan(0);

    // Citra grayscale simetris kiri-kanan bergradien halus (menyerupai CXR)
    const cxrMock = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        const dx = Math.abs(x - w / 2) / (w / 2);
        const dy = (y - h / 2) / (h / 2);
        const val = Math.max(0, Math.min(255, Math.round(210 * Math.exp(-(dx * dx * 1.4 + dy * dy * 0.9)) + 20 * (1 - dx))));
        const idx = (y * w + x) * 4;
        cxrMock[idx] = val;
        cxrMock[idx + 1] = val;
        cxrMock[idx + 2] = val;
        cxrMock[idx + 3] = 255;
      }
    }
    const resCxr = cekOodQualityGate(cxrMock, w, h);
    expect(resCxr.lolos).toBe(true);
  });
});
