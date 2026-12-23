import { lazy, Suspense, useMemo, useState } from "react";
import data from "@/lib/tb-catch.json";
import { LabelAsal } from "@/components/label-asal";
import { KabupatenTerlayani } from "@/components/objek";
import { Dok, Panggung } from "@/components/panggung";
import { fmtDec, fmtInt } from "@/lib/label";
import { opsiLereng } from "./grafik";

const LazyEChartBox = lazy(() => import("@/components/echart-box").then((m) => ({ default: m.EChartBox })));

const { model, kontras, contoh } = data;
const pilihan = model.filter((row) => row.sasaran === "terarah");
const dasar = pilihan[0];

export function PerbandinganCatch() {
  const [min, setMin] = useState(35);
  const hasil = pilihan.find((row) => row.minimum === min)!;
  const lereng = useMemo(() => opsiLereng(kontras), []);
  return (
    <>
      <Panggung
        id="catch-title"
        kata={`${kontras.tc_a}%`}
        objek={
          <div className="panggung-grafik">
            <Suspense fallback={null}>
              <LazyEChartBox
                height="100%"
                className="h-full"
                tanpaTombolTabel
                option={lereng}
                ariaLabel={`Penemuan TB sama-sama ${kontras.tc_a}%. Keberhasilan pengobatan ${kontras.a} ${kontras.tsr_a}%, ${kontras.b} ${kontras.tsr_b}%.`}
              />
            </Suspense>
          </div>
        }
        judul="Penemuan sama, hasil terbelah"
        ket={
          <span data-angka="true">
            Dari {data.sama} pasangan provinsi dengan angka penemuan sama, {data.lebar} berselisih sedikitnya 10 poin persentase dalam keberhasilan pengobatan.{" "}
            <LabelAsal label="HASIL HITUNG TIM" sumber="BPS 2025, 38 provinsi, seluruh pasangan tanpa urutan" seksi="BC02–05" compact />
          </span>
        }
        kiri={{ nama: kontras.a, nilai: `${kontras.tsr_a}%`, ket: "keberhasilan pengobatan 2025", label: "DATA RESMI", sumber: "BPS 2025. Penemuan dan keberhasilan memakai penyebut berbeda.", seksi: "BC03" }}
        kanan={{ nama: kontras.b, nilai: `${kontras.tsr_b}%`, ket: "keberhasilan pengobatan 2025", label: "DATA RESMI", sumber: "BPS 2025. Penemuan dan keberhasilan memakai penyebut berbeda.", seksi: "BC03" }}
      />
      <div className="grid gap-x-12 gap-y-6 py-12 lg:grid-cols-12">
        {contoh.map((row) => (
          <div key={row.provinsi} className="lg:col-span-3">
            <h3 className="font-semibold">{row.provinsi}, penemuan {row.tc_2025}%</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{row.provinsi === "Bengkulu" ? "Periksa apakah diagnosis di klinik sudah masuk dalam laporan SITB." : "Uji apakah skrining di luar jam kerja menjangkau lebih banyak pekerja."}</p>
          </div>
        ))}
        <p className="text-sm leading-relaxed text-ink-soft lg:col-span-6">Penemuan dan keberhasilan pengobatan memakai penyebut berbeda. Dua usulan ini perlu diuji. Perbandingan SKI 2023 dan proksi notifikasi dari 2022 sensitif terhadap penyebut. Studi inventori nasional 2023 memperkirakan 14% kasus baru belum terdiagnosis dan 15,6% kasus terdeteksi belum dilaporkan. Jangan jumlahkan kedua angka. <a className="underline" href="https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2024/featured-topics/the-second-national-tb-inventory-study-in-indonesia">Baca studi WHO</a>.</p>
      </div>

      <Panggung
        id="hari-title"
        kata={`${min} HARI`}
        em={3.6}
        objek={<KabupatenTerlayani jumlah={hasil.prioritas} isi={min ? String(min) : "0"} ket />}
        judul="Berapa hari layanan yang perlu dijamin?"
        ket="Pilih jatah minimum per kabupaten prioritas. Model membagi ulang 880 hari-unit dengan sasaran terarah."
        kiri={{ nama: "Perkiraan temuan", nilai: fmtInt(Math.round(hasil.kasus)), ket: `${hasil.prioritas} dari 7 prioritas mendapat mobil`, label: "SIMULASI", sumber: "Model 2, Jateng 2024, batas tetap 140 hari per daerah", seksi: "BC11–14" }}
        kanan={{ nama: "Biaya per temuan", nilai: `Rp${fmtDec(hasil.juta, 2)} jt`, ket: "4 mobil, 220 hari kerja", label: "SIMULASI", sumber: "Model 2, Jateng 2024, batas tetap 140 hari per daerah", seksi: "BC11–14" }}
        dok={<Dok label="Jatah minimum per kabupaten prioritas" pilihan={pilihan.map((s) => ({ id: s.minimum, nama: `${s.minimum} hari` }))} aktif={min} onPilih={setMin} />}
      />
      <div className="grid gap-x-12 gap-y-3 py-12 text-sm leading-relaxed text-ink-soft lg:grid-cols-2">
        <p aria-live="polite">
          Dari 35 kabupaten/kota, {hasil.jangkauan} mendapat mobil tambahan. {min === 0 ? "Kabupaten Semarang tidak mendapat alokasi." : `Kabupaten Semarang mendapat ${min} hari. Estimasi temuan turun ${fmtDec(100 * (1 - hasil.kasus / dasar.kasus), 2)}% dibanding tanpa jatah minimum.`}
          {min === 35 ? ` Pada jatah yang sama, skenario komunitas umum menghasilkan sekitar ${fmtInt(Math.round(model[0].kasus))} temuan dengan biaya Rp${fmtDec(model[0].juta, 2)} juta per temuan.` : ""}
        </p>
        <p>Biaya pemeriksaan diasumsikan tetap. Simulasi di sini memakai batas atas 140 hari untuk setiap pilihan. Modul Jadwalkan juga menyediakan perbandingan lama dengan batas 160 hari tanpa jatah minimum.</p>
      </div>
    </>
  );
}
