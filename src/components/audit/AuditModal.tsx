import {
  Activity,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Database,
  FlaskConical,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MetricTile } from "@/components/ui/metric-tile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TropicalFreshCard } from "@/components/ui/tropical-brand";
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
          <DialogTitle className="font-display text-2xl font-semibold text-[#063B4D]">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <MetricTile
                compact
                icon={Database}
                label="Sampel Validasi 2024"
                value={`n = ${val.n_province_days.toLocaleString("id-ID")}`}
                caption="provinsi-hari jam-jaman"
                tone="neutral"
              />
              <MetricTile
                compact
                icon={Activity}
                label="Korelasi Pearson (r)"
                value={val.pearson_r.toFixed(4)}
                caption="Harian vs jam-jaman sejati"
                tone="primary"
              />
              <MetricTile
                compact
                icon={CheckCircle2}
                label="RMSE Terkalibrasi"
                value={`${val.rmse_calibrated_c.toFixed(2)}°C`}
                caption={`MAE = ${val.mae_calibrated_c.toFixed(2)}°C`}
                tone="primary"
              />
              <MetricTile
                compact
                icon={AlertTriangle}
                label="RMSE Metode Naif"
                value={`${val.rmse_naive_rhmean_c.toFixed(2)}°C`}
                caption="Bias +1,30°C (RH_mean)"
                tone="stop"
              />
            </div>

            <TropicalFreshCard tone="seafoam" motif="wave" className="p-4 sm:p-4.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="font-display text-sm font-semibold text-[#063B4D]">
                  Empat Persamaan Utama · Deterministik di Browser &amp; Python
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0A8F9D] ring-1 ring-[#0A8F9D]/20">
                  Parity &lt; 10⁻⁶ °C
                </span>
              </div>
              <div className="space-y-2 font-mono text-[11px] text-[#063B4D]">
                <div className="rounded-xl bg-white/95 p-3 ring-1 ring-[#063B4D]/8">
                  <div className="font-sans font-semibold text-[#0A8F9D] mb-1">
                    1. Outdoor WBGT (Liljegren et al. 2008 + Stull 2011 + Kong &amp; Huber 2022)
                  </div>
                  WBGT_out = 0.7 · T_nw + 0.2 · T_g + 0.1 · T_a &nbsp;|&nbsp; WBGT_shade = 0.7 · T_w(Stull) + 0.3 · T_a
                </div>
                <div className="rounded-xl bg-white/95 p-3 ring-1 ring-[#063B4D]/8">
                  <div className="font-sans font-semibold text-[#0A8F9D] mb-1">
                    2. Konservasi Tekanan Uap Harian (Anti-Bias Kelembapan Siang)
                  </div>
                  e_a = (RH_mean / 100) · e_s(T_mean) &nbsp;⇒&nbsp; RH_siang = clip(100 · e_a / e_s(T_max), 15, 100)
                </div>
                <div className="rounded-xl bg-white/95 p-3 ring-1 ring-[#063B4D]/8">
                  <div className="font-sans font-semibold text-[#0A8F9D] mb-1">
                    3. Non-Stationary GEV Extreme Value MLE (1984–2025)
                  </div>
                  F(x; μ(t), σ, ξ) = exp(-[1 + ξ(x - μ₀ - μ₁t)/σ]^(-1/ξ)) &nbsp;|&nbsp; Uji LRT χ²₁
                </div>
                <div className="rounded-xl bg-white/95 p-3 ring-1 ring-[#063B4D]/8">
                  <div className="font-sans font-semibold text-[#0A8F9D] mb-1">
                    4. Kurva Kapasitas Kerja Fisiologis (Kjellstrom 2018 / ILO)
                  </div>
                  WLF(WBGT) = 0.5 · [1 + erf((WBGT - μ_m) / (σ_m √2))] &nbsp;(300W: 33.49±3.94°C · 400W: 32.47±4.16°C)
                </div>
              </div>
            </TropicalFreshCard>

            <div className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
              <div className="font-semibold text-foreground mb-2">
                Angka Mentah Terverifikasi untuk {province.provinsi} ({province.ibukota}):
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px] text-muted-foreground">
                <div>mu0_1984 = <span className="text-foreground font-medium">{province.mu0_1984.toFixed(3)}°C</span></div>
                <div>mu1_shift_42yr = <span className="text-foreground font-medium">+{province.mu1_shift_42yr.toFixed(3)}°C</span></div>
                <div>sigma = <span className="text-foreground font-medium">{province.sigma.toFixed(3)}</span> · xi = <span className="text-foreground font-medium">{province.xi.toFixed(3)}</span></div>
                <div>UMP 2026 = <span className="text-foreground font-medium">Rp {province.ump_2026_rp.toLocaleString("id-ID")}</span></div>
                <div>Est. Informal = <span className="text-foreground font-medium">{province.est_pekerja_informal_ribu.toFixed(1)} rb</span></div>
                <div>Target BPU (50%×80%) = <span className="text-foreground font-medium">{province.target_bpu_outdoor_ribu.toFixed(1)} rb</span></div>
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
                      <td className="px-3 py-2.5 font-mono font-semibold text-[#0A8F9D] whitespace-nowrap">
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

          {/* TAB 4: Honest Limitations (Working Today vs Not Proven Yet — Fresh Tropical Cards) */}
          <TabsContent value="limits" className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <TropicalFreshCard tone="seafoam" motif="palm" className="p-4 sm:p-4.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="font-display text-sm font-semibold text-[#063B4D]">
                  Bekerja &amp; Terverifikasi Hari Ini
                </div>
                <Badge variant="safe" className="bg-white/95">Terbukti Data</Badge>
              </div>
              <div className="space-y-2">
                <div className="rounded-xl bg-white/94 p-2.5 text-[11px] leading-relaxed text-[#194654] ring-1 ring-[#063B4D]/8">
                  <strong className="text-[#063B4D]">Validasi 42 Tahun:</strong> Deret WBGT 1984–2025 + 2026 YTD untuk 38 provinsi &amp; 8 kota (<span className="font-mono font-semibold text-[#0A8F9D]">r=0,981 · RMSE 0,50°C</span>).
                </div>
                <div className="rounded-xl bg-white/94 p-2.5 text-[11px] leading-relaxed text-[#194654] ring-1 ring-[#063B4D]/8">
                  <strong className="text-[#063B4D]">96,8% Termometer Menipu:</strong> Tren Hamed–Rao MK, GEV non-stasioner, GMM 4 klaster, &amp; Quality Gate Elevasi (Papua Pegunungan = <span className="font-mono font-semibold">0 hr</span>).
                </div>
                <div className="rounded-xl bg-white/94 p-2.5 text-[11px] leading-relaxed text-[#194654] ring-1 ring-[#063B4D]/8">
                  <strong className="text-[#063B4D]">Simulator &amp; Live WBGT:</strong> Backtest 2024 deterministik + kalkulator APBD BPU Rp 16.800/bln + Live Open-Meteo × Liljegren dengan fallback offline.
                </div>
              </div>
            </TropicalFreshCard>

            <TropicalFreshCard tone="mango" motif="monstera" className="p-4 sm:p-4.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="font-display text-sm font-semibold text-[#7A4512]">
                  Belum Terbukti di Lapangan
                </div>
                <Badge variant="caution" className="bg-white/95">Pilot Sleman–UGM</Badge>
              </div>
              <div className="space-y-2">
                <div className="rounded-xl bg-white/94 p-2.5 text-[11px] leading-relaxed text-[#5D3610] ring-1 ring-[#D98A3A]/20">
                  <strong className="text-[#7A4512]">Grid Satelit (~55 km):</strong> Belum menangkap efek mikro <em>Urban Heat Island</em> aspal tanpa kalibrasi alat WBGT fisik portabel &amp; stasiun BMKG lokal.
                </div>
                <div className="rounded-xl bg-white/94 p-2.5 text-[11px] leading-relaxed text-[#5D3610] ring-1 ring-[#D98A3A]/20">
                  <strong className="text-[#7A4512]">Estimasi Erosi Upah (Rp 98,2–335,9 T):</strong> Simulasi kurva fisiologis Kjellstrom/ILO &amp; asumsi pangsa outdoor (30–70%), bukan audit akuntansi lapangan.
                </div>
                <div className="rounded-xl bg-white/94 p-2.5 text-[11px] leading-relaxed text-[#5D3610] ring-1 ring-[#D98A3A]/20">
                  <strong className="text-[#7A4512]">Kepatuhan Perilaku Pekerja:</strong> Efektivitas shift &amp; distribusi kartu WA perlu diuji langsung pada pilot komunitas ojol/proyek di Sleman/Yogyakarta.
                </div>
              </div>
            </TropicalFreshCard>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
