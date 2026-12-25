import { AlertTriangle } from "lucide-react";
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
        "inline-flex items-center gap-1.5 rounded-full border border-ochre/40 bg-ochre-soft px-2.5 py-1 text-[11px] font-semibold text-ochre-ink",
        className,
      )}
    >
      <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
