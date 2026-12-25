import { useEffect, useState } from "react";
import { FileSearch, Map, Printer, Truck } from "lucide-react";
import { KabupatenTerlayani, KisiTitik } from "@/components/objek";
import { Dok, KepalaPita } from "@/components/panggung";
import { PetaMini } from "@/components/peta-mini";
import { Button } from "@/components/ui/button";
import { CocokkanModule } from "@/features/dinkes/cocokkan/CocokkanModule";
import { JadwalkanModule } from "@/features/dinkes/jadwalkan/JadwalkanModule";
import { PetakanModule } from "@/features/dinkes/petakan/PetakanModule";
import { PASANGAN } from "@/lib/cocokkan";
import { loadIndoGeo } from "@/lib/data";
import jadwal from "@/lib/jadwal.json";
import { fmtDec, fmtInt } from "@/lib/label";
import type { DinkesModul, IndoGeoCollection, PetaLapisan, TemuTB } from "@/types/temu";

interface DinkesViewProps {
  data: TemuTB;
  modul: DinkesModul;
  lapisan: PetaLapisan;
  selectedProv: string;
  onChangeModul: (m: DinkesModul) => void;
  onChangeLapisan: (l: PetaLapisan) => void;
  onSelectProv: (p: string) => void;
  onGoLacak: () => void;
  tur: boolean;
}

const LANGSUNG = PASANGAN.filter((p) => p.hasil === "cocok").length;
const MODULS: { id: DinkesModul; label: string; icon: typeof Map }[] = [
  { id: "petakan", label: "Petakan", icon: Map },
  { id: "cocokkan", label: "Cocokkan", icon: FileSearch },
  { id: "jadwalkan", label: "Jadwalkan", icon: Truck },
];

export default function DinkesView({
  data,
  modul,
  lapisan,
  selectedProv,
  onChangeModul,
  onChangeLapisan,
  onSelectProv,
  onGoLacak,
  tur,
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
  const [atur, , umum] = jadwal.skenario;
  const kepala: Omit<React.ComponentProps<typeof KepalaPita>, "id"> = {
    petakan: {
      kata: "PETAKAN",
      objek: <PetaMini geojson={geojson} provinsi={data.provinsi} />,
      judul: "Di mana celahnya?",
      ket: "Pilih provinsi untuk melihat wajahnya dan langkah pertama yang disarankan.",
      kiri: { nama: "Penemuan nasional 2025", nilai: `${kpi.tc_2025.v}%`, ket: "dari estimasi kasus", label: kpi.tc_2025.label, sumber: kpi.tc_2025.sumber, seksi: kpi.tc_2025.seksi, klaimId: kpi.tc_2025.klaim_id },
      kanan: { nama: "Sudah mencapai 90%", nilai: `${tambahan.provinsi_tc90_2025.v} dari 38`, ket: "provinsi pada 2025", label: tambahan.provinsi_tc90_2025.label, sumber: tambahan.provinsi_tc90_2025.sumber, seksi: tambahan.provinsi_tc90_2025.seksi, klaimId: tambahan.provinsi_tc90_2025.klaim_id },
    },
    jadwalkan: {
      kata: "JADWALKAN",
      objek: <KabupatenTerlayani jumlah={atur.terjangkau} total={jadwal.tertinggal.length} />,
      judul: "Ke mana mobil rontgen dikirim?",
      ket: "Contoh Jawa Tengah. Bandingkan tiga cara membagi 880 hari layanan yang sama.",
      kiri: { nama: "Kapasitas setahun", nilai: `${jadwal.hari} hari`, ket: "4 mobil × 220 hari kerja", label: "ASUMSI", sumber: "Parameter dasar Model 2 v2" },
      kanan: { nama: "Pengaruh sasaran", nilai: `${fmtDec(atur.kasus / umum.kasus)} kali`, ket: `${fmtInt(atur.kasus)} banding ${fmtInt(umum.kasus)} temuan`, label: "SIMULASI", sumber: "Model 2 v2: sasaran berisiko dibanding warga umum, anggaran sama" },
    },
    cocokkan: {
      kata: "COCOKKAN",
      objek: <KisiTitik total={100} isi={LANGSUNG} kolom={20} label={`${LANGSUNG} dari 100 catatan contoh langsung cocok dengan SITB`} />,
      judul: "Siapa yang sudah didiagnosis, tetapi belum tercatat?",
      ket: "Sandingkan catatan faskes dengan SITB, minta faskes melapor, lalu teruskan pasiennya untuk didampingi.",
      kiri: { nama: "Tak dilaporkan, nasional", nilai: "15,6%", ket: "dari kasus terdiagnosis, 2023", label: "DATA RESMI", sumber: "Studi Inventori TBC 2023–2024, Kemenkes, hal. 101. Rentang 13,4–18,2%." },
      kanan: { nama: "Tak dilaporkan, Pandeglang", nilai: "33,9%", ket: "rentang 31,7–36,2%", label: "DATA RESMI", sumber: "Studi Inventori TBC 2023–2024, Kemenkes, hal. 106" },
    },
  }[modul];

  return (
    <div className="space-y-6 pb-12">
      <KepalaPita
        id="judul-modul"
        {...kepala}
        balik={modul === "cocokkan"}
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
            onGoCocokkan={() => onChangeModul("cocokkan")}
            onGoJadwalkan={() => onChangeModul("jadwalkan")}
            onGoLacak={onGoLacak}
          />
        ) : (
          <div className="rounded-[20px] border border-line bg-card p-10 text-center text-xs text-ink-soft">
            Memuat peta 38 provinsi Indonesia...
          </div>
        )
      ) : null}

      {modul === "jadwalkan" ? <JadwalkanModule /> : null}

      {modul === "cocokkan" ? <CocokkanModule tur={tur} onGoLacak={onGoLacak} /> : null}
    </div>
  );
}
