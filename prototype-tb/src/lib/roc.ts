import type { RocPoint } from "@/types/temu";

export const CAD_INPUT_SIZE = 224;
export const IMAGENET_MEAN: [number, number, number] = [0.485, 0.456, 0.406];
export const IMAGENET_STD: [number, number, number] = [0.229, 0.224, 0.225];

/**
 * Interpolasi linier (se, sp) dari kurva ROC validasi (terurut ambang menurun atau menaik).
 */
export function interpolasiRoc(roc: RocPoint[], ambang: number): { se: number; sp: number } {
  if (roc.length === 0) return { se: 0, sp: 1 };
  const sorted = [...roc].sort((a, b) => a.ambang - b.ambang);
  if (ambang <= sorted[0].ambang) {
    return { se: sorted[0].se, sp: sorted[0].sp };
  }
  const last = sorted[sorted.length - 1];
  if (ambang >= last.ambang) {
    return { se: last.se, sp: last.sp };
  }

  for (let i = 0; i < sorted.length - 1; i += 1) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (ambang >= a.ambang && ambang <= b.ambang) {
      const span = b.ambang - a.ambang;
      const t = span > 1e-12 ? (ambang - a.ambang) / span : 0;
      return {
        se: a.se + t * (b.se - a.se),
        sp: a.sp + t * (b.sp - a.sp),
      };
    }
  }
  return { se: last.se, sp: last.sp };
}

/**
 * Perkiraan jumlah rujukan TCM per 150 orang disaring (kapasitas harian 1 unit)
 * berdasarkan prevalensi skrining (default 0,86%) serta Se/Sp pada ambang aktif.
 */
export function perkiraanRujukanHarian(se: number, sp: number, kapasitasOrang = 150, prevalensi = 0.0086): number {
  const propRujuk = prevalensi * se + (1 - prevalensi) * (1 - sp);
  return Math.round(kapasitasOrang * propRujuk);
}

/**
 * Konversi RGBA (Uint8ClampedArray / Uint8Array) -> Grayscale (BT.601 identik PIL Image.convert("L"))
 * -> Resize bilinear 224x224 (skema koordinat pusat piksel identik PIL.Image.BILINEAR)
 * -> Ulang 3 kanal -> Normalisasi ImageNet dalam layout NCHW float32.
 *
 * Dipakai bersama oleh cad.worker.ts dan uji paritas Vitest terhadap Python (TRD §11).
 */
export function preprocessRgbaToTensor(
  rgba: ArrayLike<number>,
  srcW: number,
  srcH: number,
  dstSize = CAD_INPUT_SIZE,
): Float32Array {
  // 1. Grayscale luminansi identik Pillow RGB->L: round(0.299*R + 0.587*G + 0.114*B)
  const gray = new Uint8Array(srcW * srcH);
  for (let i = 0, j = 0; i < gray.length; i += 1, j += 4) {
    const r = rgba[j];
    const g = rgba[j + 1];
    const b = rgba[j + 2];
    // PIL menggunakan fixed-point L = (R * 19595 + G * 38470 + B * 7471 + 0x8000) >> 16
    gray[i] = (r * 19595 + g * 38470 + b * 7471 + 32768) >> 16;
  }

  // 2. Separable bilinear resize (Pillow pixel-center convention, filter support scale >= 1)
  const resized = bilinearResizeGray(gray, srcW, srcH, dstSize, dstSize);

  // 3. Repeat 3 channels + ImageNet normalize in NCHW [1, 3, dstSize, dstSize]
  const area = dstSize * dstSize;
  const out = new Float32Array(3 * area);
  for (let c = 0; c < 3; c += 1) {
    const mean = IMAGENET_MEAN[c];
    const std = IMAGENET_STD[c];
    const offset = c * area;
    for (let i = 0; i < area; i += 1) {
      out[offset + i] = (resized[i] / 255 - mean) / std;
    }
  }
  return out;
}

function bilinearResizeGray(
  src: Uint8Array,
  srcW: number,
  srcH: number,
  dstW: number,
  dstH: number,
): Uint8Array {
  // Horizontal pass -> Float32Array[srcH * dstW]
  const tmp = new Float32Array(srcH * dstW);
  const scaleX = srcW / dstW;
  const filterScaleX = Math.max(1.0, scaleX);
  const supportX = 1.0 * filterScaleX;

  for (let dx = 0; dx < dstW; dx += 1) {
    const center = (dx + 0.5) * scaleX;
    const xmin = Math.max(0, Math.floor(center - supportX));
    const xmax = Math.min(srcW, Math.ceil(center + supportX));
    const weights: number[] = [];
    let wsum = 0;
    for (let sx = xmin; sx < xmax; sx += 1) {
      const dist = Math.abs(sx + 0.5 - center) / filterScaleX;
      const w = dist < 1.0 ? 1.0 - dist : 0.0;
      weights.push(w);
      wsum += w;
    }
    const inv = wsum > 0 ? 1 / wsum : 0;
    for (let y = 0; y < srcH; y += 1) {
      let acc = 0;
      const rowOff = y * srcW;
      for (let k = 0; k < weights.length; k += 1) {
        acc += src[rowOff + xmin + k] * weights[k];
      }
      tmp[y * dstW + dx] = acc * inv;
    }
  }

  // Vertical pass -> Uint8Array[dstH * dstW]
  const out = new Uint8Array(dstH * dstW);
  const scaleY = srcH / dstH;
  const filterScaleY = Math.max(1.0, scaleY);
  const supportY = 1.0 * filterScaleY;

  for (let dy = 0; dy < dstH; dy += 1) {
    const center = (dy + 0.5) * scaleY;
    const ymin = Math.max(0, Math.floor(center - supportY));
    const ymax = Math.min(srcH, Math.ceil(center + supportY));
    const weights: number[] = [];
    let wsum = 0;
    for (let sy = ymin; sy < ymax; sy += 1) {
      const dist = Math.abs(sy + 0.5 - center) / filterScaleY;
      const w = dist < 1.0 ? 1.0 - dist : 0.0;
      weights.push(w);
      wsum += w;
    }
    const inv = wsum > 0 ? 1 / wsum : 0;
    const outRow = dy * dstW;
    for (let dx = 0; dx < dstW; dx += 1) {
      let acc = 0;
      for (let k = 0; k < weights.length; k += 1) {
        acc += tmp[(ymin + k) * dstW + dx] * weights[k];
      }
      out[outRow + dx] = Math.max(0, Math.min(255, Math.round(acc * inv)));
    }
  }
  return out;
}

export function sigmoid(logit: number): number {
  const clamped = Math.max(-60, Math.min(60, logit));
  return 1 / (1 + Math.exp(-clamped));
}
