import { cn } from "@/lib/utils";

export interface TeduhIconProps {
  className?: string;
}

/**
 * Bespoke Teduh "Payung Nusantara" Sculptural Emblem System (v2)
 * --------------------------------------------------------------
 * Engineered from the exact geometric grammar of `TeduhLogoMark`:
 * - 100% pure sculptural vector fills on a precision 128x128 grid (ZERO thin stroke outlines, ZERO generic boxes)
 * - Exact polar arc-wedge sunbursts & segmented rings separated by crisp negative-space gutters
 * - Recurring Indonesian Pendopo / Joglo / Caping sweeping wing-arches with tapered tips
 * - Sculpted twin tropical canopy leaf cradles & crescent-cut water/flame jewels
 * - Strictly harmonized to the 8-color Tropical Vibes brand palette:
 *   Deep Lagoon (#063B4D), Tropical Teal (#0A8F9D), Turquoise (#4CC6C3), Seafoam (#A6E3E0),
 *   Canopy Leaf (#6B8F3D), Sunlit Mango (#D98A3A), Coral Heat (#C65A4B), Bougainvillea (#B8227B)
 */

const DEG = Math.PI / 180;

/** Precision polar arc-wedge identical to TeduhLogoMark's radial sun segments (0 deg = 12 o'clock, clockwise). */
function arcWedge(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number,
): string {
  const a0 = (startDeg - 90) * DEG;
  const a1 = (endDeg - 90) * DEG;
  const large = endDeg - startDeg > 180 ? 1 : 0;
  const x0o = (cx + rOut * Math.cos(a0)).toFixed(2);
  const y0o = (cy + rOut * Math.sin(a0)).toFixed(2);
  const x1o = (cx + rOut * Math.cos(a1)).toFixed(2);
  const y1o = (cy + rOut * Math.sin(a1)).toFixed(2);
  const x1i = (cx + rIn * Math.cos(a1)).toFixed(2);
  const y1i = (cy + rIn * Math.sin(a1)).toFixed(2);
  const x0i = (cx + rIn * Math.cos(a0)).toFixed(2);
  const y0i = (cy + rIn * Math.sin(a0)).toFixed(2);
  return `M ${x0o} ${y0o} A ${rOut} ${rOut} 0 ${large} 1 ${x1o} ${y1o} L ${x1i} ${y1i} A ${rIn} ${rIn} 0 ${large} 0 ${x0i} ${y0i} Z`;
}

/** Generates evenly spaced radial wedges with crisp negative-space gaps (signature Teduh crown). */
function wedgeCrown(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  count: number,
  startDeg: number,
  endDeg: number,
  gapDeg: number,
): string[] {
  const totalSpan = endDeg - startDeg;
  const segSpan = (totalSpan - gapDeg * (count - 1)) / count;
  const paths: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const s = startDeg + i * (segSpan + gapDeg);
    paths.push(arcWedge(cx, cy, rIn, rOut, s, s + segSpan));
  }
  return paths;
}

/** Generates an arc-arrow (polar wedge + tangent tapered arrowhead) for seamless circular cycles. */
function arcArrow(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number,
  tipExtendDeg = 13,
  flare = 5,
): string {
  const a0 = (startDeg - 90) * DEG;
  const a1 = (endDeg - 90) * DEG;
  const aTip = (endDeg + tipExtendDeg - 90) * DEG;
  const rMid = (rIn + rOut) / 2;
  const large = endDeg - startDeg > 180 ? 1 : 0;
  const pt = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  return [
    `M ${pt(rOut, a0)}`,
    `A ${rOut} ${rOut} 0 ${large} 1 ${pt(rOut, a1)}`,
    `L ${pt(rOut + flare, a1)}`,
    `L ${pt(rMid, aTip)}`,
    `L ${pt(rIn - flare, a1)}`,
    `L ${pt(rIn, a1)}`,
    `A ${rIn} ${rIn} 0 ${large} 0 ${pt(rIn, a0)}`,
    "Z",
  ].join(" ");
}

/** Precision full ring (zero 1-degree seam notch) via two 180-deg arcs. */
function fullRing(cx: number, cy: number, rIn: number, rOut: number): string {
  return [
    `M ${cx} ${cy - rOut} A ${rOut} ${rOut} 0 1 1 ${cx} ${cy + rOut} A ${rOut} ${rOut} 0 1 1 ${cx} ${cy - rOut} Z`,
    `M ${cx} ${cy - rIn} A ${rIn} ${rIn} 0 1 0 ${cx} ${cy + rIn} A ${rIn} ${rIn} 0 1 0 ${cx} ${cy - rIn} Z`,
  ].join(" ");
}

function IconSvg({
  className = "size-6",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* Pre-computed precision radial crowns so render is instant & deterministic */
const CROWN_5_TOP = wedgeCrown(64, 52, 31, 44, 5, -70, 70, 9);
const CROWN_6_TOP = wedgeCrown(64, 56, 30, 44, 6, -78, 78, 8);
const CROWN_4_SUBTLE = wedgeCrown(64, 54, 32, 44, 4, -64, 64, 11);
const CROWN_3_APEX = wedgeCrown(64, 52, 28, 41, 3, -52, 52, 12);
const CROWN_4_CORNER = wedgeCrown(84, 46, 22, 34, 4, -20, 120, 12);
const CROWN_3_COIN = wedgeCrown(76, 46, 22, 33, 3, -46, 56, 13);
const CROWN_3_COOL = wedgeCrown(92, 36, 16, 25, 3, -35, 85, 14);
const CROWN_6_SEAL = wedgeCrown(64, 64, 42, 54, 6, -30, 330, 14);
const CROWN_8_ALERT = wedgeCrown(64, 64, 43, 55, 8, -22.5, 337.5, 11);
const CROWN_4_GPS = wedgeCrown(64, 64, 34, 44, 4, 14, 374, 24);

/* =========================== 1. NAVIGATION & 4+1 ROLES =========================== */

/** Beranda — "Pendopo Nusantara": Sunburst crown + sweeping Joglo twin wings + sanctuary portal + twin leaves. */
export function TeduhHomeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_4_SUBTLE.map((d, i) => (
        <path key={i} d={d} fill="#C65A4B" />
      ))}
      <path d="M 42 54 A 22 22 0 0 1 86 54 Z" fill="#D98A3A" />
      {/* Outer sweeping Joglo wing roof */}
      <path
        d="M 12 72 C 30 67 48 56 64 44 C 80 56 98 67 116 72 C 111 78 104 80 96 79 C 84 77 73 71 64 63 C 55 71 44 77 32 79 C 24 80 17 78 12 72 Z"
        fill="#063B4D"
      />
      {/* Floating inner sanctuary walls split by arched portal */}
      <path
        d="M 28 84 C 39 81 49 77 56 72 V 104 C 46 102 36 99 30 95 Z"
        fill="#0A8F9D"
      />
      <path
        d="M 100 84 C 89 81 79 77 72 72 V 104 C 82 102 92 99 98 95 Z"
        fill="#0A8F9D"
      />
      {/* Glowing turquoise teardrop sanctuary heart */}
      <path
        d="M 64 78 C 64 78 73 91 73 99 C 73 104.5 69 109 64 109 C 59 109 55 104.5 55 99 C 55 91 64 78 64 78 Z"
        fill="#4CC6C3"
      />
      {/* Twin base canopy leaves */}
      <path d="M 52 114 C 39 114 29 108 24 98 C 35 99 46 105 52 114 Z" fill="#6B8F3D" />
      <path d="M 76 114 C 89 114 99 108 104 98 C 93 99 82 105 76 114 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** Role 1 Kebijakan — "Balai & Mahkota Nusantara": Radial mango crown + sweeping Joglo pediment + 3 tapered pillars. */
export function TeduhLandmarkIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_3_APEX.map((d, i) => (
        <path key={i} d={d} fill={i === 1 ? "#C65A4B" : "#D98A3A"} />
      ))}
      <circle cx="64" cy="36" r="9" fill="#D98A3A" />
      {/* Grand sweeping Pendopo governance pediment */}
      <path
        d="M 12 62 C 30 58 48 48 64 38 C 80 48 98 58 116 62 C 111 67 104 69 96 68 C 84 66 74 61 64 54 C 54 61 44 66 32 68 C 24 69 17 67 12 62 Z"
        fill="#063B4D"
      />
      {/* Floating seafoam lintel ribbon */}
      <path d="M 28 73 C 44 70 84 70 100 73 C 96 78 86 79 64 79 C 42 79 32 78 28 73 Z" fill="#4CC6C3" />
      {/* 3 sculpted lotus pillars with crisp negative space */}
      <path d="M 33 83 C 38 82 43 82 46 83 L 44 103 H 35 Z" fill="#0A8F9D" />
      <path d="M 57 83 C 62 82 66 82 71 83 L 69 103 H 59 Z" fill="#0A8F9D" />
      <path d="M 82 83 C 87 82 91 82 95 83 L 93 103 H 84 Z" fill="#0A8F9D" />
      {/* Sweeping foundation arc + canopy base */}
      <path d="M 16 108 C 36 105 92 105 112 108 C 107 115 95 117 64 117 C 33 117 21 115 16 108 Z" fill="#063B4D" />
      <path d="M 40 116 C 50 112 78 112 88 116 C 80 120 48 120 40 116 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** Mandat Kab/Kota — "Balai Kota Tropis": Stepped Nusantara twin pavilion silhouettes + arched portals + canopy plinth. */
