import { describe, expect, it } from "vitest";
import analisis from "@/lib/analisis-catch.json";
import { bocorDari, cakupan, CATATAN, mirip, pasangkan, SITB, statusDari } from "@/lib/cocokkan";

const hasil = pasangkan(CATATAN, SITB);
const benar = (p: (typeof hasil)[number]) => p.kandidat?.orang === p.catatan.orang;
const adaDiSitb = new Set(SITB.map((s) => s.orang));

describe("Aturan pencocokan (data fiktif Pandeglang)", () => {
  it("34 dari 100 catatan memang tidak ada di SITB", () => {
    expect(CATATAN).toHaveLength(100);
    expect(CATATAN.filter((c) => !adaDiSitb.has(c.orang))).toHaveLength(34);
  });
  it("tidak pernah mencocokkan otomatis orang yang salah, dan tidak melewatkan yang sudah tercatat", () => {
    const n = { cocok: 0, ragu: 0, tak: 0 };
    for (const p of hasil) {
      n[p.hasil] += 1;
      if (p.hasil === "cocok") expect(benar(p), p.catatan.id).toBe(true);
      if (p.hasil === "tak") expect(adaDiSitb.has(p.catatan.orang), p.catatan.id).toBe(false);
    }
    console.log(n);
    expect(n.ragu).toBeGreaterThan(5);
  });
  it("tanpa NIK, sistem tidak memutuskan sendiri", () => {
    for (const p of hasil) if (!p.catatan.token || !p.kandidat?.token) expect(p.hasil).not.toBe("cocok");
  });
  it("status mengikuti keputusan petugas", () => {
    const ragu = hasil.find((p) => p.hasil === "ragu")!;
    expect(statusDari(ragu, undefined)).toBe("periksa");
    expect(statusDari(ragu, "beda")).toBe("belum");
    expect(statusDari(ragu, "diminta")).toBe("diminta");
    expect(statusDari(ragu, "dilaporkan")).toBe("tercatat");
  });
  it("Jaro-Winkler sesuai contoh baku", () => {
    expect(mirip("MARTHA", "MARHTA")).toBeCloseTo(0.9611, 3);
    expect(mirip("DWAYNE", "DUANE")).toBeCloseTo(0.84, 2);
  });
});

describe("Angka aplikasi sama dengan analisis poster", () => {
  it("tangga cakupan 73, 77, 79, 90", () => {
    const u = analisis.nasional.u;
    const t = [cakupan(u, () => 100), cakupan(u, (j) => (j === "Rumah sakit" ? 8.1 : 100)), cakupan(u, () => 8.1)];
    t.forEach((v, i) => expect(v).toBeCloseTo(analisis.tangga[i], 1));
    expect(analisis.tangga.map(Math.round)).toEqual([73, 77, 79, 90]);
  });
  it("kurva kebocoran dan klaster", () => {
    expect(Math.round(bocorDari(35))).toBe(12);
    expect(Math.round(bocorDari(75))).toBe(32);
    expect(analisis.klaster.map((k) => k.anggota.length)).toEqual([20, 10, 7, 1]);
  });
});
