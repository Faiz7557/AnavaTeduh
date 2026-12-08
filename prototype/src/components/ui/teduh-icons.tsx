import { cn } from "@/lib/utils";

export interface TeduhIconProps {
  className?: string;
}

/**
 * Bespoke Teduh "Payung Nusantara" Multi-Tone Geometric Vector Icon System
 * -----------------------------------------------------------------------
 * Every icon shares the exact visual DNA of `TeduhLogoMark`:
 * - Flat, bold, solid-filled layered geometric shapes (zero thin monochrome stroke outlines)
 * - Recurring Indonesian Pendopo/Caping sweeping shelter arches, segmented radial sunbeams,
 *   turquoise hydration drops, and twin tropical canopy leaves
 * - Strictly locked to the 8-color Tropical Vibes brand palette:
 *   Deep Lagoon (#063B4D), Tropical Teal (#0A8F9D), Turquoise (#4CC6C3), Seafoam (#A6E3E0),
 *   Canopy Leaf (#6B8F3D), Sunlit Mango (#D98A3A), Coral Heat (#C65A4B), Bougainvillea (#B8227B)
 */

function IconSvg({
  className = "size-6",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* =========================== 1. NAVIGATION & 4 ROLES =========================== */

export function TeduhHomeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Segmented sun peeking behind Pendopo roof */}
      <path d="M22 18 A10 10 0 0 1 42 18 Z" fill="#D98A3A" />
      <path d="M16 14 L20 17 L18 20 L13 17 Z" fill="#C65A4B" />
      <path d="M48 14 L51 17 L46 20 L44 17 Z" fill="#C65A4B" />
      {/* Sweeping Nusantara Pendopo roof arch */}
      <path
        d="M6 34 C16 31 24 24 32 17 C40 24 48 31 58 34 C55 38 50 40 45 39 C39 38 35 34 32 30 C29 34 25 38 19 39 C14 40 9 38 6 34 Z"
        fill="#063B4D"
      />
      {/* Inner shelter eave */}
      <path
        d="M15 40 C22 38 27 35 32 31 C37 35 42 38 49 40 L47 54 H17 L15 40 Z"
        fill="#0A8F9D"
      />
      {/* Glowing arched doorway */}
      <path d="M26 54 V44 A6 6 0 0 1 38 44 V54 Z" fill="#A6E3E0" />
      {/* Twin base leaves */}
      <path d="M12 56 C12 50 17 48 22 50 C20 55 16 57 12 56 Z" fill="#6B8F3D" />
      <path d="M52 56 C52 50 47 48 42 50 C44 55 48 57 52 56 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhLandmarkIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sunlit apex */}
      <circle cx="32" cy="12" r="5" fill="#D98A3A" />
      {/* Sweeping Nusantara governance pediment */}
      <path
        d="M8 26 C18 24 25 19 32 13 C39 19 46 24 56 26 C53 29 49 30 44 30 H20 C15 30 11 29 8 26 Z"
        fill="#063B4D"
      />
      {/* Sub-cornice */}
      <rect x="13" y="31" width="38" height="4" rx="2" fill="#4CC6C3" />
      {/* 3 Pillars */}
      <rect x="16" y="37" width="6.5" height="14" rx="2" fill="#0A8F9D" />
      <rect x="28.75" y="37" width="6.5" height="14" rx="2" fill="#0A8F9D" />
      <rect x="41.5" y="37" width="6.5" height="14" rx="2" fill="#0A8F9D" />
      {/* Base steps */}
      <rect x="10" y="52" width="44" height="5" rx="2.5" fill="#063B4D" />
      <rect x="18" y="49" width="28" height="3" rx="1.5" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhBuildingIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Main municipal tower */}
      <path d="M12 16 C18 14 23 11 28 8 C33 11 38 14 44 16 V54 H12 V16 Z" fill="#063B4D" />
      {/* Annex wing */}
      <path d="M40 28 H54 V54 H40 V28 Z" fill="#0A8F9D" />
      {/* Window tiles */}
      <rect x="18" y="21" width="6" height="6" rx="1.5" fill="#A6E3E0" />
      <rect x="29" y="21" width="6" height="6" rx="1.5" fill="#A6E3E0" />
      <rect x="18" y="31" width="6" height="6" rx="1.5" fill="#4CC6C3" />
      <rect x="29" y="31" width="6" height="6" rx="1.5" fill="#4CC6C3" />
      <rect x="44" y="34" width="6" height="5" rx="1.5" fill="#A6E3E0" />
      <rect x="44" y="42" width="6" height="5" rx="1.5" fill="#A6E3E0" />
      {/* Canopy entry */}
      <path d="M22 54 V43 A5 5 0 0 1 32 43 V54 Z" fill="#D98A3A" />
      <path d="M8 54 H56 A2 2 0 0 1 56 58 H8 A2 2 0 0 1 8 54 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhHardHatIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Safety sun rays above dome */}
      <path d="M26 11 L32 7 L38 11 L36 14 H28 Z" fill="#C65A4B" />
      {/* Main Hard Hat dome */}
      <path d="M12 38 C12 24 20 15 32 15 C44 15 52 24 52 38 Z" fill="#D98A3A" />
      {/* Center structural ridge */}
      <path d="M27 15.5 C29 14.5 35 14.5 37 15.5 L38 38 H26 L27 15.5 Z" fill="#063B4D" />
      {/* High-vis reflective teal strip */}
      <path d="M13 33 H51 V38 H13 Z" fill="#4CC6C3" />
      {/* Sweeping protective visor brim (Payung Nusantara curve) */}
      <path
        d="M6 40 C16 37 25 36 32 36 C39 36 48 37 58 40 C56 45 50 47 43 46 C36 45 28 45 21 46 C14 47 8 45 6 40 Z"
        fill="#0A8F9D"
      />
      {/* Chin-strap leaf accent */}
      <path d="M24 49 C28 53 36 53 40 49 C38 54 35 56 32 56 C29 56 26 54 24 49 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhSunWorkerIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Segmented solar rays echoing TeduhLogoMark */}
      <path d="M29 7 H35 L34 15 H30 Z" fill="#C65A4B" />
      <path d="M14 14 L18 10 L23 17 L19 20 Z" fill="#C65A4B" />
      <path d="M50 14 L46 10 L41 17 L45 20 Z" fill="#C65A4B" />
      <path d="M8 28 L10 22 L17 26 L15 31 Z" fill="#C65A4B" />
      <path d="M56 28 L54 22 L47 26 L49 31 Z" fill="#C65A4B" />
      {/* Sun orb */}
      <circle cx="32" cy="31" r="12" fill="#D98A3A" />
      {/* Sweeping cool shelter arch across lower horizon */}
      <path
        d="M8 44 C18 41 25 37 32 33 C39 37 46 41 56 44 C53 49 48 51 42 50 C36 49 34 46 32 43 C30 46 28 49 22 50 C16 51 11 49 8 44 Z"
        fill="#063B4D"
      />
      {/* Cool seafoam shadow beneath */}
      <path d="M18 52 C24 50 29 48 32 45 C35 48 40 50 46 52 C42 56 37 57 32 56 C27 57 22 56 18 52 Z" fill="#0A8F9D" />
    </IconSvg>
  );
}