export function TeduhBuildingIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sunlit rising orb behind civic roofs */}
      <path d="M 74 34 A 18 18 0 0 1 106 46 L 74 46 Z" fill="#D98A3A" />
      <path d={arcWedge(88, 44, 24, 34, 10, 48)} fill="#C65A4B" />
      <path d={arcWedge(88, 44, 24, 34, 58, 92)} fill="#C65A4B" />
      {/* Sweeping left tower Pendopo crown */}
      <path
        d="M 16 42 C 30 39 42 30 52 20 C 62 30 74 39 88 42 C 83 47 76 48 68 47 C 61 46 56 42 52 38 C 48 42 43 46 36 47 C 28 48 21 47 16 42 Z"
        fill="#063B4D"
      />
      {/* Left main body carved with floating arched lancet windows */}
      <path
        d="M 26 52 H 78 V 104 H 61 V 86 A 9 9 0 0 0 43 86 V 104 H 26 V 52 Z"
        fill="#063B4D"
      />
      <path d="M 35 62 A 5.5 5.5 0 0 1 46 62 V 71 H 35 Z" fill="#A6E3E0" />
      <path d="M 58 62 A 5.5 5.5 0 0 1 69 62 V 71 H 58 Z" fill="#A6E3E0" />
      {/* Glowing mango archway */}
      <path d="M 46 104 V 87 A 6 6 0 0 1 58 87 V 104 Z" fill="#D98A3A" />
      {/* Separated right civic wing */}
      <path d="M 84 60 C 95 57 104 54 114 58 V 104 H 84 V 60 Z" fill="#0A8F9D" />
      <path d="M 93 69 A 5.5 5.5 0 0 1 104 69 V 77 H 93 Z" fill="#A6E3E0" />
      <path d="M 93 84 A 5.5 5.5 0 0 1 104 84 V 92 H 93 Z" fill="#4CC6C3" />
      {/* Curved tropical green foundation */}
      <path d="M 16 109 C 40 106 88 106 114 109 C 109 116 94 118 64 118 C 34 118 21 116 16 109 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** Role 2 Koordinator — "Caping-Helm K3 Nusantara": Radial heat rays deflected off sculpted dome + sweeping Payung brim. */
export function TeduhHardHatIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* 3 coral solar wedges deflected cleanly above */}
      {CROWN_3_APEX.map((d, i) => (
        <path key={i} d={d} fill="#C65A4B" />
      ))}
      {/* Split sculpted K3 safety dome (left & right mango shells + floating deep-lagoon crest) */}
      <path
        d="M 24 72 C 24 52 36 39 53 36 L 51 72 Z"
        fill="#D98A3A"
      />
      <path
        d="M 104 72 C 104 52 92 39 75 36 L 77 72 Z"
        fill="#D98A3A"
      />
      <path
        d="M 57 32 C 61 30 67 30 71 32 L 73 72 H 55 Z"
        fill="#063B4D"
      />
      {/* Signature wide sweeping Payung Nusantara protective visor wing */}
      <path
        d="M 10 81 C 28 76 48 74 64 74 C 80 74 100 76 118 81 C 113 89 102 92 88 90 C 76 88 69 86 64 84 C 59 86 52 88 40 90 C 26 92 15 89 10 81 Z"
        fill="#0A8F9D"
      />
      {/* Inner luminous turquoise visor rim */}
      <path
        d="M 26 93 C 42 90 55 89 64 87 C 73 89 86 90 102 93 C 96 98 86 99 64 97 C 42 99 32 98 26 93 Z"
        fill="#4CC6C3"
      />
      {/* Twin canopy chin-cradle leaves */}
      <path d="M 57 114 C 44 113 35 107 32 99 C 43 101 51 105 57 114 Z" fill="#6B8F3D" />
      <path d="M 71 114 C 84 113 93 107 96 99 C 85 101 77 105 71 114 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** Role 3 Pekerja — "Pekerja Bercaping Nusantara": Radiant solar wedges over woven Nusantara Caping sheltering a worker silhouette. */
export function TeduhSunWorkerIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* 5 precision solar wedges above the Caping */}
      {CROWN_5_TOP.map((d, i) => (
        <path key={i} d={d} fill={i % 2 === 0 ? "#C65A4B" : "#D98A3A"} />
      ))}
      {/* Sculpted golden-mango woven Caping cone */}
      <path
        d="M 16 56 C 32 49 48 37 64 25 C 80 37 96 49 112 56 C 102 60 84 62 64 62 C 44 62 26 60 16 56 Z"
        fill="#D98A3A"
      />
      {/* Deep Lagoon wide Payung brim curve */}
      <path
        d="M 12 61 C 29 56 48 54 64 54 C 80 54 99 56 116 61 C 111 68 101 70 89 69 C 79 68 71 66 64 64 C 57 66 49 68 39 69 C 27 70 17 68 12 61 Z"
        fill="#063B4D"
      />
      {/* Protected worker face orb shaded underneath */}
      <circle cx="64" cy="80" r="12.5" fill="#4CC6C3" />
      {/* Sweeping Nusantara worker shoulders (split Teal & Canopy Leaf) */}
      <path
        d="M 28 115 C 29 97 41 90 61 90 V 116 C 48 117 36 117 28 115 Z"
        fill="#0A8F9D"
      />
      <path
        d="M 100 115 C 99 97 87 90 67 90 V 116 C 80 117 92 117 100 115 Z"
        fill="#6B8F3D"
      />
    </IconSvg>
  );
}

/** Role 4 Lab Sains — "Labu Alkimia Data Tropis": Separated neck crest + floating twin glass wings + wave-crested bougainvillea elixir. */
export function TeduhFlaskIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Floating telemetry bubbles rising above */}
      <circle cx="64" cy="15" r="5" fill="#D98A3A" />
      <circle cx="77" cy="22" r="3.5" fill="#4CC6C3" />
      <circle cx="51" cy="23" r="3.2" fill="#C65A4B" />
      {/* Sculpted curved flask rim */}
      <path d="M 44 30 C 52 27 76 27 84 30 C 82 35 76 36 64 36 C 52 36 46 35 44 30 Z" fill="#063B4D" />
      {/* Separated twin sweeping glass shoulder wings */}
      <path
        d="M 51 40 H 61 V 55 L 33 93 C 29 98 31 104 36 107 C 24 103 20 93 26 83 L 51 50 Z"
        fill="#0A8F9D"
      />
      <path
        d="M 77 40 H 67 V 55 L 95 93 C 99 98 97 104 92 107 C 104 103 108 93 102 83 L 77 50 Z"
        fill="#0A8F9D"
      />
      {/* Wave-crested bougainvillea data elixir inside (separated by clean glass margin!) */}
      <path
        d="M 43 76 C 52 70 62 79 72 75 C 78 73 82 74 86 77 L 95 91 C 99 98 94 108 85 108 H 43 C 34 108 29 98 33 91 Z"
        fill="#B8227B"
      />
      {/* Deep lagoon base sediment wave */}
      <path
        d="M 38 95 C 49 90 60 98 73 94 C 81 92 87 93 91 96 C 93 101 89 106 83 106 H 45 C 39 106 36 101 38 95 Z"
        fill="#063B4D"
      />
      {/* Glowing data pearls */}
      <circle cx="56" cy="86" r="4.5" fill="#A6E3E0" />
      <circle cx="74" cy="84" r="3.2" fill="#D98A3A" />
      {/* Sweeping base pedestal arc */}
      <path d="M 32 113 C 48 111 80 111 96 113 C 91 118 79 119 64 119 C 49 119 37 118 32 113 Z" fill="#4CC6C3" />
    </IconSvg>
  );
}

/** Loading — "Cakra Mata Angin Nusantara": 4 segmented polar compass arcs + 4-petal Nusantara star needle. */
export function TeduhCompassIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_4_GPS.map((d, i) => (
        <path key={i} d={d} fill={i % 2 === 0 ? "#063B4D" : "#0A8F9D"} />
      ))}
      {/* North coral flame-petal */}
      <path d="M 64 18 C 68 34 73 45 77 54 L 64 50 L 51 54 C 55 45 60 34 64 18 Z" fill="#C65A4B" />
      {/* South turquoise drop-petal */}
      <path d="M 64 110 C 60 94 55 83 51 74 L 64 78 L 77 74 C 73 83 68 94 64 110 Z" fill="#4CC6C3" />
      {/* East & West canopy petals */}
      <path d="M 18 64 C 31 60 40 57 48 55 L 45 64 L 48 73 C 40 71 31 68 18 64 Z" fill="#6B8F3D" />
      <path d="M 110 64 C 97 68 88 71 80 73 L 83 64 L 80 55 C 88 57 97 60 110 64 Z" fill="#6B8F3D" />
      {/* Center mango sun jewel */}
      <circle cx="64" cy="64" r="9" fill="#D98A3A" />
    </IconSvg>
  );
}

/* =========================== 2. THERMAL, CLIMATE & TIME =========================== */

/** Hari Termometer Menipu / WBGT Bahaya — "Teratai Api Tropis": Radial mango corona + 3 separated flame-petals over lagoon wave. */
export function TeduhFlameIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Precision radial heat crown */}
      {CROWN_5_TOP.map((d, i) => (
        <path key={i} d={d} fill={i === 2 ? "#C65A4B" : "#D98A3A"} />
      ))}
      {/* Twin outer bougainvillea lotus-flame wings (separated by crisp center breath) */}
      <path
        d="M 60 32 C 42 46 28 64 28 83 C 28 98 39 109 55 111 C 47 101 44 89 48 76 C 51 64 56 49 60 32 Z"
        fill="#B8227B"
      />
      <path
        d="M 68 32 C 86 46 100 64 100 83 C 100 98 89 109 73 111 C 81 101 84 89 80 76 C 77 64 72 49 68 32 Z"
        fill="#B8227B"
      />
      {/* Central rising coral flame tongue */}
      <path
        d="M 64 42 C 64 42 79 62 79 81 C 79 94 72.5 104 64 106 C 55.5 104 49 94 49 81 C 49 62 64 42 64 42 Z"
        fill="#C65A4B"
      />
      {/* Inner sunlit mango teardrop spark */}
      <path
        d="M 64 68 C 64 68 73 79 73 88 C 73 94.5 69 99 64 99 C 59 99 55 94.5 55 88 C 55 79 64 68 64 68 Z"
        fill="#D98A3A"
      />
      {/* Deep lagoon heat-horizon base wave */}
      <path
        d="M 28 114 C 46 110 82 110 100 114 C 94 119 81 121 64 121 C 47 121 34 119 28 114 Z"
        fill="#063B4D"
      />
    </IconSvg>
  );
}

