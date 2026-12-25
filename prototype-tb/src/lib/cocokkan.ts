import analisis from "./analisis-catch.json";
import demo from "./catatan-demo.json";
import { ID_RINA } from "./sesi";

export type JenisFaskes = "rs" | "puskesmas" | "klinik" | "dpm" | "lab";

interface Identitas {
  id: string;
  /** Kunci jawaban data fiktif. Dipakai untuk menguji aturan, tidak pernah ditampilkan sebagai petunjuk. */
  orang: number;
  nama: string;
  lahir: string;
  kec: string;
  /** Kode pengganti NIK. Kosong bila faskes tidak mencatat NIK. */
  token: string | null;
}
export interface Catatan extends Identitas {
  jenis: JenisFaskes;
  faskes: string;
  sumber: "resep_obat" | "klaim" | "rekam_medis" | "hasil_lab";
  dx: "klinis" | "bakteriologis";
  hari: number;
}
export interface EntriSitb extends Identitas {
  notif: string;
}

export const CATATAN = demo.catatan as Catatan[];
export const SITB = demo.sitb as EntriSitb[];

export type Hasil = "cocok" | "ragu" | "tak";
export interface Aturan {
  nama: string;
  poin: number;
  maks: number;
  alasan: string;
}
export interface Pasangan {
  catatan: Catatan;
  kandidat: EntriSitb | null;
  skor: number;
  aturan: Aturan[];
  hasil: Hasil;
  /** Entri SITB jauh lebih tua dari diagnosis ini, jadi mungkin episode pengobatan sebelumnya. */
  lama: boolean;
}

export const BATAS_COCOK = 70;
export const BATAS_RAGU = 35;
/** Tanggal acuan data fiktif: `hari` dihitung mundur dari sini. */
const ACUAN = Date.parse("2026-12-31");
const HARI_LAMA = 180;

/** Kemiripan Jaro-Winkler, 0 sampai 1. */
export function mirip(a: string, b: string): number {
  const s = a.toLowerCase();
  const t = b.toLowerCase();
  if (s === t) return 1;
  const jangkau = Math.max(0, Math.floor(Math.max(s.length, t.length) / 2) - 1);
  const pakai = new Array<boolean>(t.length).fill(false);
  const ms: string[] = [];
  for (let i = 0; i < s.length; i += 1) {
    for (let j = Math.max(0, i - jangkau); j < Math.min(t.length, i + jangkau + 1); j += 1) {
      if (!pakai[j] && s[i] === t[j]) {
        pakai[j] = true;
        ms.push(s[i]);
        break;
      }
    }
  }
  if (ms.length === 0) return 0;
  const mt = [...t].filter((_, j) => pakai[j]);
  const tukar = ms.filter((x, i) => x !== mt[i]).length / 2;
  const m = ms.length;
  const jaro = (m / s.length + m / t.length + (m - tukar) / m) / 3;
  let awal = 0;
  while (awal < 4 && s[awal] && s[awal] === t[awal]) awal += 1;
  return jaro + awal * 0.1 * (1 - jaro);
}

/** Urutan kata tidak penting: "Siti Nurjanah" sama dengan "Nurjanah Siti". */
export function miripNama(a: string, b: string): number {
  const urut = (n: string) => n.toLowerCase().split(/\s+/).sort().join(" ");
  return Math.max(mirip(a, b), mirip(urut(a), urut(b)));
}

function nilaiLahir(a: string, b: string): [number, string] {
  if (a === b) return [20, "Tanggal lahir sama persis"];
  const [ya, ma, da] = a.split("-");
  const [yb, mb, db] = b.split("-");
  if (ya === yb && ma === db && da === mb) return [10, "Hari dan bulan lahir tertukar"];
  if ([ya === yb, ma === mb, da === db].filter(Boolean).length === 2) return [10, "Satu bagian tanggal lahir berbeda"];
  return [0, "Tanggal lahir berbeda"];
}

