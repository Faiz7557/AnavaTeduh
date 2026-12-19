import { Download, FileCode2, ShieldCheck } from "lucide-react";
import { LabelAsal } from "@/components/label-asal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TemuTB } from "@/types/temu";

function downloadJson(filename: string, obj: unknown) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function UnduhAuditTab({ data }: { data: TemuTB }) {
  return (
    <div className="space-y-5">
      <Card className="border-[#D5E6E5] bg-white">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-[#063B4D]">
                <ShieldCheck className="size-4 text-[#0A8F9D]" aria-hidden="true" />
                <span>Reproduksibilitas &amp; Unduh Berkas Audit</span>
              </CardTitle>
              <CardDescription className="text-xs text-[#466873]">
                Sidik SHA-256 seluruh berkas masukan, versi pustaka Python, dan bundel JSON lengkap aplikasi.
              </CardDescription>
            </div>
            <LabelAsal label="HASIL HITUNG TIM" sumber="REPRO_TB.json & export_temu_tb.py" seksi="Seksi 22" compact />
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-2.5">
            <Button type="button" onClick={() => downloadJson("temu_tb.json", data)}>
              <Download className="size-4" aria-hidden="true" />
              <span>Unduh temu_tb.json (bundel lengkap)</span>
            </Button>
            <Button type="button" variant="outline" onClick={() => downloadJson("REPRO_TB.json", data.repro)}>
              <FileCode2 className="size-4" aria-hidden="true" />
              <span>Unduh REPRO_TB.json (sidik SHA-256)</span>
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E3EEED] bg-[#F7FAF9] p-3">
              <div className="text-[11px] text-[#466873]">Seed RNG deterministik</div>
              <div className="mt-1 font-mono text-base font-bold text-[#063B4D]">{data.repro.seed_rng}</div>
            </div>
            <div className="rounded-xl border border-[#E3EEED] bg-[#F7FAF9] p-3">
              <div className="text-[11px] text-[#466873]">Python &amp; Versi Bundel</div>
              <div className="mt-1 font-mono text-base font-bold text-[#063B4D]">
                Python {data.repro.python} · v{data.meta.versi}
              </div>
            </div>
            <div className="rounded-xl border border-[#E3EEED] bg-[#F7FAF9] p-3">
              <div className="text-[11px] text-[#466873]">SHA-256 Register Klaim</div>
              <div className="mt-1 font-mono text-xs font-bold break-all text-[#063B4D]">
                {data.meta.klaim_sha.slice(0, 24)}…
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-display text-sm font-bold text-[#063B4D]">
              Sidik SHA-256 Berkas Masukan ({Object.keys(data.repro.sha256_16).length} berkas)
            </h3>
            <div className="overflow-auto rounded-xl border border-[#E3EEED]">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-[#EEF6F5] text-[#063B4D]">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Berkas Masukan</th>
                    <th className="px-3 py-2 font-semibold">SHA-256 (16 hex awal)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3EEED]">
                  {Object.entries(data.repro.sha256_16).map(([file, hash]) => (
                    <tr key={file} className="hover:bg-[#F7FAF9]">
                      <td className="px-3 py-1.5 font-mono text-[11px] text-[#063B4D]">{file}</td>
                      <td className="px-3 py-1.5 font-mono text-[11px] text-[#075E68]">{hash}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-display text-sm font-bold text-[#063B4D]">Versi Pustaka Analitik</h3>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(data.repro.pustaka).map(([lib, ver]) => (
                <span
                  key={lib}
                  className="rounded-full border border-[#D5E6E5] bg-[#F7FAF9] px-2.5 py-1 font-mono text-[11px] text-[#063B4D]"
                >
                  {lib} {ver}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
