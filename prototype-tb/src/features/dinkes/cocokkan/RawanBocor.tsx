import { useCallback, useMemo, useState } from "react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { Slider } from "@/components/ui/slider";
import analisis from "@/lib/analisis-catch.json";
import { bocorDari } from "@/lib/cocokkan";
import { TEMU_COLORS } from "@/lib/echarts-tema-warna";
import { fmtDec, fmtInt } from "@/lib/label";

const K = analisis.kabkota;
const [MIN, MAKS] = [analisis.kurva[0][0], analisis.kurva[analisis.kurva.length - 1][0]];

export function RawanBocor() {
  const [nama, setNama] = useState("Pandeglang");
  const [klinis, setKlinis] = useState(() => K.find((k) => k.nama === "Pandeglang")!.klinis);
  const kab = K.find((k) => k.nama === nama);
  const duga = bocorDari(klinis);
  const pilih = useCallback((n: string) => {
    const k = K.find((q) => q.nama === n);
    if (!k) return;
    setNama(n);
    setKlinis(Math.min(MAKS, Math.max(MIN, k.klinis)));
  }, []);
  const klik = useCallback((p: unknown) => {
    const n = (p as { data?: { name?: string } }).data?.name;
    if (n) pilih(n);
  }, [pilih]);

  const opsi = useMemo(() => {
    const seri = (jb: boolean, name: string, color: string) => ({
      name, type: "scatter", itemStyle: { color }, symbolSize: (_: unknown, p: { data: { kasus: number } }) => 9 + Math.sqrt(p.data.kasus) / 5,
      data: K.filter((k) => k.jabar_banten === jb).map((k) => ({ name: k.nama, value: [k.klinis, k.bocor], kasus: k.kasus, itemStyle: { color, opacity: 0.85, borderColor: k.nama === nama ? TEMU_COLORS.oxbloodDeep : TEMU_COLORS.card, borderWidth: k.nama === nama ? 3 : 1.5 }, label: { show: k.nama === nama, formatter: "{b}", position: "top", color: TEMU_COLORS.oxbloodDeep, fontWeight: 700 } })),
    });
    return {
      grid: { top: 86, right: 26, bottom: 44, left: 46 }, legend: { top: 0, left: 0 },
      tooltip: { trigger: "item", formatter: (p: { data: { name?: string; value: number[]; kasus?: number } }) => (p.data.name ? `<strong>${p.data.name}</strong><br/>Tanpa bukti lab: ${fmtDec(p.data.value[0], 0)}%<br/>Tak dilaporkan: ${fmtDec(p.data.value[1])}%<br/>Kasus: ${fmtInt(p.data.kasus ?? 0)}` : "") },
      xAxis: { type: "value", min: 20, max: 85, name: "Diagnosis tanpa bukti lab (%)", nameLocation: "middle", nameGap: 28 }, yAxis: { type: "value", name: "Tak dilaporkan (%)", nameTextStyle: { align: "left", padding: [0, 0, 0, -34] } },
      series: [
        { name: "Perkiraan model", type: "line", showSymbol: false, silent: true, data: analisis.kurva, lineStyle: { color: TEMU_COLORS.oxblood, type: "dashed", width: 2 }, itemStyle: { color: TEMU_COLORS.oxblood } },
        seri(true, "Jawa Barat dan Banten", TEMU_COLORS.ochre), seri(false, "Daerah lain", TEMU_COLORS.roseClay),
      ],
    };
  }, [nama]);

  return (
    <section aria-labelledby="rawan-heading" className="space-y-5 border-t border-line pt-10">
      <div className="max-w-[68ch]">
        <h2 id="rawan-heading" className="text-2xl font-semibold tracking-[-0.02em]">Daerah mana yang rawan bocor?</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">Makin banyak diagnosis tanpa bukti lab, makin banyak kasus yang tidak dilaporkan. Pilih daerah studi, atau geser untuk memperkirakan daerah Anda.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          <label className="block text-sm font-semibold text-ink">
            Daerah studi (31 kabupaten/kota)
            <select value={kab ? nama : ""} onChange={(e) => pilih(e.target.value)} className="mt-1.5 block min-h-11 w-full cursor-pointer rounded-xl border border-line-strong bg-card px-3 text-sm text-ink">
              {!kab ? <option value="">Daerah sendiri</option> : null}
              {[...K].sort((a, b) => b.bocor - a.bocor).map((k) => <option key={k.nama} value={k.nama}>{k.nama}</option>)}
            </select>
          </label>
          <div>
            <div className="flex items-baseline justify-between text-sm"><span className="font-semibold text-ink">Diagnosis tanpa bukti lab</span><span className="font-mono font-bold tabular-nums">{fmtDec(klinis, 0)}%</span></div>
            <Slider aria-label="Porsi diagnosis tanpa bukti lab" className="mt-2" min={MIN} max={MAKS} step={1} value={[klinis]} onValueChange={([v]) => { setKlinis(v); setNama(""); }} />
          </div>
          <div data-angka="true" aria-live="polite">
            <p className="font-display text-5xl font-extrabold tracking-[-0.03em] tabular-nums text-ink">±{fmtDec(duga, 0)}%</p>
            <p className="mt-1 text-sm text-ink-soft">perkiraan kasus yang tidak dilaporkan{kab ? <>. Hasil studi di {kab.nama}: <strong className="text-ink">{fmtDec(kab.bocor)}%</strong> ({fmtDec(kab.lo)}–{fmtDec(kab.hi)}%)</> : null}</p>
            <LabelAsal className="mt-2" label="HASIL HITUNG TIM" sumber={`Meta-regresi 31 kabupaten/kota, Studi Inventori TBC 2023. R² ${fmtDec(analisis.skor.r2, 2)}, validasi silang ${fmtDec(analisis.skor.r2_silang, 2)}. Beban kasus dianggap rata-rata.`} />
          </div>
          <p className="text-xs leading-relaxed text-ink-soft">Model ini eksploratif dan menunjukkan hubungan, bukan sebab. Tanpa Jawa Barat dan Banten, hubungannya melemah (p = 0,09).</p>
        </div>
        <div className="lg:col-span-8">
          <EChartBox height={390} option={opsi} onChartClick={klik} ariaLabel="Sebaran 31 kabupaten/kota: porsi diagnosis tanpa bukti lab dan porsi kasus tak dilaporkan, dengan garis perkiraan yang menaik" tableHeaders={["Daerah", "Tanpa bukti lab (%)", "Tak dilaporkan (%)", "Kasus"]} tableRows={[...K].sort((a, b) => b.bocor - a.bocor).map((k) => [k.nama, fmtDec(k.klinis, 0), fmtDec(k.bocor), fmtInt(k.kasus)])} />
        </div>
      </div>
    </section>
  );
}
