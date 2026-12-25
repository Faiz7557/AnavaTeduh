import type { Keputusan } from "@/lib/cocokkan";
import type { AuditSeksi, DinkesModul, HasilBaca, Kawal, LapanganModul, PeranId, PetaLapisan } from "@/types/temu";

const KEY_LAYER = "temu_tb_peta_lapisan";
const KEY_TOUR = "temu_tb_tur_selesai";

export function loadSavedLayer(): PetaLapisan {
  try {
    const v = window.localStorage.getItem(KEY_LAYER);
    if (v === "wajah" || v === "hilang" || v === "celah") return v;
  } catch {
    // ignore
  }
  return "wajah";
}

export function saveLayerPref(lapisan: PetaLapisan): void {
  try {
    window.localStorage.setItem(KEY_LAYER, lapisan);
  } catch {
    // ignore
  }
}

export function getTourDone(): boolean {
  try {
    return window.localStorage.getItem(KEY_TOUR) === "1";
  } catch {
    return false;
  }
}

export function setTourDone(done: boolean): void {
  try {
    window.localStorage.setItem(KEY_TOUR, done ? "1" : "0");
  } catch {
    // ignore
  }
}

/** Data browser bisa berasal dari versi lama. Bentuk yang tidak cocok dianggap kosong. */
function bacaJson<T extends object>(key: string, kosong: T): T {
  try {
    const v: unknown = JSON.parse(window.localStorage.getItem(key) ?? "null");
    return v && typeof v === "object" && Array.isArray(v) === Array.isArray(kosong) ? (v as T) : kosong;
  } catch {
    return kosong;
  }
}
function tulisJson(key: string, v: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(v));
  } catch {
    // ignore
  }
}
const KEY_COCOKKAN = "tb_catch_cocokkan_v1";
const KEY_KAWAL = "tb_catch_kawal_v1";
const KEY_BACA = "tb_catch_baca_v1";
export const loadKeputusan = () => bacaJson<Record<string, Keputusan>>(KEY_COCOKKAN, {});
export const saveKeputusan = (v: Record<string, Keputusan>) => tulisJson(KEY_COCOKKAN, v);
export const loadKawal = () => bacaJson<Record<string, Kawal>>(KEY_KAWAL, {});
export const saveKawal = (v: Record<string, Kawal>) => tulisJson(KEY_KAWAL, v);
export const loadBaca = () => bacaJson<HasilBaca[]>(KEY_BACA, []);
export const saveBaca = (v: HasilBaca[]) => tulisJson(KEY_BACA, v);

/** Catatan yang memerankan anak Bu Rina: didiagnosis klinis di RS dan terbaca lewat resep, sama dengan poster. Namanya hanya tampil saat tur berjalan. */
export const ID_RINA = "C058";
export const ID_DARTO = "tur-darto";
/** Tur selalu mulai dari keadaan yang sama: kedua tokoh belum tercatat. Catatan lain tidak disentuh. */
export function mulaiTur(): void {
  const { [ID_RINA]: _r, ...putusan } = loadKeputusan();
  const { [ID_RINA]: _k, [ID_DARTO]: _d, ...kawal } = loadKawal();
  saveKeputusan(putusan);
  saveKawal(kawal);
  saveBaca(loadBaca().filter((x) => x.id !== ID_DARTO));
}

export interface RouteState {
  peran: PeranId;
  modul: string;
  lapisan: PetaLapisan;
  prov: string | null;
}

const VALID_PERAN = new Set<PeranId>(["beranda", "dinkes", "lapangan", "audit"]);
const VALID_DINKES = new Set<DinkesModul>(["petakan", "cocokkan", "jadwalkan"]);
const VALID_LAPANGAN = new Set<LapanganModul>(["baca", "lacak"]);
const VALID_AUDIT = new Set<AuditSeksi>([
  "validasi",
  "skenario",
  "cea",
  "kausal",
  "milp_ltfu",
  "klaim",
  "parameter",
  "unduh",
  "swasta",
  "segmen",
  "prioritas",
]);
const VALID_LAPISAN = new Set<PetaLapisan>(["wajah", "hilang", "celah"]);

export function defaultModulFor(peran: PeranId): string {
  if (peran === "dinkes") return "petakan";
  if (peran === "lapangan") return "baca";
  if (peran === "audit") return "validasi";
  return "";
}

export function parseRouteFromSearch(search: string): RouteState {
  const sp = new URLSearchParams(search);
  const rawPeranParam = sp.get("peran");
  // Kompatibilitas tautan lama ?peran=lab -> audit
  const normalizedPeran = (rawPeranParam === "lab" ? "audit" : rawPeranParam) as PeranId | null;
  let peran: PeranId = normalizedPeran && VALID_PERAN.has(normalizedPeran) ? normalizedPeran : "beranda";

  let rawModul = sp.get("modul") ?? "";
  if (peran === "dinkes" && rawModul === "prioritaskan") [peran, rawModul] = ["audit", "prioritas"]; // tautan lama
  let modul = defaultModulFor(peran);
  if (peran === "dinkes" && VALID_DINKES.has(rawModul as DinkesModul)) modul = rawModul;
  if (peran === "dinkes" && rawModul === "lapor") modul = "cocokkan"; // tautan lama
  if (peran === "lapangan" && VALID_LAPANGAN.has(rawModul as LapanganModul)) modul = rawModul;
  if (peran === "audit" && VALID_AUDIT.has(rawModul as AuditSeksi)) modul = rawModul;

  const rawLapisan = sp.get("lapisan") as PetaLapisan | null;
  const lapisan: PetaLapisan =
    rawLapisan && VALID_LAPISAN.has(rawLapisan) ? rawLapisan : loadSavedLayer();

  return {
    peran,
    modul,
    lapisan,
    prov: sp.get("prov") || null,
  };
}

export function buildSearchFromRoute(state: RouteState): string {
  const sp = new URLSearchParams();
  if (state.peran !== "beranda") {
    sp.set("peran", state.peran);
    if (state.modul) sp.set("modul", state.modul);
  }
  if (state.peran === "dinkes" && state.modul === "petakan") {
    if (state.lapisan && state.lapisan !== "wajah") sp.set("lapisan", state.lapisan);
    if (state.prov) sp.set("prov", state.prov);
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : window.location.pathname;
}
