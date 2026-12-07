import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Bespoke TEDUH-ID Tropical Brand Emblem:
 * A shaded tropical palm-canopy arch sheltering a sunlit horizon & cooling lagoon wave,
 * crafted strictly from the Tropical Vibes Palette (#063B4D, #0A8F9D, #4CC6C3, #A6E3E0, #D98A3A, #6B8F3D).
 */
export function TeduhLogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#063B4D" />
      <circle cx="26.5" cy="14" r="5" fill="#D98A3A" />
      <circle cx="26.5" cy="14" r="3" fill="#F6B7B4" fillOpacity="0.65" />
      <path
        d="M9 24.5C9 15.8 15.2 10.5 23.8 11.2C21.2 16.5 16.5 21.8 9 24.5Z"
        fill="#6B8F3D"
      />
      <path
        d="M11.5 25.5C14.8 18.8 21.6 15.6 30.2 17.6C26.5 22.8 19.6 25.8 11.5 25.5Z"
        fill="#4CC6C3"
      />
      <path
        d="M8.5 29.2C12.2 26.8 16.2 26.8 20 29.2C23.8 31.6 27.8 31.6 31.5 29.2"
        stroke="#A6E3E0"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Tiny organic tropical leaf sprout icon echoing the editorial pill eyebrow accent.
 */
export function TropicalSproutIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d="M8 13.5V7.5M8 7.5C8 4.6 5.8 2.6 2.5 2.8C2.6 6 4.7 8 8 7.5ZM8 9C8 6.4 10.1 4.6 13.5 4.8C13.3 7.8 11.2 9.5 8 9Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Editorial Tropical Eyebrow Pill matching the clean airy reference style.
 */
export function TropicalEyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#063B4D] ring-1 ring-[#063B4D]/10 shadow-[0_1px_2px_rgba(6,59,77,0.04)]",
        className,
      )}
    >
      <TropicalSproutIcon className="size-3.5 text-[#6B8F3D]" />
      <span>{children}</span>
    </span>
  );
}

/**
 * Subtle botanical palm frond decorative watermark for callout cards & section corners.
 */
export function TropicalPalmWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <path
        d="M28 198C66 146 118 96 196 42"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M66 154C52 118 60 80 86 52C76 92 78 124 66 154Z"
        fill="currentColor"
      />
      <path
        d="M100 122C94 84 110 50 142 30C124 68 118 96 100 122Z"
        fill="currentColor"
      />
      <path
        d="M134 92C140 60 162 34 196 22C174 52 158 72 134 92Z"
        fill="currentColor"
      />
      <path
        d="M84 142C120 132 156 140 188 164C148 156 116 156 84 142Z"
        fill="currentColor"
      />
      <path
        d="M116 110C152 104 184 114 210 138C174 128 144 126 116 110Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Organic tropical Monstera / botanical foliage watermark for shelter & legal precedent cards.
 */
export function TropicalMonsteraWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <path
        d="M185 32C145 48 106 86 64 162"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M170 46C136 28 96 36 74 68C104 64 128 70 142 84C112 84 82 94 64 118C94 114 116 118 128 130C98 132 74 146 62 172C94 172 126 164 152 142C144 128 144 116 152 108C166 120 174 118 184 104C172 92 168 82 174 72C186 78 194 74 196 58C188 52 180 48 170 46Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Coastal lagoon wave & sunlit horizon watermark for thermal & donut showcase cards.
 */
export function TropicalWaveSunWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <circle cx="164" cy="48" r="28" fill="currentColor" fillOpacity="0.65" />
      <circle cx="164" cy="48" r="44" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" />
      <path
        d="M18 110C48 92 78 92 108 110C138 128 168 128 202 108"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M36 134C66 118 96 118 126 134C156 150 182 148 208 132"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

export type TropicalFreshTone = "seafoam" | "canopy" | "blush" | "mango" | "magenta";
export type TropicalMotif = "palm" | "monstera" | "wave";

const FRESH_TONE_STYLES: Record<
  TropicalFreshTone,
  { container: string; watermark: string }
> = {
  seafoam: {
    container:
      "bg-gradient-to-br from-[#A6E3E0]/42 via-[#EDF8F7] to-white ring-1 ring-[#0A8F9D]/22",
    watermark: "text-[#0A8F9D]/14",
  },
  canopy: {
    container:
      "bg-gradient-to-br from-[#6B8F3D]/16 via-[#F3F8EC] to-white ring-1 ring-[#6B8F3D]/26",
    watermark: "text-[#6B8F3D]/14",
  },
  blush: {
    container:
      "bg-gradient-to-br from-[#F6B7B4]/34 via-[#FDF4F2] to-white ring-1 ring-[#C65A4B]/22",
    watermark: "text-[#C65A4B]/13",
  },
  mango: {
    container:
      "bg-gradient-to-br from-[#D98A3A]/18 via-[#FDF7EE] to-white ring-1 ring-[#D98A3A]/28",
    watermark: "text-[#D98A3A]/15",
  },
  magenta: {
    container:
      "bg-gradient-to-br from-[#B8227B]/12 via-[#FDF2F8] to-white ring-1 ring-[#B8227B]/24",
    watermark: "text-[#B8227B]/12",
  },
};

/**
 * Fresh Tropical Surface Card:
 * Pastel tropical gradient wash + delicate corner botanical watermark + crisp elevated inner container.
 */
export function TropicalFreshCard({
  tone = "seafoam",
  motif = "palm",
  className,
  children,
}: {
  tone?: TropicalFreshTone;
  motif?: TropicalMotif;
  className?: string;
  children: ReactNode;
}) {
  const style = FRESH_TONE_STYLES[tone];
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-4.5 shadow-[0_6px_24px_-12px_rgba(6,59,77,0.1)] sm:p-5",
        style.container,
        className,
      )}
    >
      {motif === "palm" ? (
        <TropicalPalmWatermark className={cn("absolute -right-8 -top-8 size-44", style.watermark)} />
      ) : motif === "monstera" ? (
        <TropicalMonsteraWatermark className={cn("absolute -right-7 -top-7 size-40", style.watermark)} />
      ) : (
        <TropicalWaveSunWatermark className={cn("absolute -right-6 -top-4 size-44", style.watermark)} />
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
