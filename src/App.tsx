import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  Map as MapIcon,
  Radio,
  SunMedium,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TeduhLogoMark, TropicalPalmWatermark } from "@/components/ui/tropical-brand";
import { TropicalHero } from "@/components/hero/TropicalHero";
import { TropicalPillarsSection } from "@/components/hero/TropicalPillarsSection";
import { TeduhExecutiveOverview } from "@/components/overview/TeduhExecutiveOverview";
import { TeduhMap } from "@/components/atlas/TeduhMap";
import { TeduhDiagnostics } from "@/components/diagnostics/TeduhDiagnostics";
import { TeduhSimulator } from "@/components/simulator/TeduhSimulator";
import { TeduhClockMobile } from "@/components/clock/TeduhClockMobile";
import { AuditModal } from "@/components/audit/AuditModal";
import { PolicyBriefPrint } from "@/components/audit/PolicyBriefPrint";
import { fetchLiveOrFallbackWbgt, type LiveForecastBundle } from "@/lib/open-meteo";
import type { SimulationParams } from "@/lib/wbgt-physics";
import { cn } from "@/lib/utils";
import type { CityCaseStudy, IndoGeoCollection, TeduhMasterV2 } from "@/types/teduh";

type AppLens = "atlas" | "clock";

function getInitialUrlState(): { lens: AppLens; prov: string; cityId: string | null } {
  const sp = new URLSearchParams(window.location.search);
  const modeParam = sp.get("mode");
  const provParam = sp.get("prov") || "DI Yogyakarta";
  const cityParam = sp.get("city") || (provParam === "DI Yogyakarta" ? "yogya" : null);
  const lens: AppLens = modeParam === "clock" ? "clock" : "atlas";
  return { lens, prov: provParam, cityId: cityParam };
}

