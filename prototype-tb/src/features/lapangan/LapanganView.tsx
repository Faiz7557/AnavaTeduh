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
        className="hidden sm:flex items-center gap-1.5 border-b border-line pb-3.5"
      >
        <button
          type="button"
          aria-current={modul === "baca" ? "page" : undefined}
          onClick={() => onChangeModul("baca")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-[transform,background-color,color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer",
            modul === "baca"
              ? "bg-primary text-on-fill shadow-kartu"
              : "bg-card text-ink-soft ring-1 ring-line hover:bg-fill hover:text-ink",
          )}
        >
          <ScanLine className="size-3.5" aria-hidden="true" />
          <span>Baca (CAD-Agnostic, WHO Gates &amp; OOD)</span>
        </button>
        <button
          type="button"
          aria-current={modul === "lacak" ? "page" : undefined}
          onClick={() => onChangeModul("lacak")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-[transform,background-color,color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer",
            modul === "lacak"
              ? "bg-primary text-on-fill shadow-kartu"
              : "bg-card text-ink-soft ring-1 ring-line hover:bg-fill hover:text-ink",
          )}
        >
          <Route className="size-3.5" aria-hidden="true" />
          <span>Lacak (OAT 6 Bln, LTFU, TPT &amp; Papua 3T)</span>
        </button>
      </nav>

      {modul === "baca" ? (
        <BacaModule
          data={data}
          selectedKab={selectedKab}
          onGoLacak={() => {
            setLacakTab("kaskade");
            onChangeModul("lacak");
          }}
        />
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
        className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-panel/95 backdrop-blur-md sm:hidden"
      >
        <button
          type="button"
          onClick={() => onChangeModul("baca")}
          className={cn(
            "flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors",
            modul === "baca" ? "text-wine-ink" : "text-ink-soft",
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
            modul === "lacak" && lacakTab !== "jadwal" ? "text-wine-ink" : "text-ink-soft",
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
            modul === "lacak" && lacakTab === "jadwal" ? "text-wine-ink" : "text-ink-soft",
          )}
        >
          <Calendar className="size-5" aria-hidden="true" />
          <span>Jadwal</span>
        </button>
      </nav>
    </div>
  );
}
