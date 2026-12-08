import {
  ArrowRight,
  Flame,
  FlaskConical,
  HardHat,
  Landmark,
  MapPin,
  RefreshCcw,
  ShieldCheck,
  SunMedium,
  Umbrella,
  Wallet,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TropicalEyebrow,
  TropicalFreshCard,
  TropicalPalmWatermark,
} from "@/components/ui/tropical-brand";
import type { ProvinceRecord, TeduhRole } from "@/types/teduh";

interface EcosystemHubProps {
  provinces: ProvinceRecord[];
  selectedProv: string;
  onSelectProvince: (prov: string) => void;
  onSelectRole: (role: Exclude<TeduhRole, "hub">) => void;
}

const HERO_KPIS = [
  {
    icon: Flame,
    value: "96,8%",
    label: "Hari Termometer Menipu",
    caption: "WBGT >27,5°C saat Tmax ≤33°C",
    accent: "text-[#C65A4B]",
    badge: "bg-[#F6B7B4]/45 text-[#C65A4B]",
  },
  {
    icon: Wallet,
    value: "Rp 201,8 T",
    label: "Erosi Upah Informal / Thn",
    caption: "Rentang Rp 98,2–335,9 T · FEB UGM",
    accent: "text-[#B8227B]",
    badge: "bg-[#B8227B]/12 text-[#B8227B]",
  },
  {
    icon: Umbrella,
    value: "-82,4%",
    label: "Reduksi Shift + Shelter",
    caption: "DIY/UGM: -93,8% jam bahaya 2024",
    accent: "text-[#0A8F9D]",
    badge: "bg-[#A6E3E0]/50 text-[#0A8F9D]",
  },
  {
    icon: ShieldCheck,
    value: "Rp 16.800",
    label: "Subsidi BPJS TK BPU / Bln",
    caption: "Atau Rp 8.400/bln (diskon 50% ojol)",
    accent: "text-[#55742E]",
    badge: "bg-[#6B8F3D]/16 text-[#55742E]",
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
  icon: typeof Landmark;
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
    icon: Landmark,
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
    icon: HardHat,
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
    icon: SunMedium,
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
    icon: FlaskConical,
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
}: EcosystemHubProps) {
  return (
    <div>
      {/* Compact Editorial Tropical Hero */}
      <section
        aria-label="Beranda Ekosistem Teduh"
        className="relative overflow-hidden border-b border-[#063B4D]/8 bg-[#F7FAF9]"
      >
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/assets/tropical/hero-tropical.webp"
            alt="Pemandangan udara kanopi palem tropis Indonesia bertemu pantai pasir putih dan laguna toska"
            className="h-full w-full object-cover object-[72%_center] sm:object-right opacity-92"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, #F7FAF9 0%, #F7FAF9 36%, rgba(247,250,249,0.94) 52%, rgba(247,250,249,0.5) 68%, rgba(6,59,77,0.18) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24"
            style={{
              background:
                "linear-gradient(180deg, rgba(247,250,249,0) 0%, rgba(247,250,249,0.9) 78%, #F7FAF9 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-11">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <TropicalEyebrow>
                EKOSISTEM 4-PERAN ADAPTASI STRES PANAS · 38 PROVINSI INDONESIA
              </TropicalEyebrow>

              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#063B4D] sm:text-5xl lg:text-[54px]">
                Satu Sains <span className="text-[#0A8F9D]">WBGT</span>,
                <br />
                Empat Peran <span className="text-[#6B8F3D]">Sinergi Nyata.</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#365964] sm:text-base">
                Di iklim lembap tropis, <strong className="text-[#063B4D]">96,8% hari bahaya WBGT</strong>{" "}
                luput dari termometer biasa (&le;33°C). Teduh menghubungkan{" "}
                <strong className="text-[#063B4D]">Lab Sains</strong>,{" "}
                <strong className="text-[#063B4D]">Kebijakan Pemda</strong>,{" "}
                <strong className="text-[#063B4D]">Koordinator Lapangan</strong>, hingga{" "}
                <strong className="text-[#063B4D]">Pekerja Informal</strong> dalam satu alur
                perlindungan tanpa login dan 0 data sintetis.
              </p>

              {/* Active Region Picker + Quick Role Jump */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.18)] max-w-md">
                  <MapPin className="size-4 shrink-0 text-[#0A8F9D]" />
                  <select
                    aria-label="Pilih Wilayah Konteks Aktif"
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
                    onClick={() => onSelectRole("kebijakan")}
                  >
                    <span>Mulai Kebijakan</span>
                    <ArrowRight className="size-3.5" />
                  </Button>
                </div>

                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 bg-white/92 backdrop-blur-xs"
                  onClick={() => onSelectRole("pekerja")}
                >
                  <SunMedium className="size-4 text-[#D98A3A]" />
                  <span>Cek 3-Detik Pekerja</span>
                </Button>
              </div>
            </div>

            {/* Right: Floating Ecosystem Context Card */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-md rounded-3xl bg-white/92 p-5 backdrop-blur-md ring-1 ring-white/90 shadow-[0_18px_40px_-16px_rgba(6,59,77,0.28)] space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A8F9D]">
                    Alur Sinergi Lintas-Peran
                  </span>
                  <Badge variant="safe" className="font-mono text-[10px]">
                    Konteks: {selectedProv}
                  </Badge>
                </div>

                <ol className="space-y-2 text-xs">
                  {(
                    [
                      ["riset", "01", "Lab Sains & Audit", "Validasi WBGT, GEV 42 thn, & Quality Gate Elevasi", "#B8227B"],
                      ["kebijakan", "02", "Pembuat Kebijakan", "Peta 38 Prov, SE Permenaker, & Subsidi BPU APBD", "#0A8F9D"],
                      ["koordinator", "03", "Koordinator Lapangan", "Shift 12×12, Galon Air Kru, Kartu WA, & SERTAKAN", "#6B8F3D"],
                      ["pekerja", "04", "Pekerja Informal", "Status 3-Detik GPS, Triase P3K, & Akses BPU", "#D98A3A"],
                    ] as const
                  ).map(([roleId, num, label, desc, color]) => (
                    <li key={roleId}>
                      <button
                        type="button"
                        onClick={() => onSelectRole(roleId)}
                        className="group flex w-full items-center gap-3 rounded-2xl bg-[#F7FAF9] p-2.5 text-left ring-1 ring-[#063B4D]/8 transition-all hover:bg-white hover:ring-[#0A8F9D]/30 cursor-pointer"
                      >
                        <span
                          className="flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold text-white"
                          style={{ backgroundColor: color }}
                        >
                          {num}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-xs font-semibold text-[#063B4D] group-hover:text-[#0A8F9D]">
                            {label}
                          </div>
                          <div className="truncate text-[11px] text-[#466873]">{desc}</div>
                        </div>
                        <ArrowRight className="size-3.5 shrink-0 text-[#466873] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0A8F9D]" />
                      </button>
                    </li>
                  ))}
                </ol>

                <p className="border-t border-[#063B4D]/8 pt-2.5 text-[11px] leading-relaxed text-[#466873]">
                  Seluruh pilihan wilayah &amp; skenario tetap sinkron saat Anda berpindah peran.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Verified KPI Tiles */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_KPIS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/94 px-4 py-3.5 backdrop-blur-md ring-1 ring-[#063B4D]/10 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.12)]"
                >
                  <Avatar className="size-10.5 shrink-0 rounded-xl after:border-0">
                    <AvatarFallback className={`rounded-xl ${item.badge}`}>
                      <Icon className="size-5" />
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Role Selection & Closed-Loop Synergy Canvas */}
      <div className="bg-tropical-mist">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-10">
          {/* Section Header */}
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1.5 max-w-2xl">
              <TropicalEyebrow>PILIH PERAN ANDA · MODUL EKSKLUSIF TANPA DUPLIKASI</TropicalEyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#063B4D] sm:text-4xl">
                Empat Ruang Kerja, Satu Misi Proteksi Pekerja
              </h2>
              <p className="text-sm leading-relaxed text-[#466873]">
                Setiap peran dirancang sesuai mandat hukum Indonesia (UU 23/2014, Permenaker 5/2018,
                Permen PUPR 10/2021 SMKK, Permenkes 100/2015 Pos UKK) serta prinsip pengurangan
                beban kognitif di bawah stres panas.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#466873]">
              <Badge variant="outline" className="font-mono">
                Wilayah aktif: {selectedProv}
              </Badge>
            </div>
          </div>

          {/* 4-Role Selector Grid */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {ROLE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <TropicalFreshCard
                  key={card.id}
                  tone={card.tone}
                  motif={card.id === "kebijakan" ? "wave" : card.id === "koordinator" ? "monstera" : "palm"}
                  className="flex flex-col justify-between p-5 sm:p-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs ${card.accentBg}`}
                        >
                          <Icon className="size-5.5" />
                        </span>
                        <div>
                          <div className={`font-mono text-[10px] font-bold tracking-wider ${card.accentText}`}>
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
              );
            })}
          </div>

          {/* Closed-Loop Stakeholder Synergy Architecture Strip */}
          <section
            aria-label="Sinergi Ekosistem Tertutup Teduh"
            className="relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-[#063B4D]/10 shadow-[0_10px_28px_-16px_rgba(6,59,77,0.16)] sm:p-7"
          >
            <TropicalPalmWatermark className="absolute -right-8 -top-8 size-52 text-[#0A8F9D]/8" />
            <div className="relative space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A8F9D]">
                    <RefreshCcw className="size-3.5" />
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
                ].map((item) => (
                  <div
                    key={item.step}
                    className={`rounded-2xl border p-4 space-y-2 ${item.accent}`}
                  >
                    <div className={`font-mono text-[10px] font-bold tracking-wider ${item.tagColor}`}>
                      {item.step}
                    </div>
                    <div className="font-display text-sm font-semibold text-[#063B4D]">
                      {item.from}
                      <span className="block text-xs font-medium text-[#466873]">{item.to}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#254B57]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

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
