import { useMemo } from "react";
import {
  Activity,
  ArrowDownRight,
  Calendar,
  Clock,
  FileText,
  Flame,
  Scale,
  ShieldCheck,
  SunMedium,
  TrendingUp,
  Umbrella,
  Users,
  Wallet,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricTile } from "@/components/ui/metric-tile";
import { SegmentedProgressBar } from "@/components/ui/shadcn-studio-chart-component-01";
import { Slider } from "@/components/ui/slider";
import {
  runProvinceSimulation,
  type SimulationParams,
  type SimulationResult,
} from "@/lib/wbgt-physics";
import { cn } from "@/lib/utils";
import type { CityCaseStudy, ProvinceRecord, TeduhMasterV2 } from "@/types/teduh";

interface TeduhSimulatorProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  params: SimulationParams;
  onChangeParams: (next: SimulationParams) => void;
  onPrintPolicyBrief: () => void;
  onOpenAudit: () => void;
}

export function TeduhSimulator({
  data,
  province,
  activeCity,
  params,
  onChangeParams,
  onPrintPolicyBrief,
  onOpenAudit,
}: TeduhSimulatorProps) {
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
            <Button variant="outline" size="sm" onClick={onOpenAudit}>
              Buka Hitungannya
            </Button>
            <Button size="sm" onClick={onPrintPolicyBrief}>
              <FileText className="size-3.5" />
              <span>Cetak Policy Brief (PDF 1 Hlm)</span>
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
                    <Avatar className="size-7.5 rounded-lg after:border-0">
                      <AvatarFallback className="rounded-lg bg-primary/10 text-primary">
                        <Clock className="size-3.5" />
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
                    <Avatar className="size-7.5 rounded-lg after:border-0">
                      <AvatarFallback className="rounded-lg bg-[#6B8F3D]/16 text-[#55742E]">
                        <Umbrella className="size-3.5" />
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
                    <Avatar className="size-7.5 rounded-lg after:border-0">
                      <AvatarFallback className="rounded-lg bg-primary/10 text-primary">
                        <ShieldCheck className="size-3.5" />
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
              </div>
            </div>

            {/* Real-World Precedent Anchor: Perbup Sleman No. 45/2022 */}
            <div className="rounded-xl bg-[#6B8F3D]/10 p-3.5 text-xs text-[#2E4217] ring-1 ring-[#6B8F3D]/25">
              <strong>Preseden Hukum Nyata (Tuan Rumah UGM):</strong>{" "}
              <em>Perbup Sleman No. 45 Tahun 2022</em>{" "}sudah menyubsidi iuran{" "}
              <strong>BPJS TK BPU Rp 16.800/orang/bln</strong> (JKK + JKM) melalui APBD &amp;
              DBHCHT bagi buruh tani, tukang parkir, dan pekerja rentan. TEDUH-ID memperluas
              penargetannya berbasis peta risiko WBGT!
            </div>
          </div>

          {/* RIGHT: Dual-State En-ROADS Output Dashboard (shadcn-studio layered cards) */}
          <div className="flex flex-col justify-between gap-4">
            {/* Baseline vs Scenario Segmented Card */}
            <div className="rounded-xl bg-card p-4.5 ring-1 ring-foreground/10 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Backtest Jam Bahaya Rekor Panas 2024
                  </span>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-primary">
                      -{sim.reductionPct.toFixed(1)}%
                    </span>
                    <span className="text-xs text-muted-foreground">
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
              <div className="space-y-2">
                <SegmentedProgressBar
                  percentage={sim.reductionPct}
                  ariaLabel={`Reduksi jam bahaya ${province.provinsi}: ${sim.reductionPct.toFixed(1)}%`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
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

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <MetricTile
                  compact
                  icon={Activity}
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
                  icon={Wallet}
                  label="Erosi Upah Teredam"
                  value={`Rp ${sim.econSavedTriliunRp.toFixed(2)} T/thn`}
                  caption={`dari Rp ${sim.econLossBaseTriliunRp.toFixed(2)} T (${params.outdoorSharePct}% out)`}
                  tone="neutral"
                />
              </div>
            </div>

            {/* APBD BPU Fiscal Box */}
            <div className="rounded-xl bg-[#A6E3E0]/32 p-4 ring-1 ring-[#0A8F9D]/25 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#063B4D]">
                  Kalkulator Subsidi APBD BPJS TK BPU ({province.provinsi})
                </span>
                <Badge variant="safe">Rp 16.800 / bln</Badge>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <MetricTile
                  compact
                  icon={Users}
                  label="Terlindungi"
                  value={`${Math.round(sim.bpuWorkersCoveredRibu).toLocaleString("id-ID")} rb`}
                  tone="neutral"
                />
                <MetricTile
                  compact
                  icon={ShieldCheck}
                  label="APBD / Thn"
                  value={`Rp ${sim.bpuCostMiliarRpYr.toFixed(1)} M`}
                  tone="primary"
                />
                <MetricTile
                  compact
                  icon={Scale}
                  label="Rasio Hemat"
                  value={sim.benefitCostRatio > 0 ? `${sim.benefitCostRatio.toFixed(1)}×` : "—"}
                  tone="danger"
                />
              </div>
            </div>

            {/* CMIP6 2050 Escalation Strip */}
            <div className="rounded-xl bg-card p-4 ring-1 ring-[#063B4D]/10 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#063B4D]">
                <Avatar className="size-6.5 rounded-md after:border-0">
                  <AvatarFallback className="rounded-md bg-[#F6B7B4]/45 text-[#C65A4B]">
                    <TrendingUp className="size-3.5" />
                  </AvatarFallback>
                </Avatar>
                <span>Radar CMIP6 2050 ({province.provinsi}): Kenapa Shift Saja Tidak Cukup</span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 font-mono tabular-nums text-[11px]">
                <div className="flex items-center gap-2.5 rounded-xl bg-[#ECF5F4] p-2.5 ring-1 ring-[#063B4D]/10">
                  <Avatar className="size-7.5 shrink-0 rounded-lg after:border-0">
                    <AvatarFallback className="rounded-lg bg-[#063B4D]/10 text-[#063B4D]">
                      <Calendar className="size-3.5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-sans text-[10px] font-medium text-[#466873]">Baseline 2024</div>
                    <div className="text-sm font-semibold text-[#063B4D]">
                      {province.work_hrs_gt_275_2024} <span className="text-[10px] font-normal">jam</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[#D98A3A]/12 p-2.5 ring-1 ring-[#D98A3A]/35">
                  <Avatar className="size-7.5 shrink-0 rounded-lg after:border-0">
                    <AvatarFallback className="rounded-lg bg-[#D98A3A]/20 text-[#9A5A17]">
                      <SunMedium className="size-3.5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-sans text-[10px] font-medium text-[#8A5016]">2050 SSP2-4.5</div>
                    <div className="text-sm font-semibold text-[#7A4512]">
                      {province.hrs275_ssp245_2050} <span className="text-[10px] font-normal">jam</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[#B8227B]/10 p-2.5 ring-1 ring-[#B8227B]/30">
                  <Avatar className="size-7.5 shrink-0 rounded-lg after:border-0">
                    <AvatarFallback className="rounded-lg bg-[#B8227B]/16 text-[#B8227B]">
                      <Flame className="size-3.5" />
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
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
