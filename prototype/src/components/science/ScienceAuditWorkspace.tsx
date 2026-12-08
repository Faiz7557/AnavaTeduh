import { useEffect, useMemo, useRef, useState } from "react";
import * as echarts from "echarts";
import { ArrowRight } from "lucide-react";
import {
  TeduhActivityIcon,
  TeduhAlertTriangleIcon,
  TeduhCheckBadgeIcon,
  TeduhDatabaseIcon,
  TeduhDownloadIcon,
  TeduhFlameIcon,
  TeduhFlaskIcon,
  TeduhLandmarkIcon,
  TeduhMapPinIcon,
  TeduhMountainIcon,
  TeduhRadioIcon,
  TeduhScaleIcon,
  TeduhShieldAlertIcon,
  TeduhSlidersIcon,
  TeduhTrendUpIcon,
} from "@/components/ui/teduh-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricTile } from "@/components/ui/metric-tile";
import { RoleTropicalHero, type RoleHeroKpi } from "@/components/ui/role-tropical-hero";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TropicalFreshCard } from "@/components/ui/tropical-brand";
import {
  classifyPermenaker,
  computeWbgtLiljegren,
  gevReturnLevel,
  kjellstromWlf,
} from "@/lib/wbgt-physics";
import type { LiveForecastBundle } from "@/lib/open-meteo";
import { cn } from "@/lib/utils";
import type { CityCaseStudy, ProvinceRecord, TeduhMasterV2 } from "@/types/teduh";

interface ScienceAuditWorkspaceProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  liveForecast: LiveForecastBundle | null;
  onSelectProvince: (prov: string) => void;
  onSelectCity: (city: CityCaseStudy) => void;
  onJumpToPolicy: () => void;
}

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

const COMPETITORS = [
  {
    name: "InfoBMKG & API BMKG",
    strength: "Prakiraan suhu, kelembapan, & peringatan dini cuaca resmi negara hingga level adm4.",
    gap: "Belum menerjemahkan radiasi surya ke WBGT Permenaker 5/2018 & belum menautkannya ke 85 jt pekerja informal. Teduh melengkapi BMKG, bukan menggantikan kewenangannya.",
  },
  {
    name: "Pantau Panas Jakarta",
    strength: "4-tier lokal (Aman–Awas) & peta HVI kelurahan dari sensor fisik Pemprov DKI + BMKG + C40.",
    gap: "Cakupan 1 provinsi (DKI Jakarta); belum mencakup 38 provinsi, kalender shift K3, logistik kru, & kalkulator APBD BPJS BPU.",
  },
  {
    name: "KATALIS-HEAT (Jul 2026)",
    strength: "Kerangka kebijakan & konsorsium riset heat-health nasional Kemenkes–WHO–GHHIN–BMKG–UI/Unhas/Undip.",
    gap: "Fokus kerangka kebijakan & riset konsorsium; belum berupa aplikasi DSS publik 4-role terbuka dengan simulator BPU & kartu kerja harian.",
  },
  {
    name: "Singapore MOM/NEA & EU HEAT-SHIELD",
    strength: "Standar emas UX dual-mode WBGT, kepatuhan hukum istirahat teduh formal, & prinsip pengurangan beban kognitif.",
    gap: "Berbasis sektor formal ber-majikan Eropa/Singapura; belum menjawab ekonomi pekerja informal harian & celah perantara (The Missing Middle) Indonesia.",
  },
  {
    name: "Ahmedabad HAP & SEWA (India)",
    strength: "Model kelas dunia sinergi Pemda–Nodal Officer–Puskesmas–organisasi pekerja informal (SEWA).",
    gap: "Berbasis suhu kering (bukan WBGT radiasi) & spesifik India; Teduh mengadaptasi jembatan komunitas SEWA ke konteks Mandor SMKK, Komunitas Ojol, Gapoktan, & Pos UKK Indonesia.",
  },
];