/** Suhu Kering / WBGT — "Raksa & Busur Termal": Sleek sculpted lagoon vessel + glowing coral/bougainvillea mercury + 3 concentric heat arcs. */
export function TeduhThermometerIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sleek continuous sculpted vessel silhouette (Deep Lagoon) with clean rounded bulb */}
      <path
        d="M 48 14 C 37 14 29 22 29 33 V 67 C 19 74 15 86 19 99 C 24 113 38 121 53 119 C 68 117 79 104 79 89 C 79 79 74 71 67 67 V 33 C 67 22 59 14 48 14 Z M 48 24 C 53 24 57 28 57 33 V 72 C 64 76 68 82 68 89 C 68 100 59 109 48 109 C 37 109 28 100 28 89 C 28 82 32 76 39 72 V 33 C 39 28 43 24 48 24 Z"
        fill="#063B4D"
        fillRule="evenodd"
      />
      {/* Cool top seafoam column */}
      <path d="M 43 32 A 5 5 0 0 1 53 32 V 50 H 43 Z" fill="#A6E3E0" />
      {/* Rising coral-to-bougainvillea mercury core */}
      <path
        d="M 43 53 H 53 V 76 C 59 78 63 83 63 89 C 63 97.3 56.3 104 48 104 C 39.7 104 33 97.3 33 89 C 33 83 37 78 43 76 Z"
        fill="#C65A4B"
      />
      <circle cx="48" cy="89" r="10.5" fill="#B8227B" />
      <path d="M 43 83 A 6 6 0 0 0 42 92 C 40 89 40.5 85 43 83 Z" fill="#F6B7B4" />
      {/* 3 floating concentric thermal arc-wedges cleanly separated to the right */}
      <path d={arcWedge(72, 54, 17, 25, 28, 60)} fill="#0A8F9D" />
      <path d={arcWedge(72, 54, 21, 31, 68, 100)} fill="#D98A3A" />
      <path d={arcWedge(72, 54, 25, 37, 108, 140)} fill="#C65A4B" />
    </IconSvg>
  );
}

/** Luput Termometer — "Surya Menipu & Raksa": Precision 4-wedge coral sun crescent behind crisp sculpted thermometer. */
export function TeduhThermometerSunIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Upper-right segmented solar crown */}
      {CROWN_4_CORNER.map((d, i) => (
        <path key={i} d={d} fill="#C65A4B" />
      ))}
      <circle cx="84" cy="46" r="16.5" fill="#D98A3A" />
      {/* Sculpted clean lagoon thermometer shell */}
      <path
        d="M 44 18 C 34 18 26 26 26 36 V 69 C 17 75 13 87 17 99 C 22 112 35 120 49 118 C 63 116 74 104 74 90 C 74 80 69 73 62 69 V 36 C 62 26 54 18 44 18 Z M 44 28 C 49 28 52 31 52 36 V 74 C 58 77 63 83 63 90 C 63 100.5 54.5 109 44 109 C 33.5 109 25 100.5 25 90 C 25 83 30 77 36 74 V 36 C 36 31 39 28 44 28 Z"
        fill="#063B4D"
        fillRule="evenodd"
      />
      <path d="M 39.5 36 A 4.5 4.5 0 0 1 48.5 36 V 52 H 39.5 Z" fill="#4CC6C3" />
      <path
        d="M 39.5 55 H 48.5 V 77 C 54 79 58 84 58 90 C 58 97.7 51.7 104 44 104 C 36.3 104 30 97.7 30 90 C 30 84 34 79 39.5 77 Z"
        fill="#B8227B"
      />
      <circle cx="44" cy="90" r="6.5" fill="#C65A4B" />
    </IconSvg>
  );
}

/** Dampak Naungan / Reduksi Shift+Shelter — "Payung Nusantara Mini": Direct sculptural sibling of TeduhLogoMark! */
export function TeduhUmbrellaIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_6_TOP.map((d, i) => (
        <path key={i} d={d} fill="#C65A4B" />
      ))}
      <path d="M 40 53 A 24 24 0 0 1 88 53 Z" fill="#D98A3A" />
      {/* Outer sweeping Payung Nusantara wing */}
      <path
        d="M 13 69 C 30.5 65 48.5 54.5 64 44 C 79.5 54.5 97.5 65 115 69 C 110.5 74 104 77 96.5 76 C 84.5 74 73.5 68.5 64 61 C 54.5 68.5 43.5 74 31.5 76 C 24 77 17.5 74 13 69 Z"
        fill="#063B4D"
      />
      {/* Inner sweeping teal wing */}
      <path
        d="M 29.5 80 C 42.5 76.5 54 71.5 64 65.5 C 74 71.5 85.5 76.5 98.5 80 C 94.5 84 89 85.5 83 84.5 C 75.5 83 69.5 80 64 76 C 58.5 80 52.5 83 45 84.5 C 39 85.5 33.5 84 29.5 80 Z"
        fill="#0A8F9D"
      />
      {/* Twin canopy leaves */}
      <path d="M 51.5 109.5 C 40.5 109 33 101.5 31 91.5 C 40.5 93 48 99 51.5 109.5 Z" fill="#6B8F3D" />
      <path d="M 76.5 109.5 C 87.5 109 95 101.5 97 91.5 C 87.5 93 80 99 76.5 109.5 Z" fill="#6B8F3D" />
      {/* Cool turquoise sanctuary drop */}
      <path
        d="M 64 81 C 64 81 74 94 74 102 C 74 108 69.5 112.5 64 112.5 C 58.5 112.5 54 108 54 102 C 54 94 64 81 64 81 Z"
        fill="#4CC6C3"
      />
    </IconSvg>
  );
}

/** Quality Gate Elevasi — "Puncak Jayawijaya & Embun": Sculpted Gunungan highland peaks + cool mist halo + twin valley leaves. */
export function TeduhMountainIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Cool alpine mist halo */}
      {CROWN_3_COOL.map((d, i) => (
        <path key={i} d={d} fill="#4CC6C3" />
      ))}
      <circle cx="92" cy="36" r="10.5" fill="#A6E3E0" />
      {/* Main tall curved alpine peak (deep lagoon) */}
      <path
        d="M 14 98 C 28 76 41 51 53 26 C 64 49 76 73 89 96 C 72 92 54 92 14 98 Z"
        fill="#063B4D"
      />
      {/* Floating cool glacier cap chevron */}
      <path
        d="M 53 26 C 58 36 63 45 67 52 C 61 48 56 46 53 43 C 50 46 45 48 39 52 C 43 45 48 36 53 26 Z"
        fill="#A6E3E0"
      />
      {/* Separated secondary highland ridge (teal) */}
      <path
        d="M 72 64 C 81 52 88 45 92 41 C 101 58 109 78 117 98 C 102 95 88 94 77 95 C 83 84 78 72 72 64 Z"
        fill="#0A8F9D"
      />
      {/* Twin sweeping highland canopy valley wings */}
      <path d="M 14 105 C 32 98 51 98 62 106 C 50 113 30 114 14 105 Z" fill="#6B8F3D" />
      <path d="M 116 105 C 98 98 79 98 68 106 C 80 113 100 114 116 105 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** Puncak Terik / Jam Aman — "Cakra Waktu Permenaker": 4-zone segmented polar ring + midday solar peak spark + sculpted hands. */
export function TeduhClockIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Midday solar heat corona wedges hugging the 10-14 danger quadrant */}
      <path d={arcWedge(64, 64, 54, 60, 14, 38)} fill="#D98A3A" />
      <path d={arcWedge(64, 64, 54, 60, 48, 74)} fill="#C65A4B" />
      {/* 4 separated Permenaker thermal-zone polar arcs */}
      <path d={arcWedge(64, 64, 36, 48, 276, 354)} fill="#0A8F9D" />
      <path d={arcWedge(64, 64, 35, 51, 4, 86)} fill="#B8227B" />
      <path d={arcWedge(64, 64, 27, 32, 8, 82)} fill="#C65A4B" />
      <path d={arcWedge(64, 64, 36, 48, 96, 174)} fill="#6B8F3D" />
      <path d={arcWedge(64, 64, 36, 48, 186, 264)} fill="#4CC6C3" />
      {/* Sculpted tapered deep-lagoon & sunlit-mango sundial hands */}
      <path d="M 64 29 C 67 36 68 48 67 60 H 61 C 60 48 61 36 64 29 Z" fill="#063B4D" />
      <path d="M 92 64 C 86 67 76 68 68 67 V 61 C 76 60 86 61 92 64 Z" fill="#D98A3A" />
      {/* Floating center pivot jewel */}
      <circle cx="64" cy="64" r="7.5" fill="#063B4D" />
      <circle cx="64" cy="64" r="3.2" fill="#A6E3E0" />
    </IconSvg>
  );
}