export function TeduhFlaskIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Rim */}
      <rect x="22" y="8" width="20" height="5" rx="2.5" fill="#063B4D" />
      {/* Glass flask silhouette */}
      <path
        d="M25 13 H39 V25 L52 47 C54 51 51 56 46 56 H18 C13 56 10 51 12 47 L25 25 V13 Z"
        fill="#A6E3E0"
      />
      {/* Neck shadow */}
      <rect x="25" y="13" width="14" height="10" fill="#0A8F9D" />
      {/* Layered liquid inside flask (Bougainvillea + Teal) */}
      <path
        d="M19 36 C24 33 29 38 35 36 C40 34 44 36 46 37 L51 47 C53 51 50 55 46 55 H18 C14 55 11 51 13 47 L19 36 Z"
        fill="#B8227B"
      />
      <path
        d="M15 45 C22 42 30 48 38 45 C44 43 48 45 50 47 C52 51 49 55 45 55 H19 C15 55 13 51 15 45 Z"
        fill="#063B4D"
      />
      {/* Data bubbles */}
      <circle cx="28" cy="43" r="3" fill="#4CC6C3" />
      <circle cx="38" cy="49" r="2.2" fill="#A6E3E0" />
      <circle cx="33" cy="30" r="2.2" fill="#D98A3A" />
    </IconSvg>
  );
}

export function TeduhCompassIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="32" cy="32" r="24" fill="#063B4D" />
      <circle cx="32" cy="32" r="18" fill="#A6E3E0" />
      {/* North pointer (Coral Heat) */}
      <path d="M32 14 L39 32 L32 29 L25 32 Z" fill="#C65A4B" />
      {/* South pointer (Tropical Teal) */}
      <path d="M32 50 L25 32 L32 35 L39 32 Z" fill="#0A8F9D" />
      <circle cx="32" cy="32" r="3.5" fill="#D98A3A" />
    </IconSvg>
  );
}

/* =========================== 2. THERMAL, CLIMATE & TIME =========================== */

export function TeduhFlameIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Radial heat rays */}
      <path d="M16 16 L20 12 L24 18 L20 21 Z" fill="#D98A3A" />
      <path d="M48 16 L44 12 L40 18 L44 21 Z" fill="#D98A3A" />
      {/* Outer Bougainvillea flame */}
      <path
        d="M32 8 C32 8 49 22 49 38 C49 48.5 41.5 56 32 56 C22.5 56 15 48.5 15 38 C15 29 20 22 25 18 C24 23 26 26 28 27 C27 19 32 8 32 8 Z"
        fill="#B8227B"
      />
      {/* Mid Coral Heat flame */}
      <path
        d="M33 20 C33 20 44 29 44 40 C44 47.5 38.5 53 32 53 C25.5 53 20 47.5 20 40 C20 33 26 26 33 20 Z"
        fill="#C65A4B"
      />
      {/* Inner Sunlit Mango core */}
      <path
        d="M32 33 C32 33 39 39 39 45 C39 49.5 35.8 53 32 53 C28.2 53 25 49.5 25 45 C25 39 32 33 32 33 Z"
        fill="#D98A3A"
      />
    </IconSvg>
  );
}