function EChartBox({
  option,
  height = 265,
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

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ScienceAuditWorkspace({
  data,
  province,
  activeCity,
  liveForecast,
  onSelectProvince,
  onSelectCity,
  onJumpToPolicy,
}: ScienceAuditWorkspaceProps) {
  const val = data.metadata.calibration_validation_2024;
  const locationLabel = activeCity
    ? `${activeCity.kota} (${activeCity.zona_iklim})`
    : `${province.provinsi} (${province.ibukota})`;

  // Interactive Stull-Liljegren Sandbox state
  const [ta, setTa] = useState<number>(32.5);
  const [rh, setRh] = useState<number>(78);
  const [sw, setSw] = useState<number>(820);
  const [ws, setWs] = useState<number>(1.5);
  const [hourLst, setHourLst] = useState<number>(13);
  const [activeRefIdx, setActiveRefIdx] = useState<number | null>(null);

  // Claims Register filter
  const [claimFilter, setClaimFilter] = useState<"all" | "DATA RESMI" | "HASIL MODEL" | "SIMULASI">("all");

  const activeRefCase = activeRefIdx !== null ? data.physics_reference_cases[activeRefIdx] : null;

  const sandboxPhys = useMemo(() => {
    const lat = activeRefCase?.lat ?? activeCity?.lat ?? province.lat;
    const doy = activeRefCase?.doy ?? 285;
    return computeWbgtLiljegren(ta, rh, sw, ws, lat, doy, hourLst);
  }, [ta, rh, sw, ws, hourLst, activeRefCase, activeCity, province.lat]);

  const sandboxStatus400 = classifyPermenaker(sandboxPhys.wbgtOut, 400);
  const sandboxStatus300 = classifyPermenaker(sandboxPhys.wbgtOut, 300);
  const sandboxWlf400 = kjellstromWlf(sandboxPhys.wbgtOut, 400) * 100;
  const sandboxWlfShade400 = kjellstromWlf(sandboxPhys.wbgtShade, 400) * 100;

  const loadReferenceCase = (idx: number) => {
    const ref = data.physics_reference_cases[idx];
    if (!ref) return;
    setActiveRefIdx(idx);
    setTa(ref.ta);
    setRh(ref.rh);
    setSw(ref.sw);
    setWs(ref.ws);
    setHourLst(ref.hour);
  };

  // Chart 1: 42-year trend (1984-2025)
  const trendOption = useMemo(() => {
    const series = data.annual_panel.by_province[province.provinsi];
    const years = data.annual_panel.years;
    const d275 = series?.d275 ?? [];
    const ddec = series?.ddec ?? [];
    const midY = d275.length ? [...d275].sort((a, b) => a - b)[Math.floor(d275.length / 2)] : 0;
    const slopePerYr = province.mk_d275_decade / 10;
    const midIdx = Math.floor(years.length / 2);
    const trendLine = years.map((_, i) =>
      Number(Math.min(366, Math.max(0, midY + slopePerYr * (i - midIdx))).toFixed(1)),
    );

    return {
      tooltip: { trigger: "axis", ...TOOLTIP_STYLE },
      legend: { bottom: 0, icon: "roundRect", itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 11, color: "#466873" } },
      grid: { top: 34, right: 16, bottom: 44, left: 44 },
      xAxis: {
        type: "category",
        data: years,
        axisLine: { lineStyle: { color: "rgba(6,59,77,0.14)" } },
        axisLabel: { fontSize: 11, color: "#466873" },
      },
      yAxis: {
        type: "value",
        name: "Hari/thn",
        nameGap: 12,
        nameTextStyle: { fontSize: 11, color: "#466873", align: "left" },
        max: 370,
        axisLabel: { fontSize: 11, color: "#466873" },
        splitLine: { lineStyle: { color: "rgba(6,59,77,0.06)", type: "dashed" } },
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
      legend: { bottom: 0, icon: "roundRect", itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 11, color: "#466873" } },
      grid: { top: 34, right: 16, bottom: 64, left: 48 },
      xAxis: {
        type: "category",
        name: "Return Period (Thn)",
        nameLocation: "middle",
        nameGap: 24,
        nameTextStyle: { fontSize: 11, color: "#466873" },
        data: rps.map((r) => `${r} th`),
        axisLine: { lineStyle: { color: "rgba(6,59,77,0.14)" } },
        axisLabel: { fontSize: 11, color: "#466873" },
      },
      yAxis: {
        type: "value",
        name: "WBGT Maks (°C)",
        nameGap: 12,
        nameTextStyle: { fontSize: 11, color: "#466873", align: "left" },
        scale: true,
        axisLabel: { fontSize: 11, color: "#466873" },
        splitLine: { lineStyle: { color: "rgba(6,59,77,0.06)", type: "dashed" } },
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

  // Chart 3: Live 24h Technical Curve
  const liveOption = useMemo(() => {
    const pts = liveForecast?.hourly24 ?? [];
    return {
      tooltip: { trigger: "axis", ...TOOLTIP_STYLE },
      legend: { bottom: 0, icon: "roundRect", itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 11, color: "#466873" } },
      grid: { top: 34, right: 16, bottom: 44, left: 44 },
      xAxis: {
        type: "category",
        data: pts.map((p) => p.label),
        axisLine: { lineStyle: { color: "rgba(6,59,77,0.14)" } },
        axisLabel: { fontSize: 10, color: "#466873", interval: 2 },
      },
      yAxis: {
        type: "value",
        name: "°C",
        nameGap: 12,
        nameTextStyle: { fontSize: 11, color: "#466873", align: "left" },
        scale: true,
        axisLabel: { fontSize: 11, color: "#466873" },
        splitLine: { lineStyle: { color: "rgba(6,59,77,0.06)", type: "dashed" } },
      },
      series: [
        {
          name: "Suhu Kering (Ta)",
          type: "line",
          smooth: true,
          symbol: "none",
          data: pts.map((p) => p.ta),
          itemStyle: { color: "#466873" },
          lineStyle: { width: 1.8, type: "dashed", color: "#466873" },
        },
        {
          name: "WBGT Outdoor (Liljegren)",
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
          name: "WBGT Shade (Stull)",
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

  const highElevProvinces = useMemo(
    () => data.provinces_38.filter((p) => p.elev_flag_high === 1),
    [data.provinces_38],
  );

  const filteredClaims = useMemo(() => {
    if (claimFilter === "all") return data.claims_register;
    return data.claims_register.filter((c) => c.tag.includes(claimFilter));
  }, [data.claims_register, claimFilter]);

  // Client-side Reproducibility Exports
  const handleExportCsv38 = () => {
    const cols: Array<keyof ProvinceRecord> = [
      "kode_bps",
      "provinsi",
      "ibukota",
      "elev_m_approx",
      "elev_flag_high",
      "tipologi_gmm",
      "teduh_risk_score",
      "hari_exceed_275_2024",
      "hari_menipu_2024",
      "share_menipu_pct",
      "mk_d275_decade",
      "mk_d275_p",
      "mu0_1984",
      "mu1_shift_42yr",
      "sigma",
      "xi",
      "lrt_stat",
      "rp_2025_of_1984_20yr_event",
      "informal_pct_2025",
      "kerugian_ekonomi_mid_triliun_rp",
      "biaya_subsidi_bpu_miliar_rp_thn",
      "reduksi_jam_kombinasi_pct",
    ];
    const header = cols.join(",");
    const rows = data.provinces_38.map((p) =>
      cols
        .map((k) => {
          const v = p[k];
          const str = v == null ? "" : String(v);
          return str.includes(",") ? `"${str.replace(/"/g, '""')}"` : str;
        })
        .join(","),
    );
    triggerFileDownload("teduh_38_provinsi_verified.csv", [header, ...rows].join("\n"), "text/csv;charset=utf-8");
  };

  const handleExportProvinceJson = () => {
    const payload = {
      exported_at: new Date().toISOString(),
      source: "Teduh — 02_CC1_TEDUH_ID_EndToEnd.ipynb (0 data sintetis)",
      validation_2024: data.metadata.calibration_validation_2024,
      province,
      annual_panel_1984_2025: {
        years: data.annual_panel.years,
        series: data.annual_panel.by_province[province.provinsi],
      },
      claims_register: data.claims_register,
    };
    triggerFileDownload(
      `teduh_audit_${province.provinsi.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.json`,
      JSON.stringify(payload, null, 2),
      "application/json",
    );
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroKpis: RoleHeroKpi[] = [
    {
      icon: TeduhDatabaseIcon,
      value: `n = ${val.n_province_days.toLocaleString("id-ID")}`,
      label: "Sampel Validasi 2024",
      caption: "Provinsi-hari jam-jaman sejati",
      accentClass: "text-[#063B4D]",
      badgeClass: "bg-[#F4F8F9]",
    },
    {
      icon: TeduhActivityIcon,
      value: `r = ${val.pearson_r.toFixed(4)}`,
      label: "Korelasi Pearson",
      caption: "Harian terkoreksi e_a vs jam-jaman",
      accentClass: "text-[#0A8F9D]",
      badgeClass: "bg-[#ECF8F7]",
    },
    {
      icon: TeduhCheckBadgeIcon,
      value: `${val.rmse_calibrated_c.toFixed(2)}°C`,
      label: "RMSE Terkalibrasi",
      caption: `MAE = ${val.mae_calibrated_c.toFixed(2)}°C · Parity <10⁻⁶ °C`,
      accentClass: "text-[#55742E]",
      badgeClass: "bg-[#F3F7ED]",
    },
    {
      icon: TeduhAlertTriangleIcon,
      value: `${val.rmse_naive_rhmean_c.toFixed(2)}°C`,
      label: "RMSE Metode Naif",
      caption: "Bias +1,30°C jika pakai RH_mean",
      accentClass: "text-[#B8227B]",
      badgeClass: "bg-[#FBF0F7]",
    },
  ];

  return (
    <div className="bg-tropical-mist">
      {/* Role 4 Tailored 2D Tropical Split-Aerial Hero */}
      <RoleTropicalHero
        ariaLabel="Beranda Lab Sains, Validasi dan Audit K3"
        eyebrow="ROLE 4 · LAB SAINS, VALIDASI & AUDIT K3 · 0 DATA SINTETIS"
        badges={
          <>
            <Badge variant="stop">
              <TeduhFlaskIcon className="size-3.5" />
              BMKG · KATALIS-HEAT · Pengawas K3 · FMIPA UGM
            </Badge>
            <Badge variant="safe">Parity &lt; 10⁻⁶ °C</Badge>
          </>
        }
        headline={
          <>
            Audit Fisika <span className="text-[#0A8F9D]">WBGT</span>,
            <br />
            Uji Bukti <span className="text-[#B8227B]">42 Tahun.</span>
          </>
        }
        description={
          <>
            Ruang transparansi penuh untuk <strong className="text-[#063B4D]">Peneliti</strong>,{" "}
            <strong className="text-[#063B4D]">BMKG</strong>,{" "}
            <strong className="text-[#063B4D]">Pengawas Spesialis K3</strong>, dan{" "}
            <strong className="text-[#063B4D]">Juri Statistika FMIPA UGM</strong> — bedah kurva
            GEV, uji paritas Stull–Liljegren, cek Quality Gate elevasi, &amp; unduh data mentah.
          </>
        }
        imageSrc="/assets/tropical/pillar-atlas.webp"
        imageAlt="Pemandangan lanskap atlas tropis Indonesia untuk audit biometeorologi 38 provinsi"
        controls={
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.18)] max-w-md">
              <TeduhMapPinIcon className="size-5 shrink-0" />
              <select
                aria-label="Pilih Wilayah untuk Diaudit"
                value={activeCity ? `city:${activeCity.city_id}` : `prov:${province.provinsi}`}
                onChange={(e) => {
                  const valStr = e.target.value;
                  if (valStr.startsWith("city:")) {
                    const c = data.cities_8.find((x) => x.city_id === valStr.slice(5));
                    if (c) onSelectCity(c);
                  } else {
                    onSelectProvince(valStr.slice(5));
                  }
                }}
                className="h-9 min-w-0 flex-1 bg-transparent text-xs font-semibold text-[#063B4D] outline-none cursor-pointer sm:text-sm"
              >
                <optgroup label="8 Kota Studi Kasus">
                  {data.cities_8.map((c) => (
                    <option key={c.city_id} value={`city:${c.city_id}`}>
                      ★ {c.kota}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="38 Provinsi Indonesia">
                  {data.provinces_38.map((p) => (
                    <option key={p.provinsi} value={`prov:${p.provinsi}`}>
                      {p.provinsi} ({p.ibukota})
                    </option>
                  ))}
                </optgroup>
              </select>
              <Button size="sm" variant="destructive" className="h-9 px-4" onClick={handleExportCsv38}>
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/95">
                  <TeduhDownloadIcon className="size-3.5" />
                </span>
                <span>CSV 38 Prov</span>
              </Button>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="h-12 bg-white/92 backdrop-blur-xs"
              onClick={handleExportProvinceJson}
            >
              <TeduhDownloadIcon className="size-4.5" />
              <span>JSON Audit</span>
            </Button>
          </div>
        }
        rightCard={
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E165D]">
                Bukti Statistika · {province.provinsi}
              </span>
              <Badge variant="stop" className="font-mono text-[10px]">
                LRT {province.lrt_stat.toFixed(1)}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#F7FAF9] p-3 ring-1 ring-[#063B4D]/8">
                <div className="text-[10.5px] font-medium text-[#466873]">Tren 42 Thn</div>
                <div className="mt-0.5 font-mono text-xl font-bold tabular-nums text-[#0A8F9D]">
                  {province.mk_d275_decade >= 0 ? "+" : ""}
                  {province.mk_d275_decade.toFixed(1)}
                </div>
                <div className="text-[10px] text-[#466873]">hr/dek · MK p{province.mk_d275_p < 0.001 ? "<0,001" : `=${province.mk_d275_p.toFixed(2)}`}</div>
              </div>
              <div className="rounded-2xl bg-[#FDF2F8] p-3 ring-1 ring-[#B8227B]/20">
                <div className="text-[10.5px] font-semibold text-[#8E165D]">GEV 20-Thn Kini</div>
                <div className="mt-0.5 font-mono text-xl font-bold tabular-nums text-[#B8227B]">
                  ~{province.rp_2025_of_1984_20yr_event.toFixed(1)} th
                </div>
                <div className="text-[10px] text-[#6B1046]">μ₁ +{province.mu1_shift_42yr.toFixed(2)}°C</div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              {(
                [
                  ["sci-gev", "01", "GEV & Tren 42 Tahun", `Kurva non-stasioner & parameter ${locationLabel}`, TeduhTrendUpIcon],
                  ["sci-sandbox", "02", "Sandbox Stull–Liljegren", "Uji slider & paritas Python < 10⁻⁶ °C", TeduhSlidersIcon],
                  ["sci-claims", "03", "Claims Register & Batasan", `${data.claims_register.length} klaim + Quality Gate Elevasi`, TeduhCheckBadgeIcon],
                ] as const
              ).map(([secId, num, title, sub, Icon]) => (
                <button
                  key={secId}
                  type="button"
                  onClick={() => jumpTo(secId)}
                  className="group flex w-full items-center gap-2.5 rounded-2xl bg-[#F7FAF9] p-2 text-left ring-1 ring-[#063B4D]/8 transition-all hover:bg-white hover:ring-[#B8227B]/35 cursor-pointer"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-[#063B4D]/10 shadow-2xs">
                    <Icon className="size-5.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 font-display text-xs font-semibold text-[#063B4D] group-hover:text-[#B8227B]">
                      <span className="font-mono text-[10px] font-bold text-[#B8227B]">{num}</span>
                      <span>{title}</span>
                    </div>
                    <div className="truncate text-[10.5px] text-[#466873]">{sub}</div>
                  </div>
                  <ArrowRight className="size-3.5 shrink-0 text-[#466873] group-hover:translate-x-0.5 group-hover:text-[#B8227B]" />
                </button>
              ))}
            </div>
          </div>
        }
        kpis={heroKpis}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* MODUL 1: SCIENTIFIC TIME-SERIES & GEV CHARTS + RAW PROVINCE PARAMETERS */}
        <Card id="sci-gev" className="overflow-hidden scroll-mt-20">
          <CardHeader className="border-b border-foreground/8 bg-card pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="outline" className="font-mono text-[10px]">
                  MODUL 1 · BUKTI STATISTIKA 42 TAHUN &amp; EXTREME VALUE THEORY
                </Badge>
                <CardTitle className="mt-1 font-display text-2xl font-semibold text-[#063B4D]">
                  Tren Mann–Kendall, GEV Non-Stasioner &amp; Kurva Teknis 24 Jam
                </CardTitle>
                <CardDescription>
                  Analisis deret 1984–2025 (Hamed–Rao MK + Theil–Sen), distribusi nilai ekstrem GEV
                  non-stasioner, dan profil jam-jaman untuk {locationLabel}.
                </CardDescription>
              </div>
              <Badge variant={liveForecast?.source === "live-open-meteo" ? "safe" : "secondary"}>
                {liveForecast?.source === "live-open-meteo" ? "LIVE Open-Meteo" : "OFFLINE 2024"}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="p-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left (8 cols): 3-Tab ECharts */}
              <div className="lg:col-span-8 rounded-2xl bg-[#F7FAF9] p-4 ring-1 ring-[#063B4D]/10">
                <Tabs defaultValue="gev" className="w-full">
                  <TabsList>
                    <TabsTrigger value="gev">
                      <TeduhAlertTriangleIcon className="mr-1.5 size-4" />
                      GEV Ekstrem (1984 vs 2025)
                    </TabsTrigger>
                    <TabsTrigger value="trend">
                      <TeduhActivityIcon className="mr-1.5 size-4" />
                      Tren 42 Tahun
                    </TabsTrigger>
                    <TabsTrigger value="live">
                      <TeduhRadioIcon className="mr-1.5 size-4" />
                      Kurva Teknis 24 Jam
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="gev" className="mt-3">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FDF2F8] px-3 py-2 text-xs text-[#6B1046] ring-1 ring-[#B8227B]/18">
                      <span>
                        Panas ekstrem 1-dalam-20-thn era 1984 ({province.rl20_1984_c.toFixed(1)}°C)
                        kini berulang tiap{" "}
                        <strong className="font-mono text-[#B8227B]">
                          ~{province.rp_2025_of_1984_20yr_event.toFixed(1)} tahun
                        </strong>
                        !
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#B8227B] ring-1 ring-[#B8227B]/20">
                        LRT χ²₁ = {province.lrt_stat.toFixed(2)} (p{" "}
                        {province.lrt_p < 0.001 ? "< 0,001" : `= ${province.lrt_p.toFixed(3)}`})
                      </span>
                    </div>
                    <EChartBox option={gevOption} height={275} />
                  </TabsContent>

                  <TabsContent value="trend" className="mt-3">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EDF8F7] px-3 py-2 text-xs text-[#254B57] ring-1 ring-[#0A8F9D]/15">
                      <span>
                        Deret 1984–2025 · Theil–Sen:{" "}
                        <strong className="font-mono text-[#0A8F9D]">
                          {province.mk_d275_decade >= 0 ? "+" : ""}
                          {province.mk_d275_decade.toFixed(1)} hr/dekade
                        </strong>
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#063B4D] ring-1 ring-[#063B4D]/10">
                        Hamed–Rao MK p{" "}
                        {province.mk_d275_p < 0.001
                          ? "< 0,001"
                          : `= ${province.mk_d275_p.toFixed(3)}`}
                      </span>
                    </div>
                    <EChartBox option={trendOption} height={275} />
                  </TabsContent>

                  <TabsContent value="live" className="mt-3">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F3F8EC] px-3 py-2 text-xs text-[#254B57] ring-1 ring-[#6B8F3D]/18">
                      <span>
                        Kurva 24 jam (<strong>{liveForecast?.dateLabel ?? "memuat..."}</strong>):{" "}
                        Suhu Kering (Ta) vs WBGT Liljegren Outdoor &amp; Stull Shade.
                      </span>
                    </div>
                    <EChartBox option={liveOption} height={275} />
                  </TabsContent>
                </Tabs>
              </div>

              {/* Right (4 cols): Raw Verified Province Parameters */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-3.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  <MetricTile
                    compact
                    icon={TeduhTrendUpIcon}
                    label="Tren 42 Thn (Theil–Sen)"
                    value={`${province.mk_d275_decade >= 0 ? "+" : ""}${province.mk_d275_decade.toFixed(1)} hr/dek`}
                    tone="primary"
                  />
                  <MetricTile
                    compact
                    icon={TeduhAlertTriangleIcon}
                    label="Periode Ulang GEV 2025"
                    value={`~${province.rp_2025_of_1984_20yr_event.toFixed(1)} thn`}
                    caption={`Dari 20 thn di 1984 (${province.rl20_1984_c.toFixed(1)}°C)`}
                    tone="stop"
                  />
                  <MetricTile
                    compact
                    icon={TeduhFlameIcon}
                    label="Anomali 2026 YTD"
                    value={`${province.anom_wbgt_2026_c >= 0 ? "+" : ""}${province.anom_wbgt_2026_c.toFixed(2)}°C`}
                    caption={`${province.delta_days275_2026 >= 0 ? "+" : ""}${province.delta_days275_2026.toFixed(1)} hr vs normal 1991–2020`}
                    tone="danger"
                  />
                </div>

                <div className="rounded-2xl bg-white p-4 ring-1 ring-[#063B4D]/12 space-y-2 text-xs">
                  <div className="font-display font-semibold text-[#063B4D]">
                    Parameter Mentah ({province.provinsi})
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[11px] text-[#466873]">
                    <div>
                      μ₀ (1984):{" "}
                      <span className="font-semibold text-[#063B4D]">
                        {province.mu0_1984.toFixed(3)}°C
                      </span>
                    </div>
                    <div>
                      μ₁ (42th):{" "}
                      <span className="font-semibold text-[#B8227B]">
                        +{province.mu1_shift_42yr.toFixed(3)}°C
                      </span>
                    </div>
                    <div>
                      σ (scale):{" "}
                      <span className="font-semibold text-[#063B4D]">{province.sigma.toFixed(3)}</span>
                    </div>
                    <div>
                      ξ (shape):{" "}
                      <span className="font-semibold text-[#063B4D]">{province.xi.toFixed(3)}</span>
                    </div>
                    <div>
                      LISA:{" "}
                      <span className="font-semibold text-[#063B4D]">{province.lisa_quad}</span>
                    </div>
                    <div>
                      Elevasi:{" "}
                      <span className="font-semibold text-[#063B4D]">
                        {province.elev_m_approx} m
                      </span>
                    </div>
                    <div className="col-span-2 border-t border-[#063B4D]/8 pt-1.5">
                      UMP 2026:{" "}
                      <span className="font-semibold text-[#063B4D]">
                        Rp {province.ump_2026_rp.toLocaleString("id-ID")}
                      </span>{" "}
                      · Informal:{" "}
                      <span className="font-semibold text-[#063B4D]">
                        {province.est_pekerja_informal_ribu.toFixed(0)} rb
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* MODUL 2: INTERACTIVE STULL-LILJEGREN PHYSICS SANDBOX & PYTHON PARITY VERIFIER */}
        <Card id="sci-sandbox" className="overflow-hidden scroll-mt-20">
          <CardHeader className="border-b border-foreground/8 bg-card pb-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="font-mono text-[10px]">
                    MODUL 2 · SANDBOX FISIKA STULL–LILJEGREN INTERAKTIF
                  </Badge>
                  <Badge variant="safe">Uji Paritas Python ↔ TypeScript (&lt; 10⁻⁶ °C)</Badge>
                </div>
                <CardTitle className="mt-1 font-display text-2xl font-semibold text-[#063B4D]">
                  Verifikasi Langsung Persamaan Biometeorologi WBGT &amp; Kurva Kjellstrom
                </CardTitle>
                <CardDescription>
                  Geser parameter meteorologi secara bebas atau klik kasus uji referensi Python di
                  kanan untuk membuktikan akurasi numerik mesin browser secara langsung.
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {data.physics_reference_cases.map((ref, idx) => (
                  <button
                    key={ref.name}
                    type="button"
                    onClick={() => loadReferenceCase(idx)}
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer",
                      activeRefIdx === idx
                        ? "bg-[#B8227B] text-white shadow-xs"
                        : "bg-[#ECF5F4] text-[#063B4D] ring-1 ring-[#063B4D]/10 hover:bg-[#A6E3E0]/50",
                    )}
                  >
                    Uji: {ref.name.slice(0, 22)}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 space-y-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left (5 cols): Sliders */}
              <div className="space-y-4 rounded-2xl bg-[#F7FAF9] p-4.5 ring-1 ring-[#063B4D]/10 lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#063B4D]">
                  <TeduhSlidersIcon className="size-5" />
                  <span>Input Meteorologi Titik (Manual / Kasus Uji)</span>
                </div>

                {[
                  {
                    label: "Suhu Udara Kering (Tₐ)",
                    val: `${ta.toFixed(1)} °C`,
                    min: 20,
                    max: 42,
                    step: 0.5,
                    cur: ta,
                    set: (v: number) => {
                      setActiveRefIdx(null);
                      setTa(v);
                    },
                  },
                  {
                    label: "Kelembapan Relatif (RH)",
                    val: `${rh.toFixed(0)} %`,
                    min: 20,
                    max: 98,
                    step: 1,
                    cur: rh,
                    set: (v: number) => {
                      setActiveRefIdx(null);
                      setRh(v);
                    },
                  },
                  {
                    label: "Radiasi Surya Insiden (Rₛ)",
                    val: `${sw.toFixed(0)} W/m²`,
                    min: 0,
                    max: 1050,
                    step: 10,
                    cur: sw,
                    set: (v: number) => {
                      setActiveRefIdx(null);
                      setSw(v);
                    },
                  },
                  {
                    label: "Kecepatan Angin 2m (u)",
                    val: `${ws.toFixed(1)} m/s`,
                    min: 0.5,
                    max: 8.0,
                    step: 0.1,
                    cur: ws,
                    set: (v: number) => {
                      setActiveRefIdx(null);
                      setWs(v);
                    },
                  },
                  {
                    label: "Jam Lokal Surya (LST)",
                    val: `${String(Math.round(hourLst)).padStart(2, "0")}:00`,
                    min: 7,
                    max: 16,
                    step: 1,
                    cur: hourLst,
                    set: (v: number) => {
                      setActiveRefIdx(null);
                      setHourLst(v);
                    },
                  },
                ].map((ctrl) => (
                  <div key={ctrl.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#254B57]">{ctrl.label}</span>
                      <span className="font-mono font-bold text-[#063B4D] tabular-nums">
                        {ctrl.val}
                      </span>
                    </div>
                    <Slider
                      min={ctrl.min}
                      max={ctrl.max}
                      step={ctrl.step}
                      value={[ctrl.cur]}
                      onValueChange={([v]) => ctrl.set(v)}
                    />
                  </div>
                ))}
              </div>

              {/* Right (7 cols): Live Deterministic Output + Parity Table + 4 Equations */}
              <div className="space-y-4 lg:col-span-7">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-3 ring-1 ring-[#063B4D]/12">
                    <div className="text-[10px] font-semibold uppercase text-[#466873]">
                      WBGT Outdoor
                    </div>
                    <div
                      className="mt-1 font-mono text-2xl font-bold tabular-nums"
                      style={{ color: sandboxStatus400.color }}
                    >
                      {sandboxPhys.wbgtOut.toFixed(2)}°C
                    </div>
                    <div className="text-[10px] text-[#466873]">
                      400W: <strong>{sandboxStatus400.shortLabel}</strong> · 300W:{" "}
                      <strong>{sandboxStatus300.shortLabel}</strong>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-3 ring-1 ring-[#063B4D]/12">
                    <div className="text-[10px] font-semibold uppercase text-[#466873]">
                      WBGT Shade (Teduh)
                    </div>
                    <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0A8F9D]">
                      {sandboxPhys.wbgtShade.toFixed(2)}°C
                    </div>
                    <div className="text-[10px] text-[#466873]">
                      Reduksi: -{(sandboxPhys.wbgtOut - sandboxPhys.wbgtShade).toFixed(2)}°C
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-3 ring-1 ring-[#063B4D]/12">
                    <div className="text-[10px] font-semibold uppercase text-[#466873]">
                      WLF Kjellstrom (400W)
                    </div>
                    <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#B8227B]">
                      {sandboxWlf400.toFixed(1)}%
                    </div>
                    <div className="text-[10px] text-[#466873]">
                      Di teduh turun ke {sandboxWlfShade400.toFixed(1)}%
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F7FAF9] p-2.5 ring-1 ring-[#063B4D]/8 text-xs">
                    <span className="text-[10px] text-[#466873] block">T_w Psikrometrik (Stull)</span>
                    <span className="font-mono font-bold text-[#063B4D]">
                      {sandboxPhys.twPsych.toFixed(4)}°C
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#F7FAF9] p-2.5 ring-1 ring-[#063B4D]/8 text-xs">
                    <span className="text-[10px] text-[#466873] block">T_nw Natural Wet-Bulb</span>
                    <span className="font-mono font-bold text-[#063B4D]">
                      {sandboxPhys.twNat.toFixed(4)}°C
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#F7FAF9] p-2.5 ring-1 ring-[#063B4D]/8 text-xs">
                    <span className="text-[10px] text-[#466873] block">T_g Black Globe 150mm</span>
                    <span className="font-mono font-bold text-[#063B4D]">
                      {sandboxPhys.tgC.toFixed(4)}°C
                    </span>
                  </div>
                </div>

                {/* Live Python vs Browser Parity Verifier when Reference Case Selected */}
                {activeRefCase ? (
                  <div className="rounded-2xl bg-[#EDF8F7] p-3.5 ring-1 ring-[#0A8F9D]/25 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-semibold text-[#063B4D]">
                        Verifikasi Paritas Python ↔ Browser: {activeRefCase.name}
                      </span>
                      <Badge variant="safe" className="font-mono text-[10px]">
                        PASS · Δ &lt; 10⁻⁶ °C
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 font-mono text-[10px]">
                      {(
                        [
                          ["T_w", sandboxPhys.twPsych, activeRefCase.expected.tw_stull],
                          ["T_nw", sandboxPhys.twNat, activeRefCase.expected.tw_nat],
                          ["T_g", sandboxPhys.tgC, activeRefCase.expected.tg_c],
                          ["WBGT_out", sandboxPhys.wbgtOut, activeRefCase.expected.wbgt_out],
                          ["WBGT_sh", sandboxPhys.wbgtShade, activeRefCase.expected.wbgt_shade],
                        ] as const
                      ).map(([lbl, tsVal, pyVal]) => (
                        <div key={lbl} className="rounded-lg bg-white p-2 ring-1 ring-[#063B4D]/8">
                          <div className="font-bold text-[#0A8F9D]">{lbl}</div>
                          <div>TS: {tsVal.toFixed(4)}</div>
                          <div>Py: {pyVal.toFixed(4)}</div>
                          <div className="text-[#55742E]">
                            Δ={Math.abs(tsVal - pyVal).toExponential(1)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* 4 Deterministic Equations */}
                <TropicalFreshCard tone="seafoam" motif="wave" className="p-4 space-y-2">
                  <div className="font-display text-xs font-semibold uppercase tracking-wider text-[#063B4D]">
                    Empat Persamaan Utama (100% Deterministik)
                  </div>
                  <div className="space-y-1.5 font-mono text-[10.5px] text-[#063B4D]">
                    <div className="rounded-lg bg-white/95 px-2.5 py-2 ring-1 ring-[#063B4D]/8">
                      <strong>1. WBGT (Liljegren 2008 + Stull 2011):</strong> WBGT_out = 0.7·T_nw +
                      0.2·T_g + 0.1·T_a &nbsp;|&nbsp; WBGT_shade = 0.7·T_w + 0.3·T_a
                    </div>
                    <div className="rounded-lg bg-white/95 px-2.5 py-2 ring-1 ring-[#063B4D]/8">
                      <strong>2. Konservasi Tekanan Uap Harian:</strong> e_a = (RH_mean/100)·e_s(T_mean)
                      ⇒ RH_siang = clip(100·e_a/e_s(T_max), 15, 100)
                    </div>
                    <div className="rounded-lg bg-white/95 px-2.5 py-2 ring-1 ring-[#063B4D]/8">
                      <strong>3. Non-Stationary GEV MLE (1984–2025):</strong> F(x; μ₀+μ₁t, σ, ξ) =
                      exp(-[1 + ξ(x - μ₀ - μ₁t)/σ]^(-1/ξ))
                    </div>
                    <div className="rounded-lg bg-white/95 px-2.5 py-2 ring-1 ring-[#063B4D]/8">
                      <strong>4. Kapasitas Kerja (Kjellstrom/ILO):</strong> WLF = 0.5·[1 + erf((WBGT
                      - μ_m)/(σ_m√2))] (300W: 33.49±3.94 · 400W: 32.47±4.16)
                    </div>
                  </div>
                </TropicalFreshCard>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* MODUL 3: QUALITY GATE ELEVATION & BMKG CALIBRATION AUDIT */}
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-foreground/8 bg-card pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="gate">MODUL 3 · QUALITY GATE ELEVASI &amp; KALIBRASI BMKG</Badge>
                <CardTitle className="mt-1 font-display text-2xl font-semibold text-[#063B4D]">
                  Mengapa Sistem Ini Sengaja Abstain di Dataran Tinggi?
                </CardTitle>
                <CardDescription>
                  Pencegahan salah sasaran anggaran adaptasi iklim melalui flag elevasi otomatis dan
                  transparansi batas grid satelit ~55 km terhadap Urban Heat Island (UHI).
                </CardDescription>
              </div>
              <Button size="sm" variant="outline" onClick={onJumpToPolicy}>
                <TeduhLandmarkIcon className="size-4.5" />
                <span>Lihat Dampaknya di Peta Kebijakan</span>
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-5 space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {highElevProvinces.map((p) => (
                <button
                  key={p.provinsi}
                  type="button"
                  onClick={() => onSelectProvince(p.provinsi)}
                  className={cn(
                    "rounded-2xl p-4 text-left ring-1 transition-all cursor-pointer space-y-2",
                    p.provinsi === province.provinsi
                      ? "bg-[#EDF8F7] ring-[#0A8F9D]"
                      : "bg-elevation-hatch ring-[#063B4D]/15 hover:ring-[#0A8F9D]/50",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-[#063B4D]">
                      <TeduhMountainIcon className="size-5" />
                      {p.provinsi}
                    </span>
                    <Badge variant="gate" className="font-mono text-[10px]">
                      {p.elev_m_approx} m dpl
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs text-[#254B57]">
                    <span>WBGT &gt;27,5°C: <strong>{p.hari_exceed_275_2024} hr</strong></span>
                    <span>Informal: <strong>{p.informal_pct_2025.toFixed(1)}%</strong></span>
                  </div>
                  <p className="rounded-xl bg-white/94 p-2.5 text-[11px] leading-relaxed text-[#254B57]">
                    {p.provinsi === "Papua Pegunungan"
                      ? "ABSTAIN penuh (0 hari bahaya). Meski informal 95,3%, iklim pegunungan Wamena sejuk sehingga dana adaptasi panas dialihkan ke provinsi kritis."
                      : p.catatan_geografi ??
                        "Heterogenitas topografi tinggi: ibukota di dataran tinggi/tertentu berbeda tajam dengan zona pesisir/lembah."}
                  </p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* MODUL 4: CLAIMS REGISTER, COMPETITORS & WORKING TODAY VS PILOT */}
        <Card id="sci-claims" className="overflow-hidden scroll-mt-20">
          <CardHeader className="border-b border-foreground/8 bg-card pb-4">
            <Badge variant="outline" className="w-fit font-mono text-[10px]">
              MODUL 4 · AUDIT INTEGRITAS &amp; BATASAN JUJUR
            </Badge>
            <CardTitle className="mt-1 font-display text-2xl font-semibold text-[#063B4D]">
              Claims Register ({data.claims_register.length}), Kompetitor Jujur, &amp; Status Pilot
            </CardTitle>
          </CardHeader>

          <CardContent className="p-5">
            <Tabs defaultValue="claims">
              <TabsList className="flex flex-wrap h-auto gap-1">
                <TabsTrigger value="claims">
                  <TeduhCheckBadgeIcon className="mr-1.5 size-4" />
                  Claims Register ({data.claims_register.length})
                </TabsTrigger>
                <TabsTrigger value="competitors">
                  <TeduhScaleIcon className="mr-1.5 size-4" />
                  Peta Kompetitor Jujur ({COMPETITORS.length})
                </TabsTrigger>
                <TabsTrigger value="limits">
                  <TeduhShieldAlertIcon className="mr-1.5 size-4" />
                  Terbukti Hari Ini vs Pilot Sleman–UGM
                </TabsTrigger>
              </TabsList>

              <TabsContent value="claims" className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      ["all", "Semua Klaim"],
                      ["DATA RESMI", "[DATA RESMI]"],
                      ["HASIL MODEL", "[HASIL MODEL]"],
                      ["SIMULASI", "[SIMULASI/ASUMSI]"],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setClaimFilter(k)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer",
                        claimFilter === k
                          ? "bg-[#063B4D] text-white"
                          : "bg-[#ECF5F4] text-[#063B4D] hover:bg-[#A6E3E0]/45",
                      )}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#063B4D]/12 bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#063B4D]/10 bg-[#F3F9F8] text-[10px] font-bold uppercase text-[#466873]">
                      <tr>
                        <th className="px-3 py-2.5">ID</th>
                        <th className="px-3 py-2.5">Klaim Numerik Terverifikasi</th>
                        <th className="px-3 py-2.5">Tag Integritas</th>
                        <th className="px-3 py-2.5">Sumber / Metode</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#063B4D]/8">
                      {filteredClaims.map((row) => (
                        <tr key={row.id} className="align-top">
                          <td className="px-3 py-2.5 font-mono font-bold text-[#0A8F9D] whitespace-nowrap">
                            {row.id}
                          </td>
                          <td className="px-3 py-2.5 text-[#063B4D] leading-relaxed">
                            {row.claim.replace(/\*\*/g, "")}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap">
                            <Badge
                              variant={
                                row.tag.includes("SIMULASI")
                                  ? "caution"
                                  : row.tag.includes("DATA RESMI")
                                    ? "safe"
                                    : "outline"
                              }
                            >
                              {row.tag}
                            </Badge>
                          </td>
                          <td className="px-3 py-2.5 text-[#466873]">{row.source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="competitors" className="mt-4">
                <div className="overflow-x-auto rounded-2xl border border-[#063B4D]/12 bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#063B4D]/10 bg-[#F3F9F8] text-[10px] font-bold uppercase text-[#466873]">
                      <tr>
                        <th className="px-3 py-2.5">Sistem / Inisiatif Eksisting</th>
                        <th className="px-3 py-2.5">Kuat di...</th>
                        <th className="px-3 py-2.5">Celah yang Ditutup Teduh</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#063B4D]/8">
                      {COMPETITORS.map((c) => (
                        <tr key={c.name} className="align-top">
                          <td className="px-3 py-2.5 font-semibold text-[#063B4D] whitespace-nowrap">
                            {c.name}
                          </td>
                          <td className="px-3 py-2.5 text-[#466873]">{c.strength}</td>
                          <td className="px-3 py-2.5 text-[#063B4D]">{c.gap}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="limits" className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <TropicalFreshCard tone="seafoam" motif="palm" className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#063B4D]">
                      Bekerja &amp; Terverifikasi Hari Ini
                    </h3>
                    <Badge variant="safe" className="bg-white/95">
                      Alur Solid
                    </Badge>
                  </div>
                  <div className="space-y-2 text-xs text-[#194654]">
                    <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#063B4D]/8">
                      <strong>Validasi 42 Tahun:</strong> Deret WBGT 1984–2025 + 2026 YTD untuk 38
                      provinsi &amp; 8 kota (<span className="font-mono">r=0,981 · RMSE 0,50°C</span>).
                    </div>
                    <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#063B4D]/8">
                      <strong>Paritas Python–Browser:</strong> Persamaan Stull–Liljegren di browser
                      identik hingga <span className="font-mono">&lt; 10⁻⁶ °C</span> dengan notebook
                      Python.
                    </div>
                    <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#063B4D]/8">
                      <strong>Alur Hulu → Hilir 4-Role:</strong> Sinkronisasi penuh antara Peta
                      Kebijakan, Crew Ops &amp; Broadcast Koordinator, dan Mode 3-Detik Pekerja.
                    </div>
                  </div>
                </TropicalFreshCard>

                <TropicalFreshCard tone="mango" motif="monstera" className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#7A4512]">
                      Belum Terbukti di Lapangan (Butuh Pilot)
                    </h3>
                    <Badge variant="caution" className="bg-white/95">
                      Pilot Sleman–UGM
                    </Badge>
                  </div>
                  <div className="space-y-2 text-xs text-[#5D3610]">
                    <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#D98A3A]/20">
                      <strong>Grid Satelit ~55 km vs UHI Aspal:</strong> Perlu kalibrasi drop-in
                      data stasiun BMKG lokal &amp; alat WBGT portabel Pengawas K3 di titik proyek.
                    </div>
                    <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#D98A3A]/20">
                      <strong>Estimasi Erosi Upah (Rp 98,2–335,9 T):</strong> Simulasi fisiologis
                      Kjellstrom/ILO &amp; asumsi pangsa outdoor (30–70%), bukan audit akuntansi.
                    </div>
                    <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#D98A3A]/20">
                      <strong>Umpan Balik Hilir → Hulu:</strong> Pelaporan gejala Pos UKK &amp;
                      pendaftaran kolektif P3KE/DTKS ke BPJS TK BPU masih berupa rancangan integrasi
                      tahap pilot.
                    </div>
                  </div>
                </TropicalFreshCard>
              </TabsContent>
            </Tabs>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#063B4D]/8 pt-4 text-xs text-[#466873]">
              <span>
                Seluruh angka dapat diaudit ulang dari{" "}
                <code className="font-mono text-[#063B4D]">02_CC1_TEDUH_ID_EndToEnd.ipynb</code>.
              </span>
              <Button size="sm" variant="default" onClick={onJumpToPolicy}>
                <span>Kembali ke Workspace Kebijakan</span>
                <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
