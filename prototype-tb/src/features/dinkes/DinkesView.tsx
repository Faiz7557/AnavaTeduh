import { useEffect, useState } from "react";
import { FileCheck, ListOrdered, Map, Printer, Truck } from "lucide-react";
import { KabupatenTerlayani, KisiTitik } from "@/components/objek";
import { Dok, KepalaPita } from "@/components/panggung";
import { PetaMini } from "@/components/peta-mini";
import { Button } from "@/components/ui/button";
import { JadwalkanModule } from "@/features/dinkes/jadwalkan/JadwalkanModule";
import { LaporModule } from "@/features/dinkes/lapor/LaporModule";
import { PetakanModule } from "@/features/dinkes/petakan/PetakanModule";
import { PrioritaskanModule } from "@/features/dinkes/prioritaskan/PrioritaskanModule";
import type { ParameterAlokasi } from "@/lib/alokasi";
import { loadIndoGeo } from "@/lib/data";
import { fmtDec, fmtInt } from "@/lib/label";
import type { DinkesModul, IndoGeoCollection, PetaLapisan, TemuTB } from "@/types/temu";

interface DinkesViewProps {
  data: TemuTB;
  sessionId: string;
  modul: DinkesModul;
  lapisan: PetaLapisan;
  selectedProv: string;
  selectedKab: string;
  alokasiParams: ParameterAlokasi;
  onChangeModul: (m: DinkesModul) => void;
  onChangeLapisan: (l: PetaLapisan) => void;
  onSelectProv: (p: string) => void;
  onSelectKab: (k: string) => void;
  onParamsChange: (p: ParameterAlokasi) => void;
  onGoLapanganJadwal: () => void;
  onGoLacakPapua: () => void;
}

const MODULS: { id: DinkesModul; label: string; icon: typeof Map }[] = [
  { id: "petakan", label: "Petakan", icon: Map },
  { id: "prioritaskan", label: "Prioritaskan", icon: ListOrdered },
  { id: "jadwalkan", label: "Jadwalkan", icon: Truck },
  { id: "lapor", label: "Lapor", icon: FileCheck },
];

