import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import {
  TeduhCompassIcon,
  TeduhDocumentIcon,
  TeduhFlaskIcon,
  TeduhGpsIcon,
  TeduhHardHatIcon,
  TeduhHomeIcon,
  TeduhLandmarkIcon,
  TeduhRadioIcon,
  TeduhSunWorkerIcon,
  type TeduhIconProps,
} from "@/components/ui/teduh-icons";
import type { ComponentType } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TeduhBrandLockup } from "@/components/ui/tropical-brand";
import { PolicyBriefPrint } from "@/components/audit/PolicyBriefPrint";
import { fetchLiveOrFallbackWbgt, type LiveForecastBundle } from "@/lib/open-meteo";
import type { SimulationParams } from "@/lib/wbgt-physics";
import { cn } from "@/lib/utils";
import type {
  CityCaseStudy,
  CoordinatorTrack,
  IndoGeoCollection,
  TeduhMasterV2,
  TeduhRole,
  WorkerProfession,
} from "@/types/teduh";

// Lazy-load heavy workspaces so direct QR deep-links (e.g. ?role=pekerja) skip 3D WebGL & ECharts completely
const EcosystemHub = lazy(() =>
  import("@/components/hub/EcosystemHub").then((m) => ({ default: m.EcosystemHub })),
);
const PolicyWorkspace = lazy(() =>
  import("@/components/policy/PolicyWorkspace").then((m) => ({ default: m.PolicyWorkspace })),
);
const CoordinatorWorkspace = lazy(() =>
  import("@/components/coordinator/CoordinatorWorkspace").then((m) => ({
    default: m.CoordinatorWorkspace,
  })),
);
const TeduhClockMobile = lazy(() =>
  import("@/components/clock/TeduhClockMobile").then((m) => ({ default: m.TeduhClockMobile })),
);
const ScienceAuditWorkspace = lazy(() =>
  import("@/components/science/ScienceAuditWorkspace").then((m) => ({
    default: m.ScienceAuditWorkspace,
  })),
);

const VALID_ROLES: TeduhRole[] = ["hub", "kebijakan", "koordinator", "pekerja", "riset"];
const VALID_JOBS: WorkerProfession[] = ["ojol", "konstruksi", "petani"];

function getInitialUrlState(): {
  role: TeduhRole;
  prov: string;
  cityId: string | null;
  job: WorkerProfession;
} {
  const sp = new URLSearchParams(window.location.search);
  const roleParam = sp.get("role") as TeduhRole | null;
  const legacyMode = sp.get("mode");
  const provParam = sp.get("prov") || "DI Yogyakarta";
  const cityParam = sp.get("city") || (provParam === "DI Yogyakarta" ? "yogya" : null);
  const jobParam = sp.get("job") as WorkerProfession | null;

  let role: TeduhRole = "hub";
  if (roleParam && VALID_ROLES.includes(roleParam)) {
    role = roleParam;
  } else if (legacyMode === "clock") {
    role = "pekerja";
  } else if (legacyMode === "atlas") {
    role = "kebijakan";
  }

  const job: WorkerProfession =
    jobParam && VALID_JOBS.includes(jobParam) ? jobParam : "ojol";

  return { role, prov: provParam, cityId: cityParam, job };
}

const ROLE_NAV_ITEMS: Array<{
  id: TeduhRole;
  label: string;
  shortLabel: string;
  icon: ComponentType<TeduhIconProps>;
  activeClass: string;
}> = [
  {
    id: "hub",
    label: "Beranda",
    shortLabel: "Beranda",
    icon: TeduhHomeIcon,
    activeClass: "bg-white text-[#063B4D] ring-1 ring-[#063B4D]/12 shadow-xs",
  },
  {
    id: "kebijakan",
    label: "Kebijakan",
    shortLabel: "Kebijakan",
    icon: TeduhLandmarkIcon,
    activeClass: "bg-[#0A8F9D] text-white shadow-xs",
  },
  {
    id: "koordinator",
    label: "Koordinator",
    shortLabel: "Korlap",
    icon: TeduhHardHatIcon,
    activeClass: "bg-[#6B8F3D] text-white shadow-xs",
  },
  {
    id: "pekerja",
    label: "Pekerja",
    shortLabel: "Pekerja",
    icon: TeduhSunWorkerIcon,
    activeClass: "bg-[#D98A3A] text-white shadow-xs",
  },
  {
    id: "riset",
    label: "Lab Sains",
    shortLabel: "Sains",
    icon: TeduhFlaskIcon,
    activeClass: "bg-[#B8227B] text-white shadow-xs",
  },
];

