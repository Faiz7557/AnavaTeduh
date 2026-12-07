import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertOctagon,
  ArrowLeft,
  Bike,
  Check,
  Clock,
  Copy,
  Download,
  Droplets,
  Flame,
  HardHat,
  LocateFixed,
  MapPin,
  MessageSquareText,
  Radio,
  Share2,
  Shield,
  Sprout,
  Sun,
  Thermometer,
  Umbrella,
  WifiOff,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MetricTile } from "@/components/ui/metric-tile";
import {
  ChartContainer,
  ChartTooltipContent,
  SegmentedProgressBar,
  type ChartConfig,
} from "@/components/ui/shadcn-studio-chart-component-01";
import {
  TropicalEyebrow,
  TropicalFreshCard,
  TropicalPalmWatermark,
} from "@/components/ui/tropical-brand";
import {
  classifyPermenaker,
  getProfessionGuidance,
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
  gpsLabel: string | null;
  onUseGps: () => void;
  gpsLoading: boolean;
  onSelectCity: (city: CityCaseStudy) => void;
  onSelectProvince: (prov: string) => void;
  onSwitchToAtlas: () => void;
}

type WaTone = "santai" | "jawa" | "mandor";

const CLOCK_CHART_CONFIG: ChartConfig = {
  ta: { label: "Termometer HP (°C)", color: "#466873" },
  wbgtOut: { label: "WBGT Terik (°C)", color: "#C65A4B" },
  wbgtShade: { label: "WBGT Teduh (°C)", color: "#0A8F9D" },
};

