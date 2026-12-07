import { useEffect, useMemo, useState } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { Flame, Layers, MapPin, Mountain, Pause, Play, Thermometer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import type {
  CityCaseStudy,
  IndoGeoCollection,
  ProvinceRecord,
  TeduhMasterV2,
} from "@/types/teduh";

export type MapLayerMode = "tmax" | "wbgt" | "cluster";
export type TimelineMode = "historical" | "ytd2026" | "ssp245_2050" | "ssp585_2050";

interface TeduhMapProps {
  data: TeduhMasterV2;
  geojson: IndoGeoCollection;
  selectedProv: string;
  selectedCityId: string | null;
  onSelectProvince: (prov: string) => void;
  onSelectCity: (city: CityCaseStudy) => void;
}

const CLUSTER_COLORS: Record<string, { fill: string; short: string; desc: string }> = {
  "Klaster 2": {
    fill: "#C2410C",
    short: "Klaster 2 · Padat Ekonomi (19 Prov)",
    desc: "81,7% kerugian nasional · median 359 hr/thn >27,5°C",
  },
  "Klaster 1": {
    fill: "#B91C1C",
    short: "Klaster 1 · Kritis Ganda (14 Prov)",
    desc: "Panas ekstrem + informal & kemiskinan tinggi (median 12,8%)",
  },
  "Klaster 3": {
    fill: "#D97706",
    short: "Klaster 3 · Transisi Tropis (3 Prov)",
    desc: "Hazard menengah-tinggi; perhatikan beda pesisir vs pegunungan",
  },
  "Klaster 4": {
    fill: "#1E40AF",
    short: "Klaster 4 · Quality Gate Elevasi (2 Prov)",
    desc: "Dataran tinggi sejuk (Papua Pegunungan 0 hr/thn) — abstain!",
  },
};

function clusterKey(tipologi: string): string {
  if (tipologi.startsWith("Klaster 1")) return "Klaster 1";
  if (tipologi.startsWith("Klaster 2")) return "Klaster 2";
  if (tipologi.startsWith("Klaster 3")) return "Klaster 3";
  return "Klaster 4";
}

function wbgtDaysColor(days: number): string {
  if (days <= 25) return "#DBEAFE"; // Cool elevation zone
  if (days < 120) return "#FEF3C7";
  if (days < 220) return "#FDE68A";
  if (days < 300) return "#FDBA74";
  if (days < 345) return "#EA580C";
  return "#991B1B";
}

function tmaxColor(tmax: number): string {
  // Deliberately gentle warm sand/peach palette reflecting why 30–33°C looks "ordinary" on standard apps
  if (tmax < 26) return "#E2E8F0";
  if (tmax < 29.5) return "#F5EFE6";
  if (tmax < 31.2) return "#EFE0C9";
  if (tmax < 32.5) return "#E8C9A0";
  return "#DDA973";
}

export function TeduhMap({
  data,
  geojson,
  selectedProv,
  selectedCityId,
  onSelectProvince,
  onSelectCity,
}: TeduhMapProps) {
  const [layer, setLayer] = useState<MapLayerMode>("wbgt");
  const [timelineMode, setTimelineMode] = useState<TimelineMode>("historical");
  const [yearIdx, setYearIdx] = useState<number>(data.annual_panel.years.length - 2); // 2024 default!
  const [playing, setPlaying] = useState(false);
  const [hoveredProv, setHoveredProv] = useState<string | null>(null);

  const years = data.annual_panel.years;
  const activeYear = years[yearIdx] ?? 2024;

  const provMap = useMemo(() => {
    const m = new Map<string, ProvinceRecord>();
    for (const p of data.provinces_38) m.set(p.provinsi, p);
    return m;
  }, [data.provinces_38]);

  // Auto-play 42-year Time-Machine (1984 -> 2025)
  useEffect(() => {
    if (!playing) return;
    if (timelineMode !== "historical") {
      setTimelineMode("historical");
    }
    const id = window.setInterval(() => {
      setYearIdx((prev) => {
        if (prev >= years.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 180);
    return () => window.clearInterval(id);
  }, [playing, timelineMode, years.length]);

  const { projection, pathGen } = useMemo(() => {
    const proj = geoMercator().fitExtent(
      [
        [18, 16],
        [902, 368],
      ],
      geojson as unknown as GeoPermissibleObjects,
    );
    return { projection: proj, pathGen: geoPath().projection(proj) };
  }, [geojson]);

  const getProvinceDaysForTimeline = (p: ProvinceRecord): number => {
    const series = data.annual_panel.by_province[p.provinsi];
    if (timelineMode === "historical" && series) {
      return series.d275[yearIdx] ?? p.hari_exceed_275_2024;
    }
    if (timelineMode === "ytd2026") {
      // Scale Jan-Oct (10/12) to annualized equivalent with clear badge
      return Math.min(365, Math.round(p.days275_2020_2025 + Math.max(0, p.delta_days275_2026)));
    }
    if (timelineMode === "ssp245_2050") {
      const ratio = p.work_hrs_gt_275_2024 > 0 ? p.hrs275_ssp245_2050 / p.work_hrs_gt_275_2024 : 1;
      return Math.min(365, Math.round(p.hari_exceed_275_2024 * ratio));
    }
    const ratio = p.work_hrs_gt_275_2024 > 0 ? p.hrs275_ssp585_2050 / p.work_hrs_gt_275_2024 : 1;
    return Math.min(365, Math.round(p.hari_exceed_275_2024 * ratio));
  };

  const getFill = (p: ProvinceRecord | undefined): string => {
    if (!p) return "#E5E7EB";
    if (layer === "tmax") return tmaxColor(p.t2m_max_mean_2024);
    if (layer === "cluster") {
      const ck = clusterKey(p.tipologi_gmm);
      return ck === "Klaster 4" ? "url(#teduh-elev-hatch)" : CLUSTER_COLORS[ck].fill;
    }
    if (p.provinsi === "Papua Pegunungan") return "url(#teduh-elev-hatch)";
    return wbgtDaysColor(getProvinceDaysForTimeline(p));
  };

  const inspectedProv = provMap.get(hoveredProv ?? selectedProv) ?? data.provinces_38[0];
  const inspectedDays = getProvinceDaysForTimeline(inspectedProv);
  const inspectedSeries = data.annual_panel.by_province[inspectedProv.provinsi];
  const inspectedTmaxYear =
    timelineMode === "historical" && inspectedSeries?.tmax[yearIdx] != null
      ? inspectedSeries.tmax[yearIdx]!
      : inspectedProv.t2m_max_mean_2024;

  // National counter for the Time-Machine
  const nationalMeanDays = useMemo(() => {
    const vals = data.provinces_38.map((p) => getProvinceDaysForTimeline(p));
    return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.provinces_38, timelineMode, yearIdx]);

  return (
    <Card className="overflow-hidden border-[var(--border)] bg-white">
      <CardHeader className="border-b border-[var(--border)] bg-[#FDFBF8] pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                LANGKAH 1 · PETAKAN
              </Badge>
              <Badge variant="danger">Momen &ldquo;Aha! 5 Detik&rdquo;</Badge>
            </div>
            <CardTitle className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal tracking-tight">
              Peta Kontras: Termometer Biasa vs Realitas WBGT 38 Provinsi
            </CardTitle>
            <CardDescription className="mt-0.5 max-w-2xl">
              Klik saklar di kanan untuk membandingkan tampilan suhu udara kering (T<sub>max</sub>)
              dengan hari pelanggaran NAB Permenaker 5/2018 (WBGT &gt; 27,5°C). Klik provinsi atau
              pin kota untuk membedah profilnya.
            </CardDescription>
          </div>

          {/* 3-Way Aha! 5-Second Layer Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--secondary)] p-1">
            <button
              type="button"
              onClick={() => setLayer("tmax")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                layer === "tmax"
                  ? "bg-white text-[#1C1917] shadow-xs"
                  : "text-[#57534E] hover:text-[#1C1917]",
              )}
            >
              <Thermometer className="size-3.5 text-amber-600" />
              <span>Termometer Biasa (Tmax)</span>
            </button>
            <button
              type="button"
              onClick={() => setLayer("wbgt")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                layer === "wbgt"
                  ? "bg-[#B91C1C] text-white shadow-xs"
                  : "text-[#57534E] hover:text-[#1C1917]",
              )}
            >
              <Flame className="size-3.5" />
              <span>WBGT Menipu (96,8%)</span>
            </button>
            <button
              type="button"
              onClick={() => setLayer("cluster")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                layer === "cluster"
                  ? "bg-[#1F7A6E] text-white shadow-xs"
                  : "text-[#57534E] hover:text-[#1C1917]",
              )}
            >
              <Layers className="size-3.5" />
              <span>4 Klaster GMM</span>
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Contextual Layer Narrative Banner */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-2.5 text-xs",
            layer === "tmax"
              ? "bg-amber-50/70 text-amber-950"
              : layer === "wbgt"
                ? "bg-red-50/80 text-red-950"
                : "bg-teal-50/70 text-teal-950",
          )}
        >
          {layer === "tmax" ? (
            <span>
              <strong>Ilusi Termometer:</strong> Rata-rata suhu kering harian di 38 provinsi tampak
              &ldquo;wajar&rdquo; di kisaran <strong>29–33°C</strong> — tidak memicu alarm cuaca
              konvensional.
            </span>
          ) : layer === "wbgt" ? (
            <span>
              <strong>Realitas WBGT (Permenaker 5/2018):</strong> 34 dari 38 provinsi menembus{" "}
              <strong>&gt;300 hari/tahun</strong> di atas 27,5°C WBGT, dan{" "}
              <strong>96,8% terjadi saat Tmax ≤ 33°C</strong>!
            </span>
          ) : (
            <span>
              <strong>Tipologi GMM (k=4, BIC=230,06):</strong> 19 provinsi Klaster 2 menanggung{" "}
              <strong>81,7% kerugian ekonomi</strong>; Papua Pegunungan dikunci{" "}
              <strong>Quality Gate Elevasi</strong> (0 hari bahaya).
            </span>
          )}
          <span className="font-mono tabular-nums font-medium">
            Rata-rata 38 Prov:{" "}
            {layer === "tmax"
              ? "31,2°C Tmax"
              : `${nationalMeanDays} hari/thn >27,5°C`}
          </span>
        </div>

        {/* Map Canvas + Right Contextual Card */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px]">
          <div className="relative bg-[#F6F4EF] p-2 sm:p-4">
            <svg
              viewBox="0 0 920 385"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Peta interaktif 38 provinsi Indonesia TEDUH-ID"
            >
              <defs>
                <pattern
                  id="teduh-elev-hatch"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="8" height="8" fill="#DBEAFE" />
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#1E40AF" strokeWidth="2.5" />
                </pattern>
              </defs>

              {/* Subtle ocean grid */}
              <rect x="0" y="0" width="920" height="385" rx="10" fill="#EFF3F1" />

              {/* 38 Province Polygons */}
              <g>
                {geojson.features.map((feat) => {
                  const name = feat.properties.provinsi;
                  const p = provMap.get(name);
                  const isSelected = name === selectedProv;
                  const isHovered = name === hoveredProv;
                  const d = pathGen(feat as unknown as GeoPermissibleObjects) ?? "";
                  return (
                    <path
                      key={name}
                      d={d}
                      fill={getFill(p)}
                      stroke={isSelected ? "#111827" : isHovered ? "#1F7A6E" : "#FFFFFF"}
                      strokeWidth={isSelected ? 2.1 : isHovered ? 1.4 : 0.7}
                      className="cursor-pointer transition-colors duration-300"
                      onMouseEnter={() => setHoveredProv(name)}
                      onMouseLeave={() => setHoveredProv(null)}
                      onClick={() => onSelectProvince(name)}
                    />
                  );
                })}
              </g>

              {/* 8 Case-Study City Pins */}
              <g>
                {data.cities_8.map((city) => {
                  const pt = projection([city.lon, city.lat]);
                  if (!pt) return null;
                  const isCityActive = selectedCityId === city.city_id;
                  const isYogya = city.city_id === "yogya";
                  return (
                    <g
                      key={city.city_id}
                      transform={`translate(${pt[0]}, ${pt[1]})`}
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCity(city);
                      }}
                    >
                      {isCityActive || isYogya ? (
                        <circle
                          r={isCityActive ? 10 : 8}
                          fill={isYogya ? "rgba(31, 122, 110, 0.25)" : "rgba(28, 25, 23, 0.2)"}
                        />
                      ) : null}
                      <circle
                        r={isCityActive ? 5.2 : 4}
                        fill={isYogya ? "#1F7A6E" : "#1C1917"}
                        stroke="#FFFFFF"
                        strokeWidth={1.6}
                      />
                      <text
                        x={7}
                        y={-5}
                        fontSize={isYogya || isCityActive ? 10.5 : 9}
                        fontWeight={isYogya || isCityActive ? 700 : 600}
                        fill="#1C1917"
                        paintOrder="stroke"
                        stroke="#FFFFFF"
                        strokeWidth={2.6}
                      >
                        {isYogya ? "UGM / DIY" : city.kota.split(" ")[0]}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Legend Row */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#57534E]">
              {layer === "tmax" ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-medium text-[#1C1917]">Tmax 2024 (°C):</span>
                  {[
                    ["<26°", "#E2E8F0"],
                    ["26–29°", "#F5EFE6"],
                    ["29–31°", "#EFE0C9"],
                    ["31–32,5°", "#E8C9A0"],
                    [">32,5°", "#DDA973"],
                  ].map(([lbl, col]) => (
                    <span key={lbl} className="inline-flex items-center gap-1">
                      <span
                        className="inline-block size-3 rounded-xs border border-black/15"
                        style={{ background: col }}
                      />
                      {lbl}
                    </span>
                  ))}
                </div>
              ) : layer === "wbgt" ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-medium text-[#1C1917]">Hari WBGT &gt; 27,5°C/thn:</span>
                  {[
                    ["≤25 hr (Elevasi)", "#DBEAFE"],
                    ["120–220", "#FDE68A"],
                    ["220–300", "#FDBA74"],
                    ["300–345", "#EA580C"],
                    ["345–366 hr", "#991B1B"],
                  ].map(([lbl, col]) => (
                    <span key={lbl} className="inline-flex items-center gap-1">
                      <span
                        className="inline-block size-3 rounded-xs border border-black/15"
                        style={{ background: col }}
                      />
                      {lbl}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  {Object.entries(CLUSTER_COLORS).map(([k, v]) => (
                    <span key={k} className="inline-flex items-center gap-1">
                      <span
                        className="inline-block size-3 rounded-xs border border-black/15"
                        style={{ background: v.fill }}
                      />
                      {v.short.split(" · ")[0]}
                    </span>
                  ))}
                </div>
              )}

              <span className="inline-flex items-center gap-1 text-[#1E40AF] font-medium">
                <Mountain className="size-3.5" />
                Arsir Biru = Quality Gate Elevasi
              </span>
            </div>

            {/* Time-Machine Scrubber Bar (1984 -> 2025 -> 2026 YTD -> CMIP6 2050) */}
            <div className="mt-3 rounded-xl border border-[var(--border)] bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant={playing ? "destructive" : "default"}
                    onClick={() => {
                      if (!playing && yearIdx >= years.length - 1) setYearIdx(0);
                      setTimelineMode("historical");
                      setLayer("wbgt");
                      setPlaying((p) => !p);
                    }}
                  >
                    {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                    <span>{playing ? "Jeda" : "Putar 42 Thn"}</span>
                  </Button>
                  <span className="text-xs font-semibold tabular-nums text-[#1C1917]">
                    {timelineMode === "historical"
                      ? `Tahun ${activeYear}`
                      : timelineMode === "ytd2026"
                        ? "2026 YTD (+0,47°C)"
                        : timelineMode === "ssp245_2050"
                          ? "Proyeksi CMIP6 2050 (SSP2-4.5)"
                          : "Proyeksi CMIP6 2050 (SSP5-8.5)"}
                  </span>
                </div>

                {/* Quick Horizon Pills */}
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      ["historical", "1984–2025"],
                      ["ytd2026", "2026 YTD"],
                      ["ssp245_2050", "2050 SSP2-4.5"],
                      ["ssp585_2050", "2050 SSP5-8.5"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setTimelineMode(id);
                        if (layer === "tmax") setLayer("wbgt");
                      }}
                      className={cn(
                        "rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                        timelineMode === id
                          ? "bg-[#1C1917] text-white"
                          : "bg-[var(--secondary)] text-[#57534E] hover:text-[#1C1917]",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {timelineMode === "historical" ? (
                <div className="mt-2.5 flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#57534E]">1984</span>
                  <Slider
                    min={0}
                    max={years.length - 1}
                    step={1}
                    value={[yearIdx]}
                    onValueChange={([v]) => {
                      setPlaying(false);
                      setYearIdx(v);
                      if (layer === "tmax") setLayer("wbgt");
                    }}
                  />
                  <span className="font-mono text-[11px] text-[#57534E]">2025</span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right Live Inspector Panel */}
          <div className="flex flex-col justify-between border-t xl:border-l xl:border-t-0 border-[var(--border)] bg-white p-5">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                    {hoveredProv ? "Pratinjau Kursor" : "Provinsi Terpilih"}
                  </span>
                  <Badge variant={inspectedProv.elev_flag_high ? "gate" : "outline"}>
                    {inspectedProv.ibukota} · {inspectedProv.elev_m_approx} m
                  </Badge>
                </div>
                <h4 className="mt-1 font-serif text-2xl text-[#1C1917]">{inspectedProv.provinsi}</h4>
                <p className="text-xs text-[#57534E]">{inspectedProv.tipologi_gmm}</p>
              </div>

              {/* Quality Gate Mini Warning */}
              {inspectedProv.elev_flag_high === 1 ? (
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs text-blue-950">
                  <div className="flex items-center gap-1.5 font-semibold text-blue-900">
                    <Mountain className="size-3.5" />
                    Quality Gate Elevasi Aktif
                  </div>
                  <p className="mt-1 leading-relaxed">
                    {inspectedProv.provinsi === "Papua Pegunungan"
                      ? "Wamena (1.650 m) terverifikasi sejuk (0 hari/thn >27,5°C). Abstain dari prioritas panas ekstrem agar APBD tepat sasaran."
                      : `Titik referensi ibukota (${inspectedProv.ibukota}, ${inspectedProv.elev_m_approx} m) berada di dataran tinggi; wilayah pesisir/dataran rendah di provinsi ini jauh lebih panas.`}
                  </p>
                </div>
              ) : null}

              {/* Key Verified Metrics */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-[var(--border)] bg-[#FAF8F5] p-2.5">
                  <div className="text-[11px] text-[#57534E]">Hari WBGT &gt;27,5°C</div>
                  <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#B91C1C]">
                    {inspectedDays} <span className="text-xs font-normal text-[#57534E]">hr/thn</span>
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[#FAF8F5] p-2.5">
                  <div className="text-[11px] text-[#57534E]">Luput Termometer</div>
                  <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#EA580C]">
                    {inspectedProv.share_menipu_pct.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[#FAF8F5] p-2.5">
                  <div className="text-[11px] text-[#57534E]">Pekerja Informal</div>
                  <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#1C1917]">
                    {inspectedProv.informal_pct_2025.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[#FAF8F5] p-2.5">
                  <div className="text-[11px] text-[#57534E]">Erosi Upah (Mid)</div>
                  <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#1C1917]">
                    Rp {inspectedProv.kerugian_ekonomi_mid_triliun_rp.toFixed(1)} T
                  </div>
                </div>
              </div>

              {/* Quick Contrast Readout */}
              <div className="rounded-lg border border-[var(--border)] p-3 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#57534E]">Suhu Kering Rata-rata (Tmax)</span>
                  <span className="font-mono font-medium tabular-nums">
                    {inspectedTmaxYear.toFixed(1)}°C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#57534E]">Skor Risiko TEDUH-ID</span>
                  <span className="font-mono font-semibold tabular-nums text-[#1F7A6E]">
                    {inspectedProv.teduh_risk_score.toFixed(1)} / 100
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#57534E]">Reduksi Shift + Shelter (2024)</span>
                  <span className="font-mono font-semibold tabular-nums text-[#1F7A6E]">
                    -{inspectedProv.reduksi_jam_kombinasi_pct.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#57534E]">Subsidi BPU APBD (50% Out)</span>
                  <span className="font-mono font-medium tabular-nums">
                    Rp {inspectedProv.biaya_subsidi_bpu_miliar_rp_thn.toFixed(1)} M/thn
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Case-Study Shortcuts */}
            <div className="mt-4 border-t border-[var(--border)] pt-3">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                <MapPin className="size-3.5 text-[#1F7A6E]" />
                Sorotan Cepat Juri
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "DI Yogyakarta (UGM)", prov: "DI Yogyakarta" },
                  { label: "Riau (Pekanbaru)", prov: "Riau" },
                  { label: "Jawa Timur", prov: "Jawa Timur" },
                  { label: "Papua Tengah (#1)", prov: "Papua Tengah" },
                  { label: "Papua Pegunungan (Gate)", prov: "Papua Pegunungan" },
                ].map((q) => (
                  <button
                    key={q.prov}
                    type="button"
                    onClick={() => onSelectProvince(q.prov)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                      selectedProv === q.prov
                        ? "border-[#1F7A6E] bg-[#1F7A6E] text-white"
                        : "border-[var(--border)] bg-[#FAF8F5] text-[#1C1917] hover:bg-[var(--secondary)]",
                    )}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
