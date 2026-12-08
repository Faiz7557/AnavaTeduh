import { useMemo, useState } from "react";
import {
  TeduhChartBarIcon,
  TeduhFlameIcon,
  TeduhGlobeIcon,
  TeduhMapPinIcon,
  TeduhPercentIcon,
  TeduhShieldCheckIcon,
  TeduhThermometerSunIcon,
  TeduhUmbrellaIcon,
  TeduhWalletIcon,
} from "@/components/ui/teduh-icons";
import SalesMetricsCard, {
  type CohortIndicator,
  type RevenueSlice,
  type SalesMetric,
} from "@/components/ui/shadcn-studio-chart-component-01";
import { TeduhLogoMark } from "@/components/ui/tropical-brand";
import { runProvinceSimulation, type SimulationParams } from "@/lib/wbgt-physics";
import { cn } from "@/lib/utils";
import type { CityCaseStudy, ProvinceRecord, TeduhMasterV2 } from "@/types/teduh";

interface TeduhExecutiveOverviewProps {
  data: TeduhMasterV2;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  simParams: SimulationParams;
}

type OverviewScope = "national" | "province";

export function TeduhExecutiveOverview({
  data,
  province,
  activeCity,
  simParams,
}: TeduhExecutiveOverviewProps) {
  const [scope, setScope] = useState<OverviewScope>("national");

  const heatmap = activeCity?.heatmap_12x12 ?? data.heatmaps_38prov[province.provinsi];

  const sim = useMemo(
    () => runProvinceSimulation(province, heatmap, simParams),
    [province, heatmap, simParams],
  );

  // Compute cluster-level economic loss directly from verified 38-province records
  const nationalClusterStats = useMemo(() => {
    const totals = { k1: 0, k2: 0, k3: 0, k4: 0 };
    let totalDays = 0;
    let menipuDays = 0;
    let totalHemat = 0;
    for (const p of data.provinces_38) {
      totalDays += p.hari_exceed_275_2024;
      menipuDays += p.hari_menipu_2024;
      totalHemat += p.hemat_upah_kombinasi_triliun_rp_thn;
      if (p.tipologi_gmm.startsWith("Klaster 1")) totals.k1 += p.kerugian_ekonomi_mid_triliun_rp;
      else if (p.tipologi_gmm.startsWith("Klaster 2")) totals.k2 += p.kerugian_ekonomi_mid_triliun_rp;
      else if (p.tipologi_gmm.startsWith("Klaster 3")) totals.k3 += p.kerugian_ekonomi_mid_triliun_rp;
      else totals.k4 += p.kerugian_ekonomi_mid_triliun_rp;
    }
    const grandTotal = totals.k1 + totals.k2 + totals.k3 + totals.k4;
    const menipuPct = totalDays > 0 ? (menipuDays / totalDays) * 100 : 96.8;
    const k2Share = grandTotal > 0 ? (totals.k2 / grandTotal) * 100 : 81.7;
    const bpuTriliun = data.metadata.national_summary.bpu_subsidy_triliun_rp_yr;
    const ratio = bpuTriliun > 0 ? totalHemat / bpuTriliun : 27.2;

    return {
      totals,
      grandTotal,
      menipuPct,
      k2Share,
      totalHemat,
      bpuTriliun,
      ratio,
    };
  }, [data]);

  const scopeToggle = (
    <div
      role="tablist"
      aria-label="Cakupan Ringkasan Eksekutif"
      className="inline-flex items-center rounded-full bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10"
    >
      <button
        type="button"
        role="tab"
        aria-selected={scope === "national"}
        onClick={() => setScope("national")}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer",
          scope === "national"
            ? "bg-white text-[#063B4D] ring-1 ring-[#063B4D]/12 shadow-xs"
            : "text-[#466873] hover:text-[#063B4D]",
        )}
      >
        <TeduhGlobeIcon className="size-4" />
        <span>Nasional (38 Prov)</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={scope === "province"}
        onClick={() => setScope("province")}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer",
          scope === "province"
            ? "bg-[#0A8F9D] text-white shadow-xs"
            : "text-[#466873] hover:text-[#063B4D]",
        )}
      >
        <span
          className={cn(
            "inline-flex size-4.5 items-center justify-center rounded-full",
            scope === "province" ? "bg-white/95" : "",
          )}
        >
          <TeduhMapPinIcon className="size-3.5" />
        </span>
        <span className="max-w-36 truncate">{province.provinsi}</span>
      </button>
    </div>
  );

  if (scope === "province") {
    const provMetrics: SalesMetric[] = [
      {
        icon: TeduhFlameIcon,
        title: "Hari WBGT >27,5°C",
        value: `${province.hari_exceed_275_2024} hr/thn`,
        caption: `Tren ${province.mk_d275_decade >= 0 ? "+" : ""}${province.mk_d275_decade.toFixed(1)} hr/dekade`,
        badgeClassName: "bg-[#FBF0F7] ring-1 ring-[#B8227B]/18",
        valueClassName: "text-[#B8227B]",
      },
      {
        icon: TeduhThermometerSunIcon,
        title: "Luput Termometer",
        value: `${province.share_menipu_pct.toFixed(1)}%`,
        caption: `Tmax rerata ${province.t2m_max_mean_2024.toFixed(1)}°C`,
        badgeClassName: "bg-[#FDF2F0] ring-1 ring-[#C65A4B]/20",
        valueClassName: "text-[#C65A4B]",
      },
      {
        icon: TeduhWalletIcon,
        title: "Erosi Upah (Mid)",
        value: `Rp ${province.kerugian_ekonomi_mid_triliun_rp.toFixed(2)} T`,
        caption: `${Math.round(province.est_pekerja_informal_ribu).toLocaleString("id-ID")} rb pekerja informal`,
        badgeClassName: "bg-[#F4F8F9] ring-1 ring-[#063B4D]/12",
      },
      {
        icon: TeduhShieldCheckIcon,
        title: "Subsidi BPU APBD",
        value: `Rp ${sim.bpuCostMiliarRpYr.toFixed(1)} M`,
        caption: `Rp ${sim.bpuMonthlyTariffRp.toLocaleString("id-ID")}/bln · rasio ${sim.benefitCostRatio > 0 ? `${sim.benefitCostRatio.toFixed(1)}×` : "—"}`,
        badgeClassName: "bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/18",
        valueClassName: "text-[#0A8F9D]",
      },
    ];

    const riskSlices: RevenueSlice[] = [
      {
        id: "hazard",
        label: "Hazard (WBGT)",
        value: Number(Math.max(0.1, province.idx_hazard).toFixed(1)),
        color: "#0A8F9D",
      },
      {
        id: "exposure",
        label: "Exposure (Informal)",
        value: Number(Math.max(0.1, province.idx_exposure).toFixed(1)),
        color: "#4CC6C3",
      },
      {
        id: "vuln",
        label: "Vulnerability (Sosial)",
        value: Number(Math.max(0.1, province.idx_vuln).toFixed(1)),
        color: "#A6E3E0",
      },
    ];

    const provIndicators: CohortIndicator[] = [
      {
        icon: TeduhChartBarIcon,
        label: `Erosi Teredam Rp ${sim.econSavedTriliunRp.toFixed(2)} T/thn`,
        sublabel: `Hemat ${sim.wlfSavedPp.toFixed(1)} pp WLF (${simParams.outdoorSharePct}% outdoor)`,
      },
      {
        icon: TeduhPercentIcon,
        label: `Cakupan ${Math.round(sim.bpuWorkersCoveredRibu).toLocaleString("id-ID")} rb Pekerja BPU`,
        sublabel: `Sasaran ${simParams.bpuCoveragePct}% · pagu Rp ${sim.bpuCostMiliarRpYr.toFixed(1)} M/thn`,
      },
    ];

    const shiftName =
      simParams.shiftPreset === "teduh"
        ? "Shift TEDUH"
        : simParams.shiftPreset === "fajar"
          ? "Fajar Ringkas"
          : "Standar 08–16";

    return (
      <section aria-label={`Ringkasan Eksekutif ${province.provinsi}`}>
        <SalesMetricsCard
          title="Profil Termal & Simulasi Provinsi"
          headerAction={scopeToggle}
          company={{
            name: `${province.provinsi} · ${province.ibukota}`,
            email: `${province.tipologi_gmm} · Elevasi ~${province.elev_m_approx} m dpl`,
            logoNode: (
              <div className="flex size-11.5 shrink-0 items-center justify-center rounded-2xl bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/20">
                <TeduhMapPinIcon className="size-7" />
              </div>
            ),
          }}
          metrics={provMetrics}
          revenueTitle="Komposisi Indeks Risiko"
          revenueSlices={riskSlices}
          revenueTotal={province.teduh_risk_score.toFixed(1)}
          revenueTotalLabel="Skor / 100"
          revenueValueSuffix=" pt"
          planCompletedLabel="Pekerja Informal (BPS)"
          planCompleted={Math.round(province.informal_pct_2025)}
          planCompletedDisplay={`${province.informal_pct_2025.toFixed(1)}%`}
          salesPlanTitle="Reduksi Simulasi"
          salesPlanPercentage={sim.reductionPct}
          salesPlanDisplay={`-${sim.reductionPct.toFixed(1)}%`}
          salesPlanCaption={`${shiftName} + ${simParams.shelterPct}% shelter (${simParams.workloadW}W)`}
          cohortTitle={`Backtest 2024 · ${province.provinsi}`}
          cohortDescription={
            <span>
              Jam bahaya WBGT terpangkas dari{" "}
              <strong className="font-mono text-[#B8227B] tabular-nums">
                {sim.baseHoursDanger.toLocaleString("id-ID")}
              </strong>{" "}
              menjadi{" "}
              <strong className="font-mono text-[#0A8F9D] tabular-nums">
                {sim.simHoursDanger.toLocaleString("id-ID")} jam/thn
              </strong>{" "}
              (<strong className="text-[#063B4D]">{sim.hoursSaved.toLocaleString("id-ID")} jam</strong>{" "}
              terselamatkan). Kapasitas kerja hilang (WLF {simParams.workloadW}W) turun dari{" "}
              <span className="font-mono font-semibold text-[#466873]">{sim.baseWlfPct.toFixed(1)}%</span>{" "}
              ke <span className="font-mono font-semibold text-[#0A8F9D]">{sim.simWlfPct.toFixed(1)}%</span>.
            </span>
          }
          cohortIndicators={provIndicators}
        />
      </section>
    );
  }

  // Default: Verified National Executive Overview (38 Provinces)
  const nationalMetrics: SalesMetric[] = [
    {
      icon: TeduhFlameIcon,
      title: "Hari Termometer Menipu",
      value: `${nationalClusterStats.menipuPct.toFixed(1).replace(".", ",")}%`,
      caption: "WBGT >27,5°C saat Tmax ≤ 33°C (2024)",
      badgeClassName: "bg-[#FDF2F0] ring-1 ring-[#C65A4B]/20",
      valueClassName: "text-[#C65A4B]",
    },
    {
      icon: TeduhWalletIcon,
      title: "Erosi Upah Informal",
      value: `Rp ${nationalClusterStats.grandTotal.toFixed(1).replace(".", ",")} T/thn`,
      caption: "Rentang Rp 98,2–335,9 T · FEB UGM",
      badgeClassName: "bg-[#FBF0F7] ring-1 ring-[#B8227B]/18",
      valueClassName: "text-[#B8227B]",
    },
    {
      icon: TeduhUmbrellaIcon,
      title: "Reduksi Shift + Shelter",
      value: "-82,4%",
      caption: "Yogyakarta/UGM: -93,8% jam bahaya",
      badgeClassName: "bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/18",
      valueClassName: "text-[#0A8F9D]",
    },
    {
      icon: TeduhShieldCheckIcon,
      title: "Subsidi BPJS TK BPU",
      value: "Rp 16.800/bln",
      caption: "Pagu Rp 6,73 T/thn nasional (JKK+JKM)",
      badgeClassName: "bg-[#F3F7ED] ring-1 ring-[#6B8F3D]/20",
    },
  ];

  const clusterSlices: RevenueSlice[] = [
    {
      id: "klaster2",
      label: "Klaster 2 · Padat Ekonomi (19)",
      value: Number(nationalClusterStats.totals.k2.toFixed(1)),
      color: "#0A8F9D",
    },
    {
      id: "klaster1",
      label: "Klaster 1 · Kritis Ganda (14)",
      value: Number(nationalClusterStats.totals.k1.toFixed(1)),
      color: "#4CC6C3",
    },
    {
      id: "klaster3",
      label: "Klaster 3 · Transisi Tropis (3)",
      value: Number(nationalClusterStats.totals.k3.toFixed(1)),
      color: "#A6E3E0",
    },
  ];

  const nationalIndicators: CohortIndicator[] = [
    {
      icon: TeduhChartBarIcon,
      label: `Hemat Produktivitas Rp ${nationalClusterStats.totalHemat.toFixed(1).replace(".", ",")} T/thn`,
      sublabel: "Kombinasi shift pagi–sore & tenda blok 80% radiasi",
    },
    {
      icon: TeduhPercentIcon,
      label: `Pagu BPU Rp ${nationalClusterStats.bpuTriliun.toFixed(2).replace(".", ",")} T/thn (${nationalClusterStats.ratio.toFixed(1).replace(".", ",")}× rasio)`,
      sublabel: "Validasi 2024: n = 13.908 · r = 0,981 · RMSE 0,50°C",
    },
  ];

  return (
    <section aria-label="Ringkasan Angka Terverifikasi Nasional">
      <SalesMetricsCard
        title="Ringkasan Risiko Termal & Ekonomi Nasional"
        headerAction={scopeToggle}
        company={{
          name: "Teduh · 38 Provinsi Indonesia",
          email: "NASA POWER (1984–2026) · BPS 2025 · Permenaker RI No. 5/2018 · World Bank CCKP",
          logoNode: <TeduhLogoMark className="size-11" />,
        }}
        metrics={nationalMetrics}
        revenueTitle="Erosi Upah per Klaster GMM"
        revenueSlices={clusterSlices}
        revenueTotal={`Rp ${nationalClusterStats.grandTotal.toFixed(1).replace(".", ",")} T`}
        revenueTotalLabel="Erosi / Tahun"
        revenueValueSuffix=" T"
        planCompletedLabel="Konsentrasi Klaster 2 (19 Prov)"
        planCompleted={Math.round(nationalClusterStats.k2Share)}
        planCompletedDisplay={`${nationalClusterStats.k2Share.toFixed(1).replace(".", ",")}%`}
        salesPlanTitle="Efektivitas Adaptasi"
        salesPlanPercentage={82.4}
        salesPlanDisplay="-82,4%"
        salesPlanCaption="Jam bahaya 2024 terpangkas nasional (Shift + Shelter)"
        cohortTitle="Indikator Proteksi Pekerja Informal (Backtest 2024)"
        cohortDescription={
          <span>
            Menggeser kerja luar ruang ke{" "}
            <strong className="font-mono text-[#063B4D]">06–11 + 15–17 LST</strong> dan memasang
            naungan teduh (<strong className="text-[#55742E]">blok 80% radiasi</strong>) memangkas{" "}
            <strong className="font-mono text-[#0A8F9D]">82,4%</strong> jam bahaya nasional — hingga{" "}
            <strong className="font-mono text-[#0A8F9D]">93,8%</strong> di DI Yogyakarta — dengan
            manfaat ekonomi jauh melampaui pagu subsidi BPJS TK BPU.
          </span>
        }
        cohortIndicators={nationalIndicators}
      />
    </section>
  );
}
