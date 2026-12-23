import type {
  CadMeta,
  CadSampleManifest,
  IndoGeoCollection,
  LacakCadangan,
  TemuTB,
} from "@/types/temu";

// Data dan kode dirilis bersama: tanya server dulu agar cache browser lama tidak dipakai kode baru
const SELALU_CEK: RequestInit = { cache: "no-cache" };

let cacheTemu: TemuTB | null = null;
let cacheGeo: IndoGeoCollection | null = null;
let cacheCadMeta: CadMeta | null = null;
let cacheCadSamples: CadSampleManifest | null = null;
let cacheCadangan: LacakCadangan | null = null;

function validateTemuTB(d: unknown): TemuTB {
  if (!d || typeof d !== "object") {
    throw new Error("Struktur temu_tb.json tidak valid.");
  }
  const obj = d as Partial<TemuTB>;
  const requiredKeys: (keyof TemuTB)[] = [
    "meta",
    "nasional",
    "provinsi",
    "jateng",
    "triangulasi",
    "klaim",
    "parameter",
    "larangan_klaim",
  ];
  for (const k of requiredKeys) {
    if (!(k in obj) || obj[k] == null) {
      throw new Error(`Kunci wajib '${k}' tidak ditemukan di temu_tb.json.`);
    }
  }
  if (!Array.isArray(obj.provinsi) || obj.provinsi.length !== 38) {
    throw new Error("Data provinsi tidak lengkap (harus 38 provinsi).");
  }
  if (!Array.isArray(obj.jateng) || obj.jateng.length !== 35) {
    throw new Error("Data kab/kota Jawa Tengah tidak lengkap (harus 35 wilayah).");
  }
  return obj as TemuTB;
}

export async function loadTemuTB(): Promise<TemuTB> {
  if (cacheTemu) return cacheTemu;
  const res = await fetch("/data/temu_tb.json", SELALU_CEK);
  if (!res.ok) throw new Error(`Gagal memuat data inti (HTTP ${res.status}).`);
  const parsed = validateTemuTB(await res.json());
  cacheTemu = parsed;
  return parsed;
}

export async function loadIndoGeo(): Promise<IndoGeoCollection> {
  if (cacheGeo) return cacheGeo;
  const res = await fetch("/data/indo_38_simple.geojson");
  if (!res.ok) throw new Error(`Gagal memuat peta 38 provinsi (HTTP ${res.status}).`);
  const parsed = (await res.json()) as IndoGeoCollection;
  cacheGeo = parsed;
  return parsed;
}

export async function loadCadMeta(): Promise<CadMeta> {
  if (cacheCadMeta) return cacheCadMeta;
  const res = await fetch("/cad/meta.json");
  if (!res.ok) throw new Error(`Gagal memuat metadata CAD (HTTP ${res.status}).`);
  const parsed = (await res.json()) as CadMeta;
  cacheCadMeta = parsed;
  return parsed;
}

export async function loadCadSamples(): Promise<CadSampleManifest> {
  if (cacheCadSamples) return cacheCadSamples;
  const res = await fetch("/cad/sampel/manifest.json");
  if (!res.ok) throw new Error(`Gagal memuat galeri contoh CAD (HTTP ${res.status}).`);
  const parsed = (await res.json()) as CadSampleManifest;
  cacheCadSamples = parsed;
  return parsed;
}

export async function loadLacakCadangan(): Promise<LacakCadangan> {
  if (cacheCadangan) return cacheCadangan;
  const res = await fetch("/data/lacak_cadangan.json", SELALU_CEK);
  if (!res.ok) throw new Error(`Gagal memuat salinan cadangan Lacak (HTTP ${res.status}).`);
  const parsed = (await res.json()) as LacakCadangan;
  cacheCadangan = parsed;
  return parsed;
}

export function clearDataCache(): void {
  cacheTemu = null;
  cacheGeo = null;
  cacheCadMeta = null;
  cacheCadSamples = null;
  cacheCadangan = null;
}
