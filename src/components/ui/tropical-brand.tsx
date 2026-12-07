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
      {/* Sunlit mango horizon glow */}
      <circle cx="26.5" cy="14" r="5" fill="#D98A3A" />
      <circle cx="26.5" cy="14" r="3" fill="#F6B7B4" fillOpacity="0.65" />
      {/* Left verdant tropical canopy leaf */}
      <path
        d="M9 24.5C9 15.8 15.2 10.5 23.8 11.2C21.2 16.5 16.5 21.8 9 24.5Z"
        fill="#6B8F3D"
      />
      {/* Overlapping turquoise shade leaf */}
      <path
        d="M11.5 25.5C14.8 18.8 21.6 15.6 30.2 17.6C26.5 22.8 19.6 25.8 11.5 25.5Z"
        fill="#4CC6C3"
      />
      {/* Cooling seafoam lagoon wave */}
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
  children: React.ReactNode;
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
