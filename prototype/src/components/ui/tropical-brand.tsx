import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Official Teduh Brand Emblem ("Payung Nusantara"):
 * Indonesian Pendopo/Caping sheltering arch blocking coral/mango solar radiation above
 * while protecting a turquoise hydration drop and twin canopy leaves below.
 */
export function TeduhLogoMark({
  className = "size-9",
  variant = "color",
}: {
  className?: string;
  variant?: "color" | "white";
}) {
  const isWhite = variant === "white";
  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <g>
        <path
          d="M 102.52 143.67 A 168.00 168.00 0 0 1 123.61 108.57 L 166.17 141.81 A 114.00 114.00 0 0 0 151.86 165.63 Z"
          fill={isWhite ? "#FFFFFF" : "#C65A4B"}
        />
        <path
          d="M 143.59 87.15 A 168.00 168.00 0 0 1 177.13 63.66 L 202.48 111.34 A 114.00 114.00 0 0 0 179.72 127.28 Z"
          fill={isWhite ? "#FFFFFF" : "#C65A4B"}
        />
        <path
          d="M 204.09 52.22 A 168.00 168.00 0 0 1 244.28 44.41 L 248.05 98.28 A 114.00 114.00 0 0 0 220.77 103.58 Z"
          fill={isWhite ? "#FFFFFF" : "#C65A4B"}
        />
        <path
          d="M 267.72 44.41 A 168.00 168.00 0 0 1 307.91 52.22 L 291.23 103.58 A 114.00 114.00 0 0 0 263.95 98.28 Z"
          fill={isWhite ? "#FFFFFF" : "#C65A4B"}
        />
        <path
          d="M 334.87 63.66 A 168.00 168.00 0 0 1 368.41 87.15 L 332.28 127.28 A 114.00 114.00 0 0 0 309.52 111.34 Z"
          fill={isWhite ? "#FFFFFF" : "#C65A4B"}
        />
        <path
          d="M 388.39 108.57 A 168.00 168.00 0 0 1 409.48 143.67 L 360.14 165.63 A 114.00 114.00 0 0 0 345.83 141.81 Z"
          fill={isWhite ? "#FFFFFF" : "#C65A4B"}
        />
      </g>
      <path
        d="M 160.00 212.00 A 96 96 0 0 1 352.00 212.00 Z"
        fill={isWhite ? "#FFFFFF" : "#D98A3A"}
      />
      <path
        d="M 52 276 C 122 260 194 218 256 176 C 318 218 390 260 460 276 C 442 296 416 308 386 304 C 338 296 294 274 256 244 C 218 274 174 296 126 304 C 96 308 70 296 52 276 Z"
        fill={isWhite ? "#FFFFFF" : "#063B4D"}
      />
      <path
        d="M 118 320 C 170 306 216 286 256 262 C 296 286 342 306 394 320 C 378 336 356 342 332 338 C 302 332 278 320 256 304 C 234 320 210 332 180 338 C 156 342 134 336 118 320 Z"
        fill={isWhite ? "#FFFFFF" : "#0A8F9D"}
      />
      <path
        d="M 206 438 C 162 436 132 406 124 366 C 162 372 192 396 206 438 Z"
        fill={isWhite ? "#FFFFFF" : "#6B8F3D"}
      />
      <path
        d="M 306 438 C 350 436 380 406 388 366 C 350 372 320 396 306 438 Z"
        fill={isWhite ? "#FFFFFF" : "#6B8F3D"}
      />
      <path
        d="M 256 324 C 256 324 296 376 296 408 C 296 432 278 450 256 450 C 234 450 216 432 216 408 C 216 376 256 324 256 324 Z"
        fill={isWhite ? "#FFFFFF" : "#4CC6C3"}
      />
    </svg>
  );
}

/**
 * Official Teduh Vector Wordmark (Palatino Bold optically kerned outlines).
 * Zero external font dependency so it matches Figma/PNG/SVG exports identically.
 */