export function TeduhThermometerIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Outer capsule */}
      <path
        d="M25 15 A7 7 0 0 1 39 15 V35.2 A13 13 0 1 1 25 35.2 Z"
        fill="#063B4D"
      />
      {/* Inner tube */}
      <rect x="29" y="15" width="6" height="23" rx="3" fill="#A6E3E0" />
      {/* Mercury column & bulb */}
      <rect x="29" y="25" width="6" height="15" rx="2" fill="#C65A4B" />
      <circle cx="32" cy="44" r="8" fill="#B8227B" />
      <circle cx="29.5" cy="41.5" r="2.2" fill="#F6B7B4" />
      {/* Side degree ticks */}
      <rect x="43" y="17" width="7" height="3" rx="1.5" fill="#0A8F9D" />
      <rect x="43" y="24" width="5" height="3" rx="1.5" fill="#D98A3A" />
      <rect x="43" y="31" width="7" height="3" rx="1.5" fill="#C65A4B" />
    </IconSvg>
  );
}

export function TeduhThermometerSunIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Segmented deceptive sun on right */}
      <circle cx="43" cy="24" r="9.5" fill="#D98A3A" />
      <path d="M41 8 H45 L44.5 13 H41.5 Z" fill="#C65A4B" />
      <path d="M54 14 L57 17 L53 20 L51 17 Z" fill="#C65A4B" />
      <path d="M55 23 H59 V27 H55 Z" fill="#C65A4B" />
      <path d="M52 33 L56 36 L53 39 L49 35 Z" fill="#C65A4B" />
      {/* Thermometer on left */}
      <path d="M16 16 A6.5 6.5 0 0 1 29 16 V36 A11.5 11.5 0 1 1 16 36 Z" fill="#063B4D" />
      <rect x="19.5" y="16" width="6" height="22" rx="3" fill="#A6E3E0" />
      <rect x="19.5" y="24" width="6" height="16" rx="2" fill="#C65A4B" />
      <circle cx="22.5" cy="44.5" r="7" fill="#B8227B" />
      <circle cx="20.5" cy="42.5" r="2" fill="#F6B7B4" />
    </IconSvg>
  );
}

export function TeduhUmbrellaIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Solar heat segments blocked above */}
      <path d="M22 12 L27 9 L29 14 L25 16 Z" fill="#C65A4B" />
      <path d="M37 9 L42 12 L39 16 L35 14 Z" fill="#C65A4B" />
      <path d="M22 21 A10 10 0 0 1 42 21 Z" fill="#D98A3A" />
      {/* Signature Payung Nusantara dual shelter arch */}
      <path
        d="M6 34 C15 31 24 25 32 19 C40 25 49 31 58 34 C55 38 51 40 46 39 C40 38 36 34 32 30 C28 34 24 38 18 39 C13 40 9 38 6 34 Z"
        fill="#063B4D"
      />
      <path
        d="M14 40 C21 38 27 35 32 32 C37 35 43 38 50 40 C48 43 44 44 40 43 C36 42 34 40 32 38 C30 40 28 42 24 43 C20 44 16 43 14 40 Z"
        fill="#0A8F9D"
      />
      {/* Cool water drop & twin canopy leaves underneath */}
      <path d="M32 42 C32 42 38 49 38 53 C38 56.3 35.3 59 32 59 C28.7 59 26 56.3 26 53 C26 49 32 42 32 42 Z" fill="#4CC6C3" />
      <path d="M24 57 C18 56.5 14 52.5 13 47 C18 48 22 51.5 24 57 Z" fill="#6B8F3D" />
      <path d="M40 57 C46 56.5 50 52.5 51 47 C46 48 42 51.5 40 57 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhMountainIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Cool elevation atmosphere halo */}
      <circle cx="46" cy="18" r="7" fill="#A6E3E0" />
      {/* Secondary peak */}
      <path d="M26 54 L44 24 L58 54 Z" fill="#0A8F9D" />
      <path d="M44 24 L49 34 L44 32 L39 34 Z" fill="#A6E3E0" />
      {/* Main highland peak */}
      <path d="M6 54 L27 16 L46 54 Z" fill="#063B4D" />
      {/* Snow/cool summit cap */}
      <path d="M27 16 L33.5 29 L27 26.5 L20.5 29 Z" fill="#4CC6C3" />
      {/* Base green valley */}
      <path d="M6 54 H58 C56 57 52 58 46 58 H18 C12 58 8 57 6 54 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhClockIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Outer lagoon ring */}
      <circle cx="32" cy="32" r="24" fill="#063B4D" />
      {/* Inner cool dial */}
      <circle cx="32" cy="32" r="18.5" fill="#F7FAF9" />
      {/* Midday danger arc (10:00 - 14:00) in Bougainvillea/Coral */}
      <path d="M32 13.5 A18.5 18.5 0 0 1 50.5 32 L32 32 Z" fill="#B8227B" opacity="0.22" />
      <path d="M32 13.5 A18.5 18.5 0 0 1 50.5 32 H45 A13 13 0 0 0 32 19 Z" fill="#C65A4B" />
      {/* Morning safe arc in Teal */}
      <path d="M13.5 32 A18.5 18.5 0 0 1 32 13.5 V19 A13 13 0 0 0 19 32 Z" fill="#0A8F9D" />
      {/* Afternoon shift arc in Canopy */}
      <path d="M50.5 32 A18.5 18.5 0 0 1 32 50.5 V45 A13 13 0 0 0 45 32 Z" fill="#6B8F3D" />
      {/* Clock hands */}
      <rect x="30" y="19" width="4" height="14" rx="2" fill="#063B4D" />
      <rect x="30" y="30" width="13" height="4" rx="2" fill="#D98A3A" />
      <circle cx="32" cy="32" r="3.5" fill="#063B4D" />
    </IconSvg>
  );
}

