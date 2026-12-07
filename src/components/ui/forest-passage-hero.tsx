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
import { ArrowRight, BookOpen, Map, SunMedium } from "lucide-react";

/* Pinned WebGL depth-map hero adapted for TEDUH-ID ("Dari Terik ke Teduh"):
   A drone glides up one oversized Indonesian tropical aerial scene — from
   sun-baked asphalt & terracotta rooftops past terraced rice fields into a
   dense tropical banyan canopy and shaded Javanese pendopo — while five
   verified TEDUH-ID data beats roll through line masks. A pixel-aligned depth
   map drawn in WebGL lets the tree crowns slide against the street & floor. */

const NIGHT = "#0b0d0a";
const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = '"Albert Sans", ui-sans-serif, system-ui, sans-serif';
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export interface HeroSceneConfig {
  src: string;
  depth: string;
  alt: string;
  ratio: number;
  focus: { u: number; v: number };
}

export interface ThermalBeat {
  place: string;
  timeLabel: string;
  wbgtC: number;
  statusNote: string;
  from: number;
  lines: string[];
}

export interface ForestPassageHeroProps {
  scene?: HeroSceneConfig;
  beats?: ThermalBeat[];
  ctaLabel?: string;
  ctaHref?: string;
  onEnterAtlas?: () => void;
  onEnterClock?: () => void;
  onOpenAudit?: () => void;
}

const DEFAULT_SCENE: HeroSceneConfig = {
  src: "/assets/hero/teduh-aerial.webp",
  depth: "/assets/hero/teduh-aerial-depth.webp",
  alt: "Foto udara koridor jalan tropis Indonesia dan atap genteng terik yang meluncur melewati sawah menuju kanopi beringin rindang dan pendopo teduh",
  ratio: 1080 / 1920,
  focus: { u: 0.49, v: 0.17 },
};

const TRAVEL = { wide: 1.6, tall: 1.9 };

const CAMERA = {
  at: [0, 0.3, 0.55, 0.8, 0.96, 1],
  fx: [0.52, 0.48, 0.51, 0.53, 0.5, 0.5],
  fy: [1, 0.6875, 0.427, 0.167, 0, 0],
  zoom: [1, 1.03, 1.05, 1.08, 1.1, 1.1],
};

const DEPTH = {
  gain: 3.4,
  slope: 0.5,
  maxOffset: 0.035,
  lead: 0.09,
  leadMax: 0.03,
  sway: 0.007,
  swayPeriod: 9,
  pointer: 24,
  landFrom: 0.8,
  landZoom: 0.16,
  landBoost: 0.35,
  landPush: 0.032,
  landPitch: (4 * Math.PI) / 180,
  maxPixels: 4_200_000,
};

