import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Building2, Code2, FileCheck, Info } from "lucide-react";
import { EChartBox } from "@/components/echart-box";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { PitaSimulasi } from "@/components/pita-simulasi";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TEMU_COLORS } from "@/lib/echarts-tema";
import { fmtDec, fmtInt } from "@/lib/label";
import { fetchFasilitasSwasta } from "@/lib/supabase";
import type { FasilitasSwastaRow, TemuTB } from "@/types/temu";

interface LaporModuleProps {
  data: TemuTB;
}

const BRIDGING_STEPS = [
  { no: "1", judul: "Diagnosis di SIMRS / Klinik", desc: "Dokter mencatat diagnosis TB (ICD-10 A15–A19) & hasil TCM." },
  { no: "2", judul: "Validasi Lokal & Outbox", desc: "Antrean lokal (`antrian_fhir_keluar`) memastikan tidak hilang saat offline." },
  { no: "3", judul: "Pemetaan FHIR R4", desc: "Konversi ke resource `Patient` (IHS), `Observation` (TCM/CXR), `EpisodeOfCare`." },
  { no: "4", judul: "Kirim ke SATUSEHAT", desc: "Pengiriman terenkripsi OAuth2 Kemenkes tanpa duplikasi pencatatan manual." },
  { no: "5", judul: "Sinkron ke SITB", desc: "Kasus terdiagnosis otomatis masuk notifikasi Dinkes & memicu pelacakan OAT." },
];

