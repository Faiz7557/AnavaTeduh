import { useMemo } from "react";
import { ArrowRight, Compass, FileCheck, HeartPulse, Info, ListOrdered, MapPin, ShieldAlert } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { MATCH_SEGMENT_COLORS, Peta38 } from "@/components/peta-38";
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
  onGoLacakPapua: () => void;
}

const SOROTAN_CEPAT = [
  { prov: "Papua Pegunungan", tag: "Segmen E: 3T (TC 41%, TSR 56%)" },
  { prov: "Kepulauan Riau", tag: "Segmen A: Industri & DM (TC 50%)" },
  { prov: "Jawa Tengah", tag: "Segmen C: 35 Kab/Kota + MILP" },
  { prov: "Aceh", tag: "Segmen B: DPPM Swasta" },
  { prov: "Bengkulu", tag: "Segmen B: TC 48%, DPPM" },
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
  onGoLacakPapua,
}: PetakanModuleProps) {
  const prov = useMemo(
    () =>
      data.provinsi.find((p) => p.provinsi === selectedProv) ??
      data.provinsi.find((p) => p.provinsi === "Papua Pegunungan") ??
      data.provinsi[0],
    [data.provinsi, selectedProv],
  );

  const spv2 = data.modeling_v2.spasial_kausal;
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
          renderItem: (
            _params: unknown,
            api: { value: (i: number) => number; coord: (v: [number, number]) => [number, number] },
          ) => {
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
  const isSegmenA = prov.segmen_match === "A";
  const isSegmenE = prov.segmen_match === "E";
  const matchColor = MATCH_SEGMENT_COLORS[prov.segmen_match]?.color ?? "var(--ink-strong)";

  return (
    <div className="space-y-6">
      {/* Banner wawasan Geografi v2 (TC vs TSR) */}
      <div className="warm-surface flex flex-wrap items-center justify-between gap-3 rounded-[20px] px-4 py-3.5 text-xs">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-wine-soft text-wine-ink">
            <Compass className="size-4" aria-hidden="true" />
          </span>
          <div className="space-y-0.5">
            <p className="font-display text-sm font-bold text-ink">
              Keterpencilan lebih erat berkaitan dengan keberhasilan pengobatan (TSR) daripada penemuan kasus (TC)
            </p>
            <p className="text-ink-soft">
              Pada 38 provinsi (Model 1 v2): korelasi keterpencilan vs TC hanya{" "}
              <AngkaBerlabel
                nilai={`ρ = ${fmtDec(spv2.korelasi_tc_keterpencilan_spearman, 2)}`}
                label="HASIL HITUNG TIM"
                sumber="Spearman keterpencilan geografis vs TC 2025 (38 prov)"
                seksi="Model 1 v2"
                klaimId="K-37"
              />
              , sedangkan vs <strong>TSR 2025</strong> mencapai{" "}
              <AngkaBerlabel
                nilai={`ρ = ${fmtDec(spv2.korelasi_tsr_keterpencilan_spearman, 2)}`}
                label="HASIL HITUNG TIM"
                sumber="Spearman keterpencilan geografis vs TSR 2025 (38 prov)"
                seksi="Model 1 v2"
                klaimId="K-37"
              />
              . Artinya, wilayah 3T butuh paket ganda penemuan + pendampingan OAT 6 bulan, bukan sekadar rontgen keliling.
            </p>
          </div>
        </div>
        <LabelAsal label="HASIL HITUNG TIM" sumber="Model 1 v2, SAR-ML & MATCH" klaimId="K-38" compact />
      </div>

      {/* D-1 & D-2: Peta 38 Provinsi (8/12) + Panel Provinsi & Paket Intervensi MATCH (4/12) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-lg font-bold text-ink">
                  Peta 38 Provinsi: 6 Segmen Paket Intervensi MATCH &amp; Koreksi DOB Papua 2022
                </CardTitle>
                <CardDescription className="mt-0.5 text-xs text-ink-soft">
                  Korelasi ekologis TC 2025 vs kemiskinan P0: ρ ={" "}
                  <AngkaBerlabel
                    nilai={fmtDec(data.nasional.tambahan.rho_tc_kemiskinan.v, 2)}
                    label="HASIL HITUNG TIM"
                    sumber="Spearman 38 provinsi (ekologis)"
                    seksi="Seksi 6"
                    klaimId="K-11"
                  />{" "}
                  , vs IPM: ρ ={" "}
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

            <div className="flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-soft mr-1">
                <MapPin className="size-3.5 text-wine-ink" aria-hidden="true" />
                Sorotan cepat:
              </span>
              {SOROTAN_CEPAT.map((s) => (
                <button
                  key={s.prov}
                  type="button"
                  onClick={() => onSelectProv(s.prov)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer ${
                    prov.provinsi === s.prov
                      ? "bg-primary text-on-fill shadow-xs"
                      : "bg-fill text-ink hover:bg-wine-soft"
                  }`}
                >
                  {s.prov}, <span className="font-normal opacity-90">{s.tag}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* D-2: Panel Provinsi + Kartu Paket Intervensi MATCH */}
        <Card className="flex flex-col justify-between lg:col-span-4">
          <CardHeader className="border-b border-line pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                Panel Provinsi, BPS {prov.kode_bps}
              </span>
              <span className="rounded-full bg-fill px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                {prov.wilayah}
              </span>
            </div>
            <CardTitle className="mt-1 font-display text-2xl font-extrabold text-ink">
              {prov.provinsi}
            </CardTitle>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span
                className="rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-on-fill"
                style={{ backgroundColor: matchColor }}
              >
                Segmen {prov.segmen_match}: {prov.segmen_nama}
              </span>
              {prov.dob_2022 ? (
                <span className="rounded-full bg-plum-soft px-2 py-0.5 text-[10px] font-semibold text-plum-ink ring-1 ring-plum/25">
                  DOB 2022, Koreksi non-induk
                </span>
              ) : null}
              {prov.kaya_tapi_hilang ? (
                <span className="rounded-full bg-ochre-soft px-2 py-0.5 text-[10px] font-semibold text-ochre-ink ring-1 ring-ochre/30">
                  IPM tinggi, penemuan rendah
                </span>
              ) : null}
            </div>
          </CardHeader>

          <CardContent className="flex-1 space-y-3.5 pt-4 text-xs">
            {/* Kartu Paket Intervensi MATCH Otomatis */}
            <div className="rounded-2xl border border-wine/30 bg-wine-soft p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold text-wine-ink">
                  Paket Intervensi MATCH Rekomendasi
                </span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="Segmentasi MATCH 38 prov" seksi="Model 1 v2" klaimId="K-38" compact />
              </div>
              <p className="text-[11.5px] leading-relaxed text-ink">{prov.paket_intervensi}</p>
              <div className="flex flex-wrap items-center justify-between gap-1 pt-1 text-[10.5px] text-ink-soft border-t border-line">
                <span>
                  Kanal utama: <strong className="text-ink">{prov.kanal_utama}</strong>
                </span>
                <span className="font-mono">
                  Keterpencilan: {fmtDec(prov.indeks_keterpencilan, 2)}, ~{fmtInt(prov.jarak_hub_km)} km
                </span>
              </div>
            </div>

            {prov.dob_2022 ? (
              <div className="flex items-start gap-2 rounded-2xl border border-plum/28 bg-plum-soft/75 p-3 text-[11px] text-plum-ink">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-plum-ink" aria-hidden="true" />
                <span>
                  <strong>Koreksi DOB 2022:</strong> Provinsi pemekaran ini tidak mewarisi rasio diagnosis/notifikasi
                  induk 2022 agar tidak salah diklasifikasikan sebagai celah pelaporan SIMRS.
                </span>
              </div>
            ) : null}

            {/* Grid angka inti provinsi */}
            <div className="grid grid-cols-2 gap-2.5">
              <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-ink-soft">TC 2024 → 2025</span>
                  <LabelAsal label="DATA RESMI" sumber="BPS 2024–2025" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-ink">
                  {prov.tc_2024}% → {prov.tc_2025}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-ink-soft">
                    <abbr title="Treatment Success Rate — keberhasilan pengobatan">TSR</abbr> 2025
                  </span>
                  <LabelAsal label="DATA RESMI" sumber="BPS 2025" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-ink">
                  {prov.tsr_2025}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-ink-soft">IPM &amp; Kemiskinan P0</span>
                  <LabelAsal label="DATA RESMI" sumber="BPS" compact />
                </div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-ink">
                  IPM {fmtDec(prov.ipm, 1)}, P0 {fmtDec(prov.p0, 1)}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-ink-soft">Rasio survei ÷ proksi laporan (2023), dugaan, perlu audit lokal</span>
                  <LabelAsal label="HASIL HITUNG TIM" sumber="SKI 2023 ÷ Notif proksi" seksi="Seksi 16a" compact />
                </div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-ink">
                  {prov.rasio_dx_notif != null ? `${fmtDec(prov.rasio_dx_notif, 2)}×` : "Non-induk (DOB)"}
                </div>
              </div>
            </div>

            {/* PAF DM & Rokok */}
            <div data-angka="true" className="rounded-2xl border border-line bg-card p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink-soft">PAF Diabetes &amp; Merokok</span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="SKI 2023 + RR WHO" seksi="Seksi 17" compact />
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-xs tabular-nums text-ink">
                <span>DM: <strong>{fmtDec(prov.paf_dm, 1)}%</strong></span>
                <span>Rokok: <strong>{fmtDec(prov.paf_rokok, 1)}%</strong></span>
                <span>Gabungan: <strong>{fmtDec(prov.paf_gabungan, 1)}%</strong></span>
              </div>
            </div>

            {/* Aksi kontekstual sesuai Segmen MATCH */}
            <div className="pt-1">
              {isJateng ? (
                <Button className="w-full" onClick={onGoPrioritaskan}>
                  <ListOrdered className="size-4" aria-hidden="true" />
                  <span>Lihat 35 kab/kota → Prioritaskan</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : isSegmenE ? (
                <Button className="w-full" onClick={onGoLacakPapua}>
                  <HeartPulse className="size-4" aria-hidden="true" />
                  <span>Buka Simulasi Papua 3T &amp; Retensi OAT di Lacak</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : isSegmenA ? (
                <div className="space-y-2">
                  <Button className="w-full" variant="outline" onClick={onGoLapor}>
                    <FileCheck className="size-4 text-wine-ink" aria-hidden="true" />
                    <span>Buka Audit Rekonsiliasi DPPM di Lapor</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              ) : (
                <div className="space-y-2 rounded-2xl bg-fill/75 p-3 text-[11px] text-ink-soft">
                  <p className="flex items-start gap-1.5">
                    <Info className="mt-0.5 size-3.5 shrink-0 text-ink" aria-hidden="true" />
                    <span>Studi kasus mikro 35 kab/kota tersedia di Jawa Tengah &amp; simulasi 3T di Papua Pegunungan.</span>
                  </p>
                  <button
                    type="button"
                    onClick={onGoPrioritaskan}
                    className="font-semibold text-wine-ink underline underline-offset-2 hover:text-ink cursor-pointer"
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
              <CardTitle className="font-display text-base font-bold text-ink">
                Jawa Timur &amp; Jawa Tengah Konsisten di Top-5 Kasus Hilang Meski Penyebut Berubah (Monte Carlo 2022)
              </CardTitle>
              <CardDescription className="text-xs text-ink-soft">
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
            ariaLabel="Grafik interval Monte Carlo 20 provinsi dengan kasus TB hilang tertinggi tahun 2022"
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
