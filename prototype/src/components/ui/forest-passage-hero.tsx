import { useEffect, useId, useRef, useState, type RefObject } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  TeduhFlaskIcon,
  TeduhHardHatIcon,
  TeduhLandmarkIcon,
  TeduhShieldCheckIcon,
  TeduhSunWorkerIcon,
  TeduhThermometerSunIcon,
} from "@/components/ui/teduh-icons";
import { TeduhBrandLockup } from "@/components/ui/tropical-brand";
import type { TeduhRole } from "@/types/teduh";

/* Pinned 3D WebGL depth-map hero engineered for Teduh ("Dari Terik ke Teduh"):
   - 1440x2560 heightfield-raymarched Indonesian tropical aerial + pixel-exact depth map
   - 8-step WebGL parallax occlusion shader + scroll-linked thermal heat shimmer (ground-only)
     and dynamic midday-heat -> cool-sanctuary color grading
   - 5 editorial storytelling beats (Instrument Serif Regular + Italic accents, Plus Jakarta Sans,
     JetBrains Mono tabular telemetry) backed 100% by CLAIMS_REGISTER_CC1.md
   - Interactive live Thermal Contrast HUD (Termometer Kering vs WBGT Riil) & clickable Beat Stepper */

const NIGHT = "#0b0d0a";
const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface HeroSceneConfig {
  src: string;
  depth: string;
  alt: string;
  ratio: number;
  focus: { u: number; v: number };
}

export interface HeadlineSegment {
  text: string;
  italic?: boolean;
  accent?: "amber" | "mint";
}

export interface ThermalBeat {
  id: string;
  place: string;
  timeLabel: string;
  dryTempC: number;
  wbgtC: number;
  statusTag: string;
  statusTone: "safe" | "caution" | "danger" | "stop" | "sanctuary";
  from: number;
  lines: HeadlineSegment[][];
  subcopy: string;
  proofBadge: string;
}

export interface ForestPassageHeroProps {
  scene?: HeroSceneConfig;
  beats?: ThermalBeat[];
  ctaLabel?: string;
  ctaHref?: string;
  selectedProv?: string;
  onSelectRole?: (role: Exclude<TeduhRole, "hub">) => void;
  onJumpToEcosystem?: () => void;
}

const DEFAULT_SCENE: HeroSceneConfig = {
  src: "/assets/hero/teduh-aerial.webp",
  depth: "/assets/hero/teduh-aerial-depth.webp",
  alt: "Foto udara 3D koridor jalan tropis Indonesia dan permukiman genteng merah terik yang meluncur melewati sawah terasering, sungai, pohon kelapa, menuju kanopi beringin rindang dan pendopo Joglo teduh",
  ratio: 1440 / 2560,
  focus: { u: 0.49, v: 0.17 },
};

const TRAVEL = { wide: 1.65, tall: 1.95 };

const CAMERA = {
  at: [0, 0.25, 0.5, 0.76, 0.94, 1],
  fx: [0.52, 0.48, 0.51, 0.525, 0.495, 0.495],
  fy: [1, 0.72, 0.45, 0.19, 0.015, 0],
  zoom: [1, 1.035, 1.06, 1.09, 1.12, 1.12],
};

// Enhanced 3D parallax budget calibrated for our true 3D ray-marched heightfield
const DEPTH = {
  gain: 4.3,
  slope: 0.55,
  maxOffset: 0.046,
  lead: 0.115,
  leadMax: 0.038,
  sway: 0.0085,
  swayPeriod: 8.5,
  pointer: 32,
  landFrom: 0.76,
  landZoom: 0.24,
  landBoost: 0.42,
  landPush: 0.04,
  landPitch: (6.2 * Math.PI) / 180,
  maxPixels: 4_600_000,
};

const DEFAULT_BEATS: ThermalBeat[] = [
  {
    id: "ilusi",
    place: "08:00 WIB · ILUSI NORMAL",
    timeLabel: "08:00",
    dryTempC: 32.0,
    wbgtC: 26.4,
    statusTag: "TERLIHAT WAJAR",
    statusTone: "safe",
    from: 0,
    lines: [
      [{ text: "Termometer menunjuk 32°C." }],
      [
        { text: "Pagi tampak " },
        { text: "biasa saja.", italic: true, accent: "amber" },
      ],
    ],
    subcopy:
      "Di bawah langit cerah tropis, kelembapan tinggi dan radiasi aspal diam-diam mulai mengunci panas di tubuh.",
    proofBadge: "NASA POWER 1984–2026 · 636.120 hari · r = 0,981",
  },
  {
    id: "menipu",
    place: "10:00 WIB · TERMOMETER MENIPU",
    timeLabel: "10:00",
    dryTempC: 32.4,
    wbgtC: 28.2,
    statusTag: "MELAMPAUI NAB +0,7°C",
    statusTone: "caution",
    from: 0.18,
    lines: [
      [{ text: "96,8% hari bahaya kerja" }],
      [
        { text: "luput", italic: true, accent: "amber" },
        { text: " dari termometer biasa." },
      ],
    ],
    subcopy:
      "Saat suhu kering masih ≤ 33°C, indeks WBGT sudah menembus batas aman hukum Permenaker RI No. 5/2018 (27,5°C).",
    proofBadge: "DI Yogyakarta 2024 · 344 dari 344 hari bahaya luput (100%)",
  },
  {
    id: "informal",
    place: "12:00 WIB · DI BAWAH TERIK SIANG",
    timeLabel: "12:00",
    dryTempC: 32.9,
    wbgtC: 29.6,
    statusTag: "ZONA BAHAYA · +2,1°C",
    statusTone: "danger",
    from: 0.38,
    lines: [
      [{ text: "85 juta pekerja informal" }],
      [
        { text: "bertaruh di " },
        { text: "bawah terik.", italic: true, accent: "amber" },
      ],
    ],
    subcopy:
      "Petani, buruh proyek, hingga ojol bekerja tanpa AC dan tanpa cuti—8 dari 10 belum terlindungi BPJS Ketenagakerjaan BPU.",
    proofBadge: "BPS Sakernas 2025 · 57,8% tenaga kerja · 9 dari 10 jam kritis di 10–14",
  },
  {
    id: "ekstrem",
    place: "14:00 WIB · PAJAK IKLIM REGRESIF",
    timeLabel: "14:00",
    dryTempC: 33.1,
    wbgtC: 30.8,
    statusTag: "STOP KERJA BERAT · +3,3°C",
    statusTone: "stop",
    from: 0.58,
    lines: [
      [{ text: "Panas 20-tahunan era 1984" }],
      [
        { text: "kini datang " },
        { text: "hampir tiap tahun.", italic: true, accent: "amber" },
      ],
    ],
    subcopy:
      "Kenaikan +1°C menggerus hingga 20% pendapatan pekerja (FEB UGM)—total potensi kerugian Rp 201,8 triliun per tahun.",
    proofBadge: "Non-Stationary GEV · Return Period 20 thn → 1,1 thn (p < 0,0001)",
  },
  {
    id: "teduh",
    place: "TEDUH · RUANG TEDUH BERBASIS DATA",
    timeLabel: "TEDUH",
    dryTempC: 32.8,
    wbgtC: 26.8,
    statusTag: "TERLINDUNGI · -82,4% BAHAYA",
    statusTone: "sanctuary",
    from: 0.77,
    lines: [
      [{ text: "Satu sains WBGT, empat peran." }],
      [
        { text: "Masuk ke " },
        { text: "ruang teduh.", italic: true, accent: "mint" },
      ],
    ],
    subcopy:
      "Sinergikan Lab Sains, Kebijakan Pemda, Koordinator Lapangan, hingga Kartu 3-Detik Pekerja — pangkas 82,4% jam bahaya & perluas subsidi BPU.",
    proofBadge: "Backtest Rekor Panas 2024 · Yogyakarta/UGM: -93,8% jam bahaya",
  },
];

