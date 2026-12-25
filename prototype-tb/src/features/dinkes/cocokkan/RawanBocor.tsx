import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import analisis from "@/lib/analisis-catch.json";
import { TEMU_COLORS } from "@/lib/echarts-tema-warna";
import { fmtDec, fmtInt } from "@/lib/label";

const K = [...analisis.kabkota].sort((a, b) => b.bocor - a.bocor);
const NASIONAL = analisis.nasional.r;

const OPSI = {
  grid: { top: 58, right: 44, bottom: 24, left: 142 },
  legend: { top: 0, left: 0 },
  tooltip: {
    trigger: "axis",
    axisPointer: { type: "shadow" },
    formatter: (p: { dataIndex: number }[]) => {
      const k = K[p[0].dataIndex];
      return `<strong>${k.nama}</strong><br/>Tak dilaporkan: ${fmtDec(k.bocor)}% (${fmtDec(k.lo)}–${fmtDec(k.hi)}%)<br/>Kasus: ${fmtInt(k.kasus)}`;
    },
  },
  xAxis: { type: "value", axisLabel: { formatter: "{value}%" } },
  yAxis: { type: "category", inverse: true, data: K.map((k) => k.nama) },
  series: [true, false].map((jb) => ({
    name: jb ? "Jawa Barat dan Banten" : "Daerah lain",
    type: "bar",
    stack: "a",
    barWidth: 13,
    itemStyle: { color: jb ? TEMU_COLORS.ochre : TEMU_COLORS.roseClay, borderRadius: [0, 4, 4, 0] },
    data: K.map((k) => (k.jabar_banten === jb ? k.bocor : null)),
    label: { show: true, position: "right", formatter: (p: { value: number | null }) => (p.value ? fmtDec(p.value, 0) : "") },
    ...(jb ? { markLine: { silent: true, symbol: "none", data: [{ xAxis: NASIONAL }], lineStyle: { color: TEMU_COLORS.oxbloodDeep, type: "dashed" }, label: { formatter: `Nasional ${fmtDec(NASIONAL)}%`, position: "start", color: TEMU_COLORS.oxbloodDeep } } } : {}),
  })),
};

export function RawanBocor() {
  return (
    <section aria-labelledby="rawan-heading" className="space-y-5 border-t border-line pt-10">
      <div className="max-w-[68ch]">
        <h2 id="rawan-heading" className="text-2xl font-semibold tracking-[-0.02em]">Daerah mana yang paling bocor?</h2>
        <p data-angka="true" className="mt-1.5 text-sm leading-relaxed text-ink-soft">
          Hasil pengukuran di 31 kabupaten/kota studi. Daerah lain belum diukur, jadi tidak ditampilkan.{" "}
          <LabelAsal label="DATA RESMI" sumber="Studi Inventori TBC 2023–2024, Kemenkes, hal. 106. Rentang tiap daerah ada di tooltip." compact />
        </p>
      </div>
      <EChartBox
        height={720}
        option={OPSI}
        ariaLabel="Porsi kasus tak dilaporkan di 31 kabupaten/kota studi, dari Barito Selatan yang tertinggi sampai Kota Medan"
        tableHeaders={["Daerah", "Tak dilaporkan (%)", "Rentang (%)", "Kasus"]}
        tableRows={K.map((k) => [k.nama, fmtDec(k.bocor), `${fmtDec(k.lo)}–${fmtDec(k.hi)}`, fmtInt(k.kasus)])}
      />
    </section>
  );
}
