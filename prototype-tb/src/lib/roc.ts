import type { OodBatasBrowser, RocPoint } from "@/types/temu";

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
 * Kalibrasi Platt pada skor probabilitas mentah model ONNX:
 *   p_platt = sigmoid(a * logit(p_raw) + b)
 */
export function kalibrasiPlatt(probRaw: number, plattA = 0.97378, plattB = -3.0829): number {
  const p = Math.max(1e-6, Math.min(1 - 1e-6, probRaw));
  const logit = Math.log(p / (1 - p));
  return sigmoid(plattA * logit + plattB);
}

export type ZonaTriase = "rendah" | "zona_abu_dokter" | "langsung_tcm";

export interface HasilTriZona {
  zona: ZonaTriase;
  judul: string;
  aksi: string;
}

/**
 * Keputusan triase 3-zona (WHO/TDR & Model 3 v2):
 *  - skor < tLow       -> Rendah (edukasi / pantau gejala)
 *  - tLow <= skor < tHigh -> Zona abu-abu (baca dokter / teleradiologi)
 *  - skor >= tHigh     -> Langsung rujuk TCM
 */
export function klasifikasiTriZona(skor: number, tLow: number, tHigh: number): HasilTriZona {
  if (skor >= tHigh) {
    return {
      zona: "langsung_tcm",
      judul: "Zona Tinggi — Langsung Rujuk TCM",
      aksi: "Ambil spesimen dahak hari ini untuk konfirmasi molekuler TCM & daftarkan ke antrean Lacak.",
    };
  }
  if (skor >= tLow) {
    return {
      zona: "zona_abu_dokter",
      judul: "Zona Abu-Abu — Tinjauan Dokter / Radiolog",
      aksi: "Skor berada di pita ketidakpastian. Minta pembacaan klinis dokter sebelum memutuskan TCM.",
    };
  }
  return {
    zona: "rendah",
    judul: "Zona Rendah — Tidak Perlu TCM Hari Ini",
    aksi: "Edukasi tanda bahaya TB dan anjurkan pemeriksaan ulang bila gejala batuk > 2 minggu menetap.",
  };
}

export interface InputGerbangKlinisWho {
  usia: number;
  riwayatTb: boolean;
  gejala: "bergejala" | "tanpa_gejala";
}

export interface HasilGerbangKlinisWho {
  cadDiizinkan: boolean;
  wajibBacaDokter: boolean;
  level: "blokir" | "peringatan" | "aman";
  pesanUtama: string;
  catatan: string[];
  profilDisarankan: "lapangan_standar" | "subgrup_lansia_60" | "subgrup_riwayat_tb";
}

/**
 * Gerbang klinis pra-triase sesuai WHO Consolidated Guidelines on TB Screening (2021):
 * - CAD hanya direkomendasikan untuk usia >= 15 tahun.
 * - Riwayat TB sebelumnya menurunkan spesifisitas CAD secara tajam karena fibrosis/parut.
 * - Usia >= 60 tahun menurunkan spesifisitas CAD sehingga beban TCM meningkat.
 */
