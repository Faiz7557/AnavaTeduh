import * as echarts from "echarts/core";
import { BarChart, CustomChart, GraphChart, LineChart, ScatterChart } from "echarts/charts";
import {
  GridComponent,
  LegendComponent,
  MarkAreaComponent,
  MarkLineComponent,
  MarkPointComponent,
  TitleComponent,
  TooltipComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([
  BarChart,
  LineChart,
  ScatterChart,
  CustomChart,
  GraphChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  MarkLineComponent,
  MarkAreaComponent,
  MarkPointComponent,
  TitleComponent,
  CanvasRenderer,
]);

/**
 * Palet grafik (tema terang). Di tema gelap, `warnaGrafik` menukar setiap warna
 * ke padanan gelapnya, jadi modul cukup menulis palet terang.
 */
export const TEMU_COLORS = {
  oxbloodDeep: "#3B1B22",
  oxblood: "#5A3137",
  wine: "#964848",
  wineHover: "#84363C",
  coral: "#C94D54",
  coralVital: "#E16F6E",
  blushLeft: "#FDB3B6",
  blushMid: "#F4A0A7",
  dustyRose: "#D1838E",
  roseClay: "#DA9592",
  sage: "#286B5A",
  sageLight: "#62A391",
  sageSoft: "#EBF5F1",
  ochre: "#C97F2E",
  plum: "#862B62",
  olive: "#567832",
  muted: "#6B484E",
  border: "#E3D0CA",
  grid: "#EFE2DD",
  bg: "#F4E9E5",
  card: "#FFFDFC",
} as const;

const GELAP: Record<string, string> = {
  "#3B1B22": "#F8E7E1", "#5A3137": "#F1D3CC", "#964848": "#E08F90", "#84363C": "#F3AEB0", "#7B3440": "#D99AA0",
  "#C94D54": "#F08088", "#E16F6E": "#F3AEB0", "#286B5A": "#6FC2A8", "#1D5245": "#94D6C0", "#62A391": "#94D6C0",
  "#EBF5F1": "#18362E", "#D7ECE4": "#1F4A3E", "#C97F2E": "#E3A353", "#7A4610": "#F0BE7C", "#F9E4C4": "#55390F",
  "#862B62": "#DD86BD", "#6B1F4D": "#EFADD6", "#567832": "#9DBC72", "#6B484E": "#D3AFA9", "#9C7A7E": "#A98284",
  "#E3D0CA": "#553540", "#EFE2DD": "#3D222A", "#D6C0B9": "#6B4650", "#F4E9E5": "#241017", "#FFFDFC": "#2B151C",
  "#FDB3B6": "#7A3540", "#DA9592": "#B8686F", "#D1838E": "#E08F90",
};

/** Tukar warna dalam opsi ECharts secara rekursif. Fungsi (formatter) dan rgba dibiarkan. */
export function warnaGrafik<T>(nilai: T, gelap: boolean): T {
  if (!gelap) return nilai;
  if (typeof nilai === "string") return (GELAP[nilai.toUpperCase()] ?? nilai) as T;
  if (Array.isArray(nilai)) return nilai.map((v) => warnaGrafik(v, gelap)) as T;
  if (nilai && typeof nilai === "object" && Object.getPrototypeOf(nilai) === Object.prototype)
    return Object.fromEntries(Object.entries(nilai).map(([k, v]) => [k, warnaGrafik(v, gelap)])) as T;
  return nilai;
}

let registered = false;

export function ensureTemuTheme(): void {
  if (registered) return;
  const tema = {
    color: [
      TEMU_COLORS.wine,
      TEMU_COLORS.sage,
      TEMU_COLORS.ochre,
      TEMU_COLORS.plum,
      TEMU_COLORS.olive,
      TEMU_COLORS.oxblood,
      TEMU_COLORS.coralVital,
    ],
    backgroundColor: "transparent",
    textStyle: {
      fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
      color: TEMU_COLORS.oxbloodDeep,
      fontSize: 12,
    },
    title: {
      textStyle: {
        fontFamily: '"Outfit", "Plus Jakarta Sans", sans-serif',
        color: TEMU_COLORS.oxbloodDeep,
        fontSize: 15,
        fontWeight: 700,
      },
      subtextStyle: {
        color: TEMU_COLORS.muted,
        fontSize: 11,
      },
    },
    tooltip: {
      backgroundColor: "rgba(255, 253, 252, 0.98)",
      borderColor: TEMU_COLORS.border,
      borderWidth: 1,
      textStyle: { color: TEMU_COLORS.oxbloodDeep, fontSize: 12 },
      extraCssText:
        "box-shadow: 0 10px 26px -8px rgba(90, 49, 55, 0.18), 0 0 0 1px rgba(90, 49, 55, 0.06); border-radius: 12px;",
    },
    legend: {
      textStyle: { color: TEMU_COLORS.muted, fontSize: 11 },
    },
    categoryAxis: {
      axisLine: { lineStyle: { color: TEMU_COLORS.border } },
      axisTick: { show: false },
      axisLabel: { color: TEMU_COLORS.muted, fontSize: 11 },
      splitLine: { show: false },
    },
    valueAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: TEMU_COLORS.muted, fontSize: 11 },
      splitLine: { lineStyle: { color: TEMU_COLORS.grid, type: "dashed" } },
    },
    logAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: TEMU_COLORS.muted, fontSize: 11 },
      splitLine: { lineStyle: { color: TEMU_COLORS.grid, type: "dashed" } },
    },
  };
  echarts.registerTheme("terang", tema);
  echarts.registerTheme("gelap", {
    darkMode: true,
    ...warnaGrafik(tema, true),
    tooltip: { ...warnaGrafik(tema.tooltip, true), backgroundColor: "rgba(43, 21, 28, 0.98)" },
  });
  registered = true;
}

export { echarts };
