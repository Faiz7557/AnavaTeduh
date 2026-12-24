import { PerbandinganCatch } from "./PerbandinganCatch";
import { lazy, Suspense, useMemo } from "react";
import { ArrowRight, FileSearch, Info } from "lucide-react";
import { HeroCatch } from "./HeroCatch";
import { jalurTarget, opsiJalan } from "./grafik";
import { AngkaBerlabel } from "@/components/label-asal";
import { MetricTile } from "@/components/metric-tile";
import { Button } from "@/components/ui/button";
import { SeratusOrang } from "@/components/objek";
import { Panggung, Raksasa } from "@/components/panggung";
import { fmtDec, fmtInt } from "@/lib/label";
import type { PeranId, TemuTB } from "@/types/temu";

const LazyEChartBox = lazy(() =>
  import("@/components/echart-box").then((m) => ({ default: m.EChartBox })),
);

interface BerandaViewProps {
  data: TemuTB;
  onSelectPeran: (peran: PeranId, modul?: string) => void;
  onOpenTentangData: () => void;
  onStartTour: () => void;
}

const CATCH_STEPS = [
  { judul: "Petakan", sub: "Empat wajah, 38 provinsi", desc: "Kenali wajah tiap provinsi dan langkah pertama yang disarankan.", peran: "dinkes" as PeranId, modul: "petakan" },
  { judul: "Cocokkan", sub: "Untuk yang sudah didiagnosis, tetapi belum tercatat", desc: "Sandingkan catatan rumah sakit, klinik, dan lab dengan SITB. Minta faskes melaporkan yang tertinggal.", peran: "dinkes" as PeranId, modul: "cocokkan" },
  { judul: "Cari", sub: "Untuk yang belum pernah diperiksa", desc: "Kirim mobil rontgen ke warga berisiko, dengan jatah minimum untuk kabupaten tertinggal.", peran: "dinkes" as PeranId, modul: "jadwalkan" },
  { judul: "Kawal", sub: "Sampai obat terakhir", desc: "Tunjuk pendamping, pantau enam bulan pengobatan, dan periksa kontak serumah.", peran: "lapangan" as PeranId, modul: "lacak" },
];

const PERAN: { kata: string; judul: string; ket: string; modul: string; tombol: string; peran: PeranId; tujuan: string }[] = [
  {
    kata: "DINKES",
    judul: "Pengambil keputusan",
    ket: "Siapa yang sudah didiagnosis tetapi belum tercatat, dan ke mana mobil rontgen harus dikirim?",
    modul: "Petakan, Cocokkan, Prioritaskan, Jadwalkan",
    tombol: "Masuk ke Dinkes",
    peran: "dinkes",
    tujuan: "petakan",
  },
  {
    kata: "LAPANGAN",
    judul: "Puskesmas dan kader",
    ket: "Siapa yang harus dites TCM hari ini tanpa membuat lab jebol, siapa yang berisiko putus OAT 6 bulan, dan siapa kontak serumah yang layak TPT 3HP?",
    modul: "Baca dan Lacak",
    tombol: "Masuk ke Lapangan",
    peran: "lapangan",
    tujuan: "baca",
  },
];

