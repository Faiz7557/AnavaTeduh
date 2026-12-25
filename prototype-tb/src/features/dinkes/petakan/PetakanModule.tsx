import { useMemo } from "react";
import { ArrowRight, FileSearch, HeartPulse, MapPin, Truck } from "lucide-react";
import { LabelAsal } from "@/components/label-asal";
import { Peta38, WAJAH, wajahDari } from "@/components/peta-38";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fmtDec } from "@/lib/label";
import type { IndoGeoCollection, PetaLapisan, ProvinsiTB, TemuTB } from "@/types/temu";

interface PetakanModuleProps {
  data: TemuTB;
  geojson: IndoGeoCollection;
  lapisan: PetaLapisan;
  selectedProv: string;
  onChangeLapisan: (l: PetaLapisan) => void;
  onSelectProv: (p: string) => void;
  onGoCocokkan: () => void;
  onGoJadwalkan: () => void;
  onGoLacak: () => void;
}

const SOROTAN_CEPAT = [
  { prov: "Banten", tag: "lulus target, laporan bocor" },
  { prov: "Jawa Tengah", tag: "contoh jadwal mobil" },
  { prov: "Kepulauan Riau", tag: "penemuan 50%" },
  { prov: "Papua Pegunungan", tag: "dua kali tertinggal" },
];

/** Alasan memakai angka provinsinya sendiri, bukan rata-rata klasternya. */
function alasan(p: ProvinsiTB, langkah: string): string {
  const kurang = 90 - p.tc_2025;
  if (langkah === "Cocokkan") return p.tc_2025 > 100 ? "Penemuan di atas 100% bisa berarti taksiran kasusnya terlalu rendah, atau pasien luar daerah ikut tercatat. Periksa dulu laporannya." : `Penemuan ${p.tc_2025}%, tetapi laporan masih bisa bocor. Cocokkan catatan faskes sebelum menambah skrining.`;
  if (langkah === "Cari") return `Penemuan ${p.tc_2025}%, masih ${kurang} poin di bawah target. Tambah skrining lebih dulu.`;
  if (langkah === "Kawal") return `Pengobatan berhasil baru ${p.tsr_2025}%, jadi dahulukan pendampingan.${kurang > 15 ? ` Penemuannya juga masih ${p.tc_2025}%, jadi skrining perlu berjalan bersama.` : ""}`;
  return `Penemuan ${p.tc_2025}% dan pengobatan berhasil ${p.tsr_2025}%. Keduanya harus dikejar bersama.`;
}

