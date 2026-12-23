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
    judul: "1. Angka Sama, Jalan Berbeda (Beranda)",
    peranLabel: "Beranda",
    durasi: "15 detik",
    narasi:
      "Sulawesi Barat dan Maluku Utara sama-sama mencatat penemuan TB 80% pada 2025. Keberhasilan pengobatannya berbeda 12 poin persentase. Bandingkan kebutuhan kedua daerah bersama TB Catch.",
    targetRoute: { peran: "beranda", modul: "" },
  },
  {
    judul: "2. Paket 6 Segmen MATCH & Koreksi Papua (Petakan)",
    peranLabel: "Dinkes, Petakan",
    durasi: "25 detik",
    narasi:
      "Peta 38 provinsi memisahkan 6 paket intervensi MATCH (A–F). Papua Pegunungan (DOB 2022, TC 41%, TSR 56%) kini masuk Segmen E (Dua Celah Ekstrem 3T), dan keterpencilan berkorelasi lebih kuat dengan TSR (ρ = −0,56) daripada TC (ρ = −0,19).",
    targetRoute: {
      peran: "dinkes",
      modul: "petakan",
      lapisan: "match",
      prov: "Papua Pegunungan",
    },
  },
  {
    judul: "3. MILP Adil v2b: Lintas Batas + NNS + Batas TCM (Jadwalkan)",
    peranLabel: "Dinkes, Jadwalkan",
    durasi: "25 detik",
    narasi:
      "Simulasi Jawa Tengah memberi setiap kabupaten prioritas sedikitnya 35 hari layanan. Dengan batas atas 140 hari, perkiraan temuan mencapai 2.602 kasus, dibanding 1.408 bila hanya menyasar masyarakat umum.",
    targetRoute: {
      peran: "dinkes",
      modul: "jadwalkan",
      u: 4,
      h: 220,
      c: 150,
    },
  },
  {
    judul: "4. Triase CAD-Agnostic & Gerbang Klinis WHO (Baca)",
    peranLabel: "Lapangan, Baca",
    durasi: "25 detik",
    narasi:
      "Simulator TCM memakai kurva lapangan realistis (WHO AUC 0,90 ≈ 45 tes/150 org; TBScreen.AI UGM ≈ 33 tes/150), disertai gerbang usia ≥15 tahun, peringatan fibrosis riwayat TB lama, triase 3-zona, dan cek kualitas OOD di browser.",
    targetRoute: { peran: "lapangan", modul: "baca" },
  },
  {
    judul: "5. Retensi OAT 6 Bulan, TPT 3HP & Papua 3T (Lacak)",
    peranLabel: "Lapangan, Lacak",
    durasi: "20 detik",
    narasi:
      "Lacak memperluas kaskade hingga tuntas OAT 6 bulan dengan skor risiko LTFU berbasis Cox PH, pemicu TPT 3HP kontak serumah, serta simulasi kawasan 3T Papua Pegunungan.",
    targetRoute: { peran: "lapangan", modul: "lacak", kab: "9700" },
  },
  {
    judul: "6. Lampiran & Audit Data Terbuka (50 Klaim)",
    peranLabel: "Lampiran & Audit",
    durasi: "10 detik",
    narasi:
      "Satu halaman audit lengkap memuat validasi eksternal CAD 3 negara (AUC turun 0,998→0,684), bukti shortcut learning, model transmisi v2 berstruktur risiko (laten 30%), 50 klaim, 68 parameter, dan REPRO_TB_V2.json.",
    targetRoute: { peran: "audit", modul: "validasi" },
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
              Tur 2 Menit, {step.peranLabel}, {step.durasi}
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

      <p className="mt-2.5 text-xs leading-relaxed text-ink-strong">{step.narasi}</p>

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
