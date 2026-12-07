import { useMemo, useState } from "react";
import {
  AlertOctagon,
  Bike,
  Check,
  Copy,
  Download,
  Flame,
  HardHat,
  LocateFixed,
  MapPin,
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
    return h >= 6 && h <= 17 ? h : 12; // Default 12:00 WIB if opened at night so danger demo is clear!
  });
  const [waTone, setWaTone] = useState<WaTone>("santai");
  const [copied, setCopied] = useState(false);
  const [showFirstAid, setShowFirstAid] = useState(false);
  const [showBpuInfo, setShowBpuInfo] = useState(false);

  const locationTitle = gpsLabel
    ? gpsLabel
    : activeCity
      ? activeCity.kota
      : `${province.ibukota}, ${province.provinsi}`;

  const daytimePoints = useMemo(() => {
    if (!liveForecast?.hourly24?.length) return [];
    return liveForecast.hourly24.filter((p) => p.hour >= 6 && p.hour <= 17);
  }, [liveForecast]);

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
  const activeWbgt = inShade ? activePoint.wbgtShade : activePoint.wbgtOut;
  const status = classifyPermenaker(activeWbgt, workloadW);
  const guidance = getProfessionGuidance(
    profession,
    status,
    activePoint.wbgtOut,
    activePoint.wbgtShade,
  );

  // Best safe/caution hours today
  const bestHoursText = useMemo(() => {
    const safeHrs = daytimePoints
      .filter((p) => classifyPermenaker(inShade ? p.wbgtShade : p.wbgtOut, workloadW).tier === "safe")
      .map((p) => p.label.slice(0, 2));
    if (safeHrs.length === 0) return "Gunakan naungan penuh + jeda tiap 20–30 menit";
    return `Jam paling aman: ${safeHrs[0]}:00–${safeHrs[safeHrs.length - 1]}:00 (${safeHrs.length} jam hijau)`;
  }, [daytimePoints, inShade, workloadW]);

  // 100% Deterministic WhatsApp Broadcast Composer (3 Indonesian local tones, zero LLM!)
  const waMessage = useMemo(() => {
    const jobName =
      profession === "ojol"
        ? "Ojol/Kurir/PKL"
        : profession === "petani"
          ? "Petani/Kebun"
          : "Pekerja Proyek/Konstruksi";
    const peakPt = daytimePoints.reduce(
      (best, cur) => (cur.wbgtOut > best.wbgtOut ? cur : best),
      activePoint,
    );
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
        `• Puncak paling panas jam *${peakPt.label} WIB* (${peakPt.wbgtOut}°C WBGT).`,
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
        `Puncak Siang: ${peakPt.label} WIB (${peakPt.wbgtOut}°C WBGT)`,
        `Tindakan Wajib: ${status.cycle}. ${status.hydration}.`,
        `Catatan Naungan: Bekerja di bawah tenda menurunkan WBGT dari ${activePoint.wbgtOut}°C ke ${activePoint.wbgtShade}°C.`,
        `Sumber: TEDUH-ID (Stull–Liljegren WBGT × Permenaker RI No. 5/2018)`,
      ].join("\n");
    }

    return [
      `${tierIcon} *Peringatan Panas TEDUH-ID — ${locationTitle}*`,
      `Halo rekan ${jobName}! Hati-hati jam ${activePoint.label} WIB:`,
      `• Di termometer HP cuma *${activePoint.ta}°C*, tapi panas riil di tubuh (WBGT) tembus *${activeWbgt.toFixed(1)}°C* (*${status.shortLabel.toUpperCase()}*).`,
      `• Puncak terik hari ini pukul *${peakPt.label} WIB* (${peakPt.wbgtOut}°C WBGT).`,
      `• Saran: ${status.cycle}. ${status.hydration}.`,
      `• ${bestHoursText}`,
      `Tetap sehat, cari tempat teduh kalau mulai pusing! — TEDUH-ID`,
    ].join("\n");
  }, [activePoint, activeWbgt, bestHoursText, daytimePoints, locationTitle, profession, status, waTone]);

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

    // Background sunlit tropical alabaster frame
    ctx.fillStyle = "#F7FAF9";
    ctx.fillRect(0, 0, W, H);

    // Top color banner matching Tropical Permenaker tier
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

    // Contrast box: Termometer vs WBGT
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

    // Action bullets
    ctx.fillStyle = "#1C1917";
    ctx.font = "700 34px system-ui, sans-serif";
    ctx.fillText("AKSI CEPAT DI LAPANGAN:", 64, 725);

    ctx.font = "500 28px system-ui, sans-serif";
    ctx.fillStyle = "#292524";
    const lines = [
      `• Siklus: ${status.cycle}`,
      `• Hidrasi: ${status.hydration}`,
      `• Naungan: Tenda/teduh menurunkan WBGT ke ${activePoint.wbgtShade.toFixed(1)}°C`,
      `• ${bestHoursText}`,
    ];
    lines.forEach((ln, i) => {
      ctx.fillText(ln.slice(0, 66), 64, 790 + i * 58);
    });

    // 12-hour timeline bar
    ctx.fillStyle = "#1C1917";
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

    // Footer
    ctx.fillStyle = "#57534E";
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
    <div className="mx-auto max-w-xl space-y-4">
      {/* Top Bar: Location & Live Source */}
      <Card>
        <CardContent className="p-4.5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant={liveForecast?.source === "live-open-meteo" ? "safe" : "secondary"}>
                {liveForecast?.source === "live-open-meteo" ? (
                  <Radio className="size-3" />
                ) : (
                  <WifiOff className="size-3" />
                )}
                {liveForecast?.sourceLabel ?? "Memuat prakiraan..."}
              </Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={onSwitchToAtlas}>
              Buka Mode Atlas 38 Prov →
            </Button>
          </div>

          {/* Tap 1: Location + Auto GPS */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[180px]">
              <MapPin className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-primary" />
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
                className="h-9 w-full rounded-xl bg-muted/50 pl-8 pr-3 text-xs font-semibold text-foreground ring-1 ring-foreground/12 outline-none focus:ring-2 focus:ring-primary"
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
            </div>

            <Button size="sm" variant="outline" onClick={onUseGps} disabled={gpsLoading}>
              <LocateFixed className="size-3.5 text-primary" />
              <span>{gpsLoading ? "Mencari..." : "GPS Saya"}</span>
            </Button>
          </div>

          {/* Tap 2: Profession (3 outdoor informal personas) */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ["ojol", "Ojol / PKL", "300W", Bike],
                ["konstruksi", "Proyek", "400W", HardHat],
                ["petani", "Petani", "400W", Sprout],
              ] as const
            ).map(([id, label, watts, Icon]) => {
              const active = profession === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setProfession(id)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 rounded-xl py-2.5 px-2 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-foreground text-background shadow-xs ring-1 ring-foreground"
                      : "bg-muted/40 text-foreground ring-1 ring-foreground/10 hover:bg-secondary/80",
                  )}
                >
                  <Avatar className="size-7 rounded-lg after:border-0">
                    <AvatarFallback
                      className={cn(
                        "rounded-lg",
                        active ? "bg-white/15 text-white" : "bg-primary/10 text-primary",
                      )}
                    >
                      <Icon className="size-3.5" />
                    </AvatarFallback>
                  </Avatar>
                  <span>{label}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] font-normal",
                      active ? "text-white/75" : "text-muted-foreground",
                    )}
                  >
                    {watts}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tap 3: Direct Sun vs Under Shade Shelter */}
          <div className="grid grid-cols-2 gap-1.5 rounded-full bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10">
            <button
              type="button"
              onClick={() => setInShade(false)}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition-all cursor-pointer",
                !inShade
                  ? "bg-[#C65A4B] text-white shadow-xs"
                  : "text-[#466873] hover:text-[#063B4D]",
              )}
            >
              <Sun className="size-3.5" />
              <span>Terik Langsung</span>
            </button>
            <button
              type="button"
              onClick={() => setInShade(true)}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition-all cursor-pointer",
                inShade
                  ? "bg-[#0A8F9D] text-white shadow-xs"
                  : "text-[#466873] hover:text-[#063B4D]",
              )}
            >
              <Umbrella className="size-3.5" />
              <span>Di Bawah Tenda/Teduh</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Main High-Contrast 3-Second Outdoor Status Card */}
      <div
        className="overflow-hidden rounded-3xl bg-card shadow-[0_12px_32px_-12px_rgba(6,59,77,0.18)] ring-2 transition-colors duration-300"
        style={{ ["--tw-ring-color" as string]: status.color }}
      >
        <div className="p-5 text-white" style={{ backgroundColor: status.color }}>
          <div className="flex items-center justify-between gap-2 text-xs font-medium opacity-90">
            <span>
              {locationTitle} · Pukul {activePoint.label} WIB
            </span>
            <span className="rounded-full bg-black/15 px-2.5 py-0.5 font-mono text-[11px]">
              NAB {status.thresholdUsed.toFixed(1)}°C
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight">
            {status.label}
          </h3>
          <p className="mt-1 text-xs opacity-90">{guidance.title}</p>
        </div>

        <div className="p-5 space-y-4">
          {/* "Termometer Menipu" Side-by-Side Comparison (shadcn-studio tile pair) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-muted/40 p-3.5 ring-1 ring-foreground/10">
              <div className="flex items-center gap-2">
                <Avatar className="size-7 rounded-lg after:border-0">
                  <AvatarFallback className="rounded-lg bg-foreground/8 text-foreground">
                    <Thermometer className="size-3.5" />
                  </AvatarFallback>
                </Avatar>
                <span className="text-[11px] font-medium text-muted-foreground">Termometer HP</span>
              </div>
              <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-foreground">
                {activePoint.ta.toFixed(1)}°C
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                RH {activePoint.rh}% · Tampak biasa?
              </div>
            </div>

            <div
              className="rounded-xl p-3.5 ring-1"
              style={{
                backgroundColor: `${status.color}0f`,
                ["--tw-ring-color" as string]: `${status.color}38`,
              }}
            >
              <div className="flex items-center gap-2">
                <Avatar className="size-7 rounded-lg after:border-0">
                  <AvatarFallback
                    className="rounded-lg text-white"
                    style={{ backgroundColor: status.color }}
                  >
                    <Flame className="size-3.5" />
                  </AvatarFallback>
                </Avatar>
                <span className="text-[11px] font-semibold" style={{ color: status.color }}>
                  WBGT Riil Tubuh
                </span>
              </div>
              <div
                className="mt-2 font-mono text-2xl font-bold tabular-nums"
                style={{ color: status.color }}
              >
                {activeWbgt.toFixed(1)}°C
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                {inShade
                  ? `Terik di luar: ${activePoint.wbgtOut.toFixed(1)}°C`
                  : `Jika berteduh: ${activePoint.wbgtShade.toFixed(1)}°C`}
              </div>
            </div>
          </div>

          {/* 3-Line Action Prescription */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
              Aksi Sekarang:
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-[#292524]">
              {guidance.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="mt-1 size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: status.color }}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 12-Hour Interactive Strip (06:00 - 17:00) */}
          <div className="space-y-2 border-t border-[var(--border)] pt-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1C1917]">Jadwal Hari Ini (Ketuk Jam):</span>
              <span className="text-[11px] text-[#1F7A6E] font-medium">{bestHoursText}</span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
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
                      "flex flex-col items-center rounded-lg py-1.5 text-white transition-transform cursor-pointer",
                      isActive ? "ring-2 ring-[#1C1917] scale-105" : "opacity-85 hover:opacity-100",
                    )}
                    style={{ backgroundColor: st.color }}
                  >
                    <span className="font-mono text-[10px] font-bold">{pt.label.slice(0, 2)}</span>
                    <span className="font-mono text-[10px] tabular-nums">{wVal.toFixed(0)}°</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1-Tap WhatsApp Distribution Box */}
          <div className="rounded-2xl bg-[#A6E3E0]/32 p-4 ring-1 ring-[#0A8F9D]/25 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#063B4D]">
                Bagikan ke Grup WA Pangkalan / Proyek:
              </span>
              <div className="inline-flex rounded-full bg-white p-0.5 text-[11px] ring-1 ring-[#0A8F9D]/25">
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
                      "rounded-full px-2.5 py-0.5 font-semibold transition-colors cursor-pointer",
                      waTone === t ? "bg-[#0A8F9D] text-white" : "text-[#466873] hover:text-[#063B4D]",
                    )}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#6B8F3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#55742E] transition-colors"
              >
                <Share2 className="size-3.5" />
                <span>Kirim ke WhatsApp</span>
              </a>
              <Button size="sm" variant="outline" onClick={handleCopyWa}>
                {copied ? <Check className="size-3.5 text-[#6B8F3D]" /> : <Copy className="size-3.5" />}
                <span>{copied ? "Tersalin" : "Salin"}</span>
              </Button>
              <Button size="sm" variant="outline" onClick={handleDownloadPngCard}>
                <Download className="size-3.5" />
                <span>Kartu PNG</span>
              </Button>
            </div>
          </div>

          {/* Emergency 30-Second First Aid & BPJS BPU Quick Accordions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              className="border-[#B8227B]/30 text-[#8E165D] hover:bg-[#B8227B]/8"
              onClick={() => {
                setShowFirstAid((v) => !v);
                setShowBpuInfo(false);
              }}
            >
              <AlertOctagon className="size-3.5" />
              <span>Darurat Heatstroke</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-[#0A8F9D]/30 text-[#063B4D] hover:bg-[#A6E3E0]/35"
              onClick={() => {
                setShowBpuInfo((v) => !v);
                setShowFirstAid(false);
              }}
            >
              <Shield className="size-3.5 text-[#0A8F9D]" />
              <span>Info BPJS BPU Rp 16,8rb</span>
            </Button>
          </div>

          {showFirstAid ? (
            <div className="rounded-xl bg-[#B8227B]/8 p-3.5 text-xs text-[#6B1046] ring-1 ring-[#B8227B]/25 space-y-1.5">
              <div className="font-bold text-[#8E165D]">
                Pertolongan Pertama 30 Detik (Tanda Bahaya: Pusing hebat, mual, kulit panas kering,
                linglung):
              </div>
              <ol className="list-decimal pl-4 space-y-1">
                <li>Segera pindahkan pekerja ke tempat teduh/ber-AC dan longgarkan pakaian/helm.</li>
                <li>Dinginkan cepat: kompres air dingin/es di leher, ketiak, dan selangkangan.</li>
                <li>Jika masih sadar penuh, beri minum air dingin/oralit sedikit demi sedikit.</li>
                <li>
                  Jika pingsan atau meracau, <strong>jangan dipaksa minum</strong> — segera hubungi{" "}
                  <strong>119 / 112</strong> atau bawa ke Puskesmas/IGD terdekat!
                </li>
              </ol>
            </div>
          ) : null}

          {showBpuInfo ? (
            <div className="rounded-xl bg-[#A6E3E0]/35 p-3.5 text-xs text-[#063B4D] ring-1 ring-[#0A8F9D]/25 space-y-1.5">
              <div className="font-bold text-[#063B4D]">
                Perlindungan Pekerja Informal (BPJS Ketenagakerjaan Segmen BPU):
              </div>
              <p>
                Hanya <strong>Rp 16.800/bulan</strong> (setara 1 porsi makan siang) sudah mencakup{" "}
                <strong>Jaminan Kecelakaan Kerja (JKK)</strong> termasuk perawatan tanpa batas biaya
                sesuai indikasi medis akibat kecelakaan/kelelahan kerja +{" "}
                <strong>Jaminan Kematian (JKM) Rp 42 juta</strong>.
              </p>
              <p className="text-[#254B57]">
                Pekerja rentan di beberapa daerah (contoh: <em>Perbup Sleman No. 45/2022</em>) dapat
                memperoleh subsidi iuran 100% dari APBD melalui Dinas Sosial / Disnaker / kelompok
                tani setempat.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