type Puff = [rx: number, ry: number, x: number, y: number, alpha: number];

type Cloud = {
  band: "mid" | "near";
  from: number;
  to: number;
  left: number;
  width: number;
  height: number;
  drift: [number, number];
  peak: number;
  tint: string;
  puffs: Puff[];
};

const CLOUDS: Cloud[] = [
  {
    band: "mid",
    from: 0.02,
    to: 0.38,
    left: 44,
    width: 60,
    height: 58,
    drift: [0, -6],
    peak: 0.34,
    tint: "252,226,192",
    puffs: [
      [30, 34, 42, 52, 0.9],
      [20, 24, 70, 40, 0.7],
      [15, 18, 22, 62, 0.55],
    ],
  },
  {
    band: "near",
    from: 0.32,
    to: 0.56,
    left: -10,
    width: 82,
    height: 82,
    drift: [-4, 8],
    peak: 0.28,
    tint: "248,232,210",
    puffs: [
      [26, 30, 40, 50, 0.85],
      [18, 22, 68, 60, 0.65],
      [14, 17, 18, 40, 0.5],
    ],
  },
  {
    band: "mid",
    from: 0.56,
    to: 0.94,
    left: 10,
    width: 64,
    height: 60,
    drift: [5, -4],
    peak: 0.36,
    tint: "212,244,234",
    puffs: [
      [28, 32, 58, 48, 0.85],
      [20, 26, 28, 58, 0.65],
      [13, 16, 84, 38, 0.5],
    ],
  },
];

type FloorWisp = {
  u: number;
  v: number;
  size: number;
  aspect: number;
  creep: number;
  tint: string;
  puffs: Puff[];
};

const FLOOR_MIST: FloorWisp[] = [
  {
    u: 0.24,
    v: 0.76,
    size: 0.34,
    aspect: 0.5,
    creep: 0.032,
    tint: "252,224,186",
    puffs: [
      [34, 30, 40, 52, 0.85],
      [22, 22, 70, 44, 0.65],
      [16, 18, 18, 60, 0.55],
    ],
  },
  {
    u: 0.7,
    v: 0.84,
    size: 0.26,
    aspect: 0.55,
    creep: -0.025,
    tint: "252,224,186",
    puffs: [
      [32, 30, 46, 50, 0.8],
      [20, 22, 22, 58, 0.55],
    ],
  },
  {
    u: 0.32,
    v: 0.48,
    size: 0.26,
    aspect: 0.55,
    creep: 0.022,
    tint: "226,242,236",
    puffs: [
      [26, 24, 42, 54, 0.75],
      [16, 18, 70, 42, 0.55],
      [12, 14, 22, 40, 0.45],
    ],
  },
  {
    u: 0.72,
    v: 0.22,
    size: 0.3,
    aspect: 0.55,
    creep: -0.02,
    tint: "208,242,232",
    puffs: [
      [30, 32, 44, 50, 0.85],
      [20, 22, 72, 58, 0.65],
      [14, 16, 20, 44, 0.5],
    ],
  },
];

const FLOOR_ALPHA = 0.24;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const piecewise = (v: number, xs: number[], ys: number[]) => {
  if (v <= xs[0]) return ys[0];
  for (let i = 0; i < xs.length - 1; i += 1) {
    if (v <= xs[i + 1]) return ys[i] + ((ys[i + 1] - ys[i]) * (v - xs[i])) / (xs[i + 1] - xs[i]);
  }
  return ys[ys.length - 1];
};

const beatAt = (p: number, beats: ThermalBeat[]) => {
  let i = 0;
  while (i < beats.length - 1 && p >= beats[i + 1].from) i += 1;
  return i;
};

const boxFor = (w: number, h: number, ratio: number) => {
  const bh = Math.max(w / ratio, h * (w >= h ? TRAVEL.wide : TRAVEL.tall));
  return { bw: bh * ratio, bh };
};

type View = { u0: number; v0: number; du: number; dv: number };

const panView = (p: number, w: number, h: number, ratio: number): View => {
  const { bw, bh } = boxFor(w, h, ratio);
  const z = piecewise(p, CAMERA.at, CAMERA.zoom);
  const x = (w - bw * z) * piecewise(p, CAMERA.at, CAMERA.fx);
  const y = (h - bh * z) * piecewise(p, CAMERA.at, CAMERA.fy);
  return { u0: -x / (bw * z), v0: -y / (bh * z), du: w / (bw * z), dv: h / (bh * z) };
};

const landAt = (p: number) => {
  const t = clamp01((p - DEPTH.landFrom) / (1 - DEPTH.landFrom));
  return t * t * (3 - 2 * t);
};

const depthView = (p: number, w: number, h: number, scene: HeroSceneConfig) => {
  const pan = panView(p, w, h, scene.ratio);
  const land = landAt(p);
  const pitch = DEPTH.landPitch * Math.sin(Math.PI * land);
  const zoom = 1 + DEPTH.landZoom * land;
  const fx = clamp01((scene.focus.u - pan.u0) / pan.du);
  const fy = clamp01((scene.focus.v - pan.v0) / pan.dv);
  let du = pan.du / zoom;
  let dv = pan.dv / zoom;
  let u0 = pan.u0 + fx * (pan.du - du);
  let v0 = pan.v0 + fy * (pan.dv - dv);
  const focal = 1.35 * Math.max(w, h);
  const reach =
    0.5 * DEPTH.maxOffset * w * (1 + DEPTH.landBoost * land) +
    0.5 * DEPTH.landPush * land * Math.hypot(w, h) +
    (0.25 * w * h * Math.sin(pitch)) / focal +
    2;
  const mu = (reach * du) / w;
  const mv = (reach * dv) / h;
  const s = Math.min(1, 1 / (du + 2 * mu), 1 / (dv + 2 * mv));
  const cu = u0 + du / 2;
  const cv = v0 + dv / 2;
  du *= s;
  dv *= s;
  u0 = Math.min(Math.max(cu - du / 2, mu * s), 1 - mu * s - du);
  v0 = Math.min(Math.max(cv - dv / 2, mv * s), 1 - mv * s - dv);
  return { view: { u0, v0, du, dv }, land, pitch, focal, fx, fy };
};

