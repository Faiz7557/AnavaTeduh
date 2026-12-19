import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { LabelAsal } from "@/components/label-asal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TemuTB } from "@/types/temu";

export function ParameterTab({ data }: { data: TemuTB }) {
  const [q, setQ] = useState("");
  const [lbl, setLbl] = useState("SEMUA");

  const labelOpts = useMemo(
    () => ["SEMUA", ...Array.from(new Set(data.parameter.map((p) => p.label)))],
    [data.parameter],
  );

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return data.parameter.filter((p) => {
      if (lbl !== "SEMUA" && p.label !== lbl) return false;
      if (!term) return true;
      return (
        p.kode.toLowerCase().includes(term) ||
        p.sumber.toLowerCase().includes(term) ||
        p.satuan.toLowerCase().includes(term)
      );
    });
  }, [data.parameter, q, lbl]);

  return (
    <Card className="border-[#D5E6E5] bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-base font-bold text-[#063B4D]">
          Tabel Parameter Literatur &amp; Asumsi ({rows.length} / {data.parameter.length} baris)
        </CardTitle>
        <CardDescription className="text-xs text-[#466873]">
          Seluruh model transmisi, CEA, validasi CAD, dan pembangkitan data sintetis membaca langsung dari{" "}
          <code className="font-mono">parameter_literatur_tb.csv</code>.
        </CardDescription>
        <div className="mt-2 flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 size-3.5 text-[#466873]" />
            <input
              type="search"
              aria-label="Cari parameter literatur"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari kode parameter atau sumber..."
              className="w-full rounded-lg border border-[#CFE2E1] bg-[#F7FAF9] py-1.5 pl-8 pr-3 text-xs text-[#063B4D]"
            />
          </div>
          <select
            aria-label="Filter label parameter"
            value={lbl}
            onChange={(e) => setLbl(e.target.value)}
            className="rounded-lg border border-[#CFE2E1] bg-[#F7FAF9] px-2.5 py-1.5 text-xs text-[#063B4D]"
          >
            {labelOpts.map((o) => (
              <option key={o} value={o}>
                Label: {o}
              </option>
            ))}
          </select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="max-h-[540px] overflow-auto rounded-xl border border-[#E3EEED]">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 bg-[#EEF6F5] text-[#063B4D]">
              <tr>
                <th className="px-3 py-2 font-semibold">Kode</th>
                <th className="px-3 py-2 font-semibold text-right">Nilai</th>
                <th className="px-3 py-2 font-semibold text-right">Rentang (lo–hi)</th>
                <th className="px-3 py-2 font-semibold">Satuan</th>
                <th className="px-3 py-2 font-semibold">Label</th>
                <th className="px-3 py-2 font-semibold">Sumber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EEED]">
              {rows.map((p) => (
                <tr key={p.kode} className="hover:bg-[#F7FAF9]">
                  <td className="px-3 py-2 font-mono font-semibold text-[#063B4D]">{p.kode}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums">{p.nilai}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums text-[#466873]">
                    {p.lo === p.hi ? "tetap" : `${p.lo} – ${p.hi}`}
                  </td>
                  <td className="px-3 py-2 text-[#466873]">{p.satuan}</td>
                  <td className="px-3 py-2">
                    <LabelAsal label={p.label} sumber={p.sumber} compact />
                  </td>
                  <td className="px-3 py-2 text-[11px] text-[#466873]">{p.sumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
