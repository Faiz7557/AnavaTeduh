import { useState } from "react";
import { Check, FileSearch, HeartHandshake, ScanLine, Undo2 } from "lucide-react";
import { PitaSimulasi } from "@/components/pita-simulasi";
import { Button } from "@/components/ui/button";
import { CATATAN, namaTampil } from "@/lib/cocokkan";
import { ID_DARTO, ID_RINA, loadBaca, loadKawal, loadKeputusan, saveBaca, saveKawal } from "@/lib/sesi";
import { cn } from "@/lib/utils";
import type { HasilBaca, Kawal } from "@/types/temu";

interface Pasien {
  id: string;
  nama: string;
  asal: string;
  /** Hanya untuk kiriman Baca: tesnya belum ada hasil, atau negatif. */
  tes?: HasilBaca;
}

const BULAN = [1, 2, 3, 4, 5, 6];
const tokoh = (id: string) => id === ID_RINA || id === ID_DARTO;

export function LacakModule({ tur, onGoCocokkan, onGoBaca }: { tur: boolean; onGoCocokkan: () => void; onGoBaca: () => void }) {
  const [putusan] = useState(loadKeputusan);
  const [baca, setBaca] = useState(loadBaca);
  const [kawal, setKawal] = useState(loadKawal);

  const pasien: Pasien[] = [
    ...CATATAN.filter((c) => putusan[c.id] === "dilaporkan").map((c) => ({ id: c.id, nama: namaTampil(c, tur), asal: `Dari Cocokkan. ${c.faskes}, Pandeglang, didiagnosis ${c.hari} hari lalu.` })),
    ...baca.map((b) => ({ id: b.id, nama: b.id === ID_DARTO && !tur ? "Peserta contoh" : b.nama, asal: `Dari Baca. Usia ${b.usia} tahun.`, tes: b })),
  ];
  if (tur) pasien.sort((a, b) => Number(tokoh(b.id)) - Number(tokoh(a.id)));

  const ubah = (id: string, v: Kawal) => {
    const next = { ...kawal, [id]: { ...kawal[id], ...v } };
    setKawal(next);
    saveKawal(next);
  };
  const catatTes = (id: string, hasil: HasilBaca["hasil"]) => {
    const next = baca.map((b) => (b.id === id ? { ...b, hasil } : b));
    setBaca(next);
    saveBaca(next);
  };

  if (pasien.length === 0) {
    return (
      <div className="rounded-[20px] border border-line bg-card p-8 text-center sm:p-12">
        <h2 className="text-xl font-semibold text-ink">Belum ada pasien yang dikawal</h2>
        <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-ink-soft">Pasien muncul di sini setelah faskes melaporkannya lewat Cocokkan, atau setelah dikirim dari Baca untuk dites.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button size="lg" onClick={onGoCocokkan}><FileSearch className="size-4" aria-hidden="true" /><span>Buka Cocokkan</span></Button>
          <Button size="lg" variant="outline" onClick={onGoBaca}><ScanLine className="size-4" aria-hidden="true" /><span>Buka Baca</span></Button>
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="kawal-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="kawal-heading" className="text-2xl font-semibold tracking-[-0.02em]">{pasien.length} orang dikawal</h2>
        <PitaSimulasi text="SIMULASI: semua orang fiktif" />
      </div>
      <ul className="grid gap-4 lg:grid-cols-2">
        {pasien.map((p) => {
          const k = kawal[p.id] ?? {};
          const bulan = Math.min(6, Math.max(0, Number(k.bulan) || 0));
          const menunggu = p.tes && p.tes.hasil !== "positif";
          return (
            <li key={p.id} data-pasien={p.id} className="space-y-4 rounded-[20px] border border-line bg-card p-4 sm:p-5">
              <div>
                <h3 className="text-lg font-semibold text-ink">{p.nama}</h3>
                <p className="mt-0.5 text-sm text-ink-soft">{p.asal}</p>
              </div>

              {menunggu ? (
                p.tes!.hasil === "negatif" ? (
                  <p className="text-sm text-ink">Tes TCM negatif. Tidak perlu obat TB. Bila gejala berlanjut, periksa kembali ke dokter.</p>
                ) : (
                  <>
                    <p className="text-sm leading-relaxed text-ink"><strong>Berikutnya:</strong> {p.tes!.saran}</p>
                    <div className="flex flex-wrap gap-2">
                      <Button size="lg" onClick={() => catatTes(p.id, "positif")}>Simulasikan: TB terkonfirmasi</Button>
                      <Button size="lg" variant="outline" onClick={() => catatTes(p.id, "negatif")}>Bukan TB</Button>
                    </div>
                  </>
                )
              ) : !k.pendamping ? (
                <>
                  <p className="text-sm text-ink">Sudah tercatat, tetapi belum punya pendamping minum obat.</p>
                  <Button size="lg" onClick={() => ubah(p.id, { pendamping: true })}><HeartHandshake className="size-4" aria-hidden="true" /><span>Tunjuk pendamping</span></Button>
                </>
              ) : (
                <>
                  <ol aria-label={`Pengobatan ${bulan} dari 6 bulan`} className="grid grid-cols-6 gap-1.5">
                    {BULAN.map((b) => (
                      <li key={b} className={cn("grid h-16 place-items-center rounded-2xl text-lg font-bold tabular-nums", b <= bulan ? "bg-sage text-on-fill" : "border-2 border-dashed border-line-strong text-ink-soft")}>
                        {b <= bulan ? <Check className="size-5" aria-label={`Bulan ${b} selesai`} /> : b}
                      </li>
                    ))}
                  </ol>
                  <p role="status" className="text-sm text-ink">{bulan === 6 ? "Pengobatan lengkap enam bulan. Pastikan pemeriksaan akhir pengobatan dilakukan." : `Didampingi. Obat ${bulan} dari 6 bulan sudah diminum.`}</p>
                  <div className="flex flex-wrap gap-2">
                    {bulan < 6 ? <Button size="lg" onClick={() => ubah(p.id, { bulan: bulan + 1 })}>Catat bulan {bulan + 1} selesai</Button> : null}
                    {bulan > 0 ? <Button size="lg" variant="ghost" onClick={() => ubah(p.id, { bulan: bulan - 1 })}><Undo2 className="size-4" aria-hidden="true" /><span>Batalkan catatan terakhir</span></Button> : null}
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>
      <p className="max-w-[80ch] text-sm leading-relaxed text-ink-soft">Catatan ini tersimpan di perangkat ini saja. Lama pengobatan enam bulan berlaku untuk TB sensitif obat.</p>
    </section>
  );
}
