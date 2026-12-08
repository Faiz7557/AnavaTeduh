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
  primary: "bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/18 text-[#0A8F9D]",
  canopy: "bg-[#F3F7ED] ring-1 ring-[#6B8F3D]/20 text-[#55742E]",
  danger: "bg-[#FDF2F0] ring-1 ring-[#C65A4B]/20 text-[#C65A4B]",
  stop: "bg-[#FBF0F7] ring-1 ring-[#B8227B]/18 text-[#B8227B]",
  caution: "bg-[#FCF6EC] ring-1 ring-[#D98A3A]/22 text-[#B56A1E]",
  gate: "bg-[#EEF7F9] ring-1 ring-[#063B4D]/14 text-[#063B4D]",
  neutral: "bg-[#F4F8F9] ring-1 ring-[#063B4D]/12 text-[#063B4D]",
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
      <Avatar className={cn("rounded-2xl after:border-0", compact ? "size-9.5" : "size-11")}>
        <AvatarFallback className={cn("shrink-0 rounded-2xl", TONE_BADGE[tone])}>
          <Icon className={compact ? "size-6" : "size-7"} />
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
