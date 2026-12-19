import { lazy, Suspense, useMemo } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  Compass,
  FlaskConical,
  HeartPulse,
  Info,
  Map,
  ShieldCheck,
  Stethoscope,
  TrendingDown,
  Users,
} from "lucide-react";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { MetricTile } from "@/components/metric-tile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import type { PeranId, TemuTB } from "@/types/temu";

const LazyEChartBox = lazy(() =>
  import("@/components/echart-box").then((m) => ({ default: m.EChartBox })),
);

interface BerandaViewProps {
  data: TemuTB;
  onSelectPeran: (peran: PeranId, modul?: string) => void;
  onOpenTentangData: () => void;
  onStartTour: () => void;
}

const TEMU_STEPS = [
  {
    huruf: "T",
    judul: "Telusuri",
    sub: "Petakan 38 provinsi",
    desc: "Bedakan celah penemuan (22 prov) vs celah pelaporan (8 prov), dan temukan paradoks wilayah kaya namun rendah TC.",
    peran: "dinkes" as PeranId,
    modul: "petakan",
  },
  {
    huruf: "E",
    judul: "Evaluasi",
    sub: "Prioritaskan berbasis Bayes",
    desc: "Pisahkan kab/kota yang benar-benar tertinggal (7 kab Jateng P(TC<70%) ≥ 0,9) dari artefak rujukan kota >100%.",
    peran: "dinkes" as PeranId,
    modul: "prioritaskan",
  },
  {
    huruf: "M",
    judul: "Mobilisasi",
    sub: "Jadwalkan & Baca CAD",
    desc: "Kirim unit rontgen keliling lewat optimasi greedy (2,4× kasus vs proporsional) dan triase cepat dengan CAD lokal.",
    peran: "dinkes" as PeranId,
    modul: "jadwalkan",
  },
  {
    huruf: "U",
    judul: "Ukur",
    sub: "Lacak, Lapor & Audit",
    desc: "Tutup kebocoran tindak lanjut TCM/OAT, jembatan pelaporan swasta–SITB, dan audit semua klaim secara terbuka.",
    peran: "lapangan" as PeranId,
    modul: "lacak",
  },
];

/**
 * Kartu mikro proporsi 4-dari-5 kasus TB (tercatat vs terungkap pancaran rontgen)
 * dipadukan dengan visual 3D paru kaca-koral pada Hero (Design Brief 2.0).
 */
