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

export const TEMU_COLORS = {
  lagoon: "#063B4D",
  teal: "#0A8F9D",
  turquoise: "#4CC6C3",
  seafoam: "#A6E3E0",
  blush: "#F6B7B4",
  terracotta: "#E38F7A",
  coral: "#C65A4B",
  bougainvillea: "#B8227B",
  mango: "#D98A3A",
  canopy: "#6B8F3D",
  muted: "#466873",
  grid: "#E3EEED",
  bg: "#F7FAF9",
} as const;

let registered = false;

export function ensureTemuTheme(): void {
  if (registered) return;
  echarts.registerTheme("temu", {
    color: [
      TEMU_COLORS.teal,
      TEMU_COLORS.coral,
      TEMU_COLORS.mango,
      TEMU_COLORS.bougainvillea,
      TEMU_COLORS.canopy,
      TEMU_COLORS.lagoon,
      TEMU_COLORS.turquoise,
    ],
    backgroundColor: "transparent",
    textStyle: {
      fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
      color: TEMU_COLORS.lagoon,
      fontSize: 12,
    },
    title: {
      textStyle: {
        fontFamily: '"Outfit", "Plus Jakarta Sans", sans-serif',
        color: TEMU_COLORS.lagoon,
        fontSize: 15,
        fontWeight: 600,
      },
      subtextStyle: {
        color: TEMU_COLORS.muted,
        fontSize: 11,
      },
    },
    tooltip: {
      backgroundColor: "rgba(255, 255, 255, 0.97)",
      borderColor: "#D5E6E5",
      borderWidth: 1,
      textStyle: { color: TEMU_COLORS.lagoon, fontSize: 12 },
      extraCssText: "box-shadow: 0 6px 20px rgba(6,59,77,0.10); border-radius: 10px;",
    },
    legend: {
      textStyle: { color: TEMU_COLORS.muted, fontSize: 11 },
    },
    categoryAxis: {
      axisLine: { lineStyle: { color: "#CFE2E1" } },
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