/** Kalender 12x12 — "Pranata Mangsa Nusantara": Sweeping Pendopo crown header + 6 curved thermal-petal cells. */
export function TeduhCalendarIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Twin floating teal binding jewels */}
      <path d="M 38 14 C 42 14 45 17 45 21 V 30 H 35 V 21 C 35 17 36 14 38 14 Z" fill="#4CC6C3" />
      <path d="M 88 14 C 92 14 93 17 93 21 V 30 H 83 V 21 C 83 17 86 14 88 14 Z" fill="#4CC6C3" />
      {/* Sweeping Pendopo calendar header arch */}
      <path
        d="M 14 41 C 32 36 49 30 64 24 C 79 30 96 36 114 41 C 110 47 102 49 93 48 C 82 47 73 44 64 40 C 55 44 46 47 35 48 C 26 49 18 47 14 41 Z"
        fill="#063B4D"
      />
      {/* 6 sculpted rounded-petal thermal matrix tiles (4 Permenaker tiers!) */}
      <path d="M 22 57 C 22 54 25 52 29 52 H 43 C 46 52 48 54 48 57 V 70 C 48 73 46 75 43 75 H 29 C 25 75 22 73 22 70 Z" fill="#0A8F9D" />
      <path d="M 52 57 C 52 54 54 52 58 52 H 70 C 74 52 76 54 76 57 V 70 C 76 73 74 75 70 75 H 58 C 54 75 52 73 52 70 Z" fill="#D98A3A" />
      <path d="M 80 57 C 80 54 82 52 85 52 H 99 C 103 52 106 54 106 57 V 70 C 106 73 103 75 99 75 H 85 C 82 75 80 73 80 70 Z" fill="#C65A4B" />
      <path d="M 22 83 C 22 80 25 79 29 79 H 43 C 46 79 48 80 48 83 V 96 C 48 99 46 101 43 101 H 29 C 25 101 22 99 22 96 Z" fill="#6B8F3D" />
      <path d="M 52 83 C 52 80 54 79 58 79 H 70 C 74 79 76 80 76 83 V 96 C 76 99 74 101 70 101 H 58 C 54 101 52 99 52 96 Z" fill="#B8227B" />
      <path d="M 80 83 C 80 80 82 79 85 79 H 99 C 103 79 106 80 106 83 V 96 C 106 99 103 101 99 101 H 85 C 82 101 80 99 80 96 Z" fill="#4CC6C3" />
      {/* Curved foundation cradle */}
      <path d="M 22 108 C 44 105 84 105 106 108 C 101 114 86 116 64 116 C 42 116 27 114 22 108 Z" fill="#063B4D" />
    </IconSvg>
  );
}

/** Live Open-Meteo — "Gelombang Satelit Tropis": Concentric polar arc-waves orbiting a live lagoon-mango beacon. */
export function TeduhRadioIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Inner turquoise polar signal arcs */}
      <path d={arcWedge(64, 64, 24, 34, 224, 316)} fill="#4CC6C3" />
      <path d={arcWedge(64, 64, 24, 34, 44, 136)} fill="#4CC6C3" />
      {/* Outer canopy leaf polar signal arcs */}
      <path d={arcWedge(64, 64, 41, 52, 218, 322)} fill="#6B8F3D" />
      <path d={arcWedge(64, 64, 41, 52, 38, 142)} fill="#6B8F3D" />
      {/* Central lagoon beacon + glowing mango telemetry pearl */}
      <circle cx="64" cy="64" r="15" fill="#063B4D" />
      <circle cx="64" cy="64" r="7" fill="#D98A3A" />
    </IconSvg>
  );
}

/** Mode Offline 2024 — "Jeda Sinyal": Polar signal crescents cleanly cleaved by a tapered coral blade. */
export function TeduhWifiOffIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path d={arcWedge(64, 96, 56, 68, -46, -12)} fill="#A6E3E0" />
      <path d={arcWedge(64, 96, 56, 68, 12, 46)} fill="#A6E3E0" />
      <path d={arcWedge(64, 96, 36, 48, -42, -14)} fill="#0A8F9D" />
      <path d={arcWedge(64, 96, 36, 48, 14, 42)} fill="#0A8F9D" />
      <path
        d="M 64 80 C 64 80 73 91 73 98 C 73 103 69 107 64 107 C 59 107 55 103 55 98 C 55 91 64 80 64 80 Z"
        fill="#063B4D"
      />
      {/* Sculpted tapered coral slash blade (zero stroke) */}
      <path d="M 22 24 C 26 20 31 20 35 24 L 106 95 C 110 99 108 104 104 107 C 100 110 96 108 93 105 L 22 34 C 19 31 19 27 22 24 Z" fill="#C65A4B" />
    </IconSvg>
  );
}

/* =========================== 3. HYDRATION & EMERGENCY =========================== */

/** Kebutuhan Air Tim — "Embun Teduh Nusantara": Sculpted double-crescent water jewel cradled by twin canopy leaves & lagoon wave. */
export function TeduhWaterDropIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Upper cool seafoam mist halo */}
      <path d={arcWedge(64, 52, 34, 42, -55, -18)} fill="#A6E3E0" />
      <path d={arcWedge(64, 52, 34, 42, 18, 55)} fill="#A6E3E0" />
      {/* Sculpted outer water drop shell (Tropical Teal) */}
      <path
        d="M 64 16 C 64 16 96 52 96 76 C 96 93.7 81.7 108 64 108 C 46.3 108 32 93.7 32 76 C 32 52 64 16 64 16 Z"
        fill="#0A8F9D"
      />
      {/* Inner sculptural turquoise droplet */}
      <path
        d="M 64 38 C 64 38 83 61 83 77 C 83 87.5 74.5 96 64 96 C 53.5 96 45 87.5 45 77 C 45 61 64 38 64 38 Z"
        fill="#4CC6C3"
      />
      {/* Luminous seafoam crescent highlight */}
      <path
        d="M 55 68 C 52 75 54 83 60 88 C 53 87 48 81 49 73 C 49.5 69.5 52 66.5 55 68 Z"
        fill="#A6E3E0"
      />
      {/* Twin sweeping canopy leaves cradling base */}
      <path d="M 46 116 C 28 115 17 103 14 88 C 28 91 39 101 46 116 Z" fill="#6B8F3D" />
      <path d="M 82 116 C 100 115 111 103 114 88 C 100 91 89 101 82 116 Z" fill="#6B8F3D" />
      {/* Subtle deep-lagoon wave anchor */}
      <path d="M 48 116 C 56 113 72 113 80 116 C 75 121 53 121 48 116 Z" fill="#063B4D" />
    </IconSvg>
  );
}

/** Galon 19L Siap Sedia — "Guci Galon Nusantara": Sculpted amphora 19L water gallon built from separated bands + wave crest + electrolyte spark. */
export function TeduhGallonIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Canopy sealed cap jewel + curved lagoon neck collar */}
      <path d="M 50 14 C 54 11 74 11 78 14 C 79 18 76 21 64 21 C 52 21 49 18 50 14 Z" fill="#6B8F3D" />
      <path d="M 52 25 H 76 L 79 32 C 72 34 56 34 49 32 Z" fill="#063B4D" />
      {/* Sweeping curved upper shoulder canopy (Seafoam) */}
      <path
        d="M 46 36 C 58 38 70 38 82 36 C 95 39 102 47 103 57 C 87 52 72 60 56 56 C 44 53 33 54 25 57 C 26 47 33 39 46 36 Z"
        fill="#A6E3E0"
      />
      {/* Upper ribbed water band (Turquoise) separated by clean wave gutter */}
      <path
        d="M 25 63 C 38 59 51 64 66 61 C 80 58 92 60 103 63 V 77 C 86 74 42 74 25 77 Z"
        fill="#4CC6C3"
      />
      {/* Mid ribbed water band (Tropical Teal) */}
      <path
        d="M 25 83 C 42 80 86 80 103 83 V 95 C 86 92 42 92 25 95 Z"
        fill="#0A8F9D"
      />
      {/* Deep Lagoon sculpted amphora base */}
      <path
        d="M 26 101 C 44 98 84 98 102 101 C 101 110 95 116 86 116 H 42 C 33 116 27 110 26 101 Z"
        fill="#063B4D"
      />
      {/* Sunlit mango oralit/electrolyte spark floating at shoulder */}
      <path
        d="M 96 24 C 98 31 102 35 109 37 C 102 39 98 43 96 50 C 94 43 90 39 83 37 C 90 35 94 31 96 24 Z"
        fill="#D98A3A"
      />
    </IconSvg>
  );
}

/** Triase Gejala P3K — "Denyut Teratai Nusantara": Twin separated lotus-heart wings + crisp white pulse wave + cool cradle. */
export function TeduhHeartPulseIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Left Coral Heat lotus-heart wing */}
      <path
        d="M 62 108 C 44 97 19 78 19 52 C 19 35 31 23 46 23 C 54 23 59 27 62 32 Z"
        fill="#C65A4B"
      />
      {/* Right Bougainvillea lotus-heart wing */}
      <path
        d="M 66 108 C 84 97 109 78 109 52 C 109 35 97 23 82 23 C 74 23 69 27 66 32 Z"
        fill="#B8227B"
      />
      {/* Bold sculpted solid white pulse crest floating cleanly across both wings */}
      <path
        d="M 27 61 H 43 L 52 43 C 53.5 40 57.5 40 59 43.5 L 69 75 L 77 56 C 78.5 53 82.5 53 84 56 L 87 61 H 101 C 101 66 98 68 94 68 H 83 L 80.5 63 L 72.5 84 C 71 88 66 88 64.5 84 L 55 54 L 49 66 C 47.5 68 45.5 68 43 68 H 34 C 30 68 27 66 27 61 Z"
        fill="#FFFFFF"
      />
      {/* Floating cool sanctuary cradle below + mango pulse spark above */}
      <path d="M 32 111 C 48 117 80 117 96 111 C 88 121 40 121 32 111 Z" fill="#0A8F9D" />
      <circle cx="64" cy="18" r="5" fill="#D98A3A" />
    </IconSvg>
  );
}

/** Darurat Heatstroke — "Lencana Siaga 8-Penjuru": 8-wedge radial bougainvillea burst + floating coral lotus-diamond + teardrop exclamation. */
export function TeduhEmergencyIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_8_ALERT.map((d, i) => (
        <path key={i} d={d} fill="#B8227B" />
      ))}
      {/* Inner curved lotus-diamond core */}
      <path
        d="M 64 26 C 75 37 91 53 102 64 C 91 75 75 91 64 102 C 53 91 37 75 26 64 C 37 53 53 37 64 26 Z"
        fill="#C65A4B"
      />
      {/* Sculpted teardrop exclamation */}
      <path d="M 64 74 C 60 66 58 55 58 47 A 6 6 0 0 1 70 47 C 70 55 68 66 64 74 Z" fill="#FFFFFF" />
      <circle cx="64" cy="84" r="5.5" fill="#FDE68A" />
    </IconSvg>
  );
}

