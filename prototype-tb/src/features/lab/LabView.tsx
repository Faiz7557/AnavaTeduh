import LampiranAuditView from "@/features/audit/LampiranAuditView";
import type { AuditSeksi, TemuTB } from "@/types/temu";

interface LabViewProps {
  data: TemuTB;
  modul?: AuditSeksi;
  onChangeModul?: (m: AuditSeksi) => void;
}

/**
 * Pembungkus kompatibilitas mundur: seluruh 7 tab Lab Audit kini dikonsolidasikan
 * dalam satu halaman tunggal `LampiranAuditView` (PRD v2.0).
 */
export default function LabView({ data, modul = "validasi" }: LabViewProps) {
  return (
    <LampiranAuditView
      data={data}
      initialSeksi={modul}
      onBackOperasional={() => {
        window.location.assign("/?peran=dinkes&modul=petakan");
      }}
    />
  );
}
