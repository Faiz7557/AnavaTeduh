import { useMemo, useState } from "react";
import { AlertTriangle, ArrowRight, Building2, Code2, FileCheck, Filter, Info, ShieldCheck } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { MetricTile } from "@/components/metric-tile";
import { PitaSimulasi } from "@/components/pita-simulasi";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import type { TemuTB } from "@/types/temu";

interface LaporModuleProps {
  data: TemuTB;
}

const BRIDGING_STEPS = [
  { no: "1", judul: "Diagnosis & Klaim BPJS", desc: "RS swasta, klinik, atau DPM mencatat ICD-10 A15–A19 dan klaim obat OAT." },
  { no: "2", judul: "Rekonsiliasi Otomatis", desc: "Bandingkan jumlah klaim BPJS/distribusi OAT swasta terhadap notifikasi SITB tiap bulan." },
  { no: "3", judul: "Adaptor FHIR R4", desc: "Konversi ke resource `Patient` (IHS), `Observation` (TCM/CXR), `EpisodeOfCare`." },
  { no: "4", judul: "Bridging SATUSEHAT", desc: "Tersinkron ke ekosistem SATUSEHAT & CKG tanpa input ganda petugas klinik." },
  { no: "5", judul: "Rujukan Balik Puskesmas", desc: "Pasien swasta otomatis terhubung ke kader PMO & investigasi kontak Puskesmas." },
];

const MOCK_FHIR: Record<string, object> = {
  Patient: {
    resourceType: "Patient",
    meta: { tag: [{ code: "PROTOTIPE-MOCK", display: "Data Fiktif Demo TB Catch" }] },
    identifier: [{ system: "https://fhir.kemkes.go.id/id/ihs-number", value: "P00000000000-SIMULASI" }],
    gender: "male",
    birthDate: "1978-01-01",
    address: [{ extension: [{ url: "kode-kab-bps", valueCode: "3310" }] }],
  },
  Observation: {
    resourceType: "Observation",
    status: "final",
    category: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/observation-category", code: "laboratory" }] }],
    code: { coding: [{ system: "http://loinc.org", code: "89371-9", display: "MTB complex DNA [Presence] by NAA (TCM)" }] },
    valueCodeableConcept: { coding: [{ system: "http://snomed.info/sct", code: "260373001", display: "Detected (Rifampicin Sensitive)" }] },
    effectiveDateTime: "2027-01-05T09:15:00+07:00",
  },
  EpisodeOfCare: {
    resourceType: "EpisodeOfCare",
    status: "active",
    type: [{ coding: [{ system: "http://terminology.kemkes.go.id/CodeSystem/episodeofcare-type", code: "TB-SO", display: "Tuberkulosis Sensitif Obat" }] }],
    diagnosis: [{ condition: { display: "A15.0 Tuberculosis of lung, confirmed" } }],
    period: { start: "2027-01-06" },
  },
};

