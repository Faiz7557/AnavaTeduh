import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { loadLacakCadangan } from "@/lib/data";
import type {
  FasilitasSwastaRow,
  JadwalDasarRow,
  JadwalSesiRow,
  KaskadeStep,
  PesertaTertunda,
} from "@/types/temu";

export type ModeLacak = "langsung" | "cadangan";
export type AksiTindakLanjut = "dihubungi_dahak_diambil" | "mulai_oat" | "tidak_dapat_dihubungi";

const TIMEOUT_MS = 4000;

let client: SupabaseClient | null | undefined;

export function getSupabaseClient(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  if (!url || !anonKey || url.includes("YOUR_PROJECT_REF") || anonKey.includes("YOUR_SUPABASE_ANON_KEY")) {
    client = null;
    return null;
  }
  client = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

async function withTimeout<T>(promise: PromiseLike<T>, ms = TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("Batas waktu koneksi Supabase 4 detik terlewati.")), ms);
    Promise.resolve(promise).then(
      (val) => {
        window.clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      },
    );
  });
}

export async function cekKoneksiSupabase(): Promise<ModeLacak> {
  const sb = getSupabaseClient();
  if (!sb) return "cadangan";
  try {
    const { data, error } = await withTimeout(sb.rpc("ping_demo"));
    if (error || data !== "ok") return "cadangan";
    return "langsung";
  } catch {
    return "cadangan";
  }
}

export async function fetchKaskadeDanTertunda(
  sessionId: string,
  kabKode: string,
): Promise<{ mode: ModeLacak; kaskade: KaskadeStep[]; tertunda: PesertaTertunda[] }> {
  const sb = getSupabaseClient();
  if (sb) {
    try {
      const [rKask, rTert] = await Promise.all([
        withTimeout(sb.rpc("rpc_kaskade", { p_session: sessionId, p_kab: kabKode })),
        withTimeout(sb.rpc("rpc_tertunda", { p_session: sessionId, p_kab: kabKode, p_batas: 50 })),
      ]);
      if (!rKask.error && !rTert.error && Array.isArray(rKask.data) && Array.isArray(rTert.data)) {
        return {
          mode: "langsung",
          kaskade: (rKask.data as { tahap: KaskadeStep["tahap"]; jumlah: number }[]).map((r) => ({
            tahap: r.tahap,
            jumlah: Number(r.jumlah),
          })),
          tertunda: (rTert.data as PesertaTertunda[]).map((r) => ({
            ...r,
            hari_tertunda: Number(r.hari_tertunda),
            skor_cad: r.skor_cad != null ? Number(r.skor_cad) : undefined,
          })),
        };
      }
    } catch {
      // jatuh ke mode cadangan
    }
  }
  const cad = await loadLacakCadangan();
  return {
    mode: "cadangan",
    kaskade: cad.kaskade[kabKode] ?? [],
    tertunda: cad.tertunda[kabKode] ?? [],
  };
}

export async function catatTindakLanjut(
  sessionId: string,
  pesertaId: string,
  aksi: AksiTindakLanjut,
  catatan?: string,
): Promise<{ ok: true; statusBaru: string } | { ok: false; error: string; kuotaHabis?: boolean }> {
  const sb = getSupabaseClient();
  if (!sb) {
    return {
      ok: false,
      error: "Mode cadangan aktif: pencatatan tindak lanjut nonaktif saat Supabase tidak tersambung.",
    };
  }
  try {
    const { data, error } = await withTimeout(
      sb.rpc("rpc_catat_tindak_lanjut", {
        p_session: sessionId,
        p_peserta: pesertaId,
        p_aksi: aksi,
        p_catatan: catatan?.trim() ? catatan.trim().slice(0, 200) : null,
      }),
    );
    if (error) {
      const msg = error.message || "Gagal mencatat tindak lanjut.";
      return { ok: false, error: msg, kuotaHabis: msg.toLowerCase().includes("kuota") };
    }
    return { ok: true, statusBaru: String(data) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Koneksi terputus." };
  }
}

export async function simpanJadwalSesi(
  sessionId: string,
  parameter: { unit: number; hari: number; c: number; eps: number },
  alokasi: { kab_kode: string; kab_kota: string; hari: number; kasus: number }[],
): Promise<{ ok: true; id: string } | { ok: false; error: string; kuotaHabis?: boolean }> {
  const sb = getSupabaseClient();
  if (!sb) {
    return {
      ok: false,
      error: "Mode cadangan aktif: simpan jadwal ke server nonaktif saat Supabase tidak tersambung.",
    };
  }
  try {
    const payloadAlokasi = alokasi.slice(0, 35).map((a) => ({
      kab_kode: a.kab_kode,
      kab_kota: a.kab_kota,
      hari: a.hari,
      kasus: Number(a.kasus.toFixed(1)),
    }));
    const { data, error } = await withTimeout(
      sb.rpc("rpc_simpan_jadwal", {
        p_session: sessionId,
        p_parameter: parameter,
        p_alokasi: payloadAlokasi,
      }),
    );
    if (error) {
      const msg = error.message || "Gagal menyimpan jadwal.";
      return { ok: false, error: msg, kuotaHabis: msg.toLowerCase().includes("kuota") };
    }
    return { ok: true, id: String(data) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Koneksi terputus." };
  }
}

export async function fetchJadwalOperasional(sessionId: string): Promise<{
  mode: ModeLacak;
  jadwalDasar: JadwalDasarRow[];
  jadwalSesi: JadwalSesiRow[];
}> {
  const sb = getSupabaseClient();
  if (sb) {
    try {
      const [rDasar, rSesi] = await Promise.all([
        withTimeout(sb.from("jadwal_dasar").select("id,unit_id,kab_kode,tanggal").order("tanggal", { ascending: true })),
        withTimeout(sb.rpc("rpc_jadwal_sesi", { p_session: sessionId })),
      ]);
      if (!rDasar.error && !rSesi.error && Array.isArray(rDasar.data)) {
        return {
          mode: "langsung",
          jadwalDasar: rDasar.data as JadwalDasarRow[],
          jadwalSesi: (rSesi.data as JadwalSesiRow[]) ?? [],
        };
      }
    } catch {
      // jatuh ke mode cadangan
    }
  }
  const cad = await loadLacakCadangan();
  return {
    mode: "cadangan",
    jadwalDasar: cad.jadwal_dasar,
    jadwalSesi: [],
  };
}

export async function fetchFasilitasSwasta(kabKode = "3310"): Promise<{
  mode: ModeLacak;
  rows: FasilitasSwastaRow[];
}> {
  const sb = getSupabaseClient();
  if (sb) {
    try {
      const { data, error } = await withTimeout(
        sb
          .from("fasilitas_swasta")
          .select("id,kab_kode,nama_sintetis,jenis,didiagnosis_2024,dilaporkan_sitb_2024")
          .eq("kab_kode", kabKode)
          .order("didiagnosis_2024", { ascending: false }),
      );
      if (!error && Array.isArray(data)) {
        return { mode: "langsung", rows: data as FasilitasSwastaRow[] };
      }
    } catch {
      // jatuh ke cadangan
    }
  }
  const cad = await loadLacakCadangan();
  return {
    mode: "cadangan",
    rows: cad.fasilitas_swasta.filter((r) => r.kab_kode === kabKode),
  };
}
