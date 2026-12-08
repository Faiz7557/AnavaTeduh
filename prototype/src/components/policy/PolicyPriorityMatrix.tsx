import { useMemo, useState } from "react";
import { ArrowUpDown } from "lucide-react";
import {
  TeduhBuildingIcon,
  TeduhLandmarkIcon,
  TeduhLayersIcon,
  TeduhMountainIcon,
  TeduhScaleIcon,
  TeduhShieldAlertIcon,
} from "@/components/ui/teduh-icons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TropicalFreshCard } from "@/components/ui/tropical-brand";
import { cn } from "@/lib/utils";
import type { ProvinceRecord } from "@/types/teduh";

interface PolicyPriorityMatrixProps {
  provinces: ProvinceRecord[];
  selectedProv: ProvinceRecord;
  onSelectProvince: (provName: string) => void;
}

type ClusterFilter = "all" | "Klaster 1" | "Klaster 2" | "Klaster 3" | "Klaster 4";
type SortField = "risk" | "loss" | "days" | "informal" | "bpu";

function getClusterCode(tipologi: string): Exclude<ClusterFilter, "all"> {
  if (tipologi.startsWith("Klaster 1")) return "Klaster 1";
  if (tipologi.startsWith("Klaster 2")) return "Klaster 2";
  if (tipologi.startsWith("Klaster 3")) return "Klaster 3";
  return "Klaster 4";
}

function getClusterMeta(code: Exclude<ClusterFilter, "all">): {
  label: string;
  badgeVariant: "stop" | "danger" | "caution" | "gate";
  provMandate: string;
  kabMandate: string;
} {
  if (code === "Klaster 1") {
    return {
      label: "Klaster 1 · Kritis Ganda",
      badgeVariant: "stop",
      provMandate:
        "Prioritas tinggi penerbitan SE Gubernur/Disnaker Provinsi tentang batas kerja berat luar ruang (Permenaker 5/2018) serta mobilisasi UPT Pengawas K3 ke proyek infrastruktur & perkebunan.",
      kabMandate:
        "Fokus subsidi BPU 100% melalui APBD + Dana Desa + DBHCHT untuk buruh tani & pekerja harian miskin, disertai aktivasi Pos UKK Puskesmas (Permenkes 100/2015).",
    };
  }
  if (code === "Klaster 2") {
    return {
      label: "Klaster 2 · Padat Ekonomi",
      badgeVariant: "danger",
      provMandate:
        "Pengawasan kepatuhan SMKK iklim panas pada proyek konstruksi skala besar (Permen PUPR 10/2021) dan koordinasi aplikator gig/logistik bersama Disnakertrans & Dishub Provinsi.",
      kabMandate:
        "Pemasangan pos teduh & hidrasi gratis di koridor pasar/stasiun/ojol, klausul shift pagi-sore pada tender PPK daerah, dan perluasan BPU lewat kolaborasi CSR SERTAKAN + diskon 50%.",
    };
  }
  if (code === "Klaster 3") {
    return {
      label: "Klaster 3 · Transisi Tropis",
      badgeVariant: "caution",
      provMandate:
        "Pemisahan zona pengawasan K3 antara koridor pesisir/dataran rendah (risiko tinggi) dan wilayah perbukitan/dataran tinggi; gunakan peringatan musiman menjelang puncak kemarau.",
      kabMandate:
        "Penargetan subsidi BPU & tenda kerja spesifik kecamatan dataran rendah/pesisir; integrasikan rujukan gejala panas dengan Puskesmas setempat.",
    };
  }
  return {
    label: "Klaster 4 · Quality Gate Elevasi",
    badgeVariant: "gate",
    provMandate:
      "ABSTAIN dari status darurat panas ekstrem (suhu dataran tinggi sejuk). Pengawas K3 memfokuskan sumber daya ke koridor lembah/pesisir provinsi tetangga.",
    kabMandate:
      "Jangan memaksakan anggaran cooling shelter/adaptasi panas ekstrem di dataran tinggi; alihkan APBD/Dana Desa BPU untuk risiko kerja dominan setempat (kecelakaan kerja non-termal).",
  };
}