/* ---------- plain image camera fallback ---------- */

function Camera({
  scene,
  progress,
  sw,
  sh,
}: {
  scene: HeroSceneConfig;
  progress: MotionValue<number>;
  sw: MotionValue<number>;
  sh: MotionValue<number>;
}) {
  const width = useTransform([sw, sh], ([w, h]: number[]) => boxFor(w, h, scene.ratio).bw);
  const height = useTransform([sw, sh], ([w, h]: number[]) => boxFor(w, h, scene.ratio).bh);
  const scale = useTransform(progress, (p) => piecewise(p, CAMERA.at, CAMERA.zoom));
  const x = useTransform([progress, sw, sh], ([p, w, h]: number[]) => {
    const z = piecewise(p, CAMERA.at, CAMERA.zoom);
    return (w - boxFor(w, h, scene.ratio).bw * z) * piecewise(p, CAMERA.at, CAMERA.fx);
  });
  const y = useTransform([progress, sw, sh], ([p, w, h]: number[]) => {
    const z = piecewise(p, CAMERA.at, CAMERA.zoom);
    return (h - boxFor(w, h, scene.ratio).bh * z) * piecewise(p, CAMERA.at, CAMERA.fy);
  });

  return (
    <motion.img
      src={scene.src}
      alt={scene.alt}
      draggable={false}
      decoding="async"
      className="absolute left-0 top-0 max-w-none select-none"
      style={{ width, height, x, y, scale, transformOrigin: "0 0", willChange: "transform" }}
    />
  );
}

/* ---------- WebGL 8-step 3D parallax occlusion + thermal shimmer shader ---------- */

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uPhoto;
uniform sampler2D uDepth;
uniform sampler2D uMean;
uniform vec2 uRelief;
uniform vec2 uStage;
uniform vec4 uView;
uniform vec2 uOffset;
uniform vec3 uPush;
uniform vec3 uPitch;
uniform vec2 uEdge;
uniform vec3 uThermal; // x = heatShimmer (0..1), y = coolGrade (0..1), z = clockSeconds

float gap(vec2 base, vec2 off, float mean, float e) {
  float d = texture2D(uDepth, base - off * e).r;
  return clamp((d - mean) * uRelief.x + (mean - 0.5) * uRelief.y, -0.5, 0.5) - e;
}

