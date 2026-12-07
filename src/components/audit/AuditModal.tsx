import { BookOpen, CheckCircle2, FlaskConical, Scale, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProvinceRecord, TeduhMasterV2 } from "@/types/teduh";

interface AuditModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: TeduhMasterV2;
  province: ProvinceRecord;
}

const COMPETITORS = [
  {
    name: "InfoBMKG & API BMKG",
    strength: "Prakiraan suhu & kelembapan resmi hingga level kelurahan (adm4).",
    gap: "Belum menghitung WBGT radiasi surya, belum dipetakan ke NAB Permenaker 5/2018 & 85 jt pekerja informal.",
  },
  {
    name: "Pantau Panas Jakarta",
    strength: "4-tier lokal (Aman–Awas) & peta HVI kelurahan dari sensor fisik DKI.",
    gap: "Hanya mencakup 1 provinsi (DKI Jakarta); tidak ada simulator shift K3 & kalkulator APBD BPJS BPU.",
  },
  {
    name: "KATALIS-HEAT (Jul 2026)",
    strength: "Kerangka kebijakan & konsorsium riset heat-health nasional Kemenkes–WHO–BMKG.",
    gap: "Kerangka kebijakan lintas-lembaga, belum berupa aplikasi DSS & kartu kerja harian terbuka 38 provinsi.",
  },
  {
    name: "EU HEAT-SHIELD & MOM SG",
    strength: "Standar emas UX dual-mode WBGT & aturan hukum istirahat teduh (10–15 mnt/jam).",
    gap: "Berbasis sektor formal Eropa/Singapura; belum menjawab ekonomi pekerja informal harian tropis.",
  },
  {
    name: "OSHA–NIOSH Heat Tool",
    strength: "UI mobile bersih & panduan pertolongan pertama heatstroke.",
    gap: "Memakai Heat Index teduh (buta terhadap radiasi matahari langsung yang bisa menambah beban setara +8°C).",
  },
];