/** Aturan poin terbuka. Tanpa NIK yang sama, skor tertinggi 50, jadi keputusan selalu di tangan petugas. */
export function nilai(c: Catatan, s: EntriSitb): { skor: number; aturan: Aturan[] } {
  const nik: Aturan =
    c.token && s.token
      ? c.token === s.token
        ? { nama: "NIK tersamar", poin: 50, maks: 50, alasan: "NIK sama" }
        : { nama: "NIK tersamar", poin: 0, maks: 50, alasan: "NIK berbeda: orang lain, atau salah ketik" }
      : { nama: "NIK tersamar", poin: 0, maks: 50, alasan: `NIK tidak tercatat di ${c.token ? "SITB" : s.token ? "faskes" : "faskes maupun SITB"}` };
  const m = miripNama(c.nama, s.nama);
  const nama: Aturan = {
    nama: "Nama",
    poin: m >= 0.95 ? 25 : m >= 0.88 ? 18 : m >= 0.8 ? 10 : 0,
    maks: 25,
    alasan: m === 1 ? "Ejaan sama persis" : `Kemiripan ejaan ${Math.round(m * 100)}%`,
  };
  const [pl, al] = nilaiLahir(c.lahir, s.lahir);
  const sama = c.kec === s.kec;
  const aturan = [nik, nama, { nama: "Tanggal lahir", poin: pl, maks: 20, alasan: al }, { nama: "Kecamatan", poin: sama ? 5 : 0, maks: 5, alasan: sama ? "Kecamatan sama" : "Kecamatan berbeda" }];
  return { skor: aturan.reduce((t, a) => t + a.poin, 0), aturan };
}

/** Satu orang yang tercatat di beberapa faskes cukup dicek sekali. */
export function tanpaGanda(catatan: Catatan[]): Catatan[] {
  const ada = new Set<string>();
  return catatan.filter((c) => {
    const k = c.token ?? `${c.nama}|${c.lahir}`;
    return !ada.has(k) && ada.add(k);
  });
}

export function pasangkan(catatan: Catatan[], sitb: EntriSitb[]): Pasangan[] {
  return catatan.map((c) => {
    let baik: Pasangan = { catatan: c, kandidat: null, skor: 0, aturan: [], hasil: "tak", lama: false };
    for (const s of sitb) {
      const n = nilai(c, s);
      if (n.skor > baik.skor) baik = { catatan: c, kandidat: s, ...n, hasil: "tak", lama: ACUAN - c.hari * 864e5 - Date.parse(s.notif) > HARI_LAMA * 864e5 };
    }
    if (baik.skor >= BATAS_COCOK && !baik.lama) return { ...baik, hasil: "cocok" };
    if (baik.skor >= BATAS_RAGU) return { ...baik, hasil: "ragu" };
    return baik;
  });
}

/* ---- Alur kerja petugas ---- */
export type Keputusan = "sama" | "beda" | "diminta" | "dilaporkan";
export type Status = "periksa" | "belum" | "diminta" | "tercatat";

export function statusDari(p: Pasangan, k: Keputusan | undefined): Status {
  if (k === "dilaporkan" || k === "sama" || p.hasil === "cocok") return "tercatat";
  if (k === "diminta") return "diminta";
  return p.hasil === "ragu" && k !== "beda" ? "periksa" : "belum";
}

/**
 * Perlu dicek: diagnosis klinis dulu, karena lebih sering lolos dari laporan.
 * Tahap lain: terkonfirmasi lab dulu, karena lebih mungkin menular. Lalu yang paling lama menunggu.
 */
export function urutkan(status: Status) {
  const dulu = status === "periksa" ? "klinis" : "bakteriologis";
  const p = (x: Pasangan) => (x.catatan.dx === dulu ? 1000 : 0) + x.catatan.hari;
  return (a: Pasangan, b: Pasangan) => p(b) - p(a);
}

/* ---- Meja contoh ---- */
export const PASANGAN = pasangkan(tanpaGanda(CATATAN), SITB);
export const namaTampil = (c: Catatan, tur: boolean) => (tur && c.id === ID_RINA ? "Anak Bu Rina (contoh tur)" : c.nama);

/* ---- Tangga cakupan nasional ---- */
const N = analisis.nasional;
const dasar = analisis.faskes.reduce((t, f) => t + f.catatan * f.ur, 0);

/** Cakupan (%) bila porsi belum terdiagnosis `u` (%) dan kebocoran tiap jenis faskes dibatasi oleh `batas` (%). */
export function cakupan(u: number, batas: (jenis: string) => number): number {
  const r = (N.r / 100) * (analisis.faskes.reduce((t, f) => t + f.catatan * Math.min(f.ur, batas(f.jenis)), 0) / dasar);
  return 100 * (1 - u / 100) * (1 - r);
}