/** RMSE Naif / GEV Ekstrem — "Gunungan Peringatan": Sculpted curved Gunungan Wayang silhouette + coral core + mango spark. */
export function TeduhAlertTriangleIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Upper radial warning crown */}
      <path d={arcWedge(64, 34, 18, 26, -54, -14)} fill="#C65A4B" />
      <path d={arcWedge(64, 34, 18, 26, 14, 54)} fill="#C65A4B" />
      {/* Outer sculpted curved Gunungan frame (Sunlit Mango) */}
      <path
        d="M 64 16 C 78 36 99 67 114 98 C 102 108 86 112 64 112 C 42 112 26 108 14 98 C 29 67 50 36 64 16 Z"
        fill="#D98A3A"
      />
      {/* Inner floating coral Gunungan flame */}
      <path
        d="M 64 31 C 74 48 90 73 100 94 C 90 101 78 104 64 104 C 50 104 38 101 28 94 C 38 73 54 48 64 31 Z"
        fill="#C65A4B"
      />
      {/* Sculpted white exclamation teardrop */}
      <path d="M 64 81 C 60.5 73 59 63 59 54 A 5 5 0 0 1 69 54 C 69 63 67.5 73 64 81 Z" fill="#FFFFFF" />
      <circle cx="64" cy="91" r="5" fill="#FFFFFF" />
      {/* Deep lagoon base ribbon */}
      <path d="M 32 115 C 48 112 80 112 96 115 C 90 120 79 122 64 122 C 49 122 38 120 32 115 Z" fill="#063B4D" />
    </IconSvg>
  );
}

/** Darurat 119/112 — "Panggilan Siaga": Sculpted crescent receiver + 3 concentric polar distress waves. */
export function TeduhPhoneEmergencyIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* 3 crisp concentric polar alert waves upper right */}
      <path d={arcWedge(72, 56, 16, 24, 12, 82)} fill="#D98A3A" />
      <path d={arcWedge(72, 56, 30, 38, 8, 86)} fill="#4CC6C3" />
      <path d={arcWedge(72, 56, 44, 52, 4, 90)} fill="#0A8F9D" />
      {/* Sculpted curved emergency handset (Bougainvillea + Coral tip) */}
      <path
        d="M 35 28 C 41 24 48 26 51 33 L 56 44 C 58 49 56 54 51 57 C 55 66 62 73 71 77 C 74 72 79 70 84 72 L 95 77 C 102 80 104 87 100 93 L 92 101 C 82 110 59 104 41 86 C 23 68 17 45 26 35 Z"
        fill="#B8227B"
      />
      <path
        d="M 36 42 C 33 52 38 66 49 77 C 60 88 74 93 84 90 C 75 99 57 94 45 81 C 33 69 28 51 36 42 Z"
        fill="#C65A4B"
      />
    </IconSvg>
  );
}

/* =========================== 4. PROFESSIONS, SOCIAL PROTECTION & ECONOMY =========================== */

/** Ojol / Kurir — "Skuter Tropis Nusantara": Sweeping aerodynamic teal wave-fairing + curved canopy cargo + seamless concentric wheels. */
export function TeduhBikeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sunlit mango headlamp radial beam wedges */}
      <path d={arcWedge(101, 46, 9, 21, 42, 74)} fill="#D98A3A" />
      <path d={arcWedge(101, 46, 9, 21, 82, 114)} fill="#C65A4B" />
      {/* Curved Nusantara canopy courier pack + sweeping lid */}
      <path d="M 14 40 C 24 33 41 33 52 40 C 49 44 43 45 33 45 C 23 45 17 44 14 40 Z" fill="#063B4D" />
      <path d="M 18 47 H 48 V 63 C 42 66 24 66 18 63 Z" fill="#6B8F3D" />
      {/* Sculpted aerodynamic scooter fairing wave (Tropical Teal) */}
      <path
        d="M 18 76 C 24 68 41 67 60 72 C 70 74 77 65 83 44 H 94 C 92 60 88 73 99 76 C 105 78 109 82 111 88 H 22 C 18 85 16 80 18 76 Z"
        fill="#0A8F9D"
      />
      {/* Deep lagoon handlebar crest + mango headlamp */}
      <path d="M 73 33 C 82 29 93 30 99 35 C 96 40 88 41 75 40 Z" fill="#063B4D" />
      <circle cx="98" cy="46" r="5.5" fill="#D98A3A" />
      {/* Seamless concentric ring-wheels (zero seam notch!) */}
      <path d={fullRing(35, 93, 9, 17.5)} fill="#063B4D" fillRule="evenodd" />
      <circle cx="35" cy="93" r="5" fill="#4CC6C3" />
      <path d={fullRing(93, 93, 9, 17.5)} fill="#063B4D" fillRule="evenodd" />
      <circle cx="93" cy="93" r="5" fill="#4CC6C3" />
      {/* Sweeping turquoise road wave */}
      <path d="M 14 115 C 44 112 84 112 114 115 C 107 121 21 121 14 115 Z" fill="#4CC6C3" />
    </IconSvg>
  );
}

/** Petani / Gapoktan — "Tunas & Terasering Nusantara": 4-wedge sun over sweeping twin tropical leaves & curved terraced hill. */
export function TeduhSproutIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_4_SUBTLE.map((d, i) => (
        <path key={i} d={d} fill={i === 1 || i === 2 ? "#C65A4B" : "#D98A3A"} />
      ))}
      {/* Sculpted tapered stem */}
      <path d="M 61 54 C 63 52 65 52 67 54 L 68 96 H 60 Z" fill="#063B4D" />
      {/* Sweeping left canopy leaf */}
      <path
        d="M 59 76 C 32 76 17 59 14 36 C 37 38 53 51 59 76 Z"
        fill="#6B8F3D"
      />
      {/* Sweeping right tropical teal leaf */}
      <path
        d="M 69 80 C 96 80 111 63 114 40 C 91 42 75 55 69 80 Z"
        fill="#0A8F9D"
      />
      {/* Curved Nusantara rice-terrace hill arches */}
      <path d="M 18 102 C 39 93 89 93 110 102 C 102 110 86 112 64 112 C 42 112 26 110 18 102 Z" fill="#D98A3A" />
      <path d="M 32 115 C 48 110 80 110 96 115 C 88 121 40 121 32 115 Z" fill="#4CC6C3" />
    </IconSvg>
  );
}

/** Iuran BPU / Proteksi Sosial — "Perisai Payung Nusantara": Sweeping Payung crest crowning twin separated shield-wings & crisp white check wing. */
export function TeduhShieldCheckIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sunlit apex jewel */}
      <circle cx="64" cy="11" r="4.5" fill="#D98A3A" />
      {/* Iconic Payung Nusantara protective crown arch */}
      <path
        d="M 16 36 C 33 32 49 24 64 14 C 79 24 95 32 112 36 C 107 42 100 44 92 43 C 81 41 72 36 64 29 C 56 36 47 41 36 43 C 28 44 21 42 16 36 Z"
        fill="#063B4D"
      />
      {/* Clean symmetrical Canopy Leaf left shield-wing */}
      <path
        d="M 24 48 C 37 47 49 43 61.5 37 V 117 C 39 107 24 89 24 66 Z"
        fill="#6B8F3D"
      />
      {/* Clean symmetrical Tropical Teal right shield-wing */}
      <path
        d="M 104 48 C 91 47 79 43 66.5 37 V 117 C 89 107 104 89 104 66 Z"
        fill="#0A8F9D"
      />
      {/* Crisp sculpted white verification wing floating over center */}
      <path
        d="M 41 72 L 49 64 L 60 75 L 82 53 L 90 61 L 60 91 Z"
        fill="#FFFFFF"
      />
    </IconSvg>
  );
}

/** Batas Kewenangan / Audit — "Perisai Siaga Nusantara": Payung crown + twin golden-mango & coral shield wings + crisp white alert teardrop. */
export function TeduhShieldAlertIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <circle cx="64" cy="11" r="4.5" fill="#C65A4B" />
      <path
        d="M 16 36 C 33 32 49 24 64 14 C 79 24 95 32 112 36 C 107 42 100 44 92 43 C 81 41 72 36 64 29 C 56 36 47 41 36 43 C 28 44 21 42 16 36 Z"
        fill="#063B4D"
      />
      <path
        d="M 24 48 C 37 47 49 43 61.5 37 V 117 C 39 107 24 89 24 66 Z"
        fill="#D98A3A"
      />
      <path
        d="M 104 48 C 91 47 79 43 66.5 37 V 117 C 89 107 104 89 104 66 Z"
        fill="#C65A4B"
      />
      <path d="M 64 82 C 60 73 58.5 62 58.5 54 A 5.5 5.5 0 0 1 69.5 54 C 69.5 62 68 73 64 82 Z" fill="#FFFFFF" />
      <circle cx="64" cy="94" r="5.5" fill="#FFFFFF" />
    </IconSvg>
  );
}

