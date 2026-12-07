import { useMemo } from "react";
import {
  ArrowDownRight,
  Clock,
  FileText,
  ShieldCheck,
  TrendingUp,
  Umbrella,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

  const barBaseWidth = 100;
  const barSimWidth =
    sim.baseHoursDanger > 0
      ? Math.max(2, Math.round((sim.simHoursDanger / sim.baseHoursDanger) * 100))
      : 0;

  return (
    <Card className="overflow-hidden border-[var(--border)] bg-white">
      <CardHeader className="border-b border-[var(--border)] bg-[#FDFBF8] pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                LANGKAH 3 &amp; 4 · SIMULASI &amp; TINDAK
              </Badge>
              <Badge variant="caution">[BACKTEST 2024 · SIMULASI/ASUMSI — EDITABLE]</Badge>
            </div>
            <CardTitle className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal tracking-tight">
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
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_1fr]">
          {/* LEFT: 3 Policy Levers */}
          <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[#FAF8F5] p-4">
            {/* Lever 1: Shift Schedule */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                  <Clock className="size-3.5 text-[#1F7A6E]" />
                  Tuas 1 · Jadwal Kerja Luar Ruang
                </label>
                <div className="inline-flex rounded-md border border-[var(--border)] bg-white p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => onChangeParams({ ...params, workloadW: 400 })}
                    className={cn(
                      "rounded-xs px-2 py-0.5 font-medium cursor-pointer",
                      params.workloadW === 400 ? "bg-[#1C1917] text-white" : "text-[#57534E]",
                    )}
                  >
                    400W Berat
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeParams({ ...params, workloadW: 300 })}
                    className={cn(
                      "rounded-xs px-2 py-0.5 font-medium cursor-pointer",
                      params.workloadW === 300 ? "bg-[#1C1917] text-white" : "text-[#57534E]",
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
                      "rounded-lg border p-2.5 text-left transition-all cursor-pointer",
                      params.shiftPreset === id
                        ? "border-[#1F7A6E] bg-[#1F7A6E] text-white shadow-xs"
                        : "border-[var(--border)] bg-white text-[#1C1917] hover:bg-[var(--secondary)]",
                    )}
                  >
                    <div className="text-xs font-semibold">{title}</div>
                    <div
                      className={cn(
                        "mt-0.5 font-mono text-[10px]",
                        params.shiftPreset === id ? "text-emerald-100" : "text-[#57534E]",
                      )}
                    >
                      {hours}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Lever 2: Shade Shelter Radiation Reduction */}
            <div className="space-y-2 border-t border-[var(--border)] pt-3.5">
              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-1.5 font-semibold text-[#1C1917]">
                  <Umbrella className="size-3.5 text-[#1F7A6E]" />
                  Tuas 2 · Shelter Teduh &amp; Naungan (Blok Radiasi Surya)
                </label>
                <span className="font-mono font-semibold tabular-nums text-[#1F7A6E]">
                  {params.shelterPct}% reduksi
                </span>
              </div>
              <Slider
                min={0}
                max={80}
                step={10}
                value={[params.shelterPct]}
                onValueChange={([v]) => onChangeParams({ ...params, shelterPct: v })}
              />
              <div className="flex justify-between text-[11px] text-[#57534E]">
                <span>0% (Terik penuh)</span>
                <span>40% (Paranet / pohon)</span>
                <span>80% (Tenda / kanopi penuh)</span>
              </div>
            </div>

            {/* Lever 3: APBD BPJS TK BPU Subsidy Calculator */}
            <div className="space-y-2.5 border-t border-[var(--border)] pt-3.5">
              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-1.5 font-semibold text-[#1C1917]">
                  <ShieldCheck className="size-3.5 text-[#1F7A6E]" />
                  Tuas 3 · Target Subsidi APBD BPJS TK BPU (Rp 16.800/bln)
                </label>
                <span className="font-mono font-semibold tabular-nums text-[#1F7A6E]">
                  {params.bpuCoveragePct}% sasaran
                </span>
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
                <span className="text-[#57534E]">Asumsi pangsa informal luar ruang:</span>
                <div className="inline-flex rounded-md border border-[var(--border)] bg-white p-0.5 text-[11px]">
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
                        "rounded-xs px-2 py-0.5 font-medium cursor-pointer",
                        params.outdoorSharePct === pct
                          ? "bg-[#1F7A6E] text-white"
                          : "text-[#57534E] hover:text-[#1C1917]",
                      )}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Real-World Precedent Anchor: Perbup Sleman No. 45/2022 */}
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
              <strong>Preseden Hukum Nyata (Tuan Rumah UGM):</strong>{" "}
              <em>Perbup Sleman No. 45 Tahun 2022</em> sudah menyubsidi iuran{" "}
              <strong>BPJS TK BPU Rp 16.800/orang/bln</strong> (JKK + JKM) melalui APBD &amp;
              DBHCHT bagi buruh tani, tukang parkir, dan pekerja rentan. TEDUH-ID memperluas
              penargetannya berbasis peta risiko WBGT!
            </div>
          </div>

          {/* RIGHT: Dual-State En-ROADS Output Dashboard */}
          <div className="flex flex-col justify-between space-y-4">
            {/* Baseline vs Scenario Visual Bar Comparison */}
            <div className="rounded-xl border border-[var(--border)] bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  Backtest Jam Bahaya Rekor Panas 2024
                </span>
                <Badge variant={sim.reductionPct >= 50 ? "safe" : sim.reductionPct > 0 ? "caution" : "secondary"}>
                  <ArrowDownRight className="size-3.5" />
                  -{sim.reductionPct.toFixed(1)}% jam bahaya
                </Badge>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#57534E]">Baseline (08–16 Tanpa Naungan)</span>
                    <span className="font-mono font-semibold tabular-nums text-[#B91C1C]">
                      {sim.baseHoursDanger.toLocaleString("id-ID")} jam/thn
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-[var(--secondary)]">
                    <div
                      className="h-full rounded-full bg-[#B91C1C] transition-all duration-300"
                      style={{ width: `${barBaseWidth}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-[#1C1917]">Skenario TEDUH-ID Aktif</span>
                    <span className="font-mono font-semibold tabular-nums text-[#1F7A6E]">
                      {sim.simHoursDanger.toLocaleString("id-ID")} jam/thn
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-[var(--secondary)]">
                    <div
                      className="h-full rounded-full bg-[#1F7A6E] transition-all duration-300"
                      style={{ width: `${barSimWidth}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="rounded-lg bg-[#FAF8F5] p-3 border border-[var(--border)]">
                  <div className="text-[11px] text-[#57534E]">WLF Beban {params.workloadW}W</div>
                  <div className="mt-1 flex items-baseline gap-1.5 font-mono">
                    <span className="text-sm line-through text-[#78716C] tabular-nums">
                      {sim.baseWlfPct.toFixed(1)}%
                    </span>
                    <span className="text-lg font-bold text-[#1F7A6E] tabular-nums">
                      {sim.simWlfPct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="text-[11px] text-[#1F7A6E]">
                    Hemat {sim.wlfSavedPp.toFixed(1)} poin produktivitas
                  </div>
                </div>

                <div className="rounded-lg bg-[#FAF8F5] p-3 border border-[var(--border)]">
                  <div className="text-[11px] text-[#57534E]">Erosi Upah Teredam</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#1C1917] tabular-nums">
                    Rp {sim.econSavedTriliunRp.toFixed(2)} T
                    <span className="text-xs font-normal text-[#57534E]">/thn</span>
                  </div>
                  <div className="text-[11px] text-[#57534E]">
                    dari total Rp {sim.econLossBaseTriliunRp.toFixed(2)} T (asumsi {params.outdoorSharePct}%)
                  </div>
                </div>
              </div>
            </div>

            {/* APBD BPU Fiscal Box */}
            <div className="rounded-xl border border-[#1F7A6E]/30 bg-[#E6F3F0]/45 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#11423B]">
                  Kalkulator Subsidi APBD BPJS TK BPU ({province.provinsi})
                </span>
                <Badge variant="safe">Rp 16.800 / bln</Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white p-2.5 border border-[#1F7A6E]/15">
                  <div className="text-[10px] text-[#57534E]">Pekerja Terlindungi</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-[#1C1917] tabular-nums">
                    {Math.round(sim.bpuWorkersCoveredRibu).toLocaleString("id-ID")} rb
                  </div>
                </div>
                <div className="rounded-lg bg-white p-2.5 border border-[#1F7A6E]/15">
                  <div className="text-[10px] text-[#57534E]">Anggaran APBD/thn</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-[#1F7A6E] tabular-nums">
                    Rp {sim.bpuCostMiliarRpYr.toFixed(1)} M
                  </div>
                </div>
                <div className="rounded-lg bg-white p-2.5 border border-[#1F7A6E]/15">
                  <div className="text-[10px] text-[#57534E]">Rasio Hemat : BPU</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-[#EA580C] tabular-nums">
                    {sim.benefitCostRatio > 0 ? `${sim.benefitCostRatio.toFixed(1)}×` : "—"}
                  </div>
                </div>
              </div>
            </div>

            {/* CMIP6 2035 & 2050 Escalation Strip */}
            <div className="rounded-xl border border-[var(--border)] bg-[#FAF8F5] p-3.5 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-[#1C1917]">
                <TrendingUp className="size-3.5 text-[#EA580C]" />
                Radar CMIP6 2050 ({province.provinsi}): Kenapa Shift Saja Tidak Cukup
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 font-mono tabular-nums text-[11px]">
                <div className="rounded-md bg-white p-2 border border-[var(--border)]">
                  <div className="text-[#57534E]">Baseline 2024</div>
                  <div className="font-semibold text-[#1C1917]">
                    {province.work_hrs_gt_275_2024} jam/thn
                  </div>
                </div>
                <div className="rounded-md bg-white p-2 border border-amber-200">
                  <div className="text-amber-800">2050 SSP2-4.5</div>
                  <div className="font-semibold text-amber-900">
                    {province.hrs275_ssp245_2050} jam/thn
                  </div>
                </div>
                <div className="rounded-md bg-white p-2 border border-red-200">
                  <div className="text-red-800">2050 SSP5-8.5</div>
                  <div className="font-semibold text-red-900">
                    {province.hrs275_ssp585_2050} jam/thn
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
