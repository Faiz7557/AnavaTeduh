import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { LabelAsal } from "@/components/label-asal";
import { LUNG_HOTSPOTS, type LungHotspotId, type LungVisualMode } from "./types";

const LungsCanvas3D = lazy(() => import("./LungsCanvas3D"));

/** Hanya perangkat dengan akselerasi grafis. Render lewat CPU membekukan halaman, jadi memakai gambar diam. */
export function dukungWebGL2(): boolean {
  if (typeof WebGL2RenderingContext === "undefined") return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

interface Props {
  mode: LungVisualMode;
  interaktif: boolean;
  jeda: boolean;
  gerakMinim: boolean;
  putaran: { arah: -1 | 1; urut: number } | null;
  onGagal: () => void;
  onSelectPeran: (peran: "dinkes" | "lapangan" | "audit", sub?: string) => void;
}

/** Panggung paru: gambar diam muncul lebih dulu, lalu digantikan kanvas 3D pada posisi yang sama. */
export function HeroLungs3D({ mode, interaktif, jeda, gerakMinim, putaran, onGagal, onSelectPeran }: Props) {
  const [siap, setSiap] = useState(false);
  const [aktif, setAktif] = useState<LungHotspotId | null>(null);
  const onSiap = useCallback(() => setSiap(true), []);
  const pilih = useCallback((id: LungHotspotId) => setAktif((p) => (p === id ? null : id)), []);
  useEffect(() => setAktif(null), [mode]);
  const info = LUNG_HOTSPOTS.find((h) => h.id === aktif);
  const tampil3D = interaktif && siap;

  return (
    <div role="region" aria-label="Model 3D paru-paru" className="relative size-full">
      <img
        src="/brand/paru-hero.webp"
        alt={tampil3D ? "" : "Model paru-paru manusia tampak depan: tiga lobus kanan, dua lobus kiri, trakea, dan arteri pulmonalis"}
        width={1100}
        height={1056}
        fetchPriority="high"
        className={`pointer-events-none absolute inset-0 size-full select-none object-contain transition-opacity duration-300 ${tampil3D ? "opacity-0" : ""}`}
      />
      {interaktif ? (
        <div className={`absolute inset-0 transition-opacity duration-300 ${siap ? "" : "opacity-0"}`}>
          <Suspense fallback={null}>
            <LungsCanvas3D {...{ mode, jeda, gerakMinim, putaran, aktif, onSiap, onGagal }} onPilihTitik={pilih} />
          </Suspense>
        </div>
      ) : null}

      {tampil3D && info ? (
        <div
          role="dialog"
          aria-label={`Detail ${info.badge}`}
          className="absolute bottom-3 left-1/2 z-30 w-[min(92%,350px)] -translate-x-1/2 rounded-2xl border border-line bg-card p-4 text-ink shadow-kartu"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-ink-soft">{info.badge}</p>
              <h2 className="mt-0.5 text-base font-bold leading-snug">{info.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => setAktif(null)}
              aria-label="Tutup detail anatomi"
              className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-ink-soft hover:bg-fill"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{info.desc}</p>
          <p data-angka="true" className="mt-2.5 flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span>{info.metric}</span>
            <LabelAsal label={info.label} sumber={info.sumber} klaimId={info.klaimId} compact />
          </p>
          <button
            type="button"
            onClick={() => onSelectPeran(info.targetPeran, info.targetSub)}
            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-fill hover:bg-primary-hover"
          >
            {info.ctaLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
