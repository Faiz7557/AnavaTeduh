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
 * Chip penanda asal data wajib di samping setiap angka (PRD §6, Design Brief 2.0).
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
          "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border font-mono font-semibold tracking-tight transition-[transform,background-color] duration-150 active:scale-[0.97] cursor-pointer",
          compact ? "px-1.5 py-0.5 text-[10px] leading-none" : "px-2 py-0.5 text-[11px] leading-tight",
          meta.badgeClass,
        )}
        title={`${meta.title}${sumber ? ` — ${sumber}` : ""}`}
      >
        <span>{meta.short}</span>
        <Info className={compact ? "size-2.5 opacity-80" : "size-3 opacity-80"} aria-hidden="true" />
      </button>

      {open ? (
        <span
          role="dialog"
          aria-label={`Sumber label ${meta.title}`}
          className="absolute left-0 top-full z-50 mt-1.5 w-64 rounded-2xl border border-[#E3D0CA] bg-[#FFFDFC] p-3 text-left text-xs text-[#3B1B22] shadow-[0_14px_34px_-10px_rgba(59,27,34,0.22)]"
        >
          <span className="block font-display text-xs font-bold text-[#3B1B22]">{meta.title}</span>
          <span className="mt-1 block text-[11px] leading-relaxed text-[#6B484E]">{meta.desc}</span>
          {sumber ? (
            <span className="mt-2 block border-t border-[#EFE2DD] pt-1.5 text-[11px] text-[#3B1B22]">
              <strong>Sumber:</strong> {sumber}
            </span>
          ) : null}
          {seksi || klaimId ? (
            <span className="mt-1 block font-mono text-[10px] text-[#6B484E]">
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
