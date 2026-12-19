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
 * Palet Warm Clinical Harmony — Brand Guideline & Design Brief 2.0.
 * Selaras antara brand Rose/Wine/Oxblood dan aksen klinis colorblind-safe (Sage, Ochre, Plum, Olive).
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

let registered = false;

export function ensureTemuTheme(): void {
  if (registered) return;
  echarts.registerTheme("temu", {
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
  });
  registered = true;
}

export { echarts };
