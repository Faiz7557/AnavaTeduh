import { useMemo } from "react";
import { ArrowRight, FileSearch, HeartPulse, ListOrdered, MapPin, ShieldAlert, Truck } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { Peta38, WAJAH, wajahDari } from "@/components/peta-38";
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
  onGoCocokkan: () => void;
  onGoJadwalkan: () => void;
  onGoLacakPapua: () => void;
}

const SOROTAN_CEPAT = [
  { prov: "Banten", tag: "lulus target, laporan bocor" },
  { prov: "Jawa Tengah", tag: "35 kabupaten/kota" },
  { prov: "Kepulauan Riau", tag: "penemuan 50%" },
  { prov: "Papua Pegunungan", tag: "dua kali tertinggal" },
];

export function PetakanModule({
  data,
  geojson,
  lapisan,
  selectedProv,
  onChangeLapisan,
  onSelectProv,
  onGoPrioritaskan,
  onGoCocokkan,
  onGoJadwalkan,
  onGoLacakPapua,
}: PetakanModuleProps) {
  const prov = useMemo(
    () =>
      data.provinsi.find((p) => p.provinsi === selectedProv) ??
      data.provinsi.find((p) => p.provinsi === "Papua Pegunungan") ??
      data.provinsi[0],
    [data.provinsi, selectedProv],
  );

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
          encode: { x: [1, 2, 3], y: 0 },
          data: customData,
        },
      ],
    };
  }, [top20Mc]);

  const isJateng = prov.provinsi === "Jawa Tengah";
  const wajah = wajahDari(prov.provinsi);

  return (
    <div className="space-y-6">
      {/* Empat wajah: jembatan dari peta ke langkah pertama */}
      <section aria-labelledby="wajah-heading">
        <h2 id="wajah-heading" className="text-2xl font-semibold tracking-[-0.02em]">Empat wajah, empat langkah pertama</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WAJAH.map((w) => (
            <button key={w.id} type="button" aria-pressed={wajah.id === w.id} onClick={() => { onChangeLapisan("wajah"); if (wajah.id !== w.id) onSelectProv(w.anggota[0]); }} data-angka="true" className={`cursor-pointer rounded-[20px] border bg-card p-4 text-left ${wajah.id === w.id ? "border-ink" : "border-line hover:border-line-strong"}`}>
              <span className="flex items-center gap-2 text-sm font-semibold text-ink"><span className="size-3 rounded-full" style={{ background: w.warna }} />{w.nama}</span>
              <span className="mt-3 block font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">{w.langkah}</span>
              <span className="mt-2 block text-sm text-ink-soft">{w.n} provinsi. Penemuan {fmtDec(w.tc, 0)}%, sembuh {fmtDec(w.tsr, 0)}%.</span>
              <span data-label="HASIL HITUNG TIM" className="sr-only">Hasil hitung tim, median klaster 2024–2025</span>
            </button>
          ))}
        </div>
      </section>

      {/* D-1 & D-2: Peta 38 Provinsi (8/12) + Panel Provinsi & Paket Intervensi MATCH (4/12) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-lg font-bold text-ink">
                  Peta 38 provinsi menurut wajahnya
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
              <span className="inline-flex items-center gap-1.5 rounded-full bg-fill px-2.5 py-0.5 text-xs font-semibold text-ink">
                <span className="size-2.5 rounded-full" style={{ background: wajah.warna }} />
                {wajah.nama}
              </span>
              {prov.dob_2022 ? (
                <span className="rounded-full bg-plum-soft px-2 py-0.5 text-[10px] font-semibold text-plum-ink ring-1 ring-plum/25">
                  DOB 2022, Koreksi non-induk
                </span>
              ) : null}
            </div>
          </CardHeader>

          <CardContent className="flex-1 space-y-3.5 pt-4 text-xs">
            <div data-angka="true" className="space-y-1.5 rounded-2xl bg-wine-soft p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-wine-ink">Mulai dari: {wajah.langkah}</span>
                <LabelAsal label="HASIL HITUNG TIM" sumber="Klaster K-Means 38 provinsi. Langkah adalah usulan tim, belum diuji di lapangan." compact />
              </div>
              <p className="text-sm leading-relaxed text-ink">{wajah.alasan}</p>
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
                  <span className="text-[11px] text-ink-soft">Rasio survei ÷ laporan</span>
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

            <div className="space-y-2 pt-1">
              {wajah.langkah === "Cocokkan" ? (
                <Button className="w-full" onClick={onGoCocokkan}>
                  <FileSearch className="size-4" aria-hidden="true" />
                  <span>Buka meja Cocokkan</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : wajah.langkah === "Cari" ? (
                <Button className="w-full" onClick={onGoJadwalkan}>
                  <Truck className="size-4" aria-hidden="true" />
                  <span>Lihat contoh jadwal mobil rontgen</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button className="w-full" onClick={onGoLacakPapua}>
                  <HeartPulse className="size-4" aria-hidden="true" />
                  <span>Lihat contoh pendampingan di Papua</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              )}
              {isJateng ? (
                <Button className="w-full" variant="outline" onClick={onGoPrioritaskan}>
                  <ListOrdered className="size-4" aria-hidden="true" />
                  <span>Lihat 35 kabupaten/kota</span>
                </Button>
              ) : null}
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
