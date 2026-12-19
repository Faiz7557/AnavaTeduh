import { useEffect, useState } from "react";
import { FileCheck, ListOrdered, Map, Printer, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JadwalkanModule } from "@/features/dinkes/jadwalkan/JadwalkanModule";
import { LaporModule } from "@/features/dinkes/lapor/LaporModule";
import { PetakanModule } from "@/features/dinkes/petakan/PetakanModule";
import { PrioritaskanModule } from "@/features/dinkes/prioritaskan/PrioritaskanModule";
import type { ParameterAlokasi } from "@/lib/alokasi";
import { loadIndoGeo } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { DinkesModul, IndoGeoCollection, PetaLapisan, TemuTB } from "@/types/temu";

interface DinkesViewProps {
  data: TemuTB;
  sessionId: string;
  modul: DinkesModul;
  lapisan: PetaLapisan;
  selectedProv: string;
  selectedKab: string;
  alokasiParams: ParameterAlokasi;
  onChangeModul: (m: DinkesModul) => void;
  onChangeLapisan: (l: PetaLapisan) => void;
  onSelectProv: (p: string) => void;
  onSelectKab: (k: string) => void;
  onParamsChange: (p: ParameterAlokasi) => void;
  onGoLapanganJadwal: () => void;
}

const MODULS: { id: DinkesModul; label: string; icon: typeof Map }[] = [
  { id: "petakan", label: "Petakan", icon: Map },
  { id: "prioritaskan", label: "Prioritaskan", icon: ListOrdered },
  { id: "jadwalkan", label: "Jadwalkan", icon: Truck },
  { id: "lapor", label: "Lapor", icon: FileCheck },
];

export default function DinkesView({
  data,
  sessionId,
  modul,
  lapisan,
  selectedProv,
  selectedKab,
  alokasiParams,
  onChangeModul,
  onChangeLapisan,
  onSelectProv,
  onSelectKab,
  onParamsChange,
  onGoLapanganJadwal,
}: DinkesViewProps) {
  const [geojson, setGeojson] = useState<IndoGeoCollection | null>(null);
  const [geoErr, setGeoErr] = useState<string | null>(null);

  useEffect(() => {
    if (modul !== "petakan" || geojson) return;
    loadIndoGeo()
      .then(setGeojson)
      .catch((e) => setGeoErr(e instanceof Error ? e.message : "Gagal memuat peta."));
  }, [modul, geojson]);

  return (
    <div className="space-y-5 pb-12">
      {/* Bilah tab modul Dinkes + tombol cetak PDF 1 halaman (D-13) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5E6E5] pb-3">
        <nav aria-label="Modul peran Dinkes" className="flex flex-wrap items-center gap-1.5">
          {MODULS.map((m) => {
            const Icon = m.icon;
            const active = modul === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onChangeModul(m.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-[#063B4D] text-white shadow-xs"
                    : "bg-white text-[#466873] ring-1 ring-[#D5E6E5] hover:bg-[#EEF6F5] hover:text-[#063B4D]",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </nav>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="no-print"
          onClick={() => window.print()}
        >
          <Printer className="size-3.5" aria-hidden="true" />
          <span>Ringkasan kebijakan (PDF)</span>
        </Button>
      </div>

      {modul === "petakan" ? (
        geoErr ? (
          <div className="rounded-xl border border-[#C65A4B]/30 bg-[#FDF2F0] p-4 text-xs text-[#8E2F23]">
            {geoErr}
          </div>
        ) : geojson ? (
          <PetakanModule
            data={data}
            geojson={geojson}
            lapisan={lapisan}
            selectedProv={selectedProv}
            onChangeLapisan={onChangeLapisan}
            onSelectProv={onSelectProv}
            onGoPrioritaskan={() => onChangeModul("prioritaskan")}
            onGoLapor={() => onChangeModul("lapor")}
          />
        ) : (
          <div className="rounded-2xl border border-[#D5E6E5] bg-white p-10 text-center text-xs text-[#466873]">
            Memuat peta 38 provinsi Indonesia...
          </div>
        )
      ) : null}

      {modul === "prioritaskan" ? (
        <PrioritaskanModule
          data={data}
          selectedKab={selectedKab}
          onSelectKab={onSelectKab}
          onGoJadwalkan={() => onChangeModul("jadwalkan")}
        />
      ) : null}

      {modul === "jadwalkan" ? (
        <JadwalkanModule
          data={data}
          sessionId={sessionId}
          initialParams={alokasiParams}
          onParamsChange={onParamsChange}
          onGoLapanganJadwal={onGoLapanganJadwal}
        />
      ) : null}

      {modul === "lapor" ? <LaporModule data={data} /> : null}
    </div>
  );
}