export function evaluasiGerbangKlinisWho(input: InputGerbangKlinisWho): HasilGerbangKlinisWho {
  const catatan: string[] = [];

  if (input.usia < 15) {
    return {
      cadDiizinkan: false,
      wajibBacaDokter: true,
      level: "blokir",
      pesanUtama: "CAD tidak berlaku untuk usia < 15 tahun (WHO 2021). Alihkan ke jalur klinis TB anak.",
      catatan: [
        "Gunakan Sistem Skoring TB Anak Kemenkes, uji tuberkulin/IGRA, dan evaluasi kontak serumah.",
        "Bila kontak serumah kasus TCM+ dan tanpa tanda TB aktif, evaluasi kelayakan TPT 3HP.",
      ],
      profilDisarankan: "lapangan_standar",
    };
  }

  let wajibBacaDokter = false;
  let profilDisarankan: HasilGerbangKlinisWho["profilDisarankan"] = "lapangan_standar";

  if (input.riwayatTb) {
    wajibBacaDokter = true;
    profilDisarankan = "subgrup_riwayat_tb";
    catatan.push(
      "Riwayat TB sebelumnya menyebabkan jaringan parut/fibrosis: spesifisitas CAD lapangan turun hingga ~24% (≈114 tes TCM/150 orang). Wajib dibaca dokter.",
    );
  } else if (input.usia >= 60) {
    profilDisarankan = "subgrup_lansia_60";
    catatan.push(
      "Usia ≥ 60 tahun cenderung memiliki perubahan paru terkait usia: spesifisitas CAD turun ke ~57% (≈65 tes TCM/150 orang).",
    );
  }

  if (input.gejala === "tanpa_gejala") {
    catatan.push(
      "Peserta tanpa gejala batuk: rontgen + CAD justru bernilai tinggi karena ~40–50% TB di Survei Prevalensi bersifat subklinis.",
    );
  } else {
    catatan.push(
      "Peserta bergejala aktif: bila gejala sangat sugestif TB, dokter tetap dapat merujuk TCM meski skor CAD rendah.",
    );
  }

  return {
    cadDiizinkan: true,
    wajibBacaDokter,
    level: wajibBacaDokter ? "peringatan" : "aman",
    pesanUtama: wajibBacaDokter
      ? "CAD boleh dijalankan sebagai penunjang, tetapi WAJIB ditinjau dokter karena riwayat TB lama."
      : "Memenuhi kriteria usia ≥ 15 tahun untuk triase rontgen dada + CAD.",
    catatan,
    profilDisarankan,
  };
}

export interface HasilOodGate {
  lolos: boolean;
  penalti: number;
  alasan: string[];
  metrik: {
    chroma_mean: number;
    std_lum: number;
    dyn_range: number;
    entropy: number;
    bilateral_corr: number;
    edge_mean: number;
    frac_clip_hi: number;
  };
}

const DEFAULT_OOD_BATAS: OodBatasBrowser = {
  max_chroma_mean: 0.08,
  min_std_lum: 0.08,
  min_dyn_range: 0.3,
  min_entropy: 3.2,
  min_bilateral_corr: 0.25,
  max_edge_mean: 0.14,
  max_frac_clip_hi: 0.45,
};

/**
 * Gerbang kualitas & OOD citra di browser (Canvas 2D) — port langsung dari Model 3 v2
 * (AUROC 0,9972; 100% foto CXR nyata lolos, 86,9% citra non-CXR/buram ditolak).
 */