export function TeduhCalendarIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Header bar */}
      <path d="M10 18 C10 14 13 12 17 12 H47 C51 12 54 14 54 18 V25 H10 V18 Z" fill="#063B4D" />
      {/* Binding pins */}
      <rect x="19" y="8" width="5" height="9" rx="2.5" fill="#0A8F9D" />
      <rect x="40" y="8" width="5" height="9" rx="2.5" fill="#0A8F9D" />
      {/* Body */}
      <path d="M10 25 H54 V50 C54 53.5 51.5 56 48 56 H16 C12.5 56 10 53.5 10 50 V25 Z" fill="#ECF5F4" />
      {/* Permenaker 4-tier matrix cells */}
      <rect x="15" y="29" width="9" height="9" rx="2" fill="#0A8F9D" />
      <rect x="27.5" y="29" width="9" height="9" rx="2" fill="#D98A3A" />
      <rect x="40" y="29" width="9" height="9" rx="2" fill="#C65A4B" />
      <rect x="15" y="42" width="9" height="9" rx="2" fill="#6B8F3D" />
      <rect x="27.5" y="42" width="9" height="9" rx="2" fill="#B8227B" />
      <rect x="40" y="42" width="9" height="9" rx="2" fill="#0A8F9D" />
    </IconSvg>
  );
}

export function TeduhRadioIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="32" cy="32" r="8" fill="#0A8F9D" />
      <path d="M20 20 A17 17 0 0 0 20 44 L24 40 A11.5 11.5 0 0 1 24 24 Z" fill="#4CC6C3" />
      <path d="M44 20 A17 17 0 0 1 44 44 L40 40 A11.5 11.5 0 0 0 40 24 Z" fill="#4CC6C3" />
      <path d="M12 13 A27 27 0 0 0 12 51 L16 47 A21.5 21.5 0 0 1 16 17 Z" fill="#6B8F3D" />
      <path d="M52 13 A27 27 0 0 1 52 51 L48 47 A21.5 21.5 0 0 0 48 17 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhWifiOffIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path d="M10 24 C22 14 42 14 54 24 L49 30 C40 22 24 22 15 30 Z" fill="#A6E3E0" />
      <path d="M18 35 C26 29 38 29 46 35 L41 41 C36 37 28 37 23 41 Z" fill="#466873" />
      <circle cx="32" cy="49" r="5" fill="#063B4D" />
      {/* Crisp slash */}
      <path d="M12 12 L52 52" stroke="#C65A4B" strokeWidth="6" strokeLinecap="round" />
    </IconSvg>
  );
}

/* =========================== 3. HYDRATION & EMERGENCY =========================== */

export function TeduhWaterDropIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Main drop */}
      <path
        d="M32 7 C32 7 50 27 50 40 C50 50 42 57 32 57 C22 57 14 50 14 40 C14 27 32 7 32 7 Z"
        fill="#0A8F9D"
      />
      {/* Inner bright turquoise drop */}
      <path
        d="M32 19 C32 19 43 32 43 41 C43 47 38 52 32 52 C26 52 21 47 21 41 C21 32 32 19 32 19 Z"
        fill="#4CC6C3"
      />
      {/* Specular seafoam highlight */}
      <path d="M26 36 C25 40 26 44 29 46 C26.5 46 23.5 42.5 24 38 C24.3 36.2 25.2 35.4 26 36 Z" fill="#A6E3E0" />
      {/* Tiny fresh leaf badge */}
      <path d="M44 53 C51 52 55 47 56 41 C50 42 46 46 44 53 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** Dedicated 19L Water Gallon icon (resolves duplicate droplet icon in Crew Logistics!). */
export function TeduhGallonIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Cap & neck */}
      <rect x="25" y="7" width="14" height="5" rx="2.5" fill="#6B8F3D" />
      <rect x="27" y="12" width="10" height="5" fill="#063B4D" />
      {/* Gallon shoulders & body */}
      <path
        d="M21 17 H43 C48 17 51 21 51 26 V51 C51 54.5 48.5 57 45 57 H19 C15.5 57 13 54.5 13 51 V26 C13 21 16 17 21 17 Z"
        fill="#A6E3E0"
      />
      {/* Water fill inside gallon */}
      <path
        d="M15 32 C22 29 30 34 38 31 C43 29.5 47 31 49 32 V51 C49 53.2 47.2 55 45 55 H19 C16.8 55 15 53.2 15 51 V32 Z"
        fill="#0A8F9D"
      />
      {/* Ribbed grip bands */}
      <rect x="13" y="38" width="38" height="3.5" rx="1.75" fill="#4CC6C3" />
      <rect x="13" y="46" width="38" height="3.5" rx="1.75" fill="#063B4D" opacity="0.35" />
      {/* Highlight */}
      <rect x="18" y="21" width="4" height="10" rx="2" fill="#FFFFFF" opacity="0.7" />
    </IconSvg>
  );
}

