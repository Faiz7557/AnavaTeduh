import { useState } from "react";
import { Calendar, Route, ScanLine } from "lucide-react";
import { BacaModule } from "@/features/lapangan/baca/BacaModule";
import { LacakModule } from "@/features/lapangan/lacak/LacakModule";
import { cn } from "@/lib/utils";
import type { LapanganModul, TemuTB } from "@/types/temu";

interface LapanganViewProps {
  data: TemuTB;
  sessionId: string;
  modul: LapanganModul;
  selectedKab: string;
  initialLacakTab?: "kaskade" | "kader" | "jadwal";
  onChangeModul: (m: LapanganModul) => void;
  onSelectKab: (k: string) => void;
  onResetSession: () => void;
}

export default function LapanganView({
  data,
  sessionId,
  modul,
  selectedKab,
  initialLacakTab = "kaskade",
  onChangeModul,
  onSelectKab,
  onResetSession,
}: LapanganViewProps) {
  const [lacakTab, setLacakTab] = useState<"kaskade" | "kader" | "jadwal">(initialLacakTab);

  return (
    <div className="space-y-5 pb-24 sm:pb-12">
      {/* Tab desktop */}
      <nav
        aria-label="Modul peran Lapangan"
        className="hidden sm:flex items-center gap-1.5 border-b border-[#E3D0CA] pb-3.5"
      >
        <button
          type="button"
          aria-current={modul === "baca" ? "page" : undefined}
          onClick={() => onChangeModul("baca")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-[transform,background-color,color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer",
            modul === "baca"
              ? "bg-[#5A3137] text-white shadow-[0_4px_12px_-4px_rgba(90,49,55,0.45)]"
              : "bg-[#FFFDFC] text-[#6B484E] ring-1 ring-[#E3D0CA] hover:bg-[#EFE2DD] hover:text-[#3B1B22]",
          )}
        >
          <ScanLine className="size-3.5" aria-hidden="true" />
          <span>Baca (Triase CAD Lokal)</span>
        </button>
        <button
          type="button"
          aria-current={modul === "lacak" ? "page" : undefined}
          onClick={() => onChangeModul("lacak")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-[transform,background-color,color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer",
            modul === "lacak"
              ? "bg-[#5A3137] text-white shadow-[0_4px_12px_-4px_rgba(90,49,55,0.45)]"
              : "bg-[#FFFDFC] text-[#6B484E] ring-1 ring-[#E3D0CA] hover:bg-[#EFE2DD] hover:text-[#3B1B22]",
          )}
        >
          <Route className="size-3.5" aria-hidden="true" />
          <span>Lacak (Kaskade, Kader &amp; Jadwal)</span>
        </button>
      </nav>

      {modul === "baca" ? (
        <BacaModule />
      ) : (
        <LacakModule
          data={data}
          sessionId={sessionId}
          selectedKab={selectedKab}
          subTab={lacakTab}
          onChangeSubTab={setLacakTab}
          onSelectKab={onSelectKab}
          onResetSession={onResetSession}
        />
      )}

      {/* Bilah tab bawah ponsel (target sentuh >= 56px) */}
      <nav
        aria-label="Navigasi bawah Lapangan"
        className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#E3D0CA] bg-[#F4E9E5]/95 backdrop-blur-md sm:hidden"
      >
        <button
          type="button"
          onClick={() => onChangeModul("baca")}
          className={cn(
            "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors",
            modul === "baca" ? "text-[#84363C]" : "text-[#6B484E]",
          )}
        >
          <ScanLine className="size-5" aria-hidden="true" />
          <span>Baca</span>
        </button>
        <button
          type="button"
          onClick={() => {
            onChangeModul("lacak");
            setLacakTab("kaskade");
          }}
          className={cn(
            "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors",
            modul === "lacak" && lacakTab !== "jadwal" ? "text-[#84363C]" : "text-[#6B484E]",
          )}
        >
          <Route className="size-5" aria-hidden="true" />
          <span>Lacak</span>
        </button>
        <button
          type="button"
          onClick={() => {
            onChangeModul("lacak");
            setLacakTab("jadwal");
          }}
          className={cn(
            "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors",
            modul === "lacak" && lacakTab === "jadwal" ? "text-[#84363C]" : "text-[#6B484E]",
          )}
        >
          <Calendar className="size-5" aria-hidden="true" />
          <span>Jadwal</span>
        </button>
      </nav>
    </div>
  );
}