void main() {
  vec2 q = vUv * uStage - 0.5 * uStage;
  float y = q.y * uPitch.z / (uPitch.y * uPitch.z + q.y * uPitch.x);
  float x = q.x * (uPitch.z - y * uPitch.x) / uPitch.z;
  q = vec2(x, y) + 0.5 * uStage;

  vec2 toUv = uView.zw / uStage;
  vec2 base = uView.xy + q * toUv;
  vec2 off = (uOffset + (q - uPush.xy) * uPush.z) * toUv;
  float mean = texture2D(uMean, base).r;

  const int STEPS = 8;
  float tA = 0.5;
  float gA = gap(base, off, mean, 0.5);
  float tB = 0.5;
  float gB = gA;
  if (gA < 0.0) {
    for (int i = 1; i < STEPS; i++) {
      float t = 0.5 - float(i) / float(STEPS - 1);
      float g = gap(base, off, mean, t);
      if (g >= 0.0) {
        tB = t;
        gB = g;
        break;
      }
      tA = t;
      gA = g;
    }
    for (int k = 0; k < 3; k++) {
      float t = mix(tA, tB, gA / (gA - gB));
      float g = gap(base, off, mean, t);
      if (g >= 0.0) {
        tB = t;
        gB = g;
      } else {
        tA = t;
        gA = g;
      }
    }
    tB = mix(tA, tB, gA / (gA - gB));
  }

  vec2 uv = base - off * tB;

  // Subtle realistic midday asphalt heat-shimmer on low ground pixels ONLY (shaded canopy stays sharp!)
  float depthSample = texture2D(uDepth, clamp(uv, uEdge, 1.0 - uEdge)).r;
  float groundMask = smoothstep(0.62, 0.22, depthSample);
  float heatAmp = uThermal.x * groundMask * 0.00095;
  float wave = sin(vUv.y * 52.0 - uThermal.z * 3.4 + vUv.x * 16.0);
  uv.x += wave * heatAmp;
  uv.y += cos(vUv.x * 40.0 + uThermal.z * 2.6) * heatAmp * 0.45;

  uv = clamp(uv, uEdge, 1.0 - uEdge);
  vec3 col = texture2D(uPhoto, uv).rgb;

  // Dynamic editorial color grade: warm scorching midday glow -> serene cool emerald shade
  vec3 warmTint = vec3(1.07, 1.01, 0.91);
  vec3 coolTint = vec3(0.93, 1.03, 1.04);
  col *= mix(vec3(1.0), warmTint, uThermal.x * 0.65);
  col *= mix(vec3(1.0), coolTint, uThermal.y * 0.72);

  // Subtle cinematic vignette focusing eye on center path & pendopo
  float vig = smoothstep(1.05, 0.28, length((vUv - 0.5) * vec2(1.2, 1.05)));
  col *= mix(0.82, 1.02, vig);

  gl_FragColor = vec4(col, 1.0);
}`;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => {
      img.decode().then(
        () => resolve(img),
        () => resolve(img),
      );
    };
    img.onerror = () => reject(new Error(src));
    img.src = src;
  });

const shrink = (img: HTMLImageElement | HTMLCanvasElement, w: number, h: number) => {
  let src: HTMLImageElement | HTMLCanvasElement = img;
  let cw = img.width;
  let ch = img.height;
  do {
    cw = Math.max(w, Math.round(cw / 2));
    ch = Math.max(h, Math.round(ch / 2));
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    c.getContext("2d")?.drawImage(src, 0, 0, cw, ch);
    src = c;
  } while (cw > w || ch > h);
  return src;
};

type Spring = { x: number; y: number; vx: number; vy: number };

const stepSpring = (s: Spring, tx: number, ty: number, k: number, dt: number) => {
  const c = 2 * Math.sqrt(k);
  s.vx += (k * (tx - s.x) - c * s.vx) * dt;
  s.vy += (k * (ty - s.y) - c * s.vy) * dt;
  s.x += s.vx * dt;
  s.y += s.vy * dt;
};

const softCap = (x: number, y: number, max: number) => {
  const len = Math.hypot(x, y);
  if (len < 1e-6 || max <= 0) return [0, 0];
  const k = (max * Math.tanh(len / max)) / len;
  return [x * k, y * k];
};

function DepthCamera({
  scene,
  progress,
  stageRef,
  sw,
  sh,
  live,
}: {
  scene: HeroSceneConfig;
  progress: MotionValue<number>;
  stageRef: RefObject<HTMLDivElement | null>;
  sw: MotionValue<number>;
  sh: MotionValue<number>;
  live: MotionValue<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showImage, setShowImage] = useState(true);
  const [canvasOn, setCanvasOn] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const attrs: WebGLContextAttributes = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    };
    const gl2 = canvas.getContext("webgl2", attrs);
    const gl = (gl2 ?? canvas.getContext("webgl", attrs)) as WebGLRenderingContext | null;

    let disposed = false;
    let raf = 0;
    let visible = false;
    let ready = false;

    const fallBack = () => {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      live.set(0);
      setShowImage(true);
      setCanvasOn(false);
    };

    if (!gl) {
      fallBack();
      return;
    }

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vs || !fs || !program) {
      fallBack();
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      fallBack();
      return;
    }
    gl.useProgram(program);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uni = {
      photo: u("uPhoto"),
      depth: u("uDepth"),
      mean: u("uMean"),
      relief: u("uRelief"),
      stage: u("uStage"),
      view: u("uView"),
      offset: u("uOffset"),
      push: u("uPush"),
      pitch: u("uPitch"),
      edge: u("uEdge"),
      thermal: u("uThermal"),
    };
    gl.uniform1i(uni.photo, 0);
    gl.uniform1i(uni.depth, 1);
    gl.uniform1i(uni.mean, 2);
    gl.uniform2f(uni.relief, DEPTH.gain, DEPTH.slope);

    const textures: WebGLTexture[] = [];
    const maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
    let photoSize = { w: 1440, h: 2560 };

    const upload = (unit: number, img: HTMLImageElement | HTMLCanvasElement, mips: boolean) => {
      let w = img.width;
      let h = img.height;
      const k = Math.min(1, maxSize / Math.max(w, h));
      const source = k < 1 ? shrink(img, Math.floor(w * k), Math.floor(h * k)) : img;
      w = source.width;
      h = source.height;
      const tex = gl.createTexture();
      if (!tex) return null;
      textures.push(tex);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const mipmap = mips && gl2 !== null;
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        mipmap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR,
      );
      if (mipmap) gl.generateMipmap(gl.TEXTURE_2D);
      return { w, h };
    };

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dprCap = coarse ? 1.5 : 2;

    const pointer = { x: 0, y: 0 };
    const tilt: Spring = { x: 0, y: 0, vx: 0, vy: 0 };
    const lead: Spring = { x: 0, y: 0, vx: 0, vy: 0 };
    let prev: { cu: number; cv: number } | null = null;
    let clock = 0;
    let last = 0;
    let size = { w: 0, h: 0 };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = stage.getBoundingClientRect();
      pointer.x = clamp01((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = clamp01((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    if (fine) {
      stage.addEventListener("pointermove", onPointer);
      stage.addEventListener("pointerleave", onLeave);
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      clock += dt;

      const w = sw.get();
      const h = sh.get();
      if (w < 2 || h < 2) return;
      if (w !== size.w || h !== size.h) {
        const dpr = Math.min(
          window.devicePixelRatio || 1,
          dprCap,
          Math.sqrt(DEPTH.maxPixels / (w * h)),
        );
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        size = { w, h };
        prev = null;
      }

      const p = progress.get();
      const pan = panView(p, w, h, scene.ratio);
      const { view, land, pitch, focal, fx, fy } = depthView(p, w, h, scene);

      const cu = pan.u0 + pan.du / 2;
      const cv = pan.v0 + pan.dv / 2;
      let vx = 0;
      let vy = 0;
      if (prev && dt > 0) {
        vx = (-(cu - prev.cu) / pan.du) * (w / dt);
        vy = (-(cv - prev.cv) / pan.dv) * (h / dt);
      }
      prev = { cu, cv };
      const [lx, ly] = softCap(vx * DEPTH.lead, vy * DEPTH.lead, DEPTH.leadMax * w);
      stepSpring(lead, lx, ly, 58, dt);
      stepSpring(tilt, pointer.x, pointer.y, 26, dt);

      const phase = (clock / DEPTH.swayPeriod) * Math.PI * 2;
      const sway = DEPTH.sway * w;
      const [ox, oy] = softCap(
        lead.x + Math.cos(phase) * sway - tilt.x * DEPTH.pointer,
        lead.y + Math.sin(phase) * sway * 0.72 - tilt.y * DEPTH.pointer,
        DEPTH.maxOffset * w,
      );
      const strength = 1 + DEPTH.landBoost * land;

      // Heat shimmer peaks during midday danger beats (p=0.2..0.68), cools completely at sanctuary (p>0.78)
      const heatShimmer =
        clamp01((p - 0.06) / 0.25) * clamp01((0.8 - p) / 0.18);
      const coolGrade = clamp01((p - 0.7) / 0.22);

      gl.uniform2f(uni.stage, w, h);
      gl.uniform4f(uni.view, view.u0, view.v0, view.du, view.dv);
      gl.uniform2f(uni.offset, ox * strength, oy * strength);
      gl.uniform3f(uni.push, fx * w, fy * h, DEPTH.landPush * land);
      gl.uniform3f(uni.pitch, Math.sin(pitch), Math.cos(pitch), focal);
      gl.uniform2f(uni.edge, 0.5 / photoSize.w, 0.5 / photoSize.h);
      gl.uniform3f(uni.thermal, heatShimmer, coolGrade, clock);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const run = () => {
      cancelAnimationFrame(raf);
      if (disposed || !ready || !visible) return;
      last = 0;
      prev = null;
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    io.observe(stage);

    const onLost = (e: Event) => {
      e.preventDefault();
      fallBack();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    Promise.all([loadImage(scene.src), loadImage(scene.depth)]).then(([photo, depth]) => {
      if (disposed) return;
      const ps = upload(0, photo, true);
      // Higher-res depth map upload (360x640) preserves palm frond & hip-roof 3D silhouettes
      const ds = upload(1, shrink(depth, 360, 640), false);
      const ms = upload(2, shrink(depth, 10, 18), false);
      if (!ps || !ds || !ms || gl.getError() !== gl.NO_ERROR) {
        fallBack();
        return;
      }
      photoSize = ps;
      ready = true;
      frame(performance.now());
      cancelAnimationFrame(raf);
      animate(live, 1, {
        duration: 0.65,
        ease: "easeOut",
        onComplete: () => {
          if (!disposed) setShowImage(false);
        },
      });
      run();
    }, fallBack);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerleave", onLeave);
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [scene, progress, stageRef, sw, sh, live]);

  return (
    <>
      {showImage ? <Camera scene={scene} progress={progress} sw={sw} sh={sh} /> : null}
      {canvasOn ? (
        <motion.canvas
          ref={canvasRef}
          role="img"
          aria-label={scene.alt}
          className="absolute inset-0 block h-full w-full"
          style={{ opacity: live }}
        />
      ) : null}
    </>
  );
}

/* ---------- atmospheric mist / tropical heat haze ---------- */

const puff = (tint: string) => ([rx, ry, x, y, a]: Puff) =>
  `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, rgba(${tint},${a}), rgba(${tint},${a * 0.5}) 35%, rgba(${tint},0) 100%)`;

const crispPuff = (tint: string) => ([rx, ry, x, y, a]: Puff) =>
  `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, rgba(${tint},${a}), rgba(${tint},${a * 0.5}) 40%, rgba(${tint},${a * 0.14}) 72%, rgba(${tint},0) 100%)`;

function MistCloud({ cloud, progress }: { cloud: Cloud; progress: MotionValue<number> }) {
  const t = useTransform(progress, (p) => clamp01((p - cloud.from) / (cloud.to - cloud.from)));
  const start = 10000 / cloud.height;
  const y = useTransform(t, (v) => `${start - v * (start + 100)}%`);
  const x = useTransform(t, (v) => `${cloud.drift[0] + (cloud.drift[1] - cloud.drift[0]) * v}%`);
  const scale = useTransform(t, (v) => 0.94 + v * 0.14);
  const opacity = useTransform(t, (v) => cloud.peak * Math.sin(Math.PI * v));

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute top-0"
      style={{
        left: `${cloud.left}%`,
        width: `max(${cloud.width}%, 320px)`,
        height: `${cloud.height}%`,
        x,
        y,
        scale,
        opacity,
        filter: cloud.band === "near" ? "blur(3px)" : undefined,
        background: cloud.puffs.map(puff(cloud.tint)).join(", "),
        willChange: "transform, opacity",
      }}
    />
  );
}

function FloorMist({ wisp, frame }: { wisp: FloorWisp; frame: MotionValue<StageFrame> }) {
  const width = useTransform(frame, (f) => wisp.size * f.bw);
  const height = useTransform(frame, (f) => wisp.size * f.bw * wisp.aspect);
  const scale = useTransform(frame, (f) => f.w / f.view.du / f.bw);
  const x = useTransform(
    frame,
    (f) => ((wisp.u + wisp.creep * f.p - f.view.u0) / f.view.du) * f.w - (wisp.size * f.bw) / 2,
  );
  const y = useTransform(
    frame,
    (f) => ((wisp.v - f.view.v0) / f.view.dv) * f.h - (wisp.size * f.bw * wisp.aspect) / 2,
  );

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-0 top-0"
      style={{
        width,
        height,
        x,
        y,
        scale,
        opacity: FLOOR_ALPHA,
        background: wisp.puffs.map(crispPuff(wisp.tint)).join(", "),
        willChange: "transform",
      }}
    />
  );
}

type StageFrame = { p: number; w: number; h: number; bw: number; view: View };

/* ---------- Teduh wordmark ---------- */

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#ecosystem-roles"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label="Teduh, Ekosistem 4-Peran Adaptasi Stres Panas"
      className="group inline-flex items-center gap-3 text-white outline-none focus-visible:ring-1 focus-visible:ring-white active:scale-[0.98] transition-transform duration-150"
    >
      <TeduhBrandLockup
        layout="horizontal"
        variant="white"
        logoClassName="size-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105"
        wordmarkClassName="h-[24px] w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
      />
    </a>
  );
}

/* ---------- SVG liquid-goo TrailButton ---------- */

const INK = "#111111";
const CIRCLE_GAP = 10;
const CIRCLE_TUCK = 30;

function TrailButton({
  label,
  href = "#teduh-workspace",
  onClick,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
}) {
  const reduce = useReducedMotion();
  const filterId = `fph-goo-${useId().replace(/:/g, "")}`;
  const spring = reduce
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 250, damping: 22, mass: 0.85 } as const);
  const white = reduce ? "#e8e9e4" : "#ffffff";
  const pill: Variants = {
    rest: { backgroundColor: "#ffffff" },
    open: { backgroundColor: white },
  };
  const circle: Variants = { rest: { x: 0 }, open: { x: reduce ? 0 : -CIRCLE_TUCK } };
  const circleSurface: Variants = {
    rest: { x: 0, backgroundColor: "#ffffff" },
    open: { x: reduce ? 0 : -CIRCLE_TUCK, backgroundColor: white },
  };

  const row = (isSurface: boolean) => (
    <span
      className={`col-start-1 row-start-1 flex items-center ${isSurface ? "" : "relative z-[1]"}`}
      style={isSurface ? { filter: `url(#${filterId})` } : undefined}
      aria-hidden={isSurface || undefined}
    >
      <motion.span
        className="flex h-12 items-center whitespace-nowrap rounded-full px-6 text-[14px] font-semibold tracking-[-0.01em]"
        style={isSurface ? { color: "transparent" } : { color: INK }}
        variants={isSurface ? pill : undefined}
        transition={{ duration: 0.25, ease: EASE_OUT }}
      >
        {label}
      </motion.span>
      <motion.span
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full"
        style={{ marginLeft: CIRCLE_GAP }}
        variants={isSurface ? circleSurface : circle}
        transition={spring}
      >
        {isSurface ? null : (
          <motion.span
            className="grid place-items-center"
            style={{ color: INK }}
            variants={{ rest: { x: 0 }, open: { x: reduce ? 0 : 2.5 } }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
          >
            <ArrowRight size={17} strokeWidth={2} aria-hidden />
          </motion.span>
        )}
      </motion.span>
    </span>
  );

  return (
    <motion.a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      initial="rest"
      animate="rest"
      whileHover="open"
      whileFocus="open"
      whileTap={{ scale: 0.97 }}
      className="relative inline-grid rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black cursor-pointer"
      style={{ fontFamily: SANS }}
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      {row(true)}
      {row(false)}
    </motion.a>
  );
}

