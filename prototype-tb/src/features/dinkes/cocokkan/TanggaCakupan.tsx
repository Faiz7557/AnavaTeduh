import { useMemo, useState } from "react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { Dok } from "@/components/panggung";
import { Slider } from "@/components/ui/slider";
import analisis from "@/lib/analisis-catch.json";
import { cakupan } from "@/lib/cocokkan";
import { TEMU_COLORS } from "@/lib/echarts-tema-warna";
import { fmtDec, fmtInt } from "@/lib/label";

const N = analisis.nasional;
interface Isi { rs: number; lain: number; u: number }
const RS_AWAL = analisis.faskes.find((f) => f.jenis === "Rumah sakit")!.ur;
const LAIN_MAKS = 80;
const TANGGA: { id: string; nama: string; isi: Isi }[] = [
  { id: "kini", nama: "Keadaan 2023", isi: { rs: RS_AWAL, lain: LAIN_MAKS, u: N.u } },
  { id: "rs", nama: "Laporan RS rapi", isi: { rs: 8.1, lain: LAIN_MAKS, u: N.u } },
  { id: "semua", nama: "Semua faskes rapi", isi: { rs: 8.1, lain: 8.1, u: N.u } },
  { id: "dua", nama: "Dua lubang ditambal", isi: { rs: 5, lain: 5, u: 5 } },
];

export function TanggaCakupan() {
  const [isi, setIsi] = useState<Isi>(TANGGA[1].isi);
  const aktif = TANGGA.find((t) => t.isi.rs === isi.rs && t.isi.lain === isi.lain && t.isi.u === isi.u)?.id ?? "";
  const kini = cakupan(N.u, () => 100);
  const c = cakupan(isi.u, (j) => (j === "Rumah sakit" ? isi.rs : isi.lain));
  const kembali = ((c - kini) / 100) * N.kasus_ribu;

  const opsi = useMemo(() => {
    const bar = [[kini, 100 - N.u - kini, N.u], [c, 100 - isi.u - c, isi.u]];
    const seri = (nama: string, i: number, color: string, tanda = false) => ({
      name: nama, type: "bar", stack: "a", barWidth: 46, data: bar.map((b) => +b[i].toFixed(1)), itemStyle: { color, borderColor: TEMU_COLORS.card, borderWidth: 2 },
      label: { show: true, formatter: (p: { value: number }) => (p.value >= 4 ? `${fmtDec(p.value, 0)}` : ""), color: "#FFFFFF", fontWeight: 700, fontSize: 15 },
      ...(tanda ? { markLine: { silent: true, symbol: "none", data: [{ xAxis: 90 }], lineStyle: { color: TEMU_COLORS.oxbloodDeep, type: "dashed", width: 2 }, label: { formatter: "Target 90", position: "start", color: TEMU_COLORS.oxbloodDeep, fontWeight: 700 } } } : {}),
    });
    return {
      grid: { top: 58, right: 24, bottom: 26, left: 78 }, legend: { top: 0, left: 0 }, tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, valueFormatter: (v: unknown) => `${fmtDec(Number(v), 1)} dari 100 kasus` },
      xAxis: { type: "value", max: 100 }, yAxis: { type: "category", inverse: true, data: ["2023", "Skenario"] },
      series: [seri("Tercatat", 0, TEMU_COLORS.sage, true), seri("Tak dilaporkan", 1, TEMU_COLORS.ochre), seri("Belum terdiagnosis", 2, TEMU_COLORS.coral)],
    };
  }, [kini, c, isi.u]);

  const geser = (k: keyof Isi, nama: string, min: number, max: number, ket: string) => (
    <div key={k}>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold text-ink">{nama}</span>
        <span className="font-mono font-bold tabular-nums text-ink">{k === "lain" && isi.lain >= LAIN_MAKS ? "apa adanya" : `${fmtDec(isi[k], 1)}%`}</span>
      </div>
      <Slider aria-label={nama} className="mt-2" min={min} max={max} step={0.1} value={[isi[k]]} onValueChange={([v]) => setIsi((s) => ({ ...s, [k]: v }))} />
      <p className="mt-1.5 text-xs text-ink-soft">{ket}</p>
    </div>
  );

  return (
    <section aria-labelledby="tangga-heading" className="space-y-5 border-t border-line pt-10">
      <div className="max-w-[68ch]">
        <h2 id="tangga-heading" className="text-2xl font-semibold tracking-[-0.02em]">Perbaikan mana yang paling berdampak?</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">Geser tiap lubang dan lihat berapa kasus yang kembali tercatat secara nasional. Angkanya memakai 2023, satu-satunya tahun yang memisahkan kedua lubang. Pada 2025, penemuan sudah 79%.</p>
      </div>
      <Dok label="Skenario perbaikan" pilihan={TANGGA.map((t) => ({ id: t.id, nama: t.nama }))} aktif={aktif} onPilih={(id) => setIsi(TANGGA.find((t) => t.id === id)!.isi)} />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          {geser("rs", "Kebocoran laporan rumah sakit", 5, RS_AWAL, `Tahun 2023: ${fmtDec(RS_AWAL, 1)}%. Puskesmas 8,1%. Rumah sakit menyumbang ±58% kasus tak dilaporkan.`)}
          {geser("lain", "Batas kebocoran faskes lain", 5, LAIN_MAKS, "Klinik, dokter mandiri, lab, dan puskesmas yang bocor di atas batas ini diturunkan.")}
          {geser("u", "Belum terdiagnosis", 5, N.u, "Tahun 2023: 13,8%, dengan rentang lebar 7,2–20,3%. Hanya turun bila skrining menemukan orangnya.")}
        </div>
        <div className="space-y-4 lg:col-span-7">
          <div data-angka="true" aria-live="polite" className="flex flex-wrap items-end gap-x-8 gap-y-2">
            <p><span className="font-display text-5xl font-extrabold tracking-[-0.03em] tabular-nums text-ink">{fmtDec(c, 0)}%</span><span className="ml-2 text-sm text-ink-soft">kasus tercatat, dari {fmtDec(kini, 0)}% pada 2023</span></p>
            <p className="text-sm text-ink-soft"><strong className="text-lg text-ink">{kembali < 1 ? "0" : `±${fmtInt(kembali)} ribu`}</strong> kasus kembali tercatat per tahun</p>
            <LabelAsal label="SIMULASI" sumber="Studi Inventori TBC 2023 (hal. 77, 101–102, 109–111) dengan skenario tim. Laporan RS setara puskesmas: +4,1 poin (2,6–5,6)." />
          </div>
          <EChartBox height={230} option={opsi} ariaLabel={`Dari 100 kasus: tahun 2023 ${fmtDec(kini, 0)} tercatat, skenario ${fmtDec(c, 0)} tercatat`} tableHeaders={["Keadaan", "Tercatat", "Tak dilaporkan", "Belum terdiagnosis"]} tableRows={[["2023", fmtDec(kini), fmtDec(100 - N.u - kini), fmtDec(N.u)], ["Skenario", fmtDec(c), fmtDec(100 - isi.u - c), fmtDec(isi.u)]]} />
        </div>
      </div>
    </section>
  );
}
