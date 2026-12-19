import { ArrowLeft, ArrowRight, Compass, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RouteState } from "@/lib/sesi";

export interface TourStep {
  judul: string;
  peranLabel: string;
  durasi: string;
  narasi: string;
  targetRoute: Partial<RouteState>;
}

export const TOUR_STEPS: TourStep[] = [
  {
    judul: "1. Yang Tak Terhitung (Beranda)",
    peranLabel: "Beranda",
    durasi: "20 detik",
    narasi:
      "Setiap tahun ±241 ribu orang dengan TB di Indonesia belum tercatat. Hanya 2 dari 38 provinsi mencapai target TC 90% pada 2025.",
    targetRoute: { peran: "beranda", modul: "" },
  },
  {
    judul: "2. Dua Jenis Kasus Hilang (Petakan)",
    peranLabel: "Dinkes · Petakan",
    durasi: "25 detik",
    narasi:
      "Lapisan tipe celah membedakan 8 provinsi celah pelaporan (terdiagnosis tapi tak tercatat) vs 22 provinsi celah penemuan. Lihat Kepulauan Riau: IPM 80,5 tetapi TC hanya 50%.",
    targetRoute: {
      peran: "dinkes",
      modul: "petakan",
      lapisan: "celah",
      prov: "Kepulauan Riau",
    },
  },
  {
    judul: "3. Optimasi Rute Rontgen (Jadwalkan)",
    peranLabel: "Dinkes · Jadwalkan",
    durasi: "25 detik",
    narasi:
      "Geser jumlah unit (mis. 4 → 6 unit). Alokasi greedy menemukan ±2,4× lebih banyak kasus daripada alokasi menurut jumlah penduduk, menurunkan biaya dari Rp38 jt menjadi Rp16 jt/kasus.",
    targetRoute: {
      peran: "dinkes",
      modul: "jadwalkan",
      u: 6,
      h: 220,
      c: 150,
      e: 10,
    },
  },
  {
    judul: "4. Triase CAD Lokal di Browser (Baca)",
    peranLabel: "Lapangan · Baca",
    durasi: "20 detik",
    narasi:
      "Pilih citra contoh TBX11K untuk melihat skor, peta panas Grad-CAM, dan keputusan rujuk TCM. Unggahan diproses lokal via ONNX WASM tanpa dikirim ke server.",
    targetRoute: { peran: "lapangan", modul: "baca" },
  },
  {
    judul: "5. Tutup Kebocoran Tindak Lanjut (Lacak)",
    peranLabel: "Lapangan · Lacak",
    durasi: "20 detik",
    narasi:
      "Pantau kaskade 6 tahap dan peserta tertunda > 7 hari di Kab. Klaten (data sintetis berlabel SIMULASI), serta jadwal unit dari Dinkes.",
    targetRoute: { peran: "lapangan", modul: "lacak", kab: "Kab. Klaten" },
  },
  {
    judul: "6. Validasi & Batasan Jujur (Lab)",
    peranLabel: "Lab Riset & Audit",
    durasi: "10 detik",
    narasi:
      "Periksa kurva ROC + zona TPP WHO, register 36 klaim, 55 parameter literatur, serta daftar hal yang secara jujur tidak boleh diklaim.",
    targetRoute: { peran: "lab", modul: "validasi" },
  },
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
      aria-label="Panduan Tur 2 Menit TEMU-TB"
      className="no-print fixed bottom-4 right-4 z-50 w-[min(92vw,396px)] rounded-[22px] border-2 border-[#964848] bg-[#FFFDFC] p-4 shadow-[0_20px_48px_-14px_rgba(90,49,55,0.28)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-xl bg-[#964848] text-white shadow-xs">
            <Compass className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#84363C]">
              Tur 2 Menit · {step.peranLabel} · {step.durasi}
            </p>
            <h4 className="font-display text-sm font-bold text-[#3B1B22]">{step.judul}</h4>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tur 2 menit"
          className="rounded-lg p-1 text-[#6B484E] transition-colors hover:bg-[#EFE2DD] hover:text-[#3B1B22] cursor-pointer"
        >
          <X className="size-4" />
        </button>
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-[#5A3137]">{step.narasi}</p>

      {/* Progress bars */}
      <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
        {TOUR_STEPS.map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx <= stepIndex ? "bg-[#964848]" : "bg-[#E3D0CA]"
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

        <span className="font-mono text-[11px] font-medium text-[#6B484E]">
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
