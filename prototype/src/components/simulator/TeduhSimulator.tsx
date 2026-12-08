import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import {
  TeduhActivityIcon,
  TeduhCalendarIcon,
  TeduhClockIcon,
  TeduhDocumentIcon,
  TeduhFlameIcon,
  TeduhLandmarkIcon,
  TeduhScaleIcon,
  TeduhShieldCheckIcon,
  TeduhSunWorkerIcon,
  TeduhTrendUpIcon,
  TeduhUmbrellaIcon,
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
import {
  TropicalFreshCard,
  TropicalWaveSunWatermark,
} from "@/components/ui/tropical-brand";
import {
  runProvinceSimulation,
  type SimulationParams,
  type SimulationResult,
} from "@/lib/wbgt-physics";
import { cn } from "@/lib/utils";
import type {
  BpuTariffScheme,
  CityCaseStudy,
  FundingMixPreset,
  ProvinceRecord,
  TeduhMasterV2,
} from "@/types/teduh";

interface TeduhSimulatorProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  params: SimulationParams;
  onChangeParams: (next: SimulationParams) => void;
  onPrintPolicyBrief: () => void;
  onOpenScienceLab: () => void;
  onHandoffToCoordinator: () => void;
}

const FUNDING_MIXES: Record<
  FundingMixPreset,
  {
    label: string;
    desc: string;
    shares: Array<{ key: string; label: string; pct: number; color: string }>;
  }
> = {
  apbd_only: {
    label: "100% APBD",
    desc: "Skema tunggal APBD Kab/Kota & Provinsi",
    shares: [{ key: "apbd", label: "APBD Daerah", pct: 100, color: "#0A8F9D" }],
  },
  sleman_blend: {
    label: "Model Sleman",
    desc: "Preseden Perbup 45/2022: APBD + DBHCHT + Dana Desa",
    shares: [
      { key: "apbd", label: "APBD", pct: 50, color: "#0A8F9D" },
      { key: "dbhcht", label: "DBHCHT", pct: 30, color: "#6B8F3D" },
      { key: "danadesa", label: "Dana Desa", pct: 20, color: "#D98A3A" },
    ],
  },
  gotong_royong: {
    label: "Bauran 4 Pintu",
    desc: "APBD + DBHCHT + Dana Desa + CSR SERTAKAN",
    shares: [
      { key: "apbd", label: "APBD", pct: 35, color: "#0A8F9D" },
      { key: "dbhcht", label: "DBHCHT", pct: 25, color: "#6B8F3D" },
      { key: "danadesa", label: "Dana Desa", pct: 20, color: "#D98A3A" },
      { key: "csr", label: "CSR SERTAKAN", pct: 20, color: "#B8227B" },
    ],
  },
};

