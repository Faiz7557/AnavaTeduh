import { useMemo, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import { LabelAsal } from "@/components/label-asal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TemuTB } from "@/types/temu";

export function KlaimTab({ data }: { data: TemuTB }) {
  const [query, setQuery] = useState("");
  const [labelFilter, setLabelFilter] = useState<string>("SEMUA");
  const [seksiFilter, setSeksiFilter] = useState<string>("SEMUA");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const labels = useMemo(() => ["SEMUA", ...Array.from(new Set(data.klaim.map((k) => k.label)))], [data.klaim]);
  const seksis = useMemo(() => ["SEMUA", ...Array.from(new Set(data.klaim.map((k) => k.seksi)))], [data.klaim]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.klaim.filter((k) => {
      if (labelFilter !== "SEMUA" && k.label !== labelFilter) return false;
      if (seksiFilter !== "SEMUA" && k.seksi !== seksiFilter) return false;
      if (!q) return true;
      return (
        k.klaim.toLowerCase().includes(q) ||
        k.nilai.toLowerCase().includes(q) ||
        k.seksi.toLowerCase().includes(q) ||
        k.id.toLowerCase().includes(q)
      );
    });
  }, [data.klaim, query, labelFilter, seksiFilter]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
          Register Klaim Terverifikasi ({filtered.length} / {data.klaim.length} klaim)
        </CardTitle>
        <CardDescription className="text-xs text-[#6B484E]">
          Disinkronkan dari <code className="font-mono text-[#3B1B22]">CLAIMS_REGISTER_TB.md</code> dan diperiksa otomatis oleh{" "}
          <code className="font-mono text-[#3B1B22]">cek_klaim.py</code> saat build.
        </CardDescription>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-2.5 size-3.5 text-[#6B484E]" />
            <input
              type="search"
              aria-label="Cari klaim"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari klaim, angka, atau seksi..."
              className="w-full rounded-xl border border-[#967270] bg-[#F4E9E5]/60 py-1.5 pl-8.5 pr-3 text-base sm:text-xs text-[#3B1B22]"
            />
          </div>
          <select
            aria-label="Filter menurut label asal"
            value={labelFilter}
            onChange={(e) => setLabelFilter(e.target.value)}
            className="rounded-xl border border-[#967270] bg-[#F4E9E5]/60 px-2.5 py-1.5 text-base sm:text-xs text-[#3B1B22]"
          >
            {labels.map((l) => (
              <option key={l} value={l}>
                Label: {l}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter menurut seksi notebook"
            value={seksiFilter}
            onChange={(e) => setSeksiFilter(e.target.value)}
            className="rounded-xl border border-[#967270] bg-[#F4E9E5]/60 px-2.5 py-1.5 text-base sm:text-xs text-[#3B1B22]"
          >
            {seksis.map((s) => (
              <option key={s} value={s}>
                Seksi: {s}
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
                <th className="px-3 py-2 font-semibold">ID</th>
                <th className="px-3 py-2 font-semibold">Klaim</th>
                <th className="px-3 py-2 font-semibold">Nilai</th>
                <th className="px-3 py-2 font-semibold">Label</th>
                <th className="px-3 py-2 font-semibold">Sumber/Seksi</th>
                <th className="px-2 py-2 font-semibold text-center">Salin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE2DD]">
              {filtered.map((k) => (
                <tr key={k.id} className="hover:bg-[#FEF3F3]">
                  <td className="px-3 py-2 font-mono text-[11px] text-[#6B484E]">{k.id}</td>
                  <td className="px-3 py-2 font-medium text-[#3B1B22]">{k.klaim}</td>
                  <td className="px-3 py-2 font-mono tabular-nums text-[#3B1B22]">{k.nilai}</td>
                  <td className="px-3 py-2">
                    <LabelAsal label={k.label} sumber={k.seksi} klaimId={k.id} compact />
                  </td>
                  <td className="px-3 py-2 text-[11px] text-[#6B484E]">{k.seksi}</td>
                  <td className="px-2 py-2 text-center">
                    <button
                      type="button"
                      aria-label={`Salin klaim ${k.id}`}
                      onClick={() => handleCopy(k.id, `${k.klaim}: ${k.nilai} [${k.label}] (${k.seksi})`)}
                      className="rounded-lg p-1 text-[#6B484E] hover:bg-[#EFE2DD] hover:text-[#3B1B22] cursor-pointer"
                    >
                      {copiedId === k.id ? <Check className="size-3.5 text-[#286B5A]" /> : <Copy className="size-3.5" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
