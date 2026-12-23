import * as React from "react";
import { LabelAsal } from "@/components/label-asal";
import { cn } from "@/lib/utils";
import type { Label } from "@/types/temu";

export type MetricTileTone = "primary" | "canopy" | "danger" | "stop" | "caution" | "neutral";

const TONE_ICON: Record<MetricTileTone, string> = {
  primary: "bg-wine-soft text-wine-ink ring-1 ring-wine/22",
  canopy: "bg-sage-soft text-sage-ink ring-1 ring-sage/24",
  danger: "bg-wine-soft text-wine-ink ring-1 ring-coral/26",
  stop: "bg-plum-soft text-plum-ink ring-1 ring-plum/24",
  caution: "bg-ochre-soft text-ochre-ink ring-1 ring-ochre/28",
  neutral: "bg-fill text-ink ring-1 ring-ink/16",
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
  /** Tanpa kartu, untuk halaman bercerita. */
  polos?: boolean;
  className?: string;
}

/**
 * Kartu KPI dengan slot wajib LabelAsal dan rentang ketidakpastian (Design Brief 2.0).
 * Teks angka selalu token ink (kontras 15:1 di kedua tema).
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
  polos = false,
  className,
}: MetricTileProps) {
  return (
    <div
      data-angka="true"
      className={cn(
        "flex flex-col gap-2.5",
        !polos && "warm-surface justify-between rounded-[20px] p-4 sm:p-4.5",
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
          <span className="text-xs font-semibold text-ink-soft leading-snug">{judul}</span>
        </div>
        <LabelAsal label={label} sumber={sumber} seksi={seksi} klaimId={klaimId} compact />
      </div>

      <div>
        <div
          className={cn(
            "font-display font-extrabold tracking-[-0.025em] tabular-nums text-ink",
            large ? "text-3xl sm:text-4xl" : "text-2xl",
          )}
        >
          {nilai}
        </div>
        {rentang ? (
          <p className="mt-1 font-mono text-[11px] tabular-nums text-ink-soft">Rentang: {rentang}</p>
        ) : null}
        {keterangan ? <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{keterangan}</p> : null}
      </div>
    </div>
  );
}
