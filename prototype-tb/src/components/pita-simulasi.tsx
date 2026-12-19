import { AlertTriangle, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Pita sudut untuk kartu/layar yang memuat data individu sintetis (Design Brief 2.0, PRD §6).
 */
export function PitaSimulasi({
  text = "SIMULASI — data fiktif",
  className,
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div
      data-pita-simulasi="true"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#C97F2E]/40 bg-[#FBF2E3] px-2.5 py-1 text-[11px] font-semibold text-[#7A4610]",
        className,
      )}
    >
      <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

/**
 * Banner mode cadangan saat Supabase tidak terjangkau atau belum dikonfigurasi (App Flow §6).
 */
export function BannerCadangan({ className }: { className?: string }) {
  return (
    <div
      role="status"
      data-banner-cadangan="true"
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#C97F2E]/40 bg-[#FBF2E3] px-4 py-2.5 text-xs text-[#7A4610]",
        className,
      )}
    >
      <div className="flex items-start gap-2 min-w-0 break-words">
        <WifiOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span className="min-w-0 break-words">
          <strong>Mode cadangan:</strong> Data lapangan tidak bisa dimuat dari server. Kami menampilkan salinan statis (
          <code className="font-mono text-[11px] break-all">lacak_cadangan.json</code>). Aksi tulis dinonaktifkan.
        </span>
      </div>
    </div>
  );
}
