import type { Keputusan } from "@/lib/cocokkan";
import type { AuditSeksi, DinkesModul, HandoffBacaItem, LapanganModul, PeranId, PetaLapisan } from "@/types/temu";

const KEY_SESSION = "temu_tb_session_id";
const KEY_LAYER = "temu_tb_peta_lapisan";
const KEY_TOUR = "temu_tb_tur_selesai";
const KEY_LOCAL_JADWAL = "temu_tb_jadwal_lokal";
const KEY_PRIORITAS_BRIDGE = "temu_tb_prioritas_bridge";
const KEY_BACA_HANDOFF = "temu_tb_baca_handoff_v2";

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

export function getLocalSavedJadwalKey(): string {
  return KEY_LOCAL_JADWAL;
}

export interface PrioritasBridgePref {
  koreksiLintasBatas: boolean;
  hanyaSoloRaya: boolean;
}

export function savePrioritasBridge(pref: PrioritasBridgePref): void {
  try {
    window.localStorage.setItem(KEY_PRIORITAS_BRIDGE, JSON.stringify(pref));
  } catch {
    // ignore
  }
}

export function loadPrioritasBridge(): PrioritasBridgePref {
  try {
    const raw = window.localStorage.getItem(KEY_PRIORITAS_BRIDGE);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PrioritasBridgePref>;
      return {
        koreksiLintasBatas: parsed.koreksiLintasBatas ?? true,
        hanyaSoloRaya: parsed.hanyaSoloRaya ?? false,
      };
    }
  } catch {
    // ignore
  }
  return { koreksiLintasBatas: true, hanyaSoloRaya: false };
}

export function loadBacaHandoffs(): HandoffBacaItem[] {
  try {
    const raw = window.localStorage.getItem(KEY_BACA_HANDOFF);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? (arr as HandoffBacaItem[]) : [];
  } catch {
    return [];
  }
}

export function appendBacaHandoff(item: HandoffBacaItem): HandoffBacaItem[] {
  const cur = loadBacaHandoffs();
  const next = [item, ...cur.filter((x) => x.peserta_id !== item.peserta_id)].slice(0, 20);
  try {
    window.localStorage.setItem(KEY_BACA_HANDOFF, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function removeBacaHandoff(pesertaId: string): HandoffBacaItem[] {
  const next = loadBacaHandoffs().filter((x) => x.peserta_id !== pesertaId);
  try {
    window.localStorage.setItem(KEY_BACA_HANDOFF, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

function bacaJson<T>(key: string, kosong: T): T {
  try {
    return (JSON.parse(window.localStorage.getItem(key) ?? "null") as T) ?? kosong;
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
const KEY_DAMPINGI = "tb_catch_dampingi_v1";
export const loadKeputusan = () => bacaJson<Record<string, Keputusan>>(KEY_COCOKKAN, {});
export const saveKeputusan = (v: Record<string, Keputusan>) => tulisJson(KEY_COCOKKAN, v);
export const loadDampingi = () => bacaJson<string[]>(KEY_DAMPINGI, []);
export const saveDampingi = (v: string[]) => tulisJson(KEY_DAMPINGI, v);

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

const VALID_PERAN = new Set<PeranId>(["beranda", "dinkes", "lapangan", "audit"]);
const VALID_DINKES = new Set<DinkesModul>(["petakan", "cocokkan", "prioritaskan", "jadwalkan"]);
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
]);
const VALID_LAPISAN = new Set<PetaLapisan>(["wajah", "hilang", "celah"]);

export function defaultModulFor(peran: PeranId): string {
  if (peran === "dinkes") return "petakan";
  if (peran === "lapangan") return "baca";
  if (peran === "audit") return "validasi";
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
  const rawPeranParam = sp.get("peran");
  // Kompatibilitas tautan lama ?peran=lab -> audit
  const normalizedPeran = (rawPeranParam === "lab" ? "audit" : rawPeranParam) as PeranId | null;
  const peran: PeranId = normalizedPeran && VALID_PERAN.has(normalizedPeran) ? normalizedPeran : "beranda";

  const rawModul = sp.get("modul") ?? "";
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
    if (state.lapisan && state.lapisan !== "wajah") sp.set("lapisan", state.lapisan);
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