export function TeduhHeartPulseIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path
        d="M32 55 C32 55 10 42 10 24.5 C10 16.5 16 11 23 11 C27.5 11 30.5 13.5 32 16.5 C33.5 13.5 36.5 11 41 11 C48 11 54 16.5 54 24.5 C54 42 32 55 32 55 Z"
        fill="#C65A4B"
      />
      <path
        d="M32 55 C32 55 54 42 54 24.5 C54 16.5 48 11 41 11 C36.5 11 33.5 13.5 32 16.5 V55 Z"
        fill="#B8227B"
      />
      {/* Crisp pulse line */}
      <path
        d="M16 32 H24 L28 22 L34 41 L39 29 H48"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconSvg>
  );
}

export function TeduhEmergencyIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <polygon
        points="22,8 42,8 56,22 56,42 42,56 22,56 8,42 8,22"
        fill="#B8227B"
      />
      <polygon
        points="24,13 40,13 51,24 51,40 40,51 24,51 13,40 13,24"
        fill="#C65A4B"
      />
      <rect x="29" y="19" width="6" height="17" rx="3" fill="#FFFFFF" />
      <circle cx="32" cy="43" r="3.5" fill="#FDE68A" />
    </IconSvg>
  );
}

export function TeduhAlertTriangleIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path d="M32 9 L57 53 H7 Z" fill="#D98A3A" />
      <path d="M32 16 L51 50 H13 Z" fill="#C65A4B" />
      <rect x="29.5" y="25" width="5" height="14" rx="2.5" fill="#FFFFFF" />
      <circle cx="32" cy="44.5" r="3" fill="#FFFFFF" />
    </IconSvg>
  );
}

export function TeduhPhoneEmergencyIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="32" cy="32" r="24" fill="#B8227B" />
      <path
        d="M22 19 C24 17 27 18 28 21 L30 26 C30.5 28 29.5 30 28 31 C29.5 34 32 36.5 35 38 C36 36.5 38 35.5 40 36 L45 38 C48 39 49 42 47 44 L44 47 C40 50 31 47 24 40 C17 33 14 24 17 20 L22 19 Z"
        fill="#FFFFFF"
      />
      <path d="M37 17 A12 12 0 0 1 47 27" stroke="#A6E3E0" strokeWidth="4" strokeLinecap="round" />
    </IconSvg>
  );
}

/* =========================== 4. PROFESSIONS, SOCIAL PROTECTION & ECONOMY =========================== */

export function TeduhBikeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Delivery box (Ojol/Kurir Canopy Green) */}
      <rect x="10" y="18" width="16" height="14" rx="3.5" fill="#6B8F3D" />
      {/* Scooter body */}
      <path d="M12 36 H36 L44 22 H50 L45 38 L52 44 H14 Z" fill="#0A8F9D" />
      {/* Handlebar & headlight */}
      <rect x="38" y="17" width="11" height="5" rx="2.5" fill="#063B4D" />
      <circle cx="51" cy="23" r="3" fill="#D98A3A" />
      {/* Twin wheels */}
      <circle cx="18" cy="46" r="9" fill="#063B4D" />
      <circle cx="18" cy="46" r="4" fill="#A6E3E0" />
      <circle cx="47" cy="46" r="9" fill="#063B4D" />
      <circle cx="47" cy="46" r="4" fill="#A6E3E0" />
    </IconSvg>
  );
}

export function TeduhSproutIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Warm sunlight behind leaves */}
      <path d="M22 24 A10 10 0 0 1 42 24 Z" fill="#D98A3A" opacity="0.85" />
      {/* Stem */}
      <rect x="29.5" y="26" width="5" height="24" rx="2.5" fill="#063B4D" />
      {/* Twin Teduh signature canopy leaves */}
      <path d="M31 36 C17 35 10 26 9 14 C21 15 29 22 31 36 Z" fill="#6B8F3D" />
      <path d="M33 39 C47 38 54 29 55 17 C43 18 35 25 33 39 Z" fill="#0A8F9D" />
      {/* Fertile earth arch */}
      <path d="M12 52 C20 47 44 47 52 52 C48 57 39 58 32 58 C25 58 16 57 12 52 Z" fill="#D98A3A" />
    </IconSvg>
  );
}

export function TeduhShieldCheckIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Nusantara arched shield */}
      <path
        d="M32 7 C40 12 49 14 54 16 V32 C54 46 44 54 32 58 C20 54 10 46 10 32 V16 C15 14 24 12 32 7 Z"
        fill="#063B4D"
      />
      {/* Canopy inner shield */}
      <path
        d="M32 13 C38.5 17 45 18.5 48.5 20 V32 C48.5 42.5 41 49 32 52.5 C23 49 15.5 42.5 15.5 32 V20 C19 18.5 25.5 17 32 13 Z"
        fill="#6B8F3D"
      />
      {/* Subtle teal split */}
      <path
        d="M32 13 C38.5 17 45 18.5 48.5 20 V32 C48.5 42.5 41 49 32 52.5 V13 Z"
        fill="#0A8F9D"
      />
      {/* Bold check mark */}
      <path
        d="M22 32.5 L29 39.5 L43 25.5"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconSvg>
  );
}

