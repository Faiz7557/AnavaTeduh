import type { DinkesModul, LabModul, LapanganModul, PeranId, PetaLapisan } from "@/types/temu";

const KEY_SESSION = "temu_tb_session_id";
const KEY_LAYER = "temu_tb_peta_lapisan";
const KEY_TOUR = "temu_tb_tur_selesai";
const KEY_LOCAL_JADWAL = "temu_tb_jadwal_lokal";

function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function getSessionId(): string {
  try {
    const existing = window.localStorage.getItem(KEY_SESSION);
    if (existing && /^[0-9a-f-]{36}$/i.test(existing)) return existing;
    const fresh = generateUuidV4();
    window.localStorage.setItem(KEY_SESSION, fresh);
    return fresh;
  } catch {
    return generateUuidV4();
  }
}

export function resetSessionId(): string {
  const fresh = generateUuidV4();
  try {
    window.localStorage.setItem(KEY_SESSION, fresh);
  } catch {
    // ignore storage errors
  }
  return fresh;
}

export function loadSavedLayer(): PetaLapisan {
  try {
    const v = window.localStorage.getItem(KEY_LAYER);
    if (v === "hilang" || v === "celah" || v === "tipologi" || v === "lisa") return v;
  } catch {
    // ignore
  }
  return "hilang";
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

export function getLocalSavedJadwalKey(): string {
  return KEY_LOCAL_JADWAL;
}

export interface RouteState {
  peran: PeranId;
  modul: string;
  lapisan: PetaLapisan;
  prov: string | null;
  kab: string | null;
  u: number | null;
  h: number | null;
  c: number | null;
  e: number | null;
}

const VALID_PERAN = new Set<PeranId>(["beranda", "dinkes", "lapangan", "lab"]);
const VALID_DINKES = new Set<DinkesModul>(["petakan", "prioritaskan", "jadwalkan", "lapor"]);
const VALID_LAPANGAN = new Set<LapanganModul>(["baca", "lacak"]);
const VALID_LAB = new Set<LabModul>(["validasi", "klaim", "parameter", "skenario", "cea", "kausal", "unduh"]);
const VALID_LAPISAN = new Set<PetaLapisan>(["hilang", "celah", "tipologi", "lisa"]);

export function defaultModulFor(peran: PeranId): string {
  if (peran === "dinkes") return "petakan";
  if (peran === "lapangan") return "baca";
  if (peran === "lab") return "validasi";
  return "";
}

function parseIntClamp(raw: string | null, min: number, max: number): number | null {
  if (!raw) return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  const r = Math.round(n);
  if (r < min || r > max) return null;
  return r;
}

export function parseRouteFromSearch(search: string): RouteState {
  const sp = new URLSearchParams(search);
  const rawPeran = sp.get("peran") as PeranId | null;
  const peran: PeranId = rawPeran && VALID_PERAN.has(rawPeran) ? rawPeran : "beranda";

  const rawModul = sp.get("modul") ?? "";
  let modul = defaultModulFor(peran);
  if (peran === "dinkes" && VALID_DINKES.has(rawModul as DinkesModul)) modul = rawModul;
  if (peran === "lapangan" && VALID_LAPANGAN.has(rawModul as LapanganModul)) modul = rawModul;
  if (peran === "lab" && VALID_LAB.has(rawModul as LabModul)) modul = rawModul;

  const rawLapisan = sp.get("lapisan") as PetaLapisan | null;
  const lapisan: PetaLapisan =
    rawLapisan && VALID_LAPISAN.has(rawLapisan) ? rawLapisan : loadSavedLayer();

  return {
    peran,
    modul,
    lapisan,
    prov: sp.get("prov") || null,
    kab: sp.get("kab") || null,
    u: parseIntClamp(sp.get("u"), 1, 8),
    h: parseIntClamp(sp.get("h"), 100, 240),
    c: parseIntClamp(sp.get("c"), 80, 250),
    e: parseIntClamp(sp.get("e"), 3, 20),
  };
}

export function buildSearchFromRoute(state: RouteState): string {
  const sp = new URLSearchParams();
  if (state.peran !== "beranda") {
    sp.set("peran", state.peran);
    if (state.modul) sp.set("modul", state.modul);
  }
  if (state.peran === "dinkes" && state.modul === "petakan") {
    if (state.lapisan && state.lapisan !== "hilang") sp.set("lapisan", state.lapisan);
    if (state.prov) sp.set("prov", state.prov);
  }
  if (state.kab && (state.modul === "prioritaskan" || state.modul === "lacak")) {
    sp.set("kab", state.kab);
  }
  if (state.peran === "dinkes" && state.modul === "jadwalkan") {
    if (state.u !== null) sp.set("u", String(state.u));
    if (state.h !== null) sp.set("h", String(state.h));
    if (state.c !== null) sp.set("c", String(state.c));
    if (state.e !== null) sp.set("e", String(state.e));
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : window.location.pathname;
}
