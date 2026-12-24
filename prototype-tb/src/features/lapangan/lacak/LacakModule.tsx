import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HeartPulse,
  RefreshCw,
  Route,
  ShieldPlus,
  UserCheck,
  Users,
} from "lucide-react";
import { BaruTercatat } from "./BaruTercatat";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { BannerCadangan, PitaSimulasi } from "@/components/pita-simulasi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import { getLocalSavedJadwalKey, loadBacaHandoffs, removeBacaHandoff } from "@/lib/sesi";
import {
  catatTindakLanjut,
  fetchJadwalOperasional,
  fetchKaskadeDanTertunda,
  type AksiTindakLanjut,
  type ModeLacak,
} from "@/lib/supabase";
import type {
  HandoffBacaItem,
  JadwalDasarRow,
  JadwalSesiRow,
  KaskadeStep,
  PesertaTertunda,
  TemuTB,
} from "@/types/temu";

interface LacakModuleProps {
  data: TemuTB;
  sessionId: string;
  selectedKab: string;
  subTab: "kaskade" | "kader" | "jadwal";
  onChangeSubTab: (t: "kaskade" | "kader" | "jadwal") => void;
  onSelectKab: (kab: string) => void;
  onResetSession: () => void;
}

const PAPUA_3T_CODE = "9700";

const TAHAP_META: Record<KaskadeStep["tahap"], { label: string; color: string }> = {
  disaring: { label: "Disaring", color: TEMU_COLORS.oxblood },
  abnormal: { label: "Abnormal", color: TEMU_COLORS.coral },
  dites_tcm: { label: "Dites TCM", color: TEMU_COLORS.ochre },
  tcm_positif: { label: "TCM+", color: TEMU_COLORS.plum },
  mulai_oat: { label: "Mulai OAT", color: TEMU_COLORS.sage },
  tuntas: { label: "Tuntas 6 Bln", color: TEMU_COLORS.olive },
};

const RISIKO_LABEL: Record<string, string> = {
  kontak_serumah: "Kontak serumah",
  diabetes: "Diabetes",
  lansia: "Lansia",
  perokok: "Perokok",
  umum: "Populasi umum",
  efek_samping_adr: "Efek samping OAT",
  tanpa_pmo: "Tanpa PMO",
  hiv_positif: "Koinfeksi TB-HIV",
  jarak_3t: "Jarak 3T >1 jam",
};

const STATUS_BADGE: Record<PesertaTertunda["status"], { label: string; cls: string }> = {
  tertunda_tcm: { label: "Tertunda TCM", cls: "bg-wine-soft text-wine-ink ring-1 ring-coral/28" },
  tertunda_oat: { label: "Tertunda OAT", cls: "bg-plum-soft text-plum-ink ring-1 ring-plum/25" },
  risiko_putus_oat: { label: "Risiko Putus OAT", cls: "bg-wine-soft text-wine-ink ring-1 ring-wine/35" },
  kontak_tpt: { label: "Kontak → TPT 3HP", cls: "bg-sage-soft text-sage-ink ring-1 ring-sage/30" },
  abnormal: { label: "Abnormal CAD", cls: "bg-ochre-soft text-ochre-ink ring-1 ring-ochre/30" },
  tcm_positif: { label: "TCM+", cls: "bg-plum-soft text-plum-ink ring-1 ring-plum/25" },
};

function enrichLtfuScore(p: PesertaTertunda): PesertaTertunda {
  if (p.skor_risiko_ltfu != null && p.strata_risiko) return p;
  let score = 28 + Math.min(35, p.hari_tertunda * 1.4);
  if (p.status === "tertunda_oat" || p.status === "risiko_putus_oat") score += 18;
  if (p.kelompok_risiko === "lansia" || p.kelompok_risiko === "diabetes") score += 10;
  if (p.kelompok_risiko === "kontak_serumah") score += 6;
  const clamped = Math.min(96, Math.round(score * 10) / 10);
  const strata: "Tinggi" | "Sedang" | "Rendah" = clamped >= 70 ? "Tinggi" : clamped >= 48 ? "Sedang" : "Rendah";
  return {
    ...p,
    skor_risiko_ltfu: clamped,
    strata_risiko: strata,
  };
}