export function TeduhShieldAlertIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path
        d="M32 7 C40 12 49 14 54 16 V32 C54 46 44 54 32 58 C20 54 10 46 10 32 V16 C15 14 24 12 32 7 Z"
        fill="#063B4D"
      />
      <path
        d="M32 13 C38.5 17 45 18.5 48.5 20 V32 C48.5 42.5 41 49 32 52.5 C23 49 15.5 42.5 15.5 32 V20 C19 18.5 25.5 17 32 13 Z"
        fill="#D98A3A"
      />
      <rect x="29.5" y="21" width="5" height="15" rx="2.5" fill="#FFFFFF" />
      <circle cx="32" cy="42.5" r="3.2" fill="#FFFFFF" />
    </IconSvg>
  );
}

export function TeduhWalletIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Gold coin peeking above */}
      <circle cx="39" cy="17" r="8" fill="#D98A3A" />
      <circle cx="39" cy="17" r="4" fill="#FDE68A" />
      {/* Back flap */}
      <path d="M12 22 C12 18 15 15 19 15 H45 C49 15 52 18 52 22 V28 H12 V22 Z" fill="#0A8F9D" />
      {/* Main wallet body */}
      <rect x="8" y="22" width="46" height="32" rx="7" fill="#063B4D" />
      {/* Clasp tab */}
      <path d="M40 31 H56 V45 H40 C36 45 33 42 33 38 C33 34 36 31 40 31 Z" fill="#B8227B" />
      <circle cx="42" cy="38" r="3.5" fill="#A6E3E0" />
    </IconSvg>
  );
}

export function TeduhUsersIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Left peer */}
      <circle cx="18" cy="24" r="6.5" fill="#0A8F9D" />
      <path d="M7 49 C7 40 12 35 18 35 C24 35 28 39 29 49 Z" fill="#4CC6C3" />
      {/* Right peer */}
      <circle cx="46" cy="24" r="6.5" fill="#6B8F3D" />
      <path d="M35 49 C36 39 40 35 46 35 C52 35 57 40 57 49 Z" fill="#6B8F3D" />
      {/* Center leader */}
      <circle cx="32" cy="20" r="8.5" fill="#D98A3A" />
      <path d="M17 53 C17 41 23 34 32 34 C41 34 47 41 47 53 Z" fill="#063B4D" />
    </IconSvg>
  );
}

export function TeduhHandshakeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Heart-shaped solidarity emblem (CSR SERTAKAN / Gotong Royong) */}
      <path
        d="M32 55 C32 55 10 42 10 24.5 C10 16.5 16 11 23 11 C27.5 11 30.5 13.5 32 16.5 C33.5 13.5 36.5 11 41 11 C48 11 54 16.5 54 24.5 C54 42 32 55 32 55 Z"
        fill="#0A8F9D"
      />
      <path
        d="M32 55 C32 55 54 42 54 24.5 C54 16.5 48 11 41 11 C36.5 11 33.5 13.5 32 16.5 V55 Z"
        fill="#6B8F3D"
      />
      {/* Interlocking solidarity bands */}
      <path d="M19 30 L28 39 L45 24" stroke="#A6E3E0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="24" r="4" fill="#D98A3A" />
    </IconSvg>
  );
}

export function TeduhScaleIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Center pillar & base */}
      <rect x="29.5" y="13" width="5" height="39" rx="2.5" fill="#063B4D" />
      <path d="M18 52 H46 C46 55.5 43 57 39 57 H25 C21 57 18 55.5 18 52 Z" fill="#063B4D" />
      {/* Balance beam */}
      <rect x="12" y="17" width="40" height="4.5" rx="2.25" fill="#0A8F9D" />
      <circle cx="32" cy="19" r="5" fill="#D98A3A" />
      {/* Left pan */}
      <path d="M10 36 H26 C26 41.5 22.5 45 18 45 C13.5 45 10 41.5 10 36 Z" fill="#C65A4B" />
      <path d="M18 21 L12 36 H24 Z" fill="#F6B7B4" opacity="0.65" />
      {/* Right pan */}
      <path d="M38 32 H54 C54 37.5 50.5 41 46 41 C41.5 41 38 37.5 38 32 Z" fill="#6B8F3D" />
      <path d="M46 21 L40 32 H52 Z" fill="#A6E3E0" opacity="0.7" />
    </IconSvg>
  );
}

/* =========================== 5. MAPS, DATA SCIENCE & ACTIONS =========================== */

export function TeduhMapIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* 3-panel folded Indonesian Atlas */}
      <polygon points="8,16 24,11 24,49 8,54" fill="#0A8F9D" />
      <polygon points="24,11 40,16 40,54 24,49" fill="#4CC6C3" />
      <polygon points="40,16 56,11 56,49 40,54" fill="#063B4D" />
      {/* Highlight hotspot pin */}
      <circle cx="32" cy="28" r="6.5" fill="#C65A4B" />
      <circle cx="32" cy="28" r="2.5" fill="#FDE68A" />
      <path d="M14 39 C18 36 22 37 24 39" stroke="#A6E3E0" strokeWidth="3" strokeLinecap="round" />
    </IconSvg>
  );
}

