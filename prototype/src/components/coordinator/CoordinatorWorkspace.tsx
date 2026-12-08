import { useMemo, useState, type ComponentType } from "react";
import { ArrowRight, Check, CheckSquare, Copy, Square } from "lucide-react";
import {
  TeduhBikeIcon,
  TeduhBroadcastIcon,
  TeduhCalendarIcon,
  TeduhClipboardIcon,
  TeduhClockIcon,
  TeduhDownloadIcon,
  TeduhGallonIcon,
  TeduhHandshakeIcon,
  TeduhHardHatIcon,
  TeduhMapPinIcon,
  TeduhMountainIcon,
  TeduhRadioIcon,
  TeduhShareIcon,
  TeduhShieldCheckIcon,
  TeduhSproutIcon,
  TeduhSunWorkerIcon,
  TeduhUmbrellaIcon,
  TeduhUsersIcon,
  TeduhWaterDropIcon,
  TeduhWifiOffIcon,
  type TeduhIconProps,
} from "@/components/ui/teduh-icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricTile } from "@/components/ui/metric-tile";
import { RoleTropicalHero, type RoleHeroKpi } from "@/components/ui/role-tropical-hero";
import { Slider } from "@/components/ui/slider";
import {
  TropicalFreshCard,
  TropicalPalmWatermark,
} from "@/components/ui/tropical-brand";
import {
  classifyPermenaker,
  computeCollectiveBpuCost,
  computeCrewHydrationPlan,
  type SimulationParams,
} from "@/lib/wbgt-physics";
import type { LiveForecastBundle } from "@/lib/open-meteo";
import { cn } from "@/lib/utils";
import type {
  BpuTariffScheme,
  CityCaseStudy,
  CoordinatorTrack,
  HeatmapMatrix12x12,
  ProvinceRecord,
  TeduhMasterV2,
  WorkerProfession,
  WorkloadWatts,
} from "@/types/teduh";

interface CoordinatorWorkspaceProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  liveForecast: LiveForecastBundle | null;
  simParams: SimulationParams;
  activeTrack: CoordinatorTrack;
  onChangeTrack: (track: CoordinatorTrack) => void;
  onSelectProvince: (prov: string) => void;
  onSelectCity: (city: CityCaseStudy) => void;
  onHandoffToWorker: (job: WorkerProfession) => void;
  onBackToPolicy: () => void;
}

type WaTone = "santai" | "jawa" | "mandor";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const HOURS = ["06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17"];

const TRACK_CONFIG: Record<
  CoordinatorTrack,
  {
    title: string;
    shortTitle: string;
    subtitle: string;
    legalBadge: string;
    defaultWorkload: WorkloadWatts;
    defaultWaTone: WaTone;
    defaultTariff: BpuTariffScheme;
    icon: ComponentType<TeduhIconProps>;
    checklistTitle: string;
    checklistItems: string[];
    bpuChannelHint: string;
  }
> = {
  konstruksi: {
    title: "Mandor & Petugas SMKK Proyek",
    shortTitle: "Mandor · SMKK Proyek",
    subtitle: "Konstruksi, jalan, & proyek fisik berat (400W)",
    legalBadge: "Permen PUPR 10/2021 (SMKK) · Permenaker 5/2018",
    defaultWorkload: 400,
    defaultWaTone: "mandor",
    defaultTariff: "reguler",
    icon: TeduhHardHatIcon,
    checklistTitle: "Checklist Apel Pagi & SMKK Iklim Panas",
    checklistItems: [
      "Pengecoran & angkut material berat dijadwalkan pukul 06.00–11.00 & 15.00–17.00.",
      "Tenda/terpal naungan terpasang di zona kerja utama (memotong radiasi hingga 80%).",
      "Galon air dingin + gelas bersih tersedia maksimal 20 meter dari titik tukang.",
      "Sistem buddy-check aktif: pekerja baru menjalani aklimatisasi bertahap 7 hari.",
      "Kotak P3K, es/kompres dingin, & kontak IGD/Puskesmas terpampang di pos mandor.",
    ],
    bpuChannelHint:
      "Masukkan iuran BPU/Jasa Konstruksi ke komponen Biaya Penerapan SMKK RAB kontrak bersama PPK, atau daftarkan pekerja borongan lepas via kuota BPU Pemda/CSR.",
  },
  ojol: {
    title: "Komunitas Ojol, Aplikator & CSR",
    shortTitle: "Komunitas Ojol · CSR",
    subtitle: "Pengemudi ojol, kurir, PKL, & parkir urban (300W)",
    legalBadge: "Program SERTAKAN · Diskon 50% BPU Ojol",
    defaultWorkload: 300,
    defaultWaTone: "santai",
    defaultTariff: "diskon50",
    icon: TeduhBikeIcon,
    checklistTitle: "Checklist Kesiapan Basecamp & Pos Teduh Ojol",
    checklistItems: [
      "Sebar kartu jam aman harian di grup WA komunitas sebelum pukul 09.00 WIB.",
      "Pastikan titik ngetem teduh (pohon/kanopi/posko) bebas paparan langsung aspal.",
      "Sediakan isi ulang air minum dingin / dispenser di basecamp & simpul pasar.",
      "Ingatkan jeda teduh 10–15 menit/jam saat puncak order siang (tanpa off-bid total).",
      "Data anggota yang belum punya JKK/JKM BPU untuk pendaftaran kolektif diskon 50% / SERTAKAN.",
    ],
    bpuChannelHint:
      "Optimalkan kebijakan diskon 50% iuran JKK–JKM BPU bagi ojol/kurir (Rp 8.400/bln) atau ajukan kemitraan subsidi CSR SERTAKAN bersama aplikator & Pemda Kota.",
  },
  petani: {
    title: "Gapoktan, PPL & Kader Pos UKK",
    shortTitle: "Gapoktan · Pos UKK",
    subtitle: "Petani sawah, kebun, & pekerja agraris (400W)",
    legalBadge: "Permenkes 100/2015 (Pos UKK) · Dana Desa · DBHCHT",
    defaultWorkload: 400,
    defaultWaTone: "jawa",
    defaultTariff: "reguler",
    icon: TeduhSproutIcon,
    checklistTitle: "Checklist Lapangan Gapoktan & Kader Pos UKK",
    checklistItems: [
      "Arahkan mencangkul/panen berat pada fajar (05.30–10.30); sortir hasil di saung teduh.",
      "Pastikan petani membawa minimal 2 liter air minum + topi lebar/caping pelindung.",
      "Siapkan stok oralit & panduan P3K 30 detik di Pos UKK desa binaan Puskesmas.",
      "Pantau petani lansia & berpenyakit kronis agar tidak bekerja sendiri di lahan terik.",
      "Rekap daftar buruh tani rentan (P3KE/DTKS) untuk usulan subsidi BPU Dana Desa / DBHCHT.",
    ],
    bpuChannelHint:
      "Usulkan daftar anggota kelompok tani rentan melalui Musrenbangdes (Dana Desa) atau program DBHCHT Pemkab seperti preseden Perbup Sleman No. 45/2022.",
  },
};

