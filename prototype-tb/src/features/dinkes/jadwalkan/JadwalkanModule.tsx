import { useMemo, useState } from "react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { Dok } from "@/components/panggung";
import { TEMU_COLORS } from "@/lib/echarts-tema-warna";
import jadwal from "@/lib/jadwal.json";
import { fmtDec, fmtInt } from "@/lib/label";

const S = jadwal.skenario;
const TERTINGGAL = new Set(jadwal.tertinggal);
const PENDUDUK = S.find((s) => s.id === "penduduk")!;
const TEKS: Record<string, { nama: string; ket: string }> = {
  terarah: { nama: "Diatur TB Catch", ket: "Mobil dikirim ke daerah dengan celah terbesar. Kontak serumah dan penyandang diabetes didahulukan." },
  penduduk: { nama: "Dibagi menurut penduduk", ket: "Sasaran orangnya sama, tetapi hari layanan dibagi ke 35 daerah menurut jumlah penduduk." },
  umum: { nama: "Tanpa sasaran khusus", ket: "Daerahnya dipilih TB Catch, tetapi yang diperiksa warga umum, bukan kelompok berisiko." },
};

export function JadwalkanModule() {
  const [id, setId] = useState("terarah");
  const s = S.find((x) => x.id === id)!;
  const baris = useMemo(() => [...s.baris].sort((a, b) => b.hari - a.hari), [s]);
  const opsi = useMemo(
    () => ({
      grid: { top: 40, right: 44, bottom: 24, left: 138 },
      legend: { top: 0, left: 0 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (p: { dataIndex: number }[]) => {
          const b = baris[p[0].dataIndex];
          return `<strong>${b.nama}</strong><br/>${b.hari} hari layanan<br/>Perkiraan ${fmtInt(b.kasus)} temuan [SIMULASI]<br/>Penemuan sekarang ${fmtDec(b.tc, 0)}%`;
        },
      },
      xAxis: { type: "value", name: "Hari", max: 150 },
      yAxis: { type: "category", inverse: true, data: baris.map((b) => b.nama) },
      series: [true, false].map((t) => ({
        name: t ? "Tertinggal" : "Daerah lain",
        type: "bar",
        stack: "a",
        barWidth: 15,
        itemStyle: { color: t ? TEMU_COLORS.coral : TEMU_COLORS.roseClay, borderRadius: [0, 4, 4, 0] },
        data: baris.map((b) => (TERTINGGAL.has(b.nama) === t ? b.hari : null)),
        label: { show: true, position: "right", formatter: (p: { value: number | null }) => p.value || "" },
      })),
    }),
    [baris],
  );

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Dok label="Skenario jadwal" pilihan={S.map((x) => ({ id: x.id, nama: TEKS[x.id].nama }))} aktif={id} onPilih={setId} />
        <p className="max-w-[68ch] text-sm leading-relaxed text-ink-soft">{TEKS[id].ket} Anggaran ketiganya sama: 4 mobil, 220 hari kerja, Rp{fmtDec(jadwal.biaya_miliar)} miliar.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <div data-angka="true" aria-live="polite">
            <p className="font-display text-6xl font-extrabold tracking-[-0.03em] tabular-nums text-ink">{fmtInt(s.kasus)}</p>
            <p className="mt-1 text-base text-ink">orang dengan TB ditemukan dalam setahun</p>
            <p className="mt-1 text-sm text-ink-soft">
              {id === "penduduk" ? "Ini pembanding untuk kedua skenario lain." : `${fmtDec(s.kasus / PENDUDUK.kasus)} kali hasil pembagian menurut penduduk.`}
            </p>
            <LabelAsal className="mt-2" label="SIMULASI" sumber="Model 2 v2, Jawa Tengah 2024. 150 orang per mobil per hari, paling banyak 140 hari per daerah." />
          </div>
          <div data-angka="true" className="space-y-3 border-t border-line pt-5">
            <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-ink-soft">Biaya per temuan</dt>
              <dd className="font-display text-2xl font-extrabold tabular-nums text-ink">Rp{fmtDec(s.juta)} jt</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Daerah tertinggal terlayani</dt>
              <dd className="font-display text-2xl font-extrabold tabular-nums text-ink">{s.terjangkau} dari {jadwal.tertinggal.length}</dd>
            </div>
            </dl>
              <LabelAsal label="SIMULASI" sumber="Biaya rontgen, CAD, dan TCM saja. Tertinggal: penemuan di bawah 70% setelah koreksi rujukan lintas batas." compact />
          </div>
          <div className="space-y-2 border-t border-line pt-5 text-sm leading-relaxed text-ink-soft">
            <p>Belum termasuk seluruh logistik, pendampingan, dan pengobatan.</p>
            <p>Hasil skrining kontak memakai angka semua TB aktif (3,1%). Bila hanya yang terbukti lab (1,2%), temuan turun sekitar seperempat.</p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <h2 className="mb-3 text-lg font-semibold text-ink">Hari layanan di {baris.length} kabupaten/kota</h2>
          <EChartBox
            height={baris.length * 24 + 76}
            option={opsi}
            ariaLabel={`Hari layanan mobil rontgen di ${baris.length} kabupaten/kota, terbanyak ${baris[0].nama} ${baris[0].hari} hari`}
            tableHeaders={["Kabupaten/kota", "Hari", "Perkiraan temuan", "Penemuan sekarang (%)"]}
            tableRows={baris.map((b) => [b.nama, b.hari, fmtInt(b.kasus), fmtDec(b.tc, 0)])}
          />
        </div>
      </div>
    </div>
  );
}
