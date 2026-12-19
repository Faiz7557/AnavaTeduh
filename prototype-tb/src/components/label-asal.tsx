import { useEffect, useRef, useState } from "react";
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
 * Chip penanda asal data wajib di samping setiap angka (PRD §6, Design Brief §4, TRD §6).
 * Klik untuk membuka popover berisi sumber, seksi notebook, dan makna label.
 */
export function LabelAsal({ label, sumber, seksi, klaimId, compact = false, className }: LabelAsalProps) {
  const norm = normalizeLabel(label);
  const meta = LABEL_META[norm];
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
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
          setOpen((v) => !v);
        }}
        className={cn(
          "inline-flex items-center gap-1 rounded-full border font-mono font-semibold tracking-tight transition-colors cursor-pointer",
          compact ? "px-1.5 py-0.5 text-[10px] leading-none" : "px-2 py-0.5 text-[11px] leading-tight",
          meta.badgeClass,
        )}
        title={`${meta.title}${sumber ? ` — ${sumber}` : ""}`}
      >
        <span>{meta.short}</span>
        <Info className={compact ? "size-2.5 opacity-75" : "size-3 opacity-75"} aria-hidden="true" />
      </button>

      {open ? (
        <span
          role="dialog"
          aria-label={`Sumber label ${meta.title}`}
          className="absolute left-0 top-full z-50 mt-1.5 w-64 rounded-xl border border-[#D5E6E5] bg-white p-3 text-left text-xs text-[#063B4D] shadow-lg"
        >
          <span className="block font-display text-xs font-semibold text-[#063B4D]">{meta.title}</span>
          <span className="mt-1 block text-[11px] leading-relaxed text-[#466873]">{meta.desc}</span>
          {sumber ? (
            <span className="mt-2 block border-t border-[#E3EEED] pt-1.5 text-[11px] text-[#063B4D]">
              <strong>Sumber:</strong> {sumber}
            </span>
          ) : null}
          {seksi || klaimId ? (
            <span className="mt-1 block font-mono text-[10px] text-[#466873]">
              {seksi ? `Notebook: ${seksi}` : ""}
              {seksi && klaimId ? " · " : ""}
              {klaimId ? `Klaim ${klaimId}` : ""}
            </span>
          ) : null}
        </span>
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