function ProporsiSiluetMini() {
  return (
    <div
      className="relative overflow-hidden rounded-[20px] border border-[#E3D0CA] bg-[#FFFDFC]/96 p-3.5 shadow-[0_12px_30px_-14px_rgba(90,49,55,0.22)] backdrop-blur-sm"
      aria-label="Ilustrasi 4 dari 5 kasus TB tercatat dan 1 kasus tak terhitung yang terungkap oleh pancaran pemindai rontgen"
    >
      <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-medium text-[#6B484E]">
        <span>Proporsi 2024: ~4 dari 5 tercatat · ~1 tak terhitung</span>
        <LabelAsal label="HASIL HITUNG TIM" sumber="WHO GTB 2024 (839.018 / 1.080.000)" seksi="Seksi 2" compact />
      </div>

      <div className="relative mt-2.5 flex items-end justify-around py-2">
        {[0, 1, 2, 3, 4].map((idx) => {
          const isMissing = idx === 4;
          return (
            <div key={idx} className="relative flex flex-col items-center gap-1">
              <svg
                viewBox="0 0 48 86"
                width="40"
                height="72"
                className="h-16 w-9 sm:h-18 sm:w-10"
                aria-hidden="true"
              >
                {isMissing ? (
                  <>
                    <circle
                      cx="24"
                      cy="16"
                      r="9.5"
                      fill="#C94D54"
                      fillOpacity="0.18"
                      stroke="#C94D54"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M9 78 C9 52 14 34 24 34 C34 34 39 52 39 78 Z"
                      fill="#C94D54"
                      fillOpacity="0.15"
                      stroke="#C94D54"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <g className="temu-reveal-figure">
                      <circle cx="24" cy="16" r="9.5" fill="#286B5A" fillOpacity="0.92" />
                      <path d="M9 78 C9 52 14 34 24 34 C34 34 39 52 39 78 Z" fill="#286B5A" fillOpacity="0.92" />
                    </g>
                  </>
                ) : (
                  <>
                    <circle cx="24" cy="16" r="9.5" fill="#5A3137" />
                    <path d="M9 78 C9 52 14 34 24 34 C34 34 39 52 39 78 Z" fill="#5A3137" />
                  </>
                )}
              </svg>
              <span
                className={`font-mono text-[10px] font-semibold ${
                  isMissing ? "text-[#1D5245]" : "text-[#6B484E]"
                }`}
              >
                {isMissing ? "Ditemukan" : "Tercatat"}
              </span>
            </div>
          );
        })}

        {/* Pancaran koral pemindai rontgen (1x saat muat, nonaktif bila prefers-reduced-motion) */}
        <div
          aria-hidden="true"
          className="temu-scan-beam pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-[#E16F6E]/40 to-transparent"
        />
      </div>

      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE2DD] pt-2 text-[11px] text-[#6B484E]">
        <span>
          Akumulasi 2015–2024:{" "}
          <AngkaBerlabel
            nilai="3.797.628 kasus"
            label="HASIL HITUNG TIM"
            sumber="WHO GTB 2015–2024"
            seksi="Seksi 2"
            klaimId="K-05"
          />
        </span>
        <span className="text-[10.5px]">Siluet netral · Tanpa foto pasien</span>
      </div>
    </div>
  );
}

export function BerandaView({
  data,
  onSelectPeran,
  onOpenTentangData,
  onStartTour,
}: BerandaViewProps) {
  const { kpi, tambahan, who_seri, proyeksi } = data.nasional;
  const projInc = proyeksi.find((p) => p.indikator === "Insidensi");

  const trendOption = useMemo(() => {
    const hist = who_seri.filter((w) => w.tahun >= 2015);
    const yearsAll = [...hist.map((h) => h.tahun), ...(projInc?.tahun ?? [])];
    const histVals = [...hist.map((h) => h.inc_100k), ...(projInc?.tahun.map(() => null) ?? [])];
    const fcVals = [
      ...hist.slice(0, -1).map(() => null),
      hist[hist.length - 1]?.inc_100k ?? null,
      ...(projInc?.fc ?? []),
    ];
    const lastVal = hist[hist.length - 1]?.inc_100k ?? 382;
    const reqRate = projInc?.laju_dibutuhkan ?? -0.256;
    const targetPath = [
      ...hist.slice(0, -1).map(() => null),
      lastVal,
      ...(projInc?.tahun.map((_, i) => Number((lastVal * Math.pow(1 + reqRate, i + 1)).toFixed(1))) ?? []),
    ];

    return {
      grid: { top: 26, right: 20, bottom: 26, left: 46 },
      tooltip: {
        trigger: "axis",
        valueFormatter: (v: unknown) => (v == null ? "—" : `${v} / 100k`),
      },
      legend: { top: 0, right: 0, itemWidth: 14, itemHeight: 8 },
      xAxis: { type: "category", data: yearsAll },
      yAxis: { type: "value", name: "/100k", min: 0, max: 460 },
      series: [
        {
          name: "Estimasi WHO [DATA RESMI]",
          type: "line",
          data: histVals,
          symbolSize: 5,
          lineStyle: { width: 2.6, color: TEMU_COLORS.oxbloodDeep },
          itemStyle: { color: TEMU_COLORS.oxbloodDeep },
        },
        {
          name: "Proyeksi tren [SIMULASI]",
          type: "line",
          data: fcVals,
          symbolSize: 5,
          lineStyle: { width: 2.3, type: "dashed", color: TEMU_COLORS.coral },
          itemStyle: { color: TEMU_COLORS.coral },
        },
        {
          name: "Jalur target Perpres (−25,6%/th)",
          type: "line",
          data: targetPath,
          symbolSize: 5,
          lineStyle: { width: 2.4, color: TEMU_COLORS.sage },
          itemStyle: { color: TEMU_COLORS.sage },
          markPoint: {
            symbolSize: 38,
            data: [{ coord: [yearsAll.length - 1, projInc?.target ?? 65], value: "65" }],
            itemStyle: { color: TEMU_COLORS.sage },
            label: { color: "#fff", fontSize: 10, fontWeight: "bold" },
          },
        },
      ],
    };
  }, [who_seri, projInc]);

  const scrollToKpi = () => {
    const el = document.getElementById("kpi-nasional-heading");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-11 pb-14">
      {/* B-1: Hero Editorial Mengambang (Faithful Pastel Blush Card + 3D Pop-Out Lungs + Asymmetric Action Row) */}
      <section aria-label="Ringkasan utama TEMU-TB" className="pt-2 sm:pt-7">
        <div className="relative">
          {/* Lencana mikro sudut kanan atas khas referensi (#964042) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 right-5 z-20 hidden size-12 items-center justify-center rounded-2xl bg-[#964042] text-white shadow-[0_12px_24px_-8px_rgba(150,64,66,0.55)] ring-4 ring-[#F4E9E5] sm:flex"
          >
            <ShieldCheck className="size-6 stroke-[2]" />
          </div>

          {/* Kartu Hero Blush -> Coral -> Dusty Rose */}
          <div className="hero-blush-card relative rounded-[28px] sm:rounded-[36px] px-5 py-6 sm:px-9 sm:py-8 lg:py-9">
            {/* Tekstur dot watermark super halus di dalam bingkai */}
            <div
              aria-hidden="true"
              className="hero-blush-watermark pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] sm:rounded-[36px]"
            />

            <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12 lg:gap-6">
              {/* Kolom Kiri: Nested Split-Pill + Chunky Display Headline + Narasi + Proporsi 4-dari-5 */}
              <div className="space-y-4 lg:col-span-7">
                {/* Nested Split-Pill Eyebrow khas referensi ([TEMU·TB] KIS ANAVA #21 UGM) */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F2E8E2] p-1 pr-3.5 shadow-xs">
                    <span className="rounded-full bg-[#975356] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide text-white">
                      TEMU·TB
                    </span>
                    <span className="font-display text-xs font-semibold text-[#3B1B22]">
                      KIS ANAVA #21 UGM
                    </span>
                  </div>
                  <div className="rounded-full bg-[#FFFDFC]/90 px-1 py-0.5 shadow-xs">
                    <LabelAsal
                      label="HASIL HITUNG TIM"
                      sumber="WHO GTB 2024 & BPS 2025"
                      seksi="Seksi 2 & 3"
                      compact
                    />
                  </div>
                </div>

                {/* Judul Chunky Geometric Deep Oxblood (#3B1B22 — kontras 9.01:1 AAA di atas Blush!) */}
                <h1 className="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#3B1B22] sm:text-5xl lg:text-[3.35rem]">
                  Yang Tak Terhitung Menjadi Terlihat.
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-[#3B1B22] sm:text-base sm:leading-relaxed">
                  Setiap tahun,{" "}
                  <strong className="font-bold text-[#3B1B22] underline decoration-[#964848]/45 decoration-2 underline-offset-4">
                    ±241 ribu orang dengan TB tidak tercatat
                  </strong>
                  . Hanya{" "}
                  <span className="inline-flex items-center rounded-full bg-[#FFFDFC]/92 px-2 py-0.5 shadow-2xs">
                    <AngkaBerlabel
                      nilai={`${tambahan.provinsi_tc90_2025.v} dari 38 provinsi`}
                      label={tambahan.provinsi_tc90_2025.label}
                      sumber={tambahan.provinsi_tc90_2025.sumber}
                      seksi={tambahan.provinsi_tc90_2025.seksi}
                      klaimId={tambahan.provinsi_tc90_2025.klaim_id}
                    />
                  </span>{" "}
                  mencapai target <abbr title="Treatment Coverage — cakupan penemuan dan pengobatan TB">TC</abbr> 90%.
                  Temukan mereka di tempat yang tepat.
                </p>

                {/* Kartu mikro proporsi 4-dari-5 */}
                <div className="max-w-xl pt-0.5">
                  <ProporsiSiluetMini />
                </div>
              </div>

              {/* Kolom Kanan: Aset 3D Paru-Paru Kaca-Koral + Stetoskop Pop-Out menembus bingkai atas & bawah! */}
              <div className="relative flex items-center justify-center lg:col-span-5">
                <div className="relative flex items-center justify-center lg:-my-24">
                  <picture>
                    <source srcSet="/brand/hero-lungs-3d.webp" type="image/webp" />
                    <img
                      src="/brand/hero-lungs-3d.png"
                      alt="Ilustrasi 3D paru-paru kaca transparan dengan bronkus koral dan stetoskop medis"
                      width={628}
                      height={769}
                      fetchPriority="high"
                      className="temu-lung-breathe h-auto w-[230px] sm:w-[300px] lg:w-[440px] xl:w-[468px] max-w-full lg:max-w-none object-contain drop-shadow-[0_26px_38px_rgba(90,49,55,0.3)] select-none"
                    />
                  </picture>
                </div>
              </div>
            </div>
          </div>

          {/* Baris Aksi Asimetris di bawah Kartu Hero (khas referensi: [↘] Outline Square + Kapsul Wine CTA) */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={scrollToKpi}
                aria-label="Gulir ke Potret Nasional TB Indonesia"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#5A3137]/50 bg-[#FFFDFC]/90 text-[#3B1B22] transition-[transform,background-color] duration-150 hover:bg-[#EFE2DD] active:scale-[0.96] cursor-pointer"
              >
                <ArrowDownRight className="size-5" aria-hidden="true" />
              </button>

              <Button type="button" size="lg" onClick={() => onSelectPeran("dinkes", "petakan")}>
                <Map className="size-4" aria-hidden="true" />
                <span>Mulai sebagai Dinkes</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => onSelectPeran("lapangan", "baca")}
              >
                <Stethoscope className="size-4 text-[#964848]" aria-hidden="true" />
                <span>Coba Lapangan (CAD)</span>
              </Button>

              <Button type="button" variant="secondary" size="lg" onClick={onStartTour}>
                <Compass className="size-4 text-[#964848]" aria-hidden="true" />
                <span>Tur 2 menit</span>
              </Button>
            </div>

            {/* Pesan kesembuhan editorial dalam kapsul Wine hangat (persis CTA bawah referensi) */}
            <div className="hidden xl:inline-flex items-center gap-2 rounded-2xl bg-[#964848] px-4 py-2.5 text-xs font-medium text-white shadow-[0_10px_22px_-10px_rgba(150,72,72,0.5)]">
              <span>Bila ditemukan &amp; diobati tepat waktu, TB dapat disembuhkan.</span>
            </div>
          </div>
        </div>
      </section>

      {/* B-2: Empat KPI Nasional Bertanda Label */}
      <section aria-labelledby="kpi-nasional-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="split-accent-bar mb-2.5 w-20" aria-hidden="true" />
            <h2 id="kpi-nasional-heading" className="font-display text-2xl font-extrabold tracking-tight text-[#3B1B22]">
              Potret Nasional TB Indonesia
            </h2>
            <p className="mt-0.5 text-xs text-[#6B484E]">
              Klik chip label asal di tiap kartu untuk melihat sumber dan seksi notebook.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile
            large
            icon={Users}
            tone="neutral"
            judul="Estimasi insidensi 2024"
            nilai={fmtInt(kpi.estimasi_2024.v)}
            rentang={`${fmtInt(kpi.estimasi_2024.lo ?? 0)} – ${fmtInt(kpi.estimasi_2024.hi ?? 0)}`}
            keterangan="Perkiraan total kasus baru TB di Indonesia."
            label={kpi.estimasi_2024.label}
            sumber={kpi.estimasi_2024.sumber}
            seksi={kpi.estimasi_2024.seksi}
            klaimId={kpi.estimasi_2024.klaim_id}
          />
          <MetricTile
            large
            icon={ShieldCheck}
            tone="canopy"
            judul="Kasus ternotifikasi 2024"
            nilai={fmtInt(kpi.notifikasi_2024.v)}
            rentang={`Celah tak tercatat: ${fmtInt(kpi.celah_2024.v)} (${fmtInt(kpi.celah_2024.lo ?? 0)}–${fmtInt(kpi.celah_2024.hi ?? 0)})`}
            keterangan="Tercatat resmi di sistem surveilans nasional."
            label={kpi.notifikasi_2024.label}
            sumber={kpi.notifikasi_2024.sumber}
            seksi={kpi.notifikasi_2024.seksi}
            klaimId={kpi.notifikasi_2024.klaim_id}
          />
          <MetricTile
            large
            icon={Activity}
            tone="caution"
            judul="Treatment Coverage (TC) 2025"
            nilai={`${kpi.tc_2025.v}%`}
            rentang={`Hanya ${tambahan.provinsi_tc90_2025.v}/38 provinsi ≥ 90%`}
            keterangan="Terendah: Papua Pegunungan (41%). Kep. Riau IPM 80,5 namun TC 50%."
            label={kpi.tc_2025.label}
            sumber={kpi.tc_2025.sumber}
            seksi={kpi.tc_2025.seksi}
            klaimId={kpi.tc_2025.klaim_id}
          />
          <MetricTile
            large
            icon={HeartPulse}
            tone="danger"
            judul="Kematian TB 2024"
            nilai={fmtInt(kpi.kematian_2024.v)}
            rentang={`${fmtInt(kpi.kematian_2024.lo ?? 0)} – ${fmtInt(kpi.kematian_2024.hi ?? 0)}`}
            keterangan="Setara ±345 jiwa meninggal setiap hari akibat TB."
            label={kpi.kematian_2024.label}
            sumber={kpi.kematian_2024.sumber}
            seksi={kpi.kematian_2024.seksi}
            klaimId={kpi.kematian_2024.klaim_id}
          />
        </div>
      </section>

      {/* B-4: Strip "Jalan ke 2030" */}
      <section aria-labelledby="jalan-2030-heading">
        <Card className="border-[#E3D0CA] bg-[#FFFDFC]">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-8 items-center justify-center rounded-xl bg-[#FEF3F3] text-[#84363C] ring-1 ring-[#C94D54]/25">
                  <TrendingDown className="size-4.5" aria-hidden="true" />
                </span>
                <CardTitle id="jalan-2030-heading" className="font-display text-lg font-bold text-[#3B1B22]">
                  Jalan ke Eliminasi 2030: Butuh −25,6%/tahun, Tren Historis Masih +1,8%/tahun
                </CardTitle>
              </div>
              <LabelAsal label="SIMULASI" sumber="Holt damped trend vs Perpres 67/2021" seksi="Seksi 15" klaimId="K-21" />
            </div>
            <CardDescription className="text-xs text-[#6B484E]">
              Bila tren berlanjut, insidensi 2030 diproyeksikan{" "}
              <AngkaBerlabel
                nilai={`${fmtInt(tambahan.insidensi_2030_proj.v)}/100k`}
                label={tambahan.insidensi_2030_proj.label}
                sumber={tambahan.insidensi_2030_proj.sumber}
                seksi="Seksi 15"
                klaimId="K-21"
              />{" "}
              (P5–P95: {fmtInt(tambahan.insidensi_2030_proj.lo ?? 0)}–{fmtInt(tambahan.insidensi_2030_proj.hi ?? 0)})
              jauh di atas target Perpres 67/2021 sebesar 65/100k.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid items-center gap-5 pt-2 lg:grid-cols-12">
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              <MetricTile
                judul="Laju penurunan dibutuhkan (2024–2030)"
                nilai={`${fmtDec(tambahan.laju_dibutuhkan_insidensi.v, 1)}%/th`}
                keterangan="Untuk mencapai target insidensi 65/100.000 pada 2030."
                label={tambahan.laju_dibutuhkan_insidensi.label}
                sumber={tambahan.laju_dibutuhkan_insidensi.sumber}
                seksi="Seksi 15"
                klaimId="K-22"
                tone="danger"
              />
              <MetricTile
                judul="Laju historis (2015–2024)"
                nilai={`+${fmtDec(tambahan.laju_historis_insidensi.v, 1)}%/th`}
                keterangan={`Dengan laju nasional, hanya ${tambahan.provinsi_tc90_2030_nas.v}/38 provinsi capai TC 90% pada 2030.`}
                label={tambahan.laju_historis_insidensi.label}
                sumber={tambahan.laju_historis_insidensi.sumber}
                seksi="Seksi 15"
                klaimId="K-22"
                tone="caution"
              />
            </div>
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="flex h-[230px] items-center justify-center rounded-2xl bg-[#F4E9E5] text-xs text-[#6B484E]">
                    Memuat grafik tren 2030...
                  </div>
                }
              >
                <LazyEChartBox
                  height={230}
                  option={trendOption}
                  ariaLabel="Grafik tren insidensi TB Indonesia 2015–2024 dan proyeksi 2025–2030 sebesar 365 per 100 ribu dibanding target Perpres 65 per 100 ribu"
                  tableHeaders={["Tahun", "Insidensi (/100k)", "Keterangan"]}
                  tableRows={[
                    ...who_seri
                      .filter((w) => w.tahun >= 2020)
                      .map((w) => [w.tahun, w.inc_100k, "Estimasi WHO [DATA RESMI]"]),
                    ...(projInc?.tahun.map((yr, i) => [yr, projInc.fc[i], "Proyeksi tren [SIMULASI]"]) ?? []),
                  ]}
                />
              </Suspense>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* B-3: Kartu Tiga Peran */}
      <section aria-labelledby="pilih-peran-heading" className="space-y-4">
        <div>
          <div className="split-accent-bar mb-2.5 w-20" aria-hidden="true" />
          <h2 id="pilih-peran-heading" className="font-display text-2xl font-extrabold tracking-tight text-[#3B1B22]">
            Pilih Peran Kerja (Tanpa Login)
          </h2>
          <p className="mt-0.5 text-xs text-[#6B484E]">
            Setiap peran menjawab satu keputusan nyata — dari peta provinsi hingga triase rontgen di unit keliling.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="warm-surface-interactive flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#FCEAEB] text-[#84363C] ring-1 ring-[#964848]/22">
                  <Map className="size-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-[#EFE2DD] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5A3137]">
                  4 modul
                </span>
              </div>
              <CardTitle className="mt-3 font-display text-lg font-bold text-[#3B1B22]">
                Dinkes · Pengambil Keputusan
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed text-[#6B484E]">
                &ldquo;Saat anggaran skrining aktif terbatas, ke mana unit rontgen dikirim agar kasus per rupiah maksimal?&rdquo;
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["Petakan", "Prioritaskan", "Jadwalkan", "Lapor"].map((m) => (
                  <span key={m} className="rounded-full bg-[#F4E9E5] px-2.5 py-0.5 font-medium text-[#3B1B22]">
                    {m}
                  </span>
                ))}
              </div>
              <Button className="w-full" onClick={() => onSelectPeran("dinkes", "petakan")}>
                <span>Masuk ke Dinkes</span>
                <ArrowRight className="size-4" />
              </Button>
            </CardContent>
          </Card>

          <Card className="warm-surface-interactive flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#EBF5F1] text-[#1D5245] ring-1 ring-[#286B5A]/24">
                  <Stethoscope className="size-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-[#EFE2DD] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5A3137]">
                  2 modul · AI lokal
                </span>
              </div>
              <CardTitle className="mt-3 font-display text-lg font-bold text-[#3B1B22]">
                Lapangan · Puskesmas, Radiografer &amp; Kader
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed text-[#6B484E]">
                &ldquo;Saat skrining berlangsung, siapa yang harus dites TCM hari ini, dan siapa yang tertunda tindak lanjut?&rdquo;
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["Baca (CAD ONNX)", "Lacak (Kaskade & Kader)"].map((m) => (
                  <span key={m} className="rounded-full bg-[#F4E9E5] px-2.5 py-0.5 font-medium text-[#3B1B22]">
                    {m}
                  </span>
                ))}
              </div>
              <Button className="w-full" variant="outline" onClick={() => onSelectPeran("lapangan", "baca")}>
                <span>Masuk ke Lapangan</span>
                <ArrowRight className="size-4" />
              </Button>
            </CardContent>
          </Card>

          <Card className="warm-surface-interactive flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#F8EAF3] text-[#6B1F4D] ring-1 ring-[#862B62]/24">
                  <FlaskConical className="size-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-[#EFE2DD] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5A3137]">
                  7 tab audit
                </span>
              </div>
              <CardTitle className="mt-3 font-display text-lg font-bold text-[#3B1B22]">
                Lab Riset &amp; Audit
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed text-[#6B484E]">
                &ldquo;Apakah angka, model transmisi, CEA, dan prototipe AI di aplikasi ini transparan dan bisa diverifikasi?&rdquo;
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["Validasi CAD", "Register Klaim", "55 Parameter", "CEA & DAG"].map((m) => (
                  <span key={m} className="rounded-full bg-[#F4E9E5] px-2.5 py-0.5 font-medium text-[#3B1B22]">
                    {m}
                  </span>
                ))}
              </div>
              <Button className="w-full" variant="outline" onClick={() => onSelectPeran("lab", "validasi")}>
                <span>Masuk ke Lab Audit</span>
                <ArrowRight className="size-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Akrostik T·E·M·U (Selaras Poster A3) */}
      <section aria-labelledby="temu-stepper-heading" className="space-y-4">
        <div>
          <div className="split-accent-bar mb-2.5 w-20" aria-hidden="true" />
          <h2 id="temu-stepper-heading" className="font-display text-2xl font-extrabold tracking-tight text-[#3B1B22]">
            Alur Kerja T·E·M·U (Selaras Poster A3)
          </h2>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {TEMU_STEPS.map((st) => (
            <button
              key={st.huruf}
              type="button"
              onClick={() => onSelectPeran(st.peran, st.modul)}
              className="warm-surface warm-surface-interactive group rounded-[20px] p-4.5 text-left transition-[transform,box-shadow,border-color] duration-150 active:scale-[0.98] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#5A3137] font-display text-lg font-extrabold text-white transition-colors group-hover:bg-[#964848]">
                  {st.huruf}
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-[#3B1B22]">{st.judul}</div>
                  <div className="text-[11px] font-semibold text-[#84363C]">{st.sub}</div>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#6B484E]">{st.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* B-5: Panel Ringkas "Tentang Data" & Batasan Jujur + Signature Footer Bar */}
      <section
        aria-labelledby="tentang-data-ringkas"
        className="warm-surface rounded-[22px] p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 id="tentang-data-ringkas" className="flex items-center gap-2 font-display text-base font-bold text-[#3B1B22]">
              <Info className="size-4 text-[#964848]" aria-hidden="true" />
              <span>Tentang Data, Sumber Resmi &amp; Batasan Jujur</span>
            </h2>
            <p className="max-w-3xl text-xs leading-relaxed text-[#6B484E]">
              Seluruh angka agregat disinkronkan dari{" "}
              <code className="font-mono text-[#3B1B22]">CLAIMS_REGISTER_TB.md</code> ({data.klaim.length} klaim
              terverifikasi otomatis saat build). Data individu pada modul Lacak bersifat{" "}
              <strong className="text-[#3B1B22]">sintetis tanpa PII</strong>, dan model CAD dilatih pada dataset publik{" "}
              <strong className="text-[#3B1B22]">TBX11K (CC BY 4.0)</strong> sebagai prototipe, bukan alat diagnosis klinis.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onOpenTentangData}>
              Baca sumber &amp; larangan klaim
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => onSelectPeran("lab", "klaim")}>
              Register Klaim
            </Button>
          </div>
        </div>
        <div className="mt-5 flex flex-col items-center gap-2 pt-3 border-t border-[#EFE2DD]">
          <div className="split-accent-bar w-48" aria-hidden="true" />
          <p className="font-mono text-[10.5px] text-[#6B484E]">
            TEMU·TB · KIS ANAVA #21 UGM · Palet Editorial Pulmonologi
          </p>
        </div>
      </section>
    </div>
  );
}