/** Erosi Upah / Ekonomi — "Pundi & Surya Rupiah": Sunburst coin crown + sweeping curved Nusantara wallet + bougainvillea clasp jewel. */
export function TeduhWalletIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* 3 mini sunburst rays above golden coin */}
      {CROWN_3_COIN.map((d, i) => (
        <path key={i} d={d} fill="#C65A4B" />
      ))}
      <circle cx="76" cy="46" r="15.5" fill="#D98A3A" />
      <circle cx="76" cy="46" r="7" fill="#FDE68A" />
      {/* Sweeping teal upper flap curve */}
      <path
        d="M 20 53 C 38 46 66 46 96 52 C 92 59 80 61 58 60 C 40 59 27 59 20 53 Z"
        fill="#0A8F9D"
      />
      {/* Sculpted curved Deep Lagoon wallet shell (with soft organic contour) */}
      <path
        d="M 16 64 C 34 61 78 61 102 64 C 104 66 105 69 105 72 H 84 C 75 72 68 79 68 88 C 68 97 75 104 84 104 H 105 C 104 111 98 115 88 116 C 66 118 42 118 24 115 C 18 114 15 109 15 102 V 70 C 15 67 15.5 65 16 64 Z"
        fill="#063B4D"
      />
      {/* Bougainvillea jewel clasp + seafoam pearl */}
      <path
        d="M 84 77 H 112 C 115 77 116 80 116 88 C 116 96 115 99 112 99 H 84 C 78 99 73 94 73 88 C 73 82 78 77 84 77 Z"
        fill="#B8227B"
      />
      <circle cx="86" cy="88" r="6" fill="#A6E3E0" />
    </IconSvg>
  );
}

/** Erosi Upah Tim / Pekerja Informal — "Gotong Royong Tiga": Sweeping turquoise shelter arch over 3 cleanly separated Nusantara figures. */
export function TeduhUsersIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Protective sweeping shelter arch overhead */}
      <path
        d="M 20 34 C 36 25 51 19 64 14 C 77 19 92 25 108 34 C 102 38 95 39 87 37 C 78 35 71 31 64 26 C 57 31 50 35 41 37 C 33 39 26 38 20 34 Z"
        fill="#4CC6C3"
      />
      {/* Left peer (Tropical Teal) */}
      <circle cx="32" cy="56" r="11" fill="#0A8F9D" />
      <path d="M 12 104 C 13 84 21 73 34 73 C 39 73 43 75 46 78 C 40 86 38 96 38 106 C 27 107 18 106 12 104 Z" fill="#0A8F9D" />
      {/* Right peer (Canopy Leaf) */}
      <circle cx="96" cy="56" r="11" fill="#6B8F3D" />
      <path d="M 116 104 C 115 84 107 73 94 73 C 89 73 85 75 82 78 C 88 86 90 96 90 106 C 101 107 110 106 116 104 Z" fill="#6B8F3D" />
      {/* Center lead worker (Sunlit Mango orb + Deep Lagoon sweeping shoulders) */}
      <circle cx="64" cy="48" r="13.5" fill="#D98A3A" />
      <path
        d="M 41 111 C 42 86 50 71 64 71 C 78 71 86 86 87 111 C 75 115 53 115 41 111 Z"
        fill="#063B4D"
      />
    </IconSvg>
  );
}

/** Total / Tahun BPU & CSR SERTAKAN — "Hati Gotong Royong": Twin interlocking leaf-wings forming a Nusantara solidarity heart + mango sun pearl. */
export function TeduhHandshakeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Crowned sunlit solidarity pearl */}
      <circle cx="64" cy="24" r="9.5" fill="#D98A3A" />
      <path d={arcWedge(64, 26, 15, 22, -55, -16)} fill="#C65A4B" />
      <path d={arcWedge(64, 26, 15, 22, 16, 55)} fill="#C65A4B" />
      {/* Left embracing Tropical Teal wing */}
      <path
        d="M 61 112 C 38 99 16 78 16 53 C 16 37 28 27 42 29 C 52 31 58 39 61 48 C 52 46 43 51 43 61 C 43 74 52 84 61 92 Z"
        fill="#0A8F9D"
      />
      {/* Right embracing Canopy Leaf wing */}
      <path
        d="M 67 112 C 90 99 112 78 112 53 C 112 37 100 27 86 29 C 76 31 70 39 67 48 C 76 46 85 51 85 61 C 85 74 76 84 67 92 Z"
        fill="#6B8F3D"
      />
      {/* Inner clasped turquoise droplet */}
      <path
        d="M 64 56 C 64 56 76 68 76 76 C 76 82.6 70.6 88 64 88 C 57.4 88 52 82.6 52 76 C 52 68 64 56 64 56 Z"
        fill="#4CC6C3"
      />
      {/* Deep lagoon solidarity anchor */}
      <path d="M 42 114 C 52 119 76 119 86 114 C 77 123 51 123 42 114 Z" fill="#063B4D" />
    </IconSvg>
  );
}

/** Rasio Hemat / Kewenangan — "Neraca Keadilan Iklim": Pendopo-curved balance arch + coral & canopy crescent bowls. */
export function TeduhScaleIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Apex sunlit jewel */}
      <circle cx="64" cy="24" r="9" fill="#D98A3A" />
      {/* Sweeping Pendopo-curved balance beam */}
      <path
        d="M 18 46 C 35 42 50 36 64 31 C 78 36 93 42 110 46 C 106 51 99 52 91 51 C 81 49 72 46 64 42 C 56 46 47 49 37 51 C 29 52 22 51 18 46 Z"
        fill="#0A8F9D"
      />
      {/* Sculpted tapered central pillar + base arch */}
      <path d="M 60 47 H 68 L 71 104 H 57 Z" fill="#063B4D" />
      <path d="M 32 108 C 48 104 80 104 96 108 C 91 115 79 117 64 117 C 49 117 37 115 32 108 Z" fill="#063B4D" />
      {/* Left suspended Coral Heat crescent bowl */}
      <path d="M 30 55 L 22 72 H 38 Z" fill="#F6B7B4" />
      <path d="M 12 75 H 48 C 47 88 39 95 30 95 C 21 95 13 88 12 75 Z" fill="#C65A4B" />
      {/* Right suspended Canopy Leaf crescent bowl */}
      <path d="M 98 51 L 90 66 H 106 Z" fill="#A6E3E0" />
      <path d="M 80 69 H 116 C 115 82 107 89 98 89 C 89 89 81 82 80 69 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/* =========================== 5. MAPS, DATA SCIENCE & ACTIONS =========================== */

/** Peta 38 Prov — "Layar Peta Nusantara": 3 undulating wave-folded panels with crisp vertical gutters + coral hotspot jewel. */
export function TeduhMapIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Left undulating panel */}
      <path d="M 14 34 C 24 29 33 25 43 22 V 98 C 33 101 24 105 14 110 Z" fill="#0A8F9D" />
      {/* Center undulating panel (separated by clean gutter) */}
      <path d="M 49 22 C 59 26 69 30 79 34 V 110 C 69 106 59 102 49 98 Z" fill="#4CC6C3" />
      {/* Right undulating panel */}
      <path d="M 85 34 C 95 29 104 25 114 22 V 98 C 104 101 95 105 85 110 Z" fill="#063B4D" />
      {/* Floating hotspot droplet pin over Nusantara */}
      <path
        d="M 64 36 C 73 36 80 43 80 52 C 80 63 64 78 64 78 C 64 78 48 63 48 52 C 48 43 55 36 64 36 Z"
        fill="#C65A4B"
      />
      <circle cx="64" cy="52" r="6.5" fill="#FDE68A" />
      {/* Subtle island curve accent */}
      <path d="M 21 72 C 27 67 34 68 38 73 C 33 77 25 77 21 72 Z" fill="#6B8F3D" />
      <path d="M 91 66 C 98 62 104 64 108 69 C 102 73 95 72 91 66 Z" fill="#A6E3E0" />
    </IconSvg>
  );
}

/** Lokasi Provinsi/Kota — "Loka Nusantara": Split-wing sculptural pin + sunlit core + twin turquoise ripple arcs. */
export function TeduhMapPinIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Left Tropical Teal sculpted pin wing */}
      <path
        d="M 61 14 C 41 15 26 31 26 51 C 26 73 48 95 61 107 V 68 C 52 67 45 59 45 50 C 45 41 52 33 61 32 Z"
        fill="#0A8F9D"
      />
      {/* Right Deep Lagoon sculpted pin wing */}
      <path
        d="M 67 14 C 87 15 102 31 102 51 C 102 73 80 95 67 107 V 68 C 76 67 83 59 83 50 C 83 41 76 33 67 32 Z"
        fill="#063B4D"
      />
      {/* Sunlit Mango location jewel */}
      <circle cx="64" cy="50" r="12" fill="#D98A3A" />
      <circle cx="64" cy="50" r="5" fill="#FDE68A" />
      {/* Curved turquoise water ripple base */}
      <path d="M 28 112 C 44 107 84 107 100 112 C 92 119 36 119 28 112 Z" fill="#4CC6C3" />
    </IconSvg>
  );
}

/** GPS Saya — "Bidik Satelit": 4 segmented polar quadrants + 4 tapered deep-lagoon needles + glowing mango pearl. */
export function TeduhGpsIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_4_GPS.map((d, i) => (
        <path key={i} d={d} fill={i % 2 === 0 ? "#0A8F9D" : "#4CC6C3"} />
      ))}
      {/* 4 tapered cardinal pointers */}
      <path d="M 64 10 L 69 30 H 59 Z" fill="#063B4D" />
      <path d="M 64 118 L 59 98 H 69 Z" fill="#063B4D" />
      <path d="M 10 64 L 30 59 V 69 Z" fill="#063B4D" />
      <path d="M 118 64 L 98 69 V 59 Z" fill="#063B4D" />
      {/* Glowing center jewel */}
      <circle cx="64" cy="64" r="16" fill="#A6E3E0" />
      <circle cx="64" cy="64" r="8.5" fill="#D98A3A" />
    </IconSvg>
  );
}

