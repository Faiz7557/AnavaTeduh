import { lazy, Suspense, useMemo } from "react";
import data from "@/lib/tb-catch.json";
import { LabelAsal } from "@/components/label-asal";
import { Panggung } from "@/components/panggung";
import { opsiLereng } from "./grafik";

const LazyEChartBox = lazy(() => import("@/components/echart-box").then((m) => ({ default: m.EChartBox })));

const { kontras, contoh } = data;

export function PerbandinganCatch() {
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
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{row.provinsi === "Bengkulu" ? "Periksa apakah diagnosis di faskes sudah masuk SITB." : "Uji apakah skrining di luar jam kerja menjangkau lebih banyak pekerja."}</p>
          </div>
        ))}
        <p className="text-sm leading-relaxed text-ink-soft lg:col-span-6">Penemuan dan keberhasilan pengobatan memakai penyebut berbeda. Dua usulan ini perlu diuji. Perbandingan SKI 2023 dan proksi notifikasi dari 2022 sensitif terhadap penyebut. Angka 14 dan 13 dari 100 boleh dijumlahkan karena penyebutnya sudah disamakan: 15,6% kasus terdeteksi yang tak dilaporkan setara 13,4% dari semua kasus. <a className="underline" href="https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2024/featured-topics/the-second-national-tb-inventory-study-in-indonesia">Baca studi WHO</a>.</p>
      </div>
    </>
  );
}
