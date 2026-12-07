import {
  ArrowRight,
  Clock,
  Flame,
  MapPin,
  ShieldCheck,
  SunMedium,
  Umbrella,
  Wallet,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { TropicalEyebrow } from "@/components/ui/tropical-brand";
import type { ProvinceRecord } from "@/types/teduh";

interface TropicalHeroProps {
  provinces: ProvinceRecord[];
  selectedProv: string;
  onSelectProvince: (prov: string) => void;
  onJumpToSection: (sectionId: string) => void;
  onEnterClock: () => void;
}

const HERO_KPIS = [
  {
    icon: Flame,
    value: "96,8%",
    label: "Hari Termometer Menipu",
    accent: "text-[#C65A4B]",
    badge: "bg-[#F6B7B4]/45 text-[#C65A4B]",
  },
  {
    icon: Wallet,
    value: "Rp 201,8 T",
    label: "Erosi Upah Informal / Thn",
    accent: "text-[#B8227B]",
    badge: "bg-[#B8227B]/12 text-[#B8227B]",
  },
  {
    icon: Umbrella,
    value: "-82,4%",
    label: "Reduksi Shift + Shelter",
    accent: "text-[#0A8F9D]",
    badge: "bg-[#A6E3E0]/50 text-[#0A8F9D]",
  },
  {
    icon: ShieldCheck,
    value: "Rp 16.800",
    label: "Subsidi BPJS TK BPU / Bln",
    accent: "text-[#55742E]",
    badge: "bg-[#6B8F3D]/16 text-[#55742E]",
  },
];

export function TropicalHero({
  provinces,
  selectedProv,
  onSelectProvince,
  onJumpToSection,
  onEnterClock,
}: TropicalHeroProps) {
  return (
    <section
      aria-label="Beranda TEDUH-ID"
      className="relative overflow-hidden border-b border-[#063B4D]/8 bg-[#F7FAF9]"
    >
      {/* Full-bleed Right-Anchored Tropical Aerial Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/assets/tropical/hero-tropical.webp"
          alt="Pemandangan udara kanopi palem tropis Indonesia bertemu pantai pasir putih dan laguna toska"
          className="h-full w-full object-cover object-[72%_center] sm:object-right opacity-95"
        />
        {/* Luminous atmospheric mist feathering seamlessly from sunlit alabaster left into vivid tropical right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, #F7FAF9 0%, #F7FAF9 32%, rgba(247,250,249,0.92) 48%, rgba(247,250,249,0.45) 64%, rgba(6,59,77,0.16) 100%)",
          }}
        />
        {/* Soft bottom mist fade into the workspace canvas */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(180deg, rgba(247,250,249,0) 0%, rgba(247,250,249,0.88) 78%, #F7FAF9 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* LEFT: Editorial Typography + Inline Province Quick-Jump Pill */}
          <div className="space-y-6 lg:col-span-7">
            <TropicalEyebrow>
              ATLAS STRES PANAS KERJA · 38 PROVINSI INDONESIA
            </TropicalEyebrow>

            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#063B4D] sm:text-5xl lg:text-[58px]">
              Kerja <span className="text-[#0A8F9D]">Teduh</span>,
              <br />
              Pekerja <span className="text-[#6B8F3D]">Terlindungi.</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#365964] sm:text-base">
              Di iklim lembap tropis, <strong className="text-[#063B4D]">96,8% hari bahaya WBGT</strong>{" "}
              terjadi saat suhu termometer tampak biasa (&le;33°C). TEDUH-ID menyatukan deret fisika
              NASA POWER 42 tahun, NAB Permenaker 5/2018, dan kalkulator subsidi APBD BPJS TK BPU.
            </p>

            {/* Inline Quick-Explore Pill Bar (Aeline Editorial Pattern) */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.18)] max-w-md">
                <MapPin className="size-4 shrink-0 text-[#0A8F9D]" />
                <select
                  aria-label="Pilih Provinsi untuk Mulai Eksplorasi"
                  value={selectedProv}
                  onChange={(e) => onSelectProvince(e.target.value)}
                  className="h-9 min-w-0 flex-1 bg-transparent text-xs font-semibold text-[#063B4D] outline-none cursor-pointer sm:text-sm"
                >
                  {provinces.length > 0 ? (
                    provinces.map((p) => (
                      <option key={p.provinsi} value={p.provinsi}>
                        {p.provinsi} ({p.ibukota})
                      </option>
                    ))
                  ) : (
                    <option value={selectedProv}>{selectedProv}</option>
                  )}
                </select>
                <Button
                  size="sm"
                  variant="canopy"
                  className="h-9 px-4"
                  onClick={() => onJumpToSection("section-map")}
                >
                  <span>Bedah Atlas</span>
                  <ArrowRight className="size-3.5" />
                </Button>
              </div>

              <Button
                variant="outline"
                size="lg"
                className="h-12 bg-white/90 backdrop-blur-xs"
                onClick={onEnterClock}
              >
                <SunMedium className="size-4 text-[#D98A3A]" />
                <span>Mode Pekerja</span>
              </Button>
            </div>

            {/* Verified Provenance Micro-Trust Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-1">
                <span className="flex size-7.5 items-center justify-center rounded-full bg-[#063B4D] text-[10px] font-bold text-[#A6E3E0] ring-2 ring-white shadow-xs">
                  K3
                </span>
                <span className="flex size-7.5 items-center justify-center rounded-full bg-[#0A8F9D] text-[10px] font-bold text-white ring-2 ring-white shadow-xs">
                  38P
                </span>
                <span className="flex size-7.5 items-center justify-center rounded-full bg-[#6B8F3D] text-[10px] font-bold text-white ring-2 ring-white shadow-xs">
                  42Y
                </span>
              </div>
              <p className="text-xs text-[#365964]">
                <strong className="font-semibold text-[#063B4D]">0 data sintetis</strong> · Validasi
                jam-jaman 2024 <span className="font-mono font-semibold text-[#0A8F9D]">n=13.908</span>{" "}
                (<span className="font-mono">r=0,981</span> · <span className="font-mono">RMSE 0,50°C</span>)
              </p>
            </div>
          </div>

          {/* RIGHT: 3 Staggered Frosted Tropical Feature Cards over the Aerial Lagoon */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:gap-3.5">
            <button
              type="button"
              onClick={() => onJumpToSection("section-map")}
              className="group mr-8 flex w-72 items-center gap-3 rounded-2xl bg-white/90 p-2.5 text-left backdrop-blur-md ring-1 ring-white/80 shadow-[0_14px_34px_-14px_rgba(6,59,77,0.35)] transition-transform duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <img
                src="/assets/tropical/pillar-atlas.webp"
                alt="Peta Kontras 38 Provinsi"
                className="size-14 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#063B4D]">
                  <MapPin className="size-3.5 text-[#0A8F9D]" />
                  <span>Peta Kontras WBGT</span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-[#466873]">
                  34/38 provinsi &gt;300 hr/thn melampaui NAB 27,5°C.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onJumpToSection("section-simulator")}
              className="group flex w-72 items-center gap-3 rounded-2xl bg-white/90 p-2.5 text-left backdrop-blur-md ring-1 ring-white/80 shadow-[0_14px_34px_-14px_rgba(6,59,77,0.35)] transition-transform duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <img
                src="/assets/tropical/pillar-shelter.webp"
                alt="Shift Pagi dan Naungan Teduh"
                className="size-14 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#063B4D]">
                  <Umbrella className="size-3.5 text-[#6B8F3D]" />
                  <span>Shift &amp; Naungan Teduh</span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-[#466873]">
                  Pangkas 82,4% jam bahaya 2024 (DIY: -93,8%).
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={onEnterClock}
              className="group mr-12 flex w-72 items-center gap-3 rounded-2xl bg-white/90 p-2.5 text-left backdrop-blur-md ring-1 ring-white/80 shadow-[0_14px_34px_-14px_rgba(6,59,77,0.35)] transition-transform duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <img
                src="/assets/tropical/pillar-workers.webp"
                alt="Mode Pekerja TEDUH-Clock"
                className="size-14 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#063B4D]">
                  <Clock className="size-3.5 text-[#D98A3A]" />
                  <span>TEDUH-Clock Lapangan</span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-[#466873]">
                  Kartu jam aman 3 detik &amp; pesan WA grup pekerja.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* BOTTOM: 4 Airy Frosted Glass KPI Tiles with Tropical Icon Badges */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {HERO_KPIS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-2xl bg-white/92 px-4 py-3.5 backdrop-blur-md ring-1 ring-[#063B4D]/10 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.12)] transition-all hover:bg-white hover:ring-[#0A8F9D]/25 sm:px-4.5 sm:py-4"
              >
                <Avatar className="size-11 shrink-0 rounded-xl after:border-0">
                  <AvatarFallback className={`rounded-xl ${item.badge}`}>
                    <Icon className="size-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div
                    className={`font-display text-2xl font-semibold leading-tight tracking-tight tabular-nums sm:text-[26px] ${item.accent}`}
                  >
                    {item.value}
                  </div>
                  <p className="mt-0.5 truncate text-xs font-medium text-[#466873]">{item.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
