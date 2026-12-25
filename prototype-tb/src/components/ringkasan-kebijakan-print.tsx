import { fmtDec, fmtInt } from "@/lib/label";
import analisis from "@/lib/analisis-catch.json";
import jadwal from "@/lib/jadwal.json";
import type { TemuTB } from "@/types/temu";

/**
 * Tata letak cetak 1 halaman A4 untuk D-13 (Ringkasan Kebijakan PDF v2 via cetak browser).
 */
export function RingkasanKebijakanPrint({ data }: { data: TemuTB }) {
  const kpi = data.nasional.kpi;
  const [atur, rata] = jadwal.skenario;
  const top6Kab = [...atur.baris].sort((a, b) => b.hari - a.hari).slice(0, 6);

  return (
    <div className="print-only hidden p-4 text-[#3B1B22]">
      <div className="flex items-start justify-between border-b-2 border-[#5A3137] pb-3">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#84363C]">
            Ringkasan Kebijakan 1 Halaman, TB Catch v{data.meta.versi}, KIS ANAVA #21 UGM
          </p>
          <h1 className="mt-1 font-display text-xl font-bold text-[#3B1B22]">
            Platform Cerdas untuk Mencocokkan, Mencari, dan Mengawal Kasus TB yang Hilang
          </h1>
        </div>
        <div className="text-right font-mono text-[10px] text-[#6B484E]">
          <div>Versi data: {data.meta.versi} ({data.klaim.length} klaim)</div>
          <div>SHA klaim: {data.meta.klaim_sha.slice(0, 12)}</div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 text-xs">
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">Estimasi TB 2024 [DATA RESMI]</div>
          <div className="font-display text-lg font-bold">{fmtInt(kpi.estimasi_2024.v)}</div>
        </div>
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">Selisih estimasi dan notifikasi 2024 [HASIL HITUNG TIM]</div>
          <div className="font-display text-lg font-bold">{fmtInt(kpi.celah_2024.v)}</div>
        </div>
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">TC Nasional 2025 [DATA RESMI]</div>
          <div className="font-display text-lg font-bold">{kpi.tc_2025.v}% (2/38 ≥90%)</div>
        </div>
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">Biaya per temuan, diatur vs dibagi rata [SIMULASI]</div>
          <div className="font-display text-lg font-bold">
            Rp{fmtDec(atur.juta)} jt vs Rp{fmtDec(rata.juta)} jt
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-4 text-[11px] leading-relaxed">
        <div>
          <h2 className="font-display text-sm font-bold">1. Dua lubang dan empat wajah (38 provinsi)</h2>
          <p className="mt-1 text-[#6B484E]">
            Pada 2023, dari 100 kasus TB, 73 tercatat, 14 belum terdiagnosis (rentang 7–20), dan 13 tidak dilaporkan [HASIL HITUNG TIM dari Studi Inventori]. Bila laporan rumah sakit serapi
            puskesmas, cakupan 2023 naik menjadi <strong>77%</strong>. Bila semua faskes rapi, <strong>79%</strong> [SIMULASI]. Langkah pertama tiap wajah:{" "}
            {analisis.klaster.map((k) => `${k.nama} (${k.n} provinsi) mulai dari ${k.langkah}`).join("; ")}.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold">2. Jadwal mobil rontgen Jawa Tengah</h2>
          <p className="mt-1 text-[#6B484E]">
            Dengan 4 mobil × 220 hari, jadwal ini menemukan <strong>{fmtInt(atur.kasus)} orang</strong>, atau {fmtDec(atur.kasus / rata.kasus)} kali
            hasil pembagian menurut penduduk. Semua {jadwal.tertinggal.length} kabupaten tertinggal terlayani [SIMULASI]:
          </p>
          <ul className="mt-1 list-disc pl-4 font-mono text-[10px]">
            {top6Kab.map((k) => (
              <li key={k.nama}>
                {k.nama}: {k.hari} hari, ±{fmtInt(k.kasus)} temuan (penemuan sekarang {fmtDec(k.tc, 0)}%)
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-[#862B62]/30 bg-[#F8EAF3]/60 p-2.5 text-[10px] leading-snug text-[#52183B]">
        <strong>Batasan jujur:</strong> {data.larangan_klaim.join("; ")}.
      </div>
    </div>
  );
}
