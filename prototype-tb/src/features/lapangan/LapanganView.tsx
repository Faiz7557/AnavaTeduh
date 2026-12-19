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
        className="hidden sm:flex items-center gap-1.5 border-b border-[#D5E6E5] pb-3"
      >
        <button
          type="button"
          aria-current={modul === "baca" ? "page" : undefined}
          onClick={() => onChangeModul("baca")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
            modul === "baca"
              ? "bg-[#063B4D] text-white shadow-xs"
              : "bg-white text-[#466873] ring-1 ring-[#D5E6E5] hover:bg-[#EEF6F5] hover:text-[#063B4D]",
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
            "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
            modul === "lacak"
              ? "bg-[#063B4D] text-white shadow-xs"
              : "bg-white text-[#466873] ring-1 ring-[#D5E6E5] hover:bg-[#EEF6F5] hover:text-[#063B4D]",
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

      {/* Bilah tab bawah ponsel (Design Brief §6 & §9: >= 44px) */}
      <nav
        aria-label="Navigasi bawah Lapangan"
        className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#D5E6E5] bg-white/95 backdrop-blur sm:hidden"
      >
        <button
          type="button"
          onClick={() => onChangeModul("baca")}
          className={cn(
            "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
            modul === "baca" ? "text-[#0A8F9D]" : "text-[#466873]",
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
            "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
            modul === "lacak" && lacakTab !== "jadwal" ? "text-[#0A8F9D]" : "text-[#466873]",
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
            "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
            modul === "lacak" && lacakTab === "jadwal" ? "text-[#0A8F9D]" : "text-[#466873]",
          )}
        >
          <Calendar className="size-5" aria-hidden="true" />
          <span>Jadwal</span>
        </button>
      </nav>
    </div>
  );
}
