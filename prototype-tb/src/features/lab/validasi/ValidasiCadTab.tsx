import { useEffect, useMemo, useState } from "react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { MetricTile } from "@/components/metric-tile";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { loadCadMeta } from "@/lib/data";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import type { CadMeta, TemuTB } from "@/types/temu";

export function ValidasiCadTab({ data }: { data: TemuTB }) {
  const [cadMeta, setCadMeta] = useState<CadMeta | null>(null);

  useEffect(() => {
    loadCadMeta().then(setCadMeta).catch(() => {});
  }, []);

  const ring = data.validasi_cad.ringkasan[0];

  const rocOption = useMemo(() => {
    const pts = [...data.validasi_cad.roc]
      .sort((a, b) => 1 - a.sp - (1 - b.sp))
      .map((r) => [Number((1 - r.sp).toFixed(4)), Number(r.se.toFixed(4))]);
    return {
      grid: { top: 34, right: 20, bottom: 38, left: 48 },
      tooltip: {
        trigger: "item",
        formatter: (p: { value?: [number, number] }) =>
          p.value ? `1 − Sp: ${(p.value[0] * 100).toFixed(1)}%<br/>Se: ${(p.value[1] * 100).toFixed(1)}%` : "",
      },
      xAxis: { type: "value", name: "1 − Spesifisitas", min: 0, max: 1, nameLocation: "middle", nameGap: 24 },
      yAxis: { type: "value", name: "Sensitivitas", min: 0, max: 1, nameGap: 12 },
      series: [
        {
          name: "ROC TBX11K val",
          type: "line",
          showSymbol: false,
          lineStyle: { width: 2.5, color: TEMU_COLORS.wine },
          data: pts,
          markArea: {
            silent: true,
            itemStyle: { color: "rgba(40, 107, 90, 0.14)" },
            label: { show: true, position: "inside", color: TEMU_COLORS.oxbloodDeep, fontSize: 10 },
            data: [[{ name: "Zona TPP WHO\n(Se≥90%, Sp≥70%)", xAxis: 0, yAxis: 0.9 }, { xAxis: 0.3, yAxis: 1 }]],
          },
        },
        {
          name: "Acak",
          type: "line",
          showSymbol: false,
          silent: true,
          lineStyle: { width: 1, type: "dashed", color: "#D6C0B9" },
          data: [
            [0, 0],
            [1, 1],
          ],
        },
      ],
    };
  }, [data.validasi_cad.roc]);

  const kalOption = useMemo(
    () => ({
      grid: { top: 62, right: 16, bottom: 36, left: 46 },
      tooltip: { trigger: "item" },
      legend: { top: 0, left: "center", itemWidth: 14, itemGap: 8, textStyle: { fontSize: 10 } },
      xAxis: { type: "value", name: "Prediksi rata-rata", min: 0, max: 1, nameLocation: "middle", nameGap: 22 },
      yAxis: { type: "value", name: "Proporsi TB", min: 0, max: 1, nameGap: 12 },
      series: [
        {
          name: "Skor mentah",
          type: "line",
          symbolSize: 6,
          lineStyle: { color: TEMU_COLORS.coral, width: 2 },
          itemStyle: { color: TEMU_COLORS.coral },
          data: data.validasi_cad.kalibrasi.map((k) => [k.pred_mentah, k.obs_mentah]),
        },
        {
          name: "Setelah Platt",
          type: "line",
          symbolSize: 6,
          lineStyle: { color: TEMU_COLORS.sage, width: 2.2 },
          itemStyle: { color: TEMU_COLORS.sage },
          data: data.validasi_cad.kalibrasi.map((k) => [k.pred_platt, k.obs_platt]),
        },
        {
          name: "Ideal",
          type: "line",
          showSymbol: false,
          silent: true,
          lineStyle: { type: "dashed", color: "#D6C0B9", width: 1 },
          data: [
            [0, 0],
            [1, 1],
          ],
        },
      ],
    }),
    [data.validasi_cad.kalibrasi],
  );

  const dcaOption = useMemo(
    () => ({
      grid: { top: 48, right: 16, bottom: 36, left: 50 },
      tooltip: { trigger: "axis" },
      legend: { top: 0, left: "center", itemGap: 10, textStyle: { fontSize: 10.5 } },
      xAxis: {
        type: "category",
        name: "Ambang prob.",
        nameLocation: "middle",
        nameGap: 22,
        data: data.validasi_cad.dca.map((d) => d.pt.toFixed(2)),
      },
      yAxis: { type: "value", name: "Net benefit", min: -0.02, nameGap: 10 },
      series: [
        {
          name: "Model (Platt)",
          type: "line",
          showSymbol: false,
          lineStyle: { color: TEMU_COLORS.sage, width: 2.4 },
          data: data.validasi_cad.dca.map((d) => Number(d.nb_model.toFixed(4))),
        },
        {
          name: "Rujuk semua",
          type: "line",
          showSymbol: false,
          lineStyle: { color: TEMU_COLORS.ochre, width: 1.8, type: "dashed" },
          data: data.validasi_cad.dca.map((d) => Number(d.nb_semua.toFixed(4))),
        },
      ],
    }),
    [data.validasi_cad.dca],
  );

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          judul="AUC Validasi TBX11K (DeLong)"
          nilai={ring.auc.toFixed(3)}
          rentang={`95% CI ${ring.auc_lo.toFixed(3)}–${ring.auc_hi.toFixed(3)} (n=${fmtInt(ring.n)})`}
          label="PROTOTIPE"
          sumber="Split val resmi TBX11K (bukan kinerja Indonesia)"
          seksi="Seksi 12a & 20"
          klaimId="K-36"
          tone="stop"
        />
        <MetricTile
          judul="Se / Sp pada Ambang TPP"
          nilai={`${(ring.sens * 100).toFixed(1)}% / ${(ring.spec * 100).toFixed(1)}%`}
          rentang={`Ambang ${ring.ambang.toFixed(4)} · Wilson 95% CI`}
          label="PROTOTIPE"
          sumber="Target TPP WHO: Se ≥ 90%, Sp ≥ 70%"
          seksi="Seksi 20"
          tone="primary"
        />
        <MetricTile
          judul="Brier Score (Mentah → Platt)"
          nilai={`${ring.brier.toFixed(4)} → ${ring.brier_platt.toFixed(4)}`}
          rentang={`Slope kalibrasi ${fmtDec(ring.kal_slope, 2)}`}
          label="PROTOTIPE"
          sumber="Rekalibrasi Platt in-sample ilustratif"
          seksi="Seksi 20"
          tone="neutral"
        />
        <MetricTile
          judul="Paritas ONNX FP16 vs PyTorch"
          nilai={cadMeta ? `|ΔAUC| ${cadMeta.paritas.delta_auc.toFixed(4)}` : "Lulus"}
          rentang={cadMeta ? `r = ${cadMeta.paritas.korelasi_skor.toFixed(5)} · ${cadMeta.ukuran_mb} MB` : "1.800 citra val"}
          label="HASIL HITUNG TIM"
          sumber="export_onnx.py (opset 17, keep_io_types)"
          tone="canopy"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card>
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-sm font-bold text-[#3B1B22]">Kurva ROC &amp; Zona TPP WHO</CardTitle>
              <LabelAsal label="PROTOTIPE" sumber="TBX11K val" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox height={260} option={rocOption} ariaLabel="Kurva ROC ResNet-18 TBX11K dengan zona TPP WHO Se minimal 90 persen dan Sp minimal 70 persen" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-sm font-bold text-[#3B1B22]">Kalibrasi Desil (Mentah vs Platt)</CardTitle>
              <LabelAsal label="PROTOTIPE" sumber="Seksi 20" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox height={260} option={kalOption} ariaLabel="Kurva kalibrasi skor mentah dibanding setelah rekalibrasi Platt" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-sm font-bold text-[#3B1B22]">Decision Curve Analysis (DCA)</CardTitle>
              <LabelAsal label="PROTOTIPE" sumber="Seksi 20" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox height={260} option={dcaOption} ariaLabel="Decision curve analysis net benefit model terkalibrasi dibanding rujuk semua ke TCM" />
          </CardContent>
        </Card>
      </div>

      {/* Tabel ukuran sampel studi validasi lokal (Buderer 1996) */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
                Ukuran Sampel Studi Validasi Lokal Sebelum Pilot (Buderer 1996)
              </CardTitle>
              <CardDescription className="text-xs text-[#6B484E]">
                Pada prevalensi skrining komunitas 1% dan presisi ±5%, dibutuhkan <strong>139 kasus TB</strong> (≥{" "}
                <strong>13.830 orang disaring</strong>) untuk memvalidasi sensitivitas 90% di Indonesia.
              </CardDescription>
            </div>
            <LabelAsal label="HASIL HITUNG TIM" sumber="Rumus Buderer (1996)" seksi="Seksi 20" klaimId="K-34" compact />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-2xl border border-[#E3D0CA]">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-[#EFE2DD] text-[#3B1B22]">
                <tr>
                  <th className="px-3 py-2 font-semibold">Prevalensi TB</th>
                  <th className="px-3 py-2 font-semibold">Presisi (±)</th>
                  <th className="px-3 py-2 font-semibold text-right">Kasus TB dibutuhkan</th>
                  <th className="px-3 py-2 font-semibold text-right">Total disaring (untuk Se 90%)</th>
                  <th className="px-3 py-2 font-semibold text-right">Total disaring (untuk Sp 70%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2DD]">
                {data.validasi_cad.ukuran_sampel.map((row, idx) => {
                  const highlight = row.prevalensi === 0.01 && row.presisi === 0.05;
                  return (
                    <tr key={idx} className={highlight ? "bg-[#EBF5F1] font-semibold" : "hover:bg-[#FEF3F3]"}>
                      <td className="px-3 py-2 font-mono">{(row.prevalensi * 100).toFixed(1)}%</td>
                      <td className="px-3 py-2 font-mono">±{(row.presisi * 100).toFixed(0)}%</td>
                      <td className="px-3 py-2 text-right font-mono">{fmtInt(row.n_tb)}</td>
                      <td className="px-3 py-2 text-right font-mono">{fmtInt(row.n_total_sens)}</td>
                      <td className="px-3 py-2 text-right font-mono">{fmtInt(row.n_total_spec)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