export function PetakanModule({
  data,
  geojson,
  lapisan,
  selectedProv,
  onChangeLapisan,
  onSelectProv,
  onGoCocokkan,
  onGoJadwalkan,
  onGoLacak,
}: PetakanModuleProps) {
  const prov = useMemo(
    () =>
      data.provinsi.find((p) => p.provinsi === selectedProv) ??
      data.provinsi.find((p) => p.provinsi === "Papua Pegunungan") ??
      data.provinsi[0],
    [data.provinsi, selectedProv],
  );

  const wajah = wajahDari(prov.provinsi);

  return (
    <div className="space-y-6">
      {/* Empat wajah: jembatan dari peta ke langkah pertama */}
      <section aria-labelledby="wajah-heading">
        <h2 id="wajah-heading" className="text-2xl font-semibold tracking-[-0.02em]">Empat wajah, empat langkah pertama</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WAJAH.map((w) => (
            <button key={w.id} type="button" aria-pressed={wajah.id === w.id} onClick={() => { onChangeLapisan("wajah"); if (wajah.id !== w.id) onSelectProv(w.anggota[0]); }} data-angka="true" className={`cursor-pointer rounded-[20px] border bg-card p-4 text-left ${wajah.id === w.id ? "border-ink" : "border-line hover:border-line-strong"}`}>
              <span className="flex items-center gap-2 text-sm font-semibold text-ink"><span className="size-3 rounded-full" style={{ background: w.warna }} />{w.nama}</span>
              <span className="mt-3 block font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">{w.langkah}</span>
              <span className="mt-2 block text-sm text-ink-soft">{w.n} provinsi. Nilai tengah penemuan {fmtDec(w.tc, 0)}%, berhasil diobati {fmtDec(w.tsr, 0)}%.</span>
              <span data-label="HASIL HITUNG TIM" className="sr-only">Hasil hitung tim, median klaster 2024–2025</span>
            </button>
          ))}
        </div>
      </section>

      {/* D-1 & D-2: Peta 38 Provinsi (8/12) + Panel Provinsi & Paket Intervensi MATCH (4/12) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-lg font-bold text-ink">
                  Peta 38 provinsi menurut wajahnya
                </CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Peta38
              provinsi={data.provinsi}
              geojson={geojson}
              lapisan={lapisan}
              selectedProv={prov.provinsi}
              onChangeLapisan={onChangeLapisan}
              onSelectProv={onSelectProv}
            />

            <div className="flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink-soft mr-1">
                <MapPin className="size-3.5 text-wine-ink" aria-hidden="true" />
                Sorotan cepat:
              </span>
              {SOROTAN_CEPAT.map((s) => (
                <button
                  key={s.prov}
                  type="button"
                  onClick={() => onSelectProv(s.prov)}
                  className={`rounded-full px-3 py-1 text-sm font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer ${
                    prov.provinsi === s.prov
                      ? "bg-primary text-on-fill shadow-xs"
                      : "bg-fill text-ink hover:bg-wine-soft"
                  }`}
                >
                  {s.prov}, <span className="font-normal opacity-90">{s.tag}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* D-2: Panel Provinsi + Kartu Paket Intervensi MATCH */}
        <Card className="flex flex-col justify-between lg:col-span-4">
          <CardHeader className="border-b border-line pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-sm font-semibold uppercase tracking-wider text-ink-soft">
                Panel Provinsi, BPS {prov.kode_bps}
              </span>
              <span className="rounded-full bg-fill px-2.5 py-0.5 text-sm font-semibold text-ink">
                {prov.wilayah}
              </span>
            </div>
            <CardTitle className="mt-1 font-display text-2xl font-extrabold text-ink">
              {prov.provinsi}
            </CardTitle>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-fill px-2.5 py-0.5 text-xs font-semibold text-ink">
                <span className="size-2.5 rounded-full" style={{ background: wajah.warna }} />
                {wajah.nama}
              </span>
              {prov.dob_2022 ? (
                <span className="rounded-full bg-plum-soft px-2 py-0.5 text-xs font-semibold text-plum-ink ring-1 ring-plum/25">
                  Provinsi baru 2022
                </span>
              ) : null}
            </div>
          </CardHeader>

          <CardContent className="flex-1 space-y-3.5 pt-4 text-xs">
            <div data-angka="true" className="space-y-1.5 rounded-2xl bg-wine-soft p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-wine-ink">Mulai dari: {wajah.langkah}</span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="Klaster K-Means 38 provinsi. Langkah adalah usulan tim, belum diuji di lapangan." compact />
              </div>
              <p className="text-sm leading-relaxed text-ink">{alasan(prov, wajah.langkah)}</p>
            </div>

            <dl className="divide-y divide-line border-y border-line text-sm">
              {(
                [
                  ["Penemuan 2024 → 2025", `${prov.tc_2024}% → ${prov.tc_2025}%`, "BPS 2024–2025"],
                  ["Berhasil diobati 2025", `${prov.tsr_2025}%`, "BPS 2025"],
                  ["IPM", fmtDec(prov.ipm, 1), "BPS"],
                  ["Penduduk miskin", `${fmtDec(prov.p0, 1)}%`, "BPS"],
                ] as const
              ).map(([nama, nilai, sumber]) => (
                <div key={nama} data-angka="true" className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-ink-soft">{nama}</dt>
                  <dd className="flex items-center gap-2 whitespace-nowrap font-semibold tabular-nums text-ink">
                    {nilai}
                    <LabelAsal label="DATA RESMI" sumber={sumber} compact />
                  </dd>
                </div>
              ))}
            </dl>

            <div className="space-y-2 pt-1">
              {wajah.langkah === "Cocokkan" ? (
                <Button className="w-full" onClick={onGoCocokkan}>
                  <FileSearch className="size-4" aria-hidden="true" />
                  <span>Lihat contoh di Pandeglang</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : wajah.langkah === "Cari" ? (
                <Button className="w-full" onClick={onGoJadwalkan}>
                  <Truck className="size-4" aria-hidden="true" />
                  <span>Lihat contoh jadwal Jawa Tengah</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button className="w-full" onClick={onGoLacak}>
                  <HeartPulse className="size-4" aria-hidden="true" />
                  <span>Buka Lacak</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
