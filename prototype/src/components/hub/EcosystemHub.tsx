import { useRef, type ComponentType, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  TeduhCycleIcon,
  TeduhFlameIcon,
  TeduhFlaskIcon,
  TeduhHardHatIcon,
  TeduhLandmarkIcon,
  TeduhMapPinIcon,
  TeduhShieldCheckIcon,
  TeduhSunWorkerIcon,
  TeduhUmbrellaIcon,
  TeduhWalletIcon,
  type TeduhIconProps,
} from "@/components/ui/teduh-icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ForestPassageHero } from "@/components/ui/forest-passage-hero";
import {
  TropicalEyebrow,
  TropicalFreshCard,
  TropicalMonsteraWatermark,
  TropicalPalmWatermark,
} from "@/components/ui/tropical-brand";
import type { ProvinceRecord, TeduhRole } from "@/types/teduh";

interface EcosystemHubProps {
  provinces: ProvinceRecord[];
  selectedProv: string;
  onSelectProvince: (prov: string) => void;
  onSelectRole: (role: Exclude<TeduhRole, "hub">) => void;
  stickyHeaderSlot?: ReactNode;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const HERO_KPIS = [
  {
    icon: TeduhFlameIcon,
    value: "96,8%",
    label: "Hari Termometer Menipu",
    caption: "WBGT >27,5°C saat Tmax ≤33°C",
    accent: "text-[#C65A4B]",
    badge: "bg-[#FDF2F0] ring-1 ring-[#C65A4B]/20",
  },
  {
    icon: TeduhWalletIcon,
    value: "Rp 201,8 T",
    label: "Erosi Upah Informal / Thn",
    caption: "Rentang Rp 98,2–335,9 T · FEB UGM",
    accent: "text-[#B8227B]",
    badge: "bg-[#FBF0F7] ring-1 ring-[#B8227B]/18",
  },
  {
    icon: TeduhUmbrellaIcon,
    value: "-82,4%",
    label: "Reduksi Shift + Shelter",
    caption: "DIY/UGM: -93,8% jam bahaya 2024",
    accent: "text-[#0A8F9D]",
    badge: "bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/18",
  },
  {
    icon: TeduhShieldCheckIcon,
    value: "Rp 16.800",
    label: "Subsidi BPJS TK BPU / Bln",
    caption: "Atau Rp 8.400/bln (diskon 50% ojol)",
    accent: "text-[#55742E]",
    badge: "bg-[#F3F7ED] ring-1 ring-[#6B8F3D]/20",
  },
];

const TRUST_SOURCES = [
  "NASA POWER (1984–2026)",
  "BPS 38 Provinsi",
  "Permenaker RI No. 5/2018",
  "UU 23/2014 & Permen PUPR 10/2021",
  "Permenkes 100/2015 (Pos UKK)",
  "World Bank CCKP CMIP6",
  "BMKG · BPJS TK BPU · FEB UGM",
];

const ROLE_CARDS: Array<{
  id: Exclude<TeduhRole, "hub">;
  step: string;
  title: string;
  subtitle: string;
  persona: string;
  legalAnchor: string;
  question: string;
  modules: string[];
  output: string;
  cta: string;
  icon: ComponentType<TeduhIconProps>;
  tone: "seafoam" | "canopy" | "mango" | "magenta";
  accentBg: string;
  accentText: string;
  badgeVariant: "safe" | "canopy" | "caution" | "stop";
}> = [
  {
    id: "kebijakan",
    step: "ROLE 1 · KEBIJAKAN & PEMDA",
    title: "Pembuat Kebijakan & Perencana Daerah",
    subtitle: "Skala 38 Provinsi · Horizon 1984 → 2050",
    persona: "Disnaker Provinsi (K3), Bappeda/BPKAD Kab/Kota, PPK PU, & BPJS TK",
    legalAnchor: "UU 23/2014 · Permenaker 5/2018 · Perbup Sleman 45/2022",
    question:
      "Wilayah mana yang benar-benar kritis tanpa tertipu suhu kering & elevasi, dan berapa pagu APBD/DBHCHT/Dana Desa yang paling hemat?",
    modules: [
      "Peta Kontras 38 Prov (Tmax vs WBGT vs 4 Klaster GMM) + Time-Machine",
      "Matriks Prioritas & Resep Kewenangan Provinsi vs Kab/Kota",
      "Simulator Shift–Shelter–BPU (Reguler vs Diskon 50% & 4 Kanal Dana)",
    ],
    output: "Policy Brief & Draf Surat Edaran / Klausul SMKK (PDF 1 Hlm)",
    cta: "Masuk Workspace Kebijakan",
    icon: TeduhLandmarkIcon,
    tone: "seafoam",
    accentBg: "bg-[#0A8F9D]",
    accentText: "text-[#0A8F9D]",
    badgeVariant: "safe",
  },
  {
    id: "koordinator",
    step: "ROLE 2 · THE MISSING MIDDLE",
    title: "Koordinator Lapangan & Penggerak Ekosistem",
    subtitle: "Skala Kota & Tim (N Kru) · Harian & 12×12 Bulan",
    persona: "Mandor/Petugas SMKK Proyek, Komunitas Ojol/CSR, Gapoktan/PPL, & Kader Pos UKK",
    legalAnchor: "Permen PUPR 10/2021 (SMKK) · Permenkes 100/2015 · SERTAKAN",
    question:
      "Bagaimana menyusun shift & galon air untuk tim hari ini, kapan bulan paling berbahaya, dan bagaimana menyebar panduan WA ke ratusan anggota?",
    modules: [
      "Perencana Shift, Kebutuhan Galon/Oralit Kru (N Orang), & Checklist Apel",
      "Kalender Risiko Musiman 12×12 Permenaker + Toggle Tenda -80% Rad",
      "Studio Broadcast WA (3 Bahasa) + Kartu PNG + Kalkulator BPU Kolektif",
    ],
    output: "Kartu Siaran WA (PNG 1080×1350) & Lembar Toolbox Briefing K3",
    cta: "Masuk Workspace Koordinator",
    icon: TeduhHardHatIcon,
    tone: "canopy",
    accentBg: "bg-[#6B8F3D]",
    accentText: "text-[#55742E]",
    badgeVariant: "canopy",
  },
  {
    id: "pekerja",
    step: "ROLE 3 · TEDUH-CLOCK 3 DETIK",
    title: "Pekerja Informal Luar Ruang",
    subtitle: "Mobile-First GPS · Beban Kognitif Ultra-Rendah",
    persona: "Ojol/Kurir/PKL (300W), Buruh Proyek/Konstruksi (400W), & Petani/Kebun (400W)",
    legalAnchor: "Proteksi Diri Tanpa Kehilangan Nafkah · JKK/JKM BPU",
    question:
      "Di titik GPS saya sekarang aman tidak? Kapan jam terbaik bekerja, apa pertolongan pertama jika pusing, dan bagaimana daftar BPU murah/subsidi?",
    modules: [
      "Kompas Panas 3-Detik (Suhu HP vs WBGT Tubuh) & Saklar Terik ↔ Teduh",
      "Strip Jam Aman Hari Ini (06–17) + 3 Saran Sektor Anti-Penalti Nafkah",
      "Triase Gejala Mandiri 30 Detik (119/112) + Kartu Hak & Dampak Upah BPU",
    ],
    output: "Panduan Aksi Instan, P3K 30 Detik, & Bagikan Status Lokasi ke WA",
    cta: "Buka Mode Pekerja 3-Detik",
    icon: TeduhSunWorkerIcon,
    tone: "mango",
    accentBg: "bg-[#D98A3A]",
    accentText: "text-[#9A5A17]",
    badgeVariant: "caution",
  },
  {
    id: "riset",
    step: "ROLE 4 · LAB SAINS & AUDIT",
    title: "Analis Iklim, Peneliti & Auditor K3",
    subtitle: "Reproducibility Penuh · 0 Data Sintetis",
    persona: "Peneliti KATALIS-HEAT/UGM, Analis BMKG, Pengawas Spesialis K3, & Juri Statistika",
    legalAnchor: "Stull (2011) · Liljegren (2008) · GEV MLE · Validasi n=13.908",
    question:
      "Seberapa sahih fisika WBGT, tren 42 tahun, & return period GEV-nya? Mengapa Papua Pegunungan di-abstain, dan di mana batas bukti hari ini?",
    modules: [
      "Grafik Ilmiah: Live 24 Jam, Tren 42 Thn Mann–Kendall, & GEV Non-Stasioner",
      "Sandbox Interaktif Fisika WBGT Stull–Liljegren (Paritas Python <10⁻⁶ °C)",
      "Audit Quality Gate Elevasi, 11 Claims Register, Kompetitor, & Ekspor CSV/JSON",
    ],
    output: "Bundel Data Reproducibility (CSV 38 Prov & JSON Audit Provinsi)",
    cta: "Buka Lab Sains & Audit",
    icon: TeduhFlaskIcon,
    tone: "magenta",
    accentBg: "bg-[#B8227B]",
    accentText: "text-[#8E165D]",
    badgeVariant: "stop",
  },
];

export function EcosystemHub({
  provinces,
  selectedProv,
  onSelectProvince,
  onSelectRole,
  stickyHeaderSlot,
}: EcosystemHubProps) {
  const reduceMotion = useReducedMotion();
  const ecosystemRef = useRef<HTMLDivElement>(null);
  const roleGridRef = useRef<HTMLDivElement>(null);

  // Scroll-linked parallax layers for the main landing page below the 3D WebGL stage
  const { scrollYProgress: ecoScroll } = useScroll({
    target: ecosystemRef,
    offset: ["start end", "end start"],
  });
  const palmDriftY = useTransform(ecoScroll, [0, 1], [reduceMotion ? 0 : -60, reduceMotion ? 0 : 90]);
  const monsteraDriftY = useTransform(ecoScroll, [0, 1], [reduceMotion ? 0 : 70, reduceMotion ? 0 : -80]);

  const { scrollYProgress: gridScroll } = useScroll({
    target: roleGridRef,
    offset: ["start end", "end start"],
  });
  const leftColY = useTransform(gridScroll, [0, 1], [reduceMotion ? 0 : 18, reduceMotion ? 0 : -18]);
  const rightColY = useTransform(gridScroll, [0, 1], [reduceMotion ? 0 : -14, reduceMotion ? 0 : 16]);

  const scrollToEcosystem = () => {
    const el = document.getElementById("ecosystem-roles");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      {/* 1. 3D Interactive WebGL Depth-Map Parallax Hero (Exclusive to Main Landing Page) */}
      <ForestPassageHero
        selectedProv={selectedProv}
        onSelectRole={onSelectRole}
        onJumpToEcosystem={scrollToEcosystem}
      />

      {/* Sticky 5-Tab Navigation Header docks cleanly right after the 3D stage */}
      {stickyHeaderSlot}

      {/* 2. Parallax Ecosystem Role Hub Canvas */}
      <div
        id="ecosystem-roles"
        ref={ecosystemRef}
        className="relative overflow-hidden bg-tropical-mist scroll-mt-16"
      >
        {/* Subtle Scroll-Linked Botanical Parallax Depth Accents */}
        <motion.div
          aria-hidden
          style={{ y: palmDriftY }}
          className="pointer-events-none absolute -left-20 top-12 hidden lg:block text-[#0A8F9D]/9"
        >
          <TropicalPalmWatermark className="size-80" />
        </motion.div>
        <motion.div
          aria-hidden
          style={{ y: monsteraDriftY }}
          className="pointer-events-none absolute -right-16 top-[42%] hidden lg:block text-[#6B8F3D]/10"
        >
          <TropicalMonsteraWatermark className="size-72" />
        </motion.div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 space-y-12">
          {/* National Verified KPI Strip + Global Context Region Bar */}
          <motion.section
            aria-label="Ringkasan Nasional dan Konteks Wilayah"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="space-y-5"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-1.5 max-w-2xl">
                <TropicalEyebrow>EKOSISTEM 4-PERAN · MODUL EKSKLUSIF TANPA DUPLIKASI</TropicalEyebrow>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#063B4D] sm:text-4xl">
                  Satu Sains <span className="text-[#0A8F9D]">WBGT</span>, Empat Peran{" "}
                  <span className="text-[#6B8F3D]">Sinergi Nyata.</span>
                </h2>
                <p className="text-sm leading-relaxed text-[#466873]">
                  Pilih wilayah fokus lalu masuk ke ruang kerja sesuai peran Anda. Seluruh konteks
                  provinsi, kota, dan skenario kebijakan tetap tersinkron otomatis lintas peran.
                </p>
              </div>

              {/* Active Context Region Pill */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5 rounded-full bg-white/96 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.16)]">
                  <TeduhMapPinIcon className="size-5 shrink-0" />
                  <select
                    aria-label="Pilih Wilayah Konteks Aktif"
                    value={selectedProv}
                    onChange={(e) => onSelectProvince(e.target.value)}
                    className="h-9 bg-transparent text-xs font-semibold text-[#063B4D] outline-none cursor-pointer sm:text-sm"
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
                    onClick={() => onSelectRole("kebijakan")}
                  >
                    <span>Mulai Kebijakan</span>
                    <ArrowRight className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* 4 Verified KPI Tiles */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_KPIS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                    className="flex items-center gap-3.5 rounded-2xl bg-white/95 px-4 py-3.5 backdrop-blur-md ring-1 ring-[#063B4D]/10 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.12)]"
                  >
                    <Avatar className="size-11.5 shrink-0 rounded-2xl after:border-0">
                      <AvatarFallback className={`rounded-2xl ${item.badge}`}>
                        <Icon className="size-7" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div
                        className={`font-display text-2xl font-semibold leading-tight tracking-tight tabular-nums ${item.accent}`}
                      >
                        {item.value}
                      </div>
                      <div className="truncate text-xs font-semibold text-[#063B4D]">{item.label}</div>
                      <div className="truncate text-[10px] text-[#466873]">{item.caption}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* 4-Role Selector Grid with Gentle Opposing Column Scroll Parallax */}
          <div ref={roleGridRef} className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {ROLE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const colY = idx % 2 === 0 ? leftColY : rightColY;
              return (
                <motion.div
                  key={card.id}
                  style={reduceMotion ? undefined : { y: colY }}
                  initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: (idx % 2) * 0.08, ease: EASE_OUT }}
                  className="h-full"
                >
                  <TropicalFreshCard
                    tone={card.tone}
                    motif={
                      card.id === "kebijakan"
                        ? "wave"
                        : card.id === "koordinator"
                          ? "monstera"
                          : "palm"
                    }
                    className="flex h-full flex-col justify-between p-5 transition-shadow duration-300 hover:shadow-[0_18px_40px_-16px_rgba(6,59,77,0.22)] sm:p-6"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-white/95 ring-1 ring-[#063B4D]/12 shadow-xs">
                            <Icon className="size-8.5" />
                          </span>
                          <div>
                            <div
                              className={`font-mono text-[10px] font-bold tracking-wider ${card.accentText}`}
                            >
                              {card.step}
                            </div>
                            <h3 className="font-display text-xl font-semibold leading-snug text-[#063B4D]">
                              {card.title}
                            </h3>
                            <p className="text-[11px] font-medium text-[#466873]">{card.subtitle}</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white/95 p-3.5 ring-1 ring-[#063B4D]/8 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#063B4D]/8 pb-2 text-[11px]">
                          <span className="font-semibold text-[#063B4D]">{card.persona}</span>
                          <Badge variant={card.badgeVariant} className="text-[10px]">
                            {card.legalAnchor}
                          </Badge>
                        </div>

                        <p className="text-xs italic leading-relaxed text-[#254B57]">
                          &ldquo;{card.question}&rdquo;
                        </p>

                        <div className="space-y-1.5 pt-1">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#466873]">
                            Modul Eksklusif di Role Ini:
                          </div>
                          <ul className="space-y-1 text-xs text-[#063B4D]">
                            {card.modules.map((m) => (
                              <li key={m} className="flex items-start gap-2">
                                <span
                                  className={`mt-1.5 size-1.5 shrink-0 rounded-full ${card.accentBg}`}
                                />
                                <span>{m}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#063B4D]/8 pt-3.5">
                      <div className="text-[11px] text-[#254B57]">
                        <span className="font-semibold text-[#063B4D]">Output Aksi: </span>
                        {card.output}
                      </div>
                      <Button
                        size="sm"
                        variant={
                          card.id === "koordinator"
                            ? "canopy"
                            : card.id === "riset"
                              ? "destructive"
                              : "default"
                        }
                        onClick={() => onSelectRole(card.id)}
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="size-3.5" />
                      </Button>
                    </div>
                  </TropicalFreshCard>
                </motion.div>
              );
            })}
          </div>

          {/* Closed-Loop Stakeholder Synergy Architecture Strip */}
          <motion.section
            aria-label="Sinergi Ekosistem Tertutup Teduh"
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-[#063B4D]/10 shadow-[0_10px_28px_-16px_rgba(6,59,77,0.16)] sm:p-7"
          >
            <TropicalPalmWatermark className="absolute -right-8 -top-8 size-52 text-[#0A8F9D]/8" />
            <div className="relative space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0A8F9D]">
                    <TeduhCycleIcon className="size-4.5" />
                    <span>Closed-Loop Protection Cycle · Sinergi Hulu ke Hilir</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#063B4D]">
                    Bagaimana Keempat Peran Saling Mengunci?
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <Badge variant="safe">Alur Solid = Aktif Hari Ini di Web App</Badge>
                  <Badge variant="caution">Umpan Balik = Arsitektur Pilot Sleman–UGM</Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                {[
                  {
                    step: "1 · BUKTIKAN",
                    from: "Lab Sains & BMKG",
                    to: "→ Pemda & BPJS TK",
                    desc: "Validasi fisika WBGT (r=0,981), klaster GMM, & Quality Gate Papua Pegunungan agar dana tidak salah sasaran.",
                    accent: "border-[#B8227B]/30 bg-[#FDF2F8]/60",
                    tagColor: "text-[#8E165D]",
                  },
                  {
                    step: "2 · ALOKASIKAN",
                    from: "Pemda Prov & Kab/Kota",
                    to: "→ Koordinator Lapangan",
                    desc: "Terbitkan SE Permenaker 5/2018, klausul RAB SMKK proyek, & kuota subsidi BPU (APBD/DBHCHT/Dana Desa).",
                    accent: "border-[#0A8F9D]/30 bg-[#EDF8F7]/70",
                    tagColor: "text-[#0A8F9D]",
                  },
                  {
                    step: "3 · OPERASIONALKAN",
                    from: "Mandor · Komunitas · Pos UKK",
                    to: "→ Pekerja Informal",
                    desc: "Terjemahkan aturan jadi shift 12×12, galon air & tenda kru, kartu WA 3 bahasa, dan daftar kolektif SERTAKAN.",
                    accent: "border-[#6B8F3D]/30 bg-[#F3F8EC]/70",
                    tagColor: "text-[#55742E]",
                  },
                  {
                    step: "4 · LINDUNGI & UMPAN BALIK",
                    from: "Pekerja Informal",
                    to: "⇢ Pos UKK · Pemda · BMKG",
                    desc: "Aksi 3-detik & P3K 119/112; di fase pilot, laporan gejala & titik panas mengkalibrasi ulang shelter & grid UHI.",
                    accent: "border-dashed border-[#D98A3A]/50 bg-[#FDF7EE]/70",
                    tagColor: "text-[#9A5A17]",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_OUT }}
                    className={`rounded-2xl border p-4 space-y-2 ${item.accent}`}
                  >
                    <div
                      className={`font-mono text-[10px] font-bold tracking-wider ${item.tagColor}`}
                    >
                      {item.step}
                    </div>
                    <div className="font-display text-sm font-semibold text-[#063B4D]">
                      {item.from}
                      <span className="block text-xs font-medium text-[#466873]">{item.to}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#254B57]">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Official Sources Trust Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/90 px-5 py-3.5 ring-1 ring-[#063B4D]/8">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#466873]">
              LANDASAN DATA &amp; REGULASI RESMI
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-semibold text-[#063B4D]/75">
              {TRUST_SOURCES.map((src) => (
                <span key={src} className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[#4CC6C3]" />
                  {src}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