export function AuditModal({ open, onOpenChange, data, province }: AuditModalProps) {
  const val = data.metadata.calibration_validation_2024;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="safe">
              <BookOpen className="size-3" />
              Transparansi Metodologi FMIPA UGM
            </Badge>
            <Badge variant="outline">0 Data Sintetis · 100% Reproducible</Badge>
          </div>
          <DialogTitle className="font-serif text-2xl font-normal">
            Buka Hitungannya — Audit Rumus, Validasi &amp; Batasan Jujur TEDUH-ID
          </DialogTitle>
          <DialogDescription>
            Seluruh angka di prototipe ini ditarik langsung dari ekspor{" "}
            <code className="font-mono text-[#1C1917]">02_CC1_TEDUH_ID_EndToEnd.ipynb</code> dan
            disinkronkan dengan <code className="font-mono text-[#1C1917]">CLAIMS_REGISTER_CC1.md</code>.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="math" className="mt-2">
          <TabsList className="flex flex-wrap h-auto gap-1">
            <TabsTrigger value="math">
              <FlaskConical className="mr-1.5 size-3.5" />
              Rumus &amp; Validasi
            </TabsTrigger>
            <TabsTrigger value="claims">
              <CheckCircle2 className="mr-1.5 size-3.5" />
              Claims Register ({data.claims_register.length})
            </TabsTrigger>
            <TabsTrigger value="competitors">
              <Scale className="mr-1.5 size-3.5" />
              Kompetitor Jujur
            </TabsTrigger>
            <TabsTrigger value="limits">
              <ShieldAlert className="mr-1.5 size-3.5" />
              Batasan &amp; Pilot
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Equations & Validation */}
          <TabsContent value="math" className="space-y-4 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-[var(--border)] bg-white p-3">
                <div className="text-[11px] text-[#57534E]">Sampel Validasi 2024</div>
                <div className="mt-0.5 font-mono text-base font-bold text-[#1C1917]">
                  n = {val.n_province_days.toLocaleString("id-ID")}
                </div>
                <div className="text-[10px] text-[#57534E]">provinsi-hari (jam-jaman)</div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                <div className="text-[11px] text-emerald-800">Korelasi Pearson (r)</div>
                <div className="mt-0.5 font-mono text-base font-bold text-emerald-900">
                  {val.pearson_r.toFixed(4)}
                </div>
                <div className="text-[10px] text-emerald-800">Harian vs jam-jaman sejati</div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                <div className="text-[11px] text-emerald-800">RMSE Terkalibrasi</div>
                <div className="mt-0.5 font-mono text-base font-bold text-emerald-900">
                  {val.rmse_calibrated_c.toFixed(2)}°C
                </div>
                <div className="text-[10px] text-emerald-800">MAE = {val.mae_calibrated_c.toFixed(2)}°C</div>
              </div>
              <div className="rounded-xl border border-red-200 bg-red-50/70 p-3">
                <div className="text-[11px] text-red-800">RMSE Metode Naif (RH_mean)</div>
                <div className="mt-0.5 font-mono text-base font-bold text-red-900">
                  {val.rmse_naive_rhmean_c.toFixed(2)}°C
                </div>
                <div className="text-[10px] text-red-800">Bias +1,30°C (dikoreksi ea)</div>
              </div>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[var(--border)] bg-white p-4">
              <div className="font-semibold text-[#1C1917]">
                Empat Persamaan Utama yang Berjalan Deterministik di Browser &amp; Python:
              </div>
              <div className="space-y-2 font-mono text-[11px] text-[#292524]">
                <div className="rounded-lg bg-[#FAF8F5] p-2.5 border border-[var(--border)]">
                  <div className="font-sans font-semibold text-[#1F7A6E] mb-1">
                    1. Outdoor WBGT (Liljegren et al. 2008 + Stull 2011 + Kong &amp; Huber 2022)
                  </div>
                  WBGT_out = 0.7 · T_nw + 0.2 · T_g + 0.1 · T_a &nbsp;|&nbsp; WBGT_shade = 0.7 · T_w(Stull) + 0.3 · T_a
                </div>
                <div className="rounded-lg bg-[#FAF8F5] p-2.5 border border-[var(--border)]">
                  <div className="font-sans font-semibold text-[#1F7A6E] mb-1">
                    2. Konservasi Tekanan Uap Harian (Anti-Bias Kelembapan Siang)
                  </div>
                  e_a = (RH_mean / 100) · e_s(T_mean) &nbsp;⇒&nbsp; RH_siang = clip(100 · e_a / e_s(T_max), 15, 100)
                </div>
                <div className="rounded-lg bg-[#FAF8F5] p-2.5 border border-[var(--border)]">
                  <div className="font-sans font-semibold text-[#1F7A6E] mb-1">
                    3. Non-Stationary GEV Extreme Value MLE (1984–2025)
                  </div>
                  F(x; μ(t), σ, ξ) = exp(-[1 + ξ(x - μ₀ - μ₁t)/σ]^(-1/ξ)) &nbsp;|&nbsp; Uji LRT χ²₁
                </div>
                <div className="rounded-lg bg-[#FAF8F5] p-2.5 border border-[var(--border)]">
                  <div className="font-sans font-semibold text-[#1F7A6E] mb-1">
                    4. Kurva Kapasitas Kerja Fisiologis (Kjellstrom 2018 / ILO)
                  </div>
                  WLF(WBGT) = 0.5 · [1 + erf((WBGT - μ_m) / (σ_m √2))] &nbsp;(300W: 33.49±3.94°C · 400W: 32.47±4.16°C)
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-white p-4">
              <div className="font-semibold text-[#1C1917] mb-2">
                Angka Mentah Terverifikasi untuk {province.provinsi} ({province.ibukota}):
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
                <div>mu0_1984 = {province.mu0_1984.toFixed(3)}°C</div>
                <div>mu1_shift_42yr = +{province.mu1_shift_42yr.toFixed(3)}°C</div>
                <div>sigma = {province.sigma.toFixed(3)} · xi = {province.xi.toFixed(3)}</div>
                <div>UMP 2026 = Rp {province.ump_2026_rp.toLocaleString("id-ID")}</div>
                <div>Est. Informal = {province.est_pekerja_informal_ribu.toFixed(1)} rb</div>
                <div>Target BPU (50%×80%) = {province.target_bpu_outdoor_ribu.toFixed(1)} rb</div>
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: Claims Register */}
          <TabsContent value="claims">
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--border)] bg-[#FAF8F5] text-[11px] uppercase text-[#57534E]">
                  <tr>
                    <th className="px-3 py-2.5">ID</th>
                    <th className="px-3 py-2.5">Klaim Terverifikasi</th>
                    <th className="px-3 py-2.5">Tag</th>
                    <th className="px-3 py-2.5">Sumber / Metode</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {data.claims_register.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="px-3 py-2.5 font-mono font-semibold text-[#1F7A6E] whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="px-3 py-2.5 text-[#1C1917] leading-relaxed">
                        {row.claim.replace(/\*\*/g, "")}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <Badge
                          variant={
                            row.tag.includes("SIMULASI")
                              ? "caution"
                              : row.tag.includes("DATA RESMI")
                                ? "safe"
                                : "outline"
                          }
                        >
                          {row.tag}
                        </Badge>
                      </td>
                      <td className="px-3 py-2.5 text-[#57534E]">{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* TAB 3: Honest Competitors */}
          <TabsContent value="competitors" className="space-y-3 text-xs">
            <p className="text-[#57534E]">
              Kami tidak mengklaim TEDUH-ID &ldquo;pertama di dunia&rdquo;. Berikut peta jujur sistem
              eksisting dan celah operasional yang kami tutup:
            </p>
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--border)] bg-[#FAF8F5] text-[11px] uppercase text-[#57534E]">
                  <tr>
                    <th className="px-3 py-2.5">Sistem Eksisting</th>
                    <th className="px-3 py-2.5">Kuat di...</th>
                    <th className="px-3 py-2.5">Celah yang Ditutup TEDUH-ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {COMPETITORS.map((c) => (
                    <tr key={c.name} className="align-top">
                      <td className="px-3 py-2.5 font-semibold text-[#1C1917] whitespace-nowrap">
                        {c.name}
                      </td>
                      <td className="px-3 py-2.5 text-[#57534E]">{c.strength}</td>
                      <td className="px-3 py-2.5 text-[#1C1917]">{c.gap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* TAB 4: Honest Limitations (Working Today vs Not Proven Yet) */}
          <TabsContent value="limits" className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-2">
              <div className="font-bold text-emerald-900">
                Bekerja &amp; Terverifikasi Hari Ini (Data)
              </div>
              <ul className="list-disc pl-4 space-y-1.5 text-emerald-950">
                <li>
                  Deret WBGT 42 tahun (1984–2025) + 2026 YTD untuk 38 provinsi &amp; 8 kota dengan
                  validasi termodinamika <strong>r = 0,981, RMSE 0,50°C</strong>.
                </li>
                <li>
                  Deteksi 96,8% &ldquo;Hari Termometer Menipu&rdquo;, tren Hamed–Rao MK, GEV
                  non-stasioner, GMM 4 klaster, &amp; Quality Gate Elevasi (Papua Pegunungan = 0 hr).
                </li>
                <li>
                  Backtest 2024 deterministik + kalkulator APBD BPU Rp 16.800/bln + Live Open-Meteo
                  × Liljegren dengan fallback offline otomatis.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
              <div className="font-bold text-amber-900">
                Belum Terbukti di Lapangan (Target Pilot Sleman–UGM)
              </div>
              <ul className="list-disc pl-4 space-y-1.5 text-amber-950">
                <li>
                  <strong>Resolusi grid satelit (~55 km)</strong>: belum menangkap efek mikro{" "}
                  <em>Urban Heat Island</em> aspal jalan tanpa kalibrasi alat WBGT fisik portabel
                  dan stasiun BMKG lokal (folder <em>drop-in</em> siap pakai di notebook).
                </li>
                <li>
                  <strong>Estimasi erosi upah (Rp 98,2–335,9 T/thn)</strong> bersifat simulasi kurva
                  fisiologis Kjellstrom/ILO &amp; asumsi pangsa luar ruang (30–70%), bukan audit
                  akuntansi lapangan.
                </li>
                <li>
                  <strong>Kepatuhan perilaku pekerja</strong> terhadap pergeseran shift &amp; kartu
                  WA perlu diukur langsung pada pilot komunitas ojol/proyek di Sleman/Yogyakarta.
                </li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
