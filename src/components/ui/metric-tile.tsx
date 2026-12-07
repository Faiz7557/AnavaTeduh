import * as React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export type MetricTileTone =
  | "primary"
  | "canopy"
  | "danger"
  | "stop"
  | "caution"
  | "gate"
  | "neutral";

const TONE_BADGE: Record<MetricTileTone, string> = {
  primary: "bg-[#A6E3E0]/45 text-[#0A8F9D]",
  canopy: "bg-[#6B8F3D]/15 text-[#55742E]",
  danger: "bg-[#F6B7B4]/45 text-[#C65A4B]",
  stop: "bg-[#B8227B]/12 text-[#B8227B]",
  caution: "bg-[#D98A3A]/16 text-[#B56A1E]",
  gate: "bg-[#A6E3E0]/55 text-[#063B4D]",
  neutral: "bg-[#063B4D]/8 text-[#063B4D]",
};

const TONE_VALUE: Record<MetricTileTone, string> = {
  primary: "text-[#0A8F9D]",
  canopy: "text-[#55742E]",
  danger: "text-[#C65A4B]",
  stop: "text-[#B8227B]",
  caution: "text-[#B56A1E]",
  gate: "text-[#063B4D]",
  neutral: "text-[#063B4D]",
};

export interface MetricTileProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
  caption?: React.ReactNode;
  tone?: MetricTileTone;
  compact?: boolean;
  className?: string;
}

/**
 * Reusable shadcn-studio icon-badged KPI tile harmonized with the Tropical Vibes Palette.
 */
export function MetricTile({
  icon: Icon,
  label,
  value,
  caption,
  tone = "primary",
  compact = false,
  className,
}: MetricTileProps) {
  return (
    <div
      data-slot="metric-tile"
      className={cn(
        "flex items-center gap-3 rounded-xl bg-white ring-1 ring-[#063B4D]/10 transition-all hover:bg-[#F7FAF9] hover:ring-[#0A8F9D]/25",
        compact ? "px-3 py-2.5" : "px-3.5 py-3",
        className,
      )}
    >
      <Avatar className={cn("rounded-xl after:border-0", compact ? "size-8" : "size-9.5")}>
        <AvatarFallback className={cn("shrink-0 rounded-xl", TONE_BADGE[tone])}>
          <Icon className={compact ? "size-4" : "size-4.5"} />
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex flex-col gap-0.5">
        <span className="truncate text-[11px] font-medium text-muted-foreground">{label}</span>
        <div
          className={cn(
            "font-mono font-semibold leading-tight tabular-nums",
            compact ? "text-sm" : "text-base",
            TONE_VALUE[tone],
          )}
        >
          {value}
        </div>
        {caption ? (
          <div className="truncate text-[10px] leading-snug text-muted-foreground">{caption}</div>
        ) : null}
      </div>
    </div>
  );
}
