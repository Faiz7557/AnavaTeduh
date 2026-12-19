import { useMemo } from "react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt, fmtRpJuta } from "@/lib/label";
import type { TemuTB } from "@/types/temu";

export function CeaTab({ data }: { data: TemuTB }) {
  const ceacOption = useMemo(() => {
    const names = Object.keys(data.cea.ceac.seri);
    const cols = [TEMU_COLORS.muted, TEMU_COLORS.mango, TEMU_COLORS.coral, TEMU_COLORS.teal];
    return {
      grid: { top: 38, right: 18, bottom: 36, left: 48 },
      tooltip: { trigger: "axis" },
      legend: { top: 0, type: "scroll" },
      xAxis: {
        type: "category",
        name: "WTP (× PDB/kapita)",
        nameLocation: "middle",
        nameGap: 24,
        data: data.cea.ceac.wtp_x_pdb.map((v) => v.toFixed(2)),
      },
      yAxis: { type: "value", name: "P(optimal)", min: 0, max: 1 },
      series: names.map((nm, i) => ({
        name: nm,
        type: "line",
        showSymbol: false,
        lineStyle: { width: 2.3, color: cols[i % cols.length] },
        itemStyle: { color: cols[i % cols.length] },
        data: data.cea.ceac.seri[nm],
      })),
    };
  }, [data.cea.ceac]);

  const tornadoOption = useMemo(() => {
    const rev = [...data.cea.tornado].reverse();
    const base = rev[0]?.icer_dasar ?? 0.08;
    return {
      grid: { top: 20, right: 24, bottom: 34, left: 115 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (items: { dataIndex: number }[]) => {
          const r = rev[items[0]?.dataIndex ?? 0];
          if (!r) return "";
          return `<strong>${r.parameter}</strong><br/>ICER nilai bawah: ${r.icer_lo.toFixed(3)}× PDB<br/>ICER nilai atas: ${r.icer_hi.toFixed(3)}× PDB<br/>Rentang: ${r.rentang.toFixed(3)}× PDB [SIMULASI]`;
        },
      },
      xAxis: { type: "value", name: "ICER (× PDB/kapita)" },
      yAxis: { type: "category", data: rev.map((r) => r.parameter), axisLabel: { fontSize: 11 } },
      series: [
        {
          name: "Sensitivitas 1-arah",
          type: "custom",
          renderItem: (_p: unknown, api: { value: (i: number) => number; coord: (v: [number, number]) => [number, number] }) => {
            const idx = api.value(0);
            const lo = api.coord([api.value(1), idx]);
            const hi = api.coord([api.value(2), idx]);
            const b = api.coord([base, idx]);
            return {
              type: "group",
              children: [
                {
                  type: "rect",
                  shape: {
                    x: Math.min(lo[0], b[0]),
                    y: lo[1] - 7,
                    width: Math.max(1, Math.abs(b[0] - lo[0])),
                    height: 14,
                  },
                  style: { fill: TEMU_COLORS.teal, opacity: 0.85 },
                },
                {
                  type: "rect",
                  shape: {
                    x: Math.min(hi[0], b[0]),
                    y: hi[1] - 7,
                    width: Math.max(1, Math.abs(hi[0] - b[0])),
                    height: 14,
                  },
                  style: { fill: TEMU_COLORS.coral, opacity: 0.85 },
                },
              ],
            };
          },
          data: rev.map((r, idx) => [idx, r.icer_lo, r.icer_hi]),
          markLine: {
            silent: true,
            symbol: "none",
            data: [{ xAxis: base, lineStyle: { color: TEMU_COLORS.lagoon, width: 1.5 }, label: { formatter: `Dasar ${base.toFixed(2)}×` } }],
          },
        },
      ],
    };
  }, [data.cea.tornado]);

  return (
    <div className="space-y-5">
      <Card className="border-[#D5E6E5] bg-white">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#063B4D]">
                Analisis Biaya-Efektivitas (CEA) per 10.000 Orang Disaring
              </CardTitle>
              <CardDescription className="text-xs text-[#466873]">
                Rontgen + CAD → TCM memiliki ICER ±0,07–0,08× PDB/kapita per DALY dicegah (100% di bawah 1× PDB/kapita
                pada 5.000 simulasi PSA). Beban ekonomi kasus hilang 2024: Rp93 triliun (P5–P95: 45–150 T).
              </CardDescription>
            </div>
            <LabelAsal label="SIMULASI" sumber="CEA PSA 5.000 simulasi" seksi="Seksi 19" klaimId="K-32" compact />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-xl border border-[#E3EEED]">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-[#EEF6F5] text-[#063B4D]">
                <tr>
                  <th className="px-3 py-2 font-semibold">Strategi</th>
                  <th className="px-3 py-2 font-semibold text-right">Kasus ditemukan</th>
                  <th className="px-3 py-2 font-semibold text-right">Tes TCM</th>
                  <th className="px-3 py-2 font-semibold text-right">Biaya/kasus</th>
                  <th className="px-3 py-2 font-semibold text-right">DALY dicegah</th>
                  <th className="px-3 py-2 font-semibold text-right">ICER (× PDB/kapita)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EEED]">
                {data.cea.tabel.map((r) => (
                  <tr key={r.strategi} className="hover:bg-[#F7FAF9]">
                    <td className="px-3 py-2 font-semibold text-[#063B4D]">{r.strategi}</td>
                    <td className="px-3 py-2 text-right font-mono">{fmtDec(r.kasus, 1)}</td>
                    <td className="px-3 py-2 text-right font-mono">{fmtInt(r.tes)}</td>
                    <td className="px-3 py-2 text-right font-mono">{fmtRpJuta(r.biaya_per_kasus)}</td>
                    <td className="px-3 py-2 text-right font-mono">{fmtDec(r.daly, 1)}</td>
                    <td className="px-3 py-2 text-right font-mono font-bold text-[#075E68]">
                      {r.icer_xpdb.toFixed(3)}×
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="border-[#D5E6E5] bg-white">
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-sm font-bold text-[#063B4D]">
                Kurva Penerimaan Biaya-Efektivitas (CEAC)
              </CardTitle>
              <LabelAsal label="SIMULASI" sumber="Seksi 19" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox height={290} option={ceacOption} ariaLabel="Kurva CEAC menunjukkan Rontgen + CAD unggul probabilitas optimal di atas WTP 0,15 kali PDB per kapita" />
          </CardContent>
        </Card>

        <Card className="border-[#D5E6E5] bg-white">
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-sm font-bold text-[#063B4D]">
                Diagram Tornado: 10 Parameter Penggerak ICER Rontgen+CAD
              </CardTitle>
              <LabelAsal label="SIMULASI" sumber="Seksi 19" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox height={290} option={tornadoOption} ariaLabel="Diagram tornado sensitivitas 1-arah ICER Rontgen plus CAD terhadap 10 parameter literatur utama" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
