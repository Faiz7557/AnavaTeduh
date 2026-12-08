import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import {
  TeduhDocumentIcon,
  TeduhFlameIcon,
  TeduhFlaskIcon,
  TeduhHardHatIcon,
  TeduhLandmarkIcon,
  TeduhLayersIcon,
  TeduhMapIcon,
  TeduhMapPinIcon,
  TeduhMountainIcon,
  TeduhShieldCheckIcon,
  TeduhSlidersIcon,
  TeduhUmbrellaIcon,
  TeduhWalletIcon,
} from "@/components/ui/teduh-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RoleTropicalHero, type RoleHeroKpi } from "@/components/ui/role-tropical-hero";
import { SegmentedProgressBar } from "@/components/ui/shadcn-studio-chart-component-01";
import { TropicalPalmWatermark } from "@/components/ui/tropical-brand";
import { TeduhExecutiveOverview } from "@/components/overview/TeduhExecutiveOverview";
import { TeduhMap } from "@/components/atlas/TeduhMap";
import { PolicyPriorityMatrix } from "@/components/policy/PolicyPriorityMatrix";
import { TeduhSimulator } from "@/components/simulator/TeduhSimulator";
import { runProvinceSimulation, type SimulationParams } from "@/lib/wbgt-physics";
import type {
  CityCaseStudy,
  IndoGeoCollection,
  ProvinceRecord,
  TeduhMasterV2,
} from "@/types/teduh";

interface PolicyWorkspaceProps {
  data: TeduhMasterV2;
  geojson: IndoGeoCollection;
  province: ProvinceRecord;
  activeCity: CityCaseStudy | null;
  simParams: SimulationParams;
  onChangeParams: (next: SimulationParams) => void;
  onSelectProvince: (prov: string) => void;
  onSelectCity: (city: CityCaseStudy) => void;
  onPrintPolicyBrief: () => void;
  onHandoffToCoordinator: () => void;
  onOpenScienceLab: () => void;
}

