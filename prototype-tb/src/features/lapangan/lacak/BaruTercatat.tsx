import { useState } from "react";
import { HeartHandshake } from "lucide-react";
import { PitaSimulasi } from "@/components/pita-simulasi";
import { Button } from "@/components/ui/button";
import { CATATAN } from "@/lib/cocokkan";
import { loadDampingi, loadKeputusan, saveDampingi } from "@/lib/sesi";

/** Pasien yang baru dilaporkan lewat meja Cocokkan dan belum punya pendamping. */
export function BaruTercatat() {
  const [didampingi, setDidampingi] = useState<string[]>(() => loadDampingi());
  const [putusan] = useState(() => loadKeputusan());
  const semua = CATATAN.filter((c) => putusan[c.id] === "dilaporkan");
  if (semua.length === 0) return null;
  const sisa = semua.filter((c) => !didampingi.includes(c.id));
  return (
    <section aria-labelledby="baru-tercatat" className="rounded-[20px] border border-sage/45 bg-sage-soft p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="baru-tercatat" className="text-lg font-semibold text-ink">Baru tercatat dari Cocokkan: {semua.length} pasien Pandeglang</h2>
        <PitaSimulasi />
      </div>
      <p role="status" className="mt-1 text-sm text-ink-soft">{sisa.length ? `${sisa.length} belum punya pendamping minum obat.` : "Semua sudah punya pendamping minum obat."}</p>
      <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto">
        {sisa.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card px-4 py-2.5 text-sm">
            <span><strong className="text-ink">{c.nama}</strong> <span className="text-ink-soft">{c.kec}, didiagnosis {c.hari} hari lalu di {c.faskes}</span></span>
            <Button size="sm" className="min-h-11" onClick={() => { const n = [...didampingi, c.id]; setDidampingi(n); saveDampingi(n); }}>
              <HeartHandshake className="size-4" aria-hidden="true" />
              <span>Tunjuk pendamping</span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