export function TeduhMapPinIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path
        d="M32 7 C43.5 7 52 15.5 52 26.5 C52 40 32 57 32 57 C32 57 12 40 12 26.5 C12 15.5 20.5 7 32 7 Z"
        fill="#0A8F9D"
      />
      <path
        d="M32 7 C43.5 7 52 15.5 52 26.5 C52 40 32 57 32 57 V7 Z"
        fill="#063B4D"
      />
      <circle cx="32" cy="26" r="8.5" fill="#FFFFFF" />
      <circle cx="32" cy="26" r="4.5" fill="#D98A3A" />
    </IconSvg>
  );
}

export function TeduhGpsIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="32" cy="32" r="20" fill="#A6E3E0" />
      <circle cx="32" cy="32" r="13" fill="#0A8F9D" />
      <circle cx="32" cy="32" r="6" fill="#FFFFFF" />
      {/* 4 cardinal crosshair bars */}
      <rect x="29.5" y="6" width="5" height="9" rx="2.5" fill="#063B4D" />
      <rect x="29.5" y="49" width="5" height="9" rx="2.5" fill="#063B4D" />
      <rect x="6" y="29.5" width="9" height="5" rx="2.5" fill="#063B4D" />
      <rect x="49" y="29.5" width="9" height="5" rx="2.5" fill="#063B4D" />
    </IconSvg>
  );
}

export function TeduhLayersIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Bottom cluster layer */}
      <polygon points="32,37 56,46 32,56 8,46" fill="#063B4D" />
      {/* Middle cluster layer */}
      <polygon points="32,25 56,34 32,44 8,34" fill="#0A8F9D" />
      {/* Top cluster layer */}
      <polygon points="32,10 56,20 32,30 8,20" fill="#D98A3A" />
      <polygon points="32,14 45,20 32,26 19,20" fill="#B8227B" />
    </IconSvg>
  );
}

export function TeduhDatabaseIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Bottom tier */}
      <path d="M12 40 V50 C12 54 21 57 32 57 C43 57 52 54 52 50 V40 Z" fill="#063B4D" />
      {/* Mid tier */}
      <path d="M12 28 V38 C12 42 21 45 32 45 C43 45 52 42 52 38 V28 Z" fill="#0A8F9D" />
      {/* Top tier */}
      <path d="M12 16 V26 C12 30 21 33 32 33 C43 33 52 30 52 26 V16 Z" fill="#4CC6C3" />
      <ellipse cx="32" cy="16" rx="20" ry="7" fill="#A6E3E0" />
      <circle cx="22" cy="36" r="2.2" fill="#A6E3E0" />
      <circle cx="22" cy="48" r="2.2" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhActivityIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <rect x="8" y="10" width="48" height="44" rx="12" fill="#063B4D" />
      <rect x="13" y="15" width="38" height="34" rx="8" fill="#0A8F9D" opacity="0.32" />
      <path
        d="M12 34 H21 L27 19 L35 45 L41 28 H52"
        stroke="#4CC6C3"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="19" r="3.5" fill="#D98A3A" />
      <circle cx="35" cy="45" r="3.5" fill="#B8227B" />
    </IconSvg>
  );
}

export function TeduhTrendUpIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Background mini bars */}
      <rect x="10" y="42" width="9" height="12" rx="2.5" fill="#A6E3E0" />
      <rect x="23" y="34" width="9" height="20" rx="2.5" fill="#4CC6C3" />
      <rect x="36" y="25" width="9" height="29" rx="2.5" fill="#D98A3A" />
      <rect x="48" y="16" width="8" height="38" rx="2.5" fill="#B8227B" />
      {/* Bold ascending curve */}
      <path
        d="M11 35 L25 25 L36 28 L52 12"
        stroke="#063B4D"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="55,9 43,10 53,21" fill="#C65A4B" />
    </IconSvg>
  );
}

export function TeduhChartBarIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <rect x="10" y="34" width="11" height="20" rx="3" fill="#0A8F9D" />
      <rect x="26.5" y="23" width="11" height="31" rx="3" fill="#6B8F3D" />
      <rect x="43" y="13" width="11" height="41" rx="3" fill="#063B4D" />
      <circle cx="15.5" cy="24" r="4" fill="#D98A3A" />
      <circle cx="32" cy="14" r="4" fill="#4CC6C3" />
      <path d="M15.5 24 L32 14 L48.5 9" stroke="#C65A4B" strokeWidth="3.5" strokeLinecap="round" />
    </IconSvg>
  );
}

export function TeduhPercentIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="32" cy="32" r="24" fill="#0A8F9D" />
      <path d="M32 8 A24 24 0 0 1 56 32 H32 Z" fill="#6B8F3D" />
      <circle cx="32" cy="32" r="17" fill="#FFFFFF" />
      <circle cx="24.5" cy="24.5" r="4.2" fill="#D98A3A" />
      <circle cx="39.5" cy="39.5" r="4.2" fill="#B8227B" />
      <path d="M41 23 L23 41" stroke="#063B4D" strokeWidth="4.5" strokeLinecap="round" />
    </IconSvg>
  );
}