export default function DinkesView({
  data,
  sessionId,
  modul,
  lapisan,
  selectedProv,
  selectedKab,
  alokasiParams,
  onChangeModul,
  onChangeLapisan,
  onSelectProv,
  onSelectKab,
  onParamsChange,
  onGoLapanganJadwal,
  onGoLacakPapua,
}: DinkesViewProps) {
  const [geojson, setGeojson] = useState<IndoGeoCollection | null>(null);
  const [geoErr, setGeoErr] = useState<string | null>(null);

  useEffect(() => {
    if (modul !== "petakan" || geojson) return;
    loadIndoGeo()
      .then(setGeojson)
      .catch((e) => setGeoErr(e instanceof Error ? e.message : "Gagal memuat peta."));
  }, [modul, geojson]);

  const { kpi, tambahan } = data.nasional;
  const milp = data.modeling_v2.alokasi_milp;
  const dppm = data.modeling_v2.ltfu_tsr_tpt_dppm.ringkasan_dppm;
  const tertinggal = data.jateng.filter((k) => k.p_tc_lt70 >= 0.9).length;
  const kepala: Omit<React.ComponentProps<typeof KepalaPita>, "id"> = {
    petakan: {
      kata: "PETAKAN",
      objek: <PetaMini geojson={geojson} provinsi={data.provinsi} />,
      judul: "Di mana celahnya?",
      ket: "Pilih provinsi di peta untuk melihat jenis celah dan paket intervensi yang sesuai.",
      kiri: { nama: "Penemuan nasional 2025", nilai: `${kpi.tc_2025.v}%`, ket: "dari estimasi kasus", label: kpi.tc_2025.label, sumber: kpi.tc_2025.sumber, seksi: kpi.tc_2025.seksi, klaimId: kpi.tc_2025.klaim_id },
      kanan: { nama: "Sudah mencapai 90%", nilai: `${tambahan.provinsi_tc90_2025.v} dari 38`, ket: "provinsi pada 2025", label: tambahan.provinsi_tc90_2025.label, sumber: tambahan.provinsi_tc90_2025.sumber, seksi: tambahan.provinsi_tc90_2025.seksi, klaimId: tambahan.provinsi_tc90_2025.klaim_id },
    },
    prioritaskan: {
      kata: "PRIORITASKAN",
      objek: <KisiTitik total={35} isi={tertinggal} kolom={9} label={`${tertinggal} dari 35 kabupaten/kota Jawa Tengah nyata tertinggal`} />,
      judul: "Daerah mana yang didahulukan?",
      ket: "Peringkat Jawa Tengah setelah variasi acak dan rujukan lintas batas diperhitungkan.",
      kiri: { nama: "Nyata tertinggal", nilai: `${tertinggal} dari 35`, ket: "peluang penemuan di bawah 70% ≥ 0,9", label: "HASIL HITUNG TIM", sumber: "Posterior Bayes, 35 kabupaten/kota Jawa Tengah", seksi: "Seksi 16b" },
      kanan: { nama: "Kota dengan surplus rujukan", nilai: "6 kota", ket: "dikoreksi ke kabupaten tetangga", label: "SIMULASI", sumber: "Model gravitasi lintas batas, Model 2 v2", klaimId: "K-43" },
    },
    jadwalkan: {
      kata: "JADWALKAN",
      objek: <KabupatenTerlayani jumlah={7} ket />,
      judul: "Ke mana mobil rontgen dikirim?",
      ket: "Atur armada, sasaran, dan jatah minimum. Hasilnya bisa langsung dikirim ke tim lapangan.",
      kiri: { nama: "Kapasitas setahun", nilai: fmtInt(milp.total_hari_unit), ket: "hari-unit, 4 mobil × 220 hari", label: "ASUMSI", sumber: "Parameter dasar Model 2 v2" },
      kanan: { nama: "Sasaran skrining", nilai: fmtInt(milp.total_disaring), ket: "orang per tahun", label: "SIMULASI", sumber: "Model 2 v2, 150 orang per hari", klaimId: "K-44" },
    },
    lapor: {
      kata: "LAPOR",
      objek: <KisiTitik total={dppm.total_faskes} isi={dppm.faskes_kritis} kolom={10} label={`${dppm.faskes_kritis} dari ${dppm.total_faskes} faskes swasta contoh perlu pendampingan`} />,
      judul: "Siapa yang belum melapor?",
      ket: "Cocokkan klaim obat dengan notifikasi SITB untuk menemukan kasus yang diobati tetapi belum tercatat.",
      kiri: { nama: "Perlu pendampingan", nilai: `${dppm.faskes_kritis} dari ${dppm.total_faskes}`, ket: "faskes swasta sintetis", label: "SIMULASI", sumber: "Audit rekonsiliasi DPPM 30 faskes sintetis (Model 4 v2)" },
      kanan: { nama: "Diagnosis dibanding laporan", nilai: `${fmtDec(tambahan.rasio_dx_notif_nasional.v, 2)}×`, ket: "rasio nasional 2023", label: tambahan.rasio_dx_notif_nasional.label, sumber: tambahan.rasio_dx_notif_nasional.sumber, seksi: tambahan.rasio_dx_notif_nasional.seksi, klaimId: tambahan.rasio_dx_notif_nasional.klaim_id },
    },
  }[modul];

  return (
    <div className="space-y-6 pb-12">
      <KepalaPita
        id="judul-modul"
        {...kepala}
        balik={modul === "prioritaskan" || modul === "lapor"}
        dok={
          <>
            <Dok
              navigasi
              label="Modul peran Dinkes"
              pilihan={MODULS.map(({ id, label, icon: Icon }) => ({ id, nama: label, ikon: <Icon className="size-4" aria-hidden="true" /> }))}
              aktif={modul}
              onPilih={onChangeModul}
            />
            <Button type="button" variant="outline" className="no-print" onClick={() => window.print()}>
              <Printer className="size-4 text-wine-ink" aria-hidden="true" />
              <span>Ringkasan kebijakan (PDF)</span>
            </Button>
          </>
        }
      />

      {modul === "petakan" ? (
        geoErr ? (
          <div className="rounded-2xl border border-coral/35 bg-wine-soft p-4 text-xs text-wine-ink">
            {geoErr}
          </div>
        ) : geojson ? (
          <PetakanModule
            data={data}
            geojson={geojson}
            lapisan={lapisan}
            selectedProv={selectedProv}
            onChangeLapisan={onChangeLapisan}
            onSelectProv={onSelectProv}
            onGoPrioritaskan={() => onChangeModul("prioritaskan")}
            onGoLapor={() => onChangeModul("lapor")}
            onGoLacakPapua={onGoLacakPapua}
          />
        ) : (
          <div className="rounded-[20px] border border-line bg-card p-10 text-center text-xs text-ink-soft">
            Memuat peta 38 provinsi Indonesia...
          </div>
        )
      ) : null}

      {modul === "prioritaskan" ? (
        <PrioritaskanModule
          data={data}
          selectedKab={selectedKab}
          onSelectKab={onSelectKab}
          onGoJadwalkan={() => onChangeModul("jadwalkan")}
        />
      ) : null}

      {modul === "jadwalkan" ? (
        <JadwalkanModule
          data={data}
          sessionId={sessionId}
          initialParams={alokasiParams}
          onParamsChange={onParamsChange}
          onGoLapanganJadwal={onGoLapanganJadwal}
        />
      ) : null}

      {modul === "lapor" ? <LaporModule data={data} /> : null}
    </div>
  );
}
