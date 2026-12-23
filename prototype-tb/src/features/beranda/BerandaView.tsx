import { PerbandinganCatch } from "./PerbandinganCatch";
import { lazy, Suspense, useMemo } from "react";
import { ArrowRight, FileSearch, Info } from "lucide-react";
import { HeroCatch } from "./HeroCatch";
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

const CATCH_STEPS = [
  {
    judul: "Telusuri",
    sub: "6 Segmen MATCH (38 Prov)",
    desc: "Uji dugaan celah penemuan, celah pelaporan DPPM, kawasan industri, hingga dua celah ekstrem 3T Papua Pegunungan (koreksi DOB 2022).",
    peran: "dinkes" as PeranId,
    modul: "petakan",
  },
  {
    judul: "Evaluasi",
    sub: "Bayes & Lintas Batas",
    desc: "Periksa apakah rujukan lintas daerah mengubah prioritas layanan dalam simulasi Jawa Tengah.",
    peran: "dinkes" as PeranId,
    modul: "prioritaskan",
  },
  {
    judul: "Mobilisasi",
    sub: "MILP Adil + CAD-Agnostic",
    desc: "Uji jadwal mobil rontgen dengan mempertimbangkan kelompok sasaran, akses kabupaten prioritas dan kapasitas tes.",
    peran: "dinkes" as PeranId,
    modul: "jadwalkan",
  },
  {
    judul: "Ukur & Tuntaskan",
    sub: "Retensi 6 Bln, TPT & DPPM",
    desc: "Pantau risiko putus obat LTFU (Jateng & Papua 3T), picu TPT 3HP kontak serumah, dan rekonsiliasi klaim BPJS/OAT vs SITB swasta.",
    peran: "lapangan" as PeranId,
    modul: "lacak",
  },
];