const MOCK_FHIR: Record<string, object> = {
  Patient: {
    resourceType: "Patient",
    meta: { tag: [{ code: "PROTOTIPE-MOCK", display: "Data Fiktif Demo TEMU-TB" }] },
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
  const [fasilitas, setFasilitas] = useState<FasilitasSwastaRow[]>([]);

  useEffect(() => {
    fetchFasilitasSwasta("3310").then((r) => setFasilitas(r.rows));
  }, []);

  const celahPelaporan = useMemo(
    () => data.triangulasi.filter((t) => t.tipe_celah.startsWith("Celah pelaporan")),
    [data.triangulasi],
  );

  // D-10: Grafik rasio diagnosis SKI ÷ notifikasi 34 provinsi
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
      xAxis: { type: "value", name: "Rasio Dx ÷ Notif" },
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

  const totalDxSwasta = fasilitas.reduce((a, b) => a + b.didiagnosis_2024, 0);
  const totalLapSwasta = fasilitas.reduce((a, b) => a + b.dilaporkan_sitb_2024, 0);

  return (
    <div className="space-y-6">
      {/* D-10: Rasio 34 provinsi + daftar 8 provinsi celah pelaporan */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
                  8 Provinsi Mengalami Celah Pelaporan: Sudah Terdiagnosis, Belum Tercatat di SITB
                </CardTitle>
                <CardDescription className="text-xs text-[#6B484E]">
                  Rasio diagnosis dokter (SKI 2023 EBLUP) ÷ notifikasi proksi 2023 untuk 34 provinsi induk (nasional:{" "}
                  <AngkaBerlabel
                    nilai={`${fmtDec(data.nasional.tambahan.rasio_dx_notif_nasional.v, 2)}×`}
                    label="HASIL HITUNG TIM"
                    sumber="SKI 2023 ÷ notifikasi WHO 2023"
                    seksi="Seksi 16a"
                    klaimId="K-25"
                  />
                  ). Okre = celah pelaporan (rasio ≥ 1,2× &amp; TC &lt; 90%).
                </CardDescription>
              </div>
              <LabelAsal label="HASIL HITUNG TIM" sumber="Triangulasi SKI 2023 & Profil Kesehatan" seksi="Seksi 16a" compact />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <EChartBox
              height={620}
              option={chartOption}
              ariaLabel="Grafik rasio diagnosis SKI dibagi notifikasi resmi untuk 34 provinsi; 8 provinsi berada pada kategori celah pelaporan"
              tableHeaders={["Provinsi", "TC 2022 (%)", "Rasio Dx ÷ Notif", "Tipe Celah"]}
              tableRows={data.triangulasi.map((r) => [
                r.provinsi,
                fmtDec(r.tc_2022, 1),
                fmtDec(r.rasio_dx_notif, 2),
                r.tipe_celah,
              ])}
            />
            <p className="flex items-start gap-1.5 rounded-2xl bg-[#EFE2DD]/70 p-3 text-[11px] text-[#6B484E]">
              <Info className="mt-0.5 size-3.5 shrink-0 text-[#3B1B22]" aria-hidden="true" />
              <span>
                <strong>Catatan kejujuran:</strong> Rasio diagnosis/notifikasi adalah <em>indikator</em> (SKI mengukur
                laporan diri diagnosis dokter ≤ 1 tahun), bukan angka <em>under-reporting</em> resmi.
              </span>
            </p>
          </CardContent>
        </Card>

        {/* Daftar 8 provinsi celah pelaporan */}
        <Card className="lg:col-span-4">
          <CardHeader className="border-b border-[#EFE2DD] pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-[#3B1B22]">
                <FileCheck className="size-4 text-[#C97F2E]" aria-hidden="true" />
                <span>8 Provinsi Celah Pelaporan</span>
              </CardTitle>
              <LabelAsal label="HASIL HITUNG TIM" sumber="Seksi 16a" klaimId="K-26" compact />
            </div>
            <CardDescription className="text-xs text-[#6B484E]">
              Prioritas intervensi: wajib lapor RS/klinik swasta (PPM) dan <em>bridging</em> otomatis ke SITB/SATUSEHAT.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-2.5">
            {celahPelaporan.map((p) => (
              <div
                key={p.provinsi}
                data-angka="true"
                className="flex items-center justify-between rounded-2xl border border-[#C97F2E]/30 bg-[#FBF2E3]/80 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="font-semibold text-[#3B1B22]">{p.provinsi}</div>
                  <div className="text-[11px] text-[#6B484E]">TC 2022: {fmtDec(p.tc_2022, 1)}%</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-bold text-[#7A4610]">{fmtDec(p.rasio_dx_notif, 2)}×</div>
                  <LabelAsal label="HASIL HITUNG TIM" sumber="Seksi 16a" compact />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* D-11: Alur bridging SIMRS/klinik -> SITB + mock FHIR */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-base font-bold text-[#3B1B22]">
                Alur Bridging SIMRS / Klinik Swasta → SATUSEHAT &amp; SITB (Rancangan Pilot)
              </CardTitle>
              <CardDescription className="text-xs text-[#6B484E]">
                Tidak ada koneksi SITB sungguhan di demo ini; payload di bawah adalah contoh kontrak FHIR R4 untuk fase pilot 2027–2028.
              </CardDescription>
            </div>
            <LabelAsal label="PROTOTIPE" sumber="Rancangan adaptor FHIR R4 (dok. 05 §7)" compact />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2.5 sm:grid-cols-5">
            {BRIDGING_STEPS.map((st, idx) => (
              <div key={st.no} className="relative rounded-2xl border border-[#E3D0CA] bg-[#F4E9E5]/65 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#5A3137] font-mono text-[11px] font-bold text-white">
                    {st.no}
                  </span>
                  {idx < BRIDGING_STEPS.length - 1 ? (
                    <ArrowRight className="hidden size-3.5 text-[#964848] sm:block" aria-hidden="true" />
                  ) : null}
                </div>
                <div className="mt-2 font-display font-bold text-[#3B1B22]">{st.judul}</div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#6B484E]">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#5A3137]/40 bg-[#3B1B22] p-4 text-[#FFFDFC] shadow-[0_12px_28px_-12px_rgba(59,27,34,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Code2 className="size-4 text-[#FDB3B6]" aria-hidden="true" />
                <span>Contoh Payload FHIR R4 (Mock)</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {(["Patient", "Observation", "EpisodeOfCare"] as const).map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => setSelectedFhir(res)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      selectedFhir === res ? "bg-[#964848] text-white" : "bg-white/10 text-[#FDB3B6] hover:bg-white/20"
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#F4E9E5]">
              {JSON.stringify(MOCK_FHIR[selectedFhir], null, 2)}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* D-12: Daftar fasilitas swasta sintetis (1 kab demo: Kab. Klaten 3310) */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-[#3B1B22]">
                <Building2 className="size-4 text-[#964848]" aria-hidden="true" />
                <span>Simulasi Status Pelaporan Fasilitas Swasta — Kab. Klaten (30 Faskes Fiktif)</span>
              </CardTitle>
              <CardDescription className="text-xs text-[#6B484E]">
                Ilustrasi dasbor pemantauan PPM kabupaten: dari {fmtInt(totalDxSwasta)} kasus terdiagnosis fiktif,{" "}
                {fmtInt(totalLapSwasta)} ({totalDxSwasta > 0 ? Math.round((100 * totalLapSwasta) / totalDxSwasta) : 0}%)
                tercatat di SITB.
              </CardDescription>
            </div>
            <PitaSimulasi />
          </div>
        </CardHeader>
        <CardContent>
          <div className="max-h-72 overflow-auto overscroll-contain rounded-2xl border border-[#E3D0CA]">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-[#EFE2DD] text-[#3B1B22]">
                <tr>
                  <th className="px-3 py-2 font-semibold">Nama Fasilitas (Sintetis)</th>
                  <th className="px-2.5 py-2 font-semibold">Jenis</th>
                  <th className="px-2.5 py-2 font-semibold text-right">Didiagnosis</th>
                  <th className="px-2.5 py-2 font-semibold text-right">Dilaporkan SITB</th>
                  <th className="px-2.5 py-2 font-semibold text-right">Cakupan Lapor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2DD]">
                {fasilitas.map((f, i) => {
                  const pct = f.didiagnosis_2024 > 0 ? Math.round((100 * f.dilaporkan_sitb_2024) / f.didiagnosis_2024) : 0;
                  return (
                    <tr key={i} className="hover:bg-[#FEF3F3]">
                      <td className="px-3 py-2 font-medium text-[#3B1B22]">{f.nama_sintetis}</td>
                      <td className="px-2.5 py-2 uppercase font-mono text-[11px] text-[#6B484E]">
                        {f.jenis.replace("_", " ")}
                      </td>
                      <td className="px-2.5 py-2 text-right font-mono tabular-nums text-[#3B1B22]">{f.didiagnosis_2024}</td>
                      <td className="px-2.5 py-2 text-right font-mono tabular-nums text-[#3B1B22]">{f.dilaporkan_sitb_2024}</td>
                      <td className="px-2.5 py-2 text-right">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                            pct < 50
                              ? "bg-[#FEF3F3] text-[#84363C] ring-1 ring-[#C94D54]/28"
                              : pct < 80
                                ? "bg-[#FBF2E3] text-[#7A4610] ring-1 ring-[#C97F2E]/30"
                                : "bg-[#EBF5F1] text-[#1D5245] ring-1 ring-[#286B5A]/28"
                          }`}
                        >
                          {pct}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
