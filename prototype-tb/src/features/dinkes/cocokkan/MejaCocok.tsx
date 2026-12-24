import { useMemo, useState } from "react";
import { Check, CheckCheck, RotateCcw, Send, X } from "lucide-react";
import { AngkaBerlabel } from "@/components/label-asal";
import { PitaSimulasi } from "@/components/pita-simulasi";
import { Button } from "@/components/ui/button";
import { CATATAN, pasangkan, SITB, statusDari, urutkan, type Keputusan, type Pasangan, type Status } from "@/lib/cocokkan";
import { loadKeputusan, saveKeputusan } from "@/lib/sesi";
import { cn } from "@/lib/utils";

const PASANGAN = pasangkan(CATATAN, SITB).sort(urutkan);
const TARGET = 84;
const SUMBER: Record<string, string> = { resep_obat: "Resep obat TB", klaim: "Klaim layanan", rekam_medis: "Rekam medis", hasil_lab: "Hasil lab" };
const TAB: { id: Status; nama: string; kosong: string }[] = [
  { id: "periksa", nama: "Perlu dicek", kosong: "Semua catatan ragu sudah diputuskan." },
  { id: "belum", nama: "Belum dilaporkan", kosong: "Semua catatan sudah diminta ke faskes." },
  { id: "diminta", nama: "Menunggu faskes", kosong: "Belum ada permintaan yang dikirim." },
  { id: "tercatat", nama: "Tercatat", kosong: "Belum ada." },
];
const tgl = (s: string) => new Date(`${s}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
/** Catatan yang memerankan Bu Rina. Hanya tampil saat tur berjalan. */
const RINA = PASANGAN.find((p) => p.hasil === "tak" && p.catatan.jenis === "klinik" && p.catatan.dx === "klinis")!;

function Identitas({ judul, baris, warna }: { judul: string; baris: [string, string][]; warna: string }) {
  return (
    <div className={cn("rounded-2xl border-t-4 bg-panel p-4", warna)}>
      <h4 className="text-sm font-bold text-ink">{judul}</h4>
      <dl className="mt-2.5 space-y-2 text-sm">
        {baris.map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs text-ink-soft">{k}</dt>
            <dd className="font-semibold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function MejaCocok({ tur, onGoLacak }: { tur: boolean; onGoLacak: () => void }) {
  const [putusan, setPutusan] = useState<Record<string, Keputusan>>(() => loadKeputusan());
  const [tab, setTab] = useState<Status>("belum");
  const [pilih, setPilih] = useState<string | null>(null);
  const [kabar, setKabar] = useState("");

  const kelompok = useMemo(() => {
    const m: Record<Status, Pasangan[]> = { periksa: [], belum: [], diminta: [], tercatat: [] };
    for (const p of PASANGAN) m[statusDari(p, putusan[p.catatan.id])].push(p);
    if (tur) m.belum.sort((a, b) => Number(b === RINA) - Number(a === RINA));
    return m;
  }, [putusan, tur]);

  const daftar = kelompok[tab];
  const aktif = daftar.find((p) => p.catatan.id === pilih) ?? daftar[0];
  const nama = (p: Pasangan) => (tur && p === RINA ? "Bu Rina (contoh tur)" : p.catatan.nama);
  const baru = PASANGAN.filter((p) => putusan[p.catatan.id] === "dilaporkan").length;
  const n = kelompok.tercatat.length;

  const putuskan = (p: Pasangan, k: Keputusan, pesan: string) => {
    const next = { ...putusan, [p.catatan.id]: k };
    setPutusan(next);
    saveKeputusan(next);
    setKabar(`${nama(p)}: ${pesan}`);
    setPilih(null);
  };
  const ulang = () => {
    setPutusan({});
    saveKeputusan({});
    setKabar("Meja kerja dikembalikan ke awal.");
    setTab("belum");
  };

  return (
    <section aria-labelledby="meja-heading" className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-[68ch]">
          <h2 id="meja-heading" className="text-2xl font-semibold tracking-[-0.02em]">Meja pencocokan Pandeglang</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            Catatan dari rumah sakit, klinik, dan lab disandingkan dengan SITB. Sistem hanya memutuskan sendiri bila NIK dan identitas cocok. Sisanya diputuskan petugas.
          </p>
        </div>
        <PitaSimulasi text="SIMULASI: semua orang dan faskes fiktif" />
      </div>

      <div data-angka="true" className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
          <p aria-live="polite" className="text-ink">
            <AngkaBerlabel nilai={<span className="font-display text-3xl font-extrabold">{n}</span>} label="SIMULASI" sumber="100 catatan fiktif. Proporsi 34 tak dilaporkan mengikuti Pandeglang, Studi Inventori TBC 2023, hal. 106" /> dari 100 catatan sudah tercatat
          </p>
          <p className="text-ink-soft">Target uji coba: {TARGET}, setara rata-rata nasional</p>
        </div>
        <div className="relative h-4 overflow-hidden rounded-full bg-fill" role="img" aria-label={`${n} tercatat, ${kelompok.diminta.length} menunggu faskes, ${kelompok.periksa.length} perlu dicek, ${kelompok.belum.length} belum dilaporkan`}>
          <div className="absolute inset-y-0 left-0 bg-sage transition-[width] duration-500" style={{ width: `${n}%` }} />
          <div className="absolute inset-y-0 bg-ochre transition-[left,width] duration-500" style={{ left: `${n}%`, width: `${kelompok.diminta.length}%` }} />
          <div className="absolute inset-y-0 w-0.5 bg-ink" style={{ left: `${TARGET}%` }} />
        </div>
      </div>

      <div role="group" aria-label="Saring catatan" className="flex flex-wrap gap-1.5">
        {TAB.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => {
              setTab(t.id);
              setPilih(null);
            }}
            className={cn("min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold sm:min-h-10", tab === t.id ? "bg-primary text-on-fill" : "bg-fill text-ink hover:bg-wine-soft")}
          >
            {t.nama} <span className="tabular-nums opacity-80">{kelompok[t.id].length}</span>
          </button>
        ))}
        <Button type="button" variant="ghost" className="ml-auto" onClick={ulang} disabled={Object.keys(putusan).length === 0}>
          <RotateCcw className="size-4" aria-hidden="true" />
          <span>Ulangi dari awal</span>
        </Button>
      </div>

      <p role="status" className={cn("text-sm font-medium text-sage-ink", !kabar && "sr-only")}>{kabar}</p>

      {!aktif ? (
        <div className="rounded-[20px] border border-line bg-card p-10 text-center text-sm text-ink-soft">{TAB.find((t) => t.id === tab)!.kosong}</div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          <ul aria-label="Daftar catatan" className="max-h-72 divide-y divide-line overflow-y-auto overscroll-contain rounded-[20px] border border-line bg-card lg:col-span-4 lg:max-h-[620px]">
            {daftar.map((p) => (
              <li key={p.catatan.id}>
                <button
                  type="button"
                  aria-current={p === aktif ? "true" : undefined}
                  onClick={() => setPilih(p.catatan.id)}
                  className={cn("flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left", p === aktif ? "bg-fill" : "hover:bg-panel")}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-ink">{nama(p)}</span>
                    <span className="block truncate text-xs text-ink-soft">{p.catatan.faskes}, {p.catatan.hari} hari lalu</span>
                  </span>
                  {p.catatan.dx === "klinis" ? <span className="shrink-0 rounded-full bg-ochre-soft px-2 py-0.5 text-[11px] font-semibold text-ochre-ink">Klinis</span> : null}
                </button>
              </li>
            ))}
          </ul>

          <div className="space-y-5 rounded-[20px] border border-line bg-card p-4 sm:p-6 lg:col-span-8 lg:self-start">
            <div className="grid gap-3 sm:grid-cols-2">
              <Identitas
                judul={`Catatan faskes ${aktif.catatan.id}`}
                warna="border-ochre"
                baris={[["Nama", nama(aktif)], ["Tanggal lahir", tgl(tur && aktif === RINA ? "1981-03-12" : aktif.catatan.lahir)], ["Kecamatan", aktif.catatan.kec], ["NIK tersamar", aktif.catatan.token ?? "Tidak dicatat"], ["Sumber", `${SUMBER[aktif.catatan.sumber]}, ${aktif.catatan.faskes}`]]}
              />
              {aktif.kandidat && aktif.hasil !== "tak" ? (
                <Identitas
                  judul={`Calon pasangan di SITB ${aktif.kandidat.id}`}
                  warna="border-sage"
                  baris={[["Nama", aktif.kandidat.nama], ["Tanggal lahir", tgl(aktif.kandidat.lahir)], ["Kecamatan", aktif.kandidat.kec], ["NIK tersamar", aktif.kandidat.token ?? "Tidak dicatat"], ["Masuk SITB", tgl(aktif.kandidat.notif)]]}
                />
              ) : (
                <div className="grid place-items-center rounded-2xl border-2 border-dashed border-line-strong p-6 text-center text-sm text-ink-soft">
                  <p><strong className="block text-base text-ink">Tidak ada di SITB</strong>Tidak ada satu pun entri yang cukup mirip. Kemungkinan besar kasus ini belum dilaporkan.</p>
                </div>
              )}
            </div>

            {aktif.kandidat && aktif.hasil !== "tak" ? (
              <div data-angka="true">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-sm font-bold text-ink">Mengapa skornya {aktif.skor} dari 100</h4>
                  <AngkaBerlabel nilai={aktif.hasil === "cocok" ? "Cocok (≥ 70)" : "Ragu (35–69)"} label="PROTOTIPE" sumber="Aturan poin terbuka TB Catch. Bobot ditetapkan tim dan belum diuji pada data nyata." />
                </div>
                <ul className="mt-3 space-y-2.5">
                  {aktif.aturan.map((a) => (
                    <li key={a.nama} className="grid grid-cols-[7.5rem_1fr_3.5rem] items-center gap-x-3 text-sm">
                      <span className="font-semibold text-ink">{a.nama}</span>
                      <span className="h-2.5 overflow-hidden rounded-full bg-fill"><span className={cn("block h-full", a.poin < 0 ? "bg-coral" : "bg-sage")} style={{ width: `${(100 * Math.abs(a.poin)) / a.maks}%` }} /></span>
                      <span className="text-right font-mono text-xs tabular-nums text-ink">{a.poin} / {a.maks}</span>
                      <span className="col-span-3 text-xs text-ink-soft sm:col-start-2 sm:col-span-2">{a.alasan}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {aktif.catatan.dx === "klinis" && tab !== "tercatat" ? (
              <p data-angka="true" className="text-sm leading-relaxed text-ink-soft">
                Didahulukan karena diagnosisnya klinis, tanpa bukti lab. Peluangnya tidak dilaporkan <AngkaBerlabel nilai="3,1 kali" label="HASIL HITUNG TIM" sumber="Rasio odds dari Studi Inventori TBC 2023, hal. 101–104, rentang 2,3–4,2. Belum disesuaikan antarfaktor." /> lebih besar.
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2 border-t border-line pt-4">
              {tab === "periksa" ? (
                <>
                  <Button size="lg" onClick={() => putuskan(aktif, "sama", "dinyatakan orang yang sama, sudah tercatat.")}><Check className="size-4" aria-hidden="true" /><span>Orang yang sama</span></Button>
                  <Button size="lg" variant="outline" onClick={() => putuskan(aktif, "beda", "dinyatakan orang berbeda, pindah ke Belum dilaporkan.")}><X className="size-4" aria-hidden="true" /><span>Bukan orang yang sama</span></Button>
                </>
              ) : tab === "belum" ? (
                <Button size="lg" onClick={() => putuskan(aktif, "diminta", `permintaan lapor dikirim ke ${aktif.catatan.faskes}.`)}><Send className="size-4" aria-hidden="true" /><span>Minta faskes melapor</span></Button>
              ) : tab === "diminta" ? (
                <Button size="lg" onClick={() => putuskan(aktif, "dilaporkan", "sudah dilaporkan faskes ke SITB dan masuk antrean Lacak.")}><CheckCheck className="size-4" aria-hidden="true" /><span>Simulasikan: faskes sudah melapor</span></Button>
              ) : (
                <p className="text-sm text-ink-soft">Kasus ini sudah ada di SITB.</p>
              )}
              {baru > 0 ? <Button size="lg" variant="ghost" onClick={onGoLacak}>Lihat {baru} pasien baru di Lacak</Button> : null}
            </div>
          </div>
        </div>
      )}
      <p className="max-w-[80ch] text-xs leading-relaxed text-ink-soft">TB Catch tidak menulis ke SITB. Faskes yang melapor, dinas kesehatan yang meminta dan memeriksa. NIK disamarkan satu arah sebelum dibandingkan.</p>
    </section>
  );
}
