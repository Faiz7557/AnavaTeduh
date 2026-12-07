import { useEffect, useMemo, useRef, useState } from "react";
import * as echarts from "echarts";
import {
  Activity,
  AlertTriangle,
  Flame,
  Mountain,
  Radio,
  Sun,
  TrendingUp,
  Umbrella,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricTile } from "@/components/ui/metric-tile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TropicalFreshCard } from "@/components/ui/tropical-brand";
import { classifyPermenaker, gevReturnLevel } from "@/lib/wbgt-physics";
import type { LiveForecastBundle } from "@/lib/open-meteo";
import { cn } from "@/lib/utils";
import type {
  CityCaseStudy,
  HeatmapMatrix12x12,
  ProvinceRecord,
  TeduhMasterV2,
  WorkloadWatts,
} from "@/types/teduh";

interface TeduhDiagnosticsProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  liveForecast: LiveForecastBundle | null;
  onSelectProvince: (prov: string) => void;
  onSelectCity: (city: CityCaseStudy) => void;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const HOURS = ["06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17"];

const TOOLTIP_STYLE = {
  backgroundColor: "#ffffff",
  borderColor: "rgba(6, 59, 77, 0.14)",
  borderWidth: 1,
  padding: [8, 12],
  textStyle: {
    color: "#063b4d",
    fontSize: 12,
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif",
  },
  extraCssText:
    "border-radius: 12px; box-shadow: 0 12px 28px -8px rgba(6,59,77,0.16), 0 4px 10px -4px rgba(6,59,77,0.06);",
};

function EChartBox({
  option,
  height = 280,
}: {
  option: echarts.EChartsCoreOption;
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const instRef = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chart = echarts.init(el);
    instRef.current = chart;
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(el);
    return () => {
      ro.disconnect();
      chart.dispose();
      instRef.current = null;
    };
  }, []);

  useEffect(() => {
    instRef.current?.setOption(option, true);
  }, [option]);

  return <div ref={ref} style={{ height }} className="w-full" />;
}

