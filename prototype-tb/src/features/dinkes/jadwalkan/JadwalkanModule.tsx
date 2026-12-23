import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Compass, RotateCcw, Save, Scale, ShieldCheck, Truck, Wallet } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { MetricTile } from "@/components/metric-tile";
import { BannerCadangan } from "@/components/pita-simulasi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import {
  hitungAlokasiV2,
  PRESET_NNS_LIST,
  type ParameterAlokasi,
  type ParameterAlokasiV2,
  type PresetNnsId,
} from "@/lib/alokasi";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt, fmtRpJuta, fmtRpMiliar } from "@/lib/label";
import { getLocalSavedJadwalKey, loadPrioritasBridge, savePrioritasBridge } from "@/lib/sesi";
import { cekKoneksiSupabase, simpanJadwalSesi, type ModeLacak } from "@/lib/supabase";
import type { JadwalSesiRow, TemuTB } from "@/types/temu";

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
  const bridge = loadPrioritasBridge();
  const [unit, setUnit] = useState(initialParams.unit);
  const [hari, setHari] = useState(initialParams.hari);
  const [c, setC] = useState(initialParams.c);
  const [preset, setPreset] = useState<PresetNnsId>("milp_v2b");
  const [koreksiLintasBatas, setKoreksiLintasBatas] = useState<boolean>(bridge.koreksiLintasBatas);
  const [ekuitas7Bayes, setEkuitas7Bayes] = useState<boolean>(true);
  const [batasTcm, setBatasTcm] = useState<boolean>(true);
  const [hanyaSoloRaya, setHanyaSoloRaya] = useState<boolean>(bridge.hanyaSoloRaya);

  const [modeDb, setModeDb] = useState<ModeLacak>("cadangan");
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    setUnit(initialParams.unit);
    setHari(initialParams.hari);
    setC(initialParams.c);
  }, [initialParams.unit, initialParams.hari, initialParams.c]);

  useEffect(() => {
    let active = true;
    cekKoneksiSupabase().then((m) => {
      if (active) setModeDb(m);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      onParamsChange({ unit, hari, c, eps: initialParams.eps });
    }, 100);
    return () => window.clearTimeout(t);
  }, [unit, hari, c, initialParams.eps, onParamsChange]);

  const v2Params: ParameterAlokasiV2 = useMemo(
    () => ({
      unit,
      hari,
      c,
      preset,
      koreksiLintasBatas,
      ekuitas7Bayes,
      batasTcm,
      hanyaSoloRaya,
    }),
    [unit, hari, c, preset, koreksiLintasBatas, ekuitas7Bayes, batasTcm, hanyaSoloRaya],
  );

  const hasil = useMemo(() => hitungAlokasiV2(data.jateng, v2Params), [data.jateng, v2Params]);
  const milpMeta = data.modeling_v2.alokasi_milp;

  // Biaya program konsisten dengan tarif per disaring (Seksi 19 & Model 2 v2)
  const biayaPerOrang =
    data.biaya.cxr_per_orang + data.biaya.cad_per_bacaan + data.biaya.tes_per_disaring * data.biaya.tcm_per_tes;
  const totalBiaya = hasil.mode_eksak_milp_v2b
    ? milpMeta.total_anggaran_miliar_rp * 1e9
    : hasil.total_disaring * biayaPerOrang;
  const biayaPerKasus = hasil.kasus_terpilih > 0 ? totalBiaya / hasil.kasus_terpilih : 0;
  const biayaPerKasusProp = hasil.kasus_prop_umum > 0 ? totalBiaya / hasil.kasus_prop_umum : 0;

  const penerima = useMemo(
    () => hasil.per_kab.filter((r) => r.hari > 0).sort((a, b) => b.hari - a.hari),
    [hasil.per_kab],
  );

  // Grafik batang bertumpuk bauran sasaran NNS per kab penerima
  const hariBarOption = useMemo(() => {
    const rev = [...penerima].reverse();
    return {
      grid: { top: 28, right: 24, bottom: 28, left: 135 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (items: { dataIndex: number }[]) => {
          const r = rev[items[0]?.dataIndex ?? 0];
          if (!r) return "";
          return [
            `<strong>${r.kab_kota}</strong>${r.p_tc_lt70 >= 0.9 ? " (7 Kab Bayes)" : ""}`,
            `Alokasi: <b>${r.hari} hari-unit</b> (batas TCM: ${r.batas_hari_tcm} hr)`,
            `Perkiraan kasus ditemukan: <b>${fmtDec(r.kasus, 1)}</b> [SIMULASI]`,
            `Bauran: Kontak ${fmtInt(r.orang_kontak)}, DM ${fmtInt(r.orang_dm)}, Ind ${fmtInt(r.orang_industri)}, Umum ${fmtInt(r.orang_umum)}`,
          ].join("<br/>");
        },
      },
      legend: { top: 0, right: 0, itemWidth: 10, itemHeight: 8, textStyle: { fontSize: 10 } },
      xAxis: { type: "value", name: "Orang" },
      yAxis: {
        type: "category",
        data: rev.map((r) => `${r.kab_kota} (${r.hari}h)`),
        axisLabel: { fontSize: 10.5 },
      },
      series: [
        { name: "Kontak Serumah", type: "bar", stack: "s", data: rev.map((r) => r.orang_kontak), itemStyle: { color: TEMU_COLORS.oxbloodDeep } },
        { name: "DM/Prolanis", type: "bar", stack: "s", data: rev.map((r) => r.orang_dm), itemStyle: { color: TEMU_COLORS.wine } },
        { name: "Industri/Lapas", type: "bar", stack: "s", data: rev.map((r) => r.orang_industri), itemStyle: { color: TEMU_COLORS.ochre } },
        { name: "Komunitas Umum", type: "bar", stack: "s", data: rev.map((r) => r.orang_umum), itemStyle: { color: TEMU_COLORS.blushLeft, borderRadius: [0, 5, 5, 0] } },
      ],
    };
  }, [penerima]);

  // Grafik perbandingan 6 strategi Model 2 v2
  const strategiOption = useMemo(() => {
    const strats = milpMeta.perbandingan_strategi;
    const labels = [
      "Prop.\nUmum",
      "Prop.\n+NNS",
      "Greedy\nv1",
      "MILP\nv2a",
      "MILP v2b\n(Adil)",
      "MILP v2c\n(Umum)",
    ];
    return {
      grid: { top: 34, right: 44, bottom: 42, left: 48 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (items: { dataIndex: number }[]) => {
          const s = strats[items[0]?.dataIndex ?? 0];
          if (!s) return "";
          return [
            `<strong>${s.strategi}</strong>`,
            `Kasus ditemukan: <b>${fmtDec(s.kasus_ditemukan, 1)}</b> [SIMULASI]`,
            `Biaya / kasus: <b>Rp${fmtDec(s.biaya_per_kasus_jt, 2)} jt</b>`,
            `Jangkauan: <b>${s.kab_menerima} kab</b> (${s.lagging7_terjangkau}/7 kab Bayes)`,
            `Maks hari di 1 kab: ${fmtInt(s.maks_hari_1kab)} hari`,
          ].join("<br/>");
        },
      },
      legend: { top: 0, right: 0 },
      xAxis: { type: "category", data: labels, axisLabel: { fontSize: 10 } },
      yAxis: [
        { type: "value", name: "Kasus", min: 0 },
        { type: "value", name: "Rp jt", min: 0 },
      ],
      series: [
        {
          name: "Kasus ditemukan",
          type: "bar",
          barMaxWidth: 28,
          data: strats.map((s, i) => ({
            value: Math.round(s.kasus_ditemukan),
            itemStyle: {
              color: i === 4 ? TEMU_COLORS.sage : i === 3 ? TEMU_COLORS.wine : TEMU_COLORS.muted,
              borderRadius: [5, 5, 0, 0],
            },
          })),
          label: { show: true, position: "top", fontSize: 10, fontWeight: "bold", color: TEMU_COLORS.oxbloodDeep },
        },
        {
          name: "Biaya/kasus (Rp jt)",
          type: "line",
          yAxisIndex: 1,
          symbolSize: 8,
          lineStyle: { width: 2.3, color: TEMU_COLORS.coral },
          itemStyle: { color: TEMU_COLORS.coral },
          data: strats.map((s) => Number(s.biaya_per_kasus_jt.toFixed(1))),
        },
      ],
    };
  }, [milpMeta.perbandingan_strategi]);

  const handleReset = () => {
    setUnit(4);
    setHari(220);
    setC(150);
    setPreset("milp_v2b");
    setKoreksiLintasBatas(true);
    setEkuitas7Bayes(true);
    setBatasTcm(true);
    setHanyaSoloRaya(false);
    savePrioritasBridge({ koreksiLintasBatas: true, hanyaSoloRaya: false });
  };

  const handleSimpan = async () => {
    setSaving(true);
    setSaveFeedback(null);
    const payload = penerima.map((r) => ({
      kab_kode: r.kode_bps,
      kab_kota: r.kab_kota,
      hari: r.hari,
      kasus: Number(r.kasus.toFixed(1)),
    }));
    const paramObj = {
      unit,
      hari,
      c,
      eps: initialParams.eps,
      preset_nns: preset,
      ekuitas_7_bayes: ekuitas7Bayes,
      koreksi_lintas_batas: koreksiLintasBatas,
      batas_tcm: batasTcm,
    };

    // Selalu simpan salinan lokal sesi agar langsung terbaca di Lapangan (bahkan tanpa Supabase)
    const localRow: JadwalSesiRow = {
      id: `local-${Date.now()}`,
      session_id: sessionId,
      parameter: paramObj,
      alokasi: payload,
      dibuat: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(getLocalSavedJadwalKey(), JSON.stringify([localRow]));
    } catch {
      // ignore storage errors
    }

    if (modeDb === "langsung") {
      const res = await simpanJadwalSesi(sessionId, paramObj, payload);
      setSaving(false);
      if (res.ok) {
        setSaveFeedback({
          ok: true,
          msg: "Jadwal MILP tersimpan ke Supabase & sesi perangkat (langsung tampil di menu Lacak, peran Lapangan).",
        });
      } else {
        setSaveFeedback({
          ok: true,
          msg: "Tersimpan di sesi lokal browser (cadangan) dan siap dibuka di menu Lacak, peran Lapangan.",
        });
      }
    } else {
      setSaving(false);
      setSaveFeedback({
        ok: true,
        msg: "Jadwal MILP tersimpan di sesi lokal browser dan langsung tampil di tab Jadwal modul Lapangan.",
      });
    }
  };

  return (
    <div className="space-y-5">
      {modeDb === "cadangan" ? <BannerCadangan /> : null}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Kiri 4/12: Kontrol Operasional NNS + Kendala MILP */}
        <Card className="lg:col-span-4">
          <CardHeader className="border-b border-line pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-base font-bold text-ink">
                Kendali Armada &amp; Target NNS
              </CardTitle>
              <LabelAsal label="ASUMSI" sumber="Parameter operasional MILP v2" seksi="Model 2 v2" compact />
            </div>
            <CardDescription className="text-xs text-ink-soft">
              Pengganti ε abstrak: pilih bauran populasi target NNS nyata, koreksi lintas batas, lantai ekuitas, dan batas lab TCM.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pt-4 text-xs">
            {/* Preset Bauran Sasaran NNS */}
            <div className="space-y-1.5">
              <span className="font-semibold text-ink">Bauran Sasaran NNS (Operasional)</span>
              <div className="grid gap-1.5" role="radiogroup" aria-label="Pilih bauran sasaran NNS">
                {PRESET_NNS_LIST.map((p) => {
                  const active = preset === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPreset(p.id)}
                      className={`rounded-2xl border p-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-wine bg-wine-soft text-ink shadow-2xs"
                          : "border-line bg-card text-ink-strong hover:bg-panel"
                      }`}
                    >
                      <div className="font-semibold text-[11.5px]">{p.nama}</div>
                      <div className="mt-0.5 text-[10.5px] text-ink-soft">{p.ringkas}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Saklar Kendala Nyata */}
            <div className="space-y-2 border-t border-line pt-3">
              <span className="font-semibold text-ink">Kendala Lapangan &amp; Ekuitas</span>
              {[
                {
                  id: "lintas",
                  label: "Koreksi lintas batas (6 kota surplus)",
                  checked: koreksiLintasBatas,
                  toggle: () => {
                    const next = !koreksiLintasBatas;
                    setKoreksiLintasBatas(next);
                    savePrioritasBridge({ koreksiLintasBatas: next, hanyaSoloRaya });
                  },
                },
                {
                  id: "ekuitas",
                  label: "Lantai ekuitas 7 kab Bayes (≥35 hr/kab)",
                  checked: ekuitas7Bayes,
                  toggle: () => setEkuitas7Bayes((v) => !v),
                },
                {
                  id: "tcm",
                  label: "Batas kapasitas lab TCM harian lokal",
                  checked: batasTcm,
                  toggle: () => setBatasTcm((v) => !v),
                },
                {
                  id: "solo",
                  label: "Fokus khusus kawasan Solo Raya (7 wil.)",
                  checked: hanyaSoloRaya,
                  toggle: () => {
                    const next = !hanyaSoloRaya;
                    setHanyaSoloRaya(next);
                    savePrioritasBridge({ koreksiLintasBatas, hanyaSoloRaya: next });
                  },
                },
              ].map((sw) => (
                <button
                  key={sw.id}
                  type="button"
                  role="switch"
                  aria-checked={sw.checked}
                  onClick={sw.toggle}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[11.5px] font-medium transition-colors cursor-pointer ${
                    sw.checked
                      ? "border-sage/45 bg-sage-soft text-sage-ink"
                      : "border-line bg-card text-ink-soft"
                  }`}
                >
                  <span>{sw.label}</span>
                  <span className="font-mono text-[10px] font-bold">{sw.checked ? "AKTIF" : "MATI"}</span>
                </button>
              ))}
            </div>

            {/* Slider Armada */}
            <div className="space-y-3.5 border-t border-line pt-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="slider-unit" className="font-semibold text-ink">
                    Jumlah unit rontgen keliling
                  </label>
                  <span className="font-mono text-sm font-bold tabular-nums text-wine-ink">{unit} unit</span>
                </div>
                <Slider id="slider-unit" aria-label="Jumlah unit rontgen keliling" min={1} max={8} step={1} value={[unit]} onValueChange={([v]) => setUnit(v)} />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="slider-hari" className="font-semibold text-ink">
                    Hari operasional / unit / tahun
                  </label>
                  <span className="font-mono text-sm font-bold tabular-nums text-wine-ink">{hari} hari</span>
                </div>
                <Slider id="slider-hari" aria-label="Hari operasional per unit per tahun" min={100} max={240} step={10} value={[hari]} onValueChange={([v]) => setHari(v)} />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="slider-c" className="font-semibold text-ink">
                    Kapasitas skrining / hari
                  </label>
                  <span className="font-mono text-sm font-bold tabular-nums text-wine-ink">{c} org/hr</span>
                </div>
                <Slider id="slider-c" aria-label="Kapasitas skrining per hari" min={80} max={250} step={10} value={[c]} onValueChange={([v]) => setC(v)} />
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-line pt-3">
              <Button type="button" variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Reset ke MILP Adil v2b (4×220, NNS Optimal)</span>
              </Button>

              <Button type="button" disabled={saving} onClick={handleSimpan} className="w-full">
                <Save className="size-4" aria-hidden="true" />
                <span>{saving ? "Menyimpan..." : "Simpan jadwal ke sesi Lapangan"}</span>
              </Button>

              {saveFeedback ? (
                <div className="rounded-2xl border border-sage/30 bg-sage-soft p-2.5 text-[11px] text-sage-ink">
                  <p className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-sage-ink" />
                    <span>{saveFeedback.msg}</span>
                  </p>
                  <button
                    type="button"
                    onClick={onGoLapanganJadwal}
                    className="mt-1.5 inline-flex items-center gap-1 font-semibold text-sage-ink underline cursor-pointer"
                  >
                    <span>Buka jadwal di menu Lacak, peran Lapangan</span>
                    <ArrowRight className="size-3" />
                  </button>
                </div>
              ) : null}
            </div>
          </CardContent>
        </Card>

        {/* Kanan 8/12: Temuan MILP v2 + 4 KPI + 2 Grafik */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-[20px] border border-sage/28 bg-sage-soft p-4.5 text-sm text-ink">
            <p className="leading-relaxed">
              {hasil.mode_eksak_milp_v2b ? (
                <>
                  Solusi eksak <strong>MILP Adil v2b</strong> ({unit} unit × {hari} hr = {fmtInt(hasil.total_hari_unit)} hari-unit,{" "}
                  {fmtInt(hasil.total_disaring)} disaring) menemukan{" "}
                  <AngkaBerlabel
                    nilai={`${fmtInt(hasil.kasus_terpilih)} kasus`}
                    label="SIMULASI"
                    sumber="PuLP MILP v2b (Lintas Batas + NNS + TCM + Ekuitas 7 Kab)"
                    seksi="Model 2 v2"
                    klaimId="K-44"
                  />{" "}
                  (<strong>{fmtDec(hasil.rasio_vs_prop_umum, 2)}×</strong> dibanding proporsional komunitas umum), biaya turun menjadi{" "}
                  <strong>{fmtRpJuta(biayaPerKasus)}/kasus</strong>, menjangkau{" "}
                  <strong>{hasil.lagging7_terjangkau}/7 kab tertinggal Bayes</strong> dengan{" "}
                  <strong>Price of Fairness hanya {fmtDec(milpMeta.price_of_fairness_pct, 2)}%</strong>.
                </>
              ) : (
                <>
                  Simulasi dinamis ({unit} unit × {hari} hr{hanyaSoloRaya ? ", fokus Solo Raya" : ""}) menemukan{" "}
                  <AngkaBerlabel
                    nilai={`±${fmtInt(hasil.kasus_terpilih)} kasus`}
                    label="SIMULASI"
                    sumber="Alokasi kolam NNS terbatas v2"
                    seksi="Model 2 v2"
                  />{" "}
                  (<strong>{fmtDec(hasil.rasio_vs_prop_umum, 2)}×</strong> vs proporsional umum), biaya{" "}
                  <strong>{fmtRpJuta(biayaPerKasus)}/kasus</strong>, menjangkau{" "}
                  <strong>{hasil.kab_menerima} kab/kota</strong> ({hasil.lagging7_terjangkau} kab Bayes prioritas).
                </>
              )}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <MetricTile
              icon={Truck}
              tone="primary"
              judul="Kasus ditemukan"
              nilai={fmtInt(hasil.kasus_terpilih)}
              rentang={`${fmtDec(hasil.rasio_vs_prop_umum, 2)}× prop. umum, ${hasil.kab_menerima} kab`}
              label="SIMULASI"
              sumber="MILP Adil v2b / kolam NNS"
              seksi="Model 2 v2"
              klaimId="K-44"
            />
            <MetricTile
              icon={Wallet}
              tone="canopy"
              judul="Biaya / kasus"
              nilai={fmtRpJuta(biayaPerKasus)}
              rentang={`vs ${fmtRpJuta(biayaPerKasusProp)} (prop. umum), total ${fmtRpMiliar(totalBiaya)}`}
              label="SIMULASI"
              sumber="Anggaran CXR + CAD + TCM ÷ kasus"
              seksi="Model 2 v2"
              klaimId="K-44"
            />
            <MetricTile
              icon={Scale}
              tone="caution"
              judul="Price of Fairness"
              nilai={`${fmtDec(milpMeta.price_of_fairness_pct, 2)}%`}
              rentang={`Ekuitas ${hasil.lagging7_terjangkau}/7 kab Bayes, maks ${hasil.maks_hari_1kab} hr/kab`}
              label="SIMULASI"
              sumber="Selisih MILP v2a (2.663) vs v2b Adil (2.602)"
              seksi="Model 2 v2"
              klaimId="K-45"
            />
            <MetricTile
              icon={ShieldCheck}
              tone="neutral"
              judul="Uplift target NNS"
              nilai={`${fmtDec(hasil.uplift_nns_x, 2)}×`}
              rentang={`Kontak ${fmtDec(hasil.komposisi_pct.kontak, 0)}%, DM ${fmtDec(hasil.komposisi_pct.dm, 0)}%, Umum ${fmtDec(hasil.komposisi_pct.umum, 0)}%`}
              label="SIMULASI"
              sumber="Bauran sasaran NNS vs komunitas umum"
              seksi="Model 2 v2"
              klaimId="K-46"
            />
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="font-display text-sm font-bold text-ink">
                    Bauran Sasaran NNS di {penerima.length} Kab/Kota Penerima
                  </CardTitle>
                  <LabelAsal label="SIMULASI" sumber="Model 2 v2 (kolam NNS terbatas)" compact />
                </div>
                <CardDescription className="text-[11px] text-ink-soft">
                  Setiap kabupaten dibatasi kapasitas lab TCM harian dan pagu adil agar tidak menumpuk di satu daerah.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EChartBox
                  height={330}
                  option={hariBarOption}
                  ariaLabel={`Grafik bauran sasaran NNS di ${penerima.length} kab/kota penerima`}
                  tableHeaders={["Kab/Kota", "Hari", "Kasus", "Kontak", "DM", "Umum", "Batas TCM (hr)"]}
                  tableRows={penerima.map((r) => [
                    r.kab_kota,
                    r.hari,
                    fmtDec(r.kasus, 1),
                    fmtInt(r.orang_kontak),
                    fmtInt(r.orang_dm),
                    fmtInt(r.orang_umum),
                    r.batas_hari_tcm,
                  ])}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="font-display text-sm font-bold text-ink">
                    Benchmark 6 Strategi Alokasi (880 Hari-Unit, Finite-Pool)
                  </CardTitle>
                  <LabelAsal label="SIMULASI" sumber="PuLP MILP Model 2 v2" klaimId="K-44" compact />
                </div>
                <CardDescription className="text-[11px] text-ink-soft">
                  Greedy v1 menumpuk 377 hari di Klaten (4/7 kab Bayes); MILP v2b menjangkau 7/7 kab dengan pengorbanan 2,26%.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EChartBox
                  height={330}
                  option={strategiOption}
                  ariaLabel="Perbandingan enam strategi alokasi rontgen keliling Jawa Tengah"
                  tableHeaders={["Strategi", "Kasus", "Biaya/kasus", "Kab", "7 Bayes", "Maks hr"]}
                  tableRows={milpMeta.perbandingan_strategi.map((s) => [
                    s.strategi,
                    fmtDec(s.kasus_ditemukan, 1),
                    `Rp${fmtDec(s.biaya_per_kasus_jt, 2)} jt`,
                    s.kab_menerima,
                    `${s.lagging7_terjangkau}/7`,
                    s.maks_hari_1kab,
                  ])}
                />
              </CardContent>
            </Card>
          </div>

          {/* Catatan transparansi 4 strata NNS */}
          <div className="rounded-2xl border border-line bg-card p-3.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-display font-bold text-ink">
                <Compass className="size-3.5 text-wine-ink" aria-hidden="true" />
                <span>Rujukan Prevalensi &amp; NNS 4 Strata Sasaran</span>
              </span>
              <LabelAsal label="LITERATUR" sumber="Fox 2013, WHO RR DM, Zero TB, Permenaker 13/2022" compact />
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {milpMeta.strata_meta.map((st) => (
                <div key={st.id} data-angka="true" className="rounded-xl border border-line bg-panel/55 p-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-semibold text-[11px] text-ink">{st.nama.split(" (")[0]}</span>
                    <LabelAsal label={st.label} sumber={st.sumber} compact />
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold text-wine-ink">
                    Prev {fmtDec(st.prev_dasar * 100, 2)}%, NNS ≈ {fmtDec(st.nns_dasar, 0)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
