import { useEffect, useMemo, useState } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { Pause, Play } from "lucide-react";
import {
  TeduhFlameIcon,
  TeduhLayersIcon,
  TeduhMapPinIcon,
  TeduhMountainIcon,
  TeduhThermometerIcon,
  TeduhThermometerSunIcon,
  TeduhUsersIcon,
  TeduhWalletIcon,
} from "@/components/ui/teduh-icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricTile } from "@/components/ui/metric-tile";
import { SegmentedProgressBar } from "@/components/ui/shadcn-studio-chart-component-01";
import { Slider } from "@/components/ui/slider";
import { TropicalFreshCard } from "@/components/ui/tropical-brand";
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
    fill: "#C65A4B",
    short: "Klaster 2 · Padat Ekonomi (19 Prov)",
    desc: "81,7% kerugian nasional · median 359 hr/thn >27,5°C",
  },
  "Klaster 1": {
    fill: "#B8227B",
    short: "Klaster 1 · Kritis Ganda (14 Prov)",
    desc: "Panas ekstrem + informal & kemiskinan tinggi (median 12,8%)",
  },
  "Klaster 3": {
    fill: "#D98A3A",
    short: "Klaster 3 · Transisi Tropis (3 Prov)",
    desc: "Hazard menengah-tinggi; perhatikan beda pesisir vs pegunungan",
  },
  "Klaster 4": {
    fill: "#063B4D",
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
  // Tropical Vibes Thermal Choropleth Scale
  if (days <= 25) return "#A6E3E0"; // Cool elevation seafoam
  if (days < 120) return "#F6B7B4"; // Blush sand
  if (days < 220) return "#E38F7A"; // Warm terracotta peach
  if (days < 300) return "#D98A3A"; // Sunlit mango
  if (days < 345) return "#C65A4B"; // Burnt coral heat
  return "#B8227B"; // Bougainvillea extreme peak
}

function tmaxColor(tmax: number): string {
  // Gentle tropical sand/seafoam palette reflecting why 30–33°C looks "ordinary" on standard apps
  if (tmax < 26) return "#D8EEED";
  if (tmax < 29.5) return "#EEF5F4";
  if (tmax < 31.2) return "#FAE3DF";
  if (tmax < 32.5) return "#F6B7B4";
  return "#E38F7A";
}

type GeoRing = [number, number][];

function ringSignedArea(ring: GeoRing): number {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i += 1) {
    area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  }
  return area / 2;
}

/**
 * d3-geo expects spherical clockwise exterior rings (negative planar area in lon/lat)
 * and counter-clockwise holes, opposite to RFC 7946 GeoJSON.
 */