/* ---------- 3-Tier Editorial Masked Headline & Story Block ---------- */

const TONE_DOT: Record<ThermalBeat["statusTone"], string> = {
  safe: "#34D399",
  caution: "#FACC15",
  danger: "#FB923C",
  stop: "#F87171",
  sanctuary: "#5EEAD4",
};

function Lines({
  beat,
  lead,
  last,
  ctaLabel,
  ctaHref,
  onJumpToEcosystem,
  onSelectRole,
}: {
  beat: ThermalBeat;
  lead: number;
  last: boolean;
  ctaLabel: string;
  ctaHref: string;
  onJumpToEcosystem?: () => void;
  onSelectRole?: (role: Exclude<TeduhRole, "hub">) => void;
}) {
  const group: Variants = {
    hidden: {},
    show: { transition: { delayChildren: lead, staggerChildren: 0.065 } },
    exit: { transition: { staggerChildren: 0.03 } },
  };
  // Asymmetric enter/exit + subtle 2px blur bridge (emil-design-eng craft)
  const row: Variants = {
    hidden: { y: "105%", opacity: 0.1, filter: "blur(2px)" },
    show: {
      y: "0%",
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: EASE_OUT },
    },
    exit: {
      y: "-105%",
      opacity: 0,
      filter: "blur(2px)",
      transition: { duration: 0.28, ease: [0.55, 0, 0.8, 0.2] },
    },
  };
  const fadeUp: Variants = {
    hidden: { y: 12, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.55, ease: EASE_OUT } },
    exit: { y: -8, opacity: 0, transition: { duration: 0.22, ease: "easeOut" } },
  };

  return (
    <motion.div
      variants={group}
      initial="hidden"
      animate="show"
      exit="exit"
      className="col-start-1 row-start-1 self-end max-w-[680px]"
    >
      {/* Tier 1: Editorial Eyebrow Tag */}
      <motion.div variants={fadeUp} className="mb-3 flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/35 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-md"
          style={{ fontFamily: MONO }}
        >
          <span
            className="size-2 rounded-full"
            style={{
              backgroundColor: TONE_DOT[beat.statusTone],
              boxShadow: `0 0 10px ${TONE_DOT[beat.statusTone]}`,
            }}
          />
          {beat.place}
        </span>
      </motion.div>

      {/* Tier 2: Display Serif Headline with Luminous Italic Accent */}
      <h1
        aria-hidden
        className="text-[clamp(34px,8.8cqw,46px)] leading-[1.03] tracking-[-0.015em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] @3xl:text-[clamp(52px,5.1cqw,82px)]"
        style={{ fontFamily: SERIF }}
      >
        {beat.lines.map((segments, li) => (
          <span key={li} className="block overflow-hidden pb-[0.07em]">
            <motion.span variants={row} className="block">
              {segments.map((seg, si) =>
                seg.italic ? (
                  <em
                    key={si}
                    className="italic font-normal"
                    style={{
                      color:
                        seg.accent === "mint"
                          ? "#99F6E4"
                          : seg.accent === "amber"
                            ? "#FDE68A"
                            : "#FFFFFF",
                    }}
                  >
                    {seg.text}
                  </em>
                ) : (
                  <span key={si}>{seg.text}</span>
                ),
              )}
            </motion.span>
          </span>
        ))}
      </h1>

      {/* Tier 3: Human Narrative Subcopy + Verified Proof Pill */}
      <motion.p
        variants={fadeUp}
        className="mt-3.5 max-w-[54ch] text-[13.5px] leading-[1.6] text-white/85 @3xl:text-[15px]"
        style={{ fontFamily: SANS }}
      >
        {beat.subcopy}
      </motion.p>

      <motion.div variants={fadeUp} className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur-md"
          style={{ fontFamily: MONO }}
        >
          <span className="inline-flex size-4.5 shrink-0 items-center justify-center rounded-full bg-white/92">
            <TeduhShieldCheckIcon className="size-3.5" />
          </span>
          {beat.proofBadge}
        </span>
      </motion.div>

      {/* Final Beat Ecosystem & Quick Role CTAs */}
      {last ? (
        <div className="-m-1.5 mt-5 overflow-hidden p-1.5 @3xl:mt-6 space-y-3">
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <TrailButton label={ctaLabel} href={ctaHref} onClick={onJumpToEcosystem} />
            {onSelectRole ? (
              <button
                type="button"
                onClick={() => onSelectRole("pekerja")}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-black/40 px-5 text-[13.5px] font-semibold text-white backdrop-blur-md transition-[transform,background-color] duration-200 hover:bg-white/20 active:scale-[0.97] cursor-pointer"
                style={{ fontFamily: SANS }}
              >
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-white/95">
                  <TeduhSunWorkerIcon className="size-4.5" />
                </span>
                <span>Cek 3-Detik Pekerja</span>
              </button>
            ) : null}
          </motion.div>

          {onSelectRole ? (
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {(
                [
                  ["kebijakan", "Kebijakan", TeduhLandmarkIcon],
                  ["koordinator", "Koordinator", TeduhHardHatIcon],
                  ["pekerja", "Pekerja", TeduhSunWorkerIcon],
                  ["riset", "Lab Sains", TeduhFlaskIcon],
                ] as const
              ).map(([rId, lbl, Icon]) => (
                <button
                  key={rId}
                  type="button"
                  onClick={() => onSelectRole(rId)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md transition-colors hover:bg-white/20 cursor-pointer"
                  style={{ fontFamily: SANS }}
                >
                  <span className="inline-flex size-4.5 items-center justify-center rounded-full bg-white/92">
                    <Icon className="size-3.5" />
                  </span>
                  <span>{lbl}</span>
                </button>
              ))}
            </motion.div>
          ) : null}
        </div>
      ) : null}
    </motion.div>
  );
}