export function PolicyWorkspace({
  data,
  geojson,
  province,
  activeCity,
  simParams,
  onChangeParams,
  onSelectProvince,
  onSelectCity,
  onPrintPolicyBrief,
  onHandoffToCoordinator,
  onOpenScienceLab,
}: PolicyWorkspaceProps) {
  const heatmap = activeCity?.heatmap_12x12 ?? data.heatmaps_38prov[province.provinsi];
  const sim = useMemo(
    () => runProvinceSimulation(province, heatmap, simParams),
    [province, heatmap, simParams],
  );

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroKpis: RoleHeroKpi[] = [
    {
      icon: TeduhFlameIcon,
      value: `${province.hari_exceed_275_2024} hr`,
      label: "Hari WBGT >27,5°C (2024)",
      caption: `${province.share_menipu_pct.toFixed(1)}% luput termometer ≤33°C`,
      accentClass: "text-[#C65A4B]",
      badgeClass: "bg-[#FDF2F0]",
    },
    {
      icon: TeduhWalletIcon,
      value: `Rp ${province.kerugian_ekonomi_mid_triliun_rp.toFixed(2)} T`,
      label: "Erosi Upah Provinsi / Thn",
      caption: `${Math.round(province.est_pekerja_informal_ribu).toLocaleString("id-ID")} rb pekerja informal`,
      accentClass: "text-[#B8227B]",
      badgeClass: "bg-[#FBF0F7]",
    },
    {
      icon: TeduhUmbrellaIcon,
      value: `-${sim.reductionPct.toFixed(1)}%`,
      label: "Reduksi Skenario Aktif",
      caption: `Shift ${simParams.shiftPreset.toUpperCase()} + Shelter ${simParams.shelterPct}%`,
      accentClass: "text-[#0A8F9D]",
      badgeClass: "bg-[#ECF8F7]",
    },
    {
      icon: TeduhShieldCheckIcon,
      value: `Rp ${sim.bpuCostMiliarRpYr.toFixed(1)} M`,
      label: "Pagu Subsidi BPU / Thn",
      caption: `Rp ${sim.bpuMonthlyTariffRp.toLocaleString("id-ID")}/bln · rasio ${sim.benefitCostRatio > 0 ? `${sim.benefitCostRatio.toFixed(1)}×` : "—"}`,
      accentClass: "text-[#55742E]",
      badgeClass: "bg-[#F3F7ED]",
    },
  ];

  return (
    <div className="bg-tropical-mist">
      {/* Role 1 Tailored Tropical Split-Aerial Hero */}
      <RoleTropicalHero
        ariaLabel="Beranda Role Pembuat Kebijakan dan Perencana Daerah"
        eyebrow="ROLE 1 · COMMAND CENTER KEBIJAKAN · 38 PROVINSI"
        badges={
          <Badge variant="safe">
            <TeduhLandmarkIcon className="size-3.5" />
            UU 23/2014 · Permenaker 5/2018 · Perbup Sleman 45/2022
          </Badge>
        }
        headline={
          <>
            Petakan Risiko <span className="text-[#0A8F9D]">WBGT</span>,
            <br />
            Alokasi Fiskal <span className="text-[#6B8F3D]">Tepat Sasaran.</span>
          </>
        }
        description={
          <>
            Dirancang untuk <strong className="text-[#063B4D]">Disnaker Provinsi (K3)</strong>,{" "}
            <strong className="text-[#063B4D]">Bappeda/BPKAD Kab/Kota</strong>,{" "}
            <strong className="text-[#063B4D]">PPK PU</strong>, dan{" "}
            <strong className="text-[#063B4D]">BPJS TK</strong> — pisahkan zona kritis dari
            dataran tinggi, hitung bauran APBD/DBHCHT/Dana Desa, lalu cetak Policy Brief 1 halaman.
          </>
        }
        imageSrc="/assets/tropical/hero-tropical.webp"
        imageAlt="Pemandangan udara kanopi palem tropis dan pesisir Indonesia untuk pemetaan kebijakan 38 provinsi"
        controls={
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white/95 p-1.5 pl-4 ring-1 ring-[#063B4D]/12 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.18)] max-w-md">
              <TeduhMapPinIcon className="size-5 shrink-0" />
              <select
                aria-label="Pilih Provinsi Fokus Kebijakan"
                value={province.provinsi}
                onChange={(e) => onSelectProvince(e.target.value)}
                className="h-9 min-w-0 flex-1 bg-transparent text-xs font-semibold text-[#063B4D] outline-none cursor-pointer sm:text-sm"
              >
                {data.provinces_38.map((p) => (
                  <option key={p.provinsi} value={p.provinsi}>
                    {p.provinsi} ({p.ibukota})
                  </option>
                ))}
              </select>
              <Button size="sm" variant="canopy" className="h-9 px-4" onClick={onPrintPolicyBrief}>
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/95">
                  <TeduhDocumentIcon className="size-3.5" />
                </span>
                <span>Policy Brief</span>
              </Button>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="h-12 bg-white/92 backdrop-blur-xs"
              onClick={onHandoffToCoordinator}
            >
              <TeduhHardHatIcon className="size-5" />
              <span>Teruskan ke Korlap</span>
            </Button>
          </div>
        }
        rightCard={
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A8F9D]">
                Profil Prioritas Provinsi
              </span>
              <Badge variant={province.elev_flag_high === 1 ? "gate" : "safe"} className="font-mono text-[10px]">
                {province.elev_flag_high === 1 ? (
                  <>
                    <TeduhMountainIcon className="size-3.5" /> Quality Gate
                  </>
                ) : (
                  `Skor ${province.teduh_risk_score.toFixed(1)}/100`
                )}
              </Badge>
            </div>

            <div>
              <div className="font-display text-lg font-semibold text-[#063B4D]">
                {province.provinsi}{" "}
                <span className="text-xs font-normal text-[#466873]">({province.ibukota})</span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#466873]">{province.tipologi_gmm}</p>
            </div>

            <SegmentedProgressBar
              percentage={province.teduh_risk_score}
              totalBars={18}
              className="h-4"
              ariaLabel={`Skor risiko ${province.provinsi}: ${province.teduh_risk_score.toFixed(1)}`}
            />

            <div className="space-y-1.5 pt-1 text-xs">
              {(
                [
                  ["policy-map", "01", "Peta Kontras 38 Prov", "Tmax vs WBGT 96,8% & Time-Machine 2050", TeduhMapIcon],
                  ["policy-matrix", "02", "Triase & Mandat UU 23/2014", "Pisahkan peran Disnaker Prov vs Kab/Kota", TeduhLayersIcon],
                  ["policy-simulator", "03", "Simulator & 4 Kanal BPU", "APBD · DBHCHT · Dana Desa · CSR SERTAKAN", TeduhSlidersIcon],
                ] as const
              ).map(([secId, num, title, sub, Icon]) => (
                <button
                  key={secId}
                  type="button"
                  onClick={() => jumpTo(secId)}
                  className="group flex w-full items-center gap-2.5 rounded-2xl bg-[#F7FAF9] p-2 text-left ring-1 ring-[#063B4D]/8 transition-all hover:bg-white hover:ring-[#0A8F9D]/30 cursor-pointer"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-[#063B4D]/10 shadow-2xs">
                    <Icon className="size-5.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 font-display text-xs font-semibold text-[#063B4D] group-hover:text-[#0A8F9D]">
                      <span className="font-mono text-[10px] font-bold text-[#0A8F9D]">{num}</span>
                      <span>{title}</span>
                    </div>
                    <div className="truncate text-[10.5px] text-[#466873]">{sub}</div>
                  </div>
                  <ArrowRight className="size-3.5 shrink-0 text-[#466873] group-hover:translate-x-0.5 group-hover:text-[#0A8F9D]" />
                </button>
              ))}
            </div>
          </div>
        }
        kpis={heroKpis}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* 1. Executive Overview */}
        <TeduhExecutiveOverview
          data={data}
          province={province}
          activeCity={activeCity}
          simParams={simParams}
        />

        {/* 2. 38-Province Contrast Map & Time-Machine */}
        <div id="policy-map" className="scroll-mt-20">
          <TeduhMap
            data={data}
            geojson={geojson}
            selectedProv={province.provinsi}
            selectedCityId={activeCity?.city_id ?? null}
            onSelectProvince={onSelectProvince}
            onSelectCity={onSelectCity}
          />
        </div>

        {/* 3. Priority Triage Matrix & Separated Legal Mandates */}
        <div id="policy-matrix" className="scroll-mt-20">
          <PolicyPriorityMatrix
            provinces={data.provinces_38}
            selectedProv={province}
            onSelectProvince={onSelectProvince}
          />
        </div>

        {/* 4. Policy Simulator & 4-Channel BPU Funding Mix */}
        <div id="policy-simulator" className="scroll-mt-20">
          <TeduhSimulator
            data={data}
            province={province}
            activeCity={activeCity}
            params={simParams}
            onChangeParams={onChangeParams}
            onPrintPolicyBrief={onPrintPolicyBrief}
            onOpenScienceLab={onOpenScienceLab}
            onHandoffToCoordinator={onHandoffToCoordinator}
          />
        </div>

        {/* Cross-Role Handoff Banner: Role 1 -> Role 2 & Role 4 */}
        <section
          aria-label="Teruskan Skenario Kebijakan"
          className="relative overflow-hidden rounded-3xl bg-[#A6E3E0]/50 p-6 ring-1 ring-[#0A8F9D]/22 sm:p-7"
        >
          <TropicalPalmWatermark className="absolute -right-8 -top-8 size-52 text-[#0A8F9D]/14" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#063B4D]">
                Handoff Lintas-Peran · Dari Regulasi ke Lapangan
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#063B4D]">
                Terjemahkan Paket Kebijakan {province.provinsi} ke Operasi Harian
              </h2>
              <p className="text-xs leading-relaxed text-[#254B57] sm:text-sm">
                Teruskan skenario aktif (<strong>Shift {simParams.shiftPreset.toUpperCase()}</strong>{" "}
                &amp; <strong>Shelter {simParams.shelterPct}%</strong>) langsung ke{" "}
                <strong>Role 2 (Koordinator Lapangan)</strong> untuk menghitung logistik galon kru,
                kalender 12×12, dan siaran WA — atau verifikasi rumus GEV di{" "}
                <strong>Role 4 (Lab Sains)</strong>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="canopy" size="lg" onClick={onHandoffToCoordinator}>
                <span className="inline-flex size-5.5 items-center justify-center rounded-full bg-white/95">
                  <TeduhHardHatIcon className="size-4" />
                </span>
                <span>Teruskan ke Koordinator</span>
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white/95"
                onClick={onOpenScienceLab}
              >
                <TeduhFlaskIcon className="size-5" />
                <span>Audit di Lab Sains</span>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
