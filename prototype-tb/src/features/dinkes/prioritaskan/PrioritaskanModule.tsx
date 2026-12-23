import { useMemo, useState } from "react";
import { AlertCircle, ArrowRight, Compass, Layers, ShieldAlert, Truck } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import { loadPrioritasBridge, savePrioritasBridge } from "@/lib/sesi";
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
  const initialBridge = loadPrioritasBridge();
  const [koreksiGravitasi, setKoreksiGravitasi] = useState<boolean>(initialBridge.koreksiLintasBatas);
  const [gabungSoloRaya, setGabungSoloRaya] = useState<boolean>(initialBridge.hanyaSoloRaya);

  const soloStats = useMemo(() => {
    const solo = data.jateng.filter((k) => k.kawasan === "Solo Raya");
    const est = solo.reduce((a, b) => a + b.estimasi, 0);
    const pen = solo.reduce((a, b) => a + b.penemuan, 0);
    const pop = solo.reduce((a, b) => a + b.penduduk, 0);
    const tcGab = est > 0 ? (100 * pen) / est : 0;
    const klaten = data.jateng.find((k) => k.kab_kota === "Kab. Klaten");
    const kabSemarang = data.jateng.find((k) => k.kab_kota === "Kab. Semarang");
    return {
      jumlahWilayah: solo.length,
      estimasi: est,
      penemuan: pen,
      penduduk: pop,
      hilang: Math.max(0, est - pen),
      tcGabungan: tcGab,
      tcKlaten: klaten?.tc_mentah ?? 30.2,
      tcKlatenKoreksi: klaten?.tc_terkoreksi ?? 35.7,
      tcSemarangMentah: kabSemarang?.tc_mentah ?? 55.4,
      tcSemarangKoreksi: kabSemarang?.tc_terkoreksi ?? 86.6,
      daftar: solo.map((s) => s.kab_kota),
    };
  }, [data.jateng]);

  const over100List = useMemo(
    () => data.jateng.filter((k) => k.tc_mentah > 100).sort((a, b) => b.tc_mentah - a.tc_mentah),
    [data.jateng],
  );

  const displayRows = useMemo<KabKotaTB[]>(() => {
    const sortKey = (k: KabKotaTB) => (koreksiGravitasi ? k.tc_terkoreksi : k.tc_post);
    if (!gabungSoloRaya) {
      return [...data.jateng].sort((a, b) => sortKey(a) - sortKey(b));
    }
    const others = data.jateng.filter((k) => k.kawasan !== "Solo Raya");
    const soloKabs = data.jateng.filter((k) => k.kawasan === "Solo Raya");
    const pooled: KabKotaTB = {
      kode_bps: "33SR",
      kab_kota: "Kawasan Solo Raya (7 wil.)",
      estimasi: soloStats.estimasi,
      penemuan: soloStats.penemuan,
      penduduk: soloStats.penduduk,
      success_rate: 86,
      tc_mentah: Number(soloStats.tcGabungan.toFixed(2)),
      tc_terkoreksi: Number(soloStats.tcGabungan.toFixed(2)),
      hilang_terkoreksi: soloStats.hilang,
      tc_post: Number(soloStats.tcGabungan.toFixed(2)),
      tc_lo: Number(Math.max(0, soloStats.tcGabungan - 1.4).toFixed(2)),
      tc_hi: Number((soloStats.tcGabungan + 1.4).toFixed(2)),
      p_tc_lt70: soloStats.tcGabungan < 70 ? 0.99 : 0.01,
      artefak_kota: false,
      kawasan: "Solo Raya",
      hari_optimal: soloKabs.reduce((a, b) => a + b.hari_optimal, 0),
      kasus_ditemukan_opt: soloKabs.reduce((a, b) => a + b.kasus_ditemukan_opt, 0),
      porsi_hari_median: 0,
      mesin_tcm_est: soloKabs.reduce((a, b) => a + b.mesin_tcm_est, 0),
      kapasitas_tcm_acf_hari: soloKabs.reduce((a, b) => a + b.kapasitas_tcm_acf_hari, 0),
      batas_hari_tcm: 220,
      hari_milp_adil_v2b: soloKabs.reduce((a, b) => a + b.hari_milp_adil_v2b, 0),
      kasus_milp_adil_v2b: soloKabs.reduce((a, b) => a + b.kasus_milp_adil_v2b, 0),
      orang_kontak_v2b: soloKabs.reduce((a, b) => a + b.orang_kontak_v2b, 0),
      orang_dm_v2b: soloKabs.reduce((a, b) => a + b.orang_dm_v2b, 0),
      orang_industri_v2b: soloKabs.reduce((a, b) => a + b.orang_industri_v2b, 0),
      orang_umum_v2b: soloKabs.reduce((a, b) => a + b.orang_umum_v2b, 0),
      lat: -7.57,
      lon: 110.82,
    };
    return [...others, pooled].sort((a, b) => sortKey(a) - sortKey(b));
  }, [data.jateng, gabungSoloRaya, koreksiGravitasi, soloStats]);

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

  const handleToggleGravitasi = () => {
    setKoreksiGravitasi((prev) => {
      const next = !prev;
      savePrioritasBridge({ koreksiLintasBatas: next, hanyaSoloRaya: gabungSoloRaya });
      return next;
    });
  };

  const handleToggleSolo = () => {
    setGabungSoloRaya((prev) => {
      const next = !prev;
      savePrioritasBridge({ koreksiLintasBatas: koreksiGravitasi, hanyaSoloRaya: next });
      return next;
    });
  };

  const handleGoJadwalkan = () => {
    savePrioritasBridge({ koreksiLintasBatas: koreksiGravitasi, hanyaSoloRaya: gabungSoloRaya });
    onGoJadwalkan();
  };

  // Caterpillar Posterior Bayes + penanda TC terkoreksi gravitasi lintas batas
  const caterpillarOption = useMemo(() => {
    const names = displayRows.map((k) => k.kab_kota);
    const customData = displayRows.map((k, idx) => [
      idx,
      k.tc_lo,
      k.tc_post,
      k.tc_hi,
      Math.min(koreksiGravitasi ? k.tc_terkoreksi : k.tc_mentah, 160),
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
            `TC mentah: <b>${fmtDec(k.tc_mentah, 1)}%</b>`,
            `TC terkoreksi lintas batas: <b>${fmtDec(k.tc_terkoreksi, 1)}%</b> [SIMULASI]`,
            `P(TC &lt; 70%): <b>${(k.p_tc_lt70 * 100).toFixed(1)}%</b>`,
            `Alokasi MILP Adil v2b: <b>${k.hari_milp_adil_v2b} hari-unit</b>`,
          ].join("<br/>");
        },
      },
      xAxis: { type: "value", name: "TC (%)", min: 20, max: 165 },
      yAxis: { type: "category", data: names, axisLabel: { fontSize: 10.5 } },
      series: [
        {
          name: "Posterior 90% CrI",
          type: "custom",
          renderItem: (
            _p: unknown,
            api: { value: (i: number) => number; coord: (v: [number, number]) => [number, number] },
          ) => {
            const yIdx = api.value(0);
            const lo = api.coord([api.value(1), yIdx]);
            const post = api.coord([api.value(2), yIdx]);
            const hi = api.coord([api.value(3), yIdx]);
            const markerX = api.coord([api.value(4), yIdx]);
            const isLow = api.value(5) >= 0.9;
            return {
              type: "group",
              children: [
                {
                  type: "line",
                  shape: { x1: lo[0], y1: lo[1], x2: hi[0], y2: hi[1] },
                  style: { stroke: TEMU_COLORS.blushLeft, lineWidth: 5 },
                },
                {
                  type: "circle",
                  shape: { cx: post[0], cy: post[1], r: 4.2 },
                  style: {
                    fill: isLow ? TEMU_COLORS.coral : TEMU_COLORS.sage,
                    stroke: "#FFFDFC",
                    lineWidth: 1.2,
                  },
                },
                {
                  type: "polygon",
                  shape: {
                    points: [
                      [markerX[0], markerX[1] - 5],
                      [markerX[0] + 4.5, markerX[1]],
                      [markerX[0], markerX[1] + 5],
                      [markerX[0] - 4.5, markerX[1]],
                    ],
                  },
                  style: {
                    fill: koreksiGravitasi ? "#3B1B22" : TEMU_COLORS.muted,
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
              { xAxis: 90, lineStyle: { color: TEMU_COLORS.oxbloodDeep, type: "dashed" }, label: { formatter: "Target 90%" } },
            ],
          },
        },
      ],
    };
  }, [displayRows, koreksiGravitasi]);

  // Funnel plot 35 kab/kota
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
        artefak: k.tc_mentah > 100,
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
            d.artefak ? `<span style="color:#862B62">TC &gt; 100%: cek rujukan kota &amp; audit overdiagnosis klinis</span>` : "",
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
      yAxis: { type: "value", name: "Notif ÷ target", min: 0, max: 2.6 },
      series: [
        { name: "Di bawah batas 99,8%", type: "scatter", symbolSize: 9, itemStyle: { color: TEMU_COLORS.coral }, data: lowPts },
        { name: "Dalam variasi wajar", type: "scatter", symbolSize: 7, itemStyle: { color: TEMU_COLORS.muted }, data: midPts },
        { name: "Di atas batas 99,8% (audit rujukan/klinis)", type: "scatter", symbolSize: 8, itemStyle: { color: TEMU_COLORS.sage }, data: highPts },
        { name: "Batas 95%", type: "line", showSymbol: false, silent: true, lineStyle: { color: TEMU_COLORS.oxbloodDeep, width: 1, type: "dashed" }, data: funnelData.curvePts.map((c) => [c.e, c.lo95]) },
        { name: "Batas 95% atas", type: "line", showSymbol: false, silent: true, legendHoverLink: false, lineStyle: { color: TEMU_COLORS.oxbloodDeep, width: 1, type: "dashed" }, data: funnelData.curvePts.map((c) => [c.e, c.hi95]) },
        { name: "Batas 99,8%", type: "line", showSymbol: false, silent: true, lineStyle: { color: TEMU_COLORS.coral, width: 1, type: "dotted" }, data: funnelData.curvePts.map((c) => [c.e, c.lo998]) },
        { name: "Batas 99,8% atas", type: "line", showSymbol: false, silent: true, lineStyle: { color: TEMU_COLORS.coral, width: 1, type: "dotted" }, data: funnelData.curvePts.map((c) => [c.e, c.hi998]) },
      ],
    };
  }, [funnelData]);

  return (
    <div className="space-y-6">
      {/* Header & Saklar Lintas Batas + Solo Raya (tersambung langsung ke Jadwalkan) */}
      <div className="warm-surface flex flex-col gap-3 rounded-[20px] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Layers className="size-4 text-wine-ink" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-ink">
              7 Kab/Kota Jawa Tengah Nyata Tertinggal (P(TC &lt; 70%) ≥ 0,9) — Koreksi Lintas Batas Memisahkan Artefak Kota
            </h2>
            <LabelAsal label="HASIL HITUNG TIM" sumber="Posterior Bayes + Model Gravitasi v2" seksi="Seksi 16b & Model 2 v2" klaimId="K-43" compact />
          </div>
          <p className="text-xs text-ink-soft">
            Model gravitasi merealokasikan surplus 6 kota rujukan ke kabupaten tetangga: <strong>Kab. Semarang</strong> melompat{" "}
            {fmtDec(soloStats.tcSemarangMentah, 1)}% → <strong>{fmtDec(soloStats.tcSemarangKoreksi, 1)}%</strong>, sedangkan{" "}
            <strong>Kab. Klaten</strong> tetap rendah ({fmtDec(soloStats.tcKlaten, 1)}% →{" "}
            <strong>{fmtDec(soloStats.tcKlatenKoreksi, 1)}%</strong>). Pilihan di bawah otomatis dibawa ke modul Jadwalkan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={koreksiGravitasi}
            onClick={handleToggleGravitasi}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer ${
              koreksiGravitasi
                ? "border-sage bg-sage text-on-fill shadow-xs"
                : "border-line bg-fill text-ink hover:bg-sage-soft"
            }`}
          >
            <Compass className="size-3.5" aria-hidden="true" />
            <span>Koreksi Lintas Batas (6 Kota)</span>
            <span className="font-mono text-[11px]">{koreksiGravitasi ? "AKTIF" : "MATI"}</span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={gabungSoloRaya}
            onClick={handleToggleSolo}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer ${
              gabungSoloRaya
                ? "border-wine bg-primary text-on-fill shadow-xs"
                : "border-line bg-fill text-ink hover:bg-wine-soft"
            }`}
          >
            <span>Baca per kawasan: Solo Raya</span>
            <span className="font-mono text-[11px]">{gabungSoloRaya ? "AKTIF" : "MATI"}</span>
          </button>
        </div>
      </div>

      {gabungSoloRaya ? (
        <div className="rounded-2xl border border-sage/30 bg-sage-soft px-4 py-3 text-xs text-ink">
          <strong>Efek lintas batas Solo Raya:</strong> Bila 7 wilayah ({soloStats.daftar.join(", ")}) digabung,
          TC kawasan menjadi{" "}
          <AngkaBerlabel
            nilai={`${fmtDec(soloStats.tcGabungan, 1)}%`}
            label="HASIL HITUNG TIM"
            sumber="Gabungan 7 kab/kota Solo Raya 2024"
            seksi="Seksi 10"
          />{" "}
          dibanding Kab. Klaten sendiri ({fmtDec(soloStats.tcKlaten, 1)}% mentah; {fmtDec(soloStats.tcKlatenKoreksi, 1)}% terkoreksi gravitasi).
          Pengaturan ini akan disinkronkan ke modul <strong>Jadwalkan</strong>.
        </div>
      ) : null}

      {/* D-4: Caterpillar Posterior Bayes + Kartu Detail Kab/Kota */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-base font-bold text-ink">
                  {koreksiGravitasi
                    ? "Peringkat 35 Kab/Kota Jateng Setelah Koreksi Lintas Batas (Berlian Hitam) vs Posterior Bayes"
                    : "Peringkat 35 Kab/Kota Jateng: Posterior Bayes 90% CrI vs TC Mentah"}
                </CardTitle>
                <CardDescription className="text-xs text-ink-soft">
                  Titik koral = P(TC &lt; 70%) ≥ 90% ({nTertinggal} kab). Berlian hitam ={" "}
                  {koreksiGravitasi ? "TC terkoreksi gravitasi lintas batas [SIMULASI]" : "TC mentah"}. Klik baris mana saja untuk detail.
                </CardDescription>
              </div>
              <LabelAsal
                label={koreksiGravitasi ? "SIMULASI" : "HASIL HITUNG TIM"}
                sumber="Portal Data Jateng 2024 + Model Gravitasi v2"
                seksi="Model 2 v2"
                compact
              />
            </div>
          </CardHeader>
          <CardContent>
            <EChartBox
              height={660}
              option={caterpillarOption}
              ariaLabel="Grafik caterpillar TC mentah, posterior Bayes, dan TC terkoreksi lintas batas untuk 35 kab/kota Jawa Tengah"
              onChartClick={(params: unknown) => {
                const p = params as { data?: number[] };
                if (p.data && typeof p.data[0] === "number") {
                  const row = displayRows[p.data[0]];
                  if (row) onSelectKab(row.kab_kota);
                }
              }}
              tableHeaders={["Kab/Kota", "TC mentah (%)", "TC terkoreksi (%)", "Posterior Bayes (%)", "P(TC<70%)"]}
              tableRows={displayRows.map((k) => [
                k.kab_kota,
                fmtDec(k.tc_mentah, 1),
                fmtDec(k.tc_terkoreksi, 1),
                fmtDec(k.tc_post, 1),
                `${(k.p_tc_lt70 * 100).toFixed(1)}%`,
              ])}
            />
          </CardContent>
        </Card>

        {/* Kartu detail kab/kota */}
        <Card className="flex flex-col justify-between lg:col-span-4">
          <CardHeader className="border-b border-line pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-ink-soft">
                Kode BPS {activeKab.kode_bps}
              </span>
              {activeKab.tc_mentah > 100 ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-plum-soft px-2.5 py-0.5 text-[10px] font-semibold text-plum-ink ring-1 ring-plum/25">
                  <AlertCircle className="size-3" aria-hidden="true" />
                  Audit TC &gt; 100%
                </span>
              ) : activeKab.p_tc_lt70 >= 0.9 ? (
                <span className="rounded-full bg-wine-soft px-2.5 py-0.5 text-[10px] font-semibold text-wine-ink ring-1 ring-coral/28">
                  Prioritas tinggi, P(TC&lt;70%) ≥ 0,9
                </span>
              ) : null}
            </div>
            <CardTitle className="mt-1 font-display text-2xl font-extrabold text-ink">
              {activeKab.kab_kota}
            </CardTitle>
            <select
              aria-label="Pilih kabupaten atau kota Jawa Tengah"
              value={activeKab.kab_kota}
              onChange={(e) => onSelectKab(e.target.value)}
              className="mt-2 w-full rounded-xl border border-line-strong bg-panel/60 px-3 py-2 text-base sm:text-xs font-semibold text-ink"
            >
              {displayRows.map((k) => (
                <option key={k.kab_kota} value={k.kab_kota}>
                  {k.kab_kota} (Mentah {fmtDec(k.tc_mentah, 0)}% → Koreksi {fmtDec(k.tc_terkoreksi, 0)}%)
                </option>
              ))}
            </select>
          </CardHeader>

          <CardContent className="flex-1 space-y-3.5 pt-4 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-ink-soft">TC mentah</span>
                  <LabelAsal label="DATA RESMI" sumber="Portal Data Jateng 2024" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-ink">
                  {fmtDec(activeKab.tc_mentah, 1)}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-sage/30 bg-sage-soft/75 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-sage-ink">TC terkoreksi</span>
                  <LabelAsal label="SIMULASI" sumber="Model Gravitasi Lintas Batas v2" klaimId="K-43" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-sage-ink">
                  {fmtDec(activeKab.tc_terkoreksi, 1)}%
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-ink-soft">Posterior Bayes</span>
                  <LabelAsal label="HASIL HITUNG TIM" sumber="Poisson-Gamma 90% CrI" seksi="Seksi 16b" compact />
                </div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-ink">
                  {fmtDec(activeKab.tc_post, 1)}% ({fmtDec(activeKab.tc_lo, 0)}–{fmtDec(activeKab.tc_hi, 0)}%)
                </div>
              </div>

              <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-ink-soft">Hilang terkoreksi</span>
                  <LabelAsal label="SIMULASI" sumber="Sisa kasus hilang pasca-gravitasi" compact />
                </div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-ink">
                  {fmtInt(activeKab.hilang_terkoreksi)}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line p-3 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-ink-soft">P(TC &lt; 70%) Bayes:</span>
                <span className="font-mono font-bold text-ink">
                  {(activeKab.p_tc_lt70 * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Est. kapasitas TCM ACF/hari:</span>
                <span className="font-mono font-semibold text-ink">
                  {activeKab.kapasitas_tcm_acf_hari} tes/hr ({activeKab.mesin_tcm_est} mesin)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Alokasi MILP Adil v2b:</span>
                <span className="font-mono font-semibold text-sage-ink">
                  {activeKab.hari_milp_adil_v2b} hari-unit (±{fmtDec(activeKab.kasus_milp_adil_v2b, 1)} kasus)
                </span>
              </div>
            </div>

            {activeKab.tc_mentah > 100 ? (
              <div className="rounded-2xl border border-plum/28 bg-plum-soft p-3 text-[11px] leading-relaxed text-plum-ink">
                <p className="flex items-center gap-1.5 font-bold">
                  <ShieldAlert className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Indikator Audit Overdiagnosis Klinis &amp; Rujukan Lintas Batas</span>
                </p>
                <p className="mt-1">
                  {activeKab.artefak_kota
                    ? "Selain arus rujukan lintas batas dari kabupaten sekitar, TC > 100% di kota juga memerlukan audit proporsi konfirmasi bakteriologis (TCM) terhadap diagnosis klinis."
                    : "Wilayah kabupaten dengan TC > 100% (non-kota rujukan) perlu diaudit kualitas diagnosis klinis vs konfirmasi TCM agar overdiagnosis tidak menggelembungkan cakupan."}
                </p>
              </div>
            ) : null}

            <Button className="w-full" onClick={handleGoJadwalkan}>
              <Truck className="size-4" aria-hidden="true" />
              <span>Jadwalkan MILP dengan pengaturan ini</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Ringkasan Audit Overdiagnosis (TC > 100%) */}
      <div className="rounded-2xl border border-plum/22 bg-plum-soft/60 px-4 py-3 text-xs text-plum-ink">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-semibold">
            Wilayah Jateng dengan TC &gt; 100% ({over100List.length} wilayah — audit rujukan lintas batas &amp; konfirmasi TCM):
          </p>
          <LabelAsal label="DATA RESMI" sumber="Portal Data Jateng 2024" compact />
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {over100List.map((k) => (
            <button
              key={k.kode_bps}
              type="button"
              onClick={() => onSelectKab(k.kab_kota)}
              className="rounded-full bg-card px-2.5 py-1 font-mono text-[11px] text-ink ring-1 ring-plum/25 hover:bg-wine-soft cursor-pointer"
            >
              {k.kab_kota}: {fmtDec(k.tc_mentah, 0)}% → {fmtDec(k.tc_terkoreksi, 0)}%
            </button>
          ))}
        </div>
      </div>

      {/* D-5: Funnel Plot 35 Kab/Kota */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-ink">
                Funnel Plot 35 Kab/Kota Jateng: Memisahkan Kinerja Nyata dari Variasi Acak (φ = {fmtDec(funnelData.phi, 1)})
              </CardTitle>
              <CardDescription className="text-xs text-ink-soft">
                Batas kontrol 95% (putus-putus) dan 99,8% (titik-titik) disesuaikan overdispersi φ. Titik koral berada nyata di bawah batas 99,8%.
              </CardDescription>
            </div>
            <LabelAsal label="HASIL HITUNG TIM" sumber="Portal Data Jateng 2024" seksi="Seksi 10" compact />
          </div>
        </CardHeader>
        <CardContent>
          <EChartBox
            height={340}
            option={funnelOption}
            ariaLabel="Funnel plot 35 kab/kota Jawa Tengah"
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
