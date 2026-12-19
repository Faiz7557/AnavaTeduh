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
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
          Tabel Parameter Literatur &amp; Asumsi ({rows.length} / {data.parameter.length} baris)
        </CardTitle>
        <CardDescription className="text-xs text-[#6B484E]">
          Seluruh model transmisi, CEA, validasi CAD, dan pembangkitan data sintetis membaca langsung dari{" "}
          <code className="font-mono text-[#3B1B22]">parameter_literatur_tb.csv</code>.
        </CardDescription>
        <div className="mt-2 flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-2.5 size-3.5 text-[#6B484E]" />
            <input
              type="search"
              aria-label="Cari parameter literatur"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari kode parameter atau sumber..."
              className="w-full rounded-xl border border-[#967270] bg-[#F4E9E5]/60 py-1.5 pl-8.5 pr-3 text-base sm:text-xs text-[#3B1B22]"
            />
          </div>
          <select
            aria-label="Filter label parameter"
            value={lbl}
            onChange={(e) => setLbl(e.target.value)}
            className="rounded-xl border border-[#967270] bg-[#F4E9E5]/60 px-2.5 py-1.5 text-base sm:text-xs text-[#3B1B22]"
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
        <div className="max-h-[540px] overflow-auto overscroll-contain rounded-2xl border border-[#E3D0CA]">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 bg-[#EFE2DD] text-[#3B1B22]">
              <tr>
                <th className="px-3 py-2 font-semibold">Kode</th>
                <th className="px-3 py-2 font-semibold text-right">Nilai</th>
                <th className="px-3 py-2 font-semibold text-right">Rentang (lo–hi)</th>
                <th className="px-3 py-2 font-semibold">Satuan</th>
                <th className="px-3 py-2 font-semibold">Label</th>
                <th className="px-3 py-2 font-semibold">Sumber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE2DD]">
              {rows.map((p) => (
                <tr key={p.kode} className="hover:bg-[#FEF3F3]">
                  <td className="px-3 py-2 font-mono font-semibold text-[#3B1B22]">{p.kode}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums text-[#3B1B22]">{p.nilai}</td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums text-[#6B484E]">
                    {p.lo === p.hi ? "tetap" : `${p.lo} – ${p.hi}`}
                  </td>
                  <td className="px-3 py-2 text-[#6B484E]">{p.satuan}</td>
                  <td className="px-3 py-2">
                    <LabelAsal label={p.label} sumber={p.sumber} compact />
                  </td>
                  <td className="px-3 py-2 text-[11px] text-[#6B484E]">{p.sumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
