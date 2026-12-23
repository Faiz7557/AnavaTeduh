import { useEffect, useRef } from "react";
import { buatParu } from "./paruScene";
import { LUNG_HOTSPOTS, type LungHotspotId, type LungVisualMode } from "./types";

interface Props {
  mode: LungVisualMode;
  jeda: boolean;
  gerakMinim: boolean;
  putaran: { arah: -1 | 1; urut: number } | null;
  aktif: LungHotspotId | null;
  onPilihTitik: (id: LungHotspotId) => void;
  onSiap: () => void;
  onGagal: () => void;
}

type Paru = Awaited<ReturnType<typeof buatParu>>;

export default function LungsCanvas3D({ mode, jeda, gerakMinim, putaran, aktif, onPilihTitik, onSiap, onGagal }: Props) {
  const wadah = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const titik = useRef(new Map<string, HTMLButtonElement>());
  const paru = useRef<Paru | null>(null);
  const status = useRef({ mode, jeda, gerakMinim });
  status.current = { mode, jeda, gerakMinim };

  useEffect(() => {
    const el = wadah.current!;
    const c = kanvas.current!;
    let batal = false;
    let raf = 0;
    let terlihat = true;
    let lalu = performance.now();
    let lambat = 0;
    let seret: { x: number; y: number } | null = null;

    const bingkai = (t: number) => {
      raf = requestAnimationFrame(bingkai);
      const p = paru.current;
      const jarak = t - lalu;
      const dt = Math.min(0.05, jarak / 1000);
      lalu = t;
      if (!p || !terlihat || document.hidden) return;
      // Di bawah ±8 fps selama 25 bingkai berturut-turut: kembali ke gambar diam
      lambat = jarak > 120 ? lambat + 1 : 0;
      if (lambat > 25) {
        cancelAnimationFrame(raf);
        onGagal();
        return;
      }
      for (const q of p.gambar(dt, status.current.gerakMinim)) {
        const b = titik.current.get(q.id);
        if (!b) continue;
        b.style.transform = `translate(${q.x}px, ${q.y}px) translate(-50%, -50%)`;
        b.style.visibility = q.depan ? "visible" : "hidden";
      }
    };
    const io = new IntersectionObserver(([e]) => (terlihat = e.isIntersecting));
    const ro = new ResizeObserver(() => paru.current?.ukuran(el.clientWidth, el.clientHeight));
    const turun = (e: PointerEvent) => {
      seret = { x: e.clientX, y: e.clientY };
      c.setPointerCapture(e.pointerId);
    };
    const geser = (e: PointerEvent) => {
      if (!seret) return;
      paru.current?.putar((e.clientX - seret.x) * 0.008, (e.clientY - seret.y) * 0.004);
      seret = { x: e.clientX, y: e.clientY };
    };
    const naik = () => (seret = null);
    const hilang = (e: Event) => {
      e.preventDefault();
      onGagal();
    };
    c.addEventListener("pointerdown", turun);
    c.addEventListener("pointermove", geser);
    c.addEventListener("pointerup", naik);
    c.addEventListener("pointercancel", naik);
    c.addEventListener("webglcontextlost", hilang);

    buatParu(c, LUNG_HOTSPOTS.map((h) => ({ id: h.id, pos: h.anchor3D, lobus: h.lobus })))
      .then((p) => {
        if (batal) return p.buang();
        paru.current = p;
        p.ukuran(el.clientWidth, el.clientHeight);
        p.mode(status.current.mode);
        p.jeda(status.current.jeda);
        p.gambar(0, true);
        io.observe(el);
        ro.observe(el);
        raf = requestAnimationFrame(bingkai);
        onSiap();
      })
      .catch(() => !batal && onGagal());

    return () => {
      batal = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      c.removeEventListener("pointerdown", turun);
      c.removeEventListener("pointermove", geser);
      c.removeEventListener("pointerup", naik);
      c.removeEventListener("pointercancel", naik);
      c.removeEventListener("webglcontextlost", hilang);
      paru.current?.buang();
      paru.current = null;
    };
  }, [onSiap, onGagal]);

  useEffect(() => paru.current?.mode(mode), [mode]);
  useEffect(() => paru.current?.jeda(jeda), [jeda]);
  useEffect(() => {
    if (putaran) paru.current?.putar(putaran.arah * 0.6);
  }, [putaran]);

  return (
    <div ref={wadah} className="absolute inset-0">
      <canvas ref={kanvas} aria-hidden="true" className="block size-full cursor-grab touch-pan-y active:cursor-grabbing" />
      {LUNG_HOTSPOTS.map((h) => (
        <button
          key={h.id}
          ref={(b) => {
            if (b) titik.current.set(h.id, b);
            else titik.current.delete(h.id);
          }}
          type="button"
          aria-label={`${h.badge}: ${h.title}`}
          aria-expanded={aktif === h.id}
          onClick={() => onPilihTitik(h.id)}
          className="group absolute left-0 top-0 grid size-9 cursor-pointer place-items-center rounded-full"
        >
          <span
            className={`block rounded-full border-2 border-white bg-[#3B1B22] shadow-[0_1px_6px_rgba(0,0,0,0.45)] transition-[width,height] duration-150 ${aktif === h.id ? "size-5" : "size-3 group-hover:size-4"}`}
          />
        </button>
      ))}
    </div>
  );
}
