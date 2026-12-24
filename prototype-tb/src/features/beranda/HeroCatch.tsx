import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Pause, Play, Rotate3d, RotateCcw, RotateCw } from "lucide-react";
import analisis from "@/lib/analisis-catch.json";
import { fmtInt } from "@/lib/label";
import { dukungWebGL2, HeroLungs3D } from "@/components/hero-3d/HeroLungs3D";
import type { LungVisualMode } from "@/components/hero-3d/types";
import { LabelAsal } from "@/components/label-asal";
import type { PeranId } from "@/types/temu";

const MODE: { id: LungVisualMode; nama: string; ket: string }[] = [
  { id: "anatomi", nama: "Anatomi", ket: "" },
  {
    id: "pindai",
    nama: "Pindai",
    ket: "Contoh letak lesi di segmen apikal dan posterior, lokasi yang umum pada TB paru dewasa. Ini ilustrasi, bukan hasil pindai pasien.",
  },
  {
    id: "empatlima",
    nama: "4 dari 5",
    ket: "Pada 2024, notifikasi setara sekitar 4 dari 5 estimasi kasus. Satu lobus yang berwarna menandai selisihnya. Ini kiasan visual, bukan ukuran organ.",
  },
];

function Fakta({ nilai, nama, ket, sumber, kanan }: { nilai: string; nama: string; ket: string; sumber: string; kanan?: boolean }) {
  return (
    <div data-angka="true" className={kanan ? "text-right" : ""}>
      <h2 className="text-lg font-semibold sm:text-xl pendek:text-base">{nama}</h2>
      <p className="mt-1 font-display text-4xl font-extrabold leading-none tracking-[-0.03em] tabular-nums sm:text-5xl pendek:text-4xl">{nilai}</p>
      <p className="mt-2 max-w-[26ch] text-sm text-ink-soft pendek:mt-1 pendek:text-[13px]">{ket}</p>
      <LabelAsal className="mt-2 pendek:mt-1" label="SIMULASI" sumber={sumber} compact />
    </div>
  );
}

const TOMBOL_IKON = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink hover:bg-fill sm:size-10";

