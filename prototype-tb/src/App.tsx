import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Compass, Info, RefreshCw } from "lucide-react";
import { RingkasanKebijakanPrint } from "@/components/ringkasan-kebijakan-print";
import { TentangDataDialog } from "@/components/tentang-data-dialog";
import { TOUR_STEPS, TurDuaMenit } from "@/components/tur-dua-menit";
import { Button } from "@/components/ui/button";
import { BerandaView } from "@/features/beranda/BerandaView";
import type { ParameterAlokasi } from "@/lib/alokasi";
import { loadTemuTB } from "@/lib/data";
import {
  buildSearchFromRoute,
  defaultModulFor,
  getSessionId,
  parseRouteFromSearch,
  resetSessionId,
  saveLayerPref,
  setTourDone,
  type RouteState,
} from "@/lib/sesi";
import { cn } from "@/lib/utils";
import type {
  DinkesModul,
  LabModul,
  LapanganModul,
  PeranId,
  PetaLapisan,
  TemuTB,
} from "@/types/temu";

// Peran dimuat malas agar bundel awal Beranda < 300 KB gzip (TRD §10)
const DinkesView = lazy(() => import("@/features/dinkes/DinkesView"));
const LapanganView = lazy(() => import("@/features/lapangan/LapanganView"));
const LabView = lazy(() => import("@/features/lab/LabView"));

const ROLE_OPTIONS: { id: PeranId; label: string }[] = [
  { id: "beranda", label: "Beranda" },
  { id: "dinkes", label: "Dinkes" },
  { id: "lapangan", label: "Lapangan" },
  { id: "lab", label: "Lab Audit" },
];