export function LacakModule({
  data,
  sessionId,
  selectedKab,
  subTab,
  onChangeSubTab,
  onSelectKab,
  onResetSession,
}: LacakModuleProps) {
  const ltfuV2 = data.modeling_v2.ltfu_tsr_tpt_dppm;
  const isPapua3T = selectedKab === PAPUA_3T_CODE || selectedKab.toLowerCase().includes("papua");

  const activeKab = useMemo(
    () =>
      data.jateng.find((k) => k.kab_kota === selectedKab || k.kode_bps === selectedKab) ??
      data.jateng.find((k) => k.kab_kota === "Kab. Klaten") ??
      data.jateng[0],
    [data.jateng, selectedKab],
  );

  const kabByCode = useMemo(() => {
    const m = new Map<string, string>();
    for (const k of data.jateng) m.set(k.kode_bps, k.kab_kota);
    m.set(PAPUA_3T_CODE, "Papua Pegunungan (Simulasi 3T)");
    return m;
  }, [data.jateng]);

  const [mode, setMode] = useState<ModeLacak>("cadangan");
  const [loading, setLoading] = useState(true);
  const [kaskade, setKaskade] = useState<KaskadeStep[]>([]);
  const [tertunda, setTertunda] = useState<PesertaTertunda[]>([]);
  const [handoffs, setHandoffs] = useState<HandoffBacaItem[]>(() => loadBacaHandoffs());
  const [localLoggedIds, setLocalLoggedIds] = useState<Record<string, string>>({});
  const [jadwalDasar, setJadwalDasar] = useState<JadwalDasarRow[]>([]);
  const [jadwalSesi, setJadwalSesi] = useState<JadwalSesiRow[]>([]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [catatan, setCatatan] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string; kuota?: boolean } | null>(null);

  const loadLocalJadwal = (): JadwalSesiRow[] => {
    try {
      const raw = window.localStorage.getItem(getLocalSavedJadwalKey());
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as JadwalSesiRow[]) : [];
    } catch {
      return [];
    }
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setHandoffs(loadBacaHandoffs());
    const localSaved = loadLocalJadwal();

    if (isPapua3T) {
      const rJad = await fetchJadwalOperasional(sessionId);
      setMode(rJad.mode);
      setKaskade(ltfuV2.simulasi_papua_3t.kaskade);
      setTertunda(ltfuV2.simulasi_papua_3t.peserta_prioritas);
      setJadwalDasar(rJad.jadwalDasar);
      setJadwalSesi(rJad.jadwalSesi.length > 0 ? rJad.jadwalSesi : localSaved);
      setLoading(false);
      return;
    }

    const [rKask, rJad] = await Promise.all([
      fetchKaskadeDanTertunda(sessionId, activeKab.kode_bps),
      fetchJadwalOperasional(sessionId),
    ]);
    setMode(rKask.mode === "langsung" && rJad.mode === "langsung" ? "langsung" : "cadangan");
    setKaskade(rKask.kaskade);
    setTertunda(rKask.tertunda.map(enrichLtfuScore));
    setJadwalDasar(rJad.jadwalDasar);
    setJadwalSesi(rJad.jadwalSesi.length > 0 ? rJad.jadwalSesi : localSaved);
    setLoading(false);
  }, [sessionId, activeKab.kode_bps, isPapua3T, ltfuV2.simulasi_papua_3t]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Gabungkan antrean handoff dari modul Baca di puncak daftar
  const activeRegionCode = isPapua3T ? PAPUA_3T_CODE : activeKab.kode_bps;
  const combinedQueue = useMemo<PesertaTertunda[]>(() => {
    const handoffRows: PesertaTertunda[] = handoffs
      .filter((h) => h.kab_kode === activeRegionCode)
      .map((h) => ({
        peserta_id: h.peserta_id,
        kode: h.kode,
        status: h.zona === "langsung_tcm" ? "tertunda_tcm" : "abnormal",
        hari_tertunda: 0,
        kelompok_risiko: h.riwayat_tb ? "riwayat_tb" : h.gejala,
        kelompok_umur: `${h.usia}`,
        skor_cad: h.skor_platt,
        skor_risiko_ltfu: h.zona === "langsung_tcm" ? 74 : 52,
        strata_risiko: h.zona === "langsung_tcm" ? "Tinggi" : "Sedang",
        aksi_prioritas: h.aksi_prioritas,
        sumber_handoff: "baca_cad",
      }));
    return [...handoffRows, ...tertunda].filter((p) => !(p.peserta_id in localLoggedIds));
  }, [handoffs, activeRegionCode, tertunda, localLoggedIds]);

  const activeRegionTitle = isPapua3T ? "Papua Pegunungan (Simulasi 3T)" : activeKab.kab_kota;
  const activeTpt = isPapua3T ? ltfuV2.simulasi_papua_3t.kaskade_tpt_kontak : ltfuV2.kaskade_tpt_jateng_tahun;

  // Kurva Survival Retensi OAT 6 Bulan (Cox PH Weibull Model 4 v2)
  const survPair = useMemo(() => {
    const keyword = isPapua3T ? "Papua" : "Jawa Tengah";
    const base = ltfuV2.evaluasi_survival_6bulan.find((s) => s.wilayah.includes(keyword) && !s.intervensi_pmo);
    const pmo = ltfuV2.evaluasi_survival_6bulan.find((s) => s.wilayah.includes(keyword) && s.intervensi_pmo);
    return { base, pmo };
  }, [ltfuV2.evaluasi_survival_6bulan, isPapua3T]);

  const kmOption = useMemo(() => {
    const base = survPair.base;
    const pmo = survPair.pmo;
    if (!base || !pmo) return {};
    return {
      grid: { top: 28, right: 16, bottom: 28, left: 42 },
      tooltip: { trigger: "axis", valueFormatter: (v: unknown) => `${v}% retensi` },
      legend: { top: 0, right: 0, textStyle: { fontSize: 10 } },
      xAxis: { type: "category", data: base.km_bulanan.map((b) => `Bln ${b.bulan}`) },
      yAxis: { type: "value", min: isPapua3T ? 45 : 75, max: 100, name: "%" },
      series: [
        {
          name: `Baseline (TSR ${base.tsr_tercapai_pct}%)`,
          type: "line",
          smooth: true,
          data: base.km_bulanan.map((b) => b.retensi_pct),
          lineStyle: { width: 2.3, type: "dashed", color: TEMU_COLORS.coral },
          itemStyle: { color: TEMU_COLORS.coral },
        },
        {
          name: `+PMO Terarah (TSR ${pmo.tsr_tercapai_pct}%)`,
          type: "line",
          smooth: true,
          data: pmo.km_bulanan.map((b) => b.retensi_pct),
          lineStyle: { width: 2.6, color: TEMU_COLORS.sage },
          itemStyle: { color: TEMU_COLORS.sage },
        },
      ],
    };
  }, [survPair, isPapua3T]);

  const kaskadeOption = useMemo(() => {
    const labels = kaskade.map((k) => TAHAP_META[k.tahap]?.label ?? k.tahap);
    return {
      grid: { top: 24, right: 16, bottom: 32, left: 44 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (items: { dataIndex: number }[]) => {
          const i = items[0]?.dataIndex ?? 0;
          const cur = kaskade[i];
          const prev = i > 0 ? kaskade[i - 1] : null;
          if (!cur) return "";
          const conv =
            prev && prev.jumlah > 0 ? ` (${Math.round((100 * cur.jumlah) / prev.jumlah)}% dari tahap sebelumnya)` : "";
          return `<strong>${TAHAP_META[cur.tahap].label}</strong><br/>Jumlah: <b>${fmtInt(cur.jumlah)}</b> peserta [SIMULASI]${conv}`;
        },
      },
      xAxis: { type: "category", data: labels, axisLabel: { fontSize: 10.5 } },
      yAxis: { type: "value", name: "Peserta" },
      series: [
        {
          name: "Peserta sintetis",
          type: "bar",
          barMaxWidth: 44,
          data: kaskade.map((k) => ({
            value: k.jumlah,
            itemStyle: { color: TAHAP_META[k.tahap].color, borderRadius: [6, 6, 0, 0] },
          })),
          label: { show: true, position: "top", fontSize: 10.5, fontWeight: "bold", color: TEMU_COLORS.oxbloodDeep },
        },
      ],
    };
  }, [kaskade]);

  const handleCatat = async (peserta: PesertaTertunda, aksi: AksiTindakLanjut) => {
    setSubmitting(true);
    setFeedback(null);

    // Jika peserta berasal dari handoff Baca, Papua 3T, atau mode cadangan -> catat lokal di sesi browser
    if (peserta.sumber_handoff === "baca_cad" || isPapua3T || mode === "cadangan") {
      if (peserta.sumber_handoff === "baca_cad") {
        setHandoffs(removeBacaHandoff(peserta.peserta_id));
      }
      setLocalLoggedIds((prev) => ({ ...prev, [peserta.peserta_id]: aksi }));
      const tptTrigger =
        aksi === "mulai_oat"
          ? " Pemicu otomatis: daftarkan ±4 kontak serumah ke investigasi TPT 3HP."
          : "";
      setFeedback({
        ok: true,
        msg: `Tindak lanjut ${peserta.kode} dicatat di sesi perangkat (${aksi.replace(/_/g, " ")})${tptTrigger}`,
      });
      setEditingId(null);
      setCatatan("");
      setSubmitting(false);
      return;
    }

    const res = await catatTindakLanjut(sessionId, peserta.peserta_id, aksi, catatan);
    setSubmitting(false);
    if (res.ok) {
      const tptTrigger =
        aksi === "mulai_oat"
          ? " Pemicu otomatis: daftarkan ±4 kontak serumah ke investigasi TPT 3HP."
          : "";
      setFeedback({
        ok: true,
        msg: `Tindak lanjut ${peserta.kode} dicatat → status baru: ${res.statusBaru.replace("_", " ")}${tptTrigger}`,
      });
      setEditingId(null);
      setCatatan("");
      await loadData();
    } else {
      setFeedback({ ok: false, msg: res.error, kuota: res.kuotaHabis });
    }
  };

  const allowedActionsFor = (status: PesertaTertunda["status"]): { aksi: AksiTindakLanjut; label: string }[] => {
    if (status === "tertunda_tcm" || status === "abnormal") {
      return [
        { aksi: "dihubungi_dahak_diambil", label: "Dihubungi + dahak diambil" },
        { aksi: "tidak_dapat_dihubungi", label: "Jadwalkan ulang kunjungan" },
      ];
    }
    if (status === "risiko_putus_oat") {
      return [
        { aksi: "mulai_oat", label: "Kunjungan PMO + lanjut OAT" },
        { aksi: "tidak_dapat_dihubungi", label: "Eskalasi Puskesmas" },
      ];
    }
    if (status === "kontak_tpt") {
      return [{ aksi: "mulai_oat", label: "Mulai TPT 3HP (12 minggu)" }];
    }
    return [{ aksi: "mulai_oat", label: "Mulai OAT + picu TPT kontak" }];
  };

  const jadwalMingguIni = useMemo(() => jadwalDasar.slice(0, 20), [jadwalDasar]);

  return (
    <div className="space-y-5">
      {/* Pita simulasi & banner cadangan */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-ochre/35 bg-ochre-soft px-4 py-3 text-xs text-ochre-ink">
        <div className="flex flex-wrap items-center gap-2">
          <PitaSimulasi />
          <span>
            Kohort peserta &amp; skor risiko LTFU di layar ini bersifat fiktif/simulasi (AUC CAD 0,90; aHR literatur RI/Papua;
            tanpa PII). Perubahan dicatat lokal di sesi perangkat.
          </span>
        </div>
      </div>

      {mode === "cadangan" ? <BannerCadangan /> : null}

      <BaruTercatat />

      {/* Kontrol Wilayah (35 Kab Jateng + Switcher Cepat Papua Pegunungan 3T) + sub-tab */}
      <div className="warm-surface flex flex-wrap items-center justify-between gap-3 rounded-[20px] p-3.5 min-w-0">
        <div className="flex w-full sm:w-auto flex-wrap items-center gap-2 min-w-0">
          <label htmlFor="lacak-kab-select" className="text-xs font-semibold text-ink">
            Wilayah:
          </label>
          <select
            id="lacak-kab-select"
            value={isPapua3T ? PAPUA_3T_CODE : activeKab.kab_kota}
            onChange={(e) => onSelectKab(e.target.value)}
            className="min-h-[44px] w-full sm:w-auto max-w-full rounded-xl border border-line-strong bg-panel/60 px-3 py-2 text-base sm:text-xs font-semibold text-ink"
          >
            <optgroup label="Kawasan 3T [SIMULASI] — Segmen E">
              <option value={PAPUA_3T_CODE}>Papua Pegunungan — Simulasi 3T (TC 41%, TSR 56%)</option>
            </optgroup>
            <optgroup label="Jawa Tengah (35 Kab/Kota)">
              {data.jateng.map((k) => (
                <option key={k.kode_bps} value={k.kab_kota}>
                  {k.kab_kota} (TC {Math.round(k.tc_mentah)}%)
                </option>
              ))}
            </optgroup>
          </select>

          <button
            type="button"
            onClick={() => onSelectKab(isPapua3T ? "Kab. Klaten" : PAPUA_3T_CODE)}
            className={`min-h-[40px] rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
              isPapua3T
                ? "bg-primary text-on-fill"
                : "bg-plum-soft text-plum-ink ring-1 ring-plum/30 hover:bg-wine-soft"
            }`}
          >
            {isPapua3T ? "← Kembali ke Kab. Klaten" : "Uji Skenario Papua 3T [SIMULASI]"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["kaskade", "Kaskade, LTFU & TPT", Route],
              ["kader", "Prioritas Kader PMO", UserCheck],
              ["jadwal", "Jadwal Unit", Calendar],
            ] as const
          ).map(([id, lbl, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => onChangeSubTab(id)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer ${
                subTab === id ? "bg-primary text-on-fill shadow-xs" : "bg-fill text-ink-soft hover:text-ink"
              }`}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              <span>{lbl}</span>
            </button>
          ))}
        </div>
      </div>

      {isPapua3T ? (
        <div className="rounded-2xl border border-plum/30 bg-plum-soft/85 px-4 py-3 text-xs text-plum-ink">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display font-bold">
              Skenario Papua Pegunungan 3T (Dua Celah Ekstrem: Penemuan &amp; Retensi OAT)
            </span>
            <LabelAsal label="DATA RESMI" sumber="BPS 2025 (TC 41%, TSR 56%, P0 30,0%, IPM 54,9)" compact />
          </div>
          <p className="mt-1 text-[11.5px]">
            Hambatan jarak geografis (&gt;1 jam), koinfeksi TB-HIV (aOR 2,19), dan efek samping OAT fase intensif membuat
            TSR baseline hanya <strong>55,1%</strong>. Dengan paket ganda PMO lokal + TB-HIV terarah pada Top-30% risiko
            LTFU, TSR proyeksi naik menjadi <strong>67,5%</strong> (+12,4 pp, <code className="font-mono">[SIMULASI]</code>).
          </p>
        </div>
      ) : null}

      {feedback ? (
        <div
          role="status"
          className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs ${
            feedback.ok
              ? "border-sage/35 bg-sage-soft text-sage-ink"
              : "border-coral/35 bg-wine-soft text-wine-ink"
          }`}
        >
          <span className="flex items-center gap-1.5">
            {feedback.ok ? <CheckCircle2 className="size-4 text-sage-ink" /> : null}
            {feedback.msg}
          </span>
          {feedback.kuota ? (
            <Button type="button" size="sm" variant="outline" onClick={onResetSession}>
              <RefreshCw className="size-3.5" />
              <span>Mulai sesi baru</span>
            </Button>
          ) : null}
        </div>
      ) : null}

      {/* SUB-TAB 1: Kaskade 6 Tahap + Kurva Retensi 6 Bln + Antrean LTFU + TPT 3HP */}
      {subTab === "kaskade" ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Kiri: Kaskade 6 Tahap & Kurva Survival 6 Bulan */}
            <div className="space-y-5 min-w-0 lg:col-span-6">
              <Card className="min-w-0 overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <CardTitle className="font-display text-base font-bold text-ink">
                        Kaskade 6 Tahap: Skrining → Tuntas OAT ({activeRegionTitle})
                      </CardTitle>
                      <CardDescription className="text-xs text-ink-soft">
                        {isPapua3T
                          ? `Kohort 1.200 disaring: 8 tuntas baseline → proyeksi ${ltfuV2.simulasi_papua_3t.proyeksi_tuntas_dengan_pmo} tuntas dengan PMO.`
                          : "Konversi lengkap dari skrining aktif hingga penyelesaian OAT 6 bulan."}
                      </CardDescription>
                    </div>
                    <LabelAsal label="SIMULASI" sumber="Kohort sintetis + Model 4 v2" compact />
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {loading ? (
                    <div className="py-12 text-center text-xs text-ink-soft">Memuat kaskade...</div>
                  ) : (
                    <>
                      <EChartBox
                        height={240}
                        option={kaskadeOption}
                        ariaLabel={`Kaskade 6 tahap skrining hingga tuntas OAT untuk ${activeRegionTitle}`}
                        tableHeaders={["Tahap", "Jumlah peserta"]}
                        tableRows={kaskade.map((k) => [TAHAP_META[k.tahap].label, fmtInt(k.jumlah)])}
                      />
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center text-[11px]">
                        {kaskade.slice(1).map((step, i) => {
                          const prev = kaskade[i];
                          const pct = prev && prev.jumlah > 0 ? Math.round((100 * step.jumlah) / prev.jumlah) : 0;
                          return (
                            <div key={step.tahap} className="rounded-2xl border border-line bg-panel/60 p-2">
                              <div className="text-[10px] text-ink-soft">
                                {TAHAP_META[prev.tahap].label} → {TAHAP_META[step.tahap].label}
                              </div>
                              <div className="mt-0.5 font-mono text-sm font-bold text-ink">{pct}%</div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Kurva Retensi OAT 6 Bulan (Cox PH Model 4 v2) */}
              {survPair.base && survPair.pmo ? (
                <Card className="min-w-0 overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <CardTitle className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                          <HeartPulse className="size-4 text-wine-ink" aria-hidden="true" />
                          <span>Kurva Retensi OAT 6 Bulan (Cox PH Weibull, Baseline vs +PMO)</span>
                        </CardTitle>
                        <CardDescription className="text-[11px] text-ink-soft">
                          AUROC skor risiko LTFU ={" "}
                          <AngkaBerlabel
                            nilai={fmtDec(survPair.base.auroc_skor_risiko, 2)}
                            label="SIMULASI"
                            sumber="Model 4 v2 Cox PH (n=3.000 kohort)"
                            klaimId="K-50"
                          />{" "}
                          . Top-30% risiko menangkap <strong>{fmtDec(survPair.base.top30_tangkap_ltfu_pct, 1)}%</strong> kasus putus obat.
                        </CardDescription>
                      </div>
                      <LabelAsal label="SIMULASI" sumber="Model 4 v2 (7 prediktor aHR)" klaimId="K-50" compact />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <EChartBox
                      height={200}
                      option={kmOption}
                      ariaLabel={`Kurva retensi OAT 6 bulan untuk ${activeRegionTitle}`}
                      tableHeaders={["Bulan", "Baseline (%)", "+PMO Terarah (%)"]}
                      tableRows={survPair.base.km_bulanan.map((b, i) => [
                        `Bulan ${b.bulan}`,
                        `${b.retensi_pct}%`,
                        `${survPair.pmo?.km_bulanan[i]?.retensi_pct ?? 0}%`,
                      ])}
                    />
                  </CardContent>
                </Card>
              ) : null}
            </div>

            {/* Kanan: Antrean Prioritas Lintas 4 Status + Skor Risiko LTFU */}
            <Card className="min-w-0 overflow-hidden lg:col-span-6">
              <CardHeader className="border-b border-line pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-ink">
                      <Clock className="size-4 text-wine-ink" aria-hidden="true" />
                      <span>Antrean Prioritas Tindak Lanjut &amp; Risiko LTFU ({combinedQueue.length})</span>
                    </CardTitle>
                    <CardDescription className="text-xs text-ink-soft">
                      Mencakup kiriman langsung dari modul <strong>Baca</strong>, tertunda TCM/OAT, risiko putus OAT 6 bln,
                      dan kontak serumah layak TPT 3HP.
                    </CardDescription>
                  </div>
                  <PitaSimulasi text="SIMULASI, tanpa PII" />
                </div>
              </CardHeader>
              <CardContent className="pt-3">
                {loading ? (
                  <div className="py-10 text-center text-xs text-ink-soft">Memuat antrean prioritas...</div>
                ) : combinedQueue.length === 0 ? (
                  <div className="rounded-2xl bg-fill/70 p-6 text-center text-xs text-ink-soft">
                    Semua peserta prioritas pada sesi ini telah ditindaklanjuti.
                  </div>
                ) : (
                  <div className="max-h-[540px] space-y-2.5 overflow-y-auto overscroll-contain pr-1">
                    {combinedQueue.map((p) => {
                      const isEditing = editingId === p.peserta_id;
                      const actions = allowedActionsFor(p.status);
                      const badge = STATUS_BADGE[p.status] ?? STATUS_BADGE.tertunda_tcm;
                      const strata = p.strata_risiko ?? "Sedang";
                      return (
                        <div
                          key={p.peserta_id}
                          className={`rounded-2xl border p-3 text-xs ${
                            p.sumber_handoff === "baca_cad"
                              ? "border-sage/45 bg-sage-soft/70"
                              : "border-line bg-panel/60"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-mono text-sm font-bold text-ink">{p.kode}</span>
                                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.cls}`}>
                                  {badge.label}
                                </span>
                                {p.sumber_handoff === "baca_cad" ? (
                                  <span className="rounded-full bg-sage px-2 py-0.5 text-[10px] font-bold text-on-fill">
                                    Kiriman dari Baca
                                  </span>
                                ) : null}
                                {p.skor_risiko_ltfu != null ? (
                                  <span
                                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                                      strata === "Tinggi"
                                        ? "bg-primary-hover text-on-fill"
                                        : strata === "Sedang"
                                          ? "bg-ochre-soft text-ochre-ink ring-1 ring-ochre/35"
                                          : "bg-fill text-ink-strong"
                                    }`}
                                  >
                                    LTFU {strata} ({Math.round(p.skor_risiko_ltfu)})
                                  </span>
                                ) : null}
                              </div>
                              <div className="text-[11px] text-ink-soft">
                                {p.hari_tertunda > 0 ? (
                                  <>
                                    Tertunda <strong className="text-ink">{p.hari_tertunda} hari</strong>,{" "}
                                  </>
                                ) : (
                                  <>Baru masuk hari ini, </>
                                )}
                                {p.kelompok_risiko ? `${RISIKO_LABEL[p.kelompok_risiko] ?? p.kelompok_risiko}` : "Risiko"}
                                {p.kelompok_umur ? `, ${p.kelompok_umur} th` : ""}
                              </div>
                              {p.aksi_prioritas ? (
                                <p className="text-[11px] font-medium text-ink">{p.aksi_prioritas}</p>
                              ) : null}
                            </div>

                            <Button
                              type="button"
                              size="sm"
                              variant={isEditing ? "secondary" : "default"}
                              className="min-h-[44px] min-w-[82px] shrink-0"
                              onClick={() => setEditingId(isEditing ? null : p.peserta_id)}
                            >
                              <ClipboardCheck className="size-3.5" aria-hidden="true" />
                              <span>{isEditing ? "Batal" : "Catat"}</span>
                            </Button>
                          </div>

                          {isEditing ? (
                            <div className="mt-3 space-y-2 border-t border-line pt-3">
                              <input
                                type="text"
                                maxLength={200}
                                value={catatan}
                                onChange={(e) => setCatatan(e.target.value)}
                                placeholder="Catatan kunjungan PMO/kader (opsional, maks 200 karakter)"
                                className="w-full rounded-xl border border-line-strong bg-card px-3 py-2 text-base sm:text-xs text-ink"
                              />
                              <div className="flex flex-wrap gap-2">
                                {actions.map((act) => (
                                  <Button
                                    key={act.aksi}
                                    type="button"
                                    size="sm"
                                    variant={act.aksi === "tidak_dapat_dihubungi" ? "outline" : "default"}
                                    className="min-h-[44px]"
                                    disabled={submitting}
                                    onClick={() => handleCatat(p, act.aksi)}
                                  >
                                    {act.label}
                                  </Button>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Panel Kaskade Investigasi Kontak & Pemicu TPT 3HP */}
          <Card className="border-sage/30 bg-card">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-ink">
                    <ShieldPlus className="size-4.5 text-sage-ink" aria-hidden="true" />
                    <span>Pemicu Investigasi Kontak Serumah &amp; Terapi Pencegahan TPT 3HP ({activeTpt.wilayah})</span>
                  </CardTitle>
                  <CardDescription className="text-xs text-ink-soft">
                    Setiap kasus indeks TCM+ otomatis memicu pelacakan 4 kontak serumah: anak &lt;15 tahun ke jalur klinis
                    non-CAD dan dewasa ≥15 tahun ke jalur rontgen CXR; kontak bebas TB aktif diarahkan ke TPT 3HP (12 minggu).
                  </CardDescription>
                </div>
                <LabelAsal label="SIMULASI" sumber="Model 4 v2, Kaskade TPT 3HP" klaimId="K-50" compact />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6 text-xs">
                {[
                  { lbl: "Kasus Indeks TCM+", val: fmtInt(activeTpt.kasus_indeks_tcm_pos), sub: "Pemicu pelacakan" },
                  {
                    lbl: "Total Kontak Serumah",
                    val: fmtInt(activeTpt.total_kontak_serumah),
                    sub: `${fmtInt(activeTpt.kontak_anak_lt15_jalur_klinis)} anak <15, ${fmtInt(activeTpt.kontak_dewasa_ge15_jalur_cxr)} ≥15`,
                  },
                  { lbl: "Kontak Diinvestigasi", val: fmtInt(activeTpt.kontak_diinvestigasi), sub: "80% cakupan lapang" },
                  { lbl: "TB Sekunder Ditemukan", val: fmtInt(activeTpt.tb_aktif_sekunder_ditemukan), sub: "Masuk OAT segera" },
                  { lbl: "Tuntas TPT 3HP", val: fmtInt(activeTpt.tuntas_tpt_3hp), sub: `Dari ${fmtInt(activeTpt.mulai_tpt_3hp)} mulai 3HP` },
                  { lbl: "TB Masa Depan Dicegah", val: `±${fmtDec(activeTpt.estimasi_tb_masa_depan_dicegah, 1)}`, sub: "Proyeksi pencegahan", highlight: true },
                ].map((c) => (
                  <div
                    key={c.lbl}
                    data-angka="true"
                    className={`rounded-2xl border p-3 ${
                      c.highlight ? "border-sage/45 bg-sage-soft" : "border-line bg-panel/55"
                    }`}
                  >
                    <div className="text-[10.5px] font-medium text-ink-soft">{c.lbl}</div>
                    <div className="mt-1 font-mono text-lg font-bold tabular-nums text-ink">{c.val}</div>
                    <div className="mt-0.5 text-[10px] text-ink-soft">{c.sub}</div>
                    <div className="mt-1">
                      <LabelAsal label="SIMULASI" sumber="Model 4 v2" compact />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {/* SUB-TAB 2: Tampilan Kader PMO Mobile-First */}
      {subTab === "kader" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-ink">
                Daftar Kunjungan Kader PMO Prioritas — {activeRegionTitle}
              </h3>
              <p className="text-xs text-ink-soft">
                Diurutkan menurut skor risiko putus obat (LTFU) tertinggi agar 30% kunjungan kader menangkap &gt;54% risiko LTFU.
              </p>
            </div>
            <PitaSimulasi />
          </div>

          {combinedQueue.length === 0 ? (
            <div className="warm-surface rounded-[20px] p-8 text-center text-xs text-ink-soft">
              Belum ada peserta prioritas tersisa di wilayah ini.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[...combinedQueue]
                .sort((a, b) => (b.skor_risiko_ltfu ?? 0) - (a.skor_risiko_ltfu ?? 0))
                .slice(0, 12)
                .map((p) => {
                  const primaryAct = allowedActionsFor(p.status)[0];
                  return (
                    <Card key={p.peserta_id}>
                      <CardContent className="space-y-3 p-4 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-mono text-base font-bold text-ink">{p.kode}</div>
                            <div className="text-[11px] text-ink-soft">
                              {p.kelompok_risiko ? RISIKO_LABEL[p.kelompok_risiko] ?? p.kelompok_risiko : "Risiko"}, Usia{" "}
                              {p.kelompok_umur ?? "—"} th
                            </div>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-1 font-mono text-xs font-bold ${
                              p.strata_risiko === "Tinggi"
                                ? "bg-primary-hover text-on-fill"
                                : "bg-wine-soft text-wine-ink ring-1 ring-coral/28"
                            }`}
                          >
                            LTFU {Math.round(p.skor_risiko_ltfu ?? 50)}
                          </span>
                        </div>

                        <div className="rounded-2xl bg-panel/75 p-2.5 text-[11px] text-ink">
                          <strong>Aksi prioritas:</strong>{" "}
                          {p.aksi_prioritas ??
                            (p.status === "tertunda_oat"
                              ? "Pastikan pasien mulai minum OAT hari ini & jadwalkan PMO."
                              : "Hubungi peserta untuk pengambilan dahak TCM.")}
                        </div>

                        <Button
                          type="button"
                          className="min-h-[48px] w-full text-xs font-semibold"
                          disabled={submitting}
                          onClick={() => handleCatat(p, primaryAct.aksi)}
                        >
                          <CheckCircle2 className="size-4" aria-hidden="true" />
                          <span>{primaryAct.label}</span>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          )}

          {/* Referensi 7 prediktor aHR Cox PH */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                  <Activity className="size-4 text-wine-ink" aria-hidden="true" />
                  <span>7 Prediktor Risiko Putus Obat (aHR Literatur Indonesia &amp; Papua)</span>
                </CardTitle>
                <LabelAsal label="LITERATUR" sumber="Model 4 v2, Cox PH aHR" compact />
              </div>
            </CardHeader>
            <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              {ltfuV2.prediktor_ltfu.map((pr) => (
                <div key={pr.kode} className="rounded-xl border border-line bg-panel/55 p-2.5">
                  <div className="font-semibold text-[11px] text-ink">{pr.nama}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="font-mono font-bold text-wine-ink">aHR {fmtDec(pr.ahr, 2)}×</span>
                    <LabelAsal label={pr.label} sumber={pr.sumber} compact />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      ) : null}

      {/* SUB-TAB 3: Jadwal Unit Minggu Ini */}
      {subTab === "jadwal" ? (
        <div className="space-y-5">
          {jadwalSesi.length > 0 ? (
            <Card className="border-sage/35 bg-sage-soft/70">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-1.5 font-display text-base font-bold text-ink">
                    <Users className="size-4 text-sage-ink" aria-hidden="true" />
                    <span>Jadwal MILP Tersimpan dari Dinkes (Sesi Perangkat Ini)</span>
                  </CardTitle>
                  <LabelAsal label="SIMULASI" sumber="Disimpan dari modul Jadwalkan MILP v2" compact />
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                {jadwalSesi.map((js) => (
                  <div key={js.id} className="rounded-2xl border border-line bg-card p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-soft">
                      <span>
                        {js.parameter.unit} unit × {js.parameter.hari} hr, c={js.parameter.c}
                        {js.parameter.preset_nns ? `, NNS: ${js.parameter.preset_nns}` : ""}
                      </span>
                      <span>{new Date(js.dibuat).toLocaleString("id-ID")}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {js.alokasi.slice(0, 10).map((a) => (
                        <span
                          key={a.kab_kode}
                          className="rounded-full bg-sage-soft px-2.5 py-1 text-[11px] font-medium text-sage-ink"
                        >
                          {a.kab_kota ?? kabByCode.get(a.kab_kode) ?? a.kab_kode}: <strong>{a.hari} hr</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : null}

          <Card>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="font-display text-base font-bold text-ink">
                    Jadwal Dasar 4 Unit Rontgen Keliling (Januari 2027)
                  </CardTitle>
                  <CardDescription className="text-xs text-ink-soft">
                    Simpan jadwal baru dari menu Jadwalkan, peran Dinkes untuk mengganti prioritas unit minggu ini.
                  </CardDescription>
                </div>
                <PitaSimulasi />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-auto rounded-2xl border border-line">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-fill text-ink">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Tanggal</th>
                      <th className="px-3 py-2 font-semibold">Unit</th>
                      <th className="px-3 py-2 font-semibold">Kab/Kota Tujuan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {jadwalMingguIni.map((row, idx) => (
                      <tr key={row.id ?? idx} className="hover:bg-wine-soft">
                        <td className="px-3 py-2 font-mono tabular-nums text-ink">{row.tanggal}</td>
                        <td className="px-3 py-2 font-semibold text-wine-ink">Unit Keliling {row.unit_id}</td>
                        <td className="px-3 py-2 font-semibold text-ink">
                          {kabByCode.get(row.kab_kode) ?? row.kab_kode}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
