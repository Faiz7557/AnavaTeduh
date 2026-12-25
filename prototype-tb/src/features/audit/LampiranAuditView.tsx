import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Building2,
  Coins,
  Download,
  GitBranch,
  HeartPulse,
  ListChecks,
  ListOrdered,
  Map,
  ShieldAlert,
  TrendingDown,
} from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { Peta38 } from "@/components/peta-38";
import { KisiTitik } from "@/components/objek";
import { KepalaPita } from "@/components/panggung";
import { MetricTile } from "@/components/metric-tile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PrioritaskanModule } from "@/features/dinkes/prioritaskan/PrioritaskanModule";
import { LaporModule } from "@/features/dinkes/lapor/LaporModule";
import { CeaTab } from "@/features/lab/cea/CeaTab";
import { KausalTab } from "@/features/lab/kausal/KausalTab";
import { KlaimTab } from "@/features/lab/klaim/KlaimTab";
import { ParameterTab } from "@/features/lab/parameter/ParameterTab";
import { UnduhAuditTab } from "@/features/lab/unduh/UnduhAuditTab";
import { ValidasiCadTab } from "@/features/lab/validasi/ValidasiCadTab";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import { loadIndoGeo } from "@/lib/data";
import type { AuditSeksi, IndoGeoCollection, PeranId, PetaLapisan, TemuTB } from "@/types/temu";

interface LampiranAuditViewProps {
  data: TemuTB;
  initialSeksi?: AuditSeksi;
  onBackOperasional: (peran: PeranId, modul?: string) => void;
}

const TOC_ITEMS: { id: AuditSeksi; label: string; icon: typeof Activity }[] = [
  { id: "validasi", label: "1. Validasi CAD & Eksternal", icon: Activity },
  { id: "skenario", label: "2. Transmisi v2 (Laten 30%)", icon: TrendingDown },
  { id: "cea", label: "3. Efektivitas Biaya (CEA)", icon: Coins },
  { id: "kausal", label: "4. Geografi & SAR", icon: GitBranch },
  { id: "milp_ltfu", label: "5. MILP v2 & LTFU 6 Bln", icon: HeartPulse },
  { id: "klaim", label: "6. Register Klaim", icon: ListChecks },
  { id: "parameter", label: "7. Parameter Literatur", icon: BookOpen },
  { id: "unduh", label: "8. Reproduksibilitas", icon: Download },
  { id: "swasta", label: "9. Audit Faskes Swasta & FHIR", icon: Building2 },
  { id: "segmen", label: "10. Segmentasi Lama", icon: Map },
  { id: "prioritas", label: "11. Peringkat Jawa Tengah", icon: ListOrdered },
];