export function TeduhSimulator({
  data,
  province,
  activeCity,
  params,
  onChangeParams,
  onPrintPolicyBrief,
  onOpenScienceLab,
  onHandoffToCoordinator,
}: TeduhSimulatorProps) {
  const [fundingMix, setFundingMix] = useState<FundingMixPreset>("sleman_blend");
  const tariffScheme: BpuTariffScheme = params.tariffScheme ?? "reguler";
  const heatmap = activeCity?.heatmap_12x12 ?? data.heatmaps_38prov[province.provinsi];

  const sim: SimulationResult = useMemo(
    () => runProvinceSimulation(province, heatmap, params),
    [province, heatmap, params],
  );

  const remainingPct =
    sim.baseHoursDanger > 0
      ? Math.max(0, Math.min(100, (sim.simHoursDanger / sim.baseHoursDanger) * 100))
      : 0;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-foreground/8 bg-card pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                LANGKAH 3 &amp; 4 · SIMULASI &amp; TINDAK
              </Badge>
              <Badge variant="caution">[BACKTEST 2024 · SIMULASI/ASUMSI — EDITABLE]</Badge>
            </div>
            <CardTitle className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#063B4D]">
              Simulator Protokol Adaptasi &amp; APBD BPJS BPU: {province.provinsi}
            </CardTitle>
            <CardDescription className="mt-0.5 max-w-2xl">
              Geser 3 tuas kebijakan di bawah untuk memutar ulang cuaca jam-jaman rekor panas 2024
              secara instan (<em>zero-latency</em>) dan menghitung kebutuhan subsidi APBD BPJS TK BPU
              Rp 16.800/pekerja/bulan.
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={onOpenScienceLab}>
              Audit di Lab Sains
            </Button>
            <Button variant="canopy" size="sm" onClick={onHandoffToCoordinator}>
              <span>Teruskan ke Koordinator</span>
              <ArrowRight className="size-3.5" />
            </Button>
            <Button size="sm" onClick={onPrintPolicyBrief}>
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/95">
                <TeduhDocumentIcon className="size-3.5" />
              </span>
              <span>Cetak Policy Brief PDF</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-5">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.02fr_1fr]">
          {/* LEFT: 3 Policy Levers */}
          <div className="flex flex-col justify-between space-y-4 rounded-xl bg-muted/35 p-4.5 ring-1 ring-foreground/10">
            <div className="space-y-4">
              {/* Lever 1: Shift Schedule */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9 rounded-xl after:border-0">
                      <AvatarFallback className="rounded-xl bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/18">
                        <TeduhClockIcon className="size-6" />
                      </AvatarFallback>
                    </Avatar>
                    <label className="text-xs font-semibold text-foreground">
                      Tuas 1 · Jadwal Kerja Luar Ruang
                    </label>
                  </div>
                  <div className="inline-flex rounded-lg bg-card p-0.5 text-[11px] ring-1 ring-foreground/10">
                    <button
                      type="button"
                      onClick={() => onChangeParams({ ...params, workloadW: 400 })}
                      className={cn(
                        "rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer",
                        params.workloadW === 400
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      400W Berat
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeParams({ ...params, workloadW: 300 })}
                      className={cn(
                        "rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer",
                        params.workloadW === 300
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      300W Sedang
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ["baseline", "Standar", "08–16 LST"],
                      ["teduh", "Shift TEDUH", "06–11 + 15–17"],
                      ["fajar", "Fajar Ringkas", "06–10 + 15–17"],
                    ] as const
                  ).map(([id, title, hours]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeParams({ ...params, shiftPreset: id })}
                      className={cn(
                        "rounded-xl p-2.5 text-left transition-all cursor-pointer",
                        params.shiftPreset === id
                          ? "bg-primary text-primary-foreground shadow-xs ring-1 ring-primary"
                          : "bg-card text-foreground ring-1 ring-foreground/10 hover:bg-secondary/70",
                      )}
                    >
                      <div className="text-xs font-semibold">{title}</div>
                      <div
                        className={cn(
                          "mt-0.5 font-mono text-[10px]",
                          params.shiftPreset === id ? "text-emerald-100" : "text-muted-foreground",
                        )}
                      >
                        {hours}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Lever 2: Shade Shelter Radiation Reduction */}
              <div className="space-y-2.5 border-t border-[#063B4D]/8 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9 rounded-xl after:border-0">
                      <AvatarFallback className="rounded-xl bg-[#F3F7ED] ring-1 ring-[#6B8F3D]/20">
                        <TeduhUmbrellaIcon className="size-6" />
                      </AvatarFallback>
                    </Avatar>
                    <label className="font-semibold text-foreground">
                      Tuas 2 · Shelter Teduh &amp; Naungan
                    </label>
                  </div>
                  <Badge variant="canopy" className="font-mono tabular-nums">
                    {params.shelterPct}% reduksi rad.
                  </Badge>
                </div>
                <Slider
                  min={0}
                  max={80}
                  step={10}
                  value={[params.shelterPct]}
                  onValueChange={([v]) => onChangeParams({ ...params, shelterPct: v })}
                />
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>0% (Terik penuh)</span>
                  <span>40% (Paranet / pohon)</span>
                  <span>80% (Tenda / kanopi)</span>
                </div>
              </div>

              {/* Lever 3: APBD BPJS TK BPU Subsidy Calculator */}
              <div className="space-y-2.5 border-t border-foreground/8 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9 rounded-xl after:border-0">
                      <AvatarFallback className="rounded-xl bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/18">
                        <TeduhShieldCheckIcon className="size-6" />
                      </AvatarFallback>
                    </Avatar>
                    <label className="font-semibold text-foreground">
                      Tuas 3 · Target Subsidi APBD BPU
                    </label>
                  </div>
                  <Badge variant="safe" className="font-mono tabular-nums">
                    {params.bpuCoveragePct}% sasaran
                  </Badge>
                </div>
                <Slider
                  min={10}
                  max={100}
                  step={5}
                  value={[params.bpuCoveragePct]}
                  onValueChange={([v]) => onChangeParams({ ...params, bpuCoveragePct: v })}
                />

                {/* Sensitivity Band Selector */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <span className="text-muted-foreground">Asumsi pangsa informal luar ruang:</span>
                  <div className="inline-flex rounded-lg bg-card p-0.5 text-[11px] ring-1 ring-foreground/10">
                    {([
                      [30, "Low 30%"],
                      [50, "Mid 50%"],
                      [70, "High 70%"],
                    ] as const).map(([pct, lbl]) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => onChangeParams({ ...params, outdoorSharePct: pct })}
                        className={cn(
                          "rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer",
                          params.outdoorSharePct === pct
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* BPU Tariff Scheme Toggle (Reguler Rp 16.800 vs Diskon 50% Ojol/Informal Rp 8.400) */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <span className="text-muted-foreground">Skema tarif JKK+JKM BPU:</span>
                  <div className="inline-flex rounded-lg bg-card p-0.5 text-[11px] ring-1 ring-foreground/10">
                    {(
                      [
                        ["reguler", "Reguler Rp 16.800"],
                        ["diskon50", "Diskon 50% · Rp 8.400"],
                      ] as const
                    ).map(([id, lbl]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onChangeParams({ ...params, tariffScheme: id })}
                        className={cn(
                          "rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer",
                          tariffScheme === id
                            ? "bg-[#6B8F3D] text-white"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Real-World Precedent Anchor: Perbup Sleman No. 45/2022 (Fresh Canopy Botanical Card) */}
            <TropicalFreshCard tone="canopy" motif="monstera" className="p-4 sm:p-4.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-10 shrink-0 rounded-xl after:border-0 shadow-xs">
                    <AvatarFallback className="rounded-xl bg-white ring-1 ring-[#6B8F3D]/20">
                      <TeduhLandmarkIcon className="size-6.5" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-display text-xs font-semibold text-[#063B4D]">
                      Preseden Hukum Nyata · Tuan Rumah UGM
                    </div>
                    <div className="text-[11px] font-medium text-[#3F5821]">
                      Perbup Sleman No. 45 Tahun 2022
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-[#6B8F3D] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white shadow-xs">
                  Rp 16.800 / bln
                </span>
              </div>

              <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#6B8F3D]/18 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-[#F3F8EC] px-2 py-0.5 text-[10px] font-semibold text-[#3F5821]">
                    JKK + JKM BPJS TK BPU
                  </span>
                  <span className="rounded-md bg-[#EDF8F7] px-2 py-0.5 text-[10px] font-semibold text-[#0A8F9D]">
                    Sumber APBD &amp; DBHCHT
                  </span>
                  <span className="rounded-md bg-[#FDF7EE] px-2 py-0.5 text-[10px] font-semibold text-[#8A5016]">
                    Buruh Tani · Parkir · Rentan
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#254B57]">
                  Kabupaten Sleman sudah membuktikan subsidi iuran BPU lewat APBD dapat berjalan.{" "}
                  <strong className="text-[#063B4D]">Teduh</strong> memperluas penargetannya ke
                  38 provinsi berbasis peta risiko WBGT terverifikasi.
                </p>
              </div>
            </TropicalFreshCard>
          </div>

          {/* RIGHT: Dual-State En-ROADS Output Dashboard (Fresh Tropical Layered Cards) */}
          <div className="flex flex-col justify-between gap-4">
            {/* Baseline vs Scenario Segmented Card */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#EDF8F7]/65 via-white to-white p-4.5 ring-1 ring-[#063B4D]/10 space-y-4">
              <TropicalWaveSunWatermark className="absolute -right-8 -top-6 size-40 text-[#0A8F9D]/10" />
              <div className="relative flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Backtest Jam Bahaya Rekor Panas 2024
                  </span>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-[#0A8F9D]">
                      -{sim.reductionPct.toFixed(1)}%
                    </span>
                    <span className="text-xs font-medium text-[#466873]">
                      ({sim.hoursSaved.toLocaleString("id-ID")} jam terpangkas)
                    </span>
                  </div>
                </div>
                <Badge
                  variant={sim.reductionPct >= 50 ? "safe" : sim.reductionPct > 0 ? "caution" : "secondary"}
                >
                  <ArrowDownRight className="size-3.5" />
                  Sisa {remainingPct.toFixed(0)}% jam bahaya
                </Badge>
              </div>

              {/* 24-Segment Pill BarChart echoing shadcn-studio-chart-component-01 */}
              <div className="relative space-y-2 rounded-xl bg-white/92 p-3 ring-1 ring-[#063B4D]/8">
                <SegmentedProgressBar
                  percentage={sim.reductionPct}
                  ariaLabel={`Reduksi jam bahaya ${province.provinsi}: ${sim.reductionPct.toFixed(1)}%`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                  <span className="text-muted-foreground">
                    Baseline 08–16:{" "}
                    <strong className="font-mono text-[#B8227B] tabular-nums">
                      {sim.baseHoursDanger.toLocaleString("id-ID")} jam/thn
                    </strong>
                  </span>
                  <span className="text-muted-foreground">
                    Skenario Aktif:{" "}
                    <strong className="font-mono text-[#0A8F9D] tabular-nums">
                      {sim.simHoursDanger.toLocaleString("id-ID")} jam/thn
                    </strong>
                  </span>
                </div>
              </div>

              <div className="relative grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <MetricTile
                  compact
                  icon={TeduhActivityIcon}
                  label={`WLF Beban ${params.workloadW}W`}
                  value={
                    <span className="inline-flex items-baseline gap-1.5">
                      <span className="text-xs line-through font-normal text-muted-foreground">
                        {sim.baseWlfPct.toFixed(1)}%
                      </span>
                      <span>{sim.simWlfPct.toFixed(1)}%</span>
                    </span>
                  }
                  caption={`Hemat ${sim.wlfSavedPp.toFixed(1)} pp produktivitas`}
                  tone="primary"
                />
                <MetricTile
                  compact
                  icon={TeduhWalletIcon}
                  label="Erosi Upah Teredam"
                  value={`Rp ${sim.econSavedTriliunRp.toFixed(2)} T/thn`}
                  caption={`dari Rp ${sim.econLossBaseTriliunRp.toFixed(2)} T (${params.outdoorSharePct}% out)`}
                  tone="neutral"
                />
              </div>
            </div>

            {/* APBD BPU Fiscal Box + 4-Channel Funding Mix (Fresh Seafoam Palm Card) */}
            <TropicalFreshCard tone="seafoam" motif="palm" className="p-4 sm:p-4.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-9 rounded-xl after:border-0 shadow-xs">
                    <AvatarFallback className="rounded-xl bg-white ring-1 ring-[#0A8F9D]/20">
                      <TeduhShieldCheckIcon className="size-6" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-display text-xs sm:text-sm font-semibold text-[#063B4D]">
                    Kalkulator Subsidi BPJS TK BPU ({province.provinsi})
                  </span>
                </div>
                <Badge variant="safe" className="bg-white/95 font-mono">
                  Rp {sim.bpuMonthlyTariffRp.toLocaleString("id-ID")} / bln
                </Badge>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <MetricTile
                  compact
                  icon={TeduhUsersIcon}
                  label="Terlindungi"
                  value={`${Math.round(sim.bpuWorkersCoveredRibu).toLocaleString("id-ID")} rb`}
                  tone="neutral"
                />
                <MetricTile
                  compact
                  icon={TeduhShieldCheckIcon}
                  label="Total Pagu / Thn"
                  value={`Rp ${sim.bpuCostMiliarRpYr.toFixed(1)} M`}
                  tone="primary"
                />
                <MetricTile
                  compact
                  icon={TeduhScaleIcon}
                  label="Rasio Hemat"
                  value={sim.benefitCostRatio > 0 ? `${sim.benefitCostRatio.toFixed(1)}×` : "—"}
                  tone="danger"
                />
              </div>

              {/* 4-Channel Indonesian Public & CSR Funding Mix */}
              <div className="rounded-xl bg-white/94 p-3 ring-1 ring-[#063B4D]/8 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#063B4D]">
                    Bauran Kanal Pembiayaan (Inpres 2/2021 · SERTAKAN)
                  </span>
                  <div className="inline-flex rounded-lg bg-[#ECF5F4] p-0.5 text-[10px]">
                    {(Object.keys(FUNDING_MIXES) as FundingMixPreset[]).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setFundingMix(k)}
                        className={cn(
                          "rounded-md px-2 py-0.5 font-semibold transition-colors cursor-pointer",
                          fundingMix === k
                            ? "bg-[#063B4D] text-white"
                            : "text-[#466873] hover:text-[#063B4D]",
                        )}
                      >
                        {FUNDING_MIXES[k].label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stacked Bar */}
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#ECF5F4]">
                  {FUNDING_MIXES[fundingMix].shares.map((s) => (
                    <div
                      key={s.key}
                      style={{ width: `${s.pct}%`, backgroundColor: s.color }}
                      title={`${s.label}: ${s.pct}%`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  {FUNDING_MIXES[fundingMix].shares.map((s) => {
                    const shareMiliar = (sim.bpuCostMiliarRpYr * s.pct) / 100;
                    return (
                      <span key={s.key} className="inline-flex items-center gap-1.5 text-[#254B57]">
                        <span
                          className="size-2 rounded-full"
                          style={{ backgroundColor: s.color }}
                        />
                        <span className="font-semibold text-[#063B4D]">{s.label}</span>
                        <span className="font-mono tabular-nums">
                          {s.pct}% (Rp {shareMiliar.toFixed(1)} M)
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </TropicalFreshCard>

            {/* CMIP6 2050 Escalation Strip (Fresh Blush Warm Tropical Card) */}
            <TropicalFreshCard tone="blush" motif="wave" className="p-4 sm:p-4.5 space-y-3 text-xs">
              <div className="flex items-center gap-2.5">
                <Avatar className="size-9 rounded-xl after:border-0 shadow-xs">
                  <AvatarFallback className="rounded-xl bg-white ring-1 ring-[#C65A4B]/20">
                    <TeduhTrendUpIcon className="size-6" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-display text-xs sm:text-sm font-semibold text-[#063B4D]">
                    Radar CMIP6 2050 ({province.provinsi})
                  </div>
                  <div className="text-[11px] text-[#7D3A30]">
                    Mengapa geser shift saja tidak cukup tanpa naungan &amp; proteksi sosial
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 font-mono tabular-nums text-[11px]">
                <div className="flex items-center gap-2.5 rounded-xl bg-white/95 p-2.5 ring-1 ring-[#063B4D]/10">
                  <Avatar className="size-9 shrink-0 rounded-xl after:border-0">
                    <AvatarFallback className="rounded-xl bg-[#F4F8F9] ring-1 ring-[#063B4D]/12">
                      <TeduhCalendarIcon className="size-5.5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-sans text-[10px] font-medium text-[#466873]">Baseline 2024</div>
                    <div className="text-sm font-semibold text-[#063B4D]">
                      {province.work_hrs_gt_275_2024} <span className="text-[10px] font-normal">jam</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/95 p-2.5 ring-1 ring-[#D98A3A]/35">
                  <Avatar className="size-9 shrink-0 rounded-xl after:border-0">
                    <AvatarFallback className="rounded-xl bg-[#FCF6EC] ring-1 ring-[#D98A3A]/22">
                      <TeduhSunWorkerIcon className="size-5.5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-sans text-[10px] font-medium text-[#8A5016]">2050 SSP2-4.5</div>
                    <div className="text-sm font-semibold text-[#7A4512]">
                      {province.hrs275_ssp245_2050} <span className="text-[10px] font-normal">jam</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/95 p-2.5 ring-1 ring-[#B8227B]/30">
                  <Avatar className="size-9 shrink-0 rounded-xl after:border-0">
                    <AvatarFallback className="rounded-xl bg-[#FBF0F7] ring-1 ring-[#B8227B]/18">
                      <TeduhFlameIcon className="size-5.5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-sans text-[10px] font-medium text-[#8E165D]">2050 SSP5-8.5</div>
                    <div className="text-sm font-semibold text-[#7A1250]">
                      {province.hrs275_ssp585_2050} <span className="text-[10px] font-normal">jam</span>
                    </div>
                  </div>
                </div>
              </div>
            </TropicalFreshCard>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