export function LaporModule({ data }: LaporModuleProps) {
  const [selectedFhir, setSelectedFhir] = useState<"Patient" | "Observation" | "EpisodeOfCare">("Observation");
  const [filterPrioritas, setFilterPrioritas] = useState<"Semua" | "Kritis" | "Sedang" | "Baik">("Semua");
  const [filterJenis, setFilterJenis] = useState<"Semua" | "rs_swasta" | "klinik" | "dpm">("Semua");
  const [filterSatusehat, setFilterSatusehat] = useState<"Semua" | "belum" | "terhubung">("Semua");

  const dppm = data.modeling_v2.ltfu_tsr_tpt_dppm;
  const faskesAll = dppm.audit_dppm_swasta ?? [];
  const ringkasan = dppm.ringkasan_dppm;

  const filteredFaskes = useMemo(() => {
    return faskesAll.filter((f) => {
      if (filterPrioritas !== "Semua" && f.prioritas_pembinaan !== filterPrioritas) return false;
      if (filterJenis !== "Semua" && f.jenis !== filterJenis) return false;
      if (filterSatusehat === "belum" && f.satusehat_terhubung) return false;
      if (filterSatusehat === "terhubung" && !f.satusehat_terhubung) return false;
      return true;
    });
  }, [faskesAll, filterPrioritas, filterJenis, filterSatusehat]);

  const celahPelaporan = useMemo(
    () => data.triangulasi.filter((t) => t.tipe_celah.startsWith("Celah pelaporan")),
    [data.triangulasi],
  );

  const chartOption = useMemo(() => {
    const sorted = [...data.triangulasi].sort((a, b) => a.rasio_dx_notif - b.rasio_dx_notif);
    return {
      grid: { top: 20, right: 28, bottom: 32, left: 150 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: (items: { dataIndex: number }[]) => {
          const r = sorted[items[0]?.dataIndex ?? 0];
          if (!r) return "";
          return [
            `<strong>${r.provinsi}</strong>`,
            `Rasio Dx SKI ÷ Notif: <b>${fmtDec(r.rasio_dx_notif, 2)}×</b> [HASIL HITUNG TIM]`,
            `TC 2022 Kemenkes: <b>${fmtDec(r.tc_2022, 1)}%</b>`,
            `Kategori: ${r.tipe_celah}`,
          ].join("<br/>");
        },
      },
      xAxis: { type: "value", name: "Rasio survei ÷ proksi laporan (2023)" },
      yAxis: { type: "category", data: sorted.map((r) => r.provinsi), axisLabel: { fontSize: 10.5 } },
      series: [
        {
          name: "Rasio Dx SKI ÷ Notifikasi",
          type: "bar",
          data: sorted.map((r) => ({
            value: r.rasio_dx_notif,
            itemStyle: {
              color: r.tipe_celah.startsWith("Celah pelaporan")
                ? TEMU_COLORS.ochre
                : r.tipe_celah.startsWith("Penemuan memadai")
                  ? TEMU_COLORS.sage
                  : TEMU_COLORS.coral,
              borderRadius: [0, 5, 5, 0],
            },
          })),
          markLine: {
            silent: true,
            symbol: "none",
            data: [{ xAxis: 1.2, lineStyle: { color: TEMU_COLORS.oxbloodDeep, type: "dashed" }, label: { formatter: "Ambang 1,2×" } }],
          },
        },
      ],
    };
  }, [data.triangulasi]);

  const pctTercatat = ringkasan.total_bpjs_oat > 0 ? Math.round((100 * ringkasan.total_sitb) / ringkasan.total_bpjs_oat) : 0;

  return (
    <div className="space-y-6">
      {/* Fokus Baru v2: Audit Rekonsiliasi DPPM Pasca-SATUSEHAT/CKG */}
      <Card className="border-ochre/35">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Building2 className="size-4.5 text-ochre-ink" aria-hidden="true" />
                <span>Audit Rekonsiliasi DPPM Swasta: Klaim BPJS/OAT vs Notifikasi SITB</span>
              </CardTitle>
              <CardDescription className="mt-0.5 text-xs text-ink-soft">
                Meski bridging SATUSEHAT &amp; CKG terus meluas (2025–2026), celah utama tersisa di faskes swasta/klinik/DPM
                adalah selisih antara pasien yang mengklaim OAT/BPJS dengan yang benar-benar terlapor di SITB dan dirujuk balik ke Puskesmas.
              </CardDescription>
            </div>
            <PitaSimulasi />
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* 4 KPI Rekonsiliasi DPPM */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MetricTile
              tone="neutral"
              judul="Klaim BPJS / Distribusi OAT"
              nilai={fmtInt(ringkasan.total_bpjs_oat)}
              rentang={`Dari ${fmtInt(ringkasan.total_dx)} diagnosis di ${ringkasan.total_faskes} faskes swasta`}
              label="SIMULASI"
              sumber="Audit rekonsiliasi DPPM 30 faskes sintetis (Model 4 v2)"
            />
            <MetricTile
              icon={ShieldCheck}
              tone="canopy"
              judul="Tercatat di SITB"
              nilai={fmtInt(ringkasan.total_sitb)}
              rentang={`${pctTercatat}% dari klaim BPJS/OAT`}
              label="SIMULASI"
              sumber="Audit rekonsiliasi DPPM 30 faskes sintetis"
            />
            <MetricTile
              icon={AlertTriangle}
              tone="danger"
              judul="Selisih Rekonsiliasi (Hilang Lapor)"
              nilai={fmtInt(ringkasan.total_selisih_rekon)}
              rentang="Klaim BPJS/OAT yang belum masuk SITB"
              label="SIMULASI"
              sumber="Klaim BPJS/OAT − SITB (Model 4 v2)"
            />
            <MetricTile
              tone="caution"
              judul="Faskes Prioritas Kritis"
              nilai={`${ringkasan.faskes_kritis} / ${ringkasan.total_faskes}`}
              rentang="Butuh pendampingan DPPM & bridging"
              label="SIMULASI"
              sumber="Kriteria cakupan lapor < 50% atau selisih tinggi"
            />
          </div>

          {/* Filter Interaktif DPPM */}
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-panel/65 p-3 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-ink">
              <Filter className="size-3.5 text-wine-ink" aria-hidden="true" />
              Saring ({filteredFaskes.length}/{faskesAll.length}):
            </span>

            <div className="flex flex-wrap items-center gap-1">
              {(["Semua", "Kritis", "Sedang", "Baik"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFilterPrioritas(p)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    filterPrioritas === p ? "bg-primary text-on-fill" : "bg-card text-ink-strong ring-1 ring-line"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: "Semua" as const, lbl: "Semua Jenis" },
                { id: "rs_swasta" as const, lbl: "RS Swasta" },
                { id: "klinik" as const, lbl: "Klinik" },
                { id: "dpm" as const, lbl: "DPM" },
              ].map((j) => (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => setFilterJenis(j.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    filterJenis === j.id ? "bg-primary text-on-fill" : "bg-card text-ink-strong ring-1 ring-line"
                  }`}
                >
                  {j.lbl}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: "Semua" as const, lbl: "SATUSEHAT: Semua" },
                { id: "belum" as const, lbl: "Belum Terhubung" },
                { id: "terhubung" as const, lbl: "Terhubung" },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setFilterSatusehat(s.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    filterSatusehat === s.id ? "bg-sage text-on-fill" : "bg-card text-ink-strong ring-1 ring-line"
                  }`}
                >
                  {s.lbl}
                </button>
              ))}
            </div>
          </div>

          {/* Tabel Rekonsiliasi DPPM Interaktif */}
          <div tabIndex={0} role="region" aria-label="Tabel rekonsiliasi faskes swasta" className="max-h-80 overflow-auto overscroll-contain rounded-2xl border border-line">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-fill text-ink">
                <tr>
                  <th className="px-3 py-2 font-semibold">Fasilitas Swasta (Sintetis)</th>
                  <th className="px-2 py-2 font-semibold">Jenis</th>
                  <th className="px-2 py-2 font-semibold text-right">Dx</th>
                  <th className="px-2 py-2 font-semibold text-right">BPJS/OAT</th>
                  <th className="px-2 py-2 font-semibold text-right">SITB</th>
                  <th className="px-2 py-2 font-semibold text-right">Selisih</th>
                  <th className="px-2 py-2 font-semibold text-right">Rujuk Balik</th>
                  <th className="px-2 py-2 font-semibold">SATUSEHAT</th>
                  <th className="px-2.5 py-2 font-semibold">Prioritas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredFaskes.map((f) => (
                  <tr key={f.id} className="hover:bg-wine-soft">
                    <td className="px-3 py-2 font-medium text-ink">{f.nama_sintetis}</td>
                    <td className="px-2 py-2 font-mono text-[10.5px] uppercase text-ink-soft">
                      {f.jenis.replace("_", " ")}
                    </td>
                    <td className="px-2 py-2 text-right font-mono tabular-nums">{f.didiagnosis_2024}</td>
                    <td className="px-2 py-2 text-right font-mono tabular-nums font-semibold text-ink">
                      {f.klaim_bpjs_oat_2024}
                    </td>
                    <td className="px-2 py-2 text-right font-mono tabular-nums text-sage-ink">{f.dilaporkan_sitb_2024}</td>
                    <td className="px-2 py-2 text-right font-mono tabular-nums font-bold text-wine-ink">
                      +{f.selisih_rekonsiliasi}
                    </td>
                    <td className="px-2 py-2 text-right font-mono tabular-nums text-ink-soft">
                      {f.rujukan_balik_puskesmas_pct}%
                    </td>
                    <td className="px-2 py-2">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          f.satusehat_terhubung
                            ? "bg-sage-soft text-sage-ink"
                            : "bg-fill text-ink-soft"
                        }`}
                      >
                        {f.satusehat_terhubung ? "Terhubung" : "Belum"}
                      </span>
                    </td>
                    <td className="px-2.5 py-2">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          f.prioritas_pembinaan === "Kritis"
                            ? "bg-wine-soft text-wine-ink ring-1 ring-coral/28"
                            : f.prioritas_pembinaan === "Sedang"
                              ? "bg-ochre-soft text-ochre-ink ring-1 ring-ochre/30"
                              : "bg-sage-soft text-sage-ink ring-1 ring-sage/28"
                        }`}
                      >
                        {f.prioritas_pembinaan}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* D-10: Rasio 34 provinsi induk + daftar 8 provinsi celah pelaporan */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-base font-bold text-ink">
                  8 Provinsi Induk Mengalami Celah Pelaporan: Terdiagnosis Dokter, Belum Tercatat di SITB
                </CardTitle>
                <CardDescription className="text-xs text-ink-soft">
                  Rasio diagnosis dokter (SKI 2023 EBLUP) ÷ notifikasi proksi 2023 pada 34 provinsi induk (nasional:{" "}
                  <AngkaBerlabel
                    nilai={`${fmtDec(data.nasional.tambahan.rasio_dx_notif_nasional.v, 2)}×`}
                    label="HASIL HITUNG TIM"
                    sumber="SKI 2023 ÷ notifikasi WHO 2023"
                    seksi="Seksi 16a"
                    klaimId="K-25"
                  />
                  ). Provinsi DOB Papua 2022 dipisahkan dari rasio induk ini.
                </CardDescription>
              </div>
              <LabelAsal label="HASIL HITUNG TIM" sumber="Triangulasi SKI 2023 & Profil Kesehatan" seksi="Seksi 16a" compact />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <EChartBox
              height={580}
              option={chartOption}
              ariaLabel="Grafik rasio diagnosis SKI dibagi notifikasi resmi untuk 34 provinsi induk"
              tableHeaders={["Provinsi", "TC 2022 (%)", "Rasio survei ÷ proksi laporan (2023)", "Tipe Celah"]}
              tableRows={data.triangulasi.map((r) => [
                r.provinsi,
                fmtDec(r.tc_2022, 1),
                fmtDec(r.rasio_dx_notif, 2),
                r.tipe_celah,
              ])}
            />
            <p className="flex items-start gap-1.5 rounded-2xl bg-fill/70 p-3 text-[11px] text-ink-soft">
              <Info className="mt-0.5 size-3.5 shrink-0 text-ink" aria-hidden="true" />
              <span>
                <strong>Catatan kejujuran:</strong> Rasio diagnosis/notifikasi adalah <em>indikator</em> (SKI mengukur
                laporan diri diagnosis dokter ≤ 1 tahun), bukan angka <em>under-reporting</em> resmi Kemenkes.
              </span>
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader className="border-b border-line pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <FileCheck className="size-4 text-ochre-ink" aria-hidden="true" />
                <span>8 Provinsi Celah Pelaporan</span>
              </CardTitle>
              <LabelAsal label="HASIL HITUNG TIM" sumber="Seksi 16a" klaimId="K-26" compact />
            </div>
            <CardDescription className="text-xs text-ink-soft">
              Prioritas: audit rekonsiliasi klaim BPJS/OAT swasta, wajib lapor DPPM, dan sinkronisasi SATUSEHAT–SITB.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-2.5">
            {celahPelaporan.map((p) => (
              <div
                key={p.provinsi}
                data-angka="true"
                className="flex items-center justify-between rounded-2xl border border-ochre/30 bg-ochre-soft/80 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="font-semibold text-ink">{p.provinsi}</div>
                  <div className="text-[11px] text-ink-soft">TC 2022: {fmtDec(p.tc_2022, 1)}%</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-bold text-ochre-ink">{fmtDec(p.rasio_dx_notif, 2)}×</div>
                  <LabelAsal label="HASIL HITUNG TIM" sumber="Seksi 16a" compact />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* D-11: Alur bridging & mock FHIR */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-ink">
                Alur Rekonsiliasi &amp; Bridging SIMRS / Klinik Swasta → SATUSEHAT &amp; SITB (Rancangan Pilot)
              </CardTitle>
              <CardDescription className="text-xs text-ink-soft">
                Tidak ada koneksi SITB sungguhan di demo ini; payload di bawah adalah contoh kontrak FHIR R4 untuk fase pilot 2027–2028.
              </CardDescription>
            </div>
            <LabelAsal label="PROTOTIPE" sumber="Rancangan adaptor FHIR R4 (dok. 05 §7)" compact />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2.5 sm:grid-cols-5">
            {BRIDGING_STEPS.map((st, idx) => (
              <div key={st.no} className="relative rounded-2xl border border-line bg-panel/65 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary font-mono text-[11px] font-bold text-on-fill">
                    {st.no}
                  </span>
                  {idx < BRIDGING_STEPS.length - 1 ? (
                    <ArrowRight className="hidden size-3.5 text-wine-ink sm:block" aria-hidden="true" />
                  ) : null}
                </div>
                <div className="mt-2 font-display font-bold text-ink">{st.judul}</div>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-ink/40 bg-primary p-4 text-on-fill shadow-kartu">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Code2 className="size-4 text-on-fill" aria-hidden="true" />
                <span>Contoh Payload FHIR R4 (Mock)</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {(["Patient", "Observation", "EpisodeOfCare"] as const).map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => setSelectedFhir(res)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      selectedFhir === res ? "bg-primary text-on-fill" : "bg-on-fill/10 text-on-fill hover:bg-on-fill/20"
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-on-fill">
              {JSON.stringify(MOCK_FHIR[selectedFhir], null, 2)}
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