function ProporsiSiluet() {
  return (
    <section aria-labelledby="proporsi-heading" className="grid items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 id="proporsi-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Notifikasi 2024 setara sekitar 4 dari 5 estimasi kasus
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
          Satu siluet putus-putus menandai selisihnya. Selisih ini mencakup ketidakpastian estimasi.
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
          <LabelAsal label="HASIL HITUNG TIM" sumber="WHO GTB 2024 (839.018 / 1.080.000)" seksi="Seksi 2" compact />
          <span>Akumulasi 2015–2024:</span>
          <AngkaBerlabel nilai="3.797.628 kasus" label="HASIL HITUNG TIM" sumber="WHO GTB 2015–2024" seksi="Seksi 2" klaimId="K-05" />
        </p>
      </div>
      <div role="img" aria-label="Empat siluet penuh dan satu siluet putus-putus" className="flex justify-between gap-3 lg:col-span-7">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} viewBox="0 0 48 82" aria-hidden="true" className="h-24 w-auto sm:h-40">
            <g
              fill={i === 4 ? "none" : "var(--ink-strong)"}
              stroke={i === 4 ? "var(--wine)" : "none"}
              strokeWidth="2"
              strokeDasharray="4 3"
            >
              <circle cx="24" cy="16" r="9.5" />
              <path d="M9 78 C9 52 14 34 24 34 C34 34 39 52 39 78 Z" />
            </g>
          </svg>
        ))}
      </div>
    </section>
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
  const mv2 = data.modeling_v2;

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

  return (
    <div className="space-y-20 pb-20">
      <HeroCatch onSelectPeran={onSelectPeran} />

      <ProporsiSiluet />

      <PerbandinganCatch />
      {/* B-2: Empat KPI Nasional Bertanda Label */}
      <section aria-labelledby="kpi-nasional-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="kpi-nasional-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Potret Nasional TB Indonesia, seri historis
            </h2>
            <p className="mt-0.5 text-xs text-ink-soft">
              Data WHO tahun 2024 dan BPS tahun 2025. Register model v2 memuat {data.klaim.length} Klaim &amp; {data.parameter.length} Parameter.
            </p>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-9 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile
            large
            polos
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
            polos
            judul="Kasus ternotifikasi 2024"
            nilai={fmtInt(kpi.notifikasi_2024.v)}
            rentang={`Selisih estimasi dan notifikasi 2024: ${fmtInt(kpi.celah_2024.v)} (${fmtInt(kpi.celah_2024.lo ?? 0)}–${fmtInt(kpi.celah_2024.hi ?? 0)})`}
            keterangan="Tercatat resmi di sistem surveilans nasional."
            label={kpi.notifikasi_2024.label}
            sumber={kpi.notifikasi_2024.sumber}
            seksi={kpi.notifikasi_2024.seksi}
            klaimId={kpi.notifikasi_2024.klaim_id}
          />
          <MetricTile
            large
            polos
            judul="Treatment Coverage (TC) 2025"
            nilai={`${kpi.tc_2025.v}%`}
            rentang={`Hanya ${tambahan.provinsi_tc90_2025.v}/38 provinsi ≥ 90%`}
            keterangan="Terendah: Papua Pegunungan (TC 41%, TSR 56%). Kep. Riau IPM 80,5 namun TC 50%."
            label={kpi.tc_2025.label}
            sumber={kpi.tc_2025.sumber}
            seksi={kpi.tc_2025.seksi}
            klaimId={kpi.tc_2025.klaim_id}
          />
          <MetricTile
            large
            polos
            judul="Kematian TB 2024"
            nilai={fmtInt(kpi.kematian_2024.v)}
            rentang={`${fmtInt(kpi.kematian_2024.lo ?? 0)} – ${fmtInt(kpi.kematian_2024.hi ?? 0)}`}
            keterangan="Menutup celah TSR 90% menyelamatkan +194 ribu jiwa ekstra hingga 2035."
            label={kpi.kematian_2024.label}
            sumber={kpi.kematian_2024.sumber}
            seksi={kpi.kematian_2024.seksi}
            klaimId={kpi.kematian_2024.klaim_id}
          />
        </div>
      </section>

      {/* B-4: Strip "Jalan ke 2030" */}
      <section aria-labelledby="jalan-2030-heading">
        <Card className="border-line bg-card">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <CardTitle id="jalan-2030-heading" className="font-display text-lg font-bold text-ink">
                  Jalan ke Eliminasi 2030: Penemuan Saja Tidak Cukup Tanpa Retensi OAT &amp; TPT 3HP
                </CardTitle>
              </div>
              <LabelAsal label="SIMULASI" sumber="Holt damped trend & Model Transmisi v2" seksi="Seksi 15 & Model 1 v2" klaimId="K-41" />
            </div>
            <CardDescription className="text-xs text-ink-soft">
              Tren historis memproyeksikan insidensi 2030{" "}
              <AngkaBerlabel
                nilai={`${fmtInt(tambahan.insidensi_2030_proj.v)}/100k`}
                label={tambahan.insidensi_2030_proj.label}
                sumber={tambahan.insidensi_2030_proj.sumber}
                seksi="Seksi 15"
                klaimId="K-21"
              />
              . Model transmisi v2 berstruktur risiko (prevalensi laten realistis{" "}
              <AngkaBerlabel
                nilai={`${fmtDec(mv2.transmisi.meta.kalibrasi_2024.prevalensi_laten_pct, 0)}%`}
                label="SIMULASI"
                sumber="Model 1 v2 kalibrasi Houben & Dodd 2016"
                klaimId="K-40"
              />
              ) menunjukkan paket terpadu CDR 90% + TSR 90% + TPT 3HP + kendali DM/rokok memperkirakan selisih hingga{" "}
              <AngkaBerlabel
                nilai="883 rb kematian"
                label="SIMULASI"
                sumber="Model 1 v2 Skenario S4 (2025–2035)"
                klaimId="K-42"
              />{" "}
              (2025–2035).
            </CardDescription>
          </CardHeader>
          <CardContent className="grid items-center gap-5 pt-2 lg:grid-cols-12">
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              <MetricTile
                judul="Laju penurunan dibutuhkan (2024–2030)"
                nilai={`${fmtDec(tambahan.laju_dibutuhkan_insidensi.v, 1)}%/th`}
                keterangan="Untuk mencapai target Perpres 67/2021 sebesar 65/100.000 pada 2030."
                label={tambahan.laju_dibutuhkan_insidensi.label}
                sumber={tambahan.laju_dibutuhkan_insidensi.sumber}
                seksi="Seksi 15"
                klaimId="K-22"
                tone="danger"
              />
              <MetricTile
                judul="Laju historis (2015–2024)"
                nilai={`+${fmtDec(tambahan.laju_historis_insidensi.v, 1)}%/th`}
                keterangan={`Keterpencilan berkorelasi lebih kuat dengan TSR (ρ = ${fmtDec(mv2.spasial_kausal.korelasi_tsr_keterpencilan_spearman, 2)}) dibanding TC (ρ = ${fmtDec(mv2.spasial_kausal.korelasi_tc_keterpencilan_spearman, 2)}).`}
                label={tambahan.laju_historis_insidensi.label}
                sumber={tambahan.laju_historis_insidensi.sumber}
                seksi="Seksi 15 & Model 1 v2"
                klaimId="K-37"
                tone="caution"
              />
            </div>
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="flex h-[230px] items-center justify-center rounded-2xl bg-panel text-xs text-ink-soft">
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

      {/* B-3: Dua Peran Operasional Utama (Dinkes & Lapangan) */}
      <section aria-labelledby="pilih-peran-heading" className="space-y-4">
        <div>
          <h2 id="pilih-peran-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Pilih Peran Operasional (Tanpa Login)
          </h2>
          <p className="mt-0.5 text-xs text-ink-soft">
            Navigasi difokuskan pada dua peran nyata di sistem kesehatan: pengambil keputusan Dinkes dan tim lapangan puskesmas/kader.
          </p>
        </div>

        <div className="grid gap-10 border-t border-line pt-7 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
          <div className="flex flex-col items-start md:pr-10">
            <h3 className="text-xl font-semibold">Dinkes, pengambil keputusan</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">Di mana celah penemuan, retensi, dan pelaporan swasta terjadi, dan ke mana unit rontgen keliling harus dikirim agar adil serta efisien?</p>
            <p className="mt-3 text-sm text-ink-strong">Petakan, Prioritaskan, Jadwalkan, Lapor</p>
            <Button size="lg" className="mt-5" onClick={() => onSelectPeran("dinkes", "petakan")}>
              <span>Masuk ke Dinkes</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
          <div className="flex flex-col items-start md:pl-10">
            <h3 className="text-xl font-semibold">Lapangan, puskesmas dan kader</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">Siapa yang harus dites TCM hari ini tanpa membuat lab jebol, siapa yang berisiko putus OAT 6 bulan, dan siapa kontak serumah yang layak TPT 3HP?</p>
            <p className="mt-3 text-sm text-ink-strong">Baca dan Lacak</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button size="lg" variant="outline" onClick={() => onSelectPeran("lapangan", "baca")}>
                <span>Masuk ke Lapangan</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button size="lg" variant="ghost" onClick={onStartTour}>
                Tur 2 menit
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Alur TB Catch */}
      <section aria-labelledby="temu-stepper-heading">
        <h2 id="temu-stepper-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Alur kerja TB Catch
        </h2>
        <div className="mt-5 divide-y divide-line border-y border-line">
          {CATCH_STEPS.map((st) => (
            <button
              key={st.judul}
              type="button"
              onClick={() => onSelectPeran(st.peran, st.modul)}
              className="group grid w-full cursor-pointer gap-1.5 py-5 text-left sm:grid-cols-12 sm:gap-6"
            >
              <span className="font-display text-xl font-semibold group-hover:text-wine-ink sm:col-span-3">{st.judul}</span>
              <span className="text-sm font-semibold text-ink-strong sm:col-span-3">{st.sub}</span>
              <span className="text-sm leading-relaxed text-ink-soft sm:col-span-5">{st.desc}</span>
              <ArrowRight className="hidden size-5 self-center justify-self-end text-ink-soft group-hover:text-wine-ink sm:block" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* B-5: Panel Lampiran & Audit Data + Batasan Jujur */}
      <section
        aria-labelledby="tentang-data-ringkas"
        className="warm-surface rounded-[22px] p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 id="tentang-data-ringkas" className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <Info className="size-4 text-wine-ink" aria-hidden="true" />
              <span>Lampiran Ilmiah, Audit Data &amp; Batasan Jujur</span>
            </h2>
            <p className="max-w-3xl text-xs leading-relaxed text-ink-soft">
              Seluruh angka terkunci di{" "}
              <code className="font-mono text-ink">CLAIMS_REGISTER_TB.md</code> ({data.klaim.length} klaim &amp;{" "}
              {data.parameter.length} parameter terverifikasi otomatis). Validasi eksternal 3 negara (n=576), bukti{" "}
              <em>shortcut learning</em>, model transmisi v2, CEA, korelasi geografis, dan manifes{" "}
              <code className="font-mono text-ink">REPRO_TB_V2.json</code> dikonsolidasikan dalam satu halaman
              audit terbuka.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onOpenTentangData}>
              Baca sumber &amp; larangan klaim
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => onSelectPeran("audit", "validasi")}>
              <FileSearch className="size-3.5 text-wine-ink" aria-hidden="true" />
              <span>Buka Lampiran &amp; Audit Data</span>
            </Button>
          </div>
        </div>
        <div className="mt-5 flex flex-col items-center gap-2 pt-3 border-t border-line">
          <p className="font-mono text-[10.5px] text-ink-soft">
            TB Catch v{data.meta.versi}, KIS ANAVA #21 UGM. Model paru: HuBMAP HRA v1.4, CC BY 4.0, dimodifikasi.
          </p>
        </div>
      </section>
    </div>
  );
}
