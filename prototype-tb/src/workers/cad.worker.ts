/// <reference lib="webworker" />
/**
 * Web Worker inferensi CAD lokal (ResNet-18 TBX11K FP16 via onnxruntime-web WASM).
 *
 * Prinsip privasi & kinerja (TRD §5.2 & §7):
 * - Citra TIDAK PERNAH dikirim ke server; 100% pemrosesan di perangkat pengguna.
 * - Tidak ada `fetch` keluar origin; bobot `/cad/model_fp16.onnx` & WASM `/ort/` hanya dari `'self'`.
 * - Model di-cache di Cache Storage untuk kunjungan berikutnya.
 * - Single-threaded WASM (`numThreads = 1`) sehingga tidak butuh header COOP/COEP.
 */

import * as ort from "onnxruntime-web";
import { CAD_INPUT_SIZE, preprocessRgbaToTensor, sigmoid } from "@/lib/roc";

const MODEL_URL = "/cad/model_fp16.onnx";
const CACHE_NAME = "temu-tb-cad-v1";

type WorkerInMsg =
  | { type: "init" }
  | { type: "infer"; id: string; width: number; height: number; rgba: ArrayBuffer };

type WorkerOutMsg =
  | { type: "progress"; loaded: number; total: number; cached: boolean }
  | { type: "ready"; backend: string; loadMs: number }
  | { type: "result"; id: string; skor: number; logit: number; inferMs: number }
  | { type: "error"; id?: string; message: string };

let session: ort.InferenceSession | null = null;
let activeBackend = "wasm";

function post(msg: WorkerOutMsg): void {
  self.postMessage(msg);
}

async function fetchModelBytes(): Promise<Uint8Array> {
  // 1. Cek Cache Storage lokal (origin sendiri)
  if ("caches" in self) {
    try {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(MODEL_URL);
      if (hit) {
        const buf = await hit.arrayBuffer();
        post({ type: "progress", loaded: buf.byteLength, total: buf.byteLength, cached: true });
        return new Uint8Array(buf);
      }
    } catch {
      // Lanjut unduh langsung dari origin sendiri
    }
  }

  // 2. Unduh dari origin sendiri dengan laporan progres
  const res = await fetch(MODEL_URL, { credentials: "same-origin" });
  if (!res.ok) {
    throw new Error(`Gagal mengunduh model CAD (HTTP ${res.status}).`);
  }
  const total = Number(res.headers.get("content-length") ?? 0);
  if (!res.body) {
    const buf = await res.arrayBuffer();
    post({ type: "progress", loaded: buf.byteLength, total: buf.byteLength, cached: false });
    return new Uint8Array(buf);
  }

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let loaded = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      loaded += value.byteLength;
      post({ type: "progress", loaded, total: total || loaded, cached: false });
    }
  }

  const full = new Uint8Array(loaded);
  let offset = 0;
  for (const ch of chunks) {
    full.set(ch, offset);
    offset += ch.byteLength;
  }

  // 3. Simpan ke Cache Storage untuk kunjungan berikutnya
  if ("caches" in self) {
    try {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(
        MODEL_URL,
        new Response(full.buffer.slice(0), {
          headers: { "Content-Type": "application/octet-stream" },
        }),
      );
    } catch {
      // Abaikan bila kuota cache terbatas
    }
  }
  return full;
}

async function ensureSession(): Promise<void> {
  if (session) return;
  const t0 = performance.now();

  ort.env.wasm.numThreads = 1;
  ort.env.wasm.simd = true;
  ort.env.wasm.wasmPaths = "/ort/";

  const bytes = await fetchModelBytes();

  // Coba WebGPU bila tersedia, fallback otomatis ke WASM SIMD; optimasi graf penuh
  const hasWebGpu = typeof navigator !== "undefined" && "gpu" in navigator;
  if (hasWebGpu) {
    try {
      session = await ort.InferenceSession.create(bytes, {
        executionProviders: ["webgpu", "wasm"],
        graphOptimizationLevel: "all",
      });
      activeBackend = "webgpu/wasm";
    } catch {
      session = await ort.InferenceSession.create(bytes, {
        executionProviders: ["wasm"],
        graphOptimizationLevel: "all",
      });
      activeBackend = "wasm";
    }
  } else {
    session = await ort.InferenceSession.create(bytes, {
      executionProviders: ["wasm"],
      graphOptimizationLevel: "all",
    });
    activeBackend = "wasm";
  }

  // Pemanasan 1x agar kompilasi shader/WASM selesai saat inisialisasi (bukan saat inferensi citra pengguna)
  const warmup = new ort.Tensor("float32", new Float32Array(3 * CAD_INPUT_SIZE * CAD_INPUT_SIZE), [
    1,
    3,
    CAD_INPUT_SIZE,
    CAD_INPUT_SIZE,
  ]);
  await session.run({ citra: warmup });

  post({ type: "ready", backend: activeBackend, loadMs: Math.round(performance.now() - t0) });
}

self.onmessage = async (event: MessageEvent<WorkerInMsg>) => {
  const msg = event.data;
  try {
    if (msg.type === "init") {
      await ensureSession();
      return;
    }
    if (msg.type === "infer") {
      await ensureSession();
      const t0 = performance.now();
      const rgba = new Uint8ClampedArray(msg.rgba);
      const tensorData = preprocessRgbaToTensor(rgba, msg.width, msg.height, CAD_INPUT_SIZE);
      const inputTensor = new ort.Tensor("float32", tensorData, [1, 3, CAD_INPUT_SIZE, CAD_INPUT_SIZE]);
      const outputs = await session!.run({ citra: inputTensor });
      const rawOut = outputs.logit ?? outputs[Object.keys(outputs)[0]];
      const logitVal = Number((rawOut.data as Float32Array)[0]);
      const skor = sigmoid(logitVal);
      const inferMs = Math.round(performance.now() - t0);
      post({ type: "result", id: msg.id, skor, logit: logitVal, inferMs });
    }
  } catch (err) {
    post({
      type: "error",
      id: msg.type === "infer" ? msg.id : undefined,
      message: err instanceof Error ? err.message : "Galat saat menjalankan model CAD lokal.",
    });
  }
};