/** 4 Klaster GMM — "Lapisan Tipologi": 3 floating sculpted Payung-curved diamonds stacked with generous gutters. */
export function TeduhLayersIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Top peak lotus-diamond (Bougainvillea + Sunlit Mango jewel) */}
      <path
        d="M 64 16 C 79 25 96 32 112 38 C 96 44 79 51 64 60 C 49 51 32 44 16 38 C 32 32 49 25 64 16 Z"
        fill="#D98A3A"
      />
      <path
        d="M 64 26 C 73 31 82 35 90 38 C 82 41 73 45 64 50 C 55 45 46 41 38 38 C 46 35 55 31 64 26 Z"
        fill="#B8227B"
      />
      {/* Middle sweeping teal wave-wing */}
      <path
        d="M 16 64 C 33 70 49 77 64 86 C 79 77 95 70 112 64 C 107 71 98 76 86 81 C 77 85 70 89 64 93 C 58 89 51 85 42 81 C 30 76 21 71 16 64 Z"
        fill="#0A8F9D"
      />
      {/* Bottom sweeping deep-lagoon foundation wing */}
      <path
        d="M 16 88 C 33 94 49 101 64 110 C 79 101 95 94 112 88 C 107 95 98 100 86 105 C 77 109 70 113 64 117 C 58 113 51 109 42 105 C 30 100 21 95 16 88 Z"
        fill="#063B4D"
      />
    </IconSvg>
  );
}

/** Sampel Validasi — "Lumbung Data 42 Tahun": 3 floating curved crescent tiers crowned by a seafoam dome & mango jewel. */
export function TeduhDatabaseIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Crown oval canopy */}
      <ellipse cx="64" cy="30" rx="40" ry="13" fill="#A6E3E0" />
      <ellipse cx="64" cy="30" rx="18" ry="5.5" fill="#4CC6C3" />
      {/* Tier 1 (Turquoise) */}
      <path
        d="M 24 41 C 38 48 90 48 104 41 V 58 C 90 65 38 65 24 58 Z"
        fill="#4CC6C3"
      />
      {/* Tier 2 (Tropical Teal) separated by crisp gutter */}
      <path
        d="M 24 66 C 38 73 90 73 104 66 V 83 C 90 90 38 90 24 83 Z"
        fill="#0A8F9D"
      />
      {/* Tier 3 (Deep Lagoon) */}
      <path
        d="M 24 91 C 38 98 90 98 104 91 V 106 C 90 115 38 115 24 106 Z"
        fill="#063B4D"
      />
      {/* Glowing data jewels */}
      <circle cx="42" cy="77" r="4.2" fill="#D98A3A" />
      <circle cx="42" cy="102" r="4.2" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** Korelasi / WLF — "Gelombang Biometeorologi": Twin upper & lower horizon arches framing a sculpted pulse wave & peak jewels. */
export function TeduhActivityIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Upper & lower sweeping telemetry horizon arcs */}
      <path d="M 18 32 C 42 18 86 18 110 32 C 98 37 84 35 64 35 C 44 35 30 37 18 32 Z" fill="#063B4D" />
      <path d="M 18 96 C 42 110 86 110 110 96 C 98 91 84 93 64 93 C 44 93 30 91 18 96 Z" fill="#0A8F9D" />
      {/* Sculpted bold solid heartbeat / correlation ribbon (zero stroke!) */}
      <path
        d="M 14 64 H 37 L 49 38 C 51 34 56 34 58 38 L 71 76 L 80 54 C 82 50 87 50 89 54 L 94 64 H 114 C 114 68 111 71 107 71 H 90 L 85 62 L 75 88 C 73 92 67 92 65 88 L 53 51 L 44 68 C 42 71 39 71 36 71 H 21 C 17 71 14 68 14 64 Z"
        fill="#4CC6C3"
      />
      {/* Peak anomaly jewels */}
      <circle cx="53.5" cy="36" r="7" fill="#D98A3A" />
      <circle cx="70.5" cy="91" r="7" fill="#B8227B" />
    </IconSvg>
  );
}

/** Tren 42 Thn / Radar CMIP6 — "Eskalasi Iklim": 4 rising tapered petal bars beneath a sweeping lagoon escalation wing & coral tip. */
export function TeduhTrendUpIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* 4 tapered sculptural rising bars */}
      <path d="M 18 92 C 18 88 22 85 27 85 C 32 85 36 88 36 92 V 112 H 18 Z" fill="#A6E3E0" />
      <path d="M 42 74 C 42 70 46 67 51 67 C 56 67 60 70 60 74 V 112 H 42 Z" fill="#4CC6C3" />
      <path d="M 66 56 C 66 52 70 49 75 49 C 80 49 84 52 84 56 V 112 H 66 Z" fill="#D98A3A" />
      <path d="M 90 38 C 90 34 94 31 99 31 C 104 31 108 34 108 38 V 112 H 90 Z" fill="#B8227B" />
      {/* Sweeping curved escalation ribbon */}
      <path
        d="M 16 74 C 38 69 64 53 91 25 L 98 31 C 70 61 42 78 19 82 C 15 82 14 76 16 74 Z"
        fill="#063B4D"
      />
      {/* Coral arrowhead petal */}
      <path d="M 110 14 L 84 19 L 103 39 Z" fill="#C65A4B" />
    </IconSvg>
  );
}

/** Erosi Teredam — "Pilar Produktivitas": 3 rising sculpted columns crowned by a floating canopy-mango horizon wave. */
export function TeduhChartBarIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Floating golden-coral recovery wave */}
      <path
        d="M 18 48 C 36 44 54 34 70 22 C 82 19 96 19 109 22 C 98 28 84 31 72 34 C 56 44 38 53 20 55 Z"
        fill="#D98A3A"
      />
      <circle cx="106" cy="22" r="6.5" fill="#C65A4B" />
      {/* 3 curved-cap sculptural bars */}
      <path d="M 18 72 C 18 66 23 62 30 62 C 37 62 42 66 42 72 V 108 H 18 Z" fill="#0A8F9D" />
      <path d="M 52 54 C 52 48 57 44 64 44 C 71 44 76 48 76 54 V 108 H 52 Z" fill="#6B8F3D" />
      <path d="M 86 38 C 86 32 91 28 98 28 C 105 28 110 32 110 38 V 108 H 86 Z" fill="#063B4D" />
      {/* Sweeping base arch */}
      <path d="M 14 113 C 42 110 86 110 114 113 C 108 119 20 119 14 113 Z" fill="#4CC6C3" />
    </IconSvg>
  );
}

/** Cakupan BPU — "Proporsi Proteksi": Precision segmented polar ring framing floating mango & bougainvillea percentage pearls. */
export function TeduhPercentIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      <path d={arcWedge(64, 64, 42, 54, 4, 114)} fill="#6B8F3D" />
      <path d={arcWedge(64, 64, 42, 54, 124, 234)} fill="#0A8F9D" />
      <path d={arcWedge(64, 64, 42, 54, 244, 354)} fill="#4CC6C3" />
      {/* Sculpted diagonal slash ribbon */}
      <path
        d="M 81 40 C 84 38 88 41 87 45 L 47 88 C 44 90 40 87 41 83 Z"
        fill="#063B4D"
      />
      {/* Twin sculptural percentage jewels */}
      <circle cx="48" cy="48" r="10.5" fill="#D98A3A" />
      <circle cx="80" cy="80" r="10.5" fill="#B8227B" />
    </IconSvg>
  );
}

/** Nasional 38 Prov — "Bola Nusantara": Segmented lagoon ocean sphere embracing stylized Nusantara archipelago islands. */
export function TeduhGlobeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Segmented outer ocean meridian ring */}
      <path d={arcWedge(64, 64, 46, 54, -75, 75)} fill="#063B4D" />
      <path d={arcWedge(64, 64, 46, 54, 105, 255)} fill="#063B4D" />
      {/* Luminous tropical sea sphere */}
      <circle cx="64" cy="64" r="41" fill="#0A8F9D" />
      <path d="M 28 50 C 48 40 80 40 100 50 C 86 32 42 32 28 50 Z" fill="#4CC6C3" opacity="0.65" />
      {/* Stylized Nusantara Archipelago (Sumatra, Kalimantan, Jawa, Sulawesi, Papua in Canopy Leaf!) */}
      <path d="M 30 56 C 36 52 44 57 47 64 C 42 68 34 64 30 56 Z" fill="#6B8F3D" />
      <path d="M 52 49 C 60 44 69 47 71 56 C 65 62 56 61 52 49 Z" fill="#6B8F3D" />
      <path d="M 46 72 C 56 71 67 72 75 76 C 67 80 54 79 46 72 Z" fill="#A6E3E0" />
      <path d="M 75 56 C 81 52 85 57 83 64 C 78 65 74 62 75 56 Z" fill="#6B8F3D" />
      <path d="M 85 65 C 93 61 101 64 103 71 C 96 76 89 74 85 65 Z" fill="#6B8F3D" />
      {/* Equatorial sunlit accent dot */}
      <circle cx="64" cy="87" r="4.5" fill="#D98A3A" />
    </IconSvg>
  );
}

/** Simulator / Sandbox — "Tuas Kendali Adaptasi": 3 tapered wave rails + floating double-ring sculptural knobs. */
export function TeduhSlidersIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Row 1 (Teal) */}
      <path d="M 16 32 C 38 29 90 29 112 32 C 112 36 108 38 102 38 H 26 C 20 38 16 36 16 32 Z" fill="#A6E3E0" />
      <path d="M 16 32 C 28 30 42 30 52 31 V 38 H 24 C 19 38 16 36 16 32 Z" fill="#0A8F9D" />
      <circle cx="56" cy="34" r="12" fill="#063B4D" />
      <circle cx="56" cy="34" r="5" fill="#4CC6C3" />
      {/* Row 2 (Canopy + Mango) */}
      <path d="M 16 64 C 38 61 90 61 112 64 C 112 68 108 70 102 70 H 26 C 20 70 16 68 16 64 Z" fill="#A6E3E0" />
      <path d="M 16 64 C 38 62 64 62 82 63 V 70 H 24 C 19 70 16 68 16 64 Z" fill="#6B8F3D" />
      <circle cx="84" cy="65" r="12" fill="#D98A3A" />
      <circle cx="84" cy="65" r="5" fill="#FDE68A" />
      {/* Row 3 (Bougainvillea) */}
      <path d="M 16 96 C 38 93 90 93 112 96 C 112 100 108 102 102 102 H 26 C 20 102 16 100 16 96 Z" fill="#F6B7B4" />
      <path d="M 16 96 C 24 94 34 94 42 95 V 102 H 24 C 19 102 16 100 16 96 Z" fill="#B8227B" />
      <circle cx="44" cy="97" r="12" fill="#B8227B" />
      <circle cx="44" cy="97" r="5" fill="#FFFFFF" />
    </IconSvg>
  );
}

