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
  onGoToAuditKlaim: () => void;
}

const LABELS_ORDER: Label[] = [
  "DATA RESMI",
  "HASIL HITUNG TIM",
  "LITERATUR",
  "SIMULASI",
  "PROTOTIPE",
  "ASUMSI",
];

export function TentangDataDialog({
  open,
  onOpenChange,
  data,
  onGoToAuditKlaim,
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
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold text-ink">
            Tentang Data &amp; Kejujuran Metodologi TB Catch v{data.meta.versi}
          </DialogTitle>
          <DialogDescription className="text-xs text-ink-soft">
            Satu sumber kebenaran dari pemodelan 4 lapisan v2 &amp; notebook{" "}
            <code className="font-mono text-ink">03_TB_KASUS_HILANG_EndToEnd.ipynb</code>, Register{" "}
            {data.klaim.length} Klaim (SHA-256:{" "}
            <code className="font-mono">{data.meta.klaim_sha.slice(0, 12)}</code>).
          </DialogDescription>
        </DialogHeader>


        <div className="space-y-5 text-xs text-ink">
          <section>
            <h3 className="font-display text-sm font-bold text-ink">
              1. Makna Label Asal pada Setiap Angka
            </h3>
            <p className="mt-1 text-ink-soft">
              Setiap angka di layar menyertakan label asal agar pembedaan antara data resmi, hasil olahan statistik,
              parameter literatur, simulasi model, dan prototipe AI selalu transparan.
            </p>
            <div className="mt-2.5 grid gap-2">
              {LABELS_ORDER.map((lbl) => (
                <div
                  key={lbl}
                  className="flex flex-col gap-1 rounded-2xl border border-line bg-panel/65 p-2.5 sm:flex-row sm:items-start sm:gap-3"
                >
                  <div className="shrink-0">
                    <LabelAsal label={lbl} compact />
                  </div>
                  <p className="text-[11px] leading-relaxed text-ink-soft">{LABEL_META[lbl].desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-display text-sm font-bold text-ink">2. Sumber Data Resmi &amp; Eksternal</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-ink-soft">
              <li>
                <strong className="text-ink">WHO Global Tuberculosis Report (GTB)</strong>: estimasi insidensi,
                notifikasi, kematian, dan faktor risiko Indonesia 2000–2024.
              </li>
              <li>
                <strong className="text-ink">BPS (2024–2025)</strong>: Treatment Coverage (TC), Treatment Success
                Rate (TSR), IPM, kemiskinan (P0), kepadatan 38 provinsi (termasuk 4 DOB Papua), dan penduduk 35 kab/kota Jateng.
              </li>
              <li>
                <strong className="text-ink">Kemenkes RI &amp; SKI 2023</strong>: Profil Kesehatan Indonesia
                (notifikasi &amp; estimasi 34 provinsi) dan Survei Kesehatan Indonesia 2023 (prevalensi TB, DM, rokok).
              </li>
              <li>
                <strong className="text-ink">Portal Data Jawa Tengah (2024)</strong>: estimasi, penemuan kasus,
                dan TSR 35 kabupaten/kota.
              </li>
              <li>
                <strong className="text-ink">TBX11K + 3 Kohort Eksternal (Montgomery AS, Shenzhen Tiongkok, DA+DB India)</strong>:
                digunakan untuk model demo ConvNeXt-Tiny FP16 &amp; bukti empiris <em>domain shift</em> lintas negara
                (n = 576). <em>Tidak ada data foto pasien nyata Indonesia.</em>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-plum/28 bg-plum-soft/85 p-3.5">
            <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-plum-ink">
              <ShieldAlert className="size-4" aria-hidden="true" />
              3. Hal yang Tidak Boleh Diklaim (Batasan Jujur)
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-plum-ink">
              {data.larangan_klaim.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => {
                onOpenChange(false);
                onGoToAuditKlaim();
              }}
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              <span>Buka Lampiran &amp; Audit Data ({data.klaim.length} klaim)</span>
            </Button>

            <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check className="size-3.5 text-sage-ink" /> : <Copy className="size-3.5" />}
              <span>{copied ? "Tautan disalin" : "Salin tautan tampilan ini"}</span>
            </Button>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
