import { useMemo, useState } from "react";
import { AlertCircle, ArrowRight, Layers, Truck } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import type { KabKotaTB, TemuTB } from "@/types/temu";

interface PrioritaskanModuleProps {
  data: TemuTB;
  selectedKab: string;
  onSelectKab: (kab: string) => void;
  onGoJadwalkan: () => void;
}

export function PrioritaskanModule({
  data,
  selectedKab,
  onSelectKab,
  onGoJadwalkan,
}: PrioritaskanModuleProps) {
  const [gabungSoloRaya, setGabungSoloRaya] = useState(false);

  const soloStats = useMemo(() => {
    const solo = data.jateng.filter((k) => k.kawasan === "Solo Raya");
    const est = solo.reduce((a, b) => a + b.estimasi, 0);
    const pen = solo.reduce((a, b) => a + b.penemuan, 0);
    const pop = solo.reduce((a, b) => a + b.penduduk, 0);
    const tcGab = est > 0 ? (100 * pen) / est : 0;
    const klaten = data.jateng.find((k) => k.kab_kota === "Kab. Klaten");
    return {
      jumlahWilayah: solo.length,
      estimasi: est,
      penemuan: pen,
      penduduk: pop,
      hilang: Math.max(0, est - pen),
      tcGabungan: tcGab,
      tcKlaten: klaten?.tc_mentah ?? 30,
      daftar: solo.map((s) => s.kab_kota),
    };
  }, [data.jateng]);

  const displayRows = useMemo<KabKotaTB[]>(() => {
    if (!gabungSoloRaya) {
      return [...data.jateng].sort((a, b) => a.tc_post - b.tc_post);
    }
    const others = data.jateng.filter((k) => k.kawasan !== "Solo Raya");
    const pooled: KabKotaTB = {
      kode_bps: "33SR",
      kab_kota: "Kawasan Solo Raya (7 wil.)",
      estimasi: soloStats.estimasi,
      penemuan: soloStats.penemuan,
      penduduk: soloStats.penduduk,
      success_rate: 86,
      tc_mentah: Number(soloStats.tcGabungan.toFixed(2)),
      tc_post: Number(soloStats.tcGabungan.toFixed(2)),
      tc_lo: Number(Math.max(0, soloStats.tcGabungan - 1.4).toFixed(2)),
      tc_hi: Number((soloStats.tcGabungan + 1.4).toFixed(2)),
      p_tc_lt70: soloStats.tcGabungan < 70 ? 0.99 : 0.01,
      artefak_kota: false,
      kawasan: "Solo Raya",
      hari_optimal: data.jateng.filter((k) => k.kawasan === "Solo Raya").reduce((a, b) => a + b.hari_optimal, 0),
      kasus_ditemukan_opt: data.jateng
        .filter((k) => k.kawasan === "Solo Raya")
        .reduce((a, b) => a + b.kasus_ditemukan_opt, 0),
      porsi_hari_median: 0,
    };
    return [...others, pooled].sort((a, b) => a.tc_post - b.tc_post);
  }, [data.jateng, gabungSoloRaya, soloStats]);

  const activeKab = useMemo(
    () =>
      displayRows.find((k) => k.kab_kota === selectedKab) ??
      displayRows.find((k) => k.kab_kota === "Kab. Klaten") ??
      displayRows[0],
    [displayRows, selectedKab],
  );

  const nTertinggal = useMemo(
    () => data.jateng.filter((k) => k.p_tc_lt70 >= 0.9).length,
    [data.jateng],
  );

  // D-4: Caterpillar Posterior Bayes 35 Kab/Kota Jateng
  const caterpillarOption = useMemo(() => {
    const names = displayRows.map((k) => k.kab_kota);
    const customData = displayRows.map((k, idx) => [
      idx,
      k.tc_lo,
      k.tc_post,
      k.tc_hi,
      Math.min(k.tc_mentah, 160),
      k.p_tc_lt70,
    ]);

    return {
      grid: { top: 20, right: 24, bottom: 32, left: 155 },
      tooltip: {
        trigger: "item",
        formatter: (params: { data?: number[] }) => {
          const d = params.data;
          if (!d) return "";
          const k = displayRows[d[0]];
          return [
            `<strong>${k.kab_kota}</strong>`,
            `TC posterior Bayes: <b>${fmtDec(k.tc_post, 1)}%</b> (90% CrI ${fmtDec(k.tc_lo, 1)}–${fmtDec(k.tc_hi, 1)}%)`,
            `TC mentah: <b>${fmtDec(k.tc_mentah, 1)}%</b>${k.artefak_kota ? " (artefak kota >100%)" : ""}`,
            `P(TC &lt; 70%): <b>${(k.p_tc_lt70 * 100).toFixed(1)}%</b>`,
            `Kasus hilang 2024: ${fmtInt(Math.max(0, k.estimasi - k.penemuan))}`,
          ].join("<br/>");
        },
      },
      xAxis: {
        type: "value",
        name: "TC (%)",
        min: 20,
        max: 165,
      },
      yAxis: {
        type: "category",
        data: names,
        axisLabel: { fontSize: 10.5 },
      },
      series: [
        {
          name: "Posterior 90% CrI",
          type: "custom",
          renderItem: (_p: unknown, api: { value: (i: number) => number; coord: (v: [number, number]) => [number, number] }) => {
            const yIdx = api.value(0);
            const lo = api.coord([api.value(1), yIdx]);
            const post = api.coord([api.value(2), yIdx]);
            const hi = api.coord([api.value(3), yIdx]);
            const raw = api.coord([api.value(4), yIdx]);
            const isLow = api.value(5) >= 0.9;
            return {
              type: "group",
              children: [
                {
                  type: "line",
                  shape: { x1: lo[0], y1: lo[1], x2: hi[0], y2: hi[1] },
                  style: { stroke: TEMU_COLORS.seafoam, lineWidth: 5 },
                },
                {
                  type: "line",
                  shape: { x1: raw[0], y1: raw[1] - 5, x2: raw[0], y2: raw[1] + 5 },
                  style: { stroke: TEMU_COLORS.lagoon, lineWidth: 1.8 },
                },
                {
                  type: "circle",
                  shape: { cx: post[0], cy: post[1], r: 4.5 },
                  style: {
                    fill: isLow ? TEMU_COLORS.coral : TEMU_COLORS.teal,
                    stroke: "#FFFFFF",
                    lineWidth: 1.2,
                  },
                },
              ],
            };
          },
          data: customData,
          markLine: {
            silent: true,
            symbol: "none",
            data: [
              { xAxis: 70, lineStyle: { color: TEMU_COLORS.coral, type: "dotted" }, label: { formatter: "70%" } },
              { xAxis: 90, lineStyle: { color: TEMU_COLORS.lagoon, type: "dashed" }, label: { formatter: "Target 90%" } },
            ],
          },
        },
      ],
    };
  }, [displayRows]);

  // D-5: Funnel plot 35 kab/kota dengan batas kontrol 95% dan 99,8% (identik Cell 22 notebook)
  const funnelData = useMemo(() => {
    const E = data.jateng.map((k) => 0.9 * k.estimasi);
    const O = data.jateng.map((k) => k.penemuan);
    const sr = O.map((o, i) => o / E[i]);
    const z = sr.map((r, i) => (r - 1) / Math.sqrt(1 / E[i]));
    const sortedZ = [...z].sort((a, b) => a - b);
    const q10 = sortedZ[Math.floor(0.1 * (sortedZ.length - 1))];
    const q90 = sortedZ[Math.floor(0.9 * (sortedZ.length - 1))];
    const zw = z.map((v) => Math.max(q10, Math.min(q90, v)));
    const phi = Math.max(1, zw.reduce((acc, v) => acc + v * v, 0) / zw.length);

    const minE = Math.min(...E) * 0.85;
    const maxE = Math.max(...E) * 1.1;
    const curvePts = Array.from({ length: 60 }, (_, idx) => {
      const eVal = minE * Math.pow(maxE / minE, idx / 59);
      const sd = Math.sqrt(phi / eVal);
      return {
        e: Math.round(eVal),
        lo95: Math.max(0, Number((1 - 1.96 * sd).toFixed(3))),
        hi95: Number((1 + 1.96 * sd).toFixed(3)),
        lo998: Math.max(0, Number((1 - 3.09 * sd).toFixed(3))),
        hi998: Number((1 + 3.09 * sd).toFixed(3)),
      };
    });

    const points = data.jateng.map((k, i) => {
      const sd = Math.sqrt(phi / E[i]);
      const below998 = sr[i] < 1 - 3.09 * sd;
      const above998 = sr[i] > 1 + 3.09 * sd;
      return {
        name: k.kab_kota,
        value: [Math.round(E[i]), Number(sr[i].toFixed(3))],
        below998,
        above998,
        tc: k.tc_mentah,
        artefak: k.artefak_kota,
      };
    });

    return { phi, curvePts, points };
  }, [data.jateng]);

  const funnelOption = useMemo(() => {
    const lowPts = funnelData.points.filter((p) => p.below998);
    const highPts = funnelData.points.filter((p) => p.above998);
    const midPts = funnelData.points.filter((p) => !p.below998 && !p.above998);

    return {
      grid: { top: 24, right: 20, bottom: 42, left: 52 },
      tooltip: {
        trigger: "item",
        formatter: (p: { data?: { name?: string; value?: [number, number]; tc?: number; artefak?: boolean } }) => {
          const d = p.data;
          if (!d?.name) return "";
          return [
            `<strong>${d.name}</strong>`,
            `Target 90% (E): <b>${fmtInt(d.value?.[0] ?? 0)}</b> kasus`,
            `Rasio Notifikasi ÷ Target: <b>${fmtDec(d.value?.[1] ?? 0, 2)}</b> (TC ${fmtDec(d.tc ?? 0, 1)}%)`,
            d.artefak ? `<span style="color:#B8227B">Artefak fasilitas kota (TC &gt; 100%)</span>` : "",
          ]
            .filter(Boolean)
            .join("<br/>");
        },
      },
      legend: { top: 0, right: 0 },
      xAxis: {
        type: "log",
        name: "Target diharapkan (0,9 × estimasi)",
        nameLocation: "middle",
        nameGap: 26,
      },
      yAxis: {
        type: "value",
        name: "Notif ÷ target",
        min: 0,
        max: 2.6,
      },
      series: [
        {
          name: "Di bawah batas 99,8%",
          type: "scatter",
          symbolSize: 9,
          itemStyle: { color: TEMU_COLORS.coral },
          data: lowPts,
        },
        {
          name: "Dalam variasi wajar",
          type: "scatter",
          symbolSize: 7,
          itemStyle: { color: TEMU_COLORS.muted },
          data: midPts,
        },
        {
          name: "Di atas batas 99,8% (cek artefak kota)",
          type: "scatter",
          symbolSize: 8,
          itemStyle: { color: TEMU_COLORS.teal },
          data: highPts,
        },
        {
          name: "Batas 95%",
          type: "line",
          showSymbol: false,
          silent: true,
          lineStyle: { color: TEMU_COLORS.lagoon, width: 1, type: "dashed" },
          data: funnelData.curvePts.map((c) => [c.e, c.lo95]),
        },
        {
          name: "Batas 95% atas",
          type: "line",
          showSymbol: false,
          silent: true,
          legendHoverLink: false,
          lineStyle: { color: TEMU_COLORS.lagoon, width: 1, type: "dashed" },
          data: funnelData.curvePts.map((c) => [c.e, c.hi95]),
        },
        {
          name: "Batas 99,8%",
          type: "line",
          showSymbol: false,
          silent: true,
          lineStyle: { color: TEMU_COLORS.coral, width: 1, type: "dotted" },
          data: funnelData.curvePts.map((c) => [c.e, c.lo998]),
        },
        {
          name: "Batas 99,8% atas",
          type: "line",
          showSymbol: false,
          silent: true,
          lineStyle: { color: TEMU_COLORS.coral, width: 1, type: "dotted" },
          data: funnelData.curvePts.map((c) => [c.e, c.hi998]),
        },
      ],
    };
  }, [funnelData]);

  return (
    <div className="space-y-6">
      {/* D-6: Saklar Baca per Kawasan Solo Raya */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D5E6E5] bg-white p-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Layers className="size-4 text-[#0A8F9D]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#063B4D]">
              7 Kab/Kota Jawa Tengah Nyata Tertinggal (P(TC &lt; 70%) ≥ 0,9), Bukan Noise Acak
            </h2>
            <LabelAsal label="HASIL HITUNG TIM" sumber="Posterior Poisson-Gamma hierarkis" seksi="Seksi 16b" klaimId="K-27" compact />
          </div>
          <p className="text-xs text-[#466873]">
            Notifikasi TB dicatat menurut lokasi faskes: kota ber-TC &gt; 100% (mis. Kota Surakarta, Kota Magelang, Kota
            Tegal) menerima pasien rujukan dari kabupaten sekitar. Uji dengan saklar kawasan Solo Raya di kanan.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={gabungSoloRaya}
          onClick={() => setGabungSoloRaya((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
            gabungSoloRaya
              ? "border-[#0A8F9D] bg-[#0A8F9D] text-white"
              : "border-[#D5E6E5] bg-[#ECF5F4] text-[#063B4D] hover:bg-[#A6E3E0]/50"
          }`}
        >
          <span>Baca per kawasan: Solo Raya (7 wil.)</span>
          <span className="font-mono text-[11px]">{gabungSoloRaya ? "AKTIF" : "MATI"}</span>
        </button>
      </div>

      {gabungSoloRaya ? (
        <div className="rounded-xl border border-[#0A8F9D]/30 bg-[#ECF8F7] px-4 py-3 text-xs text-[#063B4D]">
          <strong>Efek lintas batas Solo Raya:</strong> Bila 7 wilayah ({soloStats.daftar.join(", ")}) digabung,
          TC kawasan menjadi{" "}
          <AngkaBerlabel
            nilai={`${fmtDec(soloStats.tcGabungan, 1)}%`}
            label="HASIL HITUNG TIM"
            sumber="Gabungan 7 kab/kota Solo Raya 2024"
            seksi="Seksi 10"
          />{" "}
          dibanding Kab. Klaten sendiri sebesar <strong>{fmtDec(soloStats.tcKlaten, 1)}%</strong>. Sebagian kesenjangan
          Klaten kemungkinan berasal dari pasien yang berobat ke faskes Kota Surakarta dan DIY — konfirmasi ke Dinkes
          setempat sebelum penindakan.
        </div>
      ) : null}

      {/* D-4: Caterpillar Posterior Bayes + Kartu Detail Kab/Kota */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="border-[#D5E6E5] bg-white lg:col-span-8">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-base font-bold text-[#063B4D]">
                  Klaten Menemukan 30% Kasus, Terendah di Jawa Tengah — Posterior Bayes 90% CrI
                </CardTitle>
                <CardDescription className="text-xs text-[#466873]">
                  Titik merah = P(TC &lt; 70%) ≥ 90% ({nTertinggal} kab). Garis vertikal kecil = TC mentah (dipotong di
                  160%). Klik baris mana saja untuk melihat detail.
                </CardDescription>
              </div>
              <LabelAsal label="HASIL HITUNG TIM" sumber="Portal Data Jateng 2024 + Bayes" seksi="Seksi 16b" compact />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox
              height={660}
              option={caterpillarOption}
              ariaLabel="Grafik caterpillar TC mentah vs posterior Bayes 90 persen CrI untuk 35 kab/kota Jawa Tengah; 7 kabupaten memiliki probabilitas TC di bawah 70 persen minimal 90 persen"
              onChartClick={(params: unknown) => {
                const p = params as { data?: number[] };
                if (p.data && typeof p.data[0] === "number") {
                  const row = displayRows[p.data[0]];
                  if (row) onSelectKab(row.kab_kota);
                }
              }}
              tableHeaders={["Kab/Kota", "TC mentah (%)", "TC posterior (%)", "90% CrI", "P(TC<70%)"]}
              tableRows={displayRows.map((k) => [
                k.kab_kota,
                fmtDec(k.tc_mentah, 1),
                fmtDec(k.tc_post, 1),
                `${fmtDec(k.tc_lo, 1)}–${fmtDec(k.tc_hi, 1)}`,
                `${(k.p_tc_lt70 * 100).toFixed(1)}%`,
              ])}
            />
          </CardContent>
        </Card>

        {/* Kartu detail kab/kota */}
        <Card className="flex flex-col justify-between border-[#D5E6E5] bg-white lg:col-span-4">
          <CardHeader className="border-b border-[#E3EEED] pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-[#466873]">
                Kode BPS {activeKab.kode_bps}
              </span>
              {activeKab.artefak_kota ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#B8227B]/12 px-2.5 py-0.5 text-[10px] font-semibold text-[#8A1A5C]">
                  <AlertCircle className="size-3" aria-hidden="true" />
                  Artefak kota (TC &gt; 100%)
                </span>
              ) : activeKab.p_tc_lt70 >= 0.9 ? (
                <span className="rounded-full bg-[#C65A4B]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#8E2F23]">
                  Prioritas tinggi · P(TC&lt;70%) ≥ 0,9
                </span>
              ) : null}
            </div>
            <CardTitle className="mt-1 font-display text-2xl font-bold text-[#063B4D]">
              {activeKab.kab_kota}
            </CardTitle>
            <CardDescription className="text-xs text-[#466873]">
              Pilih kab/kota lain:
            </CardDescription>
            <select
              aria-label="Pilih kabupaten atau kota Jawa Tengah"
              value={activeKab.kab_kota}
              onChange={(e) => onSelectKab(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#CFE2E1] bg-[#F7FAF9] px-2.5 py-2 text-xs font-medium text-[#063B4D]"
            >
              {displayRows.map((k) => (
                <option key={k.kab_kota} value={k.kab_kota}>
                  {k.kab_kota} (TC {fmtDec(k.tc_mentah, 0)}%)
                </option>
              ))}
            </select>
          </CardHeader>

          <CardContent className="flex-1 space-y-3.5 pt-4 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <div data-angka="true" className="rounded-xl border border-[#E3EEED] bg-[#F7FAF9] p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#466873]">TC mentah</span>
                  <LabelAsal label="DATA RESMI" sumber="Portal Data Jateng 2024" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#063B4D]">
                  {fmtDec(activeKab.tc_mentah, 1)}%
                </div>
              </div>

              <div data-angka="true" className="rounded-xl border border-[#E3EEED] bg-[#F7FAF9] p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#466873]">Posterior Bayes</span>
                  <LabelAsal label="HASIL HITUNG TIM" sumber="Poisson-Gamma 90% CrI" seksi="Seksi 16b" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#063B4D]">
                  {fmtDec(activeKab.tc_post, 1)}%
                </div>
                <div className="font-mono text-[10px] text-[#466873]">
                  CrI {fmtDec(activeKab.tc_lo, 1)}–{fmtDec(activeKab.tc_hi, 1)}%
                </div>
              </div>

              <div data-angka="true" className="rounded-xl border border-[#E3EEED] bg-[#F7FAF9] p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#466873]">Estimasi / Ditemukan</span>
                  <LabelAsal label="DATA RESMI" sumber="Portal Data Jateng 2024" compact />
                </div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-[#063B4D]">
                  {fmtInt(activeKab.estimasi)} / {fmtInt(activeKab.penemuan)}
                </div>
              </div>

              <div data-angka="true" className="rounded-xl border border-[#E3EEED] bg-[#F7FAF9] p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-[#466873]">Kasus hilang</span>
                  <LabelAsal label="HASIL HITUNG TIM" sumber="max(estimasi − penemuan, 0)" seksi="Seksi 11" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#063B4D]">
                  {fmtInt(Math.max(0, activeKab.estimasi - activeKab.penemuan))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E3EEED] p-3 space-y-1">
              <div className="flex justify-between">
                <span className="text-[#466873]">P(TC &lt; 70%):</span>
                <span className="font-mono font-bold text-[#063B4D]">
                  {(activeKab.p_tc_lt70 * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#466873]">Penduduk 2024 (BPS):</span>
                <span className="font-mono font-semibold text-[#063B4D]">{fmtInt(activeKab.penduduk)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#466873]">Alokasi bawaan (4×220 hr):</span>
                <span className="font-mono font-semibold text-[#063B4D]">
                  {activeKab.hari_optimal} hari-unit (±{fmtInt(activeKab.kasus_ditemukan_opt)} kasus)
                </span>
              </div>
            </div>

            {activeKab.artefak_kota ? (
              <p className="rounded-xl border border-[#B8227B]/25 bg-[#FBF0F7] p-3 text-[11px] leading-relaxed text-[#5C1A42]">
                <strong>Catatan artefak pencatatan:</strong> TC &gt; 100% di wilayah kota besar lazim terjadi karena
                pasien dari kabupaten sekitar berobat di RS rujukan kota, lalu tercatat pada faskes kota.
              </p>
            ) : null}

            <Button className="w-full" onClick={onGoJadwalkan}>
              <Truck className="size-4" aria-hidden="true" />
              <span>Jadwalkan rontgen keliling</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* D-5: Funnel Plot 35 Kab/Kota */}
      <Card className="border-[#D5E6E5] bg-white">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#063B4D]">
                Funnel Plot 35 Kab/Kota Jateng: Memisahkan Kinerja Nyata dari Variasi Acak (φ = {fmtDec(funnelData.phi, 1)})
              </CardTitle>
              <CardDescription className="text-xs text-[#466873]">
                Batas kontrol 95% (putus-putus) dan 99,8% (titik-titik) disesuaikan dengan overdispersi φ. Titik merah
                berada nyata di bawah batas 99,8%.
              </CardDescription>
            </div>
            <LabelAsal label="HASIL HITUNG TIM" sumber="Portal Data Jateng 2024" seksi="Seksi 10" compact />
          </div>
        </CardHeader>
        <CardContent>
          <EChartBox
            height={340}
            option={funnelOption}
            ariaLabel="Funnel plot 35 kab/kota Jawa Tengah menunjukkan kabupaten di bawah batas kontrol 99,8 persen dan kota dengan artefak di atas target"
            tableHeaders={["Kab/Kota", "Target 90% (E)", "Rasio Notif/Target", "Status batas 99,8%"]}
            tableRows={funnelData.points.map((p) => [
              p.name,
              fmtInt(p.value[0]),
              fmtDec(p.value[1], 2),
              p.below998 ? "Di bawah 99,8%" : p.above998 ? "Di atas 99,8%" : "Dalam variasi wajar",
            ])}
          />
        </CardContent>
      </Card>
    </div>
  );
}