function rewindGeoJsonForD3(fc: IndoGeoCollection): IndoGeoCollection {
  const fixPolygon = (rings: GeoRing[]): GeoRing[] =>
    rings.map((ring, idx) => {
      const area = ringSignedArea(ring);
      const shouldReverse = idx === 0 ? area > 0 : area < 0;
      return shouldReverse ? [...ring].reverse() : ring;
    });

  return {
    ...fc,
    features: fc.features.map((feat) => ({
      ...feat,
      geometry:
        feat.geometry.type === "Polygon"
          ? {
              ...feat.geometry,
              coordinates: fixPolygon(feat.geometry.coordinates as GeoRing[]),
            }
          : {
              ...feat.geometry,
              coordinates: (feat.geometry.coordinates as GeoRing[][]).map(fixPolygon),
            },
    })),
  };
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

  const { fixedGeojson, projection, pathGen } = useMemo(() => {
    const rewound = rewindGeoJsonForD3(geojson);
    const proj = geoMercator().fitExtent(
      [
        [18, 16],
        [902, 368],
      ],
      rewound as unknown as GeoPermissibleObjects,
    );
    return { fixedGeojson: rewound, projection: proj, pathGen: geoPath().projection(proj) };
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
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-foreground/8 bg-card pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                LANGKAH 1 · PETAKAN
              </Badge>
              <Badge variant="danger">Momen &ldquo;Aha! 5 Detik&rdquo;</Badge>
            </div>
            <CardTitle className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#063B4D]">
              Peta Kontras: Termometer Biasa vs Realitas WBGT 38 Provinsi
            </CardTitle>
            <CardDescription className="mt-0.5 max-w-2xl">
              Klik saklar di kanan untuk membandingkan tampilan suhu udara kering (T<sub>max</sub>)
              dengan hari pelanggaran NAB Permenaker 5/2018 (WBGT &gt; 27,5°C). Klik provinsi atau
              pin kota untuk membedah profilnya.
            </CardDescription>
          </div>

          {/* 3-Way Aha! 5-Second Layer Switcher */}
          <div className="flex flex-wrap items-center gap-1 rounded-full bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10">
            <button
              type="button"
              onClick={() => setLayer("tmax")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                layer === "tmax"
                  ? "bg-white text-[#063B4D] ring-1 ring-[#063B4D]/12 shadow-xs"
                  : "text-[#466873] hover:text-[#063B4D]",
              )}
            >
              <TeduhThermometerIcon className="size-4" />
              <span>Termometer Biasa (Tmax)</span>
            </button>
            <button
              type="button"
              onClick={() => setLayer("wbgt")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                layer === "wbgt"
                  ? "bg-[#B8227B] text-white shadow-xs"
                  : "text-[#466873] hover:text-[#063B4D]",
              )}
            >
              <span
                className={cn(
                  "inline-flex size-4.5 items-center justify-center rounded-full",
                  layer === "wbgt" ? "bg-white/95" : "",
                )}
              >
                <TeduhFlameIcon className="size-3.5" />
              </span>
              <span>WBGT Menipu (96,8%)</span>
            </button>
            <button
              type="button"
              onClick={() => setLayer("cluster")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                layer === "cluster"
                  ? "bg-[#0A8F9D] text-white shadow-xs"
                  : "text-[#466873] hover:text-[#063B4D]",
              )}
            >
              <span
                className={cn(
                  "inline-flex size-4.5 items-center justify-center rounded-full",
                  layer === "cluster" ? "bg-white/95" : "",
                )}
              >
                <TeduhLayersIcon className="size-3.5" />
              </span>
              <span>4 Klaster GMM</span>
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Contextual Layer Narrative Banner */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b border-[#063B4D]/8 px-5 py-2.5 text-xs",
            layer === "tmax"
              ? "bg-[#D98A3A]/12 text-[#7A4512]"
              : layer === "wbgt"
                ? "bg-[#F6B7B4]/30 text-[#7A1D52]"
                : "bg-[#A6E3E0]/30 text-[#063B4D]",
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
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px]">
          <div className="relative bg-[#F1F8F8] p-3 sm:p-4">
            <svg
              viewBox="0 0 920 385"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Peta interaktif 38 provinsi Indonesia Teduh"
            >
              <defs>
                <pattern
                  id="teduh-elev-hatch"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="8" height="8" fill="#A6E3E0" />
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#063B4D" strokeWidth="2.5" />
                </pattern>
              </defs>

              {/* Luminous tropical lagoon ocean backdrop */}
              <rect x="0" y="0" width="920" height="385" rx="14" fill="#E6F4F4" />

              {/* 38 Province Polygons */}
              <g>
                {fixedGeojson.features.map((feat) => {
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
                      stroke={isSelected ? "#063B4D" : isHovered ? "#0A8F9D" : "#FFFFFF"}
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
                          fill={isYogya ? "rgba(76, 198, 195, 0.38)" : "rgba(6, 59, 77, 0.2)"}
                        />
                      ) : null}
                      <circle
                        r={isCityActive ? 5.2 : 4}
                        fill={isYogya ? "#0A8F9D" : "#063B4D"}
                        stroke="#FFFFFF"
                        strokeWidth={1.6}
                      />
                      <text
                        x={isYogya ? 0 : pt[0] > 830 ? -7 : 7}
                        y={isYogya ? 15 : -5}
                        textAnchor={isYogya ? "middle" : pt[0] > 830 ? "end" : "start"}
                        fontSize={isYogya || isCityActive ? 10.5 : 9}
                        fontWeight={isYogya || isCityActive ? 700 : 600}
                        fill="#063B4D"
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
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#466873]">
              {layer === "tmax" ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-semibold text-[#063B4D]">Tmax 2024 (°C):</span>
                  {[
                    ["<26°", "#D8EEED"],
                    ["26–29°", "#EEF5F4"],
                    ["29–31°", "#FAE3DF"],
                    ["31–32,5°", "#F6B7B4"],
                    [">32,5°", "#E38F7A"],
                  ].map(([lbl, col]) => (
                    <span key={lbl} className="inline-flex items-center gap-1">
                      <span
                        className="inline-block size-3 rounded-xs border border-[#063B4D]/15"
                        style={{ background: col }}
                      />
                      {lbl}
                    </span>
                  ))}
                </div>
              ) : layer === "wbgt" ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-semibold text-[#063B4D]">Hari WBGT &gt; 27,5°C/thn:</span>
                  {[
                    ["≤25 hr (Elevasi)", "#A6E3E0"],
                    ["120–220", "#E38F7A"],
                    ["220–300", "#D98A3A"],
                    ["300–345", "#C65A4B"],
                    ["345–366 hr", "#B8227B"],
                  ].map(([lbl, col]) => (
                    <span key={lbl} className="inline-flex items-center gap-1">
                      <span
                        className="inline-block size-3 rounded-xs border border-[#063B4D]/15"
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
                        className="inline-block size-3 rounded-xs border border-[#063B4D]/15"
                        style={{ background: v.fill }}
                      />
                      {v.short.split(" · ")[0]}
                    </span>
                  ))}
                </div>
              )}

              <span className="inline-flex items-center gap-1.5 text-[#063B4D] font-semibold">
                <TeduhMountainIcon className="size-4.5" />
                Arsir Laguna = Quality Gate Elevasi
              </span>
            </div>

            {/* Time-Machine Scrubber Bar (1984 -> 2025 -> 2026 YTD -> CMIP6 2050) */}
            <div className="mt-3 rounded-xl bg-card p-3.5 ring-1 ring-foreground/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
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
                  <span className="text-xs font-semibold tabular-nums text-foreground">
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
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-muted/80 p-0.5 ring-1 ring-foreground/8">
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
                        "rounded-md px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer",
                        timelineMode === id
                          ? "bg-foreground text-background shadow-xs"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {timelineMode === "historical" ? (
                <div className="mt-3 flex items-center gap-3">
                  <span className="font-mono text-[11px] text-muted-foreground">1984</span>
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
                  <span className="font-mono text-[11px] text-muted-foreground">2025</span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right Live Inspector Panel (shadcn-studio card style) */}
          <div className="flex flex-col justify-between border-t xl:border-l xl:border-t-0 border-foreground/8 bg-card p-5">
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {hoveredProv ? "Pratinjau Kursor" : "Provinsi Terpilih"}
                  </span>
                  <Badge variant={inspectedProv.elev_flag_high ? "gate" : "outline"}>
                    {inspectedProv.ibukota} · {inspectedProv.elev_m_approx} m
                  </Badge>
                </div>

                <div className="flex items-center gap-3">
                  <Avatar className="size-11.5 rounded-2xl after:border-0">
                    <AvatarFallback
                      className={cn(
                        "rounded-2xl",
                        inspectedProv.elev_flag_high
                          ? "bg-[#EEF7F9] ring-1 ring-[#063B4D]/14"
                          : "bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/18",
                      )}
                    >
                      {inspectedProv.elev_flag_high ? (
                        <TeduhMountainIcon className="size-7" />
                      ) : (
                        <TeduhMapPinIcon className="size-7" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h4 className="font-display text-2xl font-semibold leading-tight text-[#063B4D]">
                      {inspectedProv.provinsi}
                    </h4>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      {inspectedProv.tipologi_gmm}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quality Gate Mini Warning (Fresh Lagoon Botanical Card) */}
              {inspectedProv.elev_flag_high === 1 ? (
                <TropicalFreshCard tone="seafoam" motif="wave" className="p-3.5 sm:p-3.5">
                  <div className="space-y-2 text-xs text-[#063B4D]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-display font-semibold text-[#063B4D]">
                        <TeduhMountainIcon className="size-4.5" />
                        Quality Gate Elevasi
                      </span>
                      <span className="rounded-full bg-[#063B4D] px-2 py-0.5 font-mono text-[10px] font-bold text-[#A6E3E0]">
                        {inspectedProv.provinsi === "Papua Pegunungan" ? "ABSTAIN · 0 hr" : `${inspectedProv.elev_m_approx} m`}
                      </span>
                    </div>
                    <p className="rounded-xl bg-white/92 p-2.5 text-[11px] leading-relaxed text-[#254B57] ring-1 ring-[#063B4D]/8">
                      {inspectedProv.provinsi === "Papua Pegunungan"
                        ? "Wamena (1.650 m) terverifikasi sejuk (0 hari/thn >27,5°C). Abstain dari prioritas panas ekstrem agar APBD tepat sasaran."
                        : `Titik referensi ibukota (${inspectedProv.ibukota}, ${inspectedProv.elev_m_approx} m) di dataran tinggi; zona pesisir provinsi ini jauh lebih panas.`}
                    </p>
                  </div>
                </TropicalFreshCard>
              ) : null}

              {/* Key Verified Metrics (shadcn-studio MetricTile grid) */}
              <div className="grid grid-cols-2 gap-2.5">
                <MetricTile
                  compact
                  icon={TeduhFlameIcon}
                  label="WBGT >27,5°C"
                  value={
                    <>
                      {inspectedDays}{" "}
                      <span className="text-[10px] font-normal text-muted-foreground">hr</span>
                    </>
                  }
                  tone="stop"
                />
                <MetricTile
                  compact
                  icon={TeduhThermometerSunIcon}
                  label="Luput Termo."
                  value={`${inspectedProv.share_menipu_pct.toFixed(1)}%`}
                  tone="danger"
                />
                <MetricTile
                  compact
                  icon={TeduhUsersIcon}
                  label="Informal"
                  value={`${inspectedProv.informal_pct_2025.toFixed(1)}%`}
                  tone="neutral"
                />
                <MetricTile
                  compact
                  icon={TeduhWalletIcon}
                  label="Erosi Upah"
                  value={`Rp ${inspectedProv.kerugian_ekonomi_mid_triliun_rp.toFixed(1)} T`}
                  tone="primary"
                />
              </div>

              {/* Segmented Risk Score & Contrast Card (Fresh Seafoam Tropical Shell) */}
              <TropicalFreshCard tone="seafoam" motif="monstera" className="p-3.5 sm:p-4">
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-display font-semibold text-[#063B4D]">Skor Risiko Teduh</span>
                      <span className="font-mono text-base font-bold tabular-nums text-[#0A8F9D]">
                        {inspectedProv.teduh_risk_score.toFixed(1)}
                        <span className="text-[11px] font-normal text-[#466873]"> / 100</span>
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/92 px-2.5 py-1.5 ring-1 ring-[#063B4D]/8">
                      <SegmentedProgressBar
                        percentage={inspectedProv.teduh_risk_score}
                        totalBars={18}
                        className="h-5"
                        ariaLabel={`Skor Risiko Teduh ${inspectedProv.provinsi}: ${inspectedProv.teduh_risk_score.toFixed(1)} dari 100`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 rounded-xl bg-white/94 p-3 text-xs ring-1 ring-[#063B4D]/8">
                    <div className="flex justify-between">
                      <span className="text-[#466873]">Suhu Kering (Tmax)</span>
                      <span className="font-mono font-semibold tabular-nums text-[#063B4D]">
                        {inspectedTmaxYear.toFixed(1)}°C
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#466873]">Reduksi Shift + Shelter</span>
                      <span className="font-mono font-semibold tabular-nums text-[#0A8F9D]">
                        -{inspectedProv.reduksi_jam_kombinasi_pct.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#466873]">Subsidi BPU APBD (50%)</span>
                      <span className="font-mono font-semibold tabular-nums text-[#55742E]">
                        Rp {inspectedProv.biaya_subsidi_bpu_miliar_rp_thn.toFixed(1)} M/thn
                      </span>
                    </div>
                  </div>
                </div>
              </TropicalFreshCard>
            </div>

            {/* Quick Case-Study Shortcuts */}
            <div className="mt-4 border-t border-foreground/8 pt-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <TeduhMapPinIcon className="size-4" />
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
                      "rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer",
                      selectedProv === q.prov
                        ? "bg-[#0A8F9D] text-white shadow-xs"
                        : "bg-[#ECF5F4] text-[#063B4D] ring-1 ring-[#063B4D]/10 hover:bg-[#A6E3E0]/45",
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