export function CoordinatorWorkspace({
  data,
  province,
  activeCity,
  liveForecast,
  simParams,
  activeTrack,
  onChangeTrack,
  onSelectProvince,
  onSelectCity,
  onHandoffToWorker,
  onBackToPolicy,
}: CoordinatorWorkspaceProps) {
  const trackMeta = TRACK_CONFIG[activeTrack];
  const [crewSize, setCrewSize] = useState<number>(30);
  const [withShelter, setWithShelter] = useState<boolean>(simParams.shelterPct >= 40);
  const [workload, setWorkload] = useState<WorkloadWatts>(trackMeta.defaultWorkload);
  const [selectedHour, setSelectedHour] = useState<number>(12);
  const [waTone, setWaTone] = useState<WaTone>(trackMeta.defaultWaTone);
  const [bpuScheme, setBpuScheme] = useState<BpuTariffScheme>(trackMeta.defaultTariff);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const [hoveredCell, setHoveredCell] = useState<{
    hourIdx: number;
    monthIdx: number;
    wbgt: number;
    ta: number;
  } | null>(null);
  const [copiedWa, setCopiedWa] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleTrackSwitch = (nextTrack: CoordinatorTrack) => {
    onChangeTrack(nextTrack);
    setWorkload(TRACK_CONFIG[nextTrack].defaultWorkload);
    setWaTone(TRACK_CONFIG[nextTrack].defaultWaTone);
    setBpuScheme(TRACK_CONFIG[nextTrack].defaultTariff);
    setCheckedItems({ 0: true, 1: true });
  };

  const heatmap: HeatmapMatrix12x12 =
    activeCity?.heatmap_12x12 ?? data.heatmaps_38prov[province.provinsi];
  const locationTitle = activeCity
    ? activeCity.kota
    : `${province.ibukota}, ${province.provinsi}`;

  const daytimePoints = useMemo(() => {
    if (liveForecast?.hourly24?.length) {
      return liveForecast.hourly24.filter((p) => p.hour >= 6 && p.hour <= 17);
    }
    const monthIdx = new Date().getMonth();
    return Array.from({ length: 12 }, (_, idx) => {
      const hour = 6 + idx;
      return {
        hour,
        label: `${String(hour).padStart(2, "0")}:00`,
        ta: heatmap.ta[idx]?.[monthIdx] ?? 30.5,
        rh: 74,
        sw: 600,
        ws: 1.6,
        wbgtOut: heatmap.out[idx]?.[monthIdx] ?? 28.5,
        wbgtShade: heatmap.shade[idx]?.[monthIdx] ?? 26.2,
      };
    });
  }, [liveForecast, heatmap]);

  const crewPlan = useMemo(
    () => computeCrewHydrationPlan(daytimePoints, crewSize, workload, withShelter),
    [daytimePoints, crewSize, workload, withShelter],
  );

  const collectiveBpu = useMemo(
    () => computeCollectiveBpuCost(crewSize, bpuScheme),
    [crewSize, bpuScheme],
  );

  const displayMatrix = useMemo(() => {
    return heatmap.out.map((row, r) =>
      row.map((wOut, c) => {
        const wSh = heatmap.shade[r][c];
        return withShelter ? Number((0.8 * wSh + 0.2 * wOut).toFixed(1)) : wOut;
      }),
    );
  }, [heatmap, withShelter]);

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

  const activeWbgt = withShelter ? activePoint.wbgtShade : activePoint.wbgtOut;
  const activeStatus = classifyPermenaker(activeWbgt, workload);
  const hoveredStatus = hoveredCell ? classifyPermenaker(hoveredCell.wbgt, workload) : null;

  const safeHourChips = useMemo(
    () =>
      daytimePoints
        .filter((p) => classifyPermenaker(withShelter ? p.wbgtShade : p.wbgtOut, workload).tier === "safe")
        .map((p) => p.label.slice(0, 2)),
    [daytimePoints, withShelter, workload],
  );

  const bestHoursText =
    safeHourChips.length === 0
      ? "Gunakan naungan penuh + jeda tiap 20–30 menit"
      : `Jam aman (${safeHourChips.length}/12 jam): ${safeHourChips.join(", ")} WIB`;

  // Worker deep-link embedded in broadcast messages
  const workerDeepLink = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://anava-teduh.vercel.app";
    const sp = new URLSearchParams({
      role: "pekerja",
      prov: province.provinsi,
      job: activeTrack,
    });
    if (activeCity) sp.set("city", activeCity.city_id);
    return `${origin}/?${sp.toString()}`;
  }, [province.provinsi, activeCity, activeTrack]);

  // Deterministic WhatsApp Broadcast Composer (3 Indonesian local tones)
  const waMessage = useMemo(() => {
    const jobName =
      activeTrack === "ojol"
        ? "Ojol/Kurir/PKL"
        : activeTrack === "petani"
          ? "Petani/Kebun"
          : "Pekerja Proyek/Konstruksi";
    const tierIcon =
      activeStatus.tier === "safe"
        ? "🟢"
        : activeStatus.tier === "caution"
          ? "🟡"
          : activeStatus.tier === "danger"
            ? "🟠"
            : "🔴";

    if (waTone === "jawa") {
      return [
        `${tierIcon} *INFO PANAS TEDUH — ${locationTitle}*`,
        `Kang/Mbak sedulur ${jobName}, ati-ati dino iki panas lembap:`,
        `• Jam ${activePoint.label} WIB: HP nulis *${activePoint.ta}°C*, tapi panas nang awak (WBGT) wis *${activeWbgt.toFixed(1)}°C* (${activeStatus.shortLabel.toUpperCase()})!`,
        `• Puncak paling panas jam *${crewPlan.peakHourLabel} WIB* (${crewPlan.peakWbgtOut}°C WBGT).`,
        `• Ojo lali ngombe banyu ben 15–20 menit lan ngiyup sedhela (${activeStatus.cycle}).`,
        `• ${bestHoursText}`,
        `Cek jadwal aman 3 detik (tanpa install): ${workerDeepLink}`,
      ].join("\n");
    }

    if (waTone === "mandor") {
      return [
        `${tierIcon} *PANDUAN K3 IKLIM KERJA (PERMENAKER 5/2018 & SMKK)*`,
        `Lokasi: *${locationTitle}* | Sektor: *${jobName}* | Tim: *${crewSize} orang*`,
        `Pukul ${activePoint.label} WIB: Suhu Udara ${activePoint.ta}°C | *WBGT ${activeWbgt.toFixed(1)}°C* (${activeStatus.label})`,
        `Puncak Siang: ${crewPlan.peakHourLabel} WIB (${crewPlan.peakWbgtOut}°C WBGT)`,
        `Tindakan Wajib: ${activeStatus.cycle}. ${activeStatus.hydration}.`,
        `Logistik Tim Hari Ini: Siapkan ${crewPlan.gallons19L} galon air (${crewPlan.totalLitersDay} L) & ${crewPlan.electrolyteSachets} sachet elektrolit.`,
        `Kartu Pekerja 3-Detik: ${workerDeepLink}`,
      ].join("\n");
    }

    return [
      `${tierIcon} *Peringatan Panas Teduh — ${locationTitle}*`,
      `Halo rekan ${jobName}! Hati-hati jam ${activePoint.label} WIB:`,
      `• Di termometer HP cuma *${activePoint.ta}°C*, tapi panas riil di tubuh (WBGT) tembus *${activeWbgt.toFixed(1)}°C* (*${activeStatus.shortLabel.toUpperCase()}*).`,
      `• Puncak terik hari ini pukul *${crewPlan.peakHourLabel} WIB* (${crewPlan.peakWbgtOut}°C WBGT).`,
      `• Saran: ${activeStatus.cycle}. ${activeStatus.hydration}.`,
      `• ${bestHoursText}`,
      `Cek lokasi GPS & P3K 30 detik: ${workerDeepLink}`,
    ].join("\n");
  }, [
    activePoint,
    activeStatus,
    activeTrack,
    activeWbgt,
    bestHoursText,
    crewPlan,
    crewSize,
    locationTitle,
    waTone,
    workerDeepLink,
  ]);

  const toolboxBriefText = useMemo(() => {
    return [
      `LEMBAR TOOLBOX BRIEFING K3 IKLIM PANAS — TEDUH`,
      `Peran: ${trackMeta.title} (${trackMeta.legalBadge})`,
      `Lokasi: ${locationTitle} | Jumlah Kru: ${crewSize} orang | Beban: ${workload}W`,
      `Status Pukul ${activePoint.label} WIB: WBGT ${activeWbgt.toFixed(1)}°C (${activeStatus.label}) | Puncak ${crewPlan.peakHourLabel} WIB (${crewPlan.peakWbgtOut}°C)`,
      `Rekomendasi Shift: ${crewPlan.recommendedShiftLabel}`,
      `Logistik Air Tim: ${crewPlan.totalLitersDay} liter/hari (${crewPlan.gallons19L} galon 19L) + ${crewPlan.electrolyteSachets} sachet oralit/elektrolit`,
      `Efek Tenda/Naungan: Turun rata-rata -${crewPlan.meanShadeDropC}°C WBGT (menjaga +${crewPlan.wlfSavedPp} pp kapasitas kerja)`,
      `Checklist Apel:`,
      ...trackMeta.checklistItems.map((item, idx) => `  [${checkedItems[idx] ? "x" : " "}] ${item}`),
    ].join("\n");
  }, [
    activePoint.label,
    activeStatus.label,
    activeWbgt,
    checkedItems,
    crewPlan,
    crewSize,
    locationTitle,
    trackMeta,
    workload,
  ]);

  const handleCopyWa = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopiedWa(true);
      window.setTimeout(() => setCopiedWa(false), 2000);
    } catch {
      /* ignore clipboard error */
    }
  };

  const handleCopyToolboxBrief = async () => {
    try {
      await navigator.clipboard.writeText(toolboxBriefText);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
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

    ctx.fillStyle = activeStatus.color;
    ctx.fillRect(0, 0, W, 380);

    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "600 26px system-ui, sans-serif";
    ctx.fillText(`TEDUH · SIARAN ${trackMeta.shortTitle.toUpperCase()} (PERMENAKER 5/2018)`, 64, 84);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 56px system-ui, sans-serif";
    ctx.fillText(locationTitle.slice(0, 32), 64, 174);

    ctx.font = "700 42px system-ui, sans-serif";
    ctx.fillText(activeStatus.label.slice(0, 38), 64, 252);

    ctx.font = "500 26px system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.fillText(
      `Pukul ${activePoint.label} WIB · ${withShelter ? "Di Bawah Naungan/Tenda" : "Di Bawah Terik Langsung"} · ${workload}W · Tim ${crewSize} org`,
      64,
      322,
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

    ctx.fillStyle = activeStatus.color;
    ctx.font = "600 26px system-ui, sans-serif";
    ctx.fillText("PANAS RIIL TUBUH (WBGT)", 565, 488);
    ctx.font = "700 76px monospace";
    ctx.fillText(`${activeWbgt.toFixed(1)}°C`, 565, 588);

    ctx.fillStyle = "#063B4D";
    ctx.font = "700 32px system-ui, sans-serif";
    ctx.fillText("PROTOKOL TIM & LOGISTIK HARI INI:", 64, 720);

    ctx.font = "500 27px system-ui, sans-serif";
    ctx.fillStyle = "#254B57";
    const lines = [
      `• Siklus: ${activeStatus.cycle}`,
      `• Hidrasi: ${activeStatus.hydration}`,
      `• Logistik ${crewSize} org: ${crewPlan.gallons19L} galon (${crewPlan.totalLitersDay} L) + ${crewPlan.electrolyteSachets} oralit`,
      `• ${bestHoursText}`,
    ];
    lines.forEach((ln, i) => {
      ctx.fillText(ln.slice(0, 68), 64, 784 + i * 58);
    });

    ctx.fillStyle = "#063B4D";
    ctx.font = "700 30px system-ui, sans-serif";
    ctx.fillText("JADWAL WARNA HARI INI (06:00 – 17:00 WIB)", 64, 1060);

    const cellW = (W - 128 - 11 * 8) / 12;
    daytimePoints.forEach((pt, idx) => {
      const wVal = withShelter ? pt.wbgtShade : pt.wbgtOut;
      const st = classifyPermenaker(wVal, workload);
      const x = 64 + idx * (cellW + 8);
      ctx.fillStyle = st.color;
      ctx.fillRect(x, 1090, cellW, 92);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 22px monospace";
      ctx.fillText(pt.label.slice(0, 2), x + 16, 1129);
      ctx.font = "600 20px monospace";
      ctx.fillText(`${wVal.toFixed(0)}°`, x + 16, 1165);
    });

    ctx.fillStyle = "#466873";
    ctx.font = "500 23px system-ui, sans-serif";
    ctx.fillText(
      `Sumber: Teduh (${liveForecast?.source === "live-open-meteo" ? "Live Open-Meteo × Liljegren" : "NASA POWER 2024"}) · Permenaker RI No. 5/2018`,
      64,
      1285,
    );

    const a = document.createElement("a");
    a.download = `TEDUH-Siaran-${activeTrack}-${locationTitle.replace(/[^a-zA-Z0-9]+/g, "-")}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  };

  const checkedCount = trackMeta.checklistItems.filter((_, i) => checkedItems[i]).length;
  const estTeamWageLossMlnRpMo = (province.erosi_upah_pekerja_mid_rp_bln * crewSize) / 1e6;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroKpis: RoleHeroKpi[] = [
    {
      icon: TeduhWaterDropIcon,
      value: `${crewPlan.totalLitersDay.toLocaleString("id-ID")} L`,
      label: `Kebutuhan Air (${crewSize} Kru)`,
      caption: `${crewPlan.litersPerWorkerDay} L/orang · shift 8 jam`,
      accentClass: "text-[#0A8F9D]",
      badgeClass: "bg-[#ECF8F7]",
    },
    {
      icon: TeduhGallonIcon,
      value: `${crewPlan.gallons19L} Galon`,
      label: "Logistik Galon 19L & Oralit",
      caption: `+ ${crewPlan.electrolyteSachets} sachet elektrolit/hari`,
      accentClass: "text-[#55742E]",
      badgeClass: "bg-[#F3F7ED]",
    },
    {
      icon: TeduhUmbrellaIcon,
      value: `-${crewPlan.meanShadeDropC.toFixed(1)}°C`,
      label: "Efek Tenda / Naungan",
      caption: `Jaga +${crewPlan.wlfSavedPp} pp kapasitas kerja`,
      accentClass: "text-[#D98A3A]",
      badgeClass: "bg-[#FCF6EC]",
    },
    {
      icon: TeduhShieldCheckIcon,
      value: `Rp ${(collectiveBpu.monthlyTotalRp / 1000).toLocaleString("id-ID")} rb`,
      label: "Kolektif BPU Tim / Bln",
      caption: `${crewSize} org · Rp ${collectiveBpu.monthlyPerWorkerRp.toLocaleString("id-ID")}/bln`,
      accentClass: "text-[#B8227B]",
      badgeClass: "bg-[#FBF0F7]",
    },
  ];

  return (
    <div className="bg-tropical-mist">
      {/* Role 2 Tailored Tropical Split-Aerial Hero */}
      <RoleTropicalHero
        ariaLabel="Beranda Role Koordinator Lapangan dan Penggerak Ekosistem"
        eyebrow="ROLE 2 · KOORDINATOR LAPANGAN · THE MISSING MIDDLE"
        badges={
          <>
            <Badge variant="canopy">{trackMeta.legalBadge}</Badge>
            <Badge variant={liveForecast?.source === "live-open-meteo" ? "safe" : "secondary"}>
              {liveForecast?.source === "live-open-meteo" ? (
                <TeduhRadioIcon className="size-3.5" />
              ) : (
                <TeduhWifiOffIcon className="size-3.5" />
              )}
              {liveForecast?.source === "live-open-meteo" ? "Live Open-Meteo" : "Klimatologi 2024"}
            </Badge>
          </>
        }
        headline={
          <>
            Atur Shift <span className="text-[#0A8F9D]">Kru Aman</span>,
            <br />
            Siarkan ke <span className="text-[#6B8F3D]">Lapangan.</span>
          </>
        }
        description={
          <>
            Jembatan eksekusi untuk <strong className="text-[#063B4D]">Mandor SMKK</strong>,{" "}
            <strong className="text-[#063B4D]">Komunitas Ojol/CSR</strong>, dan{" "}
            <strong className="text-[#063B4D]">Gapoktan/Pos UKK</strong> di{" "}
            <strong className="text-[#063B4D]">{locationTitle}</strong> — hitung logistik galon
            kru, petakan kalender 12×12, dan siarkan kartu WA 3 bahasa ke tim.
          </>
        }
        imageSrc="/assets/tropical/pillar-shelter.webp"
        imageAlt="Cahaya pagi tropis menembus kanopi teduh untuk koordinasi pekerja luar ruang"
        controls={
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.18)] max-w-md">
              <TeduhMapPinIcon className="size-5 shrink-0" />
              <select
                aria-label="Pilih Lokasi Operasi Lapangan"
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
                onClick={handleCopyToolboxBrief}
              >
                {copiedBrief ? (
                  <Check className="size-3.5" />
                ) : (
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/95">
                    <TeduhClipboardIcon className="size-3.5" />
                  </span>
                )}
                <span>{copiedBrief ? "Tersalin" : "Briefing K3"}</span>
              </Button>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="h-12 bg-white/92 backdrop-blur-xs"
              onClick={() => onHandoffToWorker(activeTrack)}
            >
              <TeduhSunWorkerIcon className="size-5" />
              <span>Pratinjau Pekerja</span>
            </Button>
          </div>
        }
        extraLeftContent={
          <div className="flex flex-wrap items-center gap-2">
            {(["konstruksi", "ojol", "petani"] as CoordinatorTrack[]).map((tId) => {
              const cfg = TRACK_CONFIG[tId];
              const Icon = cfg.icon;
              const active = activeTrack === tId;
              return (
                <button
                  key={tId}
                  type="button"
                  onClick={() => handleTrackSwitch(tId)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-[#063B4D] text-white shadow-xs ring-1 ring-[#063B4D]"
                      : "bg-white/90 text-[#063B4D] ring-1 ring-[#063B4D]/12 hover:bg-[#ECF5F4]",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex size-5 items-center justify-center rounded-full",
                      active ? "bg-white/95" : "",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span>{cfg.shortTitle}</span>
                </button>
              );
            })}
          </div>
        }
        rightCard={
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#55742E]">
                Ringkasan Apel &amp; Sinkronisasi
              </span>
              <Badge variant="canopy" className="font-mono text-[10px]">
                Apel {checkedCount}/{trackMeta.checklistItems.length} Siap
              </Badge>
            </div>

            <div className="rounded-2xl bg-[#F3F8EC] p-3 text-xs ring-1 ring-[#6B8F3D]/20 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#3F5821]">Paket dari Role 1 (Kebijakan)</span>
                <button
                  type="button"
                  onClick={onBackToPolicy}
                  className="text-[11px] font-semibold text-[#55742E] underline cursor-pointer"
                >
                  Ubah
                </button>
              </div>
              <p className="text-[11px] text-[#254B57]">
                Shift <strong className="font-mono">{simParams.shiftPreset.toUpperCase()}</strong> ·
                Target naungan <strong className="font-mono">{simParams.shelterPct}%</strong> ·
                Puncak {crewPlan.peakHourLabel} WIB ({crewPlan.peakWbgtOut}°C WBGT).
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              {(
                [
                  ["coord-ops", "01", "Crew Ops & Checklist Apel", `Air ${crewPlan.totalLitersDay} L · ${crewPlan.gallons19L} galon untuk ${crewSize} org`, TeduhUsersIcon],
                  ["coord-calendar", "02", "Kalender Shift 12×12", "Peta aman 12 bulan Permenaker + toggle tenda", TeduhCalendarIcon],
                  ["coord-broadcast", "03", "Studio Siaran WA & PNG", "3 bahasa lokal + link 3-detik pekerja", TeduhBroadcastIcon],
                ] as const
              ).map(([secId, num, title, sub, Icon]) => (
                <button
                  key={secId}
                  type="button"
                  onClick={() => jumpTo(secId)}
                  className="group flex w-full items-center gap-2.5 rounded-2xl bg-[#F7FAF9] p-2 text-left ring-1 ring-[#063B4D]/8 transition-all hover:bg-white hover:ring-[#6B8F3D]/35 cursor-pointer"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-[#063B4D]/10 shadow-2xs">
                    <Icon className="size-5.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 font-display text-xs font-semibold text-[#063B4D] group-hover:text-[#55742E]">
                      <span className="font-mono text-[10px] font-bold text-[#6B8F3D]">{num}</span>
                      <span>{title}</span>
                    </div>
                    <div className="truncate text-[10.5px] text-[#466873]">{sub}</div>
                  </div>
                  <ArrowRight className="size-3.5 shrink-0 text-[#466873] group-hover:translate-x-0.5 group-hover:text-[#55742E]" />
                </button>
              ))}
            </div>
          </div>
        }
        kpis={heroKpis}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Quality Gate Elevation Banner if applicable */}
        {province.elev_flag_high === 1 ? (
          <div className="flex items-start gap-3 rounded-2xl bg-elevation-hatch p-4 text-xs text-[#063B4D] ring-1 ring-[#063B4D]/18">
            <TeduhMountainIcon className="mt-0.5 size-5.5 shrink-0" />
            <div>
              <div className="font-semibold text-[#063B4D]">
                Quality Gate Elevasi ({province.ibukota}, ~{province.elev_m_approx} m dpl)
              </div>
              <p className="mt-0.5 leading-relaxed">
                {province.provinsi === "Papua Pegunungan"
                  ? "Titik referensi dataran tinggi sejuk (0 hari/thn >27,5°C). Jika tim Anda beroperasi di lembah rendah/pesisir, minta pekerja mengecek GPS langsung di Mode Pekerja."
                  : `${province.catatan_geografi ?? "Heterogenitas elevasi tinggi dalam provinsi."} Sesuaikan jadwal lapangan untuk koridor dataran rendah/pesisir yang lebih panas.`}
              </p>
            </div>
          </div>
        ) : null}

        {/* MODUL 1: CREW OPS, HYDRATION LOGISTICS & APEL CHECKLIST */}
        <Card id="coord-ops" className="overflow-hidden scroll-mt-20">
          <CardHeader className="border-b border-foreground/8 bg-card pb-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="font-mono text-[11px]">
                    MODUL 1 · CREW OPS &amp; HIDRASI HARIAN
                  </Badge>
                  <Badge variant="canopy">Deterministik · Permenaker 5/2018 &amp; Kjellstrom</Badge>
                </div>
                <CardTitle className="mt-1.5 font-display text-2xl font-semibold text-[#063B4D]">
                  Perencana Shift, Kebutuhan Galon Air &amp; Apel Pagi Tim ({crewSize} Orang)
                </CardTitle>
                <CardDescription className="mt-0.5">
                  Atur jumlah kru dan ketersediaan naungan untuk menghitung logistik air minum,
                  oralit, dan kapasitas kerja yang terselamatkan hari ini di {locationTitle}.
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={handleCopyToolboxBrief}>
                {copiedBrief ? (
                  <Check className="size-3.5 text-[#6B8F3D]" />
                ) : (
                  <TeduhClipboardIcon className="size-4" />
                )}
                <span>{copiedBrief ? "Briefing Tersalin!" : "Salin Lembar Toolbox Briefing"}</span>
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-5 space-y-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left (6 cols): Controls + 4 Logistics Tiles */}
              <div className="space-y-4 lg:col-span-6">
                <div className="rounded-2xl bg-[#F7FAF9] p-4 ring-1 ring-[#063B4D]/10 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-[#063B4D]">
                        <TeduhUsersIcon className="size-5" />
                        Jumlah Anggota Tim / Binaan Aktif
                      </span>
                      <Badge variant="safe" className="font-mono tabular-nums">
                        {crewSize} orang
                      </Badge>
                    </div>
                    <Slider
                      min={5}
                      max={300}
                      step={5}
                      value={[crewSize]}
                      onValueChange={([v]) => setCrewSize(v)}
                    />
                    <div className="flex justify-between text-[10px] text-[#466873]">
                      <span>5 org (Regu kecil)</span>
                      <span>50 org (Proyek/Basecamp)</span>
                      <span>300 org (Gapoktan/Komunitas)</span>
                    </div>
                  </div>

                  {/* Sun vs Shade + Workload Controls */}
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setWithShelter((v) => !v)}
                      className={cn(
                        "inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer",
                        withShelter
                          ? "bg-[#0A8F9D] text-white shadow-xs"
                          : "bg-[#C65A4B] text-white shadow-xs",
                      )}
                    >
                      <span className="inline-flex size-5.5 items-center justify-center rounded-full bg-white/95">
                        {withShelter ? (
                          <TeduhUmbrellaIcon className="size-4" />
                        ) : (
                          <TeduhSunWorkerIcon className="size-4" />
                        )}
                      </span>
                      <span>
                        {withShelter ? "Tenda/Naungan Aktif (-80% Rad)" : "Terik Langsung (Tanpa Tenda)"}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-1 rounded-xl bg-white p-1 ring-1 ring-[#063B4D]/10 text-xs">
                      <button
                        type="button"
                        onClick={() => setWorkload(400)}
                        className={cn(
                          "rounded-lg py-1 font-semibold transition-all cursor-pointer",
                          workload === 400
                            ? "bg-[#063B4D] text-white"
                            : "text-[#466873] hover:text-[#063B4D]",
                        )}
                      >
                        400W Berat
                      </button>
                      <button
                        type="button"
                        onClick={() => setWorkload(300)}
                        className={cn(
                          "rounded-lg py-1 font-semibold transition-all cursor-pointer",
                          workload === 300
                            ? "bg-[#063B4D] text-white"
                            : "text-[#466873] hover:text-[#063B4D]",
                        )}
                      >
                        300W Sedang
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4 Logistics MetricTiles */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <MetricTile
                    compact
                    icon={TeduhWaterDropIcon}
                    label="Kebutuhan Air Tim / Hari"
                    value={`${crewPlan.totalLitersDay.toLocaleString("id-ID")} L`}
                    caption={`${crewPlan.litersPerWorkerDay} L/orang (shift 8 jam)`}
                    tone="primary"
                  />
                  <MetricTile
                    compact
                    icon={TeduhGallonIcon}
                    label="Galon 19L Siap Sedia"
                    value={`${crewPlan.gallons19L} galon`}
                    caption={`+ ${crewPlan.electrolyteSachets} sachet oralit/elektrolit`}
                    tone="canopy"
                  />
                  <MetricTile
                    compact
                    icon={TeduhUmbrellaIcon}
                    label="Dampak Naungan / Tenda"
                    value={`-${crewPlan.meanShadeDropC.toFixed(1)}°C`}
                    caption={`Jaga +${crewPlan.wlfSavedPp} pp kapasitas kerja`}
                    tone="caution"
                  />
                  <MetricTile
                    compact
                    icon={TeduhClockIcon}
                    label="Puncak Terik Hari Ini"
                    value={`${crewPlan.peakHourLabel}`}
                    caption={`${crewPlan.peakWbgtOut}°C WBGT · ${safeHourChips.length}/12 jam aman`}
                    tone="stop"
                  />
                </div>

                {/* Recommended Daily Shift Banner */}
                <div className="rounded-2xl bg-[#EDF8F7] p-3.5 text-xs text-[#063B4D] ring-1 ring-[#0A8F9D]/20">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#0A8F9D] block">
                    Rekomendasi Operasi Hari Ini:
                  </span>
                  <span className="font-semibold">{crewPlan.recommendedShiftLabel}</span>
                </div>
              </div>

              {/* Right (6 cols): Interactive Apel Pagi / SMKK / Pos UKK Checklist */}
              <div className="lg:col-span-6">
                <TropicalFreshCard tone="canopy" motif="monstera" className="h-full space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#3F5821]">
                        {trackMeta.shortTitle}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#063B4D]">
                        {trackMeta.checklistTitle}
                      </h3>
                    </div>
                    <Badge variant="canopy" className="bg-white/95 font-mono">
                      {checkedCount}/{trackMeta.checklistItems.length} Siap
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    {trackMeta.checklistItems.map((item, idx) => {
                      const isDone = Boolean(checkedItems[idx]);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() =>
                            setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className={cn(
                            "flex w-full items-start gap-2.5 rounded-xl p-2.5 text-left text-xs transition-all cursor-pointer ring-1",
                            isDone
                              ? "bg-white/95 text-[#063B4D] ring-[#6B8F3D]/30"
                              : "bg-white/75 text-[#466873] ring-[#063B4D]/8 hover:bg-white",
                          )}
                        >
                          {isDone ? (
                            <CheckSquare className="mt-0.5 size-4 shrink-0 text-[#6B8F3D]" />
                          ) : (
                            <Square className="mt-0.5 size-4 shrink-0 text-[#466873]/60" />
                          )}
                          <span className={cn("leading-relaxed", isDone && "font-medium")}>
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </TropicalFreshCard>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* MODUL 2 & 3: 12x12 SEASONAL PLANNER + WHATSAPP BROADCAST STUDIO */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
          {/* LEFT (7 cols): Exclusive 12x12 Permenaker Seasonal Shift Calendar */}
          <Card id="coord-calendar" className="overflow-hidden xl:col-span-7 scroll-mt-20">
            <CardHeader className="border-b border-foreground/8 bg-card pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Badge variant="outline" className="font-mono text-[10px]">
                    MODUL 2 · KALENDER SHIFT MUSIMAN 12×12
                  </Badge>
                  <CardTitle className="mt-1 font-display text-xl font-semibold text-[#063B4D]">
                    Peta Jam Aman Tahunan Permenaker 5/2018 ({locationTitle})
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Rencanakan jadwal pengecoran, musim tanam/panen, dan pemasangan tenda teduh
                    sepanjang 12 bulan (06:00–17:00 LST).
                  </CardDescription>
                </div>
                <Badge variant={withShelter ? "safe" : "danger"}>
                  {withShelter ? "Shelter -80% Rad" : "Terik Langsung"} · {workload}W
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-4.5 space-y-3.5">
              <div className="overflow-x-auto rounded-xl bg-muted/40 p-3 ring-1 ring-foreground/8">
                <div className="min-w-[430px]">
                  <div className="grid grid-cols-[44px_repeat(12,minmax(0,1fr))] gap-1 text-center text-[10px] font-semibold text-muted-foreground">
                    <div className="text-left">Jam</div>
                    {MONTHS.map((m) => (
                      <div key={m}>{m}</div>
                    ))}
                  </div>

                  <div className="mt-1.5 space-y-1">
                    {displayMatrix.map((row, rIdx) => {
                      const isPeakBand = rIdx >= 4 && rIdx <= 8;
                      return (
                        <div
                          key={HOURS[rIdx]}
                          className="grid grid-cols-[44px_repeat(12,minmax(0,1fr))] items-center gap-1"
                        >
                          <div
                            className={cn(
                              "font-mono text-[10px] tabular-nums",
                              isPeakBand ? "font-bold text-[#B8227B]" : "text-muted-foreground",
                            )}
                          >
                            {HOURS[rIdx]}:00
                          </div>
                          {row.map((val, cIdx) => {
                            const st = classifyPermenaker(val, workload);
                            const isHov =
                              hoveredCell?.hourIdx === rIdx && hoveredCell?.monthIdx === cIdx;
                            return (
                              <button
                                key={`${rIdx}-${cIdx}`}
                                type="button"
                                onMouseEnter={() =>
                                  setHoveredCell({
                                    hourIdx: rIdx,
                                    monthIdx: cIdx,
                                    wbgt: val,
                                    ta: heatmap.ta[rIdx][cIdx],
                                  })
                                }
                                onFocus={() =>
                                  setHoveredCell({
                                    hourIdx: rIdx,
                                    monthIdx: cIdx,
                                    wbgt: val,
                                    ta: heatmap.ta[rIdx][cIdx],
                                  })
                                }
                                className={cn(
                                  "flex h-6 items-center justify-center rounded-[4px] font-mono text-[10px] font-medium text-white tabular-nums transition-transform cursor-pointer",
                                  isHov && "ring-2 ring-foreground scale-110 z-10 shadow-xs",
                                )}
                                style={{ backgroundColor: st.color }}
                                title={`${MONTHS[cIdx]} ${HOURS[rIdx]}:00 — WBGT ${val}°C`}
                              >
                                {val.toFixed(0)}
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#063B4D]/8 pt-2.5 text-[10px] text-muted-foreground">
                  <div className="flex flex-wrap items-center gap-3">
                    {[
                      ["Aman", "#0A8F9D"],
                      ["Waspada", "#D98A3A"],
                      ["Bahaya", "#C65A4B"],
                      ["Stop Berat", "#B8227B"],
                    ].map(([lbl, col]) => (
                      <span key={lbl} className="inline-flex items-center gap-1.5 font-medium">
                        <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: col }} />
                        {lbl}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono font-semibold text-[#B8227B]">
                    10–14 LST = Puncak Kritis
                  </span>
                </div>
              </div>

              {/* Hover Cell Inspector */}
              <div className="rounded-xl bg-[#EDF8F7] px-3.5 py-2.5 text-xs ring-1 ring-[#0A8F9D]/18">
                {hoveredCell && hoveredStatus ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white"
                        style={{ backgroundColor: hoveredStatus.color }}
                      >
                        {hoveredStatus.shortLabel}
                      </span>
                      <span className="font-display font-semibold text-[#063B4D]">
                        {MONTHS[hoveredCell.monthIdx]} · {HOURS[hoveredCell.hourIdx]}:00 LST
                      </span>
                      <span className="font-mono font-bold" style={{ color: hoveredStatus.color }}>
                        {hoveredCell.wbgt.toFixed(1)}°C WBGT
                      </span>
                      <span className="font-mono text-[11px] text-[#466873]">
                        (HP {hoveredCell.ta.toFixed(1)}°C)
                      </span>
                    </div>
                    <span className="font-medium text-[#254B57]">{hoveredStatus.cycle}</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#254B57]">
                    <span>
                      Arahkan kursor ke sel kalender untuk melihat aturan{" "}
                      <strong className="text-[#063B4D]">Permenaker 5/2018</strong> tiap bulan &amp;
                      jam.
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#0A8F9D]">
                      Klik tombol Naungan di Modul 1 untuk uji tenda
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* RIGHT (5 cols): Exclusive Community WhatsApp Broadcast Studio + PNG Card */}
          <div id="coord-broadcast" className="xl:col-span-5 scroll-mt-20">
            <TropicalFreshCard tone="seafoam" motif="palm" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-11 rounded-2xl after:border-0 shadow-xs">
                    <AvatarFallback className="rounded-2xl bg-white ring-1 ring-[#0A8F9D]/20">
                      <TeduhBroadcastIcon className="size-7" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A8F9D]">
                      MODUL 3 · STUDIO SIARAN KOMUNITAS
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#063B4D]">
                      Broadcast Grup WA &amp; Kartu PNG
                    </h3>
                  </div>
                </div>
              </div>

              {/* Hour Selector + 3 Tone Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="font-semibold text-[#063B4D]">Jam:</span>
                  <select
                    aria-label="Pilih Jam Siaran WhatsApp"
                    value={selectedHour}
                    onChange={(e) => setSelectedHour(Number(e.target.value))}
                    className="h-8 rounded-full bg-white px-3 text-xs font-mono font-semibold text-[#063B4D] ring-1 ring-[#063B4D]/12 outline-none cursor-pointer"
                  >
                    {daytimePoints.map((p) => (
                      <option key={p.hour} value={p.hour}>
                        {p.label} WIB ({(withShelter ? p.wbgtShade : p.wbgtOut).toFixed(1)}°C)
                      </option>
                    ))}
                  </select>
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
                        "rounded-full px-2.5 py-1 font-semibold transition-all cursor-pointer",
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

              {/* Formatted Visual WA Bubble Preview */}
              <div className="rounded-2xl bg-white/96 p-4 ring-1 ring-[#063B4D]/10 shadow-xs space-y-2.5">
                <div className="flex items-start justify-between gap-2 border-b border-[#063B4D]/8 pb-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white"
                        style={{ backgroundColor: activeStatus.color }}
                      >
                        {activeStatus.shortLabel}
                      </span>
                      <span className="font-display text-xs font-semibold text-[#063B4D]">
                        {locationTitle}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#466873]">
                      {trackMeta.shortTitle} · {crewSize} anggota
                    </p>
                  </div>
                  <span className="font-mono text-[10px] font-medium text-[#0A8F9D]">
                    {activePoint.label} WIB ✓✓
                  </span>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#254B57]">
                  {waMessage}
                </pre>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#6B8F3D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#55742E] transition-colors shadow-xs"
                >
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/95">
                    <TeduhShareIcon className="size-3.5" />
                  </span>
                  <span>Kirim ke Grup WA</span>
                </a>
                <Button size="sm" variant="outline" className="h-9.5 bg-white" onClick={handleCopyWa}>
                  {copiedWa ? (
                    <Check className="size-3.5 text-[#6B8F3D]" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  <span>{copiedWa ? "Tersalin" : "Salin"}</span>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9.5 bg-white"
                  onClick={handleDownloadPngCard}
                >
                  <TeduhDownloadIcon className="size-4" />
                  <span>Kartu PNG</span>
                </Button>
              </div>
            </TropicalFreshCard>
          </div>
        </div>

        {/* MODUL 4: COLLECTIVE BPU / SERTAKAN CSR CALCULATOR */}
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-foreground/8 bg-card pb-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="font-mono text-[11px]">
                    MODUL 4 · PENDAFTARAN KOLEKTIF BPU &amp; SERTAKAN CSR
                  </Badge>
                  <Badge variant="canopy">JKK Tanpa Batas + JKM Rp 42 Juta + Beasiswa</Badge>
                </div>
                <CardTitle className="mt-1.5 font-display text-2xl font-semibold text-[#063B4D]">
                  Kalkulator Proteksi Kolektif Tim ({crewSize} Pekerja Binaan)
                </CardTitle>
                <CardDescription className="mt-0.5">
                  Hitung biaya kolektif perlindungan BPJS TK BPU untuk anggota proyek, komunitas
                  ojol, atau kelompok tani Anda — bandingkan dengan risiko erosi upah akibat panas.
                </CardDescription>
              </div>

              <div className="inline-flex rounded-full bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10 text-xs">
                {(
                  [
                    ["reguler", "Reguler Rp 16.800/bln"],
                    ["diskon50", "Diskon 50% · Rp 8.400/bln"],
                  ] as const
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setBpuScheme(id)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 font-semibold transition-all cursor-pointer",
                      bpuScheme === id
                        ? "bg-[#6B8F3D] text-white shadow-xs"
                        : "text-[#466873] hover:text-[#063B4D]",
                    )}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
                <MetricTile
                  compact
                  icon={TeduhShieldCheckIcon}
                  label={`Iuran ${crewSize} Org / Bln`}
                  value={`Rp ${(collectiveBpu.monthlyTotalRp / 1000).toLocaleString("id-ID")} rb`}
                  caption={`Rp ${collectiveBpu.dailyPerWorkerRp.toLocaleString("id-ID")}/pekerja/hari`}
                  tone="canopy"
                />
                <MetricTile
                  compact
                  icon={TeduhHandshakeIcon}
                  label="Total / Tahun"
                  value={`Rp ${(collectiveBpu.annualTotalRp / 1e6).toFixed(2)} Jt`}
                  caption="Layak didanai CSR / Dana Desa / SMKK"
                  tone="primary"
                />
                <MetricTile
                  compact
                  icon={TeduhUsersIcon}
                  label="Erosi Upah Tim / Bln"
                  value={`Rp ${estTeamWageLossMlnRpMo.toFixed(1)} Jt`}
                  caption={`Estimasi panas ${province.provinsi} (${crewSize} org)`}
                  tone="danger"
                />
              </div>

              <div className="rounded-2xl bg-[#F7FAF9] p-4 ring-1 ring-[#063B4D]/10 space-y-2 text-xs lg:col-span-5">
                <div className="font-display font-semibold text-[#063B4D]">
                  Jalur Pendanaan Disarankan ({trackMeta.shortTitle}):
                </div>
                <p className="leading-relaxed text-[#254B57]">{trackMeta.bpuChannelHint}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cross-Role Handoff Banner: Role 2 -> Role 3 (Worker Preview) */}
        <section
          aria-label="Pratinjau Tampilan Pekerja"
          className="relative overflow-hidden rounded-3xl bg-[#F3F8EC] p-6 ring-1 ring-[#6B8F3D]/25 sm:p-7"
        >
          <TropicalPalmWatermark className="absolute -right-8 -top-8 size-52 text-[#6B8F3D]/14" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#3F5821]">
                Handoff ke Hilir · Tampilan Penerima Pesan WA
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#063B4D]">
                Lihat Apa yang Diterima Pekerja di HP Mereka
              </h2>
              <p className="text-xs leading-relaxed text-[#254B57] sm:text-sm">
                Tautan yang Anda kirim lewat Studio WA akan langsung membuka{" "}
                <strong>Role 3 (TEDUH-Clock 3 Detik)</strong> untuk sektor{" "}
                <strong>{trackMeta.shortTitle}</strong> di <strong>{locationTitle}</strong> —
                dirancang ultra-ringkas agar terbaca dalam 3 detik di bawah terik matahari.
              </p>
            </div>
            <Button
              variant="canopy"
              size="lg"
              onClick={() => onHandoffToWorker(activeTrack)}
            >
              <span className="inline-flex size-5.5 items-center justify-center rounded-full bg-white/95">
                <TeduhSunWorkerIcon className="size-4" />
              </span>
              <span>Pratinjau Mode Pekerja</span>
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
