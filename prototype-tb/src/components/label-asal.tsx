import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Info } from "lucide-react";
import { LABEL_META, normalizeLabel } from "@/lib/label";
import { cn } from "@/lib/utils";
import type { Label } from "@/types/temu";

export interface LabelAsalProps {
  label: Label | string;
  sumber?: string;
  seksi?: string;
  klaimId?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Chip penanda asal data wajib di samping setiap angka (PRD §6, Design Brief 2.0).
 * Klik untuk membuka popover berisi sumber, seksi notebook, dan makna label.
 */
export function LabelAsal({ label, sumber, seksi, klaimId, compact = false, className }: LabelAsalProps) {
  const norm = normalizeLabel(label);
  const meta = LABEL_META[norm];
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const popRef = useRef<HTMLSpanElement | null>(null);
  const [pos, setPos] = useState<React.CSSProperties>({});

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node) && !popRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const tutup = () => setOpen(false);
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", tutup, { passive: true });
    window.addEventListener("resize", tutup);
    return () => {
      window.removeEventListener("scroll", tutup);
      window.removeEventListener("resize", tutup);
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span ref={wrapRef} className={cn("relative inline-flex items-center", className)}>
      <button
        type="button"
        data-label={norm}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          // Portal ke body: panggung dan tabel memotong isi yang keluar dari bidangnya
          const r = e.currentTarget.getBoundingClientRect();
          const kiri = Math.max(8, Math.min(r.left, window.innerWidth - 264));
          setPos(r.bottom + 190 > window.innerHeight ? { left: kiri, bottom: window.innerHeight - r.top + 6 } : { left: kiri, top: r.bottom + 6 });
          setOpen((v) => !v);
        }}
        className={cn(
          "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border font-mono font-semibold tracking-tight transition-[transform,background-color] duration-150 active:scale-[0.97] cursor-pointer",
          compact ? "px-1.5 py-0.5 text-[10px] leading-none" : "px-2 py-0.5 text-[11px] leading-tight",
          meta.badgeClass,
        )}
        title={`${meta.title}${sumber ? ` — ${sumber}` : ""}`}
      >
        <span>{meta.short}</span>
        <Info className={compact ? "size-2.5 opacity-80" : "size-3 opacity-80"} aria-hidden="true" />
      </button>

      {open ? createPortal(
        <span
          ref={popRef}
          style={pos}
          role="dialog"
          aria-label={`Sumber label ${meta.title}`}
          className="fixed z-[60] w-64 rounded-2xl border border-line bg-card p-3 text-left text-xs text-ink shadow-kartu"
        >
          <span className="block font-display text-xs font-bold text-ink">{meta.title}</span>
          <span className="mt-1 block text-[11px] leading-relaxed text-ink-soft">{meta.desc}</span>
          {sumber ? (
            <span className="mt-2 block border-t border-line pt-1.5 text-[11px] text-ink">
              <strong>Sumber:</strong> {sumber}
            </span>
          ) : null}
          {seksi || klaimId ? (
            <span className="mt-1 block font-mono text-[10px] text-ink-soft">
              {seksi ? `Notebook: ${seksi}` : ""}
              {seksi && klaimId ? ", " : ""}
              {klaimId ? `Klaim ${klaimId}` : ""}
            </span>
          ) : null}
        </span>,
        document.body,
      ) : null}
    </span>
  );
}

/**
 * Pembungkus angka inline agar setiap [data-angka] otomatis memiliki [data-label].
 */
export function AngkaBerlabel({
  nilai,
  label,
  sumber,
  seksi,
  klaimId,
  className,
}: {
  nilai: React.ReactNode;
  label: Label | string;
  sumber?: string;
  seksi?: string;
  klaimId?: string;
  className?: string;
}) {
  return (
    <span data-angka="true" className={cn("inline-flex flex-wrap items-center gap-1.5", className)}>
      <span className="font-mono font-semibold tabular-nums">{nilai}</span>
      <LabelAsal label={label} sumber={sumber} seksi={seksi} klaimId={klaimId} compact />
    </span>
  );
}
