import { Check, Copy, ExternalLink, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { LabelAsal } from "@/components/label-asal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LABEL_META } from "@/lib/label";
import type { Label, TemuTB } from "@/types/temu";

interface TentangDataDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: TemuTB;
  onGoToLabKlaim: () => void;
}

const LABELS_ORDER: Label[] = [
  "DATA RESMI",
  "HASIL HITUNG TIM",
  "SIMULASI",
  "PROTOTIPE",
  "ASUMSI",
];

export function TentangDataDialog({
  open,
  onOpenChange,
  data,
  onGoToLabKlaim,
}: TentangDataDialogProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto bg-[#FFFDFC]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold text-[#3B1B22]">
            Tentang Data &amp; Kejujuran Metodologi TEMU·TB
          </DialogTitle>
          <DialogDescription className="text-xs text-[#6B484E]">
            Satu sumber kebenaran dari notebook{" "}
            <code className="font-mono text-[#3B1B22]">03_TB_KASUS_HILANG_EndToEnd.ipynb</code>{" "}
            (SHA-256: <code className="font-mono">{data.meta.notebook_sha.slice(0, 12)}</code>) · Register Klaim (
            <code className="font-mono">{data.meta.klaim_sha.slice(0, 12)}</code>).
          </DialogDescription>
        </DialogHeader>

        <div className="split-accent-bar w-28" aria-hidden="true" />

        <div className="space-y-5 text-xs text-[#3B1B22]">
          {/* Panduan 5 label asal */}
          <section>
            <h3 className="font-display text-sm font-bold text-[#3B1B22]">
              1. Makna Label Asal pada Setiap Angka
            </h3>
            <p className="mt-1 text-[#6B484E]">
              Setiap angka di layar menyertakan label asal agar pembedaan antara data resmi, hasil olahan statistik,
              simulasi model, dan prototipe AI selalu transparan.
            </p>
            <div className="mt-2.5 grid gap-2">
              {LABELS_ORDER.map((lbl) => (
                <div
                  key={lbl}
                  className="flex flex-col gap-1 rounded-2xl border border-[#E3D0CA] bg-[#F4E9E5]/65 p-2.5 sm:flex-row sm:items-start sm:gap-3"
                >
                  <div className="shrink-0">
                    <LabelAsal label={lbl} compact />
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#6B484E]">{LABEL_META[lbl].desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sumber data resmi */}
          <section>
            <h3 className="font-display text-sm font-bold text-[#3B1B22]">2. Sumber Data Resmi</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-[#6B484E]">
              <li>
                <strong className="text-[#3B1B22]">WHO Global Tuberculosis Report (GTB)</strong>: estimasi insidensi,
                notifikasi, kematian, dan faktor risiko Indonesia 2000–2024.
              </li>
              <li>
                <strong className="text-[#3B1B22]">BPS (2024–2025)</strong>: Treatment Coverage (TC), Treatment Success
                Rate (TSR), IPM, kemiskinan (P0), kepadatan 38 provinsi, serta penduduk 35 kab/kota Jawa Tengah.
              </li>
              <li>
                <strong className="text-[#3B1B22]">Kemenkes RI &amp; SKI 2023</strong>: Profil Kesehatan Indonesia
                (notifikasi &amp; estimasi 34 provinsi) dan Survei Kesehatan Indonesia 2023 (prevalensi TB terdiagnosis,
                diabetes, merokok).
              </li>
              <li>
                <strong className="text-[#3B1B22]">Portal Data Jawa Tengah (2024)</strong>: estimasi, penemuan kasus,
                dan TSR 35 kabupaten/kota.
              </li>
              <li>
                <strong className="text-[#3B1B22]">TBX11K (Liu dkk., CVPR 2020, CC BY 4.0)</strong>: dataset rontgen
                dada publik untuk model demo CAD ResNet-18. <em>Tidak ada data pasien nyata Indonesia.</em>
              </li>
            </ul>
          </section>

          {/* Batasan jujur / larangan klaim */}
          <section className="rounded-2xl border border-[#862B62]/28 bg-[#F8EAF3]/85 p-3.5">
            <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#6B1F4D]">
              <ShieldAlert className="size-4" aria-hidden="true" />
              3. Hal yang Tidak Boleh Diklaim (Batasan Jujur)
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-[#52183B]">
              {data.larangan_klaim.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Tautan deep-link & Register Klaim */}
          <section className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE2DD] pt-3">
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => {
                onOpenChange(false);
                onGoToLabKlaim();
              }}
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              <span>Buka Register Klaim ({data.klaim.length} klaim)</span>
            </Button>

            <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check className="size-3.5 text-[#286B5A]" /> : <Copy className="size-3.5" />}
              <span>{copied ? "Tautan disalin" : "Salin tautan tampilan ini"}</span>
            </Button>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