/** Policy Brief PDF — "Naskah Kebijakan Nusantara": Sweeping Pendopo header arch + deep-lagoon folio + folded turquoise wing + canopy seal. */
export function TeduhDocumentIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sweeping miniature Pendopo header arch */}
      <path
        d="M 16 30 C 34 25 50 19 64 12 C 78 19 94 25 112 30 C 107 35 100 37 92 36 C 81 34 72 31 64 26 C 56 31 47 34 36 36 C 28 37 21 35 16 30 Z"
        fill="#0A8F9D"
      />
      {/* Main folio body */}
      <path
        d="M 24 41 H 74 V 57 C 74 61 78 65 82 65 H 104 V 104 C 104 111 98 116 91 116 H 37 C 30 116 24 111 24 104 V 41 Z"
        fill="#063B4D"
      />
      {/* Floating separated corner fold wing */}
      <path d="M 80 41 L 104 61 H 84 C 81 61 80 60 80 57 Z" fill="#4CC6C3" />
      {/* Tapered editorial text ribbons */}
      <path d="M 36 56 C 48 54 66 54 74 56 C 74 61 70 62 64 62 H 44 C 38 62 36 61 36 56 Z" fill="#A6E3E0" />
      <path d="M 36 72 C 48 70 72 70 84 72 C 84 77 80 78 72 78 H 44 C 38 78 36 77 36 72 Z" fill="#4CC6C3" />
      <path d="M 36 88 C 44 86 56 86 64 88 C 64 93 60 94 54 94 H 44 C 38 94 36 93 36 88 Z" fill="#D98A3A" />
      {/* Canopy official seal jewel */}
      <circle cx="84" cy="95" r="11.5" fill="#6B8F3D" />
      <circle cx="84" cy="95" r="4.8" fill="#A6E3E0" />
    </IconSvg>
  );
}

/** Briefing K3 / Apel — "Papan Apel Nusantara": Sweeping golden-mango Payung clip arch + deep-lagoon board + canopy leaf-check. */
export function TeduhClipboardIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sweeping sunlit-mango Payung clip crown */}
      <path
        d="M 32 28 C 44 23 55 17 64 11 C 73 17 84 23 96 28 C 92 33 85 35 77 34 C 71 33 67 30 64 27 C 61 30 57 33 51 34 C 43 35 36 33 32 28 Z"
        fill="#D98A3A"
      />
      {/* Sculpted deep-lagoon clipboard shell */}
      <path
        d="M 28 34 H 37 C 40 39 48 41 64 41 C 80 41 88 39 91 34 H 100 C 106 34 110 39 110 45 V 104 C 110 111 104 116 97 116 H 31 C 24 116 18 111 18 104 V 45 C 18 39 22 34 28 34 Z"
        fill="#063B4D"
      />
      {/* Luminous inner briefing sheet */}
      <path
        d="M 32 49 H 96 V 98 C 96 102 93 105 89 105 H 39 C 35 105 32 102 32 98 Z"
        fill="#ECF5F4"
      />
      {/* Solid sculpted canopy check wing */}
      <path d="M 44 71 L 51 64 L 60 73 L 79 54 L 86 61 L 60 87 Z" fill="#6B8F3D" />
      {/* Teal action ribbon */}
      <path d="M 44 92 C 54 90 74 90 84 92 C 84 96 80 97 74 97 H 54 C 48 97 44 96 44 92 Z" fill="#0A8F9D" />
    </IconSvg>
  );
}

/** Studio WA — "Gema Siaran Komunitas": Sculpted organic speech-leaf + 3 polar broadcast arcs + glowing mango beacon. */
export function TeduhBroadcastIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Upper-right coral & mango broadcast arcs */}
      <path d={arcWedge(90, 36, 15, 22, 6, 42)} fill="#D98A3A" />
      <path d={arcWedge(90, 36, 15, 22, 50, 86)} fill="#D98A3A" />
      <path d={arcWedge(90, 36, 26, 33, 4, 88)} fill="#C65A4B" />
      {/* Sculpted curved canopy-green speech petal */}
      <path
        d="M 28 29 C 48 25 70 25 84 31 C 96 36 102 44 102 56 V 73 C 102 86 93 96 79 96 H 50 L 22 114 V 94 C 17 89 15 82 15 73 V 51 C 15 39 20 31 28 29 Z"
        fill="#6B8F3D"
      />
      {/* Inner curved tropical-teal wave inset */}
      <path
        d="M 24 58 C 44 50 72 62 94 54 V 73 C 94 82 88 88 79 88 H 47 L 30 99 V 86 C 26 83 24 79 24 73 Z"
        fill="#0A8F9D"
      />
      {/* Crisp message ribbons */}
      <path d="M 31 46 C 44 44 68 44 80 46 C 80 51 76 52 68 52 H 43 C 35 52 31 51 31 46 Z" fill="#FFFFFF" />
      <path d="M 31 66 C 41 64 57 64 67 66 C 67 71 63 72 55 72 H 43 C 35 72 31 71 31 66 Z" fill="#A6E3E0" />
      <circle cx="80" cy="69" r="7" fill="#D98A3A" />
    </IconSvg>
  );
}

/** Kirim ke WA — "Jejaring Komunitas": Twin curved lagoon bridges connecting 3 ring-framed jewel nodes. */
export function TeduhShareIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sculpted curved connecting ribbons (separated cleanly from nodes!) */}
      <path d="M 48 53 C 58 45 68 39 78 35 L 82 44 C 72 48 63 54 54 61 Z" fill="#063B4D" />
      <path d="M 54 67 C 63 74 72 80 82 84 L 78 93 C 68 89 58 83 48 75 Z" fill="#063B4D" />
      {/* Origin Tropical Teal jewel */}
      <circle cx="32" cy="64" r="17" fill="#0A8F9D" />
      <circle cx="32" cy="64" r="7" fill="#A6E3E0" />
      {/* Upper Canopy Leaf target */}
      <circle cx="94" cy="30" r="16" fill="#6B8F3D" />
      <circle cx="94" cy="30" r="6.5" fill="#ECF5F4" />
      {/* Lower Sunlit Mango target */}
      <circle cx="94" cy="98" r="16" fill="#D98A3A" />
      <circle cx="94" cy="98" r="6.5" fill="#FDE68A" />
    </IconSvg>
  );
}

/** Unduh CSV/PNG — "Arsip Data Nusantara": Descending turquoise droplet-arrow into a sweeping crescent cradle + twin canopy leaves. */
export function TeduhDownloadIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Sculpted descending arrow shaft (Teal) */}
      <path d="M 56 22 C 56 17 60 14 64 14 C 68 14 72 17 72 22 V 56 H 56 Z" fill="#0A8F9D" />
      {/* Curved wing arrowhead (Turquoise) */}
      <path
        d="M 34 54 C 46 57 56 60 64 60 C 72 60 82 57 94 54 C 84 69 73 82 64 90 C 55 82 44 69 34 54 Z"
        fill="#4CC6C3"
      />
      {/* Sweeping Deep Lagoon Nusantara receiving cradle */}
      <path
        d="M 14 91 C 32 97 50 100 64 100 C 78 100 96 97 114 91 C 110 104 96 112 64 112 C 32 112 18 104 14 91 Z"
        fill="#063B4D"
      />
      {/* Twin subtle canopy base accents */}
      <path d="M 34 114 C 48 117 80 117 94 114 C 86 121 42 121 34 114 Z" fill="#6B8F3D" />
    </IconSvg>
  );
}

/** RMSE Terkalibrasi / Claims — "Segel Terverifikasi Nusantara": 6-petal polar sun-rosette + canopy shield core + sculpted check wing. */
export function TeduhCheckBadgeIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {CROWN_6_SEAL.map((d, i) => (
        <path key={i} d={d} fill={i % 2 === 0 ? "#0A8F9D" : "#4CC6C3"} />
      ))}
      {/* Inner canopy seal disc */}
      <circle cx="64" cy="64" r="35" fill="#6B8F3D" />
      {/* Sculpted crisp white verification wing */}
      <path d="M 43 65 L 51 57 L 60 66 L 80 46 L 88 54 L 60 82 Z" fill="#FFFFFF" />
    </IconSvg>
  );
}

/** Closed-Loop Synergy — "Cakra Sinergi 4 Peran": 4 razor-sharp tangent polar arc-arrows in the 4 exact Teduh Role colors! */
export function TeduhCycleIcon({ className }: TeduhIconProps) {
  return (
    <IconSvg className={className}>
      {/* Role 1 Kebijakan (Tropical Teal, top-right) */}
      <path d={arcArrow(64, 64, 34, 46, 10, 66)} fill="#0A8F9D" />
      {/* Role 2 Koordinator (Canopy Leaf, bottom-right) */}
      <path d={arcArrow(64, 64, 34, 46, 100, 156)} fill="#6B8F3D" />
      {/* Role 3 Pekerja (Sunlit Mango, bottom-left) */}
      <path d={arcArrow(64, 64, 34, 46, 190, 246)} fill="#D98A3A" />
      {/* Role 4 Lab Sains (Bougainvillea, top-left) */}
      <path d={arcArrow(64, 64, 34, 46, 280, 336)} fill="#B8227B" />
      {/* Shared WBGT Science core pearl */}
      <circle cx="64" cy="64" r="15" fill="#063B4D" />
      <circle cx="64" cy="64" r="6.5" fill="#4CC6C3" />
    </IconSvg>
  );
}
