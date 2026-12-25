import { describe, expect, it } from "vitest";
import analisis from "@/lib/analisis-catch.json";
import jadwal from "@/lib/jadwal.json";
import { cakupan, CATATAN, mirip, miripNama, namaTampil, pasangkan, SITB, statusDari, tanpaGanda, urutkan, type Catatan, type EntriSitb } from "@/lib/cocokkan";
import { ID_RINA } from "@/lib/sesi";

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
  it("identitas sama dengan NIK berbeda diperiksa petugas, bukan langsung dituduh belum lapor", () => {
    const s: EntriSitb = { ...SITB[0], token: "bbbbbbbb" };
    const c: Catatan = { ...CATATAN[0], nama: s.nama, lahir: s.lahir, kec: s.kec, token: "aaaaaaaa" };
    expect(pasangkan([c], [s])[0].hasil).toBe("ragu");
  });
  it("entri SITB lama tidak dianggap laporan episode sekarang", () => {
    const s: EntriSitb = { ...SITB[0], token: "cccccccc", notif: "2019-02-01" };
    const c: Catatan = { ...CATATAN[0], nama: s.nama, lahir: s.lahir, kec: s.kec, token: s.token };
    const [p] = pasangkan([c], [s]);
    expect([p.hasil, p.lama]).toEqual(["ragu", true]);
    expect(pasangkan([c], [{ ...s, notif: "2026-12-01" }])[0].hasil).toBe("cocok");
  });
  it("urutan kata nama tidak penting, dan satu orang di dua faskes dihitung sekali", () => {
    expect(miripNama("Siti Nurjanah", "Nurjanah Siti")).toBe(1);
    expect(tanpaGanda([CATATAN[0], { ...CATATAN[0], id: "C999", jenis: "lab" }])).toHaveLength(1);
    expect(tanpaGanda(CATATAN)).toHaveLength(100);
  });
  it("Perlu dicek mendahulukan klinis, Belum dilaporkan mendahulukan bukti lab", () => {
    const urut = (st: "periksa" | "belum") => hasil.filter((p) => statusDari(p, undefined) === st).sort(urutkan(st)).map((p) => p.catatan.dx);
    const satuBalik = (a: string[], dulu: string) => a.lastIndexOf(dulu) === a.filter((x) => x === dulu).length - 1;
    expect(satuBalik(urut("periksa"), "klinis")).toBe(true);
    expect(satuBalik(urut("belum"), "bakteriologis")).toBe(true);
  });
  it("pemeran anak Bu Rina adalah kasus klinis RS yang terbaca dari resep dan belum tercatat, dan namanya hanya tampil saat tur", () => {
    const p = hasil.find((x) => x.catatan.id === ID_RINA)!;
    expect([p.hasil, p.catatan.jenis, p.catatan.dx, p.catatan.sumber]).toEqual(["tak", "rs", "klinis", "resep_obat"]);
    expect(namaTampil(p.catatan, true)).toMatch(/Anak Bu Rina/);
    expect(namaTampil(p.catatan, false)).not.toMatch(/Bu Rina/);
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
  it("kebocoran RS dan jumlah anggota klaster", () => {
    expect(analisis.faskes.find((f) => f.jenis === "Rumah sakit")!.ur).toBe(16.9);
    expect(analisis.klaster.map((k) => k.anggota.length)).toEqual([20, 10, 7, 1]);
  });
});

describe("Jadwal mobil rontgen", () => {
  it("tiga skenario memakai 880 hari yang sama, dan yang diatur melayani semua daerah tertinggal", () => {
    expect(jadwal.tertinggal).toHaveLength(6);
    expect(jadwal.tertinggal).not.toContain("Kab. Semarang");
    for (const s of jadwal.skenario) {
      expect(Math.abs(s.baris.reduce((t, b) => t + b.hari, 0) - 880), s.id).toBeLessThanOrEqual(10); // pembulatan 35 daerah
      expect(Math.abs(s.baris.reduce((t, b) => t + b.kasus, 0) - s.kasus), s.id).toBeLessThanOrEqual(10);
    }
    const [atur, rata, umum] = jadwal.skenario;
    expect([atur.kasus, rata.kasus]).toEqual([2643, 1447]); // sama dengan poster
    expect(atur.terjangkau).toBe(6);
    expect(umum.kasus).toBeLessThan(atur.kasus);
  });
});