export function TeduhGlobeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="32" cy="32" r="24" fill="#0A8F9D" />
      {/* Nusantara stylized islands */}
      <path d="M16 26 C21 22 28 24 31 28 C27 32 20 32 16 26 Z" fill="#6B8F3D" />
      <path d="M33 34 C38 30 47 32 50 38 C45 43 37 42 33 34 Z" fill="#6B8F3D" />
      <path d="M22 41 C27 39 34 40 37 45 C31 48 24 46 22 41 Z" fill="#A6E3E0" />
      {/* Equatorial arc */}
      <path d="M9 32 C22 27 42 27 55 32" stroke="#063B4D" strokeWidth="3" strokeOpacity="0.45" />
    </IconSvg>
  );
}

export function TeduhSlidersIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Track 1 */}
      <rect x="8" y="15" width="48" height="6" rx="3" fill="#A6E3E0" />
      <rect x="8" y="15" width="22" height="6" rx="3" fill="#0A8F9D" />
      <circle cx="28" cy="18" r="6.5" fill="#063B4D" />
      {/* Track 2 */}
      <rect x="8" y="29" width="48" height="6" rx="3" fill="#A6E3E0" />
      <rect x="8" y="29" width="36" height="6" rx="3" fill="#6B8F3D" />
      <circle cx="42" cy="32" r="6.5" fill="#D98A3A" />
      {/* Track 3 */}
      <rect x="8" y="43" width="48" height="6" rx="3" fill="#F6B7B4" />
      <rect x="8" y="43" width="16" height="6" rx="3" fill="#B8227B" />
      <circle cx="22" cy="46" r="6.5" fill="#B8227B" />
    </IconSvg>
  );
}

export function TeduhDocumentIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path d="M14 8 H40 L52 20 V54 C52 56 50 58 48 58 H14 C12 58 10 56 10 54 V12 C10 10 12 8 14 8 Z" fill="#063B4D" />
      <path d="M40 8 L52 20 H42 C40.8 20 40 19.2 40 18 V8 Z" fill="#4CC6C3" />
      <rect x="17" y="25" width="28" height="4.5" rx="2.25" fill="#A6E3E0" />
      <rect x="17" y="34" width="22" height="4.5" rx="2.25" fill="#4CC6C3" />
      <rect x="17" y="43" width="16" height="4.5" rx="2.25" fill="#D98A3A" />
      <circle cx="42" cy="46" r="5" fill="#6B8F3D" />
    </IconSvg>
  );
}

export function TeduhClipboardIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <rect x="11" y="13" width="42" height="44" rx="8" fill="#063B4D" />
      <rect x="21" y="7" width="22" height="10" rx="4" fill="#D98A3A" />
      <rect x="17" y="21" width="30" height="30" rx="5" fill="#ECF5F4" />
      <path d="M22 33 L27 38 L39 26" stroke="#6B8F3D" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="22" y="42" width="20" height="4" rx="2" fill="#0A8F9D" />
    </IconSvg>
  );
}

export function TeduhBroadcastIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Chat bubble in Canopy Leaf */}
      <path
        d="M10 16 C10 11.5 13.5 8 18 8 H46 C50.5 8 54 11.5 54 16 V38 C54 42.5 50.5 46 46 46 H26 L14 55 V46 C11.5 45 10 42 10 38 V16 Z"
        fill="#6B8F3D"
      />
      {/* Inner teal highlight */}
      <path
        d="M16 14 H48 V39 H25 L16 45 V14 Z"
        fill="#0A8F9D"
        opacity="0.35"
      />
      {/* Broadcast text bars */}
      <rect x="19" y="19" width="26" height="4.5" rx="2.25" fill="#FFFFFF" />
      <rect x="19" y="28" width="18" height="4.5" rx="2.25" fill="#A6E3E0" />
      <circle cx="44" cy="30" r="4" fill="#D98A3A" />
    </IconSvg>
  );
}

export function TeduhShareIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path d="M44 16 L18 32 L44 48" stroke="#063B4D" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="45" cy="15" r="8" fill="#6B8F3D" />
      <circle cx="17" cy="32" r="8.5" fill="#0A8F9D" />
      <circle cx="45" cy="49" r="8" fill="#D98A3A" />
    </IconSvg>
  );
}

export function TeduhDownloadIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <rect x="27.5" y="9" width="9" height="26" rx="4.5" fill="#0A8F9D" />
      <polygon points="32,45 17,29 47,29" fill="#4CC6C3" />
      <path d="M10 45 H54 V52 C54 55 51.5 57 48.5 57 H15.5 C12.5 57 10 55 10 52 V45 Z" fill="#063B4D" />
    </IconSvg>
  );
}

export function TeduhCheckBadgeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="32" cy="32" r="24" fill="#0A8F9D" />
      <circle cx="32" cy="32" r="18" fill="#6B8F3D" />
      <path
        d="M21 33 L28.5 40.5 L44 24.5"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconSvg>
  );
}

export function TeduhCycleIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path d="M14 28 A18 18 0 0 1 46 18" stroke="#0A8F9D" strokeWidth="6" strokeLinecap="round" />
      <polygon points="52,22 41,23 47,12" fill="#063B4D" />
      <path d="M50 36 A18 18 0 0 1 18 46" stroke="#6B8F3D" strokeWidth="6" strokeLinecap="round" />
      <polygon points="12,42 23,41 17,52" fill="#D98A3A" />
      <circle cx="32" cy="32" r="5" fill="#4CC6C3" />
    </IconSvg>
  );
}
