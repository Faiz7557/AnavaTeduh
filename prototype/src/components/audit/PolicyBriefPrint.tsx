import { TeduhBrandLockup } from "@/components/ui/tropical-brand";
import { runProvinceSimulation, type SimulationParams } from "@/lib/wbgt-physics";
import type { ProvinceRecord, TeduhMasterV2 } from "@/types/teduh";

interface PolicyBriefPrintProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  params: SimulationParams;
}

/**
 * Clean 1-page A4 print-ready Policy Brief & Draft Disnaker Circular
 * triggered via `window.print()` with CSS `@media print` (0 heavy PDF dependencies).
 */
export function PolicyBriefPrint({ data, province, params }: PolicyBriefPrintProps) {
  const heatmap = data.heatmaps_38prov[province.provinsi];
  const sim = runProvinceSimulation(province, heatmap, params);
  const shiftLabel =
    params.shiftPreset === "teduh"
      ? "Shift Pagi TEDUH (06.00–11.00 + 15.00–17.00 LST)"
      : params.shiftPreset === "fajar"
        ? "Shift Fajar Ringkas (06.00–10.00 + 15.00–17.00 LST)"
        : "Jadwal Kerja Standar (08.00–16.00 LST)";

  return (
    <div className="print-only hidden text-[#111111] font-sans text-[11px] leading-relaxed">
      {/* Official Header */}
      <div className="flex items-start justify-between border-b-2 border-[#0A8F9D] pb-3">
        <div>
          <div className="flex items-center gap-3">
            <TeduhBrandLockup
              layout="horizontal"
              logoClassName="size-7"
              wordmarkClassName="h-4 w-auto"
            />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0A8F9D]">
              · RINGKASAN KEBIJAKAN ADAPTASI STRES PANAS KERJA (1 HALAMAN)
            </span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#063B4D]">
            Protokol Jam Kerja Adaptif WBGT &amp; Subsidi BPJS TK BPU — {province.provinsi}
          </h1>
          <p className="text-[10px] text-[#57534E]">
            Dasar Hukum: Permenaker RI No. 5 Tahun 2018 (Lampiran I NAB ISBB/WBGT) · Referensi
            Preseden: Perbup Sleman No. 45/2022
          </p>
        </div>
        <div className="text-right font-mono text-[10px] text-[#57534E]">
          <div>Ibukota Ref: {province.ibukota}</div>
          <div>Elevasi: ~{province.elev_m_approx} m dpl</div>
          <div>Skor Risiko: {province.teduh_risk_score.toFixed(1)}/100</div>
        </div>
      </div>

      {/* 1. Ringkasan Bukti Risiko */}
      <div className="mt-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A8F9D]">
          1. Diagnosis Bukti Iklim &amp; Kerentanan Pekerja Informal [DATA RESMI + HASIL MODEL]
        </h2>
        <div className="mt-1.5 grid grid-cols-4 gap-2">
          <div className="rounded border border-stone-300 p-2">
            <div className="text-[9px] text-stone-600">Hari WBGT &gt;27,5°C (2024)</div>
            <div className="font-mono text-sm font-bold text-[#B8227B]">
              {province.hari_exceed_275_2024} hr/thn
            </div>
          </div>
          <div className="rounded border border-stone-300 p-2">
            <div className="text-[9px] text-stone-600">Luput Termometer (T≤33°C)</div>
            <div className="font-mono text-sm font-bold text-[#C65A4B]">
              {province.share_menipu_pct.toFixed(1)}% ({province.hari_menipu_2024} hr)
            </div>
          </div>
          <div className="rounded border border-stone-300 p-2">
            <div className="text-[9px] text-stone-600">Pekerja Informal (BPS 2025)</div>
            <div className="font-mono text-sm font-bold">
              {province.informal_pct_2025.toFixed(1)}% ({province.est_pekerja_informal_ribu.toFixed(0)} rb)
            </div>
          </div>
          <div className="rounded border border-stone-300 p-2">
            <div className="text-[9px] text-stone-600">Erosi Upah (Low–Mid–High)</div>
            <div className="font-mono text-sm font-bold">
              Rp {province.kerugian_ekonomi_mid_triliun_rp.toFixed(2)} T/thn
            </div>
          </div>
        </div>
        <p className="mt-2">
          Klasifikasi tipologi wilayah: <strong>{province.tipologi_gmm}</strong>. Analisis GEV
          non-stasioner (1984–2025) menunjukkan panas ekstrem &ldquo;1-dalam-20-tahun&rdquo; era
          1984 ({province.rl20_1984_c.toFixed(1)}°C) kini berulang rata-rata setiap{" "}
          <strong>{province.rp_2025_of_1984_20yr_event.toFixed(1)} tahun</strong> pada 2025. Tanpa
          adaptasi, proyeksi CMIP6 2050 (SSP5-8.5) mendorong jam kerja di atas 27,5°C dari{" "}
          <strong>{province.work_hrs_gt_275_2024}</strong> menjadi{" "}
          <strong>{province.hrs275_ssp585_2050} jam/tahun</strong>.
        </p>
        {province.elev_flag_high === 1 ? (
          <p className="mt-1 rounded border border-blue-300 bg-blue-50 p-1.5 text-[10px]">
            <strong>Catatan Quality Gate Elevasi:</strong> Titik referensi ibukota (
            {province.ibukota}, {province.elev_m_approx} m) memiliki karakteristik dataran tinggi.
            Implementasi kabupaten/kota wajib memisahkan zona pesisir/dataran rendah dari zona
            pegunungan.
          </p>
        ) : null}
      </div>

      {/* 2. Hasil Simulasi Intervensi */}
      <div className="mt-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A8F9D]">
          2. Rekomendasi Paket Intervensi &amp; Backtest 2024 [SIMULASI/ASUMSI]
        </h2>
        <table className="mt-1.5 w-full border-collapse border border-stone-300 text-[10px]">
          <thead>
            <tr className="bg-stone-100 text-left">
              <th className="border border-stone-300 p-1.5">Parameter Skenario Terpilih</th>
              <th className="border border-stone-300 p-1.5">Baseline 2024</th>
              <th className="border border-stone-300 p-1.5">Skenario Teduh</th>
              <th className="border border-stone-300 p-1.5">Dampak Terukur</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-stone-300 p-1.5">
                Jadwal: {shiftLabel} · Shelter blok radiasi {params.shelterPct}% ({params.workloadW}W)
              </td>
              <td className="border border-stone-300 p-1.5 font-mono">
                {sim.baseHoursDanger.toLocaleString("id-ID")} jam/thn
              </td>
              <td className="border border-stone-300 p-1.5 font-mono font-bold text-[#0A8F9D]">
                {sim.simHoursDanger.toLocaleString("id-ID")} jam/thn
              </td>
              <td className="border border-stone-300 p-1.5 font-mono font-bold">
                -{sim.reductionPct.toFixed(1)}% ({sim.hoursSaved.toLocaleString("id-ID")} jam)
              </td>
            </tr>
            <tr>
              <td className="border border-stone-300 p-1.5">
                Erosi Kapasitas Kerja (WLF Kjellstrom/ILO) &amp; Potensi Upah Terselamatkan
              </td>
              <td className="border border-stone-300 p-1.5 font-mono">
                {sim.baseWlfPct.toFixed(1)}%
              </td>
              <td className="border border-stone-300 p-1.5 font-mono font-bold">
                {sim.simWlfPct.toFixed(1)}%
              </td>
              <td className="border border-stone-300 p-1.5 font-mono font-bold">
                Hemat {sim.wlfSavedPp.toFixed(1)} pp (~Rp {sim.econSavedTriliunRp.toFixed(2)} T/thn)
              </td>
            </tr>
            <tr>
              <td className="border border-stone-300 p-1.5">
                Subsidi BPJS TK BPU (Rp {sim.bpuMonthlyTariffRp.toLocaleString("id-ID")}/bln ·{" "}
                {params.bpuCoveragePct}% sasaran · pangsa outdoor {params.outdoorSharePct}%)
              </td>
              <td className="border border-stone-300 p-1.5">Cakupan eksisting ~16–24%</td>
              <td className="border border-stone-300 p-1.5 font-mono font-bold">
                +{Math.round(sim.bpuWorkersCoveredRibu).toLocaleString("id-ID")} rb pekerja
              </td>
              <td className="border border-stone-300 p-1.5 font-mono font-bold">
                Pagu Rp {sim.bpuCostMiliarRpYr.toFixed(1)} M/thn
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 3. Draf Klausul Operasional Berbasis Pembagian Kewenangan UU 23/2014 */}
      <div className="mt-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A8F9D]">
          3. Draf Klausul Operasional (Mandat Provinsi vs Kab/Kota &amp; PPK SMKK)
        </h2>
        <ol className="mt-1 list-decimal pl-4 space-y-1">
          <li>
            <strong>Disnakertrans Provinsi / UPT Pengawasan K3 (UU 23/2014 &amp; Permenaker 5/2018):</strong>{" "}
            Menerbitkan edaran kepatuhan NAB ISBB/WBGT &amp; mengawasi proyek konstruksi/perkebunan
            besar agar menerapkan jadwal adaptif panas (06.00–11.00 + 15.00–17.00) serta jeda teduh.
          </li>
          <li>
            <strong>PPK Konstruksi &amp; Pemda Kab/Kota (Permen PUPR 10/2021 SMKK &amp; Pos UKK):</strong>{" "}
            Mewajibkan komponen tenda teduh &amp; air minum dingin dalam Biaya Penerapan SMKK RAB
            tender, menyediakan pos teduh di koridor ojol/pasar (tanpa melarang narik siang), serta
            mengaktifkan edukasi P3K panas melalui Pos UKK Puskesmas (Permenkes 100/2015).
          </li>
          <li>
            <strong>Jaring Pengaman Sosial BPU (APBD / DBHCHT / Dana Desa / SERTAKAN CSR):</strong>{" "}
            Memprioritaskan perluasan subsidi iuran BPJS TK BPU (Rp{" "}
            {sim.bpuMonthlyTariffRp.toLocaleString("id-ID")}/orang/bln untuk JKK &amp; JKM) bagi
            pekerja informal luar ruang terdaftar P3KE/DTKS (preseden Perbup Sleman No. 45/2022).
          </li>
        </ol>
      </div>

      {/* Footer Transparency Note */}
      <div className="mt-4 border-t border-stone-300 pt-2 text-[9px] text-stone-600 flex justify-between">
        <span>
          Sumber: NASA POWER 1984–2026 (validasi n=13.908, r=0,981, RMSE 0,50°C), BPS 2025, World
          Bank CCKP CMIP6, Permenaker 5/2018, BPJS TK 2025.
        </span>
        <span>Catatan: Angka penghematan merupakan simulasi; validasi lapangan via pilot kota.</span>
      </div>
    </div>
  );
}
