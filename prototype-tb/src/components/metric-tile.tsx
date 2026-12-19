import * as React from "react";
import { LabelAsal } from "@/components/label-asal";
import { cn } from "@/lib/utils";
import type { Label } from "@/types/temu";

export type MetricTileTone = "primary" | "canopy" | "danger" | "stop" | "caution" | "neutral";

const TONE_ICON: Record<MetricTileTone, string> = {
  primary: "bg-[#FCEAEB] text-[#84363C] ring-1 ring-[#964848]/22",
  canopy: "bg-[#EBF5F1] text-[#1D5245] ring-1 ring-[#286B5A]/24",
  danger: "bg-[#FEF3F3] text-[#84363C] ring-1 ring-[#C94D54]/26",
  stop: "bg-[#F8EAF3] text-[#6B1F4D] ring-1 ring-[#862B62]/24",
  caution: "bg-[#FBF2E3] text-[#7A4610] ring-1 ring-[#C97F2E]/28",
  neutral: "bg-[#EFE2DD] text-[#3B1B22] ring-1 ring-[#5A3137]/16",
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
 * Kartu KPI dengan slot wajib LabelAsal dan rentang ketidakpastian (Design Brief 2.0).
 * Teks angka selalu Deep Oxblood (#3B1B22) demi kontras WCAG 2.2 AAA (15.16:1 di atas #FFFDFC).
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
        "warm-surface warm-surface-interactive flex flex-col justify-between gap-2.5 rounded-[20px] p-4 sm:p-4.5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {Icon ? (
            <span className={cn("inline-flex size-8.5 shrink-0 items-center justify-center rounded-xl", TONE_ICON[tone])}>
              <Icon className="size-4" aria-hidden="true" />
            </span>
          ) : null}
          <span className="text-xs font-semibold text-[#6B484E] leading-snug">{judul}</span>
        </div>
        <LabelAsal label={label} sumber={sumber} seksi={seksi} klaimId={klaimId} compact />
      </div>

      <div>
        <div
          className={cn(
            "font-display font-extrabold tracking-[-0.025em] tabular-nums text-[#3B1B22]",
            large ? "text-3xl sm:text-4xl" : "text-2xl",
          )}
        >
          {nilai}
        </div>
        {rentang ? (
          <p className="mt-1 font-mono text-[11px] tabular-nums text-[#6B484E]">Rentang: {rentang}</p>
        ) : null}
        {keterangan ? <p className="mt-1.5 text-xs leading-relaxed text-[#6B484E]">{keterangan}</p> : null}
      </div>
    </div>
  );
}
