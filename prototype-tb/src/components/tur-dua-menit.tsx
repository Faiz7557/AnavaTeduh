import { ArrowLeft, ArrowRight, Compass, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RouteState } from "@/lib/sesi";

type Tokoh = "darto-0" | "darto-1" | "rina-0" | "rina-1";

export interface TourStep {
  judul: string;
  peranLabel: string;
  narasi: string;
  tokoh: Tokoh[];
  targetRoute: Partial<RouteState>;
}

export const TOUR_STEPS: TourStep[] = [
  { judul: "Dua orang, dua cara hilang", peranLabel: "Beranda", tokoh: ["darto-0", "rina-0"], narasi: "Pak Darto batuk tiga minggu dan belum sempat periksa. Bu Rina sudah didiagnosis TB, tetapi kliniknya tidak pernah melapor. Ikuti keduanya sampai tercatat.", targetRoute: { peran: "beranda", modul: "" } },
  { judul: "Kenali wajah daerahnya", peranLabel: "Dinkes, Petakan", tokoh: ["rina-0"], narasi: "Bu Rina tinggal di Pandeglang, Banten. Provinsinya termasuk jaring paling rapat, tetapi laporannya masih bocor. Langkah pertamanya: Cocokkan.", targetRoute: { peran: "dinkes", modul: "petakan", lapisan: "wajah", prov: "Banten" } },
  { judul: "Temukan nama Bu Rina", peranLabel: "Dinkes, Cocokkan", tokoh: ["rina-0"], narasi: "Catatannya ada di urutan pertama, dan tidak ada di SITB. Tekan Minta faskes melapor. Lalu buka Menunggu faskes dan simulasikan laporannya masuk.", targetRoute: { peran: "dinkes", modul: "cocokkan" } },
  { judul: "Datangi Pak Darto", peranLabel: "Dinkes, Jadwalkan", tokoh: ["darto-0"], narasi: "Pak Darto tidak punya catatan untuk dicocokkan. Ia harus dicari. Jadwal ini mengirim mobil rontgen ke warga berisiko, dan tiap kabupaten prioritas dijamin 35 hari.", targetRoute: { peran: "dinkes", modul: "jadwalkan", u: 4, h: 220, c: 150 } },
  { judul: "Pastikan dengan tes", peranLabel: "Lapangan, Baca", tokoh: ["darto-0"], narasi: "AI memilah foto rontgen Pak Darto, lalu petugas menentukan siapa yang dites. AI tidak mendiagnosis, dan di sini hanya prototipe.", targetRoute: { peran: "lapangan", modul: "baca" } },
  { judul: "Kawal sampai obat terakhir", peranLabel: "Lapangan, Lacak", tokoh: ["darto-1", "rina-1"], narasi: "Keduanya kini tercatat dan punya pendamping selama enam bulan. Setiap angka adalah seseorang.", targetRoute: { peran: "lapangan", modul: "lacak" } },
  { judul: "Periksa sendiri angkanya", peranLabel: "Lampiran & Audit", tokoh: [], narasi: "Semua angka punya sumber dan label. Pak Darto dan Bu Rina adalah tokoh rekaan, dan seluruh data pasien di aplikasi ini fiktif.", targetRoute: { peran: "audit", modul: "validasi" } },
];

interface TurDuaMenitProps {
  stepIndex: number | null;
  onSelectStep: (idx: number) => void;
  onClose: () => void;
}

export function TurDuaMenit({ stepIndex, onSelectStep, onClose }: TurDuaMenitProps) {
  if (stepIndex === null) return null;
  const step = TOUR_STEPS[stepIndex];
  if (!step) return null;

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  return (
    <aside
      role="region"
      aria-label="Panduan Tur 2 Menit TB Catch"
      className="no-print fixed bottom-4 right-4 z-50 w-[min(92vw,410px)] rounded-[22px] border-2 border-wine bg-card p-4 shadow-kartu"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-xl bg-primary text-on-fill shadow-xs">
            <Compass className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-wine-ink">
              Tur 2 Menit, {step.peranLabel}
            </p>
            <h4 className="font-display text-sm font-bold text-ink">{step.judul}</h4>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tur 2 menit"
          className="rounded-lg p-1 text-ink-soft transition-colors hover:bg-fill hover:text-ink cursor-pointer"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="mt-3 flex items-end gap-3">
        {step.tokoh.map((k) => (
          <img key={k} src={`/brand/tokoh-${k}.svg`} alt={k.startsWith("darto") ? "Pak Darto" : "Bu Rina"} width={64} height={76} className="shrink-0" />
        ))}
        <p className="text-[13px] leading-relaxed text-ink-strong">{step.narasi}</p>
      </div>

      <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
        {TOUR_STEPS.map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx <= stepIndex ? "bg-wine" : "bg-fill"
            }`}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isFirst}
          onClick={() => onSelectStep(stepIndex - 1)}
        >
          <ArrowLeft className="size-3.5" />
          <span>Sebelumnya</span>
        </Button>

        <span className="font-mono text-[11px] font-medium text-ink-soft">
          {stepIndex + 1} / {TOUR_STEPS.length}
        </span>

        {isLast ? (
          <Button type="button" size="sm" onClick={onClose}>
            Selesai
          </Button>
        ) : (
          <Button type="button" size="sm" onClick={() => onSelectStep(stepIndex + 1)}>
            <span>Lanjut</span>
            <ArrowRight className="size-3.5" />
          </Button>
        )}
      </div>
    </aside>
  );
}
