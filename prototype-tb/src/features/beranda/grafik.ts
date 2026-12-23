import type { EChartsCoreOption } from "echarts/core";
import { TEMU_COLORS } from "@/lib/echarts-tema-warna";

const HURUF = 'Outfit, "Plus Jakarta Sans", sans-serif';
const label = (color: string = TEMU_COLORS.oxbloodDeep) => ({
  fontFamily: HURUF, fontWeight: 700, fontSize: 17, color, textBorderColor: "#FFFFFF", textBorderWidth: 4,
});

/** Dua provinsi: penemuan sama, keberhasilan pengobatan berbeda. */
export function opsiLereng(k: { a: string; b: string; tc_a: number; tc_b: number; tsr_a: number; tsr_b: number }): EChartsCoreOption {
  const garis = (nama: string, dari: number, ke: number, warna: string, z: number) => ({
    name: nama, type: "line", z, data: [dari, ke], symbol: "circle", symbolSize: 26, silent: true,
    lineStyle: { width: 11, color: warna, cap: "round" },
    itemStyle: { color: warna, borderColor: "#FFFFFF", borderWidth: 4 },
    endLabel: { show: true, formatter: `${ke}%`, distance: 14, ...label(), fontSize: 22 },
  });
  return {
    animationDuration: 300,
    grid: { left: 60, right: 74, top: 22, bottom: 40 },
    xAxis: {
      type: "category", boundaryGap: false, data: [`Penemuan ${k.tc_a}%`, "Keberhasilan pengobatan"],
      axisLine: { show: false }, axisLabel: { ...label(), fontSize: 15, margin: 14, alignMinLabel: "left", alignMaxLabel: "right" },
    },
    yAxis: { type: "value", show: false, min: Math.min(k.tsr_a, k.tsr_b) - 3, max: Math.max(k.tsr_a, k.tsr_b) + 2 },
    series: [garis(k.a, k.tc_a, k.tsr_a, TEMU_COLORS.sage, 2), garis(k.b, k.tc_b, k.tsr_b, TEMU_COLORS.oxblood, 3)],
  };
}

export function jalurTarget(akhir: number, laju: number, n: number): number[] {
  return Array.from({ length: n }, (_, i) => Number((akhir * (1 + laju) ** (i + 1)).toFixed(1)));
}

/** Insidensi per 100.000: seri WHO, proyeksi tren, dan jalur menuju target 2030. */
export function opsiJalan(who: { tahun: number; inc_100k: number }[], proj: { tahun: number[]; fc: number[]; target: number; laju_dibutuhkan: number }): EChartsCoreOption {
  const akhir = who[who.length - 1];
  const tahun = [...who.map((w) => w.tahun), ...proj.tahun];
  const jeda = who.slice(0, -1).map(() => null);
  const garis = (name: string, data: (number | null)[], color: string, z: number, lain: object = {}) => ({
    name, type: "line", z, data, symbol: "circle", symbolSize: 9, showSymbol: false,
    lineStyle: { width: 9, color, cap: "round" }, itemStyle: { color }, ...lain,
  });
  return {
    animationDuration: 300,
    grid: { left: 18, right: 62, top: 14, bottom: 34 },
    tooltip: { trigger: "axis", valueFormatter: (v: unknown) => (v == null ? "tidak ada" : `${v} per 100.000`) },
    xAxis: {
      type: "category", boundaryGap: false, data: tahun, axisLine: { lineStyle: { color: TEMU_COLORS.border, width: 2 } },
      axisLabel: { ...label(), fontSize: 15, interval: (_: number, t: string) => [tahun[0], akhir.tahun, tahun[tahun.length - 1]].includes(Number(t)) },
    },
    yAxis: { type: "value", show: false, min: 0, max: 420 },
    series: [
      garis("Proyeksi tren (SIMULASI)", [...jeda, akhir.inc_100k, ...proj.fc], TEMU_COLORS.coral, 2, {
        lineStyle: { width: 8, color: TEMU_COLORS.coral, type: [1, 16], cap: "round" },
        endLabel: { show: true, formatter: String(Math.round(proj.fc[proj.fc.length - 1])), distance: 12, ...label() },
      }),
      garis("Jalur target Perpres", [...jeda, akhir.inc_100k, ...jalurTarget(akhir.inc_100k, proj.laju_dibutuhkan, proj.tahun.length)], TEMU_COLORS.sage, 3, {
        endLabel: { show: true, formatter: String(proj.target), distance: 12, ...label() },
      }),
      garis("Estimasi WHO (DATA RESMI)", [...who.map((w) => w.inc_100k), ...proj.tahun.map(() => null)], TEMU_COLORS.oxbloodDeep, 4),
    ],
  };
}
