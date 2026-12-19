import {
  Activity,
  ClipboardList,
  Download,
  FlaskConical,
  GitBranch,
  Scale,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { CeaTab } from "@/features/lab/cea/CeaTab";
import { KausalTab } from "@/features/lab/kausal/KausalTab";
import { KlaimTab } from "@/features/lab/klaim/KlaimTab";
import { ParameterTab } from "@/features/lab/parameter/ParameterTab";
import { SkenarioTab } from "@/features/lab/skenario/SkenarioTab";
import { UnduhAuditTab } from "@/features/lab/unduh/UnduhAuditTab";
import { ValidasiCadTab } from "@/features/lab/validasi/ValidasiCadTab";
import { cn } from "@/lib/utils";
import type { LabModul, TemuTB } from "@/types/temu";

interface LabViewProps {
  data: TemuTB;
  modul: LabModul;
  onChangeModul: (m: LabModul) => void;
}

const LAB_TABS: { id: LabModul; label: string; icon: typeof FlaskConical }[] = [
  { id: "validasi", label: "Validasi CAD", icon: FlaskConical },
  { id: "klaim", label: "Register Klaim", icon: ClipboardList },
  { id: "parameter", label: "Parameter (55)", icon: SlidersHorizontal },
  { id: "skenario", label: "Skenario Dampak", icon: Activity },
  { id: "cea", label: "CEA & Beban", icon: Scale },
  { id: "kausal", label: "DAG & Hipotesis", icon: GitBranch },
  { id: "unduh", label: "Unduh Audit", icon: Download },
];

export default function LabView({ data, modul, onChangeModul }: LabViewProps) {
  return (
    <div className="grid grid-cols-1 gap-5 pb-12 lg:grid-cols-12">
      {/* Navigasi samping + R-8 Batasan Jujur selalu terlihat */}
      <aside className="space-y-4 lg:col-span-3">
        <nav
          aria-label="Navigasi Lab Riset dan Audit"
          className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
        >
          {LAB_TABS.map((t) => {
            const Icon = t.icon;
            const active = modul === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onChangeModul(t.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold transition-[transform,background-color,color,box-shadow] duration-150 active:scale-[0.98] cursor-pointer",
                  active
                    ? "bg-[#5A3137] text-white shadow-[0_6px_16px_-6px_rgba(90,49,55,0.45)]"
                    : "bg-[#FFFDFC] text-[#6B484E] ring-1 ring-[#E3D0CA] hover:bg-[#EFE2DD] hover:text-[#3B1B22]",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {/* R-8: Batasan Jujur selalu terlihat */}
        <section
          aria-label="Batasan jujur — daftar hal yang tidak boleh diklaim"
          className="rounded-[20px] border border-[#862B62]/28 bg-[#F8EAF3]/85 p-4 text-xs"
        >
          <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#6B1F4D]">
            <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
            <span>Batasan Jujur (Tidak Boleh Diklaim)</span>
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[11px] leading-relaxed text-[#52183B]">
            {data.larangan_klaim.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      </aside>

      {/* Konten utama tab Lab */}
      <div className="min-w-0 lg:col-span-9">
        {modul === "validasi" ? <ValidasiCadTab data={data} /> : null}
        {modul === "klaim" ? <KlaimTab data={data} /> : null}
        {modul === "parameter" ? <ParameterTab data={data} /> : null}
        {modul === "skenario" ? <SkenarioTab data={data} /> : null}
        {modul === "cea" ? <CeaTab data={data} /> : null}
        {modul === "kausal" ? <KausalTab data={data} /> : null}
        {modul === "unduh" ? <UnduhAuditTab data={data} /> : null}
      </div>
    </div>
  );
}
