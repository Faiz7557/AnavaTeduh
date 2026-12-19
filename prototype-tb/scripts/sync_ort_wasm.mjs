import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "node_modules", "onnxruntime-web", "dist");
const dstDir = path.join(root, "public", "ort");

if (!fs.existsSync(srcDir)) {
  console.warn("[sync-ort] onnxruntime-web/dist belum tersedia; lewati.");
  process.exit(0);
}

const NEEDED = new Set([
  "ort-wasm-simd-threaded.jsep.wasm",
  "ort-wasm-simd-threaded.jsep.mjs",
  "ort-wasm-simd-threaded.wasm",
  "ort-wasm-simd-threaded.mjs",
]);

fs.rmSync(dstDir, { recursive: true, force: true });
fs.mkdirSync(dstDir, { recursive: true });
const files = fs.readdirSync(srcDir).filter((f) => NEEDED.has(f));
for (const file of files) {
  fs.copyFileSync(path.join(srcDir, file), path.join(dstDir, file));
}
console.log(`[sync-ort] Disalin ${files.length} berkas runtime WASM inti ke public/ort/`);
