import { fmtDec, fmtInt, fmtRpJuta } from "@/lib/label";
import { hitungAlokasiV2 } from "@/lib/alokasi";
import type { TemuTB } from "@/types/temu";

/**
 * Tata letak cetak 1 halaman A4 untuk D-13 (Ringkasan Kebijakan PDF v2 via cetak browser).
 */
export function RingkasanKebijakanPrint({ data }: { data: TemuTB }) {
  const kpi = data.nasional.kpi;
  const milp = data.modeling_v2.alokasi_milp;
  const alok = hitungAlokasiV2(data.jateng, {
    unit: 4,
    hari: 220,
    c: 150,
    preset: "milp_v2b",
    koreksiLintasBatas: true,
    ekuitas7Bayes: true,
    batasTcm: true,
  });
  const totalBiaya = milp.total_anggaran_miliar_rp * 1e9;
  const perKasusV2b = alok.kasus_terpilih > 0 ? totalBiaya / alok.kasus_terpilih : 0;
  const perKasusProp = alok.kasus_prop_umum > 0 ? totalBiaya / alok.kasus_prop_umum : 0;
  const top6Kab = [...alok.per_kab].sort((a, b) => b.hari - a.hari).slice(0, 6);
  const celahPelaporan = data.triangulasi.filter((t) => t.tipe_celah.startsWith("Celah pelaporan"));

  return (
    <div className="print-only hidden p-4 text-[#3B1B22]">
      <div className="flex items-start justify-between border-b-2 border-[#5A3137] pb-3">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#84363C]">
            Ringkasan Kebijakan 1 Halaman, TB Catch v{data.meta.versi}, KIS ANAVA #21 UGM
          </p>
          <h1 className="mt-1 font-display text-xl font-bold text-[#3B1B22]">
            Orkestrator Penemuan, Retensi OAT 6 Bulan &amp; Pelaporan TB (CAD-Agnostic)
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
          <div className="text-[10px] text-[#6B484E]">Biaya/Kasus MILP v2b vs Prop. [SIMULASI]</div>
          <div className="font-display text-lg font-bold">
            {fmtRpJuta(perKasusV2b)} vs {fmtRpJuta(perKasusProp)}
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-4 text-[11px] leading-relaxed">
        <div>
          <h2 className="font-display text-sm font-bold">1. 6 Segmen Paket MATCH &amp; Geografi (38 Provinsi)</h2>
          <p className="mt-1 text-[#6B484E]">
            Keterpencilan geografis berkorelasi dengan <strong>TSR</strong> (ρ = {fmtDec(data.modeling_v2.spasial_kausal.korelasi_tsr_keterpencilan_spearman, 2)})
            lebih kuat daripada <strong>TC</strong> (ρ = {fmtDec(data.modeling_v2.spasial_kausal.korelasi_tc_keterpencilan_spearman, 2)}).
            Papua Pegunungan (DOB 2022, TC 41%, TSR 56%) masuk Segmen E (paket ganda 3T + PMO + TB-HIV). Sementara{" "}
            <strong>8 provinsi dengan indikasi celah pelaporan</strong> ({celahPelaporan.map((p) => p.provinsi).join(", ")}) perlu menguji dugaan melalui
            rekonsiliasi klaim BPJS/OAT vs SITB (DPPM).
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold">2. MILP Adil v2b Jawa Tengah (NNS + Lintas Batas + TCM)</h2>
          <p className="mt-1 text-[#6B484E]">
            Dengan 4 unit × 220 hari (132.000 disaring), MILP Adil v2b menemukan{" "}
            <strong>{fmtInt(alok.kasus_terpilih)} kasus</strong> ({fmtDec(alok.rasio_vs_prop_umum, 2)}× proporsional umum),
            menjangkau <strong>7/7 kab tertinggal Bayes</strong> dengan <em>Price of Fairness</em> hanya{" "}
            <strong>{fmtDec(milp.price_of_fairness_pct, 2)}%</strong> [SIMULASI]:
          </p>
          <ul className="mt-1 list-disc pl-4 font-mono text-[10px]">
            {top6Kab.map((k) => (
              <li key={k.kode_bps}>
                {k.kab_kota}: {k.hari} hari-unit → ±{fmtDec(k.kasus, 1)} kasus (TC koreksi {fmtDec(k.tc_aktif, 0)}%)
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