export function PolicyPriorityMatrix({
  provinces,
  selectedProv,
  onSelectProvince,
}: PolicyPriorityMatrixProps) {
  const [clusterFilter, setClusterFilter] = useState<ClusterFilter>("all");
  const [sortBy, setSortBy] = useState<SortField>("risk");

  const clusterCounts = useMemo(() => {
    const counts = { "Klaster 1": 0, "Klaster 2": 0, "Klaster 3": 0, "Klaster 4": 0 };
    for (const p of provinces) {
      counts[getClusterCode(p.tipologi_gmm)] += 1;
    }
    return counts;
  }, [provinces]);

  const filteredRows = useMemo(() => {
    const list =
      clusterFilter === "all"
        ? [...provinces]
        : provinces.filter((p) => getClusterCode(p.tipologi_gmm) === clusterFilter);

    list.sort((a, b) => {
      if (sortBy === "loss") return b.kerugian_ekonomi_mid_triliun_rp - a.kerugian_ekonomi_mid_triliun_rp;
      if (sortBy === "days") return b.hari_exceed_275_2024 - a.hari_exceed_275_2024;
      if (sortBy === "informal") return b.informal_pct_2025 - a.informal_pct_2025;
      if (sortBy === "bpu") return b.biaya_subsidi_bpu_miliar_rp_thn - a.biaya_subsidi_bpu_miliar_rp_thn;
      return b.teduh_risk_score - a.teduh_risk_score;
    });

    return list;
  }, [provinces, clusterFilter, sortBy]);

  const activeCluster = getClusterCode(selectedProv.tipologi_gmm);
  const activeMeta = getClusterMeta(activeCluster);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-foreground/8 bg-card pb-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                LANGKAH 2 · TRIASE &amp; KEWENANGAN
              </Badge>
              <Badge variant="safe">UU No. 23/2014 · Permenaker 5/2018 · Permen PUPR 10/2021</Badge>
            </div>
            <CardTitle className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#063B4D]">
              Matriks Prioritas 38 Provinsi &amp; Resep Kewenangan Daerah
            </CardTitle>
            <CardDescription className="mt-0.5 max-w-2xl">
              Urutkan dan saring 38 provinsi berdasarkan klaster GMM untuk menetapkan prioritas
              alokasi. Klik baris provinsi untuk menyinkronkan peta, resep kewenangan, dan simulator.
            </CardDescription>
          </div>

          {/* Sort Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#466873]">
              <ArrowUpDown className="size-3.5 text-[#0A8F9D]" />
              Urutkan:
            </span>
            <select
              aria-label="Urutkan Matriks 38 Provinsi"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortField)}
              className="h-9 rounded-xl bg-white px-3 text-xs font-semibold text-[#063B4D] ring-1 ring-[#063B4D]/14 outline-none focus:ring-2 focus:ring-[#0A8F9D] cursor-pointer"
            >
              <option value="risk">Skor Risiko Teduh (Tertinggi)</option>
              <option value="loss">Erosi Upah Mid (Rp T/thn)</option>
              <option value="days">Hari WBGT &gt;27,5°C (2024)</option>
              <option value="informal">% Pekerja Informal (BPS)</option>
              <option value="bpu">Pagu BPU APBD (Rp M/thn)</option>
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-5">
        {/* Cluster Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", `Semua (${provinces.length})`],
              ["Klaster 1", `Klaster 1 · Kritis Ganda (${clusterCounts["Klaster 1"]})`],
              ["Klaster 2", `Klaster 2 · Padat Ekonomi (${clusterCounts["Klaster 2"]})`],
              ["Klaster 3", `Klaster 3 · Transisi (${clusterCounts["Klaster 3"]})`],
              ["Klaster 4", `Klaster 4 · Quality Gate (${clusterCounts["Klaster 4"]})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setClusterFilter(key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                clusterFilter === key
                  ? "bg-[#063B4D] text-white shadow-xs"
                  : "bg-[#ECF5F4] text-[#063B4D] ring-1 ring-[#063B4D]/10 hover:bg-[#A6E3E0]/45",
              )}
            >
              <span
                className={cn(
                  "inline-flex size-4.5 items-center justify-center rounded-full",
                  clusterFilter === key ? "bg-white/95" : "",
                )}
              >
                <TeduhLayersIcon className="size-3.5" />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Main 2-Column Split: Scrollable 38-Province Table + Constitutional Mandate Panel */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.35fr_0.95fr]">
          {/* Left: Interactive Triage Table */}
          <div className="overflow-hidden rounded-2xl border border-[#063B4D]/12 bg-white">
            <div className="max-h-[410px] overflow-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 z-10 border-b border-[#063B4D]/10 bg-[#F3F9F8] text-[10px] font-bold uppercase tracking-wider text-[#466873]">
                  <tr>
                    <th className="px-3 py-2.5">#</th>
                    <th className="px-3 py-2.5">Provinsi &amp; Klaster</th>
                    <th className="px-3 py-2.5 text-right">Skor</th>
                    <th className="px-3 py-2.5 text-right">WBGT &gt;27,5°</th>
                    <th className="px-3 py-2.5 text-right">Informal</th>
                    <th className="px-3 py-2.5 text-right">Erosi (Mid)</th>
                    <th className="px-3 py-2.5 text-right">Pagu BPU</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#063B4D]/8">
                  {filteredRows.map((p, idx) => {
                    const isSelected = p.provinsi === selectedProv.provinsi;
                    const cCode = getClusterCode(p.tipologi_gmm);
                    const cMeta = getClusterMeta(cCode);
                    return (
                      <tr
                        key={p.provinsi}
                        onClick={() => onSelectProvince(p.provinsi)}
                        className={cn(
                          "cursor-pointer transition-colors",
                          isSelected
                            ? "bg-[#A6E3E0]/35"
                            : "hover:bg-[#F7FAF9]",
                        )}
                      >
                        <td className="px-3 py-2.5 font-mono text-[11px] text-[#466873]">
                          {idx + 1}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-[#063B4D]">{p.provinsi}</span>
                            {p.elev_flag_high === 1 ? (
                              <span title="Quality Gate Elevasi" aria-label="Quality Gate Elevasi">
                                <TeduhMountainIcon className="size-4" />
                              </span>
                            ) : null}
                          </div>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            <Badge variant={cMeta.badgeVariant} className="px-1.5 py-0 text-[9px]">
                              {cCode}
                            </Badge>
                            <span className="text-[10px] text-[#466873]">{p.ibukota}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono font-bold tabular-nums text-[#063B4D]">
                          {p.teduh_risk_score.toFixed(1)}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#B8227B] font-semibold">
                          {p.hari_exceed_275_2024} hr
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#254B57]">
                          {p.informal_pct_2025.toFixed(1)}%
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#063B4D]">
                          Rp {p.kerugian_ekonomi_mid_triliun_rp.toFixed(2)} T
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#55742E] font-semibold">
                          Rp {p.biaya_subsidi_bpu_miliar_rp_thn.toFixed(1)} M
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Separated Provincial vs Regency Legal Mandate Panel */}
          <div className="flex flex-col justify-between gap-3.5">
            <TropicalFreshCard
              tone={activeCluster === "Klaster 4" ? "seafoam" : "canopy"}
              motif="monstera"
              className="p-4.5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#466873]">
                    Resep Kewenangan Terpilih
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#063B4D]">
                    {selectedProv.provinsi}
                  </h3>
                </div>
                <Badge variant={activeMeta.badgeVariant}>{activeMeta.label}</Badge>
              </div>

              <div className="space-y-2.5">
                {/* Mandate 1: Provincial Level (UU 23/2014) */}
                <div className="rounded-xl bg-white/95 p-3 ring-1 ring-[#063B4D]/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#063B4D]">
                    <TeduhLandmarkIcon className="size-5 shrink-0" />
                    <span>Mandat Pemerintah Provinsi (Disnakertrans &amp; UPT K3)</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#254B57]">
                    {activeMeta.provMandate}
                  </p>
                  <div className="text-[10px] font-mono text-[#0A8F9D]">
                    Dasar: UU 23/2014 Lampiran G · Pasal 46 Permenaker 5/2018
                  </div>
                </div>

                {/* Mandate 2: Regency / Municipal Level */}
                <div className="rounded-xl bg-white/95 p-3 ring-1 ring-[#063B4D]/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#063B4D]">
                    <TeduhBuildingIcon className="size-5 shrink-0" />
                    <span>Mandat Kab/Kota &amp; Desa (Bappeda · Dinsos · PPK PU)</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#254B57]">
                    {activeMeta.kabMandate}
                  </p>
                  <div className="text-[10px] font-mono text-[#55742E]">
                    Dasar: Inpres 2/2021 · Permen PUPR 10/2021 SMKK · Permenkes 100/2015
                  </div>
                </div>
              </div>
            </TropicalFreshCard>

            {/* Legal Authority Disclaimer (BMKG vs Teduh) */}
            <div className="rounded-2xl bg-[#F7FAF9] p-3.5 ring-1 ring-[#063B4D]/10 space-y-1.5 text-[11px] text-[#254B57]">
              <div className="flex items-center gap-2 font-semibold text-[#063B4D]">
                {selectedProv.elev_flag_high === 1 ? (
                  <TeduhShieldAlertIcon className="size-5 shrink-0" />
                ) : (
                  <TeduhScaleIcon className="size-5 shrink-0" />
                )}
                <span>Batas Kewenangan &amp; Sinergi Antar-Instansi</span>
              </div>
              <p className="leading-relaxed">
                Sesuai tata kelola nasional (<em>KATALIS-HEAT 2026</em> &amp; preseden{" "}
                <em>Pantau Panas Jakarta</em>), <strong>peringatan dini meteorologi resmi tetap menjadi kewenangan BMKG</strong>.
                Teduh berperan sebagai lapisan penerjemah K3–ekonomi–fiskal bagi Disnaker Provinsi,
                Pemda Kab/Kota, dan BPJS Ketenagakerjaan.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
