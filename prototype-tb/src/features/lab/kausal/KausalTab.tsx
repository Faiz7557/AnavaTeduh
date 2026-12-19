import { useMemo } from "react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import type { TemuTB } from "@/types/temu";

const DAG_NODES = [
  { name: "Geografi/\nketerpencilan", x: 60, y: 180, cat: "unobs" },
  { name: "Kemiskinan", x: 185, y: 80, cat: "obs" },
  { name: "Kepadatan", x: 185, y: 270, cat: "obs" },
  { name: "Kapasitas fiskal", x: 330, y: 35, cat: "unobs" },
  { name: "Gizi kurang", x: 330, y: 120, cat: "unobs" },
  { name: "Akses faskes\n& SDM", x: 355, y: 205, cat: "unobs" },
  { name: "DM & merokok", x: 335, y: 315, cat: "obs" },
  { name: "Sektor swasta\n(PPM)", x: 495, y: 260, cat: "unobs" },
  { name: "Deteksi aktif", x: 505, y: 55, cat: "unobs" },
  { name: "Insidensi\nsebenarnya", x: 525, y: 155, cat: "unobs" },
  { name: "Model estimasi\n(penyebut)", x: 650, y: 300, cat: "artefak" },
  { name: "Notifikasi", x: 675, y: 130, cat: "unobs" },
  { name: "TC", x: 810, y: 215, cat: "obs" },
];

const DAG_EDGES: [string, string][] = [
  ["Geografi/\nketerpencilan", "Kemiskinan"],
  ["Geografi/\nketerpencilan", "Kepadatan"],
  ["Geografi/\nketerpencilan", "Akses faskes\n& SDM"],
  ["Kepadatan", "Akses faskes\n& SDM"],
  ["Kepadatan", "Insidensi\nsebenarnya"],
  ["Kemiskinan", "Gizi kurang"],
  ["Gizi kurang", "Insidensi\nsebenarnya"],
  ["Kemiskinan", "Akses faskes\n& SDM"],
  ["Kapasitas fiskal", "Deteksi aktif"],
  ["Kapasitas fiskal", "Akses faskes\n& SDM"],
  ["Kemiskinan", "Kapasitas fiskal"],
  ["DM & merokok", "Insidensi\nsebenarnya"],
  ["Kepadatan", "DM & merokok"],
  ["Insidensi\nsebenarnya", "Notifikasi"],
  ["Akses faskes\n& SDM", "Notifikasi"],
  ["Deteksi aktif", "Notifikasi"],
  ["Sektor swasta\n(PPM)", "Notifikasi"],
  ["Kepadatan", "Sektor swasta\n(PPM)"],
  ["DM & merokok", "Model estimasi\n(penyebut)"],
  ["Kepadatan", "Model estimasi\n(penyebut)"],
  ["Kemiskinan", "Model estimasi\n(penyebut)"],
  ["Notifikasi", "TC"],
  ["Model estimasi\n(penyebut)", "TC"],
];

