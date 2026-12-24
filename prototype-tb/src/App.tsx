import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Compass, FileSearch, Info, RefreshCw } from "lucide-react";
import { RingkasanKebijakanPrint } from "@/components/ringkasan-kebijakan-print";
import { TentangDataDialog } from "@/components/tentang-data-dialog";
import { TOUR_STEPS, TurDuaMenit } from "@/components/tur-dua-menit";
import { PemilihTema } from "@/components/pemilih-tema";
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
  AuditSeksi,
  DinkesModul,
  LapanganModul,
  PeranId,
  PetaLapisan,
  TemuTB,
} from "@/types/temu";

// Peran dimuat malas agar bundel awal Beranda ringan
const DinkesView = lazy(() => import("@/features/dinkes/DinkesView"));
const LapanganView = lazy(() => import("@/features/lapangan/LapanganView"));
const LampiranAuditView = lazy(() => import("@/features/audit/LampiranAuditView"));

// Navigasi utama diringkas: Beranda + 2 peran operasional saja (Statement of Intent v2)
const ROLE_OPTIONS: { id: PeranId; label: string }[] = [
  { id: "beranda", label: "Beranda" },
  { id: "dinkes", label: "Dinkes" },
  { id: "lapangan", label: "Lapangan" },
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

  useEffect(() => {
    let active = true;
    setLoadError(null);
    loadTemuTB()
      .then((d) => {
        if (active) setData(d);
      })
      .catch((e) => {
        if (active) setLoadError(e instanceof Error ? e.message : "Gagal memuat data inti TB Catch.");
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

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

  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-canvas p-6">
        <div className="max-w-md rounded-[22px] border border-coral/30 bg-card p-6 text-center shadow-kartu">
          <h1 className="font-display text-xl font-bold text-ink">Data Inti Tidak Dapat Dimuat</h1>
          <p className="mt-2 text-xs leading-relaxed text-ink-soft">{loadError}</p>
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
      <main className="flex min-h-screen items-center justify-center bg-canvas p-6">
        <div className="space-y-2.5 text-center">
          <img src="/brand/tb-catch.svg" alt="" className="mx-auto size-12 animate-pulse" />
          <p className="font-display text-sm font-bold text-ink">Memuat data TB Catch...</p>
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
    <div className="min-h-screen flex flex-col text-ink">
      {/* Bilah atas tetap editorial hangat */}
      <header className="no-print sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:gap-3 sm:px-6 sm:py-2.5">
          <button
            type="button"
            onClick={() => handleSelectPeran("beranda")}
            className="flex items-center gap-2 rounded-xl py-0.5 transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 cursor-pointer"
            aria-label="Kembali ke Beranda TB Catch"
          >
            <img src="/brand/tb-catch.svg" alt="" className="size-8 sm:size-9" />
            <span className="font-display text-base sm:text-lg font-extrabold leading-none tracking-[-0.02em] text-ink">
                TB Catch
              </span>
          </button>

          {/* Pemilih peran utama */}
          <nav
            aria-label="Pemilih peran utama"
            className="order-3 sm:order-none flex w-full sm:w-auto items-center justify-between sm:justify-start gap-1"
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
                    "flex-1 sm:flex-none rounded-full px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold transition-[transform,background-color,color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer",
                    active
                      ? "bg-fill text-ink"
                      : "text-ink-soft hover:text-ink",
                  )}
                >
                  {r.label}
                </button>
              );
            })}
          </nav>

          {/* Utilitas global: Lampiran & Audit Data, Tur 2 menit, Tentang data */}
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant={route.peran === "audit" ? "default" : "ghost"}
              size="sm"
              aria-current={route.peran === "audit" ? "page" : undefined}
              onClick={() => handleSelectPeran("audit", "validasi")}
              className="text-xs"
            >
              <FileSearch className="size-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Lampiran &amp; Audit Data</span>
              <span className="lg:hidden">Audit</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label="Mulai Tur 2 Menit"
              onClick={() => handleTourSelect(0)}
              className="text-xs text-ink"
            >
              <Compass className="size-3.5 text-wine-ink" aria-hidden="true" />
              <span className="hidden md:inline">Tur 2 menit</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setTentangOpen(true)}
              className="text-xs"
            >
              <Info className="size-3.5 text-wine-ink" aria-hidden="true" />
              <span className="hidden sm:inline">Tentang data</span>
              <span className="sm:hidden">Info</span>
            </Button>
            <PemilihTema />
          </div>
        </div>
      </header>

      {/* Konten utama */}
      <main className="no-print mx-auto w-full max-w-[1280px] flex-1 px-4 pt-6 sm:px-6">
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
            <div className="rounded-[20px] border border-line bg-card p-12 text-center text-xs text-ink-soft">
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
              selectedProv={route.prov ?? "Papua Pegunungan"}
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
              onGoLacakPapua={() => {
                setLacakStartTab("kaskade");
                navigate({ peran: "lapangan", modul: "lacak", kab: "9700" });
              }}
              onGoLacak={() => {
                setLacakStartTab("kader");
                navigate({ peran: "lapangan", modul: "lacak" });
              }}
              tur={tourStep !== null}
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

          {route.peran === "audit" ? (
            <LampiranAuditView
              data={data}
              initialSeksi={(route.modul as AuditSeksi) || "validasi"}
              onBackOperasional={(peran, modul) => handleSelectPeran(peran, modul)}
            />
          ) : null}
        </Suspense>
      </main>

      {/* Footer global konsisten dengan tautan Lampiran & Audit Data */}
      <footer className="no-print border-t border-line bg-fill/55 py-4 text-xs text-ink-soft">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <span>
            <strong className="text-ink">TB Catch v{data.meta.versi}</strong>: mencocokkan, mencari, dan mengawal kasus TB yang hilang
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleSelectPeran("audit", "validasi")}
              className="font-semibold text-wine-ink underline-offset-4 hover:underline cursor-pointer"
            >
              Lampiran &amp; Audit Data ({data.klaim.length} klaim)
            </button>
            <button
              type="button"
              onClick={() => setTentangOpen(true)}
              className="font-medium text-ink-strong underline-offset-4 hover:underline cursor-pointer"
            >
              Sumber &amp; Batasan Jujur
            </button>
          </div>
        </div>
      </footer>

      <TentangDataDialog
        open={tentangOpen}
        onOpenChange={setTentangOpen}
        data={data}
        onGoToAuditKlaim={() => handleSelectPeran("audit", "klaim")}
      />

      <TurDuaMenit
        stepIndex={tourStep}
        onSelectStep={handleTourSelect}
        onClose={handleTourClose}
      />

      <RingkasanKebijakanPrint data={data} />
    </div>
  );
}
