import { useMemo } from "react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import type { TemuTB } from "@/types/temu";

const PAL5 = [TEMU_COLORS.muted, TEMU_COLORS.mango, TEMU_COLORS.teal, TEMU_COLORS.bougainvillea, TEMU_COLORS.coral];

export function SkenarioTab({ data }: { data: TemuTB }) {
  const tahun = data.skenario[0]?.tahun ?? [];

  const incOption = useMemo(
    () => ({
      grid: { top: 38, right: 16, bottom: 32, left: 48 },
      tooltip: { trigger: "axis" },
      legend: { top: 0, type: "scroll" },
      xAxis: { type: "category", data: tahun },
      yAxis: { type: "value", name: "/100k", min: 0 },
      series: data.skenario.map((s, i) => ({
        name: s.skenario,
        type: "line",
        showSymbol: false,
        lineStyle: { width: 2.3, color: PAL5[i % PAL5.length] },
        itemStyle: { color: PAL5[i % PAL5.length] },
        data: s.insidensi,
        markLine:
          i === 0
            ? {
                silent: true,
                symbol: "none",
                data: [{ yAxis: 65, lineStyle: { color: TEMU_COLORS.lagoon, type: "dashed" }, label: { formatter: "Target 65" } }],
              }
            : undefined,
      })),
    }),
    [data.skenario, tahun],
  );

  const mortOption = useMemo(
    () => ({
      grid: { top: 38, right: 16, bottom: 32, left: 48 },
      tooltip: { trigger: "axis" },
      legend: { top: 0, type: "scroll" },
      xAxis: { type: "category", data: tahun },
      yAxis: { type: "value", name: "/100k", min: 0 },
      series: data.skenario.map((s, i) => ({
        name: s.skenario,
        type: "line",
        showSymbol: false,
        lineStyle: { width: 2.3, color: PAL5[i % PAL5.length] },
        itemStyle: { color: PAL5[i % PAL5.length] },
        data: s.kematian,
        markLine:
          i === 0
            ? {
                silent: true,
                symbol: "none",
                data: [{ yAxis: 6, lineStyle: { color: TEMU_COLORS.lagoon, type: "dashed" }, label: { formatter: "Target 6" } }],
              }
            : undefined,
      })),
    }),
    [data.skenario, tahun],
  );

  const sweepOption = useMemo(
    () => ({
      grid: { top: 24, right: 20, bottom: 36, left: 52 },
      tooltip: {
        trigger: "axis",
        formatter: (items: { dataIndex: number }[]) => {
          const r = data.sweep_cdr[items[0]?.dataIndex ?? 0];
          return r ? `CDR target 2027: <b>${Math.round(r.cdr * 100)}%</b><br/>Insidensi 2030: <b>${fmtDec(r.insidensi_2030, 1)}/100k</b> [SIMULASI]` : "";
        },
      },
      xAxis: {
        type: "category",
        name: "CDR target 2027 (%)",
        nameLocation: "middle",
        nameGap: 24,
        data: data.sweep_cdr.map((r) => `${Math.round(r.cdr * 100)}%`),
      },
      yAxis: { type: "value", name: "Insidensi 2030 (/100k)", min: 0 },
      series: [
        {
          name: "Insidensi 2030",
          type: "line",
          lineStyle: { width: 2.5, color: TEMU_COLORS.teal },
          itemStyle: { color: TEMU_COLORS.teal },
          data: data.sweep_cdr.map((r) => r.insidensi_2030),
          markLine: {
            silent: true,
            symbol: "none",
            data: [{ yAxis: 65, lineStyle: { color: TEMU_COLORS.coral, type: "dashed" }, label: { formatter: "Target Perpres 65" } }],
          },
        },
      ],
    }),
    [data.sweep_cdr],
  );

  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="border-[#D5E6E5] bg-white">
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-sm font-bold text-[#063B4D]">
                Insidensi TB per 100.000 (Model Kompartemen S–E–L–I–T–R)
              </CardTitle>
              <LabelAsal label="SIMULASI" sumber="Kalibrasi WHO 2024" seksi="Seksi 18" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox height={280} option={incOption} ariaLabel="Trajektori insidensi TB 2025–2035 untuk skenario SQ hingga S4 dibanding target 65 per 100 ribu" />
          </CardContent>
        </Card>

        <Card className="border-[#D5E6E5] bg-white">
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-sm font-bold text-[#063B4D]">
                Kematian TB per 100.000 (SQ–S4 vs Target 6)
              </CardTitle>
              <LabelAsal label="SIMULASI" sumber="Seksi 18" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox height={280} option={mortOption} ariaLabel="Trajektori kematian TB 2025–2035 untuk skenario SQ hingga S4 dibanding target 6 per 100 ribu" />
          </CardContent>
        </Card>
      </div>

      <Card className="border-[#D5E6E5] bg-white">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#063B4D]">
                Sapuan CDR: Penemuan Kasus Saja Tidak Cukup Mencapai Target 65/100k pada 2030
              </CardTitle>
              <CardDescription className="text-xs text-[#466873]">
                Bahkan pada CDR 99% di tahun 2027, insidensi 2030 hanya turun ke ~96/100k — menandakan perlunya
                kombinasi penemuan aktif, keberhasilan terapi, dan TPT kontak.
              </CardDescription>
            </div>
            <LabelAsal label="SIMULASI" sumber="Sapuan CDR 80%–99%" seksi="Seksi 18" compact />
          </div>
        </CardHeader>
        <CardContent>
          <EChartBox height={250} option={sweepOption} ariaLabel="Kurva sapuan CDR 80 hingga 99 persen terhadap insidensi 2030; target 65 tidak tercapai hanya dari CDR" />
        </CardContent>
      </Card>

      <Card className="border-[#D5E6E5] bg-white">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="font-display text-base font-bold text-[#063B4D]">
              Ringkasan Dampak 5 Skenario (2025–2035)
            </CardTitle>
            <LabelAsal label="SIMULASI" sumber="Seksi 18" klaimId="K-31" compact />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-xl border border-[#E3EEED]">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-[#EEF6F5] text-[#063B4D]">
                <tr>
                  <th className="px-3 py-2 font-semibold">Skenario</th>
                  <th className="px-3 py-2 font-semibold text-right">Insidensi 2030</th>
                  <th className="px-3 py-2 font-semibold text-right">Kematian 2030</th>
                  <th className="px-3 py-2 font-semibold text-right">Kasus dicegah (2025–35)</th>
                  <th className="px-3 py-2 font-semibold text-right">Kematian dicegah (2025–35)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EEED]">
                {data.skenario_ringkasan.map((r) => (
                  <tr key={r.skenario} className="hover:bg-[#F7FAF9]">
                    <td className="px-3 py-2 font-semibold text-[#063B4D]">{r.skenario}</td>
                    <td className="px-3 py-2 text-right font-mono">{fmtDec(r.insidensi_2030, 1)}/100k</td>
                    <td className="px-3 py-2 text-right font-mono">{fmtDec(r.kematian_2030, 1)}/100k</td>
                    <td className="px-3 py-2 text-right font-mono">{fmtInt(r.kasus_dicegah_2025_35)}</td>
                    <td className="px-3 py-2 text-right font-mono font-semibold text-[#075E68]">
                      {fmtInt(r.kematian_dicegah_2025_35)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
