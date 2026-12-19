import { fmtDec, fmtInt, fmtRpJuta } from "@/lib/label";
import { hitungAlokasi } from "@/lib/alokasi";
import { hitungBiayaProgram } from "@/lib/biaya";
import type { TemuTB } from "@/types/temu";

/**
 * Tata letak cetak 1 halaman A4 untuk D-13 (Ringkasan Kebijakan PDF via cetak browser).
 */
export function RingkasanKebijakanPrint({ data }: { data: TemuTB }) {
  const kpi = data.nasional.kpi;
  const alok = hitungAlokasi(data.jateng, data.alokasi_default);
  const biaya = hitungBiayaProgram(alok, data.biaya);
  const top5Kab = [...alok.per_kab].sort((a, b) => b.hari_optimal - a.hari_optimal).slice(0, 6);
  const celahPelaporan = data.triangulasi.filter((t) => t.tipe_celah.startsWith("Celah pelaporan"));

  return (
    <div className="print-only hidden p-4 text-[#3B1B22]">
      <div className="flex items-start justify-between border-b-2 border-[#5A3137] pb-3">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#84363C]">
            Ringkasan Kebijakan 1 Halaman · TEMU·TB · KIS ANAVA #21 UGM
          </p>
          <h1 className="mt-1 font-display text-xl font-bold text-[#3B1B22]">
            Menemukan Kasus TB yang Hilang &amp; Mengirim Rontgen ke Tempat yang Tepat
          </h1>
        </div>
        <div className="text-right font-mono text-[10px] text-[#6B484E]">
          <div>Versi data: {data.meta.versi}</div>
          <div>SHA klaim: {data.meta.klaim_sha.slice(0, 12)}</div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 text-xs">
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">Estimasi TB 2024 [DATA RESMI]</div>
          <div className="font-display text-lg font-bold">{fmtInt(kpi.estimasi_2024.v)}</div>
        </div>
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">Celah Tak Tercatat 2024 [HASIL HITUNG TIM]</div>
          <div className="font-display text-lg font-bold">{fmtInt(kpi.celah_2024.v)}</div>
        </div>
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">TC Nasional 2025 [DATA RESMI]</div>
          <div className="font-display text-lg font-bold">{kpi.tc_2025.v}% (2/38 ≥90%)</div>
        </div>
        <div className="rounded-lg border border-[#E3D0CA] p-2">
          <div className="text-[10px] text-[#6B484E]">Biaya/Kasus Optimal vs Prop. [SIMULASI]</div>
          <div className="font-display text-lg font-bold">
            {fmtRpJuta(biaya.per_kasus_optimal)} vs {fmtRpJuta(biaya.per_kasus_proporsional)}
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-4 text-[11px] leading-relaxed">
        <div>
          <h2 className="font-display text-sm font-bold">1. Dua Jenis Kasus Hilang (Triangulasi SKI ÷ Notifikasi)</h2>
          <p className="mt-1 text-[#6B484E]">
            Kasus hilang tidak mengikuti kemiskinan (ρ = {data.nasional.tambahan.rho_tc_kemiskinan.v}). Di 34 provinsi,
            terdapat <strong>8 provinsi celah pelaporan</strong> (terdiagnosis dokter tetapi belum tercatat di SITB):{" "}
            {celahPelaporan.map((p) => p.provinsi).join(", ")}. Solusi utamanya adalah <em>bridging</em> SIMRS/klinik
            swasta ke SITB/SATUSEHAT, bukan hanya menambah skrining.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold">2. Alokasi Optimal Rontgen Keliling (Jawa Tengah)</h2>
          <p className="mt-1 text-[#6B484E]">
            Dengan {data.alokasi_default.unit} unit × {data.alokasi_default.hari} hari (c={data.alokasi_default.c}, ε=
            {data.alokasi_default.eps}), alokasi <em>greedy</em> menemukan{" "}
            <strong>{fmtInt(alok.optimal.kasus)} kasus</strong> ({fmtDec(alok.rasio_opt_vs_prop, 2)}× dibanding
            proporsional penduduk) [SIMULASI]:
          </p>
          <ul className="mt-1 list-disc pl-4 font-mono text-[10px]">
            {top5Kab.map((k) => (
              <li key={k.kode_bps}>
                {k.kab_kota}: {k.hari_optimal} hari-unit → ±{fmtInt(k.kasus_optimal)} kasus (TC {fmtDec(k.tc_mentah, 0)}%)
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