const DEFAULT_BEATS: ThermalBeat[] = [
  {
    place: "08:00 WIB · ILUSI 32°C",
    timeLabel: "08:00 WIB",
    wbgtC: 26.4,
    statusNote: "Termometer tampak wajar",
    from: 0,
    lines: ["Termometer menunjuk 32°C.", "Terasa seperti hari biasa."],
  },
  {
    place: "10:00 WIB · 96,8% LUPUT",
    timeLabel: "10:00 WIB",
    wbgtC: 28.2,
    statusNote: "Melampaui NAB 27,5°C",
    from: 0.16,
    lines: ["Di bawah terik lembap tropis,", "96,8% hari bahaya luput dari termometer."],
  },
  {
    place: "12:00 WIB · 85 JUTA PEKERJA",
    timeLabel: "12:00 WIB",
    wbgtC: 29.4,
    statusNote: "Zona bahaya Permenaker",
    from: 0.34,
    lines: ["57,8% pekerja bertaruh di luar ruang —", "8 dari 10 belum terlindungi BPJS BPU."],
  },
  {
    place: "14:00 WIB · RP 201,8 T/THN",
    timeLabel: "14:00 WIB",
    wbgtC: 30.6,
    statusNote: "Stop kerja berat",
    from: 0.54,
    lines: ["Panas 20-tahunan era 1984", "kini datang hampir setiap tahun."],
  },
  {
    place: "TEDUH-ID · -82,4% BAHAYA",
    timeLabel: "Ruang Teduh",
    wbgtC: 26.8,
    statusNote: "Shift pagi + shelter + BPU",
    from: 0.74,
    lines: ["Baca WBGT-nya. Geser jam kerja,", "teduhkan jeda, lindungi lewat BPU."],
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

// Warm tropical humid haze in lower journey -> cooler shade mist near upper canopy
const CLOUDS: Cloud[] = [
  {
    band: "mid",
    from: 0.02,
    to: 0.36,
    left: 46,
    width: 58,
    height: 60,
    drift: [0, -5],
    peak: 0.38,
    tint: "248,231,208",
    puffs: [
      [30, 34, 42, 52, 0.9],
      [20, 24, 70, 40, 0.7],
      [15, 18, 22, 62, 0.55],
    ],
  },
  {
    band: "near",
    from: 0.3,
    to: 0.52,
    left: -12,
    width: 84,
    height: 84,
    drift: [-4, 8],
    peak: 0.32,
    tint: "244,235,222",
    puffs: [
      [26, 30, 40, 50, 0.85],
      [18, 22, 68, 60, 0.65],
      [14, 17, 18, 40, 0.5],
    ],
  },
  {
    band: "mid",
    from: 0.54,
    to: 0.92,
    left: 8,
    width: 64,
    height: 60,
    drift: [4, -4],
    peak: 0.38,
    tint: "224,242,235",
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
    v: 0.74,
    size: 0.34,
    aspect: 0.5,
    creep: 0.03,
    tint: "248,228,200",
    puffs: [
      [34, 30, 40, 52, 0.85],
      [22, 22, 70, 44, 0.65],
      [16, 18, 18, 60, 0.55],
    ],
  },
  {
    u: 0.68,
    v: 0.82,
    size: 0.26,
    aspect: 0.55,
    creep: -0.025,
    tint: "248,228,200",
    puffs: [
      [32, 30, 46, 50, 0.8],
      [20, 22, 22, 58, 0.55],
    ],
  },
  {
    u: 0.3,
    v: 0.46,
    size: 0.24,
    aspect: 0.55,
    creep: 0.02,
    tint: "234,240,234",
    puffs: [
      [26, 24, 42, 54, 0.75],
      [16, 18, 70, 42, 0.55],
      [12, 14, 22, 40, 0.45],
    ],
  },
  {
    u: 0.74,
    v: 0.22,
    size: 0.28,
    aspect: 0.55,
    creep: -0.02,
    tint: "220,242,235",
    puffs: [
      [30, 32, 44, 50, 0.85],
      [20, 22, 72, 58, 0.65],
      [14, 16, 20, 44, 0.5],
    ],
  },
];

const FLOOR_ALPHA = 0.25;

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
  const focal = 1.4 * Math.max(w, h);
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

/* ---------- plain camera fallback ---------- */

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

/* ---------- WebGL 6-step parallax occlusion camera ---------- */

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

  const int STEPS = 6;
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
    for (int k = 0; k < 2; k++) {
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
  vec2 uv = clamp(base - off * tB, uEdge, 1.0 - uEdge);
  gl_FragColor = vec4(texture2D(uPhoto, uv).rgb, 1.0);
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
    };
    gl.uniform1i(uni.photo, 0);
    gl.uniform1i(uni.depth, 1);
    gl.uniform1i(uni.mean, 2);
    gl.uniform2f(uni.relief, DEPTH.gain, DEPTH.slope);

    const textures: WebGLTexture[] = [];
    const maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
    let photoSize = { w: 1080, h: 1920 };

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
      stepSpring(lead, lx, ly, 60, dt);
      stepSpring(tilt, pointer.x, pointer.y, 28, dt);

      const phase = (clock / DEPTH.swayPeriod) * Math.PI * 2;
      const sway = DEPTH.sway * w;
      const [ox, oy] = softCap(
        lead.x + Math.cos(phase) * sway - tilt.x * DEPTH.pointer,
        lead.y + Math.sin(phase) * sway * 0.7 - tilt.y * DEPTH.pointer,
        DEPTH.maxOffset * w,
      );
      const strength = 1 + DEPTH.landBoost * land;

      gl.uniform2f(uni.stage, w, h);
      gl.uniform4f(uni.view, view.u0, view.v0, view.du, view.dv);
      gl.uniform2f(uni.offset, ox * strength, oy * strength);
      gl.uniform3f(uni.push, fx * w, fy * h, DEPTH.landPush * land);
      gl.uniform3f(uni.pitch, Math.sin(pitch), Math.cos(pitch), focal);
      gl.uniform2f(uni.edge, 0.5 / photoSize.w, 0.5 / photoSize.h);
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
      const ds = upload(1, shrink(depth, 270, 480), false);
      const ms = upload(2, shrink(depth, 9, 16), false);
      if (!ps || !ds || !ms || gl.getError() !== gl.NO_ERROR) {
        fallBack();
        return;
      }
      photoSize = ps;
      ready = true;
      frame(performance.now());
      cancelAnimationFrame(raf);
      animate(live, 1, {
        duration: 0.6,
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

/* ---------- atmospheric mist / tropical haze ---------- */

const puff = (tint: string) => ([rx, ry, x, y, a]: Puff) =>
  `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, rgba(${tint},${a}), rgba(${tint},${a * 0.5}) 35%, rgba(${tint},0) 100%)`;

const crispPuff = (tint: string) => ([rx, ry, x, y, a]: Puff) =>
  `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, rgba(${tint},${a}), rgba(${tint},${a * 0.5}) 40%, rgba(${tint},${a * 0.14}) 72%, rgba(${tint},0) 100%)`;

function MistCloud({ cloud, progress }: { cloud: Cloud; progress: MotionValue<number> }) {
  const t = useTransform(progress, (p) => clamp01((p - cloud.from) / (cloud.to - cloud.from)));
  const start = 10000 / cloud.height;
  const y = useTransform(t, (v) => `${start - v * (start + 100)}%`);
  const x = useTransform(t, (v) => `${cloud.drift[0] + (cloud.drift[1] - cloud.drift[0]) * v}%`);
  const scale = useTransform(t, (v) => 0.94 + v * 0.12);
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

/* ---------- TEDUH-ID wordmark ---------- */

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#teduh-workspace"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label="TEDUH-ID, Atlas Stres Panas Kerja"
      className="group inline-flex items-center gap-3 text-white outline-none focus-visible:ring-1 focus-visible:ring-white"
    >
      {/* Sun & Canopy Shield geometric icon on a 28 grid */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M3.5 17.5 C5.8 8.5, 22.2 8.5, 24.5 17.5 Z" />
        <path d="M14 17.5 V24.5" />
        <path d="M8.5 24.5 H19.5" />
        <circle cx="21.5" cy="6.2" r="2.3" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[26px] tracking-[-0.015em]" style={{ fontFamily: SERIF }}>
          TEDUH-ID
        </span>
        <span
          className="mt-[3px] text-[8.5px] font-medium uppercase tracking-[0.34em] text-white/75"
          style={{ fontFamily: SANS }}
        >
          Atlas Stres Panas
        </span>
      </span>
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
    : ({ type: "spring", stiffness: 240, damping: 20, mass: 0.9 } as const);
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
        className="flex h-12 items-center whitespace-nowrap rounded-full px-6 text-[15px] font-medium"
        style={isSurface ? { color: "transparent" } : { color: INK }}
        variants={isSurface ? pill : undefined}
        transition={{ duration: 0.3, ease: EASE_OUT }}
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
            variants={{ rest: { x: 0 }, open: { x: reduce ? 0 : 2 } }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <ArrowRight size={17} strokeWidth={1.8} aria-hidden />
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
      whileTap="open"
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

/* ---------- masked rolling headlines ---------- */

function Lines({
  beat,
  lead,
  last,
  ctaLabel,
  ctaHref,
  onEnterAtlas,
}: {
  beat: ThermalBeat;
  lead: number;
  last: boolean;
  ctaLabel: string;
  ctaHref: string;
  onEnterAtlas?: () => void;
}) {
  const group: Variants = {
    hidden: {},
    show: { transition: { delayChildren: lead, staggerChildren: 0.08 } },
    exit: { transition: { staggerChildren: 0.04 } },
  };
  const row: Variants = {
    hidden: { y: "105%" },
    show: { y: "0%", transition: { duration: 1, ease: EASE_OUT } },
    exit: { y: "-105%", transition: { duration: 0.42, ease: [0.5, 0, 0.75, 0] } },
  };

  return (
    <motion.div
      variants={group}
      initial="hidden"
      animate="show"
      exit="exit"
      className="col-start-1 row-start-1 self-end"
    >
      <p
        aria-hidden
        className="text-[clamp(32px,8.5cqw,44px)] leading-[1.06] tracking-[-0.01em] text-white @3xl:text-[clamp(48px,5cqw,78px)]"
        style={{ fontFamily: SERIF }}
      >
        {beat.lines.map((line) => (
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={row} className="block">
              {line}
            </motion.span>
          </span>
        ))}
      </p>
      {last ? (
        <div className="-m-1.5 mt-[18px] overflow-hidden p-1.5 @3xl:mt-[26px]">
          <motion.div variants={row}>
            <TrailButton label={ctaLabel} href={ctaHref} onClick={onEnterAtlas} />
          </motion.div>
        </div>
      ) : null}
    </motion.div>
  );
}

/* ---------- thermal WBGT TrailLine ---------- */

function TrailLine({
  beats,
  progress,
  index,
}: {
  beats: ThermalBeat[];
  progress: MotionValue<number>;
  index: number;
}) {
  const end = beats[beats.length - 1].from;
  const fill = useTransform(progress, (p) => clamp01(p / end));
  const hint = useTransform(progress, (p) => 1 - clamp01(p / 0.05));
  const current = beats[index];

  const wbgtColor =
    index === beats.length - 1
      ? "#5EEAD4"
      : current.wbgtC >= 30.5
        ? "#FCA5A5"
        : current.wbgtC >= 29.0
          ? "#FDBA74"
          : current.wbgtC >= 27.5
            ? "#FDE047"
            : "#6EE7B7";

  return (
    <div className="w-full @5xl:w-[340px]" style={{ fontFamily: SANS }}>
      <div className="flex items-baseline justify-between gap-4 text-[12px] text-white/75">
        <span className="relative block h-[1.5em] flex-1 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.span
              key={current.place}
              className="absolute inset-0 font-medium uppercase tracking-[0.14em] text-white"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              {current.place}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="tabular-nums font-mono font-semibold" style={{ color: wbgtColor }}>
          {current.wbgtC.toFixed(1).replace(".", ",")}°C WBGT
        </span>
      </div>

      <div className="relative mt-3 h-[3px] overflow-hidden rounded-full">
        <span className="absolute inset-0 bg-white/25" />
        <motion.span
          className="absolute inset-0 origin-left"
          style={{
            scaleX: fill,
            background: "linear-gradient(90deg, #34d399 0%, #fbbf24 42%, #ea580c 76%, #2dd4bf 100%)",
          }}
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between text-[12px] text-white/65">
        <span>{current.statusNote}</span>
        <motion.span className="hidden @3xl:inline" style={{ opacity: hint }}>
          Scroll untuk menelusuri ↓
        </motion.span>
      </div>
    </div>
  );
}

/* ---------- shared chrome ---------- */

function TopBar({
  onEnterAtlas,
  onEnterClock,
  onOpenAudit,
}: {
  onEnterAtlas?: () => void;
  onEnterClock?: () => void;
  onOpenAudit?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 @3xl:px-12 @3xl:pt-8">
      <Wordmark onClick={onEnterAtlas} />

      {/* Zero-friction quick-jump pills so mobile QR scanners & busy judges never get trapped scrolling */}
      <div className="flex flex-wrap items-center gap-2" style={{ fontFamily: SANS }}>
        <button
          type="button"
          onClick={onEnterAtlas}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 cursor-pointer"
        >
          <Map className="size-3.5" />
          <span>Langsung ke Atlas</span>
        </button>
        <button
          type="button"
          onClick={onEnterClock}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 bg-[#1F7A6E]/80 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-[#1F7A6E] cursor-pointer"
        >
          <SunMedium className="size-3.5" />
          <span>TEDUH-Clock Hari Ini</span>
        </button>
        {onOpenAudit ? (
          <button
            type="button"
            onClick={onOpenAudit}
            className="hidden @3xl:inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <BookOpen className="size-3.5" />
            <span>Buka Hitungannya</span>
          </button>
        ) : null}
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
        backgroundColor: "rgba(6,8,6,0.22)",
        backgroundImage:
          "linear-gradient(to top, rgba(6,8,6,0.68) 0%, rgba(6,8,6,0.28) 32%, rgba(6,8,6,0.08) 56%, rgba(6,8,6,0.24) 100%)",
      }}
    />
  );
}

function ScreenReaderBeats({ beats }: { beats: ThermalBeat[] }) {
  return (
    <ol className="sr-only">
      {beats.map((beat) => (
        <li key={beat.place}>
          {beat.place} ({beat.wbgtC}°C WBGT): {beat.lines.join(" ")}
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
  onEnterAtlas,
  onEnterClock,
  onOpenAudit,
  wrapRef,
}: {
  scene: HeroSceneConfig;
  beats: ThermalBeat[];
  ctaLabel: string;
  ctaHref: string;
  onEnterAtlas?: () => void;
  onEnterClock?: () => void;
  onOpenAudit?: () => void;
  wrapRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <section
      aria-label="TEDUH-ID — Panas yang Tak Terbaca Termometer"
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
          onEnterAtlas={onEnterAtlas}
          onEnterClock={onEnterClock}
          onOpenAudit={onOpenAudit}
        />
        <div className="px-5 pb-10 pt-20 @3xl:px-12 @3xl:pb-14">
          <ol className="grid gap-6 @3xl:grid-cols-2 @3xl:gap-x-16 @3xl:gap-y-10">
            {beats.map((beat) => (
              <li key={beat.place}>
                <p
                  className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/80"
                  style={{ fontFamily: SANS }}
                >
                  {beat.place} · {beat.wbgtC.toFixed(1)}°C WBGT
                </p>
                <p
                  className="mt-2 max-w-[18em] text-balance text-[clamp(24px,7cqw,32px)] leading-[1.08] text-white @3xl:text-[clamp(30px,3cqw,44px)]"
                  style={{ fontFamily: SERIF }}
                >
                  {beat.lines.join(" ")}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TrailButton label={ctaLabel} href={ctaHref} onClick={onEnterAtlas} />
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
  ctaLabel = "Masuk ke Atlas TEDUH-ID",
  ctaHref = "#teduh-workspace",
  onEnterAtlas,
  onEnterClock,
  onOpenAudit,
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
    stiffness: 75,
    damping: 24,
    mass: 0.48,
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
    const t = window.setTimeout(() => setIntroDone(true), 1200);
    return () => window.clearTimeout(t);
  }, [opened]);

  if (reduce) {
    return (
      <StillVersion
        scene={scene}
        beats={beats}
        ctaLabel={ctaLabel}
        ctaHref={ctaHref}
        onEnterAtlas={onEnterAtlas}
        onEnterClock={onEnterClock}
        onOpenAudit={onOpenAudit}
        wrapRef={wrapRef}
      />
    );
  }

  const chrome = {
    initial: { opacity: 0 },
    animate: opened ? { opacity: 1 } : { opacity: 0 },
    transition: { duration: 0.85, delay: 0.45, ease: "easeOut" as const },
  };

  return (
    <section
      aria-label="TEDUH-ID — Panas yang Tak Terbaca Termometer"
      className="relative w-full no-print"
      style={{ background: NIGHT }}
    >
      <ScreenReaderBeats beats={beats} />
      {/* Trimmed to 390vh on desktop / 270vh on mobile for snappy competition storytelling */}
      <div ref={wrapRef} data-track className="relative h-[270vh] md:h-[390vh] w-full">
        <div
          ref={stageRef}
          className="@container sticky top-0 h-[100svh] w-full overflow-hidden"
          style={{ background: NIGHT }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.07 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.07 }}
            transition={{
              opacity: { duration: 0.85, ease: "easeOut" },
              scale: { duration: 1.8, ease: EASE_OUT },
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
                onEnterAtlas={onEnterAtlas}
                onEnterClock={onEnterClock}
                onOpenAudit={onOpenAudit}
              />
            </motion.div>

            <div className="flex flex-col gap-6 px-5 pb-7 @3xl:px-12 @3xl:pb-12 @5xl:flex-row @5xl:items-end @5xl:justify-between @5xl:gap-12">
              <div className="grid min-h-[190px] @5xl:min-h-0">
                <AnimatePresence>
                  {opened ? (
                    <Lines
                      key={beats[index].place}
                      beat={beats[index]}
                      lead={introDone ? 0.28 : 0.5}
                      last={index === beats.length - 1}
                      ctaLabel={ctaLabel}
                      ctaHref={ctaHref}
                      onEnterAtlas={onEnterAtlas}
                    />
                  ) : null}
                </AnimatePresence>
              </div>
              <motion.div {...chrome} className="shrink-0">
                <TrailLine beats={beats} progress={progress} index={index} />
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

      {/* Smooth dark canopy to warm editorial transition */}
      <div
        aria-hidden
        className="h-14 w-full"
        style={{ background: "linear-gradient(to bottom, #0b0d0a 0%, #FAF8F5 100%)" }}
      />
    </section>
  );
}

export default ForestPassageHero;
