import * as React from "react";
import { LabelAsal } from "@/components/label-asal";
import { cn } from "@/lib/utils";
import type { Label } from "@/types/temu";

export type MetricTileTone = "primary" | "canopy" | "danger" | "stop" | "caution" | "neutral";

const TONE_ICON: Record<MetricTileTone, string> = {
  primary: "bg-[#ECF8F7] text-[#075E68] ring-1 ring-[#0A8F9D]/20",
  canopy: "bg-[#F3F7ED] text-[#3F581F] ring-1 ring-[#6B8F3D]/25",
  danger: "bg-[#FDF2F0] text-[#9B3B2E] ring-1 ring-[#C65A4B]/22",
  stop: "bg-[#FBF0F7] text-[#8A1A5C] ring-1 ring-[#B8227B]/20",
  caution: "bg-[#FCF6EC] text-[#7A4A14] ring-1 ring-[#D98A3A]/25",
  neutral: "bg-[#EEF6F5] text-[#063B4D] ring-1 ring-[#063B4D]/12",
};

export interface MetricTileProps {
  icon?: React.ComponentType<{ className?: string }>;
  judul: string;
  nilai: React.ReactNode;
  rentang?: string;
  keterangan?: React.ReactNode;
  label: Label | string;
  sumber?: string;
  seksi?: string;
  klaimId?: string;
  tone?: MetricTileTone;
  large?: boolean;
  className?: string;
}

/**
 * Kartu KPI dengan slot wajib LabelAsal dan rentang ketidakpastian (Design Brief §4).
 * Teks angka selalu lagoon (#063B4D) demi kontras WCAG 2.2 AA >= 4.5:1.
 */
export function MetricTile({
  icon: Icon,
  judul,
  nilai,
  rentang,
  keterangan,
  label,
  sumber,
  seksi,
  klaimId,
  tone = "neutral",
  large = false,
  className,
}: MetricTileProps) {
  return (
    <div
      data-angka="true"
      className={cn(
        "flex flex-col justify-between gap-2 rounded-[0.9rem] border border-[#D5E6E5] bg-white p-4 transition-shadow hover:shadow-sm",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {Icon ? (
            <span className={cn("inline-flex size-8 shrink-0 items-center justify-center rounded-xl", TONE_ICON[tone])}>
              <Icon className="size-4" aria-hidden="true" />
            </span>
          ) : null}
          <span className="text-xs font-medium text-[#466873] leading-snug">{judul}</span>
        </div>
        <LabelAsal label={label} sumber={sumber} seksi={seksi} klaimId={klaimId} compact />
      </div>

      <div>
        <div
          className={cn(
            "font-display font-bold tracking-tight tabular-nums text-[#063B4D]",
            large ? "text-3xl sm:text-4xl" : "text-2xl",
          )}
        >
          {nilai}
        </div>
        {rentang ? (
          <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#466873]">Rentang: {rentang}</p>
        ) : null}
        {keterangan ? <p className="mt-1 text-xs leading-relaxed text-[#466873]">{keterangan}</p> : null}
      </div>
    </div>
  );
}