export function BerandaView({
  data,
  onSelectPeran,
  onOpenTentangData,
  onStartTour,
}: BerandaViewProps) {
  const { kpi, tambahan, who_seri, proyeksi } = data.nasional;
  const projInc = proyeksi.find((p) => p.indikator === "Insidensi");
  const mv2 = data.modeling_v2;

  const who = useMemo(() => who_seri.filter((w) => w.tahun >= 2015), [who_seri]);
  const opsi2030 = useMemo(() => (projInc ? opsiJalan(who, projInc) : null), [who, projInc]);
  const barisJalan = useMemo(() => {
    if (!projInc) return [];
    const target = jalurTarget(who[who.length - 1].inc_100k, projInc.laju_dibutuhkan, projInc.tahun.length);
    return [
      ...who.map((w) => [w.tahun, w.inc_100k, "Estimasi WHO [DATA RESMI]"]),
      ...projInc.tahun.map((t, i) => [t, projInc.fc[i], `Proyeksi tren [SIMULASI], jalur target ${target[i]}`]),
    ];
  }, [who, projInc]);

  return (
    <div className="pb-20">
      <HeroCatch onSelectPeran={onSelectPeran} />

      <Panggung
        id="proporsi-heading"
        kata="73 DARI 100"
        objek={<SeratusOrang belum={14} tak={13} />}
        judul="Yang hilang lewat dua lubang"
        ket="Dari 100 orang yang sakit TB, 73 tercatat. Sekitar separuh dari yang hilang sudah pernah bertemu dokter."
        kiri={{ nama: "Belum terdiagnosis", nilai: "14 orang", ket: "belum pernah diperiksa. Rentang 7–20", label: "DATA RESMI", sumber: "Studi Inventori TBC 2023–2024, Kemenkes: 13,8% (7,2–20,3%)" }}
        kanan={{ nama: "Tak dilaporkan", nilai: "13 orang", ket: "sudah didiagnosis, tidak tercatat", label: "HASIL HITUNG TIM", sumber: "Studi Inventori TBC 2023–2024: 15,6% dari kasus terdeteksi (13,4–18,2%), dikalikan 86,2% agar penyebutnya sama" }}
        dok={<Button size="lg" onClick={() => onSelectPeran("dinkes", "cocokkan")}><span>Buka meja Cocokkan</span><ArrowRight className="size-4" aria-hidden="true" /></Button>}
      />

      {/* B-2: angka nasional yang belum tampil di panggung */}
      <section aria-labelledby="kpi-nasional-heading" className="py-14 sm:py-16">
        <h2 id="kpi-nasional-heading" className="text-2xl font-semibold tracking-[-0.02em] sm:text-[2rem]">
          Potret nasional TB Indonesia
        </h2>
        <p className="mt-1.5 text-sm text-ink-soft">
          Data WHO tahun 2024 dan BPS tahun 2025. Register model v2 memuat {data.klaim.length} klaim dan {data.parameter.length} parameter.
        </p>
        <div className="mt-7 grid gap-x-8 gap-y-9 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile
            large
            polos
            judul="Selisih estimasi dan notifikasi 2024"
            nilai={fmtInt(kpi.celah_2024.v)}
            rentang={`${fmtInt(kpi.celah_2024.lo ?? 0)} – ${fmtInt(kpi.celah_2024.hi ?? 0)}`}
            keterangan={`Tercatat ${fmtInt(kpi.notifikasi_2024.v)} dari estimasi ${fmtInt(kpi.estimasi_2024.v)}. Data rutin WHO, tahunnya berbeda dari Studi Inventori 2023.`}
            label={kpi.celah_2024.label}
            sumber={kpi.celah_2024.sumber}
            seksi={kpi.celah_2024.seksi}
            klaimId={kpi.celah_2024.klaim_id}
          />
          <MetricTile
            large
            polos
            judul="Treatment Coverage (TC) 2025"
            nilai={`${kpi.tc_2025.v}%`}
            rentang={`Hanya ${tambahan.provinsi_tc90_2025.v}/38 provinsi ≥ 90%`}
            keterangan="Terendah: Papua Pegunungan (TC 41%, TSR 56%). Kep. Riau IPM 80,5 namun TC 50%."
            label={kpi.tc_2025.label}
            sumber={kpi.tc_2025.sumber}
            seksi={kpi.tc_2025.seksi}
            klaimId={kpi.tc_2025.klaim_id}
          />
          <MetricTile
            large
            polos
            judul="Keberhasilan pengobatan (TSR) 2025"
            nilai={`${tambahan.tsr_2025.v}%`}
            keterangan="Memakai penyebut yang berbeda dari TC, jadi keduanya tidak boleh dikalikan."
            label={tambahan.tsr_2025.label}
            sumber={tambahan.tsr_2025.sumber}
            seksi={tambahan.tsr_2025.seksi}
            klaimId={tambahan.tsr_2025.klaim_id}
          />
          <MetricTile
            large
            polos
            judul="Kematian TB 2024"
            nilai={fmtInt(kpi.kematian_2024.v)}
            rentang={`${fmtInt(kpi.kematian_2024.lo ?? 0)} – ${fmtInt(kpi.kematian_2024.hi ?? 0)}`}
            keterangan="Menutup celah TSR 90% menyelamatkan +194 ribu jiwa ekstra hingga 2035."
            label={kpi.kematian_2024.label}
            sumber={kpi.kematian_2024.sumber}
            seksi={kpi.kematian_2024.seksi}
            klaimId={kpi.kematian_2024.klaim_id}
          />
        </div>
      </section>

      <PerbandinganCatch />

      {/* B-4: Jalan ke 2030 */}
      <Panggung
        id="jalan-2030-heading"
        kata="2030"
        objek={
          <div className="panggung-grafik">
            {opsi2030 ? (
              <Suspense fallback={null}>
                <LazyEChartBox
                  height="100%"
                  className="h-full"
                  tanpaTombolTabel
                  option={opsi2030}
                  ariaLabel="Insidensi TB per 100.000 penduduk: 382 pada 2024, menuju 365 pada 2030 bila tren berlanjut, dibanding target 65"
                />
              </Suspense>
            ) : null}
          </div>
        }
        judul="Menemukan saja tidak cukup"
        ket={`Tren sekarang menuju ${fmtInt(tambahan.insidensi_2030_proj.v)} kasus per 100.000 penduduk. Targetnya 65.`}
        kiri={{ nama: "Yang dibutuhkan", nilai: `${fmtDec(tambahan.laju_dibutuhkan_insidensi.v, 1).replace("-", "−")}%`, ket: "per tahun, 2024 sampai 2030", label: tambahan.laju_dibutuhkan_insidensi.label, sumber: tambahan.laju_dibutuhkan_insidensi.sumber, seksi: "Seksi 15", klaimId: "K-22" }}
        kanan={{ nama: "Yang terjadi", nilai: `+${fmtDec(tambahan.laju_historis_insidensi.v, 1)}%`, ket: "per tahun, 2015 sampai 2024", label: tambahan.laju_historis_insidensi.label, sumber: tambahan.laju_historis_insidensi.sumber, seksi: "Seksi 15", klaimId: "K-37" }}
      />
      <div className="grid gap-x-12 gap-y-4 py-12 text-sm leading-relaxed text-ink-soft lg:grid-cols-12">
        <p className="lg:col-span-7">
          Tren historis memproyeksikan insidensi 2030{" "}
          <AngkaBerlabel nilai={`${fmtInt(tambahan.insidensi_2030_proj.v)}/100k`} label={tambahan.insidensi_2030_proj.label} sumber={tambahan.insidensi_2030_proj.sumber} seksi="Seksi 15" klaimId="K-21" />
          . Model transmisi v2 (prevalensi laten{" "}
          <AngkaBerlabel nilai={`${fmtDec(mv2.transmisi.meta.kalibrasi_2024.prevalensi_laten_pct, 0)}%`} label="SIMULASI" sumber="Model 1 v2 kalibrasi Houben & Dodd 2016" klaimId="K-40" />
          ) menunjukkan paket terpadu CDR 90%, TSR 90%, TPT 3HP, dan kendali DM serta rokok memperkirakan selisih hingga{" "}
          <AngkaBerlabel nilai="883 rb kematian" label="SIMULASI" sumber="Model 1 v2 Skenario S4 (2025–2035)" klaimId="K-42" /> (2025–2035).
        </p>
        <div className="space-y-3 lg:col-span-5">
          <p>
            Keterpencilan berkorelasi lebih kuat dengan TSR (ρ = {fmtDec(mv2.spasial_kausal.korelasi_tsr_keterpencilan_spearman, 2)}) dibanding TC (ρ ={" "}
            {fmtDec(mv2.spasial_kausal.korelasi_tc_keterpencilan_spearman, 2)}). Target 65 mengacu pada Perpres 67/2021.
          </p>
          <details>
            <summary className="w-fit cursor-pointer font-semibold text-wine-ink underline-offset-4 hover:underline">Lihat tabel data 2015–2030</summary>
            <table className="mt-3 w-full text-left text-[13px] tabular-nums">
              <thead><tr><th scope="col" className="pb-1.5 font-semibold text-ink">Tahun</th><th scope="col" className="pb-1.5 font-semibold text-ink">Per 100.000</th><th scope="col" className="pb-1.5 font-semibold text-ink">Keterangan</th></tr></thead>
              <tbody className="divide-y divide-line">{barisJalan.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="py-1.5 pr-3">{c}</td>)}</tr>)}</tbody>
            </table>
          </details>
        </div>
      </div>

      {/* B-3: Dua Peran Operasional Utama (Dinkes & Lapangan) */}
      <section aria-labelledby="pilih-peran-heading" className="layar-penuh border-y border-line">
        <h2 id="pilih-peran-heading" className="sr-only">Pilih peran, tanpa login</h2>
        <div className="mx-auto grid max-w-[1520px] md:grid-cols-2 md:divide-x md:divide-line max-md:divide-y max-md:divide-line">
          {PERAN.map((p) => (
            <div key={p.kata} className="flex min-h-[340px] flex-col items-start justify-end gap-3 overflow-hidden px-4 py-8 sm:min-h-[400px] sm:px-10 sm:py-10">
              <Raksasa kata={p.kata} className="mb-auto [--lebar:min(86vw,560px)] [--tinggi:11rem] md:[--lebar:min(41vw,600px)]" />
              <h3 className="mt-8 text-xl font-semibold sm:text-2xl">{p.judul}</h3>
              <p className="max-w-[52ch] text-sm leading-relaxed text-ink-soft">{p.ket}</p>
              <p className="text-sm text-ink-strong">{p.modul}</p>
              <div className="mt-1 flex flex-wrap gap-2">
                <Button size="lg" variant={p.peran === "dinkes" ? "default" : "outline"} onClick={() => onSelectPeran(p.peran, p.tujuan)}>
                  <span>{p.tombol}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                {p.peran === "lapangan" ? (
                  <Button size="lg" variant="ghost" onClick={onStartTour}>
                    Tur 2 menit
                  </Button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Alur TB Catch */}
      <section aria-labelledby="temu-stepper-heading" className="py-16">
        <h2 id="temu-stepper-heading" className="text-2xl font-semibold tracking-[-0.02em] sm:text-[2rem]">
          Alur kerja TB Catch
        </h2>
        <div className="mt-5 divide-y divide-line border-y border-line">
          {CATCH_STEPS.map((st) => (
            <button
              key={st.judul}
              type="button"
              onClick={() => onSelectPeran(st.peran, st.modul)}
              className="group grid w-full cursor-pointer items-center gap-1.5 py-4 text-left lg:grid-cols-12 lg:gap-6"
            >
              <span className="font-display text-[clamp(2.4rem,6vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-ink-strong group-hover:text-wine-ink lg:col-span-6">{st.judul}</span>
              <span className="text-sm leading-relaxed text-ink-soft lg:col-span-5"><strong className="block font-semibold text-ink">{st.sub}</strong>{st.desc}</span>
              <ArrowRight className="hidden size-6 justify-self-end text-ink-soft group-hover:text-wine-ink lg:block" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* B-5: Panel Lampiran & Audit Data + Batasan Jujur */}
      <section
        aria-labelledby="tentang-data-ringkas"
        className="warm-surface rounded-[22px] p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 id="tentang-data-ringkas" className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <Info className="size-4 text-wine-ink" aria-hidden="true" />
              <span>Lampiran Ilmiah, Audit Data &amp; Batasan Jujur</span>
            </h2>
            <p className="max-w-3xl text-xs leading-relaxed text-ink-soft">
              Angka fitur Cocokkan dan empat wajah berasal dari Studi Inventori TBC 2023 dan analisis poster. Angka lain terkunci di{" "}
              <code className="font-mono text-ink">CLAIMS_REGISTER_TB.md</code> ({data.klaim.length} klaim &amp;{" "}
              {data.parameter.length} parameter terverifikasi otomatis). Validasi eksternal 3 negara (n=576), bukti{" "}
              <em>shortcut learning</em>, model transmisi v2, CEA, korelasi geografis, dan manifes{" "}
              <code className="font-mono text-ink">REPRO_TB_V2.json</code> dikonsolidasikan dalam satu halaman
              audit terbuka.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onOpenTentangData}>
              Baca sumber &amp; larangan klaim
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => onSelectPeran("audit", "validasi")}>
              <FileSearch className="size-3.5 text-wine-ink" aria-hidden="true" />
              <span>Buka Lampiran &amp; Audit Data</span>
            </Button>
          </div>
        </div>
        <div className="mt-5 flex flex-col items-center gap-2 pt-3 border-t border-line">
          <p className="font-mono text-[10.5px] text-ink-soft">
            TB Catch v{data.meta.versi}, KIS ANAVA #21 UGM. Model paru: HuBMAP HRA v1.4, CC BY 4.0, dimodifikasi.
          </p>
        </div>
      </section>
    </div>
  );
}
