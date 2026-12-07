import { useEffect, useMemo, useRef, useState } from "react";
import * as echarts from "echarts";
import { Activity, AlertTriangle, Mountain, Radio, Sun, Umbrella } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
      tooltip: { trigger: "axis" },
      legend: { bottom: 0, textStyle: { fontSize: 11, color: "#57534E" } },
      grid: { top: 20, right: 16, bottom: 42, left: 44 },
      xAxis: {
        type: "category",
        data: years,
        axisLabel: { fontSize: 11, color: "#57534E" },
      },
      yAxis: {
        type: "value",
        name: "Hari/thn",
        nameTextStyle: { fontSize: 11, color: "#57534E" },
        max: 370,
        axisLabel: { fontSize: 11, color: "#57534E" },
        splitLine: { lineStyle: { color: "#EFECE6" } },
      },
      series: [
        {
          name: "Hari WBGT > 27,5°C",
          type: "bar",
          data: d275,
          itemStyle: { color: "#EA580C", borderRadius: [2, 2, 0, 0] },
          barMaxWidth: 10,
        },
        {
          name: "Hari Termometer Menipu (Tmax ≤ 33°C)",
          type: "line",
          data: ddec,
          symbol: "none",
          lineStyle: { width: 1.6, color: "#CA8A04", type: "dotted" },
        },
        {
          name: `Tren Theil–Sen (${province.mk_d275_decade >= 0 ? "+" : ""}${province.mk_d275_decade.toFixed(1)} hr/dek)`,
          type: "line",
          data: trendLine,
          symbol: "none",
          lineStyle: { width: 2.4, color: "#1C1917" },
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
      tooltip: { trigger: "axis" },
      legend: { bottom: 0, textStyle: { fontSize: 11, color: "#57534E" } },
      grid: { top: 24, right: 16, bottom: 42, left: 48 },
      xAxis: {
        type: "category",
        name: "Return Period (Thn)",
        nameLocation: "middle",
        nameGap: 22,
        nameTextStyle: { fontSize: 11, color: "#57534E" },
        data: rps.map((r) => `${r} th`),
        axisLabel: { fontSize: 11, color: "#57534E" },
      },
      yAxis: {
        type: "value",
        name: "WBGT Maks (°C)",
        nameTextStyle: { fontSize: 11, color: "#57534E" },
        scale: true,
        axisLabel: { fontSize: 11, color: "#57534E" },
        splitLine: { lineStyle: { color: "#EFECE6" } },
      },
      series: [
        {
          name: "Era 1984 (Stasioner Awal)",
          type: "line",
          smooth: true,
          data: c1984,
          lineStyle: { width: 2, type: "dashed", color: "#64748B" },
          itemStyle: { color: "#64748B" },
        },
        {
          name: "Era 2025 (Non-Stasioner GEV)",
          type: "line",
          smooth: true,
          data: c2025,
          lineStyle: { width: 2.8, color: "#B91C1C" },
          itemStyle: { color: "#B91C1C" },
          areaStyle: { color: "rgba(185, 28, 28, 0.08)" },
        },
      ],
    };
  }, [province]);

  // Chart 3: Live Today 24h Curve (Open-Meteo x Liljegren or NASA POWER fallback)
  const liveOption = useMemo(() => {
    const pts = liveForecast?.hourly24 ?? [];
    return {
      tooltip: { trigger: "axis" },
      legend: { bottom: 0, textStyle: { fontSize: 11, color: "#57534E" } },
      grid: { top: 22, right: 16, bottom: 42, left: 44 },
      xAxis: {
        type: "category",
        data: pts.map((p) => p.label),
        axisLabel: { fontSize: 10, color: "#57534E", interval: 2 },
      },
      yAxis: {
        type: "value",
        name: "°C",
        scale: true,
        axisLabel: { fontSize: 11, color: "#57534E" },
        splitLine: { lineStyle: { color: "#EFECE6" } },
      },
      series: [
        {
          name: "Suhu Kering (Termometer)",
          type: "line",
          smooth: true,
          symbol: "none",
          data: pts.map((p) => p.ta),
          lineStyle: { width: 1.8, type: "dashed", color: "#64748B" },
        },
        {
          name: "WBGT Terik Langsung",
          type: "line",
          smooth: true,
          symbol: "none",
          data: pts.map((p) => p.wbgtOut),
          lineStyle: { width: 2.8, color: "#EA580C" },
          areaStyle: { color: "rgba(234, 88, 12, 0.1)" },
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: "#B91C1C", type: "dashed", width: 1.4 },
            label: { formatter: "NAB Berat 27,5°C", fontSize: 10, color: "#B91C1C" },
            data: [{ yAxis: 27.5 }],
          },
        },
        {
          name: "WBGT Di Bawah Shelter",
          type: "line",
          smooth: true,
          symbol: "none",
          data: pts.map((p) => p.wbgtShade),
          lineStyle: { width: 2.2, color: "#1F7A6E" },
        },
      ],
    };
  }, [liveForecast]);

  const hoveredStatus = hoveredCell
    ? classifyPermenaker(hoveredCell.wbgt, workload)
    : null;

  return (
    <Card className="overflow-hidden border-[var(--border)] bg-white">
      <CardHeader className="border-b border-[var(--border)] bg-[#FDFBF8] pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                LANGKAH 2 · DIAGNOSA
              </Badge>
              <Badge variant="safe">Permenaker RI No. 5/2018 Lampiran I</Badge>
            </div>
            <CardTitle className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal tracking-tight">
              Kalender Jam Aman 12×12 & Bukti Fisika: {locationLabel}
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
              className="h-9 rounded-lg border border-[var(--border)] bg-white px-3 text-xs font-medium text-[#1C1917] outline-none focus:ring-2 focus:ring-[#1F7A6E]"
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
              className="h-9 rounded-lg border border-[#1F7A6E]/35 bg-[#E6F3F0]/60 px-3 text-xs font-medium text-[#11423B] outline-none focus:ring-2 focus:ring-[#1F7A6E]"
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
          <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-elevation-hatch p-3.5 text-xs text-blue-950">
            <Mountain className="mt-0.5 size-4 shrink-0 text-blue-800" />
            <div>
              <div className="font-semibold text-blue-900">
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
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--secondary)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setWorkload(400)}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-medium cursor-pointer transition-colors",
                    workload === 400 ? "bg-white text-[#1C1917] shadow-xs" : "text-[#57534E]",
                  )}
                >
                  400W Berat (Proyek/Tani)
                </button>
                <button
                  type="button"
                  onClick={() => setWorkload(300)}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-medium cursor-pointer transition-colors",
                    workload === 300 ? "bg-white text-[#1C1917] shadow-xs" : "text-[#57534E]",
                  )}
                >
                  300W Sedang (Ojol/PKL)
                </button>
              </div>

              <button
                type="button"
                onClick={() => setWithShelter((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  withShelter
                    ? "border-[#1F7A6E] bg-[#1F7A6E] text-white"
                    : "border-[var(--border)] bg-white text-[#1C1917] hover:bg-[var(--secondary)]",
                )}
              >
                {withShelter ? <Umbrella className="size-3.5" /> : <Sun className="size-3.5 text-amber-600" />}
                <span>{withShelter ? "Mode Shelter Teduh (-80% Rad)" : "Mode Terik Langsung"}</span>
              </button>
            </div>

            {/* Heatmap Grid */}
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[#FAF8F5] p-3">
              <div className="min-w-[440px]">
                <div className="grid grid-cols-[44px_repeat(12,minmax(0,1fr))] gap-1 text-center text-[10px] font-semibold text-[#57534E]">
                  <div className="text-left">Jam</div>
                  {MONTHS.map((m) => (
                    <div key={m}>{m}</div>
                  ))}
                </div>

                <div className="mt-1 space-y-1">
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
                            isPeakBand ? "font-bold text-[#B91C1C]" : "text-[#57534E]",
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
                                "flex h-6 items-center justify-center rounded-xs font-mono text-[10px] font-medium text-white tabular-nums transition-transform cursor-pointer",
                                isHov && "ring-2 ring-[#1C1917] scale-110 z-10",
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

              {/* Cell Detail Bar */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs">
                {hoveredCell && hoveredStatus ? (
                  <>
                    <span className="font-medium text-[#1C1917]">
                      {MONTHS[hoveredCell.monthIdx]} · {HOURS[hoveredCell.hourIdx]}:00 LST —{" "}
                      <span className="font-mono font-semibold" style={{ color: hoveredStatus.color }}>
                        {hoveredCell.wbgt.toFixed(1)}°C WBGT
                      </span>{" "}
                      <span className="text-[#57534E]">
                        (Termometer {hoveredCell.ta.toFixed(1)}°C)
                      </span>
                    </span>
                    <span className="text-[#57534E]">{hoveredStatus.cycle}</span>
                  </>
                ) : (
                  <span className="text-[#57534E]">
                    Arahkan kursor ke sel kalender untuk melihat status hukum Permenaker 5/2018 &
                    siklus kerja–istirahat. <strong>Pukul 10–14</strong> memuat 9 dari 10 jam kritis.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: 3-Tab Scientific Charts */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[#FAF8F5] p-4">
            <Tabs defaultValue="live" className="w-full">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <TabsList>
                  <TabsTrigger value="live">
                    <Radio className="mr-1.5 size-3.5 text-emerald-700" />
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
                <p className="mb-1 text-xs text-[#57534E]">
                  Kurva 24 jam hari ini ({liveForecast?.dateLabel ?? "memuat..."}): bandingkan garis
                  putus-putus <strong>Suhu Kering</strong> vs <strong>WBGT Terik</strong> &{" "}
                  <strong>WBGT Shelter</strong>.
                </p>
                <EChartBox option={liveOption} height={275} />
              </TabsContent>

              <TabsContent value="trend">
                <p className="mb-1 text-xs text-[#57534E]">
                  Deret tahunan 1984–2025 (NASA POWER tervalidasi). Kemiringan Theil–Sen:{" "}
                  <strong>
                    {province.mk_d275_decade >= 0 ? "+" : ""}
                    {province.mk_d275_decade.toFixed(1)} hari/dekade
                  </strong>{" "}
                  (Hamed–Rao MK <em>p</em> = {province.mk_d275_p < 0.001 ? "< 0,001" : province.mk_d275_p.toFixed(3)}).
                </p>
                <EChartBox option={trendOption} height={275} />
              </TabsContent>

              <TabsContent value="gev">
                <p className="mb-1 text-xs text-[#57534E]">
                  Non-Stationary GEV MLE (LRT ={" "}
                  <strong className="font-mono">{province.lrt_stat.toFixed(2)}</strong>): panas
                  ekstrem 1-dalam-20-tahun era 1984 ({province.rl20_1984_c.toFixed(1)}°C) kini
                  berulang tiap{" "}
                  <strong className="font-mono text-[#B91C1C]">
                    ~{province.rp_2025_of_1984_20yr_event.toFixed(1)} tahun
                  </strong>{" "}
                  pada 2025!
                </p>
                <EChartBox option={gevOption} height={275} />
              </TabsContent>
            </Tabs>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-[11px] text-[#57534E]">
              <span>Tag: [DATA RESMI NASA POWER] · [HASIL MODEL STULL–LILJEGREN &amp; GEV]</span>
              <span className="font-mono">
                2026 YTD: {province.anom_wbgt_2026_c >= 0 ? "+" : ""}
                {province.anom_wbgt_2026_c.toFixed(2)}°C
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
