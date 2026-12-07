import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Compass, FileText, Map as MapIcon, Radio, SunMedium } from "lucide-react";
import { ForestPassageHero } from "@/components/ui/forest-passage-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

function getInitialUrlState(): { lens: AppLens; prov: string; cityId: string | null; skipHero: boolean } {
  const sp = new URLSearchParams(window.location.search);
  const modeParam = sp.get("mode");
  const provParam = sp.get("prov") || "DI Yogyakarta";
  const cityParam = sp.get("city") || (provParam === "DI Yogyakarta" ? "yogya" : null);
  const lens: AppLens = modeParam === "clock" ? "clock" : "atlas";
  const skipHero = modeParam === "clock" || modeParam === "atlas";
  return { lens, prov: provParam, cityId: cityParam, skipHero };
}

export default function App() {
  const initial = useMemo(getInitialUrlState, []);
  const workspaceRef = useRef<HTMLDivElement>(null);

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

  const scrollToWorkspace = useCallback((nextLens?: AppLens) => {
    if (nextLens) setLens(nextLens);
    window.requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const handleSelectProvince = useCallback(
    (provName: string) => {
      setGpsCoords(null);
      setSelectedProvName(provName);
      // Link city automatically if province has one of the 8 case-study cities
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
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] p-6">
        <div className="max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
          <h1 className="font-serif text-2xl text-[#B91C1C]">Gagal Memuat Data TEDUH-ID</h1>
          <p className="mt-2 text-xs text-[#57534E]">{loadError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      {/* Opening WebGL Depth-Map Scrollytelling Hero (Bypassed only on explicit ?mode=clock deep-link) */}
      {!initial.skipHero ? (
        <ForestPassageHero
          onEnterAtlas={() => scrollToWorkspace("atlas")}
          onEnterClock={() => scrollToWorkspace("clock")}
          onOpenAudit={() => setAuditOpen(true)}
        />
      ) : null}

      {/* Main Interactive Workspace */}
      <div id="teduh-workspace" ref={workspaceRef} className="no-print">
        {/* Sticky Dual-Mode Navigation Bar */}
        <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[#FAF8F5]/92 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-2 text-left cursor-pointer"
              >
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#1F7A6E] text-white font-serif text-lg">
                  T
                </span>
                <span className="leading-none">
                  <span className="block font-serif text-xl tracking-tight text-[#1C1917]">
                    TEDUH-ID
                  </span>
                  <span className="block text-[10px] font-medium uppercase tracking-widest text-[#57534E]">
                    Atlas Stres Panas Kerja
                  </span>
                </span>
              </button>

              {liveForecast ? (
                <Badge
                  variant={liveForecast.source === "live-open-meteo" ? "safe" : "secondary"}
                  className="hidden md:inline-flex"
                >
                  <Radio className="size-3" />
                  {liveForecast.source === "live-open-meteo" ? "Live Open-Meteo" : "Offline 2024"}
                </Badge>
              ) : null}
            </div>

            {/* Dual-Mode Lens Switcher (EU HEAT-SHIELD Pattern) */}
            <div className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--secondary)] p-1">
              <button
                type="button"
                onClick={() => setLens("atlas")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  lens === "atlas"
                    ? "bg-white text-[#1C1917] shadow-xs"
                    : "text-[#57534E] hover:text-[#1C1917]",
                )}
              >
                <MapIcon className="size-3.5 text-[#1F7A6E]" />
                <span>Atlas Kebijakan</span>
              </button>
              <button
                type="button"
                onClick={() => setLens("clock")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  lens === "clock"
                    ? "bg-[#1F7A6E] text-white shadow-xs"
                    : "text-[#57534E] hover:text-[#1C1917]",
                )}
              >
                <SunMedium className="size-3.5" />
                <span>Mode Pekerja (TEDUH-Clock)</span>
              </button>
            </div>

            {/* Utility Actions */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setAuditOpen(true)}>
                <BookOpen className="size-3.5 text-[#1F7A6E]" />
                <span className="hidden sm:inline">Buka Hitungannya</span>
                <span className="sm:hidden">Audit</span>
              </Button>
              {lens === "atlas" ? (
                <Button size="sm" onClick={handlePrintPolicyBrief} className="hidden sm:inline-flex">
                  <FileText className="size-3.5" />
                  <span>Policy Brief PDF</span>
                </Button>
              ) : null}
            </div>
          </div>
        </header>

        {/* Body Content */}
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
          {!data || !geojson || !activeProvince ? (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-[var(--border)] bg-white">
              <div className="flex items-center gap-2.5 text-sm text-[#57534E]">
                <Compass className="size-5 animate-spin text-[#1F7A6E]" />
                <span>Memuat bundel 38 provinsi &amp; deret 42 tahun NASA POWER...</span>
              </div>
            </div>
          ) : lens === "clock" ? (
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
              onSwitchToAtlas={() => setLens("atlas")}
            />
          ) : (
            <>
              {/* Verified 4-KPI National Executive Strip */}
              <section
                aria-label="Ringkasan Angka Terverifikasi Nasional"
                className="grid grid-cols-2 gap-3 lg:grid-cols-4"
              >
                <div className="rounded-xl border border-[var(--border)] bg-white p-4">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#57534E]">
                    Hari Termometer Menipu
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#EA580C]">
                    96,8%
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#57534E]">
                    Hari WBGT &gt;27,5°C terjadi saat Tmax ≤ 33°C (2024)
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-white p-4">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#57534E]">
                    Erosi Upah Informal
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#B91C1C]">
                    Rp 201,8 T<span className="text-xs font-normal text-[#57534E]">/thn</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#57534E]">
                    Rentang Rp 98,2–335,9 T · FEB UGM: -13 s.d. -20%/+1°C
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-white p-4">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#57534E]">
                    Reduksi Shift + Shelter
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#1F7A6E]">
                    -82,4%
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#57534E]">
                    Jam bahaya 2024 terpangkas (Yogyakarta/UGM: <strong>-93,8%</strong>)
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-white p-4">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#57534E]">
                    Subsidi BPJS TK BPU
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#1C1917]">
                    Rp 16.800<span className="text-xs font-normal text-[#57534E]">/bln</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#57534E]">
                    Rp 6,73 T/thn nasional vs hemat produktivitas Rp 183,1 T
                  </p>
                </div>
              </section>

              {/* Step 1: PETAKAN (38-Province Split-Toggle Atlas + 42yr Time Machine) */}
              <TeduhMap
                data={data}
                geojson={geojson}
                selectedProv={activeProvince.provinsi}
                selectedCityId={selectedCityId}
                onSelectProvince={handleSelectProvince}
                onSelectCity={handleSelectCity}
              />

              {/* Step 2: DIAGNOSA (12x12 Permenaker Heatmap + 42yr Trend + GEV + Live 24h) */}
              <TeduhDiagnostics
                data={data}
                province={activeProvince}
                activeCity={activeCity}
                liveForecast={liveForecast}
                onSelectProvince={handleSelectProvince}
                onSelectCity={handleSelectCity}
              />

              {/* Step 3 & 4: SIMULASI & TINDAK (En-ROADS Backtest 2024 + BPU APBD + CMIP6 2050) */}
              <TeduhSimulator
                data={data}
                province={activeProvince}
                activeCity={activeCity}
                params={simParams}
                onChangeParams={setSimParams}
                onPrintPolicyBrief={handlePrintPolicyBrief}
                onOpenAudit={() => setAuditOpen(true)}
              />
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-8 border-t border-[var(--border)] bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-[#57534E] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <strong className="text-[#1C1917]">TEDUH-ID</strong> · KIS ANAVA #21 FMIPA UGM ·
              Subtema Perubahan Iklim (SDG 1, SDG 8, SDG 13)
            </div>
            <div className="text-[11px]">
              Sumber: NASA POWER (1981–2026), BPS 38 Prov (2024–2026), World Bank CCKP CMIP6,
              Permenaker RI No. 5/2018, BMKG, BPJS TK BPU, &amp; FEB UGM.
            </div>
          </div>
        </footer>
      </div>

      {/* Audit Modal ("Buka Hitungannya") */}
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