export default function LampiranAuditView({
  data,
  initialSeksi = "validasi",
  onBackOperasional,
}: LampiranAuditViewProps) {
  const mv2 = data.modeling_v2;
  const [geo, setGeo] = useState<IndoGeoCollection | null>(null);
  const [lapisan, setLapisan] = useState<PetaLapisan>("match");
  const [prov, setProv] = useState("Papua Pegunungan");
  useEffect(() => {
    let hidup = true;
    loadIndoGeo().then((g) => hidup && setGeo(g)).catch(() => undefined);
    return () => { hidup = false; };
  }, []);

  useEffect(() => {
    if (!initialSeksi || initialSeksi === "validasi") return;
    const el = document.getElementById(`audit-${initialSeksi}`);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [initialSeksi]);

  const scrollToSection = (id: AuditSeksi) => {
    const el = document.getElementById(`audit-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Grafik Model Transmisi v2 Berstruktur Risiko (SQ, S1..S4)
  const transmisiV2Option = useMemo(() => {
    const seri = mv2.transmisi.seri;
    const colors = [
      TEMU_COLORS.muted,
      TEMU_COLORS.ochre,
      TEMU_COLORS.wine,
      TEMU_COLORS.sage,
      TEMU_COLORS.oxbloodDeep,
    ];
    return {
      grid: { top: 38, right: 20, bottom: 30, left: 50 },
      tooltip: { trigger: "axis", valueFormatter: (v: unknown) => `${v} / 100k` },
      legend: { top: 0, type: "scroll", textStyle: { fontSize: 10.5 } },
      xAxis: { type: "category", data: seri[0]?.tahun ?? [] },
      yAxis: { type: "value", name: "Insidensi / 100k", min: 0, max: 420 },
      series: [
        ...seri.map((s, idx) => ({
          name: s.skenario,
          type: "line",
          smooth: true,
          symbolSize: 4,
          data: s.insidensi,
          lineStyle: {
            width: idx === 0 ? 2 : 2.5,
            type: idx === 0 ? "dashed" : "solid",
            color: colors[idx % colors.length],
          },
          itemStyle: { color: colors[idx % colors.length] },
        })),
        {
          name: "Target Perpres 2030 (65/100k)",
          type: "line",
          showSymbol: false,
          silent: true,
          data: (seri[0]?.tahun ?? []).map(() => 65),
          lineStyle: { width: 1.5, type: "dotted", color: TEMU_COLORS.coral },
        },
      ],
    };
  }, [mv2.transmisi.seri]);

  return (
    <div className="space-y-8 pb-16">
      {/* Header Halaman Tunggal Lampiran & Audit Data */}
      <KepalaPita
        id="judul-modul"
        kata="AUDIT"
        objek={<KisiTitik total={data.klaim.length} isi={data.klaim.length} kolom={13} label={`${data.klaim.length} klaim terverifikasi`} />}
        judul="Lampiran & Audit Data"
        ket="Validasi CAD di 3 negara, 4 lapisan model v2, efektivitas biaya, register klaim, dan sidik SHA-256. Semua terbuka untuk diperiksa juri dan akademisi."
        kiri={{ nama: "Klaim terkunci", nilai: data.klaim.length, ket: "diperiksa otomatis saat rilis", label: "HASIL HITUNG TIM", sumber: "CLAIMS_REGISTER_TB.md" }}
        kanan={{ nama: "Parameter", nilai: data.parameter.length, ket: "dengan sumber tercatat", label: "LITERATUR", sumber: "parameter_literatur_tb.csv" }}
        dok={
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => onBackOperasional("dinkes", "petakan")}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Kembali ke Dinkes</span>
            </Button>
            <Button type="button" variant="outline" onClick={() => onBackOperasional("lapangan", "baca")}>
              <span>Ke Lapangan</span>
            </Button>
          </div>
        }
      />

      {/* Daftar Isi Lompat-Seksi */}
      <nav aria-label="Daftar isi Lampiran dan Audit Data" className="flex flex-wrap gap-1.5">
        {TOC_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card min-h-10 px-3.5 text-[13px] font-semibold text-ink transition-colors hover:bg-wine-soft cursor-pointer"
            >
              <Icon className="size-3.5 text-wine-ink" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Batasan Jujur (wajib tampil di puncak audit) */}
      <section
        aria-labelledby="batasan-jujur-heading"
        className="rounded-[22px] border border-plum/30 bg-plum-soft/85 p-4.5 text-xs text-plum-ink"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="batasan-jujur-heading" className="flex items-center gap-2 font-display text-sm font-bold text-plum-ink">
            <ShieldAlert className="size-4" aria-hidden="true" />
            <span>Batasan Jujur — Hal yang Tidak Boleh Diklaim (v1 &amp; v2)</span>
          </h2>
          <LabelAsal label="HASIL HITUNG TIM" sumber="CLAIMS_REGISTER_TB.md (50 klaim)" compact />
        </div>
        <ul className="mt-2 grid gap-1.5 pl-4 list-disc sm:grid-cols-2 text-[11px] leading-relaxed">
          {data.larangan_klaim.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      {/* ================================================================ */}
      {/* SEKSI 1: VALIDASI EKSTERNAL CAD 3 NEGARA, SHORTCUT & OOD         */}
      {/* ================================================================ */}
      <section id="audit-validasi" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          1. Validasi Eksternal CAD Multi-Pusat (3 Negara), Bukti Shortcut Learning &amp; OOD Gate
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile
            tone="danger"
            judul="Penurunan AUC Eksternal"
            nilai={`${mv2.cad_eksternal_ood.validasi_multi_pusat[0].auc.toFixed(3)} → ${mv2.cad_eksternal_ood.validasi_multi_pusat[4].auc.toFixed(3)}`}
            rentang={`Turun −${mv2.cad_eksternal_ood.kalibrasi_onnx_tbx11k.penurunan_auc_eksternal.toFixed(3)} pada n=576 (AS, Tiongkok, India)`}
            label="PROTOTIPE"
            sumber="Model 3 v2, Uji zero-leakage 3 negara"
            klaimId="K-47"
          />
          <MetricTile
            tone="caution"
            judul="Diagnostik Shortcut Learning"
            nilai={`AUC ${mv2.cad_eksternal_ood.kalibrasi_onnx_tbx11k.shortcut_border_intensity_auc_tbx11k.toFixed(3)}`}
            rentang="Hanya dari bingkai + kecerahan tanpa melihat anatomi paru"
            label="HASIL HITUNG TIM"
            sumber="Model 3 v2, Regresi logistik artefak akuisisi TBX11K"
            klaimId="K-48"
          />
          <MetricTile
            tone="canopy"
            judul="Gerbang OOD Browser"
            nilai={`AUROC ${mv2.cad_eksternal_ood.ood_quality_gate.auroc_deteksi_non_cxr.toFixed(4)}`}
            rentang={`${mv2.cad_eksternal_ood.ood_quality_gate.cxr_nyata_lolos_pct}% CXR nyata lolos, ${mv2.cad_eksternal_ood.ood_quality_gate.non_cxr_ditolak_pct}% non-CXR ditolak`}
            label="PROTOTIPE"
            sumber="Model 3 v2, 7 fitur Canvas 2D (n=589 CXR vs 360 non-CXR)"
          />
          <MetricTile
            tone="neutral"
            judul="Beban TCM Lapangan (AUC 0,90)"
            nilai={`${fmtDec(mv2.cad_eksternal_ood.profil_lapangan_cad_agnostic[0].rujukan_tcm_per150_tpp, 1)} tes/150`}
            rentang={`TBScreen.AI UGM: ${fmtDec(mv2.cad_eksternal_ood.profil_lapangan_cad_agnostic[1].rujukan_tcm_per150_tpp, 1)}, Riwayat TB: ${fmtDec(mv2.cad_eksternal_ood.profil_lapangan_cad_agnostic[3].rujukan_tcm_per150_tpp, 1)}`}
            label="SIMULASI"
            sumber="Model 3 v2, Profil CAD-agnostic lapangan"
            klaimId="K-49"
          />
        </div>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-base font-bold text-ink">
                  Tabel Validasi Multi-Pusat Zero-Leakage (Internal TBX11K vs 3 Kohort Eksternal)
                </CardTitle>
                <CardDescription className="text-xs text-ink-soft">
                  Membuktikan secara empiris mengapa model CAD publik gagal generalisasi lintas rumah sakit dan mengapa
                  TB Catch dirancang CAD-agnostic untuk terhubung dengan mesin lokal seperti TBScreen.AI UGM.
                </CardDescription>
              </div>
              <LabelAsal label="PROTOTIPE" sumber="Model 3 v2, model_fp16.onnx" klaimId="K-47" compact />
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-auto rounded-2xl border border-line">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-fill text-ink">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Kohort</th>
                    <th className="px-2 py-2 font-semibold text-right">n (TB)</th>
                    <th className="px-2 py-2 font-semibold text-right">AUC (95% CI)</th>
                    <th className="px-2 py-2 font-semibold text-right">Se / Sp @ Ambang TBX</th>
                    <th className="px-2 py-2 font-semibold text-right">Sp @ Se 90%</th>
                    <th className="px-2 py-2 font-semibold text-right">Brier Raw → Platt</th>
                    <th className="px-2.5 py-2 font-semibold">Status TPP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {mv2.cad_eksternal_ood.validasi_multi_pusat.map((r) => (
                    <tr key={r.kohort} className={r.kohort.includes("Gabungan") ? "bg-wine-soft font-semibold" : "hover:bg-wine-soft"}>
                      <td className="px-3 py-2 text-ink">{r.kohort}</td>
                      <td className="px-2 py-2 text-right font-mono tabular-nums">{fmtInt(r.n)} ({r.n_tb})</td>
                      <td className="px-2 py-2 text-right font-mono tabular-nums font-bold text-wine-ink">
                        {r.auc.toFixed(3)} ({r.auc_lo.toFixed(2)}–{r.auc_hi.toFixed(2)})
                      </td>
                      <td className="px-2 py-2 text-right font-mono tabular-nums">
                        {(r.se_ambang_tetap * 100).toFixed(1)}% / {(r.sp_ambang_tetap * 100).toFixed(1)}%
                      </td>
                      <td className="px-2 py-2 text-right font-mono tabular-nums">
                        {(r.sp_setelah_kalibrasi * 100).toFixed(1)}%
                      </td>
                      <td className="px-2 py-2 text-right font-mono tabular-nums">
                        {r.brier_raw.toFixed(3)} → {r.brier_platt.toFixed(3)}
                      </td>
                      <td className="px-2.5 py-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            r.lolos_tpp_setelah_kalibrasi ? "bg-sage-soft text-sage-ink" : "bg-wine-soft text-wine-ink"
                          }`}
                        >
                          {r.lolos_tpp_setelah_kalibrasi ? "Lolos (Internal)" : "Gagal (Domain Shift)"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Kurva ROC, DCA, Kalibrasi & Ukuran Sampel Lokal (dari Lab v1) */}
        <ValidasiCadTab data={data} />
      </section>

      {/* ================================================================ */}
      {/* SEKSI 2: MODEL TRANSMISI v2 BERSTRUKTUR RISIKO                   */}
      {/* ================================================================ */}
      <section id="audit-skenario" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          2. Model Transmisi v2 Berstruktur Risiko (Prevalensi Laten 30% &amp; 100 Tarikan PSA)
        </h2>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-base font-bold text-ink">
                  Penemuan Saja (S1) vs Paket Terpadu CDR 90% + TSR 90% + TPT 3HP + Kendali Risiko (S4)
                </CardTitle>
                <CardDescription className="text-xs text-ink-soft">
                  {mv2.transmisi.meta.perbandingan_vs_v1}
                </CardDescription>
              </div>
              <LabelAsal label="SIMULASI" sumber="Model 1 v2, ODE S-E-L-I-T-R 2 Strata" klaimId="K-41" compact />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <EChartBox
              height={320}
              option={transmisiV2Option}
              ariaLabel="Grafik proyeksi insidensi TB Indonesia 2024 hingga 2035 pada skenario Status Quo hingga Paket Terpadu S4"
              tableHeaders={["Skenario", "Insidensi 2030", "Mortalitas 2030", "Laten 2030", "Kematian Dicegah (2025–35)"]}
              tableRows={mv2.transmisi.ringkasan.map((r) => [
                r.skenario,
                `${fmtDec(r.insidensi_2030, 1)}/100k`,
                `${fmtDec(r.kematian_2030, 1)}/100k`,
                `${fmtDec(r.laten_2030_pct, 1)}%`,
                fmtInt(r.kematian_dicegah_2025_35),
              ])}
            />
            <div className="overflow-auto rounded-2xl border border-line">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-fill text-ink">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Skenario Transmisi v2</th>
                    <th className="px-2.5 py-2 font-semibold text-right">Insidensi 2030</th>
                    <th className="px-2.5 py-2 font-semibold text-right">Mortalitas 2030</th>
                    <th className="px-2.5 py-2 font-semibold text-right">Laten 2030</th>
                    <th className="px-2.5 py-2 font-semibold text-right">Kematian Dicegah (2025–35)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {mv2.transmisi.ringkasan.map((r) => (
                    <tr key={r.skenario} className="hover:bg-wine-soft">
                      <td className="px-3 py-2 font-medium text-ink">{r.skenario}</td>
                      <td className="px-2.5 py-2 text-right font-mono tabular-nums font-bold">{fmtDec(r.insidensi_2030, 1)}</td>
                      <td className="px-2.5 py-2 text-right font-mono tabular-nums">{fmtDec(r.kematian_2030, 2)}</td>
                      <td className="px-2.5 py-2 text-right font-mono tabular-nums">{fmtDec(r.laten_2030_pct, 1)}%</td>
                      <td className="px-2.5 py-2 text-right font-mono tabular-nums font-bold text-sage-ink">
                        {fmtInt(r.kematian_dicegah_2025_35)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ================================================================ */}
      {/* SEKSI 3: EFEKTIVITAS BIAYA (CEA)                                 */}
      {/* ================================================================ */}
      <section id="audit-cea" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          3. Analisis Efektivitas Biaya (CEA), CEAC &amp; Sensitivitas Tornado
        </h2>
        <CeaTab data={data} />
      </section>

      {/* ================================================================ */}
      {/* SEKSI 4: KAUSAL GEOGRAFI, SAR-ML & 16 HIPOTESIS                  */}
      {/* ================================================================ */}
      <section id="audit-kausal" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          4. Korelasi Geografis, Spatial Lag SAR-ML (38 Provinsi) &amp; Register 16 Hipotesis
        </h2>
        <div className="rounded-2xl border border-line bg-card p-4 text-xs space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-sm font-bold text-ink">
              Temuan Model 1 v2: Proksi Keterpencilan Geografis &amp; Spatial Lag SAR-ML
            </span>
            <LabelAsal label="HASIL HITUNG TIM" sumber="Model 1 v2, DAG & SAR-ML" klaimId="K-39" compact />
          </div>
          <p className="text-ink-strong leading-relaxed">
            Menambahkan Indeks Keterpencilan Geografis menutup jalur pintu belakang DAG (
            <strong>d-separation valid = {mv2.spasial_kausal.dsep_valid_dengan_proksi_geografi ? "YA" : "TIDAK"}</strong>).
            Korelasi keterpencilan terhadap <strong>TSR 2025</strong> (
            <AngkaBerlabel
              nilai={`ρ = ${fmtDec(mv2.spasial_kausal.korelasi_tsr_keterpencilan_spearman, 2)}`}
              label="HASIL HITUNG TIM"
              sumber="Spearman 38 prov"
              klaimId="K-37"
            />
            ) jauh lebih kuat dibanding terhadap <strong>TC 2025</strong> (
            <AngkaBerlabel
              nilai={`ρ = ${fmtDec(mv2.spasial_kausal.korelasi_tc_keterpencilan_spearman, 2)}`}
              label="HASIL HITUNG TIM"
              sumber="Spearman 38 prov"
              klaimId="K-37"
            />
            ). Regresi Spatial Lag SAR-ML menghasilkan <strong>ρ = {fmtDec(mv2.spasial_kausal.sar_rho, 2)}</strong> (LR p ={" "}
            {fmtDec(mv2.spasial_kausal.sar_lr_pval, 2)}, AIC OLS {fmtDec(mv2.spasial_kausal.aic_ols, 1)} vs SAR{" "}
            {fmtDec(mv2.spasial_kausal.aic_sar, 1)}).
          </p>
        </div>
        <KausalTab data={data} />
      </section>

      {/* ================================================================ */}
      {/* SEKSI 5: RINGKASAN MILP v2 & SURVIVAL LTFU 6 BULAN               */}
      {/* ================================================================ */}
      <section id="audit-milp_ltfu" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          5. Audit Optimasi MILP v2 (Finite-Pool NNS) &amp; Survival LTFU 6 Bulan (Cox PH)
        </h2>

        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-display text-sm font-bold text-ink">
                  Benchmark 6 Strategi Alokasi (880 Hari-Unit, Rp19,2 M)
                </CardTitle>
                <LabelAsal label="SIMULASI" sumber="Model 2 v2, PuLP MILP" klaimId="K-44" compact />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-auto rounded-2xl border border-line">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-fill text-ink">
                    <tr>
                      <th className="px-2.5 py-2 font-semibold">Strategi</th>
                      <th className="px-2 py-2 font-semibold text-right">Kasus</th>
                      <th className="px-2 py-2 font-semibold text-right">Rp jt/kasus</th>
                      <th className="px-2 py-2 font-semibold text-right">7 Bayes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {mv2.alokasi_milp.perbandingan_strategi.map((s) => (
                      <tr key={s.strategi} className={s.strategi.includes("v2b") ? "bg-sage-soft font-semibold" : ""}>
                        <td className="px-2.5 py-2 text-ink">{s.strategi}</td>
                        <td className="px-2 py-2 text-right font-mono tabular-nums">{fmtDec(s.kasus_ditemukan, 1)}</td>
                        <td className="px-2 py-2 text-right font-mono tabular-nums">{fmtDec(s.biaya_per_kasus_jt, 2)}</td>
                        <td className="px-2 py-2 text-right font-mono tabular-nums">{s.lagging7_terjangkau}/7</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-display text-sm font-bold text-ink">
                  Evaluasi Survival Retensi OAT 6 Bulan (Jateng vs Papua 3T, n=3.000)
                </CardTitle>
                <LabelAsal label="SIMULASI" sumber="Model 4 v2, Cox PH Weibull" klaimId="K-50" compact />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-auto rounded-2xl border border-line">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-fill text-ink">
                    <tr>
                      <th className="px-2.5 py-2 font-semibold">Kohort</th>
                      <th className="px-2 py-2 font-semibold text-right">TSR 6 Bln</th>
                      <th className="px-2 py-2 font-semibold text-right">AUROC</th>
                      <th className="px-2 py-2 font-semibold text-right">Top-30% Tangkap LTFU</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {mv2.ltfu_tsr_tpt_dppm.evaluasi_survival_6bulan.map((e) => (
                      <tr key={e.wilayah} className={e.intervensi_pmo ? "bg-sage-soft/60 font-semibold" : ""}>
                        <td className="px-2.5 py-2 text-ink">{e.wilayah}</td>
                        <td className="px-2 py-2 text-right font-mono tabular-nums font-bold">{fmtDec(e.tsr_tercapai_pct, 1)}%</td>
                        <td className="px-2 py-2 text-right font-mono tabular-nums">{fmtDec(e.auroc_skor_risiko, 3)}</td>
                        <td className="px-2 py-2 text-right font-mono tabular-nums">{fmtDec(e.top30_tangkap_ltfu_pct, 1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SEKSI 6: REGISTER 50 KLAIM                                       */}
      {/* ================================================================ */}
      <section id="audit-klaim" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          6. Register Klaim Terverifikasi ({data.klaim.length} Klaim)
        </h2>
        <KlaimTab data={data} />
      </section>

      {/* ================================================================ */}
      {/* SEKSI 7: TABEL 68 PARAMETER LITERATUR                            */}
      {/* ================================================================ */}
      <section id="audit-parameter" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          7. Tabel Parameter Literatur &amp; Asumsi ({data.parameter.length} Baris)
        </h2>
        <ParameterTab data={data} />
      </section>

      {/* ================================================================ */}
      {/* SEKSI 8: REPRODUKSIBILITAS & UNDUH AUDIT                         */}
      {/* ================================================================ */}
      <section id="audit-unduh" className="space-y-4 scroll-mt-20">
        <h2 className="font-display text-xl font-extrabold text-ink">
          8. Reproduksibilitas &amp; Unduh Berkas Audit
        </h2>
        <UnduhAuditTab data={data} />
      </section>

      <section id="audit-swasta" aria-labelledby="audit-swasta-judul" className="scroll-mt-24 space-y-4">
        <h2 id="audit-swasta-judul" className="font-display text-xl font-bold text-ink">9. Audit faskes swasta dan contoh FHIR</h2>
        <p className="max-w-[75ch] text-sm text-ink-soft">Versi awal modul Lapor. Alur kerja utamanya sekarang ada di Dinkes, Cocokkan, yang mencakup rumah sakit dan puskesmas.</p>
        <LaporModule data={data} />
      </section>

      <section id="audit-segmen" aria-labelledby="audit-segmen-judul" className="scroll-mt-24 space-y-4">
        <h2 id="audit-segmen-judul" className="font-display text-xl font-bold text-ink">10. Segmentasi lama: enam segmen, tipologi, dan LISA penemuan</h2>
        <p className="max-w-[75ch] text-sm text-ink-soft">Disimpan untuk jejak analisis. Peta utama kini memakai empat wajah, karena klasternya lebih tegas (siluet 0,41) dan label "Kaya Tapi Hilang" tidak bertahan saat diuji ulang.</p>
        {geo ? <Peta38 provinsi={data.provinsi} geojson={geo} lapisan={lapisan} tersedia={["match", "tipologi", "lisa"]} selectedProv={prov} onChangeLapisan={setLapisan} onSelectProv={setProv} /> : null}
      </section>

      <section id="audit-prioritas" aria-labelledby="audit-prioritas-judul" className="scroll-mt-24 space-y-4">
        <h2 id="audit-prioritas-judul" className="font-display text-xl font-bold text-ink">11. Peringkat 35 kabupaten/kota Jawa Tengah</h2>
        <PrioritaskanModule data={data} onGoJadwalkan={() => onBackOperasional("dinkes", "jadwalkan")} />
      </section>
    </div>
  );
}
