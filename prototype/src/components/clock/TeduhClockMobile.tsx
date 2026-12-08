import { useMemo, useState } from "react";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import {
  TeduhBikeIcon,
  TeduhClockIcon,
  TeduhEmergencyIcon,
  TeduhFlameIcon,
  TeduhGpsIcon,
  TeduhHardHatIcon,
  TeduhHeartPulseIcon,
  TeduhMapPinIcon,
  TeduhPhoneEmergencyIcon,
  TeduhRadioIcon,
  TeduhShareIcon,
  TeduhShieldCheckIcon,
  TeduhSproutIcon,
  TeduhSunWorkerIcon,
  TeduhThermometerIcon,
  TeduhUmbrellaIcon,
  TeduhWaterDropIcon,
  TeduhWifiOffIcon,
} from "@/components/ui/teduh-icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MetricTile } from "@/components/ui/metric-tile";
import { RoleTropicalHero, type RoleHeroKpi } from "@/components/ui/role-tropical-hero";
import { SegmentedProgressBar } from "@/components/ui/shadcn-studio-chart-component-01";
import {
  TropicalFreshCard,
  TropicalPalmWatermark,
} from "@/components/ui/tropical-brand";
import {
  classifyPermenaker,
  evaluateSymptomTriage,
  getProfessionGuidance,
  HEAT_SYMPTOM_OPTIONS,
} from "@/lib/wbgt-physics";
import type { LiveForecastBundle } from "@/lib/open-meteo";
import { cn } from "@/lib/utils";
import type {
  CityCaseStudy,
  ProvinceRecord,
  TeduhMasterV2,
  WorkerProfession,
} from "@/types/teduh";

interface TeduhClockMobileProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  liveForecast: LiveForecastBundle | null;
  profession: WorkerProfession;
  onChangeProfession: (job: WorkerProfession) => void;
  gpsLabel: string | null;
  onUseGps: () => void;
  gpsLoading: boolean;
  onSelectCity: (city: CityCaseStudy) => void;
  onSelectProvince: (prov: string) => void;
  onSwitchToCoordinator: () => void;
}

