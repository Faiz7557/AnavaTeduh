import {
  ArrowRight,
  Compass,
  ShieldCheck,
  Umbrella,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TropicalEyebrow } from "@/components/ui/tropical-brand";

interface TropicalPillarsSectionProps {
  onJumpToSection: (sectionId: string) => void;
  onEnterClock: () => void;
  onOpenAudit: () => void;
}

const TRUST_SOURCES = [
  "NASA POWER (1984–2026)",
  "BPS 38 Provinsi",
  "Permenaker RI No. 5/2018",
  "World Bank CCKP CMIP6",
  "BMKG Iklim",
  "BPJS TK BPU",
  "FEB UGM · IFLS",
];

export function TropicalPillarsSection({
  onJumpToSection,
  onEnterClock,
  onOpenAudit,
}: TropicalPillarsSectionProps) {
  const pillars = [
    {
      title: "Peta Kontras 38 Provinsi",
      desc: "Bandingkan ilusi suhu kering 31°C dengan realitas >300 hari/thn bahaya WBGT & Quality Gate Elevasi.",
      image: "/assets/tropical/pillar-atlas.webp",
      icon: Compass,
      accentRing: "ring-[#4CC6C3]/40",
      tag: "Langkah 1 · Petakan",
      onClick: () => onJumpToSection("section-map"),
    },
    {
      title: "Shift & Naungan Teduh",
      desc: "Geser kerja berat ke pagi–sore (06–11 + 15–17) + tenda blok 80% radiasi untuk memangkas 82,4% jam bahaya.",
      image: "/assets/tropical/pillar-shelter.webp",
      icon: Umbrella,
      accentRing: "ring-[#6B8F3D]/45",
      tag: "Langkah 3 · Simulasi",
      onClick: () => onJumpToSection("section-simulator"),
    },
    {
      title: "Proteksi 85 Juta Pekerja",
      desc: "Kartu TEDUH-Clock 3 detik siap kirim WA + kalkulator subsidi APBD BPJS BPU Rp 16.800/bln (rasio 27,2×).",
      image: "/assets/tropical/pillar-workers.webp",
      icon: ShieldCheck,
      accentRing: "ring-[#D98A3A]/45",
      tag: "Mode Pekerja · BPU",
      onClick: onEnterClock,
    },
  ];

  return (
    <section
      aria-label="Misi dan Pilar Adaptasi TEDUH-ID"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Editorial Narrative */}
        <div className="space-y-4 lg:col-span-4">
          <TropicalEyebrow>MISI &amp; ARSITEKTUR SOLUSI</TropicalEyebrow>

          <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#063B4D] sm:text-4xl">
            Membangun Kerja Lebih{" "}
            <span className="text-[#0A8F9D]">Teduh</span>, Aman, &amp; Tangguh Iklim.
          </h2>

          <p className="text-sm leading-relaxed text-[#466873]">
            Melalui fisika biometeorologi yang transparan, rekomendasi shift berbasis hukum K3, dan
            penargetan subsidi jaminan sosial, TEDUH-ID menjembatani data iklim satelit hingga
            tangan pekerja informal di lapangan.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Button variant="canopy" onClick={() => onJumpToSection("section-simulator")}>
              <span>Simulasi APBD</span>
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="outline" onClick={onOpenAudit}>
              <span>Buka Hitungannya</span>
            </Button>
          </div>
        </div>

        {/* Right 3 Vertical Full-Bleed Tropical Cards (Exact Editorial Rhythm) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={item.onClick}
                className="group relative flex h-80 flex-col justify-between overflow-hidden rounded-2xl p-5 text-left ring-1 ring-[#063B4D]/12 shadow-[0_12px_28px_-14px_rgba(6,59,77,0.32)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-14px_rgba(6,59,77,0.38)] cursor-pointer sm:h-88"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Rich deep-lagoon atmospheric scrim for effortless white text contrast */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(6,59,77,0.14) 0%, rgba(6,59,77,0.28) 42%, rgba(6,59,77,0.92) 100%)",
                  }}
                />

                {/* Top pill tag */}
                <div className="relative flex items-center justify-between">
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#063B4D] backdrop-blur-xs">
                    {item.tag}
                  </span>
                </div>

                {/* Bottom Icon + Editorial Title + Caption */}
                <div className="relative space-y-2.5 text-white">
                  <span
                    className={`inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-[#063B4D] ring-4 ${item.accentRing}`}
                  >
                    <Icon className="size-4.5 text-[#0A8F9D]" />
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  <div className="h-px w-10 bg-[#A6E3E0]/70 transition-all duration-300 group-hover:w-16" />
                  <p className="text-xs leading-relaxed text-[#E3F4F3]/90">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Monochrome-Lagoon Institutional Trust Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/85 px-5 py-3.5 ring-1 ring-[#063B4D]/8">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#466873]">
          SUMBER DATA RESMI
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-semibold text-[#063B4D]/70">
          {TRUST_SOURCES.map((src) => (
            <span key={src} className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-[#4CC6C3]" />
              {src}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
