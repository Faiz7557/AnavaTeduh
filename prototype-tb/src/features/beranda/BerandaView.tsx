import { lazy, Suspense, useMemo } from "react";
import {
  Activity,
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

function HeroSiluetScan() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[#D5E6E5] bg-white/90 p-5 shadow-xs"
      aria-label="Ilustrasi 4 dari 5 kasus TB tercatat dan 1 kasus tak terhitung yang terungkap oleh pancaran pemindai rontgen"
    >
      <div className="flex items-center justify-between text-[11px] font-medium text-[#466873]">
        <span>Proporsi 2024: ~4 dari 5 tercatat · ~1 tak terhitung</span>
        <LabelAsal label="HASIL HITUNG TIM" sumber="WHO GTB 2024 (839.018 / 1.080.000)" seksi="Seksi 2" compact />
      </div>

      <div className="relative mt-4 flex items-end justify-around py-4">
        {[0, 1, 2, 3, 4].map((idx) => {
          const isMissing = idx === 4;
          return (
            <div key={idx} className="relative flex flex-col items-center gap-1.5">
              <svg viewBox="0 0 48 86" className="h-24 w-12 sm:h-28 sm:w-14" aria-hidden="true">
                {isMissing ? (
                  <>
                    <circle
                      cx="24"
                      cy="16"
                      r="9.5"
                      fill="#C65A4B"
                      fillOpacity="0.18"
                      stroke="#C65A4B"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M9 78 C9 52 14 34 24 34 C34 34 39 52 39 78 Z"
                      fill="#C65A4B"
                      fillOpacity="0.15"
                      stroke="#C65A4B"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <g className="temu-reveal-figure">
                      <circle cx="24" cy="16" r="9.5" fill="#0A8F9D" fillOpacity="0.88" />
                      <path d="M9 78 C9 52 14 34 24 34 C34 34 39 52 39 78 Z" fill="#0A8F9D" fillOpacity="0.88" />
                    </g>
                  </>
                ) : (
                  <>
                    <circle cx="24" cy="16" r="9.5" fill="#063B4D" />
                    <path d="M9 78 C9 52 14 34 24 34 C34 34 39 52 39 78 Z" fill="#063B4D" />
                  </>
                )}
              </svg>
              <span
                className={`font-mono text-[10px] font-semibold ${
                  isMissing ? "text-[#075E68]" : "text-[#466873]"
                }`}
              >
                {isMissing ? "Ditemukan" : "Tercatat"}
              </span>
            </div>
          );
        })}

        {/* Pancaran teal pemindai rontgen (1x saat muat, nonaktif bila prefers-reduced-motion) */}
        <div
          aria-hidden="true"
          className="temu-scan-beam pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#4CC6C3]/45 to-transparent"
        />
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3EEED] pt-3 text-[11px] text-[#466873]">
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
        <span>Tanpa foto pasien · Siluet netral</span>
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
          lineStyle: { width: 2.5, color: "#063B4D" },
          itemStyle: { color: "#063B4D" },
        },
        {
          name: "Proyeksi tren [SIMULASI]",
          type: "line",
          data: fcVals,
          symbolSize: 5,
          lineStyle: { width: 2.2, type: "dashed", color: "#C65A4B" },
          itemStyle: { color: "#C65A4B" },
        },
        {
          name: "Jalur target Perpres (−25,6%/th)",
          type: "line",
          data: targetPath,
          symbolSize: 5,
          lineStyle: { width: 2.2, color: "#0A8F9D" },
          itemStyle: { color: "#0A8F9D" },
          markPoint: {
            symbolSize: 38,
            data: [{ coord: [yearsAll.length - 1, projInc?.target ?? 65], value: "65" }],
            itemStyle: { color: "#0A8F9D" },
            label: { color: "#fff", fontSize: 10, fontWeight: "bold" },
          },
        },
      ],
    };
  }, [who_seri, projInc]);

  return (
    <div className="space-y-10 pb-12">
      {/* B-1: Hero Cerita "Yang Tak Terhitung" */}
      <section className="bg-tropical-mist rounded-3xl border border-[#D5E6E5] px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#063B4D] px-3 py-1 font-mono text-[11px] font-semibold text-white">
                TEMU·TB · KIS ANAVA #21 UGM
              </span>
              <LabelAsal
                label="HASIL HITUNG TIM"
                sumber="WHO GTB 2024 & BPS 2025"
                seksi="Seksi 2 & 3"
                compact
              />
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#063B4D] sm:text-5xl">
              Yang Tak Terhitung Menjadi Terlihat.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#254B57] sm:text-lg">
              Setiap tahun,{" "}
              <strong className="font-semibold text-[#063B4D]">±241 ribu orang dengan TB tidak tercatat</strong>.
              Hanya{" "}
              <AngkaBerlabel
                nilai={`${tambahan.provinsi_tc90_2025.v} dari 38 provinsi`}
                label={tambahan.provinsi_tc90_2025.label}
                sumber={tambahan.provinsi_tc90_2025.sumber}
                seksi={tambahan.provinsi_tc90_2025.seksi}
                klaimId={tambahan.provinsi_tc90_2025.klaim_id}
              />{" "}
              mencapai target <abbr title="Treatment Coverage — cakupan penemuan dan pengobatan TB">TC</abbr> 90%.
              Temukan mereka di tempat yang tepat.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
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
                <Stethoscope className="size-4" aria-hidden="true" />
                <span>Coba Lapangan (CAD)</span>
              </Button>
              <Button type="button" variant="secondary" size="lg" onClick={onStartTour}>
                <Compass className="size-4" aria-hidden="true" />
                <span>Tur 2 menit</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroSiluetScan />
          </div>
        </div>
      </section>

      {/* B-2: Empat KPI Nasional Bertanda Label */}
      <section aria-labelledby="kpi-nasional-heading" className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="kpi-nasional-heading" className="font-display text-xl font-bold text-[#063B4D]">
              Potret Nasional TB Indonesia
            </h2>
            <p className="text-xs text-[#466873]">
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
            tone="primary"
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
        <Card className="border-[#D5E6E5] bg-white">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TrendingDown className="size-5 text-[#C65A4B]" aria-hidden="true" />
                <CardTitle id="jalan-2030-heading" className="font-display text-lg font-bold text-[#063B4D]">
                  Jalan ke Eliminasi 2030: Butuh −25,6%/tahun, Tren Historis Masih +1,8%/tahun
                </CardTitle>
              </div>
              <LabelAsal label="SIMULASI" sumber="Holt damped trend vs Perpres 67/2021" seksi="Seksi 15" klaimId="K-21" />
            </div>
            <CardDescription className="text-xs text-[#466873]">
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
                  <div className="flex h-[230px] items-center justify-center rounded-xl bg-[#F7FAF9] text-xs text-[#466873]">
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
      <section aria-labelledby="pilih-peran-heading" className="space-y-3">
        <div>
          <h2 id="pilih-peran-heading" className="font-display text-xl font-bold text-[#063B4D]">
            Pilih Peran Kerja (Tanpa Login)
          </h2>
          <p className="text-xs text-[#466873]">
            Setiap peran menjawab satu keputusan nyata — dari peta provinsi hingga triase rontgen di unit keliling.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="flex flex-col justify-between border-[#D5E6E5] bg-white transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#ECF8F7] text-[#075E68]">
                  <Map className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#466873]">4 modul</span>
              </div>
              <CardTitle className="mt-2 font-display text-lg font-bold text-[#063B4D]">
                Dinkes · Pengambil Keputusan
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed text-[#466873]">
                &ldquo;Saat anggaran skrining aktif terbatas, ke mana unit rontgen dikirim agar kasus per rupiah maksimal?&rdquo;
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["Petakan", "Prioritaskan", "Jadwalkan", "Lapor"].map((m) => (
                  <span key={m} className="rounded-full bg-[#EEF6F5] px-2.5 py-0.5 font-medium text-[#063B4D]">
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

          <Card className="flex flex-col justify-between border-[#D5E6E5] bg-white transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#FCF6EC] text-[#7A4A14]">
                  <Stethoscope className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#466873]">2 modul · AI lokal</span>
              </div>
              <CardTitle className="mt-2 font-display text-lg font-bold text-[#063B4D]">
                Lapangan · Puskesmas, Radiografer &amp; Kader
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed text-[#466873]">
                &ldquo;Saat skrining berlangsung, siapa yang harus dites TCM hari ini, dan siapa yang tertunda tindak lanjut?&rdquo;
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["Baca (CAD ONNX)", "Lacak (Kaskade & Kader)"].map((m) => (
                  <span key={m} className="rounded-full bg-[#EEF6F5] px-2.5 py-0.5 font-medium text-[#063B4D]">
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

          <Card className="flex flex-col justify-between border-[#D5E6E5] bg-white transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#FBF0F7] text-[#8A1A5C]">
                  <FlaskConical className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#466873]">7 tab audit</span>
              </div>
              <CardTitle className="mt-2 font-display text-lg font-bold text-[#063B4D]">
                Lab Riset &amp; Audit
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed text-[#466873]">
                &ldquo;Apakah angka, model transmisi, CEA, dan prototipe AI di aplikasi ini transparan dan bisa diverifikasi?&rdquo;
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["Validasi CAD", "Register Klaim", "55 Parameter", "CEA & DAG"].map((m) => (
                  <span key={m} className="rounded-full bg-[#EEF6F5] px-2.5 py-0.5 font-medium text-[#063B4D]">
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

      {/* Akrostik T·E·M·U (Design Brief §3.5 — selaras poster A3) */}
      <section aria-labelledby="temu-stepper-heading" className="space-y-3">
        <h2 id="temu-stepper-heading" className="font-display text-xl font-bold text-[#063B4D]">
          Alur Kerja T·E·M·U (Selaras Poster A3)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TEMU_STEPS.map((st) => (
            <button
              key={st.huruf}
              type="button"
              onClick={() => onSelectPeran(st.peran, st.modul)}
              className="group rounded-2xl border border-[#D5E6E5] bg-white p-4 text-left transition-all hover:border-[#0A8F9D] hover:shadow-xs cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#063B4D] font-display text-lg font-bold text-white group-hover:bg-[#0A8F9D] transition-colors">
                  {st.huruf}
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-[#063B4D]">{st.judul}</div>
                  <div className="text-[11px] font-medium text-[#075E68]">{st.sub}</div>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#466873]">{st.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* B-5: Panel Ringkas "Tentang Data" & Batasan Jujur */}
      <section
        aria-labelledby="tentang-data-ringkas"
        className="rounded-2xl border border-[#D5E6E5] bg-white p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 id="tentang-data-ringkas" className="flex items-center gap-2 font-display text-base font-bold text-[#063B4D]">
              <Info className="size-4 text-[#0A8F9D]" aria-hidden="true" />
              <span>Tentang Data, Sumber Resmi &amp; Batasan Jujur</span>
            </h2>
            <p className="max-w-3xl text-xs leading-relaxed text-[#466873]">
              Seluruh angka agregat disinkronkan dari{" "}
              <code className="font-mono text-[#063B4D]">CLAIMS_REGISTER_TB.md</code> ({data.klaim.length} klaim
              terverifikasi otomatis saat build). Data individu pada modul Lacak bersifat{" "}
              <strong>sintetis tanpa PII</strong>, dan model CAD dilatih pada dataset publik{" "}
              <strong>TBX11K (CC BY 4.0)</strong> sebagai prototipe, bukan alat diagnosis klinis.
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
      </section>
    </div>
  );
}
