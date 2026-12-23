import type { Label } from "@/types/temu";

export interface LabelMeta {
  short: string;
  title: string;
  desc: string;
  badgeClass: string;
}

/**
 * Semua kombinasi warna terukur secara matematis lulus WCAG 2.2 AA (>= 6.98:1)
 * sesuai Brand Guideline & Design Brief 2.0 (Warm Clinical Harmony).
 */
export const LABEL_META: Record<Label, LabelMeta> = {
  "DATA RESMI": {
    short: "DATA RESMI",
    title: "Data Resmi",
    desc: "Diterbitkan oleh lembaga resmi (WHO GTB, BPS, Kemenkes RI, SKI 2023, Portal Data Jateng) tanpa modifikasi angka.",
    badgeClass: "bg-fill text-ink border-ink/25",
  },
  "HASIL HITUNG TIM": {
    short: "HASIL HITUNG TIM",
    title: "Hasil Hitung Tim",
    desc: "Dihitung secara transparan oleh tim dari data resmi menggunakan metode statistik di notebook end-to-end.",
    badgeClass: "bg-wine-soft text-wine-ink border-wine/30",
  },
  SIMULASI: {
    short: "SIMULASI",
    title: "Simulasi / Model",
    desc: "Keluaran model matematis, optimasi, Monte Carlo, CEA, atau data individu fiktif yang dibangkitkan dari parameter literatur.",
    badgeClass: "bg-ochre-soft text-ochre-ink border-ochre/35",
  },
  PROTOTIPE: {
    short: "PROTOTIPE",
    title: "Prototipe Demo",
    desc: "Komponen demonstrasi (model CAD TBX11K atau payload FHIR mock). Bukan alat diagnosis dan bukan bukti kinerja klinis di Indonesia.",
    badgeClass: "bg-plum-soft text-plum-ink border-plum/30",
  },
  ASUMSI: {
    short: "ASUMSI",
    title: "Asumsi Operasional",
    desc: "Parameter operasional atau struktural yang ditetapkan untuk skenario dan dapat digeser pengguna.",
    badgeClass: "bg-fill text-ink-soft border-soft/30",
  },
  LITERATUR: {
    short: "LITERATUR",
    title: "Parameter Literatur",
    desc: "Nilai yang dikutip dari publikasi ilmiah atau pedoman klinis (WHO, Tiemersma, Jeon & Murray, dkk.).",
    badgeClass: "bg-sage-soft text-sage-ink border-sage/30",
  },
};

export function normalizeLabel(raw: string): Label {
  const clean = raw.replace(/^\[|\]$/g, "").trim().toUpperCase();
  if (clean in LABEL_META) return clean as Label;
  if (clean.includes("SIMULASI")) return "SIMULASI";
  if (clean.includes("PROTOTIPE")) return "PROTOTIPE";
  if (clean.includes("RESMI")) return "DATA RESMI";
  if (clean.includes("HITUNG")) return "HASIL HITUNG TIM";
  if (clean.includes("LITERATUR")) return "LITERATUR";
  return "ASUMSI";
}

const fmtIntID = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
const fmtDec1ID = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmtDec2ID = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function fmtInt(n: number): string {
  return fmtIntID.format(Math.round(n));
}

export function fmtDec(n: number, digits = 1): string {
  if (digits === 1) return fmtDec1ID.format(n);
  if (digits === 2) return fmtDec2ID.format(n);
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

export function fmtRpJuta(rupiah: number): string {
  return `Rp${fmtDec(rupiah / 1e6, 1)} jt`;
}

export function fmtRpMiliar(rupiah: number): string {
  return `Rp${fmtDec(rupiah / 1e9, 1)} M`;
}

export function fmtPct(pct: number, digits = 0): string {
  return `${fmtDec(pct, digits)}%`;
}