export default function App() {
  const initial = useMemo(getInitialUrlState, []);

  const [data, setData] = useState<TeduhMasterV2 | null>(null);
  const [geojson, setGeojson] = useState<IndoGeoCollection | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [lens, setLens] = useState<AppLens>(initial.lens);
  const [selectedProvName, setSelectedProvName] = useState<string>(initial.prov);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(initial.cityId);
  const [auditOpen, setAuditOpen] = useState(false);

  const [simParams, setSimParams] = useState<SimulationParams>({
    shiftPreset: "teduh",
    shelterPct: 80,
    workloadW: 400,
    outdoorSharePct: 50,
    bpuCoveragePct: 100,
  });

  const [liveForecast, setLiveForecast] = useState<LiveForecastBundle | null>(null);
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lon: number; label: string } | null>(null);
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

  const scrollToSection = useCallback((sectionId: string) => {
    setLens("atlas");
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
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
            Gagal Memuat Data TEDUH-ID
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">{loadError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FAF9] text-[#063B4D]">
      <div className="no-print">
        {/* Unified Floating Tropical Header (Seamless across Hero, Atlas, and Mode Pekerja) */}
        <header className="sticky top-0 z-40 border-b border-[#063B4D]/8 bg-[#F7FAF9]/88 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            {/* Brand Emblem & Live Status */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2.5 text-left cursor-pointer group"
              >
                <TeduhLogoMark className="size-9 transition-transform duration-300 group-hover:scale-105" />
                <span className="leading-none">
                  <span className="block font-display text-lg font-bold tracking-tight text-[#063B4D]">
                    TEDUH-ID
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#466873]">
                    Atlas Iklim Kerja
                  </span>
                </span>
              </button>

              {liveForecast ? (
                <Badge
                  variant={liveForecast.source === "live-open-meteo" ? "safe" : "secondary"}
                  className="hidden xl:inline-flex"
                >
                  <Radio className="size-3 text-[#0A8F9D]" />
                  {liveForecast.source === "live-open-meteo" ? "Live Open-Meteo" : "Offline 2024"}
                </Badge>
              ) : null}
            </div>

            {/* Center Minimal Editorial Nav + Dual-Mode Lens Pill */}
            <div className="flex flex-wrap items-center gap-4">
              {lens === "atlas" ? (
                <nav
                  aria-label="Navigasi Bagian Atlas"
                  className="hidden lg:flex items-center gap-5 text-xs font-semibold text-[#466873]"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection("section-overview")}
                    className="transition-colors hover:text-[#0A8F9D] cursor-pointer"
                  >
                    Ringkasan
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("section-map")}
                    className="transition-colors hover:text-[#0A8F9D] cursor-pointer"
                  >
                    Peta 38 Prov
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("section-diagnostics")}
                    className="transition-colors hover:text-[#0A8F9D] cursor-pointer"
                  >
                    Diagnosa
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("section-simulator")}
                    className="transition-colors hover:text-[#0A8F9D] cursor-pointer"
                  >
                    Simulasi
                  </button>
                </nav>
              ) : null}

              <div className="inline-flex items-center rounded-full bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10">
                <button
                  type="button"
                  onClick={() => setLens("atlas")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    lens === "atlas"
                      ? "bg-white text-[#063B4D] ring-1 ring-[#063B4D]/10 shadow-xs"
                      : "text-[#466873] hover:text-[#063B4D]",
                  )}
                >
                  <MapIcon className="size-3.5 text-[#0A8F9D]" />
                  <span>Atlas Kebijakan</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLens("clock");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    lens === "clock"
                      ? "bg-[#0A8F9D] text-white shadow-xs"
                      : "text-[#466873] hover:text-[#063B4D]",
                  )}
                >
                  <SunMedium className="size-3.5" />
                  <span>Mode Pekerja</span>
                </button>
              </div>
            </div>

            {/* Right Utility & Bright Tropical Seafoam Pill CTA */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setAuditOpen(true)}>
                <BookOpen className="size-3.5 text-[#0A8F9D]" />
                <span className="hidden sm:inline">Buka Hitungannya</span>
                <span className="sm:hidden">Audit</span>
              </Button>
              {lens === "atlas" ? (
                <Button
                  variant="seafoam"
                  size="sm"
                  onClick={handlePrintPolicyBrief}
                  className="hidden sm:inline-flex"
                >
                  <FileText className="size-3.5" />
                  <span>Policy Brief PDF</span>
                </Button>
              ) : null}
            </div>
          </div>
        </header>

        {/* Unified Tropical Split-Aerial Hero (Atlas Mode) */}
        {lens === "atlas" ? (
          <TropicalHero
            provinces={data?.provinces_38 ?? []}
            selectedProv={selectedProvName}
            onSelectProvince={handleSelectProvince}
            onJumpToSection={scrollToSection}
            onEnterClock={() => {
              setLens("clock");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        ) : null}

        {/* Main Synchronized Tropical Workspace */}
        {!data || !geojson || !activeProvince ? (
          <main className="bg-tropical-mist">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
              <div className="flex h-64 items-center justify-center rounded-2xl bg-white ring-1 ring-[#063B4D]/10">
                <div className="flex items-center gap-2.5 text-sm text-[#466873]">
                  <Compass className="size-5 animate-spin text-[#0A8F9D]" />
                  <span>Memuat bundel 38 provinsi &amp; deret 42 tahun NASA POWER...</span>
                </div>
              </div>
            </div>
          </main>
        ) : lens === "clock" ? (
          <main>
            <TeduhClockMobile
              data={data}
              province={activeProvince}
              activeCity={activeCity}
              liveForecast={liveForecast}
              gpsLabel={gpsCoords?.label ?? null}
              onUseGps={handleUseGps}
              gpsLoading={gpsLoading}
              onSelectCity={handleSelectCity}
              onSelectProvince={handleSelectProvince}
              onSwitchToAtlas={() => {
                setLens("atlas");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </main>
        ) : (
          <main className="bg-tropical-mist">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-10">
              {/* Editorial 3-Pillar Tropical Mission Showcase & Official Sources Bar */}
              <TropicalPillarsSection
                onJumpToSection={scrollToSection}
                onEnterClock={() => {
                  setLens("clock");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onOpenAudit={() => setAuditOpen(true)}
              />

              {/* Modernized Executive Bento Showcase (shadcn-studio-chart-component-01) */}
              <div id="section-overview" className="scroll-mt-20">
                <TeduhExecutiveOverview
                  data={data}
                  province={activeProvince}
                  activeCity={activeCity}
                  simParams={simParams}
                />
              </div>

              {/* Step 1: PETAKAN (38-Province Split-Toggle Atlas + 42yr Time Machine) */}
              <div id="section-map" className="scroll-mt-20">
                <TeduhMap
                  data={data}
                  geojson={geojson}
                  selectedProv={activeProvince.provinsi}
                  selectedCityId={selectedCityId}
                  onSelectProvince={handleSelectProvince}
                  onSelectCity={handleSelectCity}
                />
              </div>

              {/* Step 2: DIAGNOSA (12x12 Permenaker Heatmap + 42yr Trend + GEV + Live 24h) */}
              <div id="section-diagnostics" className="scroll-mt-20">
                <TeduhDiagnostics
                  data={data}
                  province={activeProvince}
                  activeCity={activeCity}
                  liveForecast={liveForecast}
                  onSelectProvince={handleSelectProvince}
                  onSelectCity={handleSelectCity}
                />
              </div>

              {/* Step 3 & 4: SIMULASI & TINDAK (En-ROADS Backtest 2024 + BPU APBD + CMIP6 2050) */}
              <div id="section-simulator" className="scroll-mt-20">
                <TeduhSimulator
                  data={data}
                  province={activeProvince}
                  activeCity={activeCity}
                  params={simParams}
                  onChangeParams={setSimParams}
                  onPrintPolicyBrief={handlePrintPolicyBrief}
                  onOpenAudit={() => setAuditOpen(true)}
                />
              </div>

              {/* Editorial Tropical Bottom Action Banner (Echoing Reference Accent CTA Card) */}
              <section
                aria-label="Aksi Cepat Kebijakan dan Pekerja"
                className="relative overflow-hidden rounded-3xl bg-[#A6E3E0]/55 p-6 ring-1 ring-[#0A8F9D]/20 sm:p-8"
              >
                <TropicalPalmWatermark className="absolute -right-8 -top-8 size-56 text-[#0A8F9D]/14" />
                <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-2xl space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#063B4D]">
                      Aksi Nyata · Dari Data ke Lapangan
                    </span>
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-[#063B4D] sm:text-3xl">
                      Siap Membawa Protokol TEDUH-ID ke Daerah Anda?
                    </h2>
                    <p className="text-xs leading-relaxed text-[#254B57] sm:text-sm">
                      Unduh Ringkasan Kebijakan 1 halaman untuk Disnakerda/Bappeda{" "}
                      <strong>{activeProvince.provinsi}</strong> atau buka kartu harian{" "}
                      <strong>TEDUH-Clock</strong> untuk dibagikan langsung ke grup WhatsApp
                      komunitas ojol, proyek, dan petani.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button variant="canopy" size="lg" onClick={handlePrintPolicyBrief}>
                      <FileText className="size-4" />
                      <span>Cetak Policy Brief PDF</span>
                    </Button>
                    <Button
                      variant="default"
                      size="lg"
                      onClick={() => {
                        setLens("clock");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <span>Buka Mode Pekerja</span>
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              </section>
            </div>
          </main>
        )}

        {/* Clean Multi-Column Editorial Tropical Footer */}
        <footer className="border-t border-[#063B4D]/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="space-y-3 md:col-span-5">
                <div className="flex items-center gap-2.5">
                  <TeduhLogoMark className="size-9" />
                  <div>
                    <div className="font-display text-lg font-bold tracking-tight text-[#063B4D]">
                      TEDUH-ID
                    </div>
                    <div className="text-[11px] font-medium text-[#466873]">
                      Atlas Stres Panas Kerja &amp; Proteksi Pekerja Informal
                    </div>
                  </div>
                </div>
                <p className="max-w-sm text-xs leading-relaxed text-[#466873]">
                  Karya Ilmiah Statistika ANAVA #21 FMIPA UGM · Subtema Perubahan Iklim (SDG 1, SDG
                  8, SDG 13). Seluruh perhitungan berjalan deterministik dengan 0 data sintetis.
                </p>
              </div>

              <div className="space-y-2.5 text-xs md:col-span-2">
                <div className="font-display font-semibold text-[#063B4D]">Jelajahi</div>
                <ul className="space-y-1.5 text-[#466873]">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("section-overview")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      Ringkasan Nasional
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("section-map")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      Peta Kontras 38 Prov
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("section-diagnostics")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      Kalender 12×12 &amp; GEV
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("section-simulator")}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      Simulator APBD BPU
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 text-xs md:col-span-2">
                <div className="font-display font-semibold text-[#063B4D]">Transparansi</div>
                <ul className="space-y-1.5 text-[#466873]">
                  <li>
                    <button
                      type="button"
                      onClick={() => setAuditOpen(true)}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      Buka Hitungannya
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handlePrintPolicyBrief}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      Policy Brief (PDF 1 Hlm)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setLens("clock");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="hover:text-[#0A8F9D] cursor-pointer"
                    >
                      Mode Pekerja (Clock)
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 text-xs md:col-span-3">
                <div className="font-display font-semibold text-[#063B4D]">Sumber Data Resmi</div>
                <p className="text-[11px] leading-relaxed text-[#466873]">
                  NASA POWER (1981–2026), BPS 38 Prov (2024–2026), World Bank CCKP CMIP6,
                  Permenaker RI No. 5/2018, BMKG, BPJS TK BPU, &amp; FEB UGM.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#063B4D]/8 pt-5 text-[11px] text-[#466873]">
              <span>&copy; 2026 TEDUH-ID · KIS ANAVA #21 FMIPA UGM</span>
              <span>Validasi 2024: n = 13.908 · r = 0,981 · RMSE = 0,50°C</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Audit Modal ("Buka Hitungannya") & Print Layout */}
      {data && activeProvince ? (
        <>
          <AuditModal
            open={auditOpen}
            onOpenChange={setAuditOpen}
            data={data}
            province={activeProvince}
          />
          <PolicyBriefPrint data={data} province={activeProvince} params={simParams} />
        </>
      ) : null}
    </div>
  );
}
