import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  RefreshCw,
  Route,
  UserCheck,
} from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { LabelAsal } from "@/components/label-asal";
import { BannerCadangan, PitaSimulasi } from "@/components/pita-simulasi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtInt } from "@/lib/label";
import {
  catatTindakLanjut,
  fetchJadwalOperasional,
  fetchKaskadeDanTertunda,
  type AksiTindakLanjut,
  type ModeLacak,
} from "@/lib/supabase";
import type {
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

const TAHAP_META: Record<KaskadeStep["tahap"], { label: string; color: string }> = {
  disaring: { label: "Disaring", color: TEMU_COLORS.oxblood },
  abnormal: { label: "Abnormal CAD", color: TEMU_COLORS.coral },
  dites_tcm: { label: "Dites TCM", color: TEMU_COLORS.ochre },
  tcm_positif: { label: "TCM+", color: TEMU_COLORS.plum },
  mulai_oat: { label: "Mulai OAT", color: TEMU_COLORS.sage },
  tuntas: { label: "Tuntas", color: TEMU_COLORS.olive },
};

const RISIKO_LABEL: Record<string, string> = {
  kontak_serumah: "Kontak serumah",
  diabetes: "Diabetes",
  lansia: "Lansia",
  perokok: "Perokok",
  umum: "Populasi umum",
};

export function LacakModule({
  data,
  sessionId,
  selectedKab,
  subTab,
  onChangeSubTab,
  onSelectKab,
  onResetSession,
}: LacakModuleProps) {
  const activeKab = useMemo(
    () =>
      data.jateng.find((k) => k.kab_kota === selectedKab) ??
      data.jateng.find((k) => k.kab_kota === "Kab. Klaten") ??
      data.jateng[0],
    [data.jateng, selectedKab],
  );

  const kabByCode = useMemo(() => {
    const m = new Map<string, string>();
    for (const k of data.jateng) m.set(k.kode_bps, k.kab_kota);
    return m;
  }, [data.jateng]);

  const [mode, setMode] = useState<ModeLacak>("cadangan");
  const [loading, setLoading] = useState(true);
  const [kaskade, setKaskade] = useState<KaskadeStep[]>([]);
  const [tertunda, setTertunda] = useState<PesertaTertunda[]>([]);
  const [jadwalDasar, setJadwalDasar] = useState<JadwalDasarRow[]>([]);
  const [jadwalSesi, setJadwalSesi] = useState<JadwalSesiRow[]>([]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [catatan, setCatatan] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string; kuota?: boolean } | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [rKask, rJad] = await Promise.all([
      fetchKaskadeDanTertunda(sessionId, activeKab.kode_bps),
      fetchJadwalOperasional(sessionId),
    ]);
    setMode(rKask.mode === "langsung" && rJad.mode === "langsung" ? "langsung" : "cadangan");
    setKaskade(rKask.kaskade);
    setTertunda(rKask.tertunda);
    setJadwalDasar(rJad.jadwalDasar);
    setJadwalSesi(rJad.jadwalSesi);
    setLoading(false);
  }, [sessionId, activeKab.kode_bps]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const kaskadeOption = useMemo(() => {
    const labels = kaskade.map((k) => TAHAP_META[k.tahap]?.label ?? k.tahap);
    return {
      grid: { top: 24, right: 20, bottom: 32, left: 48 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (items: { dataIndex: number }[]) => {
          const i = items[0]?.dataIndex ?? 0;
          const cur = kaskade[i];
          const prev = i > 0 ? kaskade[i - 1] : null;
          if (!cur) return "";
          const conv = prev && prev.jumlah > 0 ? ` (${Math.round((100 * cur.jumlah) / prev.jumlah)}% dari tahap sebelumnya)` : "";
          return `<strong>${TAHAP_META[cur.tahap].label}</strong><br/>Jumlah: <b>${fmtInt(cur.jumlah)}</b> peserta [SIMULASI]${conv}`;
        },
      },
      xAxis: { type: "category", data: labels, axisLabel: { fontSize: 11 } },
      yAxis: { type: "value", name: "Peserta" },
      series: [
        {
          name: "Peserta sintetis",
          type: "bar",
          barMaxWidth: 48,
          data: kaskade.map((k) => ({
            value: k.jumlah,
            itemStyle: { color: TAHAP_META[k.tahap].color, borderRadius: [6, 6, 0, 0] },
          })),
          label: { show: true, position: "top", fontSize: 11, fontWeight: "bold", color: TEMU_COLORS.oxbloodDeep },
        },
      ],
    };
  }, [kaskade]);

  const handleCatat = async (peserta: PesertaTertunda, aksi: AksiTindakLanjut) => {
    setSubmitting(true);
    setFeedback(null);
    const res = await catatTindakLanjut(sessionId, peserta.peserta_id, aksi, catatan);
    setSubmitting(false);
    if (res.ok) {
      setFeedback({
        ok: true,
        msg: `Tindak lanjut ${peserta.kode} dicatat → status baru: ${res.statusBaru.replace("_", " ")}.`,
      });
      setEditingId(null);
      setCatatan("");
      await loadData();
    } else {
      setFeedback({ ok: false, msg: res.error, kuota: res.kuotaHabis });
    }
  };

  const allowedActionsFor = (status: PesertaTertunda["status"]): { aksi: AksiTindakLanjut; label: string }[] => {
    if (status === "tertunda_tcm") {
      return [
        { aksi: "dihubungi_dahak_diambil", label: "Dihubungi + dahak diambil" },
        { aksi: "tidak_dapat_dihubungi", label: "Tidak dapat dihubungi" },
      ];
    }
    if (status === "abnormal") {
      return [{ aksi: "dihubungi_dahak_diambil", label: "Dihubungi + dahak diambil" }];
    }
    return [{ aksi: "mulai_oat", label: "Mulai terapi OAT" }];
  };

  const jadwalMingguIni = useMemo(() => jadwalDasar.slice(0, 20), [jadwalDasar]);

  return (
    <div className="space-y-5">
      {/* Pita simulasi & banner cadangan */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-[#C97F2E]/35 bg-[#FBF2E3] px-4 py-3 text-xs text-[#7A4610]">
        <div className="flex flex-wrap items-center gap-2">
          <PitaSimulasi />
          <span>
            Data peserta di layar ini fiktif dan dibangkitkan dari parameter simulasi (AUC CAD 0,90; tanpa nama/NIK).
            Perubahan Anda hanya terlihat di perangkat ini dan dihapus otomatis setelah 24 jam.
          </span>
        </div>
      </div>

      {mode === "cadangan" ? <BannerCadangan /> : null}

      {/* Kontrol kab/kota + sub-tab Lacak */}
      <div className="warm-surface flex flex-wrap items-center justify-between gap-3 rounded-[20px] p-3.5 min-w-0">
        <div className="flex w-full sm:w-auto flex-wrap items-center gap-2 min-w-0">
          <label htmlFor="lacak-kab-select" className="text-xs font-semibold text-[#3B1B22]">
            Wilayah kerja (Jateng):
          </label>
          <select
            id="lacak-kab-select"
            value={activeKab.kab_kota}
            onChange={(e) => onSelectKab(e.target.value)}
            className="min-h-[44px] w-full sm:w-auto max-w-full rounded-xl border border-[#967270] bg-[#F4E9E5]/60 px-3 py-2 text-base sm:text-xs font-semibold text-[#3B1B22]"
          >
            {data.jateng.map((k) => (
              <option key={k.kode_bps} value={k.kab_kota}>
                {k.kab_kota} (TC {Math.round(k.tc_mentah)}%)
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["kaskade", "Kaskade & Tertunda", Route],
              ["kader", "Kunjungan Kader", UserCheck],
              ["jadwal", "Jadwal Minggu Ini", Calendar],
            ] as const
          ).map(([id, lbl, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => onChangeSubTab(id)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer ${
                subTab === id
                  ? "bg-[#5A3137] text-white shadow-xs"
                  : "bg-[#EFE2DD] text-[#6B484E] hover:text-[#3B1B22]"
              }`}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              <span>{lbl}</span>
            </button>
          ))}
        </div>
      </div>

      {feedback ? (
        <div
          role="status"
          className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs ${
            feedback.ok
              ? "border-[#286B5A]/35 bg-[#EBF5F1] text-[#1D5245]"
              : "border-[#C94D54]/35 bg-[#FEF3F3] text-[#84363C]"
          }`}
        >
          <span className="flex items-center gap-1.5">
            {feedback.ok ? <CheckCircle2 className="size-4 text-[#286B5A]" /> : null}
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

      {/* SUB-TAB 1: Kaskade 6 Tahap & Daftar Tertunda > 7 Hari */}
      {subTab === "kaskade" ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Card className="min-w-0 overflow-hidden lg:col-span-6">
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
                    Kaskade Skrining → Tuntas OAT ({activeKab.kab_kota})
                  </CardTitle>
                  <CardDescription className="text-xs text-[#6B484E]">
                    Konversi antartahap pada kohort skrining fiktif (acuan 6 Jan 2027).
                  </CardDescription>
                </div>
                <LabelAsal label="SIMULASI" sumber="Kohort sintetis seed 20261219" compact />
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {loading ? (
                <div className="py-12 text-center text-xs text-[#6B484E]">Memuat kaskade...</div>
              ) : (
                <>
                  <EChartBox
                    height={280}
                    option={kaskadeOption}
                    ariaLabel={`Kaskade 6 tahap skrining TB sintetis untuk ${activeKab.kab_kota}`}
                    tableHeaders={["Tahap", "Jumlah peserta"]}
                    tableRows={kaskade.map((k) => [TAHAP_META[k.tahap].label, fmtInt(k.jumlah)])}
                  />
                  {/* Strip persentase konversi antartahap */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center text-[11px]">
                    {kaskade.slice(1).map((step, i) => {
                      const prev = kaskade[i];
                      const pct = prev && prev.jumlah > 0 ? Math.round((100 * step.jumlah) / prev.jumlah) : 0;
                      return (
                        <div key={step.tahap} className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-2">
                          <div className="text-[10px] text-[#6B484E]">
                            {TAHAP_META[prev.tahap].label} → {TAHAP_META[step.tahap].label}
                          </div>
                          <div className="mt-0.5 font-mono text-sm font-bold text-[#3B1B22]">{pct}%</div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* L-6: Daftar peserta tertunda > 7 hari */}
          <Card className="min-w-0 overflow-hidden lg:col-span-6">
            <CardHeader className="border-b border-[#EFE2DD] pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-[#3B1B22]">
                    <Clock className="size-4 text-[#C94D54]" aria-hidden="true" />
                    <span>Peserta Tertunda &gt; 7 Hari ({tertunda.length})</span>
                  </CardTitle>
                  <CardDescription className="text-xs text-[#6B484E]">
                    Diurutkan dari keterlambatan terlama. Tekan &ldquo;Catat&rdquo; untuk merekam tindak lanjut.
                  </CardDescription>
                </div>
                <PitaSimulasi text="SIMULASI · Tanpa PII" />
              </div>
            </CardHeader>
            <CardContent className="pt-3">
              {loading ? (
                <div className="py-10 text-center text-xs text-[#6B484E]">Memuat daftar tertunda...</div>
              ) : tertunda.length === 0 ? (
                <div className="rounded-2xl bg-[#EFE2DD]/70 p-6 text-center text-xs text-[#6B484E]">
                  Belum ada peserta tertunda di kab/kota ini.
                </div>
              ) : (
                <div className="max-h-[420px] space-y-2.5 overflow-y-auto overscroll-contain pr-1">
                  {tertunda.map((p) => {
                    const isEditing = editingId === p.peserta_id;
                    const actions = allowedActionsFor(p.status);
                    return (
                      <div
                        key={p.peserta_id}
                        className="rounded-2xl border border-[#E3D0CA] bg-[#F4E9E5]/60 p-3 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-sm font-bold text-[#3B1B22]">{p.kode}</span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  p.status === "tertunda_oat"
                                    ? "bg-[#F8EAF3] text-[#6B1F4D] ring-1 ring-[#862B62]/25"
                                    : "bg-[#FEF3F3] text-[#84363C] ring-1 ring-[#C94D54]/28"
                                }`}
                              >
                                {p.status === "tertunda_oat" ? "Tertunda OAT" : "Tertunda TCM"}
                              </span>
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#6B484E]">
                              Tertunda <strong className="text-[#3B1B22]">{p.hari_tertunda} hari</strong>
                              {p.kelompok_risiko ? ` · ${RISIKO_LABEL[p.kelompok_risiko] ?? p.kelompok_risiko}` : ""}
                              {p.kelompok_umur ? ` · ${p.kelompok_umur} th` : ""}
                            </div>
                          </div>

                          <Button
                            type="button"
                            size="sm"
                            variant={isEditing ? "secondary" : "default"}
                            className="min-h-[44px] min-w-[84px]"
                            disabled={mode === "cadangan"}
                            onClick={() => setEditingId(isEditing ? null : p.peserta_id)}
                          >
                            <ClipboardCheck className="size-3.5" aria-hidden="true" />
                            <span>{isEditing ? "Batal" : "Catat"}</span>
                          </Button>
                        </div>

                        {isEditing ? (
                          <div className="mt-3 space-y-2 border-t border-[#E3D0CA] pt-3">
                            <input
                              type="text"
                              maxLength={200}
                              value={catatan}
                              onChange={(e) => setCatatan(e.target.value)}
                              placeholder="Catatan singkat kader/petugas (opsional, maks 200 karakter)"
                              className="w-full rounded-xl border border-[#967270] bg-[#FFFDFC] px-3 py-2 text-base sm:text-xs text-[#3B1B22]"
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
      ) : null}

      {/* SUB-TAB 2: L-7 Tampilan Kader Mobile-First */}
      {subTab === "kader" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#3B1B22]">
                Daftar Kunjungan Kader Minggu Ini — {activeKab.kab_kota}
              </h3>
              <p className="text-xs text-[#6B484E]">
                Dirancang untuk layar ponsel (target sentuh ≥ 44 px, satu keputusan per kartu).
              </p>
            </div>
            <PitaSimulasi />
          </div>

          {tertunda.length === 0 ? (
            <div className="warm-surface rounded-[20px] p-8 text-center text-xs text-[#6B484E]">
              Belum ada peserta tertunda di kab/kota ini.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tertunda.slice(0, 12).map((p) => {
                const primaryAct = allowedActionsFor(p.status)[0];
                return (
                  <Card key={p.peserta_id}>
                    <CardContent className="space-y-3 p-4 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-mono text-base font-bold text-[#3B1B22]">{p.kode}</div>
                          <div className="text-[11px] text-[#6B484E]">
                            {p.kelompok_risiko ? RISIKO_LABEL[p.kelompok_risiko] : "Risiko"} · Usia {p.kelompok_umur ?? "—"} th
                          </div>
                        </div>
                        <span className="rounded-full bg-[#FEF3F3] px-2.5 py-1 font-mono text-xs font-bold text-[#84363C] ring-1 ring-[#C94D54]/28">
                          {p.hari_tertunda} hr
                        </span>
                      </div>

                      <div className="rounded-2xl bg-[#F4E9E5]/75 p-2.5 text-[11px] text-[#3B1B22]">
                        <strong>Aksi prioritas:</strong>{" "}
                        {p.status === "tertunda_oat"
                          ? "Pastikan pasien mulai minum OAT hari ini di puskesmas."
                          : "Hubungi peserta untuk pengambilan dahak TCM."}
                      </div>

                      <Button
                        type="button"
                        className="min-h-[48px] w-full text-xs font-semibold"
                        disabled={mode === "cadangan" || submitting}
                        onClick={() => handleCatat(p, primaryAct.aksi)}
                      >
                        <CheckCircle2 className="size-4" aria-hidden="true" />
                        <span>
                          {mode === "cadangan" ? "Nonaktif (mode cadangan)" : primaryAct.label}
                        </span>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      ) : null}

      {/* SUB-TAB 3: L-8 Jadwal Unit Minggu Ini */}
      {subTab === "jadwal" ? (
        <div className="space-y-5">
          {jadwalSesi.length > 0 ? (
            <Card className="border-[#286B5A]/35 bg-[#EBF5F1]/70">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
                    Jadwal Tersimpan dari Dinkes (Sesi Perangkat Ini)
                  </CardTitle>
                  <LabelAsal label="SIMULASI" sumber="Disimpan dari modul Jadwalkan" compact />
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                {jadwalSesi.map((js) => (
                  <div key={js.id} className="rounded-2xl border border-[#E3D0CA] bg-[#FFFDFC] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#6B484E]">
                      <span>
                        Parameter: {js.parameter.unit} unit × {js.parameter.hari} hr · c={js.parameter.c} · ε={js.parameter.eps}
                      </span>
                      <span>{new Date(js.dibuat).toLocaleString("id-ID")}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {js.alokasi.slice(0, 8).map((a) => (
                        <span
                          key={a.kab_kode}
                          className="rounded-full bg-[#EBF5F1] px-2.5 py-1 text-[11px] font-medium text-[#1D5245]"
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
                  <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
                    Jadwal Dasar 4 Unit Rontgen Keliling (Januari 2027)
                  </CardTitle>
                  <CardDescription className="text-xs text-[#6B484E]">
                    80 hari-unit disusun proporsional terhadap hasil optimasi <em>greedy</em> Jawa Tengah.
                  </CardDescription>
                </div>
                <PitaSimulasi />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-auto rounded-2xl border border-[#E3D0CA]">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-[#EFE2DD] text-[#3B1B22]">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Tanggal</th>
                      <th className="px-3 py-2 font-semibold">Unit</th>
                      <th className="px-3 py-2 font-semibold">Kab/Kota Tujuan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE2DD]">
                    {jadwalMingguIni.map((row, idx) => (
                      <tr key={row.id ?? idx} className="hover:bg-[#FEF3F3]">
                        <td className="px-3 py-2 font-mono tabular-nums text-[#3B1B22]">{row.tanggal}</td>
                        <td className="px-3 py-2 font-semibold text-[#84363C]">Unit Keliling {row.unit_id}</td>
                        <td className="px-3 py-2 font-semibold text-[#3B1B22]">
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
