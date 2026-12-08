import {
  ArrowRight,
  FileText,
  FlaskConical,
  HardHat,
  Landmark,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TropicalEyebrow, TropicalPalmWatermark } from "@/components/ui/tropical-brand";
import { TeduhExecutiveOverview } from "@/components/overview/TeduhExecutiveOverview";
import { TeduhMap } from "@/components/atlas/TeduhMap";
import { PolicyPriorityMatrix } from "@/components/policy/PolicyPriorityMatrix";
import { TeduhSimulator } from "@/components/simulator/TeduhSimulator";
import type { SimulationParams } from "@/lib/wbgt-physics";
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
  return (
    <div className="bg-tropical-mist">
      {/* Compact Role 1 Context Header Banner */}
      <section
        aria-label="Workspace Pembuat Kebijakan"
        className="border-b border-[#063B4D]/8 bg-white/88 backdrop-blur-xs"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <TropicalEyebrow>ROLE 1 · PEMBUAT KEBIJAKAN &amp; PERENCANA DAERAH</TropicalEyebrow>
              <Badge variant="safe">
                <Landmark className="size-3" />
                Disnaker Prov · Bappeda/BPKAD · BPJS TK · PPK
              </Badge>
            </div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[#063B4D] sm:text-3xl">
              Command Center Kebijakan &amp; Alokasi Fiskal:{" "}
              <span className="text-[#0A8F9D]">{province.provinsi}</span>
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-[#466873] sm:text-sm">
              Petakan kontras suhu menipu di 38 provinsi, susun prioritas sesuai mandat UU 23/2014
              &amp; Permenaker 5/2018, lalu simulasikan bauran anggaran subsidi BPJS TK BPU dan
              teruskan skenario ke koordinator lapangan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full bg-[#F7FAF9] px-3 py-1.5 ring-1 ring-[#063B4D]/12">
              <MapPin className="size-3.5 text-[#0A8F9D]" />
              <select
                aria-label="Pilih Provinsi Fokus Kebijakan"
                value={province.provinsi}
                onChange={(e) => onSelectProvince(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#063B4D] outline-none cursor-pointer"
              >
                {data.provinces_38.map((p) => (
                  <option key={p.provinsi} value={p.provinsi}>
                    {p.provinsi} ({p.ibukota})
                  </option>
                ))}
              </select>
            </div>

            <Button variant="seafoam" size="sm" onClick={onPrintPolicyBrief}>
              <FileText className="size-3.5" />
              <span>Policy Brief PDF</span>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* 1. Executive Overview */}
        <TeduhExecutiveOverview
          data={data}
          province={province}
          activeCity={activeCity}
          simParams={simParams}
        />

        {/* 2. 38-Province Contrast Map & Time-Machine */}
        <TeduhMap
          data={data}
          geojson={geojson}
          selectedProv={province.provinsi}
          selectedCityId={activeCity?.city_id ?? null}
          onSelectProvince={onSelectProvince}
          onSelectCity={onSelectCity}
        />

        {/* 3. Priority Triage Matrix & Separated Legal Mandates */}
        <PolicyPriorityMatrix
          provinces={data.provinces_38}
          selectedProv={province}
          onSelectProvince={onSelectProvince}
        />

        {/* 4. Policy Simulator & 4-Channel BPU Funding Mix */}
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
                <HardHat className="size-4" />
                <span>Teruskan ke Koordinator</span>
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white/95"
                onClick={onOpenScienceLab}
              >
                <FlaskConical className="size-4 text-[#B8227B]" />
                <span>Audit di Lab Sains</span>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