export function TeduhClockMobile({
  data,
  province,
  activeCity,
  liveForecast,
  gpsLabel,
  onUseGps,
  gpsLoading,
  onSelectCity,
  onSelectProvince,
  onSwitchToAtlas,
}: TeduhClockMobileProps) {
  const [profession, setProfession] = useState<WorkerProfession>("ojol");
  const [inShade, setInShade] = useState(false);
  const [selectedHour, setSelectedHour] = useState<number>(() => {
    const h = new Date().getHours();
    return h >= 6 && h <= 17 ? h : 12; // Default 12:00 WIB if opened at night so danger demo is clear
  });
  const [waTone, setWaTone] = useState<WaTone>("santai");
  const [copied, setCopied] = useState(false);

  const locationTitle = gpsLabel
    ? gpsLabel
    : activeCity
      ? activeCity.kota
      : `${province.ibukota}, ${province.provinsi}`;

  const daytimePoints = useMemo(() => {
    if (liveForecast?.hourly24?.length) {
      return liveForecast.hourly24.filter((p) => p.hour >= 6 && p.hour <= 17);
    }
    // Instant first-paint fallback from verified 2024 NASA POWER matrix before Open-Meteo responds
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

  // Safe hours count, chips & share for 24-segment progress visual
  const { safeHoursCount, safeHoursPct, safeHourChips, bestHoursText } = useMemo(() => {
    const safePts = daytimePoints.filter(
      (p) => classifyPermenaker(inShade ? p.wbgtShade : p.wbgtOut, workloadW).tier === "safe",
    );
    const total = Math.max(1, daytimePoints.length);
    const count = safePts.length;
    const pct = (count / total) * 100;
    const chips = safePts.map((p) => p.label.slice(0, 2));
    const labelText =
      count === 0
        ? "Gunakan naungan penuh + jeda tiap 20–30 menit"
        : `Jam aman (${count}/12 jam): ${chips.join(", ")} WIB`;
    return { safeHoursCount: count, safeHoursPct: pct, safeHourChips: chips, bestHoursText: labelText };
  }, [daytimePoints, inShade, workloadW]);

  const peakPoint = useMemo(
    () =>
      daytimePoints.reduce(
        (best, cur) => (cur.wbgtOut > best.wbgtOut ? cur : best),
        activePoint,
      ),
    [daytimePoints, activePoint],
  );

  const chartData = useMemo(
    () =>
      daytimePoints.map((pt) => ({
        time: pt.label.slice(0, 2),
        ta: Number(pt.ta.toFixed(1)),
        wbgtOut: Number(pt.wbgtOut.toFixed(1)),
        wbgtShade: Number(pt.wbgtShade.toFixed(1)),
      })),
    [daytimePoints],
  );

  // 100% Deterministic WhatsApp Broadcast Composer (3 Indonesian local tones, zero LLM)
  const waMessage = useMemo(() => {
    const jobName =
      profession === "ojol"
        ? "Ojol/Kurir/PKL"
        : profession === "petani"
          ? "Petani/Kebun"
          : "Pekerja Proyek/Konstruksi";
    const tierIcon =
      status.tier === "safe"
        ? "🟢"
        : status.tier === "caution"
          ? "🟡"
          : status.tier === "danger"
            ? "🟠"
            : "🔴";

    if (waTone === "jawa") {
      return [
        `${tierIcon} *INFO PANAS TEDUH-ID — ${locationTitle}*`,
        `Kang/Mbak sedulur ${jobName}, ati-ati dino iki panas lembap:`,
        `• Jam ${activePoint.label} WIB: HP nulis *${activePoint.ta}°C*, tapi panas nang awak (WBGT) wis *${activeWbgt.toFixed(1)}°C* (${status.shortLabel.toUpperCase()})!`,
        `• Puncak paling panas jam *${peakPoint.label} WIB* (${peakPoint.wbgtOut}°C WBGT).`,
        `• Ojo lali ngombe banyu ben 15–20 menit lan ngiyup sedhela (${status.cycle}).`,
        `• ${bestHoursText}`,
        `Cek jadwal aman lengkap (tanpa install): TEDUH-ID`,
      ].join("\n");
    }

    if (waTone === "mandor") {
      return [
        `${tierIcon} *PANDUAN K3 IKLIM KERJA (PERMENAKER 5/2018)*`,
        `Lokasi: *${locationTitle}* | Sektor: *${jobName}*`,
        `Pukul ${activePoint.label} WIB: Suhu Udara ${activePoint.ta}°C | *WBGT ${activeWbgt.toFixed(1)}°C* (${status.label})`,
        `Puncak Siang: ${peakPoint.label} WIB (${peakPoint.wbgtOut}°C WBGT)`,
        `Tindakan Wajib: ${status.cycle}. ${status.hydration}.`,
        `Catatan Naungan: Bekerja di bawah tenda menurunkan WBGT dari ${activePoint.wbgtOut}°C ke ${activePoint.wbgtShade}°C.`,
        `Sumber: TEDUH-ID (Stull–Liljegren WBGT × Permenaker RI No. 5/2018)`,
      ].join("\n");
    }

    return [
      `${tierIcon} *Peringatan Panas TEDUH-ID — ${locationTitle}*`,
      `Halo rekan ${jobName}! Hati-hati jam ${activePoint.label} WIB:`,
      `• Di termometer HP cuma *${activePoint.ta}°C*, tapi panas riil di tubuh (WBGT) tembus *${activeWbgt.toFixed(1)}°C* (*${status.shortLabel.toUpperCase()}*).`,
      `• Puncak terik hari ini pukul *${peakPoint.label} WIB* (${peakPoint.wbgtOut}°C WBGT).`,
      `• Saran: ${status.cycle}. ${status.hydration}.`,
      `• ${bestHoursText}`,
      `Tetap sehat, cari tempat teduh kalau mulai pusing! — TEDUH-ID`,
    ].join("\n");
  }, [activePoint, activeWbgt, bestHoursText, locationTitle, peakPoint, profession, status, waTone]);

  const handleCopyWa = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard error */
    }
  };

  // Render crisp 1080x1350 shareable WhatsApp PNG card on offscreen HTML5 Canvas
  const handleDownloadPngCard = () => {
    const W = 1080;
    const H = 1350;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#F7FAF9";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = status.color;
    ctx.fillRect(0, 0, W, 380);

    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.font = "600 28px system-ui, sans-serif";
    ctx.fillText("TEDUH-ID · KARTU JAM AMAN KERJA (PERMENAKER 5/2018)", 64, 86);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 58px system-ui, sans-serif";
    ctx.fillText(locationTitle.slice(0, 32), 64, 175);

    ctx.font = "700 44px system-ui, sans-serif";
    ctx.fillText(status.label.slice(0, 38), 64, 255);

    ctx.font = "500 28px system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(
      `Pukul ${activePoint.label} WIB · ${inShade ? "Di Bawah Naungan/Tenda" : "Di Bawah Terik Langsung"} · ${workloadW}W`,
      64,
      325,
    );

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(64, 425, W - 128, 220);
    ctx.strokeStyle = "#D5E6E5";
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 425, W - 128, 220);

    ctx.fillStyle = "#466873";
    ctx.font = "600 26px system-ui, sans-serif";
    ctx.fillText("TERMOMETER HP (SUHU KERING)", 104, 488);
    ctx.fillStyle = "#063B4D";
    ctx.font = "700 76px monospace";
    ctx.fillText(`${activePoint.ta.toFixed(1)}°C`, 104, 588);

    ctx.fillStyle = status.color;
    ctx.font = "600 26px system-ui, sans-serif";
    ctx.fillText("PANAS RIIL TUBUH (WBGT)", 565, 488);
    ctx.font = "700 76px monospace";
    ctx.fillText(`${activeWbgt.toFixed(1)}°C`, 565, 588);

    ctx.fillStyle = "#063B4D";
    ctx.font = "700 34px system-ui, sans-serif";
    ctx.fillText("AKSI CEPAT DI LAPANGAN:", 64, 725);

    ctx.font = "500 28px system-ui, sans-serif";
    ctx.fillStyle = "#254B57";
    const lines = [
      `• Siklus: ${status.cycle}`,
      `• Hidrasi: ${status.hydration}`,
      `• Naungan: Tenda/teduh menurunkan WBGT ke ${activePoint.wbgtShade.toFixed(1)}°C`,
      `• ${bestHoursText}`,
    ];
    lines.forEach((ln, i) => {
      ctx.fillText(ln.slice(0, 66), 64, 790 + i * 58);
    });

    ctx.fillStyle = "#063B4D";
    ctx.font = "700 30px system-ui, sans-serif";
    ctx.fillText("JADWAL WARNA HARI INI (06:00 – 17:00 WIB)", 64, 1065);

    const cellW = (W - 128 - 11 * 8) / 12;
    daytimePoints.forEach((pt, idx) => {
      const wVal = inShade ? pt.wbgtShade : pt.wbgtOut;
      const st = classifyPermenaker(wVal, workloadW);
      const x = 64 + idx * (cellW + 8);
      ctx.fillStyle = st.color;
      ctx.fillRect(x, 1095, cellW, 92);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 22px monospace";
      ctx.fillText(pt.label.slice(0, 2), x + 16, 1134);
      ctx.font = "600 20px monospace";
      ctx.fillText(`${wVal.toFixed(0)}°`, x + 16, 1170);
    });

    ctx.fillStyle = "#466873";
    ctx.font = "500 24px system-ui, sans-serif";
    ctx.fillText(
      `Sumber: TEDUH-ID (${liveForecast?.source === "live-open-meteo" ? "Live Open-Meteo × Liljegren" : "NASA POWER 2024"}) · Permenaker RI No. 5/2018`,
      64,
      1285,
    );

    const a = document.createElement("a");
    a.download = `TEDUH-Clock-${locationTitle.replace(/[^a-zA-Z0-9]+/g, "-")}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  };

  return (
    <div>
      {/* Synchronized Tropical Editorial Worker Hero */}
      <section
        aria-label="Beranda Mode Pekerja TEDUH-Clock"
        className="relative overflow-hidden border-b border-[#063B4D]/8 bg-[#F7FAF9]"
      >
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/assets/tropical/pillar-shelter.webp"
            alt="Sinar pagi tropis menembus kanopi palem di atas sawah teduh Indonesia"
            className="h-full w-full object-cover object-right opacity-90"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, #F7FAF9 0%, #F7FAF9 36%, rgba(247,250,249,0.92) 52%, rgba(247,250,249,0.52) 68%, rgba(6,59,77,0.22) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24"
            style={{
              background:
                "linear-gradient(180deg, rgba(247,250,249,0) 0%, rgba(247,250,249,0.9) 80%, #F7FAF9 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Headline + Inline Location/GPS Pill */}
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <TropicalEyebrow>TEDUH-CLOCK · PANDUAN 3 DETIK LAPANGAN</TropicalEyebrow>
                <Badge variant={liveForecast?.source === "live-open-meteo" ? "safe" : "secondary"}>
                  {liveForecast?.source === "live-open-meteo" ? (
                    <Radio className="size-3 text-[#0A8F9D]" />
                  ) : (
                    <WifiOff className="size-3" />
                  )}
                  {liveForecast?.sourceLabel ?? "Memuat prakiraan..."}
                </Badge>
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#063B4D] sm:text-5xl">
                Cek Jam <span className="text-[#0A8F9D]">Aman</span>,
                <br />
                Kerja <span className="text-[#6B8F3D]">Lebih Teduh.</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#365964]">
                Pilih titik lokasi, profesi luar ruang, dan kondisi naungan — dapatkan ambang hukum{" "}
                <strong className="text-[#063B4D]">Permenaker RI No. 5/2018</strong>, pengingat
                hidrasi, serta kartu peringatan WhatsApp siap bagikan.
              </p>

              {/* Inline Location + GPS Pill Bar (Mirrors TropicalHero) */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.18)] max-w-lg">
                  <MapPin className="size-4 shrink-0 text-[#0A8F9D]" />
                  <select
                    aria-label="Pilih Lokasi Lapangan"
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
                    <optgroup label="8 Kota Studi Kasus (Profil 24 Jam)">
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
                    <LocateFixed className="size-3.5" />
                    <span>{gpsLoading ? "Mencari..." : "GPS Saya"}</span>
                  </Button>
                </div>

                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 bg-white/92 backdrop-blur-xs"
                  onClick={onSwitchToAtlas}
                >
                  <ArrowLeft className="size-4 text-[#0A8F9D]" />
                  <span>Atlas 38 Prov</span>
                </Button>
              </div>
            </div>

            {/* RIGHT: Floating Live Tropical Telemetry Glass Card */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-md rounded-3xl bg-white/92 p-5 backdrop-blur-md ring-1 ring-white/90 shadow-[0_18px_40px_-16px_rgba(6,59,77,0.34)] space-y-4">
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
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                    style={{ backgroundColor: status.color }}
                  >
                    {status.shortLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#F7FAF9] p-3 ring-1 ring-[#063B4D]/8">
                    <div className="text-[11px] font-medium text-[#466873]">Termometer HP</div>
                    <div className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#063B4D]">
                      {activePoint.ta.toFixed(1)}°C
                    </div>
                    <div className="text-[11px] text-[#466873]">RH {activePoint.rh}%</div>
                  </div>
                  <div
                    className="rounded-2xl p-3 ring-1"
                    style={{
                      backgroundColor: `${status.color}12`,
                      ["--tw-ring-color" as string]: `${status.color}38`,
                    }}
                  >
                    <div className="text-[11px] font-semibold" style={{ color: status.color }}>
                      WBGT Riil Tubuh
                    </div>
                    <div
                      className="mt-1 font-display text-2xl font-semibold tabular-nums"
                      style={{ color: status.color }}
                    >
                      {activeWbgt.toFixed(1)}°C
                    </div>
                    <div className="text-[11px] text-[#466873]">
                      Teduh: -{shadeDrop.toFixed(1)}°C
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#063B4D]/8 pt-3 text-xs text-[#466873]">
                  <span>Puncak terik hari ini:</span>
                  <span className="font-mono font-semibold text-[#B8227B] tabular-nums">
                    {peakPoint.label} WIB ({peakPoint.wbgtOut.toFixed(1)}°C WBGT)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Responsive Tropical Bento Workspace */}
      <div className="bg-tropical-mist">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* LEFT (7 cols): Controls + High-Contrast Status Card + 12h Interactive Strip */}
            <div className="space-y-6 lg:col-span-7">
              {/* Step 1 & 2 Controls: Profession + Sun/Shade Toggle */}
              <Card>
                <CardContent className="p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#466873]">
                        Profil Pekerjaan &amp; Paparan Lapangan
                      </span>
                      <h2 className="font-display text-lg font-semibold text-[#063B4D]">
                        Sesuaikan Beban Metabolik &amp; Naungan
                      </h2>
                    </div>
                    <Badge variant="safe" className="font-mono">
                      NAB {nabMain.toFixed(1)}°C ({workloadW}W)
                    </Badge>
                  </div>

                  {/* 3 Profession Cards */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        ["ojol", "Ojol · Kurir · PKL", "300W Sedang", "NAB 28,0°C", Bike],
                        ["konstruksi", "Proyek · Konstruksi", "400W Berat", "NAB 27,5°C", HardHat],
                        ["petani", "Petani · Kebun", "400W Berat", "NAB 27,5°C", Sprout],
                      ] as const
                    ).map(([id, label, watts, nab, Icon]) => {
                      const active = profession === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setProfession(id)}
                          className={cn(
                            "flex items-center gap-3 rounded-2xl p-3 text-left transition-all cursor-pointer",
                            active
                              ? "bg-[#063B4D] text-white shadow-sm ring-1 ring-[#063B4D]"
                              : "bg-[#F7FAF9] text-[#063B4D] ring-1 ring-[#063B4D]/10 hover:bg-[#ECF5F4]",
                          )}
                        >
                          <Avatar className="size-10 shrink-0 rounded-xl after:border-0">
                            <AvatarFallback
                              className={cn(
                                "rounded-xl",
                                active
                                  ? "bg-[#4CC6C3]/25 text-[#A6E3E0]"
                                  : "bg-[#A6E3E0]/45 text-[#0A8F9D]",
                              )}
                            >
                              <Icon className="size-4.5" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold">{label}</div>
                            <div
                              className={cn(
                                "mt-0.5 font-mono text-[10px]",
                                active ? "text-[#A6E3E0]" : "text-[#466873]",
                              )}
                            >
                              {watts} · {nab}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Direct Sun vs Shade Shelter Pill Toggle */}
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
                      <Sun className="size-4" />
                      <span>Terik Langsung ({activePoint.wbgtOut.toFixed(1)}°C)</span>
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
                      <Umbrella className="size-4" />
                      <span>Di Bawah Teduh ({activePoint.wbgtShade.toFixed(1)}°C)</span>
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Main High-Contrast 3-Second Permenaker Status Card */}
              <div
                className="overflow-hidden rounded-3xl bg-white shadow-[0_16px_38px_-16px_rgba(6,59,77,0.2)] ring-2 transition-colors duration-300"
                style={{ ["--tw-ring-color" as string]: status.color }}
              >
                {/* Verdict Banner with Subtle Tropical Watermark */}
                <div
                  className="relative overflow-hidden p-5 sm:p-6 text-white"
                  style={{ backgroundColor: status.color }}
                >
                  <TropicalPalmWatermark className="absolute -right-10 -top-10 size-48 text-white/12" />
                  <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs font-medium opacity-95">
                    <span>
                      {locationTitle} · Pukul {activePoint.label} WIB ·{" "}
                      {inShade ? "Di Bawah Naungan" : "Terik Langsung"}
                    </span>
                    <span className="rounded-full bg-black/18 px-3 py-0.5 font-mono text-[11px] font-semibold">
                      NAB {status.thresholdUsed.toFixed(1)}°C
                    </span>
                  </div>
                  <h3 className="relative mt-2 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                    {status.label}
                  </h3>
                  <p className="relative mt-1 text-xs opacity-90 sm:text-sm">{guidance.title}</p>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  {/* 3 Tropical Icon-Badged Telemetry Tiles */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <MetricTile
                      icon={Thermometer}
                      label="Termometer HP"
                      value={`${activePoint.ta.toFixed(1)}°C`}
                      caption={`RH ${activePoint.rh}% · Tampak biasa?`}
                      tone="neutral"
                    />
                    <MetricTile
                      icon={Flame}
                      label="WBGT Riil Tubuh"
                      value={`${activeWbgt.toFixed(1)}°C`}
                      caption={`Ambang ${status.shortLabel} (${status.thresholdUsed.toFixed(1)}°C)`}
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
                      icon={Umbrella}
                      label="Efek Berteduh"
                      value={`-${shadeDrop.toFixed(1)}°C`}
                      caption={`Teduh: ${activePoint.wbgtShade.toFixed(1)}°C WBGT`}
                      tone="canopy"
                    />
                  </div>

                  {/* 24-Segment Safe Hours Window (shadcn-studio continuity) */}
                  <div className="rounded-2xl bg-[#F7FAF9] p-4 ring-1 ring-[#063B4D]/8 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold text-[#063B4D]">
                          Jendela Kerja Aman Hari Ini (06:00–17:00 WIB)
                        </span>
                        <p className="text-[11px] text-[#466873]">{bestHoursText}</p>
                      </div>
                      <span className="font-mono text-lg font-semibold tabular-nums text-[#0A8F9D]">
                        {safeHoursCount}
                        <span className="text-xs font-normal text-[#466873]"> / 12 jam</span>
                      </span>
                    </div>
                    <SegmentedProgressBar
                      percentage={safeHoursPct}
                      className="h-6"
                      ariaLabel={`Jendela aman hari ini: ${safeHoursCount} dari 12 jam`}
                    />
                  </div>

                  {/* Interactive 12-Hour Color Schedule Strip */}
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#063B4D]">
                        Ketuk Jam untuk Simulasi Lapangan:
                      </span>
                      <div className="flex items-center gap-2.5 text-[10px] font-medium text-[#466873]">
                        {[
                          ["Aman", "#0A8F9D"],
                          ["Waspada", "#D98A3A"],
                          ["Bahaya", "#C65A4B"],
                          ["Kritis", "#B8227B"],
                        ].map(([lbl, col]) => (
                          <span key={lbl} className="inline-flex items-center gap-1">
                            <span
                              className="size-2 rounded-full"
                              style={{ backgroundColor: col }}
                            />
                            {lbl}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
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
                                : "opacity-88 hover:opacity-100 hover:-translate-y-0.5",
                            )}
                            style={{ backgroundColor: st.color }}
                          >
                            <span className="font-mono text-[10px] font-bold">
                              {pt.label.slice(0, 2)}
                            </span>
                            <span className="font-mono text-[11px] font-semibold tabular-nums">
                              {wVal.toFixed(0)}°
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Structured 3-Card Action Prescription */}
                  <TropicalFreshCard tone="seafoam" motif="monstera" className="p-4 sm:p-4.5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="flex size-6.5 items-center justify-center rounded-lg bg-white text-[#0A8F9D] shadow-xs">
                            <Clock className="size-3.5" />
                          </span>
                          <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#063B4D]">
                            Tindakan Wajib Sekarang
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
                              ? { icon: Clock, title: "Pola Kerja–Teduh" }
                              : i === 1
                                ? { icon: Droplets, title: "Target Hidrasi" }
                                : { icon: Umbrella, title: "Strategi Lapangan" };
                          const BulletIcon = meta.icon;
                          return (
                            <div
                              key={i}
                              className="rounded-xl bg-white/94 p-3 ring-1 ring-[#063B4D]/8 space-y-1.5"
                            >
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="flex size-5 shrink-0 items-center justify-center rounded-md text-white"
                                  style={{ backgroundColor: status.color }}
                                >
                                  <BulletIcon className="size-3" />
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
            </div>

            {/* RIGHT (5 cols): Live 24h Curve + WhatsApp Broadcast Studio + Emergency & BPJS BPU */}
            <div className="space-y-6 lg:col-span-5">
              {/* Live 06-17 Curve (Recharts) */}
              <Card>
                <CardContent className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#466873]">
                        Kurva Panas Hari Ini
                      </span>
                      <h3 className="font-display text-base font-semibold text-[#063B4D]">
                        Termometer HP vs WBGT Terik &amp; Teduh
                      </h3>
                    </div>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      NAB {nabMain.toFixed(1)}°C
                    </Badge>
                  </div>

                  <ChartContainer
                    config={CLOCK_CHART_CONFIG}
                    className="h-52 w-full aspect-auto"
                    role="img"
                    aria-label="Kurva perbandingan Termometer HP, WBGT Terik, dan WBGT Teduh pukul 06 hingga 17 WIB"
                  >
                    <AreaChart data={chartData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                      <defs>
                        <linearGradient id="clockWbgtOutFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C65A4B" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#C65A4B" stopOpacity={0.02} />
                        </linearGradient>
                        <linearGradient id="clockWbgtShadeFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0A8F9D" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#0A8F9D" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,59,77,0.08)" />
                      <XAxis
                        dataKey="time"
                        tick={{ fontSize: 10, fill: "#466873" }}
                        axisLine={{ stroke: "rgba(6,59,77,0.12)" }}
                        tickLine={false}
                      />
                      <YAxis
                        domain={["dataMin - 1", "dataMax + 1"]}
                        tick={{ fontSize: 10, fill: "#466873" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<ChartTooltipContent valueSuffix="°C" />} />
                      <ReferenceLine
                        y={nabMain}
                        stroke="#B8227B"
                        strokeDasharray="4 4"
                        strokeWidth={1.5}
                      />
                      <Area
                        type="monotone"
                        dataKey="wbgtOut"
                        stroke="#C65A4B"
                        strokeWidth={2.4}
                        fill="url(#clockWbgtOutFill)"
                        isAnimationActive={false}
                      />
                      <Area
                        type="monotone"
                        dataKey="ta"
                        stroke="#466873"
                        strokeWidth={1.6}
                        strokeDasharray="4 3"
                        fill="none"
                        isAnimationActive={false}
                      />
                      <Area
                        type="monotone"
                        dataKey="wbgtShade"
                        stroke="#0A8F9D"
                        strokeWidth={2.2}
                        fill="url(#clockWbgtShadeFill)"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ChartContainer>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#063B4D]/8 pt-2.5 text-[11px] text-[#466873]">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#C65A4B]" />
                        WBGT Terik
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#0A8F9D]" />
                        WBGT Teduh
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#466873]" />
                        Suhu HP
                      </span>
                    </div>
                    <span className="font-mono text-[#B8227B]">-- NAB {nabMain.toFixed(1)}°C</span>
                  </div>
                </CardContent>
              </Card>

              {/* Studio Sebar WhatsApp & Kartu PNG (Fresh Tropical Card with Rich Formatted Preview) */}
              <TropicalFreshCard tone="seafoam" motif="palm" className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9.5 rounded-xl after:border-0 shadow-xs">
                      <AvatarFallback className="rounded-xl bg-white text-[#0A8F9D]">
                        <MessageSquareText className="size-4.5" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-display text-base font-semibold tracking-tight text-[#063B4D]">
                        Bagikan ke Grup WA Pekerja
                      </h3>
                      <p className="text-[11px] font-medium text-[#254B57]">
                        Siap kirim · 3 gaya bahasa lokal deterministik
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex rounded-full bg-white/95 p-0.5 text-[11px] ring-1 ring-[#0A8F9D]/25 shadow-xs">
                    {(
                      [
                        ["santai", "Indonesia"],
                        ["jawa", "Basa Jawa"],
                        ["mandor", "Formal K3"],
                      ] as const
                    ).map(([t, lbl]) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setWaTone(t)}
                        className={cn(
                          "rounded-full px-3 py-1 font-semibold transition-all cursor-pointer",
                          waTone === t
                            ? "bg-[#0A8F9D] text-white shadow-xs"
                            : "text-[#466873] hover:text-[#063B4D]",
                        )}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rich Formatted Visual WhatsApp Bubble (Replaces Plain Text <pre>) */}
                <div className="rounded-2xl bg-white/96 p-4 ring-1 ring-[#063B4D]/10 shadow-[0_6px_20px_-10px_rgba(6,59,77,0.14)] space-y-3">
                  {/* Bubble Title Header */}
                  <div className="flex items-start justify-between gap-2 border-b border-[#063B4D]/8 pb-2.5">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
                          style={{ backgroundColor: status.color }}
                        >
                          {status.shortLabel}
                        </span>
                        <span className="font-display text-xs font-semibold text-[#063B4D]">
                          {waTone === "jawa"
                            ? "Info Panas TEDUH-ID"
                            : waTone === "mandor"
                              ? "Panduan K3 Iklim Kerja"
                              : "Peringatan Panas TEDUH-ID"}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-[#466873]">
                        {locationTitle} ·{" "}
                        {profession === "ojol"
                          ? "Ojol / Kurir / PKL"
                          : profession === "petani"
                            ? "Petani / Kebun"
                            : "Proyek / Konstruksi"}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] font-medium text-[#0A8F9D]">
                      {activePoint.label} WIB ✓✓
                    </span>
                  </div>

                  {/* Tone-Specific Greeting */}
                  <p className="text-xs leading-relaxed text-[#254B57]">
                    {waTone === "jawa" ? (
                      <>
                        Kang/Mbak sedulur{" "}
                        <strong className="text-[#063B4D]">
                          {profession === "ojol"
                            ? "Ojol/Kurir/PKL"
                            : profession === "petani"
                              ? "Petani/Kebun"
                              : "Proyek"}
                        </strong>
                        , ati-ati dino iki panas lembap:
                      </>
                    ) : waTone === "mandor" ? (
                      <>
                        Rujukan <strong className="text-[#063B4D]">Permenaker RI No. 5/2018</strong>{" "}
                        pukul <span className="font-mono font-semibold text-[#063B4D]">{activePoint.label} WIB</span>:
                      </>
                    ) : (
                      <>
                        Halo rekan{" "}
                        <strong className="text-[#063B4D]">
                          {profession === "ojol"
                            ? "Ojol/Kurir/PKL"
                            : profession === "petani"
                              ? "Petani/Kebun"
                              : "Proyek"}
                        </strong>
                        ! Hati-hati panas lembap pukul{" "}
                        <span className="font-mono font-semibold text-[#063B4D]">{activePoint.label} WIB</span>:
                      </>
                    )}
                  </p>

                  {/* Inline Contrast Callout Strip */}
                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#F7FAF9] p-2.5 ring-1 ring-[#063B4D]/8">
                    <div>
                      <div className="text-[10px] font-medium text-[#466873]">Termometer HP</div>
                      <div className="font-mono text-sm font-bold tabular-nums text-[#063B4D]">
                        {activePoint.ta.toFixed(1)}°C
                      </div>
                    </div>
                    <div className="border-x border-[#063B4D]/10 px-2">
                      <div className="text-[10px] font-semibold" style={{ color: status.color }}>
                        WBGT Tubuh
                      </div>
                      <div
                        className="font-mono text-sm font-bold tabular-nums"
                        style={{ color: status.color }}
                      >
                        {activeWbgt.toFixed(1)}°C
                      </div>
                    </div>
                    <div className="pl-1">
                      <div className="text-[10px] font-medium text-[#8E165D]">Puncak {peakPoint.label}</div>
                      <div className="font-mono text-sm font-bold tabular-nums text-[#B8227B]">
                        {peakPoint.wbgtOut.toFixed(1)}°C
                      </div>
                    </div>
                  </div>

                  {/* Structured Action & Hydration Row */}
                  <div className="space-y-1.5 text-xs leading-relaxed text-[#254B57]">
                    <div className="flex items-start gap-2">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#0A8F9D]" />
                      <span>
                        <strong className="text-[#063B4D]">
                          {waTone === "jawa"
                            ? "Ojo lali:"
                            : waTone === "mandor"
                              ? "Tindakan Wajib:"
                              : "Saran:"}
                        </strong>{" "}
                        {status.cycle}. {status.hydration}.
                      </span>
                    </div>
                    {waTone === "mandor" ? (
                      <div className="flex items-start gap-2">
                        <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#6B8F3D]" />
                        <span>
                          <strong className="text-[#063B4D]">Efek Naungan:</strong> Tenda teduh
                          menurunkan WBGT dari{" "}
                          <span className="font-mono font-semibold text-[#C65A4B]">
                            {activePoint.wbgtOut.toFixed(1)}°C
                          </span>{" "}
                          ke{" "}
                          <span className="font-mono font-semibold text-[#0A8F9D]">
                            {activePoint.wbgtShade.toFixed(1)}°C
                          </span>
                          .
                        </span>
                      </div>
                    ) : null}
                  </div>

                  {/* Safe Window Mono Pills */}
                  <div className="space-y-1.5 border-t border-[#063B4D]/8 pt-2.5">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#466873]">
                      <span>Jam Paling Aman ({safeHoursCount}/12 Jam)</span>
                      <span className="font-mono text-[#0A8F9D]">WIB</span>
                    </div>
                    {safeHourChips.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {safeHourChips.map((hr) => (
                          <span
                            key={hr}
                            className="rounded-md bg-[#A6E3E0]/45 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#063B4D]"
                          >
                            {hr}:00
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] font-medium text-[#C65A4B]">
                        Gunakan naungan penuh + jeda teduh tiap 20–30 menit.
                      </p>
                    )}
                  </div>

                  <p className="text-[11px] italic text-[#466873]">
                    {waTone === "jawa"
                      ? "Cek jadwal aman lengkap tanpa install — TEDUH-ID"
                      : waTone === "mandor"
                        ? "Sumber: TEDUH-ID (Stull–Liljegren WBGT × Permenaker RI No. 5/2018)"
                        : "Tetap sehat, cari tempat teduh kalau mulai pusing! — TEDUH-ID"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(waMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#6B8F3D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#55742E] transition-colors shadow-xs"
                  >
                    <Share2 className="size-3.5" />
                    <span>Kirim ke WhatsApp</span>
                  </a>
                  <Button size="sm" variant="outline" className="h-9.5 bg-white" onClick={handleCopyWa}>
                    {copied ? (
                      <Check className="size-3.5 text-[#6B8F3D]" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                    <span>{copied ? "Tersalin" : "Salin"}</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-9.5 bg-white"
                    onClick={handleDownloadPngCard}
                  >
                    <Download className="size-3.5" />
                    <span>Kartu PNG</span>
                  </Button>
                </div>
              </TropicalFreshCard>

              {/* Emergency 30-Second First Aid Card (Fresh Bougainvillea/Blush Tropical Shell) */}
              <TropicalFreshCard tone="magenta" motif="wave" className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9.5 shrink-0 rounded-xl after:border-0 shadow-xs">
                      <AvatarFallback className="rounded-xl bg-white text-[#B8227B]">
                        <AlertOctagon className="size-4.5" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#8E165D]">
                        Darurat Heatstroke · 30 Detik
                      </h3>
                      <p className="text-[11px] font-medium text-[#7B3059]">
                        Tanda bahaya: pusing hebat, mual, kulit panas kering, linglung
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#B8227B] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white shadow-xs">
                    DARURAT 119 / 112
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 rounded-2xl bg-white/95 p-3.5 ring-1 ring-[#B8227B]/15 sm:grid-cols-2">
                  {[
                    ["01", "Pindahkan ke Teduh", "Bawa ke area teduh/ber-AC dan longgarkan baju serta helm."],
                    ["02", "Kompres Dingin Cepat", "Tempel air dingin/es di leher, ketiak, dan selangkangan."],
                    ["03", "Hidrasi Bertahap", "Jika sadar penuh, beri minum air dingin atau oralit perlahan."],
                    ["04", "Jangan Paksa Minum", "Bila pingsan/meracau, segera hubungi 119/112 atau IGD terdekat."],
                  ].map(([num, title, desc]) => (
                    <div
                      key={num}
                      className="rounded-xl bg-[#FDF2F8]/70 p-2.5 ring-1 ring-[#B8227B]/12 space-y-1"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="flex size-5 items-center justify-center rounded-md bg-[#B8227B] font-mono text-[10px] font-bold text-white">
                          {num}
                        </span>
                        <span className="font-display text-xs font-semibold text-[#8E165D]">
                          {title}
                        </span>
                      </div>
                      <p className="text-[11px] leading-snug text-[#466873]">{desc}</p>
                    </div>
                  ))}
                </div>
              </TropicalFreshCard>

              {/* BPJS TK BPU Social Protection Card (Fresh Canopy Palm Tropical Shell) */}
              <TropicalFreshCard tone="canopy" motif="monstera" className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9.5 shrink-0 rounded-xl after:border-0 shadow-xs">
                      <AvatarFallback className="rounded-xl bg-white text-[#55742E]">
                        <Shield className="size-4.5" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#063B4D]">
                        Proteksi BPJS TK BPU
                      </h3>
                      <p className="text-[11px] font-medium text-[#3F5821]">
                        Jaring pengaman pekerja informal luar ruang
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#6B8F3D] px-3 py-0.5 font-mono text-[11px] font-bold text-white shadow-xs">
                    Rp 16.800 / bln
                  </span>
                </div>

                <div className="rounded-2xl bg-white/95 p-3.5 ring-1 ring-[#6B8F3D]/18 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-[#F3F8EC] p-2.5 ring-1 ring-[#6B8F3D]/15">
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#55742E]">
                        JKK · Kecelakaan Kerja
                      </div>
                      <div className="mt-0.5 font-display text-sm font-semibold text-[#063B4D]">
                        Tanpa Batas Biaya
                      </div>
                      <p className="text-[10px] text-[#466873]">Sesuai indikasi medis</p>
                    </div>
                    <div className="rounded-xl bg-[#EDF8F7] p-2.5 ring-1 ring-[#0A8F9D]/15">
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#0A8F9D]">
                        JKM · Jaminan Kematian
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-[#063B4D]">
                        Rp 42 Juta
                      </div>
                      <p className="text-[10px] text-[#466873]">Santunan ahli waris</p>
                    </div>
                  </div>

                  <p className="border-t border-[#063B4D]/8 pt-2.5 text-[11px] leading-relaxed text-[#254B57]">
                    <strong className="text-[#3F5821]">Preseden APBD:</strong> Merujuk{" "}
                    <em>Perbup Sleman No. 45/2022</em>, pekerja rentan dapat memperoleh{" "}
                    <strong className="text-[#063B4D]">subsidi iuran 100%</strong> dari APBD/DBHCHT
                    melalui Disnaker, Dinas Sosial, atau kelompok tani setempat.
                  </p>
                </div>
              </TropicalFreshCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
