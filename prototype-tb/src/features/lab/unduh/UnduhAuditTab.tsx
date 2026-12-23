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
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <ShieldCheck className="size-4 text-wine-ink" aria-hidden="true" />
                <span>Reproduksibilitas &amp; Unduh Berkas Audit</span>
              </CardTitle>
              <CardDescription className="text-xs text-ink-soft">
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
              <FileCode2 className="size-4 text-wine-ink" aria-hidden="true" />
              <span>Unduh REPRO_TB.json (sidik SHA-256)</span>
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-panel/60 p-3">
              <div className="text-[11px] text-ink-soft">Seed RNG deterministik</div>
              <div className="mt-1 font-mono text-base font-bold text-ink">{data.repro.seed_rng}</div>
            </div>
            <div className="rounded-2xl border border-line bg-panel/60 p-3">
              <div className="text-[11px] text-ink-soft">Python &amp; Versi Bundel</div>
              <div className="mt-1 font-mono text-base font-bold text-ink">
                Python {data.repro.python}, v{data.meta.versi}
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-panel/60 p-3">
              <div className="text-[11px] text-ink-soft">SHA-256 Register Klaim</div>
              <div className="mt-1 font-mono text-xs font-bold break-all text-ink">
                {data.meta.klaim_sha.slice(0, 24)}…
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-display text-sm font-bold text-ink">
              Sidik SHA-256 Berkas Masukan ({Object.keys(data.repro.sha256_16).length} berkas)
            </h3>
            <div className="overflow-auto rounded-2xl border border-line">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-fill text-ink">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Berkas Masukan</th>
                    <th className="px-3 py-2 font-semibold">SHA-256 (16 hex awal)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {Object.entries(data.repro.sha256_16).map(([file, hash]) => (
                    <tr key={file} className="hover:bg-wine-soft">
                      <td className="px-3 py-1.5 font-mono text-[11px] text-ink">{file}</td>
                      <td className="px-3 py-1.5 font-mono text-[11px] text-wine-ink">{hash}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-display text-sm font-bold text-ink">Versi Pustaka Analitik</h3>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(data.repro.pustaka).map(([lib, ver]) => (
                <span
                  key={lib}
                  className="rounded-full border border-line bg-panel/70 px-2.5 py-1 font-mono text-[11px] text-ink"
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