export default function App() {
  const [data, setData] = useState<TemuTB | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const [route, setRoute] = useState<RouteState>(() => parseRouteFromSearch(window.location.search));
  const [sessionId, setSessionId] = useState<string>(() => getSessionId());
  const [tentangOpen, setTentangOpen] = useState(false);
  const [tourStep, setTourStep] = useState<number | null>(null);
  const [lacakStartTab, setLacakStartTab] = useState<"kaskade" | "kader" | "jadwal">("kaskade");

  // Muat temu_tb.json sekali
  useEffect(() => {
    let active = true;
    setLoadError(null);
    loadTemuTB()
      .then((d) => {
        if (active) setData(d);
      })
      .catch((e) => {
        if (active) setLoadError(e instanceof Error ? e.message : "Gagal memuat data inti TEMU-TB.");
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

  // Sinkronisasi tombol kembali/maju peramban (App Flow §7)
  useEffect(() => {
    const onPop = () => {
      setRoute(parseRouteFromSearch(window.location.search));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((patch: Partial<RouteState>, replace = false) => {
    setRoute((prev) => {
      const nextPeran = patch.peran ?? prev.peran;
      const nextModul =
        patch.modul !== undefined
          ? patch.modul
          : patch.peran && patch.peran !== prev.peran
            ? defaultModulFor(nextPeran)
            : prev.modul;
      const next: RouteState = {
        ...prev,
        ...patch,
        peran: nextPeran,
        modul: nextModul,
      };
      const url = buildSearchFromRoute(next);
      if (replace) {
        window.history.replaceState(null, "", url);
      } else {
        window.history.pushState(null, "", url);
      }
      return next;
    });
  }, []);

  const handleSelectPeran = useCallback(
    (peran: PeranId, modul?: string) => {
      navigate({ peran, modul: modul ?? defaultModulFor(peran) });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [navigate],
  );

  const handleTourSelect = useCallback(
    (idx: number) => {
      const step = TOUR_STEPS[idx];
      if (!step) return;
      setTourStep(idx);
      navigate(step.targetRoute);
    },
    [navigate],
  );

  const handleTourClose = useCallback(() => {
    setTourStep(null);
    setTourDone(true);
  }, []);

  const handleParamsChange = useCallback(
    (p: ParameterAlokasi) => {
      navigate({ u: p.unit, h: p.hari, c: p.c, e: p.eps }, true);
    },
    [navigate],
  );

  const handleChangeLapisan = useCallback(
    (lapisan: PetaLapisan) => {
      saveLayerPref(lapisan);
      navigate({ lapisan });
    },
    [navigate],
  );

  // Layar galat penuh bila temu_tb.json gagal dimuat (App Flow §6)
  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4E9E5] p-6">
        <div className="max-w-md rounded-[22px] border border-[#C94D54]/30 bg-[#FFFDFC] p-6 text-center shadow-[0_12px_32px_-12px_rgba(90,49,55,0.16)]">
          <h1 className="font-display text-xl font-bold text-[#3B1B22]">Data Inti Tidak Dapat Dimuat</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#6B484E]">{loadError}</p>
          <Button type="button" className="mt-4" onClick={() => setReloadTick((t) => t + 1)}>
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>Coba lagi</span>
          </Button>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4E9E5] p-6">
        <div className="space-y-2.5 text-center">
          <img src="/brand/temu-tb-symbol.svg" alt="" className="mx-auto size-12 animate-pulse" />
          <p className="font-display text-sm font-bold text-[#3B1B22]">Memuat data TEMU·TB...</p>
        </div>
      </main>
    );
  }

  const activeAlokasiParams: ParameterAlokasi = {
    unit: route.u ?? data.alokasi_default.unit,
    hari: route.h ?? data.alokasi_default.hari,
    c: route.c ?? data.alokasi_default.c,
    eps: route.e ?? data.alokasi_default.eps,
  };

  return (
    <div className="min-h-screen text-[#3B1B22]">
      {/* Bilah atas tetap bergaya editorial hangat (Design Brief 2.0) */}
      <header className="no-print sticky top-0 z-40 border-b border-[#E3D0CA] bg-[#F4E9E5]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:gap-3 sm:px-6 sm:py-2.5">
          {/* Logo Wordmark TEMU·TB -> beranda */}
          <button
            type="button"
            onClick={() => handleSelectPeran("beranda")}
            className="flex items-center gap-2 rounded-xl py-0.5 transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 cursor-pointer"
            aria-label="Kembali ke Beranda TEMU-TB"
          >
            <img src="/brand/temu-tb-symbol.svg" alt="" className="size-8 sm:size-9" />
            <div className="flex flex-col items-start">
              <span className="font-display text-base sm:text-lg font-extrabold leading-none tracking-[-0.02em] text-[#3B1B22]">
                TEMU<span className="mx-0.5 inline-block size-1.5 rounded-full bg-[#964848] align-middle" />TB
              </span>
              <span className="mt-1 split-accent-bar w-12 sm:w-14" aria-hidden="true" />
            </div>
          </button>

          {/* Pemilih peran (segmented control hangat — penuh 1 baris di ponsel) */}
          <nav
            aria-label="Pemilih peran utama"
            className="order-3 sm:order-none flex w-full sm:w-auto items-center justify-between sm:justify-start gap-1 rounded-full bg-[#EFE2DD] p-1 ring-1 ring-[#5A3137]/12"
          >
            {ROLE_OPTIONS.map((r) => {
              const active = route.peran === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => handleSelectPeran(r.id)}
                  className={cn(
                    "flex-1 sm:flex-none rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-[transform,background-color,color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer",
                    active
                      ? "bg-[#5A3137] text-white shadow-[0_4px_12px_-4px_rgba(90,49,55,0.45)]"
                      : "text-[#6B484E] hover:text-[#3B1B22]",
                  )}
                >
                  {r.label}
                </button>
              );
            })}
          </nav>

          {/* Aksi global: Tur 2 menit & Tentang data */}
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label="Mulai Tur 2 Menit"
              onClick={() => handleTourSelect(0)}
              className="text-xs text-[#3B1B22]"
            >
              <Compass className="size-3.5 text-[#964848]" aria-hidden="true" />
              <span className="hidden md:inline">Tur 2 menit</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setTentangOpen(true)}
              className="text-xs"
            >
              <Info className="size-3.5 text-[#964848]" aria-hidden="true" />
              <span>Tentang data</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Konten utama */}
      <main className="no-print mx-auto max-w-[1280px] px-4 pt-6 sm:px-6">
        {route.peran === "beranda" ? (
          <BerandaView
            data={data}
            onSelectPeran={handleSelectPeran}
            onOpenTentangData={() => setTentangOpen(true)}
            onStartTour={() => handleTourSelect(0)}
          />
        ) : null}

        <Suspense
          fallback={
            <div className="rounded-[20px] border border-[#E3D0CA] bg-[#FFFDFC] p-12 text-center text-xs text-[#6B484E]">
              Memuat modul...
            </div>
          }
        >
          {route.peran === "dinkes" ? (
            <DinkesView
              data={data}
              sessionId={sessionId}
              modul={(route.modul as DinkesModul) || "petakan"}
              lapisan={route.lapisan}
              selectedProv={route.prov ?? "Kepulauan Riau"}
              selectedKab={route.kab ?? "Kab. Klaten"}
              alokasiParams={activeAlokasiParams}
              onChangeModul={(m) => navigate({ peran: "dinkes", modul: m })}
              onChangeLapisan={handleChangeLapisan}
              onSelectProv={(p) => navigate({ prov: p })}
              onSelectKab={(k) => navigate({ kab: k })}
              onParamsChange={handleParamsChange}
              onGoLapanganJadwal={() => {
                setLacakStartTab("jadwal");
                navigate({ peran: "lapangan", modul: "lacak" });
              }}
            />
          ) : null}

          {route.peran === "lapangan" ? (
            <LapanganView
              data={data}
              sessionId={sessionId}
              modul={(route.modul as LapanganModul) || "baca"}
              selectedKab={route.kab ?? "Kab. Klaten"}
              initialLacakTab={lacakStartTab}
              onChangeModul={(m) => navigate({ peran: "lapangan", modul: m })}
              onSelectKab={(k) => navigate({ kab: k })}
              onResetSession={() => setSessionId(resetSessionId())}
            />
          ) : null}

          {route.peran === "lab" ? (
            <LabView
              data={data}
              modul={(route.modul as LabModul) || "validasi"}
              onChangeModul={(m) => navigate({ peran: "lab", modul: m })}
            />
          ) : null}
        </Suspense>
      </main>

      {/* Dialog Tentang Data (B-5) */}
      <TentangDataDialog
        open={tentangOpen}
        onOpenChange={setTentangOpen}
        data={data}
        onGoToLabKlaim={() => handleSelectPeran("lab", "klaim")}
      />

      {/* Tur 2 Menit (App Flow §3) */}
      <TurDuaMenit
        stepIndex={tourStep}
        onSelectStep={handleTourSelect}
        onClose={handleTourClose}
      />

      {/* Tata letak cetak 1 halaman A4 (D-13) */}
      <RingkasanKebijakanPrint data={data} />
    </div>
  );
}