export function cekOodQualityGate(
  rgba: ArrayLike<number>,
  srcW: number,
  srcH: number,
  batas: OodBatasBrowser = DEFAULT_OOD_BATAS,
): HasilOodGate {
  // Downsample cepat ke grid 128x128 agar O(16.384) piksel (< 2 ms)
  const size = 128;
  const nPix = size * size;
  const lum = new Float32Array(nPix);
  let chromaSum = 0;
  let lumSum = 0;
  let clipHi = 0;
  const hist = new Uint32Array(32);

  for (let y = 0; y < size; y += 1) {
    const sy = Math.min(srcH - 1, Math.floor(((y + 0.5) * srcH) / size));
    for (let x = 0; x < size; x += 1) {
      const sx = Math.min(srcW - 1, Math.floor(((x + 0.5) * srcW) / size));
      const idx4 = (sy * srcW + sx) * 4;
      const r = rgba[idx4] / 255;
      const g = rgba[idx4 + 1] / 255;
      const b = rgba[idx4 + 2] / 255;
      const mx = Math.max(r, g, b);
      const mn = Math.min(r, g, b);
      chromaSum += mx - mn;

      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      const pIdx = y * size + x;
      lum[pIdx] = l;
      lumSum += l;
      if (l > 0.98) clipHi += 1;
      const bin = Math.min(31, Math.floor(l * 32));
      hist[bin] += 1;
    }
  }

  const chroma_mean = chromaSum / nPix;
  const lumMean = lumSum / nPix;
  let varSum = 0;
  for (let i = 0; i < nPix; i += 1) {
    const d = lum[i] - lumMean;
    varSum += d * d;
  }
  const std_lum = Math.sqrt(varSum / nPix);

  // Rentang dinamis P98 - P02
  const sortedLum = Float32Array.from(lum).sort();
  const dyn_range = sortedLum[Math.floor(nPix * 0.98)] - sortedLum[Math.floor(nPix * 0.02)];

  // Entropi 32-bin
  let entropy = 0;
  for (let b = 0; b < 32; b += 1) {
    if (hist[b] > 0) {
      const p = hist[b] / nPix;
      entropy -= p * Math.log2(p);
    }
  }

  // Simetri bilateral kiri vs cermin kanan
  const half = size >> 1;
  let sumL = 0;
  let sumR = 0;
  const countHalf = size * half;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < half; x += 1) {
      sumL += lum[y * size + x];
      sumR += lum[y * size + (size - 1 - x)];
    }
  }
  const meanL = sumL / countHalf;
  const meanR = sumR / countHalf;
  let cov = 0;
  let vL = 0;
  let vR = 0;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < half; x += 1) {
      const dl = lum[y * size + x] - meanL;
      const dr = lum[y * size + (size - 1 - x)] - meanR;
      cov += dl * dr;
      vL += dl * dl;
      vR += dr * dr;
    }
  }
  const bilateral_corr = vL > 1e-9 && vR > 1e-9 ? cov / Math.sqrt(vL * vR) : 0;

  // Kepadatan tepi rata-rata
  let edgeSum = 0;
  let edgeCount = 0;
  for (let y = 1; y < size - 1; y += 1) {
    for (let x = 1; x < size - 1; x += 1) {
      const gx = lum[y * size + (x + 1)] - lum[y * size + (x - 1)];
      const gy = lum[(y + 1) * size + x] - lum[(y - 1) * size + x];
      edgeSum += Math.hypot(gx, gy) * 0.5;
      edgeCount += 1;
    }
  }
  const edge_mean = edgeSum / Math.max(1, edgeCount);
  const frac_clip_hi = clipHi / nPix;

  let penalti = 0;
  const alasan: string[] = [];

  if (chroma_mean > batas.max_chroma_mean) {
    penalti += 2.0;
    alasan.push(`Citra berwarna (saturasi ${(chroma_mean * 100).toFixed(1)}%), bukan foto rontgen skala abu-abu.`);
  }
  if (std_lum < batas.min_std_lum) {
    penalti += 1.5;
    alasan.push(`Kontras terlalu datar (SD luminansi ${std_lum.toFixed(2)} < ${batas.min_std_lum}).`);
  }
  if (dyn_range < batas.min_dyn_range) {
    penalti += 1.0;
    alasan.push(`Rentang dinamis sempit (${dyn_range.toFixed(2)} < ${batas.min_dyn_range}), foto kemungkinan buram atau terlalu gelap/terang.`);
  }
  if (entropy < batas.min_entropy) {
    penalti += 1.2;
    alasan.push(`Informasi tekstur terlalu rendah (entropi ${entropy.toFixed(2)} < ${batas.min_entropy}).`);
  }
  if (bilateral_corr < batas.min_bilateral_corr) {
    penalti += 1.0;
    alasan.push(`Simetri dada kiri-kanan rendah (r = ${bilateral_corr.toFixed(2)}), kemungkinan foto miring, terpotong, atau bukan rontgen dada PA.`);
  }
  if (edge_mean > batas.max_edge_mean) {
    penalti += 1.2;
    alasan.push(`Noise / tepi tajam berlebihan (${edge_mean.toFixed(3)} > ${batas.max_edge_mean}), menyerupai tangkapan layar/dokumen.`);
  }
  if (frac_clip_hi > batas.max_frac_clip_hi) {
    penalti += 1.0;
    alasan.push(`Area putih berlebih (${(frac_clip_hi * 100).toFixed(0)}%), foto overexposed atau latar kertas putih.`);
  }

  return {
    lolos: penalti < 1.0,
    penalti: Number(penalti.toFixed(2)),
    alasan,
    metrik: {
      chroma_mean: Number(chroma_mean.toFixed(4)),
      std_lum: Number(std_lum.toFixed(4)),
      dyn_range: Number(dyn_range.toFixed(4)),
      entropy: Number(entropy.toFixed(3)),
      bilateral_corr: Number(bilateral_corr.toFixed(3)),
      edge_mean: Number(edge_mean.toFixed(4)),
      frac_clip_hi: Number(frac_clip_hi.toFixed(3)),
    },
  };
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