export default function App() {
  const initial = useMemo(getInitialUrlState, []);

  const [data, setData] = useState<TeduhMasterV2 | null>(null);
  const [geojson, setGeojson] = useState<IndoGeoCollection | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [role, setRole] = useState<TeduhRole>(initial.role);
  const [selectedProvName, setSelectedProvName] = useState<string>(initial.prov);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(initial.cityId);
  const [workerJob, setWorkerJob] = useState<WorkerProfession>(initial.job);
  const [coordTrack, setCoordTrack] = useState<CoordinatorTrack>(
    initial.job === "ojol" ? "ojol" : initial.job === "petani" ? "petani" : "konstruksi",
  );

  const [simParams, setSimParams] = useState<SimulationParams>({
    shiftPreset: "teduh",
    shelterPct: 80,
    workloadW: 400,
    outdoorSharePct: 50,
    bpuCoveragePct: 100,
    tariffScheme: "reguler",
  });

  const [liveForecast, setLiveForecast] = useState<LiveForecastBundle | null>(null);
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lon: number; label: string } | null>(
    null,
  );
  const [gpsLoading, setGpsLoading] = useState(false);

  // Load static verified data bundles
  useEffect(() => {
    let alive = true;
    Promise.all([
      fetch("/data/teduh_master_v2.json").then((r) => {
        if (!r.ok) throw new Error(`Gagal memuat teduh_master_v2.json (${r.status})`);
        return r.json() as Promise<TeduhMasterV2>;
      }),
      fetch("/data/indo_38_simple.geojson").then((r) => {
        if (!r.ok) throw new Error(`Gagal memuat indo_38_simple.geojson (${r.status})`);
        return r.json() as Promise<IndoGeoCollection>;
      }),
    ])
      .then(([master, geo]) => {
        if (!alive) return;
        setData(master);
        setGeojson(geo);
      })
      .catch((err: Error) => {
        if (!alive) return;
        setLoadError(err.message);
      });
    return () => {
      alive = false;
    };
  }, []);

  // Keep URL query params synced for effortless deep-linking across roles
  useEffect(() => {
    const sp = new URLSearchParams();
    if (role !== "hub") sp.set("role", role);
    if (selectedProvName) sp.set("prov", selectedProvName);
    if (selectedCityId) sp.set("city", selectedCityId);
    if (role === "pekerja" || role === "koordinator") {
      sp.set("job", role === "pekerja" ? workerJob : coordTrack);
    }
    const qs = sp.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [role, selectedProvName, selectedCityId, workerJob, coordTrack]);

  const activeProvince = useMemo(() => {
    if (!data) return null;
    return (
      data.provinces_38.find((p) => p.provinsi === selectedProvName) ??
      data.provinces_38.find((p) => p.provinsi === "DI Yogyakarta") ??
      data.provinces_38[0]
    );
  }, [data, selectedProvName]);

  const activeCity = useMemo(() => {
    if (!data || !selectedCityId) return null;
    return data.cities_8.find((c) => c.city_id === selectedCityId) ?? null;
  }, [data, selectedCityId]);

  // Fetch optional keyless Open-Meteo live forecast (auto-fallbacks to NASA POWER 2024 if offline)
  useEffect(() => {
    if (!data || !activeProvince) return;
    let cancelled = false;
    const monthKey = String(new Date().getMonth() + 1);
    const lat = gpsCoords?.lat ?? activeCity?.lat ?? activeProvince.lat;
    const lon = gpsCoords?.lon ?? activeCity?.lon ?? activeProvince.lon;

    fetchLiveOrFallbackWbgt({
      lat,
      lon,
      fallback24h: activeCity?.hourly_24h_by_month[monthKey],
      fallbackHeatmap: data.heatmaps_38prov[activeProvince.provinsi],
    }).then((bundle) => {
      if (!cancelled) setLiveForecast(bundle);
    });

    return () => {
      cancelled = true;
    };
  }, [data, activeProvince, activeCity, gpsCoords]);

  const navigateRole = useCallback((nextRole: TeduhRole) => {
    setRole(nextRole);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSelectProvince = useCallback(
    (provName: string) => {
      setGpsCoords(null);
      setSelectedProvName(provName);
      const matchedCity = data?.cities_8.find((c) => c.provinsi === provName) ?? null;
      setSelectedCityId(matchedCity?.city_id ?? null);
    },
    [data],
  );

  const handleSelectCity = useCallback((city: CityCaseStudy) => {
    setGpsCoords(null);
    setSelectedCityId(city.city_id);
    setSelectedProvName(city.provinsi);
  }, []);

  const handleUseGps = useCallback(() => {
    if (!navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          label: `Lokasi GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
        });
        setGpsLoading(false);
      },
      () => {
        setGpsLoading(false);
      },
      { timeout: 6000 },
    );
  }, []);

  const handlePrintPolicyBrief = useCallback(() => {
    window.print();
  }, []);

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FAF9] p-6">
        <div className="max-w-md rounded-2xl bg-white p-6 text-center ring-1 ring-[#B8227B]/25 shadow-sm">
          <h1 className="font-display text-2xl font-semibold text-[#B8227B]">
            Gagal Memuat Data Teduh
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">{loadError}</p>
        </div>
      </div>
    );
  }

  const stickyHeader = (
    <header className="sticky top-0 z-40 border-b border-[#063B4D]/8 bg-[#F7FAF9]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6">
        {/* Brand Emblem + Live Telemetry Pill */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigateRole("hub")}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <TeduhBrandLockup
              layout="horizontal"
              logoClassName="size-9.5 transition-transform duration-300 group-hover:scale-105"
              wordmarkClassName="h-[22px] w-auto"
            />
          </button>

          {liveForecast ? (
            <Badge
              variant={liveForecast.source === "live-open-meteo" ? "safe" : "secondary"}
              className="hidden xl:inline-flex"
            >
              <TeduhRadioIcon className="size-3.5" />
              {liveForecast.source === "live-open-meteo" ? "Live Open-Meteo" : "Offline 2024"}
            </Badge>
          ) : null}
        </div>

        {/* Center 5-Tab Persistent Role Switcher */}
        <nav
          aria-label="Navigasi Peran Ekosistem Teduh"
          className="flex items-center gap-1 overflow-x-auto rounded-full bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10 max-w-full"
        >
          {ROLE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = role === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => navigateRole(item.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer",
                  active ? item.activeClass : "text-[#466873] hover:text-[#063B4D]",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-5 items-center justify-center rounded-full transition-colors",
                    active && item.id !== "hub" ? "bg-white/95 shadow-2xs" : "",
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Contextual Action */}
        <div className="hidden md:flex items-center gap-2">
          {role === "pekerja" ? (
            <Button variant="canopy" size="sm" onClick={handleUseGps} disabled={gpsLoading}>
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/95">
                <TeduhGpsIcon className="size-3.5" />
              </span>
              <span>{gpsLoading ? "Mencari GPS..." : "GPS Saya"}</span>
            </Button>
          ) : (
            <Button variant="seafoam" size="sm" onClick={handlePrintPolicyBrief}>
              <TeduhDocumentIcon className="size-4" />
              <span>Policy Brief PDF</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-[#F7FAF9] text-[#063B4D]">
      <div className="no-print">
        {/* On 2D role workspaces, sticky header sits directly at top; on Hub, it docks seamlessly below the full-bleed 3D WebGL hero */}
        {role !== "hub" ? stickyHeader : null}

        {/* Active Role Workspace */}
        {!data || !geojson || !activeProvince ? (
          <>
            {role === "hub" ? stickyHeader : null}
            <main className="bg-tropical-mist">
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
                <div className="flex h-64 items-center justify-center rounded-2xl bg-white ring-1 ring-[#063B4D]/10">
                  <div className="flex items-center gap-2.5 text-sm text-[#466873]">
                    <TeduhCompassIcon className="size-6 animate-spin" />
                    <span>Memuat bundel 38 provinsi &amp; deret 42 tahun NASA POWER...</span>
                  </div>
                </div>
              </div>
            </main>
          </>
        ) : (
          <Suspense
            fallback={
              <main className="bg-tropical-mist">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
                  <div className="flex h-64 items-center justify-center rounded-2xl bg-white ring-1 ring-[#063B4D]/10">
                    <div className="flex items-center gap-2.5 text-sm text-[#466873]">
                      <TeduhCompassIcon className="size-6 animate-spin" />
                      <span>Menyiapkan ruang kerja peran...</span>
                    </div>
                  </div>
                </div>
              </main>
            }
          >
            {role === "hub" ? (
              <main>
                <EcosystemHub
                  provinces={data.provinces_38}
                  selectedProv={activeProvince.provinsi}
                  onSelectProvince={handleSelectProvince}
                  onSelectRole={(target) => navigateRole(target)}
                  stickyHeaderSlot={stickyHeader}
                />
              </main>
            ) : role === "kebijakan" ? (
              <main>
                <PolicyWorkspace
                  data={data}
                  geojson={geojson}
                  province={activeProvince}
                  activeCity={activeCity}
                  simParams={simParams}
                  onChangeParams={setSimParams}
                  onSelectProvince={handleSelectProvince}
                  onSelectCity={handleSelectCity}
                  onPrintPolicyBrief={handlePrintPolicyBrief}
                  onHandoffToCoordinator={() => navigateRole("koordinator")}
                  onOpenScienceLab={() => navigateRole("riset")}
                />
              </main>
            ) : role === "koordinator" ? (
              <main>
                <CoordinatorWorkspace
                  data={data}
                  province={activeProvince}
                  activeCity={activeCity}
                  liveForecast={liveForecast}
                  simParams={simParams}
                  activeTrack={coordTrack}
                  onChangeTrack={setCoordTrack}
                  onSelectProvince={handleSelectProvince}
                  onSelectCity={handleSelectCity}
                  onHandoffToWorker={(job) => {
                    setWorkerJob(job);
                    navigateRole("pekerja");
                  }}
                  onBackToPolicy={() => navigateRole("kebijakan")}
                />
              </main>
            ) : role === "pekerja" ? (
              <main>
                <TeduhClockMobile
                  data={data}
                  province={activeProvince}
                  activeCity={activeCity}
                  liveForecast={liveForecast}
                  profession={workerJob}
                  onChangeProfession={setWorkerJob}
                  gpsLabel={gpsCoords?.label ?? null}
                  onUseGps={handleUseGps}
                  gpsLoading={gpsLoading}
                  onSelectCity={handleSelectCity}
                  onSelectProvince={handleSelectProvince}
                  onSwitchToCoordinator={() => {
                    setCoordTrack(workerJob);
                    navigateRole("koordinator");
                  }}
                />
              </main>
            ) : (
              <main>
                <ScienceAuditWorkspace
                  data={data}
                  province={activeProvince}
                  activeCity={activeCity}
                  liveForecast={liveForecast}
                  onSelectProvince={handleSelectProvince}
                  onSelectCity={handleSelectCity}
                  onJumpToPolicy={() => navigateRole("kebijakan")}
                />
              </main>
            )}
          </Suspense>
        )}

        {/* Clean Multi-Role Editorial Tropical Footer */}
        <footer className="border-t border-[#063B4D]/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="space-y-2.5 md:col-span-5">
                <TeduhBrandLockup
                  layout="horizontal"
                  logoClassName="size-9.5"
                  wordmarkClassName="h-[22px] w-auto"
                />
                <div className="text-[11px] font-medium text-[#466873]">
                  Ekosistem 4-Peran Adaptasi Stres Panas &amp; Proteksi Pekerja Informal Indonesia
                </div>
                <p className="max-w-sm text-xs leading-relaxed text-[#466873]">
                  Karya Ilmiah Statistika ANAVA #21 FMIPA UGM · Subtema Perubahan Iklim (SDG 1, SDG
                  8, SDG 13). Seluruh perhitungan berjalan deterministik dengan 0 data sintetis.
                </p>
              </div>

              <div className="space-y-2 text-xs md:col-span-3">
                <div className="font-display font-semibold text-[#063B4D]">Empat Peran Ekosistem</div>
                <ul className="space-y-1.5 text-[#466873]">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateRole("kebijakan")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      1. Kebijakan &amp; Pemda (38 Prov)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateRole("koordinator")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      2. Koordinator Lapangan (SMKK · Ojol · Pos UKK)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateRole("pekerja")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      3. Pekerja Informal (TEDUH-Clock 3 Detik)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateRole("riset")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      4. Lab Sains, GEV &amp; Audit Reproducibility
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2 text-xs md:col-span-4">
                <div className="font-display font-semibold text-[#063B4D]">
                  Sumber Data &amp; Dasar Hukum Resmi
                </div>
                <p className="text-[11px] leading-relaxed text-[#466873]">
                  NASA POWER (1984–2026), BPS 38 Prov (2024–2026), World Bank CCKP CMIP6, BMKG,
                  Permenaker RI No. 5/2018, UU 23/2014, Permen PUPR 10/2021 (SMKK), Permenkes
                  100/2015 (Pos UKK), BPJS TK BPU, &amp; FEB UGM.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#063B4D]/8 pt-4 text-[11px] text-[#466873]">
              <span>&copy; 2026 Teduh · KIS ANAVA #21 FMIPA UGM</span>
              <span>Validasi 2024: n = 13.908 · r = 0,981 · RMSE = 0,50°C · 0 Data Sintetis</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Print-Only 1-Page Policy Brief Layout */}
      {data && activeProvince ? (
        <PolicyBriefPrint data={data} province={activeProvince} params={simParams} />
      ) : null}
    </div>
  );
}
