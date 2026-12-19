import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, Save, Truck, Wallet } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { MetricTile } from "@/components/metric-tile";
import { BannerCadangan } from "@/components/pita-simulasi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { hitungAlokasi, type ParameterAlokasi } from "@/lib/alokasi";
import { hitungBiayaProgram } from "@/lib/biaya";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt, fmtRpJuta, fmtRpMiliar } from "@/lib/label";
import { cekKoneksiSupabase, simpanJadwalSesi, type ModeLacak } from "@/lib/supabase";
import type { TemuTB } from "@/types/temu";

interface JadwalkanModuleProps {
  data: TemuTB;
  sessionId: string;
  initialParams: ParameterAlokasi;
  onParamsChange: (p: ParameterAlokasi) => void;
  onGoLapanganJadwal: () => void;
}

export function JadwalkanModule({
  data,
  sessionId,
  initialParams,
  onParamsChange,
  onGoLapanganJadwal,
}: JadwalkanModuleProps) {
  const [params, setParams] = useState<ParameterAlokasi>(initialParams);
  const [modeDb, setModeDb] = useState<ModeLacak>("cadangan");
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    setParams(initialParams);
  }, [initialParams.unit, initialParams.hari, initialParams.c, initialParams.eps]);

  useEffect(() => {
    let active = true;
    cekKoneksiSupabase().then((m) => {
      if (active) setModeDb(m);
    });
    return () => {
      active = false;
    };
  }, []);

  // Debounce 100ms sinkronisasi query URL (TRD §5.1)
  useEffect(() => {
    const t = window.setTimeout(() => {
      onParamsChange(params);
    }, 100);
    return () => window.clearTimeout(t);
  }, [params, onParamsChange]);

  const hasil = useMemo(() => hitungAlokasi(data.jateng, params), [data.jateng, params]);
  const biaya = useMemo(() => hitungBiayaProgram(hasil, data.biaya), [hasil, data.biaya]);

  const penerima = useMemo(
    () => hasil.per_kab.filter((r) => r.hari_optimal > 0).sort((a, b) => b.hari_optimal - a.hari_optimal),
    [hasil.per_kab],
  );

  // Grafik batang horizontal hari-unit per kab
  const hariBarOption = useMemo(() => {
    const rev = [...penerima].reverse();
    return {
      grid: { top: 14, right: 32, bottom: 28, left: 140 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (items: { dataIndex: number }[]) => {
          const r = rev[items[0]?.dataIndex ?? 0];
          if (!r) return "";
          return [
            `<strong>${r.kab_kota}</strong>`,
            `Alokasi optimal: <b>${r.hari_optimal} hari-unit</b>`,
            `Perkiraan kasus ditemukan: <b>${fmtDec(r.kasus_optimal, 1)}</b> [SIMULASI]`,
            `TC 2024: ${fmtDec(r.tc_mentah, 1)}% · Kasus hilang: ${fmtInt(r.hilang)}`,
          ].join("<br/>");
        },
      },
      xAxis: { type: "value", name: "Hari-unit" },
      yAxis: { type: "category", data: rev.map((r) => r.kab_kota), axisLabel: { fontSize: 11 } },
      series: [
        {
          name: "Hari-unit optimal",
          type: "bar",
          data: rev.map((r) => r.hari_optimal),
          itemStyle: { color: TEMU_COLORS.teal, borderRadius: [0, 6, 6, 0] },
          label: { show: true, position: "right", fontSize: 10.5, color: TEMU_COLORS.lagoon },
        },
      ],
    };
  }, [penerima]);

  // Grafik perbandingan 3 strategi (Kasus ditemukan & Biaya per kasus)
  const strategiOption = useMemo(() => {
    const names = ["Optimal\n(greedy)", "Proporsional\npenduduk", "Rata\n35 kab"];
    const kasusVals = [
      Math.round(hasil.optimal.kasus),
      Math.round(hasil.proporsional.kasus),
      Math.round(hasil.rata.kasus),
    ];
    const biayaVals = [
      Number((biaya.per_kasus_optimal / 1e6).toFixed(1)),
      Number((biaya.per_kasus_proporsional / 1e6).toFixed(1)),
      Number((biaya.per_kasus_rata / 1e6).toFixed(1)),
    ];

    return {
      grid: { top: 34, right: 48, bottom: 38, left: 48 },
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
      legend: { top: 0, right: 0 },
      xAxis: { type: "category", data: names },
      yAxis: [
        { type: "value", name: "Kasus", min: 0 },
        { type: "value", name: "Rp jt/kasus", min: 0 },
      ],
      series: [
        {
          name: "Kasus ditemukan",
          type: "bar",
          barMaxWidth: 34,
          data: [
            { value: kasusVals[0], itemStyle: { color: TEMU_COLORS.teal } },
            { value: kasusVals[1], itemStyle: { color: TEMU_COLORS.muted } },
            { value: kasusVals[2], itemStyle: { color: "#B8CECD" } },
          ],
          label: { show: true, position: "top", fontSize: 11, fontWeight: "bold", color: TEMU_COLORS.lagoon },
        },
        {
          name: "Biaya/kasus (Rp jt)",
          type: "line",
          yAxisIndex: 1,
          symbolSize: 9,
          lineStyle: { width: 2.5, color: TEMU_COLORS.coral },
          itemStyle: { color: TEMU_COLORS.coral },
          data: biayaVals,
          label: { show: true, position: "top", formatter: "Rp{c}jt", fontSize: 10.5, color: "#8E2F23" },
        },
      ],
    };
  }, [hasil, biaya]);

  const handleSimpan = async () => {
    setSaving(true);
    setSaveFeedback(null);
    const payload = penerima.map((r) => ({
      kab_kode: r.kode_bps,
      kab_kota: r.kab_kota,
      hari: r.hari_optimal,
      kasus: r.kasus_optimal,
    }));
    const res = await simpanJadwalSesi(sessionId, params, payload);
    setSaving(false);
    if (res.ok) {
      setSaveFeedback({
        ok: true,
        msg: "Jadwal tersimpan untuk sesi perangkat ini (otomatis terhapus setelah 24 jam).",
      });
    } else {
      setSaveFeedback({ ok: false, msg: res.error });
    }
  };

  return (
    <div className="space-y-5">
      {modeDb === "cadangan" ? <BannerCadangan /> : null}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Kiri 4/12: Penggeser parameter [ASUMSI] */}
        <Card className="border-[#D5E6E5] bg-white lg:col-span-4">
          <CardHeader className="border-b border-[#E3EEED] pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-base font-bold text-[#063B4D]">
                Parameter Armada Keliling
              </CardTitle>
              <LabelAsal label="ASUMSI" sumber="Parameter operasional simulasi" seksi="Seksi 11" compact />
            </div>
            <CardDescription className="text-xs text-[#466873]">
              Geser parameter untuk menghitung ulang alokasi optimal secara langsung di perangkat Anda (&lt; 100 ms).
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 pt-4 text-xs">
            {/* Unit */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="slider-unit" className="font-semibold text-[#063B4D]">
                  Jumlah unit rontgen keliling
                </label>
                <span className="font-mono text-sm font-bold tabular-nums text-[#075E68]">
                  {params.unit} unit
                </span>
              </div>
              <Slider
                id="slider-unit"
                aria-label="Jumlah unit rontgen keliling"
                min={1}
                max={8}
                step={1}
                value={[params.unit]}
                onValueChange={([v]) => setParams((p) => ({ ...p, unit: v }))}
              />
              <div className="flex justify-between font-mono text-[10px] text-[#466873]">
                <span>1 unit</span>
                <span>Bawaan: 4</span>
                <span>8 unit</span>
              </div>
            </div>

            {/* Hari per unit */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="slider-hari" className="font-semibold text-[#063B4D]">
                  Hari operasional per unit/tahun
                </label>
                <span className="font-mono text-sm font-bold tabular-nums text-[#075E68]">
                  {params.hari} hari
                </span>
              </div>
              <Slider
                id="slider-hari"
                aria-label="Hari operasional per unit per tahun"
                min={100}
                max={240}
                step={10}
                value={[params.hari]}
                onValueChange={([v]) => setParams((p) => ({ ...p, hari: v }))}
              />
              <div className="flex justify-between font-mono text-[10px] text-[#466873]">
                <span>100 hr</span>
                <span>Bawaan: 220</span>
                <span>240 hr</span>
              </div>
            </div>

            {/* Kapasitas per hari */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="slider-c" className="font-semibold text-[#063B4D]">
                  Kapasitas skrining (c)
                </label>
                <span className="font-mono text-sm font-bold tabular-nums text-[#075E68]">
                  {params.c} org/hr
                </span>
              </div>
              <Slider
                id="slider-c"
                aria-label="Kapasitas skrining per hari"
                min={80}
                max={250}
                step={10}
                value={[params.c]}
                onValueChange={([v]) => setParams((p) => ({ ...p, c: v }))}
              />
              <div className="flex justify-between font-mono text-[10px] text-[#466873]">
                <span>80</span>
                <span>Bawaan: 150</span>
                <span>250 org/hr</span>
              </div>
            </div>

            {/* Faktor pengayaan epsilon */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="slider-eps" className="font-semibold text-[#063B4D]">
                  Faktor pengayaan risiko (ε)
                </label>
                <span className="font-mono text-sm font-bold tabular-nums text-[#075E68]">
                  {params.eps}×
                </span>
              </div>
              <Slider
                id="slider-eps"
                aria-label="Faktor pengayaan penargetan risiko tinggi"
                min={3}
                max={20}
                step={1}
                value={[params.eps]}
                onValueChange={([v]) => setParams((p) => ({ ...p, eps: v }))}
              />
              <p className="text-[11px] leading-relaxed text-[#466873]">
                Menggambarkan seberapa efektif penargetan kelompok risiko (kontak serumah, DM, lansia, padat) dibanding
                acak populasi.
              </p>
            </div>

            <div className="flex flex-col gap-2 border-t border-[#E3EEED] pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setParams(data.alokasi_default)}
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Reset ke parameter dasar (4×220, c=150, ε=10)</span>
              </Button>

              {/* D-9 / F-10: Simpan jadwal ke Supabase */}
              <Button
                type="button"
                disabled={modeDb === "cadangan" || saving}
                onClick={handleSimpan}
                className="w-full"
              >
                <Save className="size-4" aria-hidden="true" />
                <span>
                  {saving
                    ? "Menyimpan..."
                    : modeDb === "cadangan"
                      ? "Simpan jadwal (nonaktif di mode cadangan)"
                      : "Simpan jadwal ke sesi Lapangan"}
                </span>
              </Button>

              {saveFeedback ? (
                <div
                  className={`rounded-xl p-2.5 text-[11px] ${
                    saveFeedback.ok
                      ? "border border-[#0A8F9D]/30 bg-[#ECF8F7] text-[#063B4D]"
                      : "border border-[#C65A4B]/30 bg-[#FDF2F0] text-[#8E2F23]"
                  }`}
                >
                  <p className="flex items-start gap-1.5">
                    {saveFeedback.ok ? <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#0A8F9D]" /> : null}
                    <span>{saveFeedback.msg}</span>
                  </p>
                  {saveFeedback.ok ? (
                    <button
                      type="button"
                      onClick={onGoLapanganJadwal}
                      className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#075E68] underline cursor-pointer"
                    >
                      <span>Buka jadwal minggu ini di Lapangan</span>
                      <ArrowRight className="size-3" />
                    </button>
                  ) : null}
                </div>
              ) : null}

              <p className="text-[10.5px] leading-relaxed text-[#466873]">
                Perubahan sesi demo hanya terlihat di perangkat ini dan dihapus otomatis setelah 24 jam.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Kanan 8/12: Ringkasan hasil + 2 grafik ECharts */}
        <div className="space-y-5 lg:col-span-8">
          {/* Kalimat temuan dinamis (Design Brief §7) */}
          <div className="rounded-2xl border border-[#0A8F9D]/30 bg-[#ECF8F7] p-4 text-sm text-[#063B4D]">
            <p className="leading-relaxed">
              Dengan{" "}
              <strong>
                {params.unit} unit × {params.hari} hari ({fmtInt(hasil.total_hari_unit)} hari-unit,{" "}
                {fmtInt(hasil.total_disaring)} orang disaring)
              </strong>
              , alokasi optimal menemukan{" "}
              <AngkaBerlabel
                nilai={`±${fmtInt(hasil.optimal.kasus)} kasus`}
                label="SIMULASI"
                sumber="Optimasi greedy cekung terpisah (Jateng 35 kab/kota)"
                seksi="Seksi 11"
                klaimId="K-19"
              />
              ,{" "}
              <strong>{fmtDec(hasil.rasio_opt_vs_prop, 1)}× lebih banyak</strong> daripada alokasi menurut jumlah
              penduduk (±{fmtInt(hasil.proporsional.kasus)} kasus), sehingga biaya per kasus turun dari{" "}
              <strong>{fmtRpJuta(biaya.per_kasus_proporsional)}</strong> menjadi{" "}
              <strong>{fmtRpJuta(biaya.per_kasus_optimal)}</strong>.
            </p>
          </div>

          {/* 3 KPI Alokasi & Biaya */}
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricTile
              icon={Truck}
              tone="primary"
              judul="Kasus ditemukan (Optimal)"
              nilai={fmtInt(hasil.optimal.kasus)}
              rentang={`+${fmtDec(hasil.tambahan_persen_vs_prop, 0)}% vs proporsional · ${hasil.optimal.kab_menerima} kab`}
              label="SIMULASI"
              sumber="Algoritma greedy max-heap"
              seksi="Seksi 11"
              klaimId="K-19"
            />
            <MetricTile
              icon={Wallet}
              tone="canopy"
              judul="Biaya per kasus (Optimal)"
              nilai={fmtRpJuta(biaya.per_kasus_optimal)}
              rentang={`vs ${fmtRpJuta(biaya.per_kasus_proporsional)} (proporsional)`}
              label="SIMULASI"
              sumber="Biaya rontgen + CAD + TCM ÷ kasus"
              seksi="Seksi 19"
            />
            <MetricTile
              tone="neutral"
              judul="Total anggaran skrining + TCM"
              nilai={fmtRpMiliar(biaya.total_biaya)}
              rentang={`Hemat ${fmtRpJuta(biaya.penghematan_per_kasus)}/kasus`}
              label="SIMULASI"
              sumber="Tarif CXR + CAD + TCM literatur"
              seksi="Seksi 19"
            />
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            <Card className="border-[#D5E6E5] bg-white">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="font-display text-sm font-bold text-[#063B4D]">
                    Alokasi Hari-Unit ke {penerima.length} Kab/Kota Prioritas
                  </CardTitle>
                  <LabelAsal label="SIMULASI" sumber="Greedy max-heap" seksi="Seksi 11" compact />
                </div>
              </CardHeader>
              <CardContent>
                <EChartBox
                  height={320}
                  option={hariBarOption}
                  ariaLabel={`Grafik batang hari-unit optimal untuk ${penerima.length} kab/kota Jawa Tengah`}
                  tableHeaders={["Kab/Kota", "Hari-unit", "Kasus ditemukan", "TC 2024 (%)"]}
                  tableRows={penerima.map((r) => [
                    r.kab_kota,
                    r.hari_optimal,
                    fmtDec(r.kasus_optimal, 1),
                    fmtDec(r.tc_mentah, 1),
                  ])}
                />
              </CardContent>
            </Card>

            <Card className="border-[#D5E6E5] bg-white">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="font-display text-sm font-bold text-[#063B4D]">
                    Optimal vs Proporsional Penduduk vs Rata
                  </CardTitle>
                  <LabelAsal label="SIMULASI" sumber="Seksi 11 & 19" compact />
                </div>
              </CardHeader>
              <CardContent>
                <EChartBox
                  height={320}
                  option={strategiOption}
                  ariaLabel="Perbandingan tiga strategi alokasi: optimal greedy menemukan lebih banyak kasus dengan biaya per kasus paling rendah"
                  tableHeaders={["Strategi", "Kasus ditemukan", "Biaya per kasus"]}
                  tableRows={[
                    ["Optimal (greedy)", fmtInt(hasil.optimal.kasus), fmtRpJuta(biaya.per_kasus_optimal)],
                    ["Proporsional penduduk", fmtInt(hasil.proporsional.kasus), fmtRpJuta(biaya.per_kasus_proporsional)],
                    ["Rata 35 kab", fmtInt(hasil.rata.kasus), fmtRpJuta(biaya.per_kasus_rata)],
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