export function TeduhClockMobile({
  data,
  province,
  activeCity,
  liveForecast,
  profession,
  onChangeProfession,
  gpsLabel,
  onUseGps,
  gpsLoading,
  onSelectCity,
  onSelectProvince,
  onSwitchToCoordinator,
}: TeduhClockMobileProps) {
  const [inShade, setInShade] = useState(false);
  const [selectedHour, setSelectedHour] = useState<number>(() => {
    const h = new Date().getHours();
    return h >= 6 && h <= 17 ? h : 12;
  });
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const locationTitle = gpsLabel
    ? gpsLabel
    : activeCity
      ? activeCity.kota
      : `${province.ibukota}, ${province.provinsi}`;

  const daytimePoints = useMemo(() => {
    if (liveForecast?.hourly24?.length) {
      return liveForecast.hourly24.filter((p) => p.hour >= 6 && p.hour <= 17);
    }
    const monthIdx = new Date().getMonth();
    const hm = activeCity?.heatmap_12x12 ?? data.heatmaps_38prov[province.provinsi];
    if (hm) {
      return Array.from({ length: 12 }, (_, idx) => {
        const hour = 6 + idx;
        return {
          hour,
          label: `${String(hour).padStart(2, "0")}:00`,
          ta: hm.ta[idx]?.[monthIdx] ?? 30.5,
          rh: 74,
          sw: 600,
          ws: 1.6,
          wbgtOut: hm.out[idx]?.[monthIdx] ?? 28.5,
          wbgtShade: hm.shade[idx]?.[monthIdx] ?? 26.2,
        };
      });
    }
    return [];
  }, [liveForecast, activeCity, data.heatmaps_38prov, province.provinsi]);

  const activePoint =
    daytimePoints.find((p) => p.hour === selectedHour) ??
    daytimePoints[6] ?? {
      hour: 12,
      label: "12:00",
      ta: 32.1,
      rh: 74,
      sw: 780,
      ws: 1.6,
      wbgtOut: 29.4,
      wbgtShade: 26.8,
    };

  const workloadW = profession === "ojol" ? 300 : 400;
  const nabMain = workloadW === 400 ? 27.5 : 28.0;
  const activeWbgt = inShade ? activePoint.wbgtShade : activePoint.wbgtOut;
  const status = classifyPermenaker(activeWbgt, workloadW);
  const guidance = getProfessionGuidance(
    profession,
    status,
    activePoint.wbgtOut,
    activePoint.wbgtShade,
  );
  const shadeDrop = Math.max(0, activePoint.wbgtOut - activePoint.wbgtShade);

  const { safeHoursCount, safeHoursPct, bestHoursText } = useMemo(() => {
    const safePts = daytimePoints.filter(
      (p) => classifyPermenaker(inShade ? p.wbgtShade : p.wbgtOut, workloadW).tier === "safe",
    );
    const total = Math.max(1, daytimePoints.length);
    const count = safePts.length;
    const pct = (count / total) * 100;
    const chips = safePts.map((p) => p.label.slice(0, 2));
    const labelText =
      count === 0
        ? "Gunakan naungan penuh + jeda teduh tiap 20–30 menit"
        : `Jam paling aman (${count}/12 jam): ${chips.join(", ")} WIB`;
    return { safeHoursCount: count, safeHoursPct: pct, bestHoursText: labelText };
  }, [daytimePoints, inShade, workloadW]);

  const peakPoint = useMemo(
    () =>
      daytimePoints.reduce(
        (best, cur) => (cur.wbgtOut > best.wbgtOut ? cur : best),
        activePoint,
      ),
    [daytimePoints, activePoint],
  );

  const triage = useMemo(() => evaluateSymptomTriage(selectedSymptoms), [selectedSymptoms]);

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // Short personal quick-share WhatsApp text (for peers/family, NOT full admin broadcast studio)
  const quickShareText = useMemo(() => {
    return [
      `Info panas Teduh (${locationTitle}, pukul ${activePoint.label} WIB):`,
      `Termometer HP ${activePoint.ta.toFixed(1)}°C, tapi panas riil di tubuh (WBGT) ${activeWbgt.toFixed(1)}°C — status ${status.shortLabel.toUpperCase()}.`,
      `Saran: ${status.cycle}. ${status.hydration}.`,
      `${bestHoursText}. Tetap jaga kesehatan!`,
    ].join("\n");
  }, [activePoint, activeWbgt, bestHoursText, locationTitle, status]);

  const monthlyWageErosionRp = Math.round(province.erosi_upah_pekerja_mid_rp_bln);

  const heroKpis: RoleHeroKpi[] = [
    {
      icon: TeduhThermometerIcon,
      value: `${activePoint.ta.toFixed(1)}°C`,
      label: "Termometer HP Sekarang",
      caption: `Kelembapan ${activePoint.rh}% · Pukul ${activePoint.label} WIB`,
      accentClass: "text-[#063B4D]",
      badgeClass: "bg-[#F4F8F9]",
    },
    {
      icon: TeduhFlameIcon,
      value: `${activeWbgt.toFixed(1)}°C`,
      label: "Panas Riil Badan (WBGT)",
      caption: `Status ${status.shortLabel} · NAB ${nabMain.toFixed(1)}°C`,
      accentClass:
        status.tier === "safe"
          ? "text-[#0A8F9D]"
          : status.tier === "caution"
            ? "text-[#D98A3A]"
            : status.tier === "danger"
              ? "text-[#C65A4B]"
              : "text-[#B8227B]",
      badgeClass:
        status.tier === "safe"
          ? "bg-[#ECF8F7]"
          : status.tier === "caution"
            ? "bg-[#FCF6EC]"
            : status.tier === "danger"
              ? "bg-[#FDF2F0]"
              : "bg-[#FBF0F7]",
    },
    {
      icon: TeduhUmbrellaIcon,
      value: `-${shadeDrop.toFixed(1)}°C`,
      label: "Efek Berteduh Sekarang",
      caption: `Turun ke ${activePoint.wbgtShade.toFixed(1)}°C di bawah naungan`,
      accentClass: "text-[#55742E]",
      badgeClass: "bg-[#F3F7ED]",
    },
    {
      icon: TeduhClockIcon,
      value: `${safeHoursCount}/12 Jam`,
      label: "Jendela Aman Hari Ini",
      caption: profession === "ojol" ? "BPU mulai Rp 280/hr (diskon 50%)" : "Proteksi BPU Rp 560/hari",
      accentClass: "text-[#0A8F9D]",
      badgeClass: "bg-[#ECF8F7]",
    },
  ];

  return (
    <div className="bg-tropical-mist">
      {/* Role 3 Tailored 2D Tropical Split-Aerial Hero (Mobile-First 3-Second Glance) */}
      <RoleTropicalHero
        ariaLabel="Beranda Mode Pekerja 3-Detik"
        eyebrow="ROLE 3 · PEKERJA INFORMAL (TEDUH-CLOCK 3 DETIK)"
        badges={
          <Badge variant={liveForecast?.source === "live-open-meteo" ? "safe" : "secondary"}>
            {liveForecast?.source === "live-open-meteo" ? (
              <TeduhRadioIcon className="size-3.5" />
            ) : (
              <TeduhWifiOffIcon className="size-3.5" />
            )}
            {liveForecast?.source === "live-open-meteo" ? "Live Hari Ini" : "Mode Offline 2024"}
          </Badge>
        }
        headline={
          <>
            Cek Jam <span className="text-[#0A8F9D]">Aman</span>,
            <br />
            Kerja <span className="text-[#6B8F3D]">Lebih Teduh.</span>
          </>
        }
        description={
          <>
            Panduan super ringkas untuk <strong className="text-[#063B4D]">Ojol/Kurir/PKL</strong>,{" "}
            <strong className="text-[#063B4D]">Tukang Proyek</strong>, dan{" "}
            <strong className="text-[#063B4D]">Petani</strong> di{" "}
            <strong className="text-[#063B4D]">{locationTitle}</strong> — cek batas aman Permenaker
            dalam 3 detik, triase gejala P3K 119/112, &amp; akses BPJS BPU.
          </>
        }
        imageSrc="/assets/tropical/pillar-workers.webp"
        imageAlt="Pekerja lapangan luar ruang Indonesia di bawah naungan teduh tropis"
        controls={
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.18)] max-w-md">
              <TeduhMapPinIcon className="size-5 shrink-0" />
              <select
                aria-label="Pilih Lokasi Kerja Saya"
                value={activeCity ? `city:${activeCity.city_id}` : `prov:${province.provinsi}`}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val.startsWith("city:")) {
                    const c = data.cities_8.find((x) => x.city_id === val.slice(5));
                    if (c) onSelectCity(c);
                  } else {
                    onSelectProvince(val.slice(5));
                  }
                }}
                className="h-9 min-w-0 flex-1 bg-transparent text-xs font-semibold text-[#063B4D] outline-none cursor-pointer sm:text-sm"
              >
                <optgroup label="8 Kota Studi Kasus">
                  {data.cities_8.map((c) => (
                    <option key={c.city_id} value={`city:${c.city_id}`}>
                      ★ {c.kota}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="38 Provinsi Indonesia">
                  {data.provinces_38.map((p) => (
                    <option key={p.provinsi} value={`prov:${p.provinsi}`}>
                      {p.ibukota} ({p.provinsi})
                    </option>
                  ))}
                </optgroup>
              </select>
              <Button
                size="sm"
                variant="canopy"
                className="h-9 px-4"
                onClick={onUseGps}
                disabled={gpsLoading}
              >
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/95">
                  <TeduhGpsIcon className="size-3.5" />
                </span>
                <span>{gpsLoading ? "Mencari..." : "GPS Saya"}</span>
              </Button>
            </div>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(quickShareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#063B4D]/14 bg-white/94 px-5 text-sm font-semibold text-[#063B4D] shadow-xs hover:bg-[#ECF5F4] transition-colors"
            >
              <TeduhShareIcon className="size-4.5" />
              <span>Kirim ke WA</span>
            </a>
          </div>
        }
        rightCard={
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: status.color }}
                />
                <span className="text-xs font-semibold text-[#063B4D]">
                  {locationTitle} · {activePoint.label} WIB
                </span>
              </div>
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase text-white"
                style={{ backgroundColor: status.color }}
              >
                {status.shortLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#F7FAF9] p-3 ring-1 ring-[#063B4D]/8">
                <div className="text-[10.5px] font-medium text-[#466873]">Termometer HP</div>
                <div className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[#063B4D]">
                  {activePoint.ta.toFixed(1)}°C
                </div>
                <div className="text-[10.5px] text-[#466873]">RH {activePoint.rh}%</div>
              </div>
              <div
                className="rounded-2xl p-3 ring-1"
                style={{
                  backgroundColor: `${status.color}12`,
                  ["--tw-ring-color" as string]: `${status.color}38`,
                }}
              >
                <div className="text-[10.5px] font-semibold" style={{ color: status.color }}>
                  WBGT Badan
                </div>
                <div
                  className="mt-0.5 font-display text-2xl font-semibold tabular-nums"
                  style={{ color: status.color }}
                >
                  {activeWbgt.toFixed(1)}°C
                </div>
                <div className="text-[10.5px] text-[#466873]">
                  Teduh: -{shadeDrop.toFixed(1)}°C
                </div>
              </div>
            </div>

            {/* Instant Sun / Shade Switch right inside Hero Card */}
            <div className="grid grid-cols-2 gap-1 rounded-full bg-[#ECF5F4] p-1 text-[11px] ring-1 ring-[#063B4D]/8">
              <button
                type="button"
                onClick={() => setInShade(false)}
                className={cn(
                  "rounded-full py-1.5 font-semibold transition-colors cursor-pointer",
                  !inShade ? "bg-[#C65A4B] text-white" : "text-[#466873] hover:text-[#063B4D]",
                )}
              >
                Terik ({activePoint.wbgtOut.toFixed(1)}°)
              </button>
              <button
                type="button"
                onClick={() => setInShade(true)}
                className={cn(
                  "rounded-full py-1.5 font-semibold transition-colors cursor-pointer",
                  inShade ? "bg-[#0A8F9D] text-white" : "text-[#466873] hover:text-[#063B4D]",
                )}
              >
                Teduh ({activePoint.wbgtShade.toFixed(1)}°)
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-[#063B4D]/8 pt-2.5 text-[11px] text-[#466873]">
              <span>Puncak terik hari ini:</span>
              <span className="font-mono font-semibold text-[#B8227B] tabular-nums">
                {peakPoint.label} WIB ({peakPoint.wbgtOut.toFixed(1)}°C)
              </span>
            </div>
          </div>
        }
        kpis={heroKpis}
      />

      {/* Focused Single-Stack + Clean 2-Col Mobile-First Workspace */}
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 space-y-6">
        {/* STEP 1: Profession + Sun/Shade Big Toggle */}
        <Card>
          <CardContent className="p-4.5 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#063B4D]">
                1. Pilih Pekerjaan &amp; Kondisi Anda Saat Ini:
              </span>
              <Badge variant="safe" className="font-mono text-[10px]">
                Batas Aman Permenaker: {nabMain.toFixed(1)}°C ({workloadW}W)
              </Badge>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(
                [
                  ["ojol", "Ojol · Kurir · PKL", "Beban Sedang · 300W", TeduhBikeIcon],
                  ["konstruksi", "Tukang · Proyek", "Beban Berat · 400W", TeduhHardHatIcon],
                  ["petani", "Petani · Kebun", "Beban Berat · 400W", TeduhSproutIcon],
                ] as const
              ).map(([id, label, sub, Icon]) => {
                const active = profession === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeProfession(id)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl p-3 text-left transition-all cursor-pointer",
                      active
                        ? "bg-[#063B4D] text-white shadow-sm ring-1 ring-[#063B4D]"
                        : "bg-[#F7FAF9] text-[#063B4D] ring-1 ring-[#063B4D]/10 hover:bg-[#ECF5F4]",
                    )}
                  >
                    <Avatar className="size-11.5 shrink-0 rounded-2xl after:border-0">
                      <AvatarFallback
                        className={cn(
                          "rounded-2xl",
                          active
                            ? "bg-white/95 ring-1 ring-white/80 shadow-xs"
                            : "bg-white ring-1 ring-[#063B4D]/12",
                        )}
                      >
                        <Icon className="size-7.5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold sm:text-sm">{label}</div>
                      <div
                        className={cn(
                          "text-[10px]",
                          active ? "text-[#A6E3E0]" : "text-[#466873]",
                        )}
                      >
                        {sub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-full bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10">
              <button
                type="button"
                onClick={() => setInShade(false)}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition-all cursor-pointer",
                  !inShade
                    ? "bg-[#C65A4B] text-white shadow-xs"
                    : "text-[#466873] hover:text-[#063B4D]",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-5.5 items-center justify-center rounded-full",
                    !inShade ? "bg-white/95" : "",
                  )}
                >
                  <TeduhSunWorkerIcon className="size-4" />
                </span>
                <span>Di Terik Langsung ({activePoint.wbgtOut.toFixed(1)}°C)</span>
              </button>
              <button
                type="button"
                onClick={() => setInShade(true)}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition-all cursor-pointer",
                  inShade
                    ? "bg-[#0A8F9D] text-white shadow-xs"
                    : "text-[#466873] hover:text-[#063B4D]",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-5.5 items-center justify-center rounded-full",
                    inShade ? "bg-white/95" : "",
                  )}
                >
                  <TeduhUmbrellaIcon className="size-4" />
                </span>
                <span>Di Bawah Teduh ({activePoint.wbgtShade.toFixed(1)}°C)</span>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* STEP 2: HIGH-CONTRAST 3-SECOND STATUS CARD */}
        <div
          className="overflow-hidden rounded-3xl bg-white shadow-[0_16px_38px_-16px_rgba(6,59,77,0.22)] ring-2 transition-colors duration-300"
          style={{ ["--tw-ring-color" as string]: status.color }}
        >
          <div
            className="relative overflow-hidden p-5 sm:p-6 text-white"
            style={{ backgroundColor: status.color }}
          >
            <TropicalPalmWatermark className="absolute -right-10 -top-10 size-48 text-white/12" />
            <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs font-medium opacity-95">
              <span>
                {locationTitle} · Pukul {activePoint.label} WIB ·{" "}
                {inShade ? "Di Bawah Naungan" : "Di Terik Langsung"}
              </span>
              <span className="rounded-full bg-black/20 px-3 py-0.5 font-mono text-[11px] font-semibold">
                Puncak {peakPoint.label} WIB ({peakPoint.wbgtOut.toFixed(1)}°C)
              </span>
            </div>
            <h2 className="relative mt-2 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              {status.label}
            </h2>
            <p className="relative mt-1 text-xs opacity-92 sm:text-sm">{guidance.title}</p>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {/* 3 Simple High-Contrast Numbers */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <MetricTile
                icon={TeduhThermometerIcon}
                label="Termometer HP"
                value={`${activePoint.ta.toFixed(1)}°C`}
                caption={`Lembap ${activePoint.rh}% · Tampak biasa?`}
                tone="neutral"
              />
              <MetricTile
                icon={TeduhFlameIcon}
                label="Panas di Badan (WBGT)"
                value={`${activeWbgt.toFixed(1)}°C`}
                caption={`Status: ${status.shortLabel} (NAB ${status.thresholdUsed.toFixed(1)}°C)`}
                tone={
                  status.tier === "safe"
                    ? "primary"
                    : status.tier === "caution"
                      ? "caution"
                      : status.tier === "danger"
                        ? "danger"
                        : "stop"
                }
              />
              <MetricTile
                icon={TeduhUmbrellaIcon}
                label="Efek Berteduh"
                value={`-${shadeDrop.toFixed(1)}°C`}
                caption={`Jadi ${activePoint.wbgtShade.toFixed(1)}°C di bawah naungan`}
                tone="canopy"
              />
            </div>

            {/* Safe Window Progress + Interactive 12h Strip */}
            <div className="rounded-2xl bg-[#F7FAF9] p-4 ring-1 ring-[#063B4D]/8 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-[#063B4D]">
                    Jam Kerja Paling Aman Hari Ini (Ketuk Jam untuk Cek):
                  </span>
                  <p className="text-[11px] text-[#466873]">{bestHoursText}</p>
                </div>
                <span className="font-mono text-base font-semibold tabular-nums text-[#0A8F9D]">
                  {safeHoursCount}/12 jam aman
                </span>
              </div>

              <SegmentedProgressBar
                percentage={safeHoursPct}
                className="h-5"
                ariaLabel={`Jendela aman hari ini: ${safeHoursCount} dari 12 jam`}
              />

              <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12 pt-1">
                {daytimePoints.map((pt) => {
                  const wVal = inShade ? pt.wbgtShade : pt.wbgtOut;
                  const st = classifyPermenaker(wVal, workloadW);
                  const isActive = pt.hour === selectedHour;
                  return (
                    <button
                      key={pt.hour}
                      type="button"
                      onClick={() => setSelectedHour(pt.hour)}
                      className={cn(
                        "flex flex-col items-center rounded-xl py-2 text-white transition-all cursor-pointer",
                        isActive
                          ? "ring-2 ring-[#063B4D] ring-offset-2 scale-105 shadow-sm"
                          : "opacity-88 hover:opacity-100",
                      )}
                      style={{ backgroundColor: st.color }}
                    >
                      <span className="font-mono text-[10px] font-bold">{pt.label.slice(0, 2)}</span>
                      <span className="font-mono text-[11px] font-semibold tabular-nums">
                        {wVal.toFixed(0)}°
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Anti-Penalty Action Cards */}
            <TropicalFreshCard tone="seafoam" motif="monstera" className="p-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <TeduhClockIcon className="size-5" />
                    <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#063B4D]">
                      Yang Perlu Anda Lakukan Sekarang
                    </span>
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
                    style={{ backgroundColor: status.color }}
                  >
                    {status.cycle}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {guidance.bullets.map((b, i) => {
                    const meta =
                      i === 0
                        ? { icon: TeduhClockIcon, title: "Pola Kerja–Teduh" }
                        : i === 1
                          ? { icon: TeduhWaterDropIcon, title: "Aturan Minum" }
                          : { icon: TeduhUmbrellaIcon, title: "Tips Lapangan" };
                    const BulletIcon = meta.icon;
                    return (
                      <div
                        key={i}
                        className="rounded-xl bg-white/95 p-3 ring-1 ring-[#063B4D]/8 space-y-1.5"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#F7FAF9] ring-1"
                            style={{ ["--tw-ring-color" as string]: `${status.color}40` }}
                          >
                            <BulletIcon className="size-5" />
                          </span>
                          <span className="font-display text-[11px] font-semibold text-[#063B4D]">
                            {meta.title}
                          </span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-[#254B57]">{b}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TropicalFreshCard>
          </div>
        </div>

        {/* STEP 3 & 4: INTERACTIVE 30-SEC SYMPTOM TRIAGE + PERSONAL BPU PROTECTION CARD */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Interactive 30-Second Symptom Self-Check & 119/112 First Aid */}
          <div className="lg:col-span-7">
            <TropicalFreshCard
              tone={triage.severity === "heatstroke" ? "magenta" : triage.severity === "exhaustion" ? "blush" : triage.severity === "dehidrasi" ? "mango" : "seafoam"}
              motif="wave"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-11 shrink-0 rounded-2xl after:border-0 shadow-xs">
                    <AvatarFallback className="rounded-2xl bg-white ring-1 ring-[#063B4D]/10">
                      {triage.callEmergency ? (
                        <TeduhEmergencyIcon className="size-7" />
                      ) : (
                        <TeduhHeartPulseIcon className="size-7" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#063B4D]">
                      Cek Kondisi Tubuh 30 Detik (P3K Panas)
                    </h3>
                    <p className="text-[11px] text-[#466873]">
                      Ketuk gejala yang Anda atau rekan rasakan sekarang:
                    </p>
                  </div>
                </div>
                <a
                  href="tel:119"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#B8227B] px-3 py-1 font-mono text-[11px] font-bold text-white shadow-xs hover:bg-[#931861]"
                >
                  <span className="inline-flex size-4.5 items-center justify-center rounded-full bg-white/95">
                    <TeduhPhoneEmergencyIcon className="size-3.5" />
                  </span>
                  <span>DARURAT 119 / 112</span>
                </a>
              </div>

              {/* Selectable Symptom Chips */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {HEAT_SYMPTOM_OPTIONS.map((opt) => {
                  const picked = selectedSymptoms.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleSymptom(opt.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ring-1",
                        picked
                          ? opt.severity === "heatstroke"
                            ? "bg-[#B8227B] text-white ring-[#B8227B]"
                            : opt.severity === "exhaustion"
                              ? "bg-[#C65A4B] text-white ring-[#C65A4B]"
                              : "bg-[#D98A3A] text-white ring-[#D98A3A]"
                          : "bg-white/95 text-[#063B4D] ring-[#063B4D]/10 hover:bg-white",
                      )}
                    >
                      {picked ? (
                        <Check className="size-3.5 shrink-0" />
                      ) : (
                        <CheckCircle2 className="size-3.5 shrink-0 opacity-35" />
                      )}
                      <span className="leading-snug">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Triage Verdict & 4 Steps */}
              <div
                className="rounded-2xl bg-white/96 p-4 ring-2 space-y-2.5"
                style={{ ["--tw-ring-color" as string]: triage.color }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-display text-xs font-bold uppercase tracking-wide"
                    style={{ color: triage.color }}
                  >
                    {triage.title}
                  </span>
                  {selectedSymptoms.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setSelectedSymptoms([])}
                      className="text-[11px] font-semibold text-[#466873] underline cursor-pointer"
                    >
                      Reset
                    </button>
                  ) : null}
                </div>
                <p className="text-xs leading-relaxed text-[#254B57]">{triage.actionSummary}</p>
                <ol className="space-y-1.5 pt-1 text-[11px] text-[#063B4D]">
                  {triage.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2">
                      <span
                        className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold text-white"
                        style={{ backgroundColor: triage.color }}
                      >
                        {i + 1}
                      </span>
                      <span className="leading-snug">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="border-t border-[#063B4D]/8 pt-2 text-[10px] text-[#466873]">
                  <strong>Catatan Jujur:</strong> Ini panduan pertolongan pertama non-medis, bukan
                  diagnosis dokter. Segera hubungi 119/112 atau Puskesmas/Pos UKK terdekat bila
                  gejala memberat.
                </p>
              </div>
            </TropicalFreshCard>
          </div>

          {/* Personal BPJS TK BPU Protection & Wage Impact Card */}
          <div className="lg:col-span-5 space-y-4">
            <TropicalFreshCard tone="canopy" motif="monstera" className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-11 shrink-0 rounded-2xl after:border-0 shadow-xs">
                    <AvatarFallback className="rounded-2xl bg-white ring-1 ring-[#6B8F3D]/20">
                      <TeduhShieldCheckIcon className="size-7" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#063B4D]">
                      Hak Proteksi BPJS TK BPU
                    </h3>
                    <p className="text-[11px] font-medium text-[#3F5821]">
                      Jaring pengaman pekerja di {province.provinsi}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#6B8F3D] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  {profession === "ojol" ? "Mulai Rp 8.400/bln" : "Rp 16.800/bln"}
                </span>
              </div>

              <div className="rounded-2xl bg-white/95 p-3.5 ring-1 ring-[#6B8F3D]/18 space-y-3">
                <div className="rounded-xl bg-[#FDF4F2] p-2.5 ring-1 ring-[#C65A4B]/20 text-xs">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#8D3428]">
                    Estimasi Erosi Upah Akibat Panas ({province.provinsi})
                  </div>
                  <div className="mt-0.5 font-mono text-base font-bold text-[#C65A4B] tabular-nums">
                    ~Rp {monthlyWageErosionRp.toLocaleString("id-ID")} / bulan
                  </div>
                  <p className="text-[10px] text-[#466873]">
                    Bandingkan dengan iuran proteksi BPU hanya Rp 560/hari (atau ~Rp 280/hari
                    dengan diskon 50% ojol/kurir).
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-[#F3F8EC] p-2.5 ring-1 ring-[#6B8F3D]/15">
                    <div className="text-[10px] font-semibold uppercase text-[#55742E]">JKK</div>
                    <div className="font-display text-xs font-semibold text-[#063B4D]">
                      Biaya Medis Tanpa Batas
                    </div>
                    <p className="text-[10px] text-[#466873]">Saat kerja/di jalan</p>
                  </div>
                  <div className="rounded-xl bg-[#EDF8F7] p-2.5 ring-1 ring-[#0A8F9D]/15">
                    <div className="text-[10px] font-semibold uppercase text-[#0A8F9D]">JKM</div>
                    <div className="font-mono text-xs font-bold text-[#063B4D]">Rp 42 Juta</div>
                    <p className="text-[10px] text-[#466873]">+ beasiswa 2 anak</p>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-[#063B4D]/8 pt-2.5 text-[11px] leading-relaxed text-[#254B57]">
                  <div>
                    <strong className="text-[#063B4D]">1. Daftar Mandiri:</strong> Lewat aplikasi{" "}
                    <strong>JMO (Jamsostek Mobile)</strong> atau agen perbankan terdekat.
                  </div>
                  <div>
                    <strong className="text-[#3F5821]">2. Jalur Subsidi 100% Gratis:</strong>{" "}
                    Tanyakan kuota pekerja rentan (APBD/DBHCHT/Dana Desa seperti{" "}
                    <em>Perbup Sleman 45/2022</em>) lewat ketua komunitas, kelompok tani, kelurahan,
                    atau Dinsos/Disnaker setempat.
                  </div>
                </div>
              </div>
            </TropicalFreshCard>

            {/* Light Pointer for Leaders/Foremen */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/90 p-3.5 ring-1 ring-[#063B4D]/10 text-xs">
              <div className="text-[#254B57]">
                <strong className="text-[#063B4D] block">Anda Mandor / Admin Grup WA?</strong>
                <span className="text-[11px]">
                  Buka Studio Siaran PNG &amp; kalkulator galon kru di Role Koordinator.
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={onSwitchToCoordinator}>
                <span>Koordinator</span>
                <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