export function TeduhWordmark({
  className = "h-6 w-auto",
  color = "#063B4D",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 260.03 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="Teduh"
    >
      <path
        d="M55.68 3.69Q55.16 6.9 55.12 10.32L55.03 17.56L54.6 18.0H51.87L51.39 17.61Q51.17 12.06 50.91 11.1Q50.39 9.37 48.14 9.06Q47.27 8.93 39.98 8.93H34.17Q34.09 10.45 34.09 20.99V45.62Q34.09 55.94 34.65 59.07Q34.87 60.32 36.12 60.67Q36.78 60.84 41.2 61.1L41.63 61.54V64.44L41.2 64.88Q36.91 64.62 27.84 64.62Q18.56 64.62 14.48 64.88L14.09 64.49V61.54L14.53 61.1Q18.95 60.84 19.6 60.67Q20.86 60.32 21.08 59.07Q21.64 55.94 21.64 45.62V20.99Q21.64 10.28 21.51 8.93H15.31Q7.55 8.93 6.24 9.41Q5.55 9.67 5.29 10.06Q4.9 10.76 4.64 12.84Q4.34 15.14 4.25 17.56L3.82 18.0H1.08L0.61 17.56L0.52 10.15Q0.48 7.03 0.0 3.69L0.39 3.25Q2.95 3.69 19.04 3.69H36.6Q51.43 3.69 55.25 3.25Z"
        fill={color}
      />
      <path
        d="M90.16 40.29Q90.16 41.03 90.12 42.5L89.64 43.11Q83.92 44.67 74.46 44.67Q72.77 44.67 69.34 44.73Q65.92 44.8 64.18 44.8Q64.44 51.17 68.13 55.34Q71.99 59.8 78.19 59.8Q82.35 59.8 88.08 56.94L89.12 58.2L87.21 62.49Q80.88 66.53 73.46 66.53Q63.71 66.53 58.31 61.02Q52.91 55.51 52.91 45.32Q52.91 33.22 58.68 28.75Q66.66 22.59 73.81 22.59Q81.57 22.59 85.82 27.06Q90.16 31.66 90.16 40.29ZM78.84 39.16Q78.84 27.45 71.56 27.45Q63.88 27.45 63.88 39.07V40.03Q66.4 40.42 72.81 40.42Q76.15 40.42 78.8 40.03Q78.84 39.42 78.84 39.16Z"
        fill={color}
      />
      <path
        d="M147.28 64.49 146.84 64.92Q142.59 64.62 139.17 64.62Q135.91 64.62 130.36 64.92L129.97 64.62Q130.15 62.49 130.15 57.51Q128.58 58.81 125.68 61.49Q122.08 64.83 120.99 65.48Q119.61 66.14 116.48 66.14Q109.07 66.14 104.52 60.54Q99.96 54.95 99.96 46.06Q99.96 37.43 103.47 32.61Q104.39 31.35 108.85 28.15Q114.06 24.42 116.44 23.42Q118.52 22.55 121.73 22.55Q126.24 22.55 130.15 24.46V22.03Q130.15 10.62 129.58 8.59Q129.28 7.46 127.8 7.2Q127.11 7.07 123.81 6.94L123.38 6.46V4.08L123.81 3.6Q132.14 2.73 140.6 0.0L141.55 0.52Q141.55 0.69 141.38 4.81Q140.99 14.14 140.99 32.83V46.84Q140.99 59.02 141.55 60.24Q141.9 60.97 142.51 61.15Q143.46 61.45 146.84 61.71L147.28 62.15ZM130.15 41.85V33.7Q127.02 29.97 124.16 28.93Q122.21 28.23 120.0 28.23Q114.01 28.23 112.28 34.39Q111.32 37.82 111.32 42.02Q111.32 51.0 115.53 55.34Q117.74 57.64 121.47 57.64Q124.55 57.64 127.2 55.68Q129.58 53.95 130.02 51.95Q130.15 51.35 130.15 41.85Z"
        fill={color}
      />
      <path
        d="M203.52 64.4 203.09 64.83Q196.58 64.62 194.89 64.62Q193.46 64.62 190.64 64.73Q187.82 64.83 186.44 64.83L186.09 64.49Q186.44 60.93 186.44 57.72Q184.18 59.41 178.54 64.92Q175.72 66.01 172.52 66.01Q166.66 66.01 163.28 62.82Q159.9 59.63 159.9 53.65Q159.9 52.91 159.98 50.52Q160.07 48.14 160.07 45.93V40.38Q160.07 31.79 159.42 30.4Q158.98 29.53 157.55 29.32Q157.03 29.23 153.74 29.1L153.3 28.67V26.24L153.74 25.76Q162.02 25.02 170.52 22.16L171.47 22.72Q170.91 29.92 170.91 36.04V44.49Q170.91 50.44 171.3 52.6Q171.73 55.21 173.36 56.55Q174.99 57.9 177.72 57.9Q181.1 57.9 183.66 55.73Q186.09 53.56 186.22 50.78Q186.31 48.66 186.31 48.14V40.38Q186.31 31.88 185.66 30.4Q185.27 29.53 183.83 29.32Q183.31 29.23 180.02 29.1L179.54 28.67V26.24L180.02 25.76Q188.26 25.02 196.8 22.16L197.71 22.72Q197.15 29.23 197.15 36.04V49.66Q197.15 58.81 197.67 60.02Q197.93 60.63 198.54 60.8Q199.58 61.1 203.05 61.32L203.52 61.76Z"
        fill={color}
      />
      <path
        d="M260.03 64.44 259.6 64.92Q254.83 64.62 251.53 64.62Q248.49 64.62 242.68 64.92L242.25 64.49Q243.03 54.82 243.03 49.57V41.07Q243.03 30.49 235.4 30.49Q231.32 30.49 229.07 33.31Q227.24 35.56 227.24 39.12V44.23Q227.24 53.04 227.55 58.68Q227.64 60.37 228.5 60.76Q229.5 61.28 233.66 61.41L234.14 61.84V64.49L233.71 64.92Q229.59 64.62 221.82 64.62Q214.06 64.62 209.98 64.92L209.55 64.49V61.84L209.98 61.41Q214.15 61.28 215.15 60.76Q216.01 60.37 216.1 58.68Q216.4 53.04 216.4 38.94V24.42Q216.4 15.31 216.1 9.67Q216.01 8.07 215.15 7.57Q214.28 7.07 210.11 6.94L209.68 6.46V4.08L210.11 3.6Q218.48 2.69 226.9 0.0L227.81 0.52Q227.81 1.69 227.68 4.81Q227.24 15.18 227.24 27.76V30.18L234.88 23.77Q237.74 22.59 241.17 22.59Q248.06 22.59 251.49 26.76Q254.26 30.14 254.26 36.69Q254.26 37.43 254.09 41.98Q253.92 46.53 253.92 50.26Q253.92 56.81 254.13 58.61Q254.35 60.41 255.13 60.89Q255.91 61.36 259.64 61.45L260.03 61.89Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Complete Teduh Brand Lockup (Payung Nusantara emblem + Palatino Bold "Teduh" wordmark, no subtitle).
 */
export function TeduhBrandLockup({
  layout = "horizontal",
  variant = "color",
  logoClassName,
  wordmarkClassName,
  className,
}: {
  layout?: "horizontal" | "vertical";
  variant?: "color" | "white";
  logoClassName?: string;
  wordmarkClassName?: string;
  className?: string;
}) {
  const isVertical = layout === "vertical";
  return (
    <span
      className={cn(
        "inline-flex items-center",
        isVertical ? "flex-col gap-2" : "flex-row gap-2.5",
        className,
      )}
    >
      <TeduhLogoMark
        variant={variant}
        className={cn(isVertical ? "size-12" : "size-10", logoClassName)}
      />
      <TeduhWordmark
        color={variant === "white" ? "#FFFFFF" : "#063B4D"}
        className={cn(isVertical ? "h-6 w-auto" : "h-[23px] w-auto", wordmarkClassName)}
      />
    </span>
  );
}

/**
 * Tiny organic multi-tone sculptural Teduh leaf sprout matching `TeduhLogoMark` DNA.
 */
export function TropicalSproutIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M 30 30 H 34 L 35 54 H 29 Z" fill="#063B4D" />
      <path d="M 29 40 C 15 40 8 30 7 16 C 20 17 27 25 29 40 Z" fill="#6B8F3D" />
      <path d="M 35 44 C 49 44 56 34 57 20 C 44 21 37 29 35 44 Z" fill="#0A8F9D" />
      <circle cx="32" cy="15" r="5" fill="#D98A3A" />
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
