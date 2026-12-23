import { useState } from "react";
import { Calendar, Route, ScanLine } from "lucide-react";
import { EnamBulan } from "@/components/objek";
import { Dok, KepalaPita } from "@/components/panggung";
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

  const uji = data.modeling_v2.cad_eksternal_ood.validasi_multi_pusat;
  const { tsr_2025 } = data.nasional.tambahan;
  const kepala: Omit<React.ComponentProps<typeof KepalaPita>, "id"> =
    modul === "baca"
      ? {
          kata: "BACA",
          objek: <img src="/brand/paru-hero.webp" alt="Model paru-paru manusia tampak depan" width={1100} height={1056} />,
          judul: "Siapa yang perlu dites TCM?",
          ket: "Periksa usia dan gejala, nilai mutu foto, lalu lihat skor. AI membantu memilih, bukan mendiagnosis.",
          kiri: { nama: "Validasi internal", nilai: uji[0].auc.toLocaleString("id-ID", { minimumFractionDigits: 3 }), ket: "AUC pada TBX11K", label: "PROTOTIPE", sumber: "Model 3 v2, validasi internal n=1.800", klaimId: "K-47" },
          kanan: { nama: "Validasi eksternal", nilai: uji[uji.length - 1].auc.toLocaleString("id-ID", { minimumFractionDigits: 3, maximumFractionDigits: 3 }), ket: "AUC gabungan 3 negara, turun jauh", label: "PROTOTIPE", sumber: "Model 3 v2, validasi eksternal n=576", klaimId: "K-47" },
        }
      : {
          kata: "LACAK",
          objek: <EnamBulan />,
          judul: "Siapa yang berisiko putus obat?",
          ket: "Ikuti peserta dari skrining sampai enam bulan pengobatan selesai, termasuk kontak serumahnya.",
          kiri: { nama: "Berhasil diobati 2025", nilai: `${tsr_2025.v}%`, ket: "keberhasilan pengobatan nasional", label: tsr_2025.label, sumber: tsr_2025.sumber, seksi: tsr_2025.seksi, klaimId: tsr_2025.klaim_id },
          kanan: { nama: "Lama pengobatan", nilai: "6 bulan", ket: "dipantau per bulan di modul ini", label: "LITERATUR", sumber: "Paduan OAT 6 bulan, dasar Model 4 v2" },
        };

  return (
    <div className="space-y-6 pb-24 sm:pb-12">
      <KepalaPita
        id="judul-modul"
        {...kepala}
        balik={modul === "lacak"}
        dok={
          <div className="hidden sm:block">
            <Dok
              navigasi
              label="Modul peran Lapangan"
              pilihan={[
                { id: "baca", nama: "Baca", ikon: <ScanLine className="size-4" aria-hidden="true" /> },
                { id: "lacak", nama: "Lacak", ikon: <Route className="size-4" aria-hidden="true" /> },
              ]}
              aktif={modul}
              onPilih={onChangeModul}
            />
          </div>
        }
      />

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