export function HeroCatch({ onSelectPeran }: { onSelectPeran: (peran: PeranId, modul?: string) => void }) {
  const [mode, setMode] = useState<LungVisualMode>("anatomi");
  const [bisa3D, setBisa3D] = useState(false);
  const [interaktif, setInteraktif] = useState(false);
  const [gerakMinim, setGerakMinim] = useState(false);
  const [jeda, setJeda] = useState(false);
  const [putaran, setPutaran] = useState<{ arah: -1 | 1; urut: number } | null>(null);

  useEffect(() => {
    const ok = dukungWebGL2();
    setBisa3D(ok);
    // Ponsel memuat 3D hanya bila diminta, demi kuota data dan baterai
    if (ok && window.matchMedia("(min-width: 640px)").matches) setInteraktif(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sinkron = () => {
      setGerakMinim(mq.matches);
      setJeda(mq.matches);
    };
    sinkron();
    mq.addEventListener("change", sinkron);
    return () => mq.removeEventListener("change", sinkron);
  }, []);

  const gagal = useCallback(() => {
    setInteraktif(false);
    setBisa3D(false);
  }, []);
  const putar = (arah: -1 | 1) => setPutaran((p) => ({ arah, urut: (p?.urut ?? 0) + 1 }));
  const ket = MODE.find((m) => m.id === mode)!.ket;

  let kendali: ReactNode = null;
  if (interaktif) {
    kendali = (
      <>
        <div role="group" aria-label="Tampilan paru-paru" className="flex">
          {MODE.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className="min-h-11 cursor-pointer whitespace-nowrap rounded-full px-3.5 text-sm font-semibold text-ink-soft hover:text-ink aria-pressed:bg-fill aria-pressed:text-ink sm:min-h-10"
            >
              {m.nama}
            </button>
          ))}
        </div>
        <div className="flex">
          <button type="button" className={TOMBOL_IKON} aria-label="Putar paru ke kiri" onClick={() => putar(-1)}>
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className={TOMBOL_IKON} aria-label="Putar paru ke kanan" onClick={() => putar(1)}>
            <RotateCw className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className={TOMBOL_IKON} aria-label={jeda ? "Lanjutkan gerak napas" : "Hentikan gerak napas"} onClick={() => setJeda((j) => !j)}>
            {jeda ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </>
    );
  } else if (bisa3D) {
    kendali = (
      <button type="button" onClick={() => setInteraktif(true)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink hover:bg-fill">
        <Rotate3d className="size-4" aria-hidden="true" />
        Buka model 3D
      </button>
    );
  }

  return (
    <section aria-label="Ringkasan TB Catch" className="hero-panggung relative left-1/2 -mt-6 w-screen -translate-x-1/2 overflow-hidden">
      <div className="relative mx-auto flex max-w-[1520px] flex-col px-4 pb-7 sm:px-10 lg:block lg:h-[clamp(520px,calc(100svh-61px),880px)] lg:pb-0">
        <p aria-hidden="true" className="hero-raksasa pointer-events-none absolute inset-x-0 top-[9vw] select-none text-center sm:top-[6vw] lg:top-[min(4.4vw,62px)] pendek:top-7">
          TB CATCH
        </p>

        <div className="relative mx-auto h-[min(108vw,560px)] w-full max-w-[1000px] pt-[7vw] lg:absolute lg:left-1/2 lg:top-[13%] lg:h-[74%] xl:top-[10%] xl:h-[81%] lg:-translate-x-1/2 lg:pt-0">
          <div aria-hidden="true" className="hero-bayangan absolute bottom-[1%] left-1/2 h-[13%] w-[62%] -translate-x-1/2" />
          <HeroLungs3D {...{ mode, interaktif, jeda, gerakMinim, putaran }} onGagal={gagal} onSelectPeran={onSelectPeran} />
        </div>

        <div className="relative mt-4 max-w-[330px] lg:pointer-events-none lg:absolute lg:left-10 lg:bottom-[228px] lg:mt-0 lg:max-w-[215px] xl:max-w-[320px] pendek:bottom-[166px]">
          <h1 className="text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.02em] lg:text-[1.5rem] xl:text-[1.85rem] pendek:text-[1.35rem]">Platform Cerdas untuk Mencocokkan, Mencari, dan Mengawal Kasus TB yang Hilang</h1>
          <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink-soft pendek:mt-1.5 pendek:text-[13px] pendek:leading-snug">
            {ket || "Separuh yang hilang sebenarnya sudah pernah bertemu dokter."}
          </p>
        </div>

        <div className="relative order-2 mt-7 flex justify-between gap-6 lg:absolute lg:inset-x-10 lg:bottom-9 lg:mt-0 pendek:bottom-5">
          <Fakta nama="Rapikan laporan RS" nilai={`±${fmtInt(analisis.rs_ribu)} ribu`} ket="kasus per tahun kembali tercatat" sumber="Skenario laporan RS setara puskesmas, Studi Inventori TBC 2023. Cakupan +4,1 poin (2,6–5,6)." />
          <Fakta kanan nama="Atur jadwal mobil rontgen" nilai="1,8 kali" ket="temuan di Jawa Tengah, anggaran sama" sumber="Optimasi MILP, 120 skenario, rentang 1,7–2,3 kali. Tujuh kabupaten prioritas dijamin 35 hari." />
        </div>

        <div className="hero-dok relative z-20 order-1 mx-auto mt-6 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-[28px] p-1.5 lg:absolute lg:bottom-6 pendek:bottom-4 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 lg:flex-nowrap lg:rounded-full">
          {kendali}
          <button
            type="button"
            onClick={() => onSelectPeran("dinkes", "cocokkan")}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 text-sm font-semibold text-on-fill hover:bg-primary-hover active:scale-[0.98]"
          >
            Mulai sebagai Dinkes
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