export function TeduhDiagnostics({
  data,
  province,
  activeCity,
  liveForecast,
  onSelectProvince,
  onSelectCity,
}: TeduhDiagnosticsProps) {
  const [workload, setWorkload] = useState<WorkloadWatts>(400);
  const [withShelter, setWithShelter] = useState(false);
  const [hoveredCell, setHoveredCell] = useState<{
    hourIdx: number;
    monthIdx: number;
    wbgt: number;
    ta: number;
  } | null>(null);

  const heatmap: HeatmapMatrix12x12 =
    activeCity?.heatmap_12x12 ?? data.heatmaps_38prov[province.provinsi];
  const locationLabel = activeCity ? `${activeCity.kota} (${activeCity.zona_iklim})` : `${province.provinsi} (${province.ibukota})`;

  // Matrix values adjusted for 80% shelter radiation reduction (matches notebook Cell 12)
  const displayMatrix = useMemo(() => {
    return heatmap.out.map((row, r) =>
      row.map((wOut, c) => {
        const wSh = heatmap.shade[r][c];
        return withShelter ? Number((0.8 * wSh + 0.2 * wOut).toFixed(1)) : wOut;
      }),
    );
  }, [heatmap, withShelter]);

  // Chart 1: 42-year trend (1984-2025)
  const trendOption = useMemo(() => {
    const series = data.annual_panel.by_province[province.provinsi];
    const years = data.annual_panel.years;
    const d275 = series?.d275 ?? [];
    const ddec = series?.ddec ?? [];
    // Simple Theil-Sen anchor line from median
    const midY = d275.length ? [...d275].sort((a, b) => a - b)[Math.floor(d275.length / 2)] : 0;
    const slopePerYr = province.mk_d275_decade / 10;
    const midIdx = Math.floor(years.length / 2);
    const trendLine = years.map((_, i) =>
      Number(Math.min(366, Math.max(0, midY + slopePerYr * (i - midIdx))).toFixed(1)),
    );

    return {
      tooltip: { trigger: "axis", ...TOOLTIP_STYLE },
      legend: { bottom: 0, icon: "roundRect", itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 11, color: "#57534E" } },
      grid: { top: 34, right: 16, bottom: 44, left: 44 },
      xAxis: {
        type: "category",
        data: years,
        axisLine: { lineStyle: { color: "rgba(28,25,23,0.12)" } },
        axisLabel: { fontSize: 11, color: "#57534E" },
      },
      yAxis: {
        type: "value",
        name: "Hari/thn",
        nameGap: 12,
        nameTextStyle: { fontSize: 11, color: "#57534E", align: "left" },
        max: 370,
        axisLabel: { fontSize: 11, color: "#57534E" },
        splitLine: { lineStyle: { color: "rgba(28,25,23,0.06)", type: "dashed" } },
      },
      series: [
        {
          name: "Hari WBGT > 27,5°C",
          type: "bar",
          data: d275,
          itemStyle: { color: "#0A8F9D", borderRadius: [5, 5, 0, 0], opacity: 0.85 },
          barMaxWidth: 10,
        },
        {
          name: "Hari Termometer Menipu (Tmax ≤ 33°C)",
          type: "line",
          data: ddec,
          symbol: "none",
          itemStyle: { color: "#D98A3A" },
          lineStyle: { width: 1.8, color: "#D98A3A", type: "dotted" },
        },
        {
          name: `Tren Theil–Sen (${province.mk_d275_decade >= 0 ? "+" : ""}${province.mk_d275_decade.toFixed(1)} hr/dek)`,
          type: "line",
          data: trendLine,
          symbol: "none",
          itemStyle: { color: "#063B4D" },
          lineStyle: { width: 2.4, color: "#063B4D" },
        },
      ],
    };
  }, [data.annual_panel, province]);

  // Chart 2: Non-Stationary GEV Return Period (1984 vs 2025)
  const gevOption = useMemo(() => {
    const rps = [1.2, 2, 3, 5, 10, 15, 20, 30, 50];
    const c1984 = rps.map((T) =>
      Number(
        gevReturnLevel(
          province.mu0_1984,
          province.mu1_shift_42yr,
          province.sigma,
          province.xi,
          T,
          false,
        ).toFixed(2),
      ),
    );
    const c2025 = rps.map((T) =>
      Number(
        gevReturnLevel(
          province.mu0_1984,
          province.mu1_shift_42yr,
          province.sigma,
          province.xi,
          T,
          true,
        ).toFixed(2),
      ),
    );

    return {
      tooltip: { trigger: "axis", ...TOOLTIP_STYLE },
      legend: { bottom: 0, icon: "roundRect", itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 11, color: "#57534E" } },
      grid: { top: 34, right: 16, bottom: 68, left: 48 },
      xAxis: {
        type: "category",
        name: "Return Period (Thn)",
        nameLocation: "middle",
        nameGap: 24,
        nameTextStyle: { fontSize: 11, color: "#57534E" },
        data: rps.map((r) => `${r} th`),
        axisLine: { lineStyle: { color: "rgba(28,25,23,0.12)" } },
        axisLabel: { fontSize: 11, color: "#57534E" },
      },
      yAxis: {
        type: "value",
        name: "WBGT Maks (°C)",
        nameGap: 12,
        nameTextStyle: { fontSize: 11, color: "#57534E", align: "left" },
        scale: true,
        axisLabel: { fontSize: 11, color: "#57534E" },
        splitLine: { lineStyle: { color: "rgba(28,25,23,0.06)", type: "dashed" } },
      },
      series: [
        {
          name: "Era 1984 (Stasioner Awal)",
          type: "line",
          smooth: true,
          data: c1984,
          lineStyle: { width: 2, type: "dashed", color: "#466873" },
          itemStyle: { color: "#466873" },
        },
        {
          name: "Era 2025 (Non-Stasioner GEV)",
          type: "line",
          smooth: true,
          data: c2025,
          lineStyle: { width: 2.8, color: "#B8227B" },
          itemStyle: { color: "#B8227B" },
          areaStyle: { color: "rgba(184, 34, 123, 0.1)" },
        },
      ],
    };
  }, [province]);

  // Chart 3: Live Today 24h Curve (Open-Meteo x Liljegren or NASA POWER fallback)
  const liveOption = useMemo(() => {
    const pts = liveForecast?.hourly24 ?? [];
    return {
      tooltip: { trigger: "axis", ...TOOLTIP_STYLE },
      legend: { bottom: 0, icon: "roundRect", itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 11, color: "#57534E" } },
      grid: { top: 34, right: 16, bottom: 44, left: 44 },
      xAxis: {
        type: "category",
        data: pts.map((p) => p.label),
        axisLine: { lineStyle: { color: "rgba(28,25,23,0.12)" } },
        axisLabel: { fontSize: 10, color: "#57534E", interval: 2 },
      },
      yAxis: {
        type: "value",
        name: "°C",
        nameGap: 12,
        nameTextStyle: { fontSize: 11, color: "#57534E", align: "left" },
        scale: true,
        axisLabel: { fontSize: 11, color: "#57534E" },
        splitLine: { lineStyle: { color: "rgba(28,25,23,0.06)", type: "dashed" } },
      },
      series: [
        {
          name: "Suhu Kering (Termometer)",
          type: "line",
          smooth: true,
          symbol: "none",
          data: pts.map((p) => p.ta),
          itemStyle: { color: "#466873" },
          lineStyle: { width: 1.8, type: "dashed", color: "#466873" },
        },
        {
          name: "WBGT Terik Langsung",
          type: "line",
          smooth: true,
          symbol: "none",
          data: pts.map((p) => p.wbgtOut),
          itemStyle: { color: "#C65A4B" },
          lineStyle: { width: 2.8, color: "#C65A4B" },
          areaStyle: { color: "rgba(246, 183, 180, 0.28)" },
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: "#B8227B", type: "dashed", width: 1.4 },
            label: {
              position: "insideEndTop",
              formatter: "NAB Berat 27,5°C",
              fontSize: 10,
              fontWeight: 600,
              color: "#B8227B",
            },
            data: [{ yAxis: 27.5 }],
          },
        },
        {
          name: "WBGT Di Bawah Shelter",
          type: "line",
          smooth: true,
          symbol: "none",
          data: pts.map((p) => p.wbgtShade),
          itemStyle: { color: "#0A8F9D" },
          lineStyle: { width: 2.4, color: "#0A8F9D" },
        },
      ],
    };
  }, [liveForecast]);

  const hoveredStatus = hoveredCell
    ? classifyPermenaker(hoveredCell.wbgt, workload)
    : null;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-foreground/8 bg-card pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                LANGKAH 2 · DIAGNOSA
              </Badge>
              <Badge variant="safe">Permenaker RI No. 5/2018 Lampiran I</Badge>
            </div>
            <CardTitle className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#063B4D]">
              Kalender Jam Aman 12×12 &amp; Bukti Fisika: {locationLabel}
            </CardTitle>
            <CardDescription className="mt-0.5">
              Profil rata-rata WBGT jam-jaman (06:00–17:00 LST × 12 bulan) + tren 42 tahun,
              pergeseran return period GEV, dan pantauan live hari ini.
            </CardDescription>
          </div>

          {/* Province / City Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Pilih Provinsi"
              value={province.provinsi}
              onChange={(e) => onSelectProvince(e.target.value)}
              className="h-9 rounded-xl bg-card px-3 text-xs font-medium text-foreground ring-1 ring-foreground/12 outline-none focus:ring-2 focus:ring-primary"
            >
              {data.provinces_38.map((p) => (
                <option key={p.provinsi} value={p.provinsi}>
                  {p.provinsi} ({p.ibukota})
                </option>
              ))}
            </select>
            <select
              aria-label="Atau Pilih 8 Kota Studi Kasus"
              value={activeCity?.city_id ?? ""}
              onChange={(e) => {
                const c = data.cities_8.find((x) => x.city_id === e.target.value);
                if (c) onSelectCity(c);
              }}
              className="h-9 rounded-xl bg-primary/10 px-3 text-xs font-medium text-primary ring-1 ring-primary/25 outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">8 Kota Studi Kasus...</option>
              {data.cities_8.map((c) => (
                <option key={c.city_id} value={c.city_id}>
                  ★ {c.kota}
                </option>
              ))}
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-5">
        {/* Quality Gate Elevation Banner */}
        {province.elev_flag_high === 1 ? (
          <div className="flex items-start gap-3 rounded-xl bg-elevation-hatch p-3.5 text-xs text-[#063B4D] ring-1 ring-[#063B4D]/18">
            <Mountain className="mt-0.5 size-4 shrink-0 text-[#0A8F9D]" />
            <div>
              <div className="font-semibold text-[#063B4D]">
                Quality Gate Elevasi ({province.ibukota}, ~{province.elev_m_approx} m dpl)
              </div>
              <p className="mt-0.5 leading-relaxed">
                {province.provinsi === "Papua Pegunungan"
                  ? "Terverifikasi sejuk (0 hari/thn >27,5°C). Meskipun pekerja informal 95,3%, wilayah ini di-ABSTAIN dari kategori krisis panas ekstrem agar dana adaptasi iklim tidak salah sasaran."
                  : `${province.catatan_geografi ?? "Heterogenitas elevasi tinggi dalam provinsi."} Gunakan Mode Pekerja (TEDUH-Clock GPS) untuk memeriksa titik pesisir/dataran rendah secara langsung.`}
              </p>
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT: 12x12 Permenaker Heatmap */}
          <div className="flex flex-col justify-between space-y-3 rounded-xl bg-card p-4 ring-1 ring-foreground/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-muted/90 p-1 text-xs ring-1 ring-foreground/8">
                <button
                  type="button"
                  onClick={() => setWorkload(400)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 font-medium cursor-pointer transition-all",
                    workload === 400
                      ? "bg-card text-foreground ring-1 ring-foreground/10 shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  400W Berat (Proyek/Tani)
                </button>
                <button
                  type="button"
                  onClick={() => setWorkload(300)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 font-medium cursor-pointer transition-all",
                    workload === 300
                      ? "bg-card text-foreground ring-1 ring-foreground/10 shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  300W Sedang (Ojol/PKL)
                </button>
              </div>

              <button
                type="button"
                onClick={() => setWithShelter((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  withShelter
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-card text-foreground ring-1 ring-foreground/12 hover:bg-muted/60",
                )}
              >
                {withShelter ? <Umbrella className="size-3.5" /> : <Sun className="size-3.5 text-amber-600" />}
                <span>{withShelter ? "Shelter Teduh (-80% Rad)" : "Terik Langsung"}</span>
              </button>
            </div>

            {/* Heatmap Grid */}
            <div className="overflow-x-auto rounded-xl bg-muted/40 p-3 ring-1 ring-foreground/8">
              <div className="min-w-[440px]">
                <div className="grid grid-cols-[44px_repeat(12,minmax(0,1fr))] gap-1 text-center text-[10px] font-semibold text-muted-foreground">
                  <div className="text-left">Jam</div>
                  {MONTHS.map((m) => (
                    <div key={m}>{m}</div>
                  ))}
                </div>

                <div className="mt-1.5 space-y-1">
                  {displayMatrix.map((row, rIdx) => {
                    const isPeakBand = rIdx >= 4 && rIdx <= 8; // 10:00 - 14:00
                    return (
                      <div
                        key={HOURS[rIdx]}
                        className="grid grid-cols-[44px_repeat(12,minmax(0,1fr))] items-center gap-1"
                      >
                        <div
                          className={cn(
                            "font-mono text-[10px] tabular-nums",
                            isPeakBand ? "font-bold text-[#B8227B]" : "text-muted-foreground",
                          )}
                        >
                          {HOURS[rIdx]}:00
                        </div>
                        {row.map((val, cIdx) => {
                          const st = classifyPermenaker(val, workload);
                          const isHov =
                            hoveredCell?.hourIdx === rIdx && hoveredCell?.monthIdx === cIdx;
                          return (
                            <button
                              key={`${rIdx}-${cIdx}`}
                              type="button"
                              onMouseEnter={() =>
                                setHoveredCell({
                                  hourIdx: rIdx,
                                  monthIdx: cIdx,
                                  wbgt: val,
                                  ta: heatmap.ta[rIdx][cIdx],
                                })
                              }
                              onFocus={() =>
                                setHoveredCell({
                                  hourIdx: rIdx,
                                  monthIdx: cIdx,
                                  wbgt: val,
                                  ta: heatmap.ta[rIdx][cIdx],
                                })
                              }
                              className={cn(
                                "flex h-6 items-center justify-center rounded-[4px] font-mono text-[10px] font-medium text-white tabular-nums transition-transform cursor-pointer",
                                isHov && "ring-2 ring-foreground scale-110 z-10 shadow-xs",
                              )}
                              style={{ backgroundColor: st.color }}
                              title={`${MONTHS[cIdx]} ${HOURS[rIdx]}:00 — WBGT ${val}°C`}
                            >
                              {val.toFixed(0)}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Compact 4-Tier Permenaker Legend (Tropical Vibes Palette) */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#063B4D]/8 pt-2.5 text-[10px] text-muted-foreground">
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    ["Aman", "#0A8F9D"],
                    ["Waspada", "#D98A3A"],
                    ["Bahaya", "#C65A4B"],
                    ["Stop Berat", "#B8227B"],
                  ].map(([lbl, col]) => (
                    <span key={lbl} className="inline-flex items-center gap-1.5 font-medium">
                      <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: col }} />
                      {lbl}
                    </span>
                  ))}
                </div>
                <span className="font-mono font-semibold text-[#B8227B]">10–14 LST = Puncak Kritis</span>
              </div>
            </div>

            {/* Cell Detail Bar (Fresh Seafoam Inspector Card) */}
            <TropicalFreshCard tone="seafoam" motif="wave" className="p-3 sm:p-3.5">
              <div className="rounded-xl bg-white/94 px-3.5 py-2.5 text-xs ring-1 ring-[#063B4D]/8">
                {hoveredCell && hoveredStatus ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white"
                        style={{ backgroundColor: hoveredStatus.color }}
                      >
                        {hoveredStatus.shortLabel}
                      </span>
                      <span className="font-display font-semibold text-[#063B4D]">
                        {MONTHS[hoveredCell.monthIdx]} · {HOURS[hoveredCell.hourIdx]}:00 LST
                      </span>
                      <span className="font-mono font-bold" style={{ color: hoveredStatus.color }}>
                        {hoveredCell.wbgt.toFixed(1)}°C WBGT
                      </span>
                      <span className="font-mono text-[11px] text-[#466873]">
                        (HP {hoveredCell.ta.toFixed(1)}°C)
                      </span>
                    </div>
                    <span className="font-medium text-[#254B57]">{hoveredStatus.cycle}</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#254B57]">
                      Arahkan kursor ke sel kalender untuk melihat status hukum{" "}
                      <strong className="text-[#063B4D]">Permenaker 5/2018</strong> &amp; siklus
                      kerja–istirahat.
                    </span>
                    <span className="rounded-full bg-[#B8227B]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#B8227B]">
                      10–14 LST · 9/10 Jam Kritis
                    </span>
                  </div>
                )}
              </div>
            </TropicalFreshCard>
          </div>

          {/* RIGHT: 3-Tab Scientific Charts */}
          <div className="flex flex-col justify-between gap-4 rounded-xl bg-card p-4 ring-1 ring-foreground/10">
            <Tabs defaultValue="live" className="w-full">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <TabsList>
                  <TabsTrigger value="live">
                    <Radio className="mr-1.5 size-3.5 text-primary" />
                    Hari Ini
                  </TabsTrigger>
                  <TabsTrigger value="trend">
                    <Activity className="mr-1.5 size-3.5" />
                    Tren 42 Thn
                  </TabsTrigger>
                  <TabsTrigger value="gev">
                    <AlertTriangle className="mr-1.5 size-3.5" />
                    GEV Ekstrem
                  </TabsTrigger>
                </TabsList>
                {liveForecast ? (
                  <Badge variant={liveForecast.source === "live-open-meteo" ? "safe" : "secondary"}>
                    {liveForecast.source === "live-open-meteo" ? "LIVE Open-Meteo" : "OFFLINE 2024"}
                  </Badge>
                ) : null}
              </div>

              <TabsContent value="live">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EDF8F7] px-3 py-2 text-xs text-[#254B57] ring-1 ring-[#0A8F9D]/15">
                  <span>
                    Kurva 24 jam (<strong className="text-[#063B4D]">{liveForecast?.dateLabel ?? "memuat..."}</strong>):{" "}
                    <strong className="text-[#466873]">Suhu HP</strong> vs{" "}
                    <strong className="text-[#C65A4B]">WBGT Terik</strong> &amp;{" "}
                    <strong className="text-[#0A8F9D]">Shelter</strong>.
                  </span>
                </div>
                <EChartBox option={liveOption} height={255} />
              </TabsContent>

              <TabsContent value="trend">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EDF8F7] px-3 py-2 text-xs text-[#254B57] ring-1 ring-[#0A8F9D]/15">
                  <span>
                    Deret 1984–2025 · Theil–Sen:{" "}
                    <strong className="font-mono text-[#0A8F9D]">
                      {province.mk_d275_decade >= 0 ? "+" : ""}
                      {province.mk_d275_decade.toFixed(1)} hr/dekade
                    </strong>
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#063B4D] ring-1 ring-[#063B4D]/10">
                    MK p {province.mk_d275_p < 0.001 ? "< 0,001" : `= ${province.mk_d275_p.toFixed(3)}`}
                  </span>
                </div>
                <EChartBox option={trendOption} height={255} />
              </TabsContent>

              <TabsContent value="gev">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FDF2F8] px-3 py-2 text-xs text-[#6B1046] ring-1 ring-[#B8227B]/18">
                  <span>
                    Panas ekstrem 1-dalam-20-thn era 1984 ({province.rl20_1984_c.toFixed(1)}°C) kini
                    berulang tiap{" "}
                    <strong className="font-mono text-[#B8227B]">
                      ~{province.rp_2025_of_1984_20yr_event.toFixed(1)} tahun
                    </strong>
                    !
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#B8227B] ring-1 ring-[#B8227B]/20">
                    LRT {province.lrt_stat.toFixed(2)}
                  </span>
                </div>
                <EChartBox option={gevOption} height={255} />
              </TabsContent>
            </Tabs>

            {/* Compact 3-Metric Scientific Summary Tiles */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <MetricTile
                compact
                icon={TrendingUp}
                label="Tren 42 Thn"
                value={`${province.mk_d275_decade >= 0 ? "+" : ""}${province.mk_d275_decade.toFixed(1)} hr/dek`}
                tone="primary"
              />
              <MetricTile
                compact
                icon={AlertTriangle}
                label="Ulang GEV 2025"
                value={`~${province.rp_2025_of_1984_20yr_event.toFixed(1)} thn`}
                tone="stop"
              />
              <MetricTile
                compact
                icon={Flame}
                label="Anomali 2026 YTD"
                value={`${province.anom_wbgt_2026_c >= 0 ? "+" : ""}${province.anom_wbgt_2026_c.toFixed(2)}°C`}
                tone="danger"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-foreground/8 pt-2.5 text-[11px] text-muted-foreground">
              <span>[DATA RESMI NASA POWER] · [HASIL MODEL STULL–LILJEGREN &amp; GEV]</span>
              <span className="font-mono tabular-nums">
                LRT = {province.lrt_stat.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
