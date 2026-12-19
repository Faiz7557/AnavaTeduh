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
    <Card className="border-[#D5E6E5] bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-base font-bold text-[#063B4D]">
          Register Klaim Terverifikasi ({filtered.length} / {data.klaim.length} klaim)
        </CardTitle>
        <CardDescription className="text-xs text-[#466873]">
          Disinkronkan dari <code className="font-mono">CLAIMS_REGISTER_TB.md</code> dan diperiksa otomatis oleh{" "}
          <code className="font-mono">cek_klaim.py</code> saat build.
        </CardDescription>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 size-3.5 text-[#466873]" />
            <input
              type="search"
              aria-label="Cari klaim"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari klaim, angka, atau seksi..."
              className="w-full rounded-lg border border-[#CFE2E1] bg-[#F7FAF9] py-1.5 pl-8 pr-3 text-xs text-[#063B4D]"
            />
          </div>
          <select
            aria-label="Filter menurut label asal"
            value={labelFilter}
            onChange={(e) => setLabelFilter(e.target.value)}
            className="rounded-lg border border-[#CFE2E1] bg-[#F7FAF9] px-2.5 py-1.5 text-xs text-[#063B4D]"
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
            className="rounded-lg border border-[#CFE2E1] bg-[#F7FAF9] px-2.5 py-1.5 text-xs text-[#063B4D]"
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
        <div className="max-h-[540px] overflow-auto rounded-xl border border-[#E3EEED]">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 bg-[#EEF6F5] text-[#063B4D]">
              <tr>
                <th className="px-3 py-2 font-semibold">ID</th>
                <th className="px-3 py-2 font-semibold">Klaim</th>
                <th className="px-3 py-2 font-semibold">Nilai</th>
                <th className="px-3 py-2 font-semibold">Label</th>
                <th className="px-3 py-2 font-semibold">Sumber/Seksi</th>
                <th className="px-2 py-2 font-semibold text-center">Salin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EEED]">
              {filtered.map((k) => (
                <tr key={k.id} className="hover:bg-[#F7FAF9]">
                  <td className="px-3 py-2 font-mono text-[11px] text-[#466873]">{k.id}</td>
                  <td className="px-3 py-2 font-medium text-[#063B4D]">{k.klaim}</td>
                  <td className="px-3 py-2 font-mono tabular-nums text-[#063B4D]">{k.nilai}</td>
                  <td className="px-3 py-2">
                    <LabelAsal label={k.label} sumber={k.seksi} klaimId={k.id} compact />
                  </td>
                  <td className="px-3 py-2 text-[11px] text-[#466873]">{k.seksi}</td>
                  <td className="px-2 py-2 text-center">
                    <button
                      type="button"
                      aria-label={`Salin klaim ${k.id}`}
                      onClick={() => handleCopy(k.id, `${k.klaim}: ${k.nilai} [${k.label}] (${k.seksi})`)}
                      className="rounded-md p-1 text-[#466873] hover:bg-[#EEF6F5] hover:text-[#063B4D] cursor-pointer"
                    >
                      {copiedId === k.id ? <Check className="size-3.5 text-[#0A8F9D]" /> : <Copy className="size-3.5" />}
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