export function KausalTab({ data }: { data: TemuTB }) {
  const dagOption = useMemo(
    () => ({
      tooltip: { trigger: "item" },
      series: [
        {
          type: "graph",
          layout: "none",
          roam: false,
          symbolSize: 44,
          edgeSymbol: ["none", "arrow"],
          edgeSymbolSize: [4, 8],
          label: { show: true, fontSize: 9.5, color: "#063B4D", fontWeight: 600 },
          lineStyle: { color: "#7B98A1", width: 1.3, curveness: 0.08 },
          data: DAG_NODES.map((n) => ({
            name: n.name,
            x: n.x,
            y: n.y,
            itemStyle: {
              color:
                n.cat === "obs"
                  ? "#A6E3E0"
                  : n.cat === "artefak"
                    ? "#F5D0A9"
                    : "#E6EFEF",
              borderColor:
                n.cat === "obs"
                  ? TEMU_COLORS.teal
                  : n.cat === "artefak"
                    ? TEMU_COLORS.mango
                    : "#9BB5BD",
              borderWidth: 1.8,
            },
          })),
          links: DAG_EDGES.map(([source, target]) => ({ source, target })),
        },
      ],
    }),
    [],
  );

  const nLolos = data.hipotesis.filter((h) => h.signifikan).length;

  return (
    <div className="space-y-5">
      <Card className="border-[#D5E6E5] bg-white">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#063B4D]">
                DAG Asumsi Kausal Kemiskinan → TC &amp; Uji d-Separation
              </CardTitle>
              <CardDescription className="text-xs text-[#466873]">
                Dengan variabel teramati saja (biru-toska), <strong>tidak ada</strong> himpunan penyesuaian pintu
                belakang yang valid karena keterpencilan geografis tak teramati. Hasil null korelasi (ρ = −0,11) tidak
                boleh ditafsirkan sebagai &ldquo;kemiskinan tidak berpengaruh&rdquo;.
              </CardDescription>
            </div>
            <LabelAsal label="ASUMSI" sumber="DAG tim + uji d-separation" seksi="Seksi 21" compact />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <EChartBox
            height={340}
            option={dagOption}
            ariaLabel="Diagram kausal DAG antara Geografi, Kemiskinan, Kepadatan, DM/merokok, Notifikasi, Model estimasi penyebut, dan Treatment Coverage"
          />

          <div className="grid gap-4 md:grid-cols-2">
            {/* E-value table */}
            <div className="rounded-xl border border-[#E3EEED] p-3 text-xs">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display font-bold text-[#063B4D]">Sensitivitas E-value (GLM HC1)</span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="Seksi 21" compact />
              </div>
              <table className="w-full border-collapse text-left text-[11px]">
                <thead className="bg-[#EEF6F5] text-[#063B4D]">
                  <tr>
                    <th className="px-2 py-1.5">Kovariat (per SD)</th>
                    <th className="px-2 py-1.5 text-right">RR≈√OR</th>
                    <th className="px-2 py-1.5 text-right">E-value titik</th>
                    <th className="px-2 py-1.5 text-right">E-value CI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3EEED]">
                  {data.kausal.evalue.map((r) => (
                    <tr key={r.kovariat}>
                      <td className="px-2 py-1.5 font-mono">{r.kovariat}</td>
                      <td className="px-2 py-1.5 text-right font-mono">{r.rr.toFixed(2)}</td>
                      <td className="px-2 py-1.5 text-right font-mono">{r.e_titik.toFixed(2)}</td>
                      <td className="px-2 py-1.5 text-right font-mono">{r.e_ci.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Backdoor check */}
            <div className="rounded-xl border border-[#E3EEED] p-3 text-xs">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display font-bold text-[#063B4D]">Uji Himpunan Penyesuaian Teramati</span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="d-separation NetworkX" compact />
              </div>
              <table className="w-full border-collapse text-left text-[11px]">
                <thead className="bg-[#EEF6F5] text-[#063B4D]">
                  <tr>
                    <th className="px-2 py-1.5">Himpunan Z</th>
                    <th className="px-2 py-1.5 text-right">Menutup pintu belakang?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3EEED]">
                  {data.kausal.penyesuaian.map((r) => (
                    <tr key={r.himpunan}>
                      <td className="px-2 py-1.5 font-mono">{r.himpunan}</td>
                      <td className="px-2 py-1.5 text-right font-semibold text-[#8E2F23]">
                        {r.valid ? "Ya" : "Tidak"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Register Hipotesis (Holm & BH-FDR) */}
      <Card className="border-[#D5E6E5] bg-white">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#063B4D]">
                Register Hipotesis &amp; Koreksi Uji Berganda ({nLolos} dari {data.hipotesis.length} Lolos FDR q &lt; 0,10)
              </CardTitle>
              <CardDescription className="text-xs text-[#466873]">
                Hanya H1 (perbedaan antarwilayah) dan H4 (stabilitas peringkat 2024–2025) yang lolos koreksi Holm &amp; BH-FDR.
              </CardDescription>
            </div>
            <LabelAsal label="HASIL HITUNG TIM" sumber="REGISTER_HIPOTESIS_TB.csv" seksi="Seksi 22" klaimId="K-35" compact />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-xl border border-[#E3EEED]">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-[#EEF6F5] text-[#063B4D]">
                <tr>
                  <th className="px-3 py-2 font-semibold">ID</th>
                  <th className="px-3 py-2 font-semibold">Hipotesis</th>
                  <th className="px-2.5 py-2 font-semibold">Uji</th>
                  <th className="px-2.5 py-2 font-semibold">Status</th>
                  <th className="px-2.5 py-2 font-semibold text-right">p</th>
                  <th className="px-2.5 py-2 font-semibold text-right">p-Holm</th>
                  <th className="px-2.5 py-2 font-semibold text-right">q-BH</th>
                  <th className="px-2.5 py-2 font-semibold text-center">Lolos FDR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EEED]">
                {data.hipotesis.map((h) => (
                  <tr key={h.id} className={h.signifikan ? "bg-[#ECF8F7]/70 font-medium" : "hover:bg-[#F7FAF9]"}>
                    <td className="px-3 py-2 font-mono font-bold text-[#063B4D]">{h.id}</td>
                    <td className="px-3 py-2 text-[#063B4D]">{h.hipotesis}</td>
                    <td className="px-2.5 py-2 text-[#466873]">{h.uji}</td>
                    <td className="px-2.5 py-2 text-[11px] text-[#466873]">{h.status}</td>
                    <td className="px-2.5 py-2 text-right font-mono">{h.p.toFixed(4)}</td>
                    <td className="px-2.5 py-2 text-right font-mono">{h.p_holm != null ? h.p_holm.toFixed(4) : "—"}</td>
                    <td className="px-2.5 py-2 text-right font-mono">{h.q_bh.toFixed(4)}</td>
                    <td className="px-2.5 py-2 text-center">
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          h.signifikan ? "bg-[#0A8F9D]/15 text-[#075E68]" : "bg-[#EEF6F5] text-[#466873]"
                        }`}
                      >
                        {h.signifikan ? "Ya" : "Tidak"}
                      </span>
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