/* ---------- Live Scroll-Interpolated Thermal Contrast HUD + Clickable TrailLine ---------- */

function ThermalTelemetryRail({
  beats,
  progress,
  index,
  onJumpToBeat,
}: {
  beats: ThermalBeat[];
  progress: MotionValue<number>;
  index: number;
  onJumpToBeat: (beatIdx: number) => void;
}) {
  const end = beats[beats.length - 1].from;
  const fill = useTransform(progress, (p) => clamp01(p / end));
  const hint = useTransform(progress, (p) => 1 - clamp01(p / 0.06));

  // Smooth continuous interpolation of Termometer vs WBGT as user scrolls!
  const xs = beats.map((b) => b.from);
  const dryYs = beats.map((b) => b.dryTempC);
  const wbgtYs = beats.map((b) => b.wbgtC);

  const liveDry = useTransform(progress, (p) =>
    piecewise(p, xs, dryYs).toFixed(1).replace(".", ","),
  );
  const liveWbgt = useTransform(progress, (p) =>
    piecewise(p, xs, wbgtYs).toFixed(1).replace(".", ","),
  );

  const current = beats[index];
  const accentColor = TONE_DOT[current.statusTone];

  return (
    <div className="w-full @5xl:w-[360px] space-y-3" style={{ fontFamily: SANS }}>
      {/* Live "Termometer Menipu" Contrast Telemetry Card */}
      <div className="rounded-2xl border border-white/16 bg-black/45 p-3.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-2">
          <span
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70"
            style={{ fontFamily: MONO }}
          >
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/92">
              <TeduhThermometerSunIcon className="size-4" />
            </span>
            KONTRAS TERMOMETER VS WBGT
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide"
            style={{
              fontFamily: MONO,
              color: accentColor,
              backgroundColor: "rgba(255,255,255,0.08)",
            }}
          >
            {current.statusTag}
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-3">
          <div>
            <div className="text-[10.5px] text-white/65">Termometer HP (Kering)</div>
            <div
              className="mt-0.5 text-xl font-semibold tabular-nums text-white/90"
              style={{ fontFamily: MONO }}
            >
              <motion.span>{liveDry}</motion.span>°C
            </div>
            <div className="text-[10px] text-white/55">Tampak stabil ≤ 33°C</div>
          </div>

          <div className="border-l border-white/12 pl-3">
            <div className="text-[10.5px] text-white/75">Panas Riil (WBGT)</div>
            <div
              className="mt-0.5 text-xl font-bold tabular-nums transition-colors duration-300"
              style={{ fontFamily: MONO, color: accentColor }}
            >
              <motion.span>{liveWbgt}</motion.span>°C
            </div>
            <div className="text-[10px] text-white/60">Batas Permenaker: 27,5°C</div>
          </div>
        </div>
      </div>

      {/* Clickable 5-Beat Progress Bar */}
      <div>
        <div className="flex items-center justify-between gap-1 text-[10.5px] text-white/70">
          {beats.map((b, i) => {
            const active = i === index;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onJumpToBeat(i)}
                className="group flex flex-col items-center gap-1 py-0.5 transition-opacity cursor-pointer active:scale-95"
                style={{ fontFamily: MONO }}
                aria-label={`Lompat ke babak ${b.place}`}
              >
                <span
                  className="text-[10px] transition-colors"
                  style={{
                    color: active ? "#FFFFFF" : "rgba(255,255,255,0.52)",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {b.timeLabel}
                </span>
                <span
                  className="size-1.5 rounded-full transition-transform duration-200 group-hover:scale-125"
                  style={{
                    backgroundColor: active ? TONE_DOT[b.statusTone] : "rgba(255,255,255,0.3)",
                    transform: active ? "scale(1.35)" : "scale(1)",
                  }}
                />
              </button>
            );
          })}
        </div>

        <div className="relative mt-2 h-[3px] overflow-hidden rounded-full">
          <span className="absolute inset-0 bg-white/22" />
          <motion.span
            className="absolute inset-0 origin-left"
            style={{
              scaleX: fill,
              background:
                "linear-gradient(90deg, #34d399 0%, #facc15 34%, #fb923c 62%, #f87171 78%, #5eead4 100%)",
            }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-[11px] text-white/65">
          <span>Babak {index + 1} / {beats.length} · Klik jam untuk lompat</span>
          <motion.span className="hidden @3xl:inline font-medium text-white/80" style={{ opacity: hint }}>
            Scroll perlahan ↓
          </motion.span>
        </div>
      </div>
    </div>
  );
}

/* ---------- shared chrome ---------- */

function TopBar({
  selectedProv,
  onSelectRole,
  onJumpToEcosystem,
}: {
  selectedProv?: string;
  onSelectRole?: (role: Exclude<TeduhRole, "hub">) => void;
  onJumpToEcosystem?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 @3xl:px-12 @3xl:pt-7">
      <div className="flex items-center gap-3">
        <Wordmark onClick={onJumpToEcosystem} />
        {selectedProv ? (
          <span
            className="hidden @5xl:inline-flex items-center rounded-full border border-white/18 bg-black/30 px-3 py-1 text-[10.5px] font-medium text-white/80 backdrop-blur-md"
            style={{ fontFamily: MONO }}
          >
            3D Depth Parallax · {selectedProv}
          </span>
        ) : null}
      </div>

      {/* 4-Role Instant Switcher Pill over Cinematic 3D Stage */}
      <div className="flex flex-wrap items-center gap-1.5" style={{ fontFamily: SANS }}>
        <div className="inline-flex items-center gap-1 rounded-full border border-white/18 bg-black/35 p-1 backdrop-blur-md">
          {(
            [
              ["kebijakan", "Kebijakan", TeduhLandmarkIcon],
              ["koordinator", "Koordinator", TeduhHardHatIcon],
              ["pekerja", "Pekerja", TeduhSunWorkerIcon],
              ["riset", "Lab Sains", TeduhFlaskIcon],
            ] as const
          ).map(([rId, lbl, Icon]) => (
            <button
              key={rId}
              type="button"
              onClick={() => onSelectRole?.(rId)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:bg-white/20 hover:text-white active:scale-[0.97] cursor-pointer"
            >
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/92">
                <Icon className="size-3.5" />
              </span>
              <span className="hidden sm:inline">{lbl}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onJumpToEcosystem}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4]/45 bg-[#0A8F9D]/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-[transform,background-color] duration-200 hover:bg-[#0A8F9D] active:scale-[0.97] cursor-pointer"
        >
          <span>Pilih Peran</span>
          <ArrowDown className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

function Shade() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundColor: "rgba(6,8,6,0.18)",
        backgroundImage:
          "linear-gradient(to top, rgba(6,10,8,0.82) 0%, rgba(6,10,8,0.44) 34%, rgba(6,10,8,0.08) 60%, rgba(6,10,8,0.34) 100%)",
      }}
    />
  );
}

function ScreenReaderBeats({ beats }: { beats: ThermalBeat[] }) {
  return (
    <ol className="sr-only">
      {beats.map((beat) => (
        <li key={beat.id}>
          {beat.place} (Termometer {beat.dryTempC}°C vs WBGT {beat.wbgtC}°C):{" "}
          {beat.lines.map((l) => l.map((s) => s.text).join("")).join(" ")} — {beat.subcopy}
        </li>
      ))}
    </ol>
  );
}

/* ---------- reduced motion version ---------- */

function StillVersion({
  scene,
  beats,
  ctaLabel,
  ctaHref,
  selectedProv,
  onSelectRole,
  onJumpToEcosystem,
  wrapRef,
}: {
  scene: HeroSceneConfig;
  beats: ThermalBeat[];
  ctaLabel: string;
  ctaHref: string;
  selectedProv?: string;
  onSelectRole?: (role: Exclude<TeduhRole, "hub">) => void;
  onJumpToEcosystem?: () => void;
  wrapRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <section
      aria-label="Teduh — Panas yang Tak Terbaca Termometer"
      className="@container relative min-h-[100svh] w-full overflow-hidden no-print"
      style={{ background: NIGHT }}
    >
      <img
        src={scene.src}
        alt={scene.alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "50% 30%" }}
      />
      <Shade />
      <div ref={wrapRef} className="relative flex min-h-[100svh] flex-col justify-between">
        <TopBar
          selectedProv={selectedProv}
          onSelectRole={onSelectRole}
          onJumpToEcosystem={onJumpToEcosystem}
        />
        <div className="px-5 pb-10 pt-20 @3xl:px-12 @3xl:pb-14">
          <ol className="grid gap-6 @3xl:grid-cols-2 @3xl:gap-x-16 @3xl:gap-y-10">
            {beats.map((beat) => (
              <li key={beat.id}>
                <p
                  className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75"
                  style={{ fontFamily: MONO }}
                >
                  {beat.place} · WBGT {beat.wbgtC.toFixed(1)}°C
                </p>
                <p
                  className="mt-1.5 max-w-[18em] text-balance text-[clamp(24px,7cqw,32px)] leading-[1.06] text-white @3xl:text-[clamp(30px,3cqw,44px)]"
                  style={{ fontFamily: SERIF }}
                >
                  {beat.lines.map((l) => l.map((s) => s.text).join("")).join(" ")}
                </p>
                <p className="mt-1.5 text-xs text-white/80" style={{ fontFamily: SANS }}>
                  {beat.subcopy}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TrailButton label={ctaLabel} href={ctaHref} onClick={onJumpToEcosystem} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- main component ---------- */

export function ForestPassageHero({
  scene = DEFAULT_SCENE,
  beats = DEFAULT_BEATS,
  ctaLabel = "Pilih Peran Ekosistem",
  ctaHref = "#ecosystem-roles",
  selectedProv,
  onSelectRole,
  onJumpToEcosystem,
}: ForestPassageHeroProps) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const opened = useInView(stageRef, { once: true, amount: 0.25 });
  const [introDone, setIntroDone] = useState(false);
  const [index, setIndex] = useState(0);
  const sw = useMotionValue(1440);
  const sh = useMotionValue(900);
  const live = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.55,
    restDelta: 0.0002,
  });

  useMotionValueEvent(progress, "change", (p) => {
    const next = beatAt(p, beats);
    setIndex((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      sw.set(entry.contentRect.width);
      sh.set(entry.contentRect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [reduce, sw, sh]);

  const stageFrame = useTransform([progress, sw, sh, live], ([p, w, h, g]: number[]) => {
    const pan = panView(p, w, h, scene.ratio);
    const view =
      g > 0
        ? (() => {
            const d = depthView(p, w, h, scene).view;
            return {
              u0: pan.u0 + (d.u0 - pan.u0) * g,
              v0: pan.v0 + (d.v0 - pan.v0) * g,
              du: pan.du + (d.du - pan.du) * g,
              dv: pan.dv + (d.dv - pan.dv) * g,
            };
          })()
        : pan;
    return { p, w, h, bw: boxFor(w, h, scene.ratio).bw, view };
  });

  useEffect(() => {
    if (!opened) return;
    const t = window.setTimeout(() => setIntroDone(true), 1100);
    return () => window.clearTimeout(t);
  }, [opened]);

  const handleJumpToBeat = (beatIdx: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetFrac =
      beatIdx === beats.length - 1 ? 0.94 : Math.min(0.95, beats[beatIdx].from + 0.03);
    window.scrollTo({ top: top + scrollable * targetFrac, behavior: "smooth" });
  };

  if (reduce) {
    return (
      <StillVersion
        scene={scene}
        beats={beats}
        ctaLabel={ctaLabel}
        ctaHref={ctaHref}
        selectedProv={selectedProv}
        onSelectRole={onSelectRole}
        onJumpToEcosystem={onJumpToEcosystem}
        wrapRef={wrapRef}
      />
    );
  }

  const chrome = {
    initial: { opacity: 0 },
    animate: opened ? { opacity: 1 } : { opacity: 0 },
    transition: { duration: 0.75, delay: 0.35, ease: "easeOut" as const },
  };

  return (
    <section
      aria-label="Teduh — Panas yang Tak Terbaca Termometer"
      className="relative w-full no-print"
      style={{ background: NIGHT }}
    >
      <ScreenReaderBeats beats={beats} />
      {/* Balanced 450vh desktop / 300vh mobile track so each of the 5 beats breathes effortlessly */}
      <div ref={wrapRef} data-track className="relative h-[300vh] md:h-[450vh] w-full">
        <div
          ref={stageRef}
          className="@container sticky top-0 h-[100svh] w-full overflow-hidden"
          style={{ background: NIGHT }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
            transition={{
              opacity: { duration: 0.85, ease: "easeOut" },
              scale: { duration: 1.7, ease: EASE_OUT },
            }}
          >
            <DepthCamera
              scene={scene}
              progress={progress}
              stageRef={stageRef}
              sw={sw}
              sh={sh}
              live={live}
            />
            {FLOOR_MIST.map((wisp) => (
              <FloorMist key={`${wisp.u}-${wisp.v}`} wisp={wisp} frame={stageFrame} />
            ))}
          </motion.div>

          {CLOUDS.map((cloud) =>
            cloud.band === "mid" ? (
              <MistCloud key={cloud.from} cloud={cloud} progress={progress} />
            ) : null,
          )}
          <Shade />

          <div className="relative flex h-full flex-col justify-between">
            <motion.div {...chrome}>
              <TopBar
                selectedProv={selectedProv}
                onSelectRole={onSelectRole}
                onJumpToEcosystem={onJumpToEcosystem}
              />
            </motion.div>

            <div className="flex flex-col gap-6 px-5 pb-7 @3xl:px-12 @3xl:pb-12 @5xl:flex-row @5xl:items-end @5xl:justify-between @5xl:gap-12">
              <div className="grid min-h-[245px] @5xl:min-h-[260px]">
                <AnimatePresence mode="sync">
                  {opened ? (
                    <Lines
                      key={beats[index].id}
                      beat={beats[index]}
                      lead={introDone ? 0.16 : 0.4}
                      last={index === beats.length - 1}
                      ctaLabel={ctaLabel}
                      ctaHref={ctaHref}
                      onJumpToEcosystem={onJumpToEcosystem}
                      onSelectRole={onSelectRole}
                    />
                  ) : null}
                </AnimatePresence>
              </div>
              <motion.div {...chrome} className="shrink-0">
                <ThermalTelemetryRail
                  beats={beats}
                  progress={progress}
                  index={index}
                  onJumpToBeat={handleJumpToBeat}
                />
              </motion.div>
            </div>
          </div>

          {CLOUDS.map((cloud) =>
            cloud.band === "near" ? (
              <MistCloud key={cloud.from} cloud={cloud} progress={progress} />
            ) : null,
          )}
        </div>
      </div>

      {/* Smooth dark canopy to luminous sunlit tropical mist transition */}
      <div
        aria-hidden
        className="h-20 w-full"
        style={{ background: "linear-gradient(to bottom, #0b0d0a 0%, #F7FAF9 100%)" }}
      />
    </section>
  );
}

export default ForestPassageHero;
