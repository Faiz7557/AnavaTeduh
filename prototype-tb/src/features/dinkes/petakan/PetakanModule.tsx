import { useMemo } from "react";
import { ArrowRight, FileCheck, Info, ListOrdered, MapPin } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { Peta38 } from "@/components/peta-38";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import type { IndoGeoCollection, PetaLapisan, TemuTB } from "@/types/temu";

interface PetakanModuleProps {
  data: TemuTB;
  geojson: IndoGeoCollection;
  lapisan: PetaLapisan;
  selectedProv: string;
  onChangeLapisan: (l: PetaLapisan) => void;
  onSelectProv: (p: string) => void;
  onGoPrioritaskan: () => void;
  onGoLapor: () => void;
}

const SOROTAN_CEPAT = [
  { prov: "Kepulauan Riau", tag: "Kaya tapi hilang (TC 50%)" },
  { prov: "Jawa Tengah", tag: "Ada 35 kab/kota" },
  { prov: "Papua Pegunungan", tag: "TC terendah (41%)" },
  { prov: "Aceh", tag: "Celah pelaporan" },
  { prov: "Bengkulu", tag: "TC 48% · Pelaporan" },
];

export function PetakanModule({
  data,
  geojson,
  lapisan,
  selectedProv,
  onChangeLapisan,
  onSelectProv,
  onGoPrioritaskan,
  onGoLapor,
}: PetakanModuleProps) {
  const prov = useMemo(
    () =>
      data.provinsi.find((p) => p.provinsi === selectedProv) ??
      data.provinsi.find((p) => p.provinsi === "Kepulauan Riau") ??
      data.provinsi[0],
    [data.provinsi, selectedProv],
  );

  // D-3: Interval Monte Carlo 2022 (Top 20)
  const top20Mc = useMemo(() => data.montecarlo_2022.slice(0, 20), [data.montecarlo_2022]);

  const mcOption = useMemo(() => {
    const rev = [...top20Mc].reverse();
    const names = rev.map((r) => r.provinsi);
    const customData = rev.map((r, idx) => [idx, r.p5, r.median, r.p95, r.p_top5]);

    return {
      grid: { top: 18, right: 24, bottom: 32, left: 135 },
      tooltip: {
        trigger: "item",
        formatter: (params: { data?: number[] }) => {
          const d = params.data;
          if (!d) return "";
          const row = rev[d[0]];
          return [
            `<strong>${row.provinsi}</strong>`,
            `Median hilang 2022: <b>${fmtInt(row.median)}</b> kasus [SIMULASI]`,
            `Interval P5–P95: ${fmtInt(row.p5)} – ${fmtInt(row.p95)}`,
            `Peluang top-5 nasional: <b>${(row.p_top5 * 100).toFixed(1)}%</b>`,
            `Sumber: Seksi 4 (Monte Carlo realokasi penyebut)`,
          ].join("<br/>");
        },
      },
      xAxis: {
        type: "value",
        name: "Kasus hilang",
        axisLabel: { formatter: (v: number) => `${Math.round(v / 1000)}rb` },
      },
      yAxis: {
        type: "category",
        data: names,
        axisLabel: { fontSize: 11 },
      },
      series: [
        {
          name: "Interval P5–P95",
          type: "custom",
          renderItem: (_params: unknown, api: { value: (i: number) => number; coord: (v: [number, number]) => [number, number] }) => {
            const yIdx = api.value(0);
            const lo = api.coord([api.value(1), yIdx]);
            const med = api.coord([api.value(2), yIdx]);
            const hi = api.coord([api.value(3), yIdx]);
            const isTop5 = api.value(4) >= 0.8;
            return {
              type: "group",
              children: [
                {
                  type: "line",
                  shape: { x1: lo[0], y1: lo[1], x2: hi[0], y2: hi[1] },
                  style: {
                    stroke: isTop5 ? TEMU_COLORS.coral : TEMU_COLORS.roseClay,
                    lineWidth: 4,
                    opacity: 0.72,
                  },
                },
                {
                  type: "circle",
                  shape: { cx: med[0], cy: med[1], r: isTop5 ? 5.5 : 4 },
                  style: {
                    fill: isTop5 ? TEMU_COLORS.coral : TEMU_COLORS.oxblood,
                    stroke: "#FFFDFC",
                    lineWidth: 1.5,
                  },
                },
              ],
            };
          },
          data: customData,
        },
      ],
    };
  }, [top20Mc]);

  const isJateng = prov.provinsi === "Jawa Tengah";
  const isCelahPelaporan = Boolean(prov.tipe_celah?.startsWith("Celah pelaporan"));

  return (
    <div className="space-y-6">
      {/* D-1 & D-2: Peta 38 Provinsi (8/12) + Panel Provinsi (4/12) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-lg font-bold text-[#3B1B22]">
                  Kasus Hilang Tidak Mengikuti Kemiskinan — Bedakan Celah Penemuan &amp; Pelaporan
                </CardTitle>
                <CardDescription className="mt-0.5 text-xs text-[#6B484E]">
                  Korelasi TC 2025 vs kemiskinan P0: ρ ={" "}
                  <AngkaBerlabel
                    nilai={fmtDec(data.nasional.tambahan.rho_tc_kemiskinan.v, 2)}
                    label="HASIL HITUNG TIM"
                    sumber="Spearman 38 provinsi (ekologis)"
                    seksi="Seksi 6"
                    klaimId="K-11"
                  />{" "}
                  · vs IPM: ρ ={" "}
                  <AngkaBerlabel
                    nilai={fmtDec(data.nasional.tambahan.rho_tc_ipm.v, 2)}
                    label="HASIL HITUNG TIM"
                    sumber="Spearman 38 provinsi (ekologis)"
                    seksi="Seksi 6"
                    klaimId="K-12"
                  />
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Peta38
              provinsi={data.provinsi}
              geojson={geojson}
              lapisan={lapisan}
              selectedProv={prov.provinsi}
              onChangeLapisan={onChangeLapisan}
              onSelectProv={onSelectProv}
            />

            {/* Sorotan cepat juri */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#EFE2DD] pt-3">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6B484E] mr-1">
                <MapPin className="size-3.5 text-[#964848]" aria-hidden="true" />
                Sorotan cepat:
              </span>
              {SOROTAN_CEPAT.map((s) => (
                <button
                  key={s.prov}
                  type="button"
                  onClick={() => onSelectProv(s.prov)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer ${
                    prov.provinsi === s.prov
                      ? "bg-[#964848] text-white shadow-xs"
                      : "bg-[#EFE2DD] text-[#3B1B22] hover:bg-[#FDE3E4]"
                  }`}
                >
                  {s.prov} · <span className="font-normal opacity-90">{s.tag}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* D-2: Panel Provinsi */}
        <Card className="flex flex-col justify-between lg:col-span-4">
          <CardHeader className="border-b border-[#EFE2DD] pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B484E]">
                Panel Provinsi · BPS {prov.kode_bps}
              </span>
              <span className="rounded-full bg-[#EFE2DD] px-2.5 py-0.5 text-[11px] font-semibold text-[#3B1B22]">
                {prov.wilayah}
              </span>
            </div>
            <CardTitle className="mt-1 font-display text-2xl font-extrabold text-[#3B1B22]">
              {prov.provinsi}
            </CardTitle>
            <CardDescription className="text-xs text-[#6B484E]">
              Tipologi K-Means: <strong className="text-[#3B1B22]">{prov.tipologi}</strong>
              {prov.kaya_tapi_hilang ? (
                <span className="ml-1.5 inline-block rounded-full bg-[#FBF2E3] px-2 py-0.5 text-[10px] font-semibold text-[#7A4610] ring-1 ring-[#C97F2E]/30">
                  Kaya tapi hilang
                </span>
              ) : null}
            </CardDescription>
          </CardHeader>

          <CardContent className="flex-1 space-y-3.5 pt-4 text-xs">
            {/* Grid angka inti provinsi */}
            <div className="grid grid-cols-2 gap-2.5">
              <div data-angka="true" className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#6B484E]">TC 2024 → 2025</span>
                  <LabelAsal label="DATA RESMI" sumber="BPS 2024–2025" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#3B1B22]">
                  {prov.tc_2024}% → {prov.tc_2025}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#6B484E]">
                    <abbr title="Treatment Success Rate — keberhasilan pengobatan">TSR</abbr> 2025
                  </span>
                  <LabelAsal label="DATA RESMI" sumber="BPS 2025" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#3B1B22]">
                  {prov.tsr_2025}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#6B484E]">IPM &amp; Kemiskinan P0</span>
                  <LabelAsal label="DATA RESMI" sumber="BPS" compact />
                </div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-[#3B1B22]">
                  IPM {fmtDec(prov.ipm, 1)} · P0 {fmtDec(prov.p0, 1)}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#6B484E]">Rasio Dx ÷ Notif</span>
                  <LabelAsal label="HASIL HITUNG TIM" sumber="SKI 2023 ÷ Notif proksi" seksi="Seksi 16a" compact />
                </div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-[#3B1B22]">
                  {prov.rasio_dx_notif != null ? `${fmtDec(prov.rasio_dx_notif, 2)}×` : "—"}
                </div>
              </div>
            </div>

            {/* Tipe celah */}
            <div className="rounded-2xl border border-[#EFE2DD] bg-[#FFFDFC] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#6B484E]">Jenis celah (indikatif)</span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="Triangulasi SKI 2023" seksi="Seksi 16a" compact />
              </div>
              <p className="mt-1 font-semibold text-[#3B1B22]">{prov.tipe_celah ?? "Tidak tersedia"}</p>
            </div>

            {/* PAF DM & Rokok */}
            <div data-angka="true" className="rounded-2xl border border-[#EFE2DD] bg-[#FFFDFC] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#6B484E]">
                  <abbr title="Population Attributable Fraction — fraksi insidensi TB yang dapat diatribusikan pada faktor risiko">
                    PAF
                  </abbr>{" "}
                  Diabetes &amp; Merokok
                </span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="SKI 2023 + RR WHO" seksi="Seksi 17" compact />
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-xs tabular-nums text-[#3B1B22]">
                <span>DM: <strong>{fmtDec(prov.paf_dm, 1)}%</strong></span>
                <span>Rokok: <strong>{fmtDec(prov.paf_rokok, 1)}%</strong></span>
                <span>Gabungan: <strong>{fmtDec(prov.paf_gabungan, 1)}%</strong></span>
              </div>
            </div>

            {/* Proyeksi tahun capai TC 90% */}
            <div data-angka="true" className="rounded-2xl border border-[#EFE2DD] bg-[#FFFDFC] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#6B484E]">Proyeksi tahun capai TC 90%</span>
                <LabelAsal label="SIMULASI" sumber="Model logit TC 2024–2025" seksi="Seksi 15" compact />
              </div>
              <div className="mt-1.5 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B484E]">Laju nasional (Skenario A):</span>
                  <span className="font-mono font-semibold text-[#3B1B22]">
                    {prov.tahun_tc90_A != null ? Math.round(prov.tahun_tc90_A) : "Tidak tercapai dengan laju saat ini"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B484E]">Laju campuran (Skenario B):</span>
                  <span className="font-mono font-semibold text-[#3B1B22]">
                    {prov.tahun_tc90_B != null ? Math.round(prov.tahun_tc90_B) : "Tidak tercapai dengan laju saat ini"}
                  </span>
                </div>
              </div>
            </div>

            {/* Aksi kontekstual */}
            <div className="pt-1">
              {isJateng ? (
                <Button className="w-full" onClick={onGoPrioritaskan}>
                  <ListOrdered className="size-4" aria-hidden="true" />
                  <span>Lihat 35 kab/kota → Prioritaskan</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : isCelahPelaporan ? (
                <div className="space-y-2">
                  <Button className="w-full" variant="outline" onClick={onGoLapor}>
                    <FileCheck className="size-4 text-[#964848]" aria-hidden="true" />
                    <span>Lihat jalur bridging di Lapor</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                  <p className="flex items-start gap-1.5 text-[11px] text-[#6B484E]">
                    <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                    <span>Data kab/kota baru tersedia untuk Jawa Tengah di demo.</span>
                  </p>
                </div>
              ) : (
                <div className="space-y-2 rounded-2xl bg-[#EFE2DD]/75 p-3 text-[11px] text-[#6B484E]">
                  <p className="flex items-start gap-1.5">
                    <Info className="mt-0.5 size-3.5 shrink-0 text-[#3B1B22]" aria-hidden="true" />
                    <span>Data kab/kota baru tersedia untuk Jawa Tengah di demo ini.</span>
                  </p>
                  <button
                    type="button"
                    onClick={onGoPrioritaskan}
                    className="font-semibold text-[#84363C] underline underline-offset-2 hover:text-[#3B1B22] cursor-pointer"
                  >
                    Buka studi kasus 35 kab/kota Jawa Tengah →
                  </button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* D-3: Interval Monte Carlo Kasus Hilang 2022 (Top 20) */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
                Jawa Timur &amp; Jawa Tengah Konsisten di Top-5 Kasus Hilang Meski Penyebut Berubah (Monte Carlo 2022)
              </CardTitle>
              <CardDescription className="text-xs text-[#6B484E]">
                20 provinsi teratas menurut median realokasi estimasi WHO 2022 (interval P5–P95). Titik koral-merah = peluang
                top-5 nasional ≥ 80% (Jawa Timur 100%, Jawa Tengah 99%).
              </CardDescription>
            </div>
            <LabelAsal label="SIMULASI" sumber="Monte Carlo realokasi penyebut 2022" seksi="Seksi 4" klaimId="K-18" />
          </div>
        </CardHeader>
        <CardContent>
          <EChartBox
            height={440}
            option={mcOption}
            ariaLabel="Grafik interval Monte Carlo 20 provinsi dengan kasus TB hilang tertinggi tahun 2022; Jawa Timur dan Jawa Tengah memiliki peluang top-5 di atas 99 persen"
            tableHeaders={["Provinsi", "Median hilang", "P5", "P95", "P(Top-5)"]}
            tableRows={top20Mc.map((r) => [
              r.provinsi,
              fmtInt(r.median),
              fmtInt(r.p5),
              fmtInt(r.p95),
              `${(r.p_top5 * 100).toFixed(1)}%`,
            ])}
          />
        </CardContent>
      </Card>
    </div>
  );
}
