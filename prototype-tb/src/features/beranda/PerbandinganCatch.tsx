import { useState } from "react";
import data from "@/lib/tb-catch.json";
import { fmtDec, fmtInt } from "@/lib/label";
import { LabelAsal } from "@/components/label-asal";

export function PerbandinganCatch() {
  const [min, setMin] = useState(35);
  const { model, kontras, contoh } = data;
  const pilihan = model.filter((row) => row.sasaran === "terarah");
  const hasil = pilihan.find((row) => row.minimum === min)!;
  const dasar = pilihan[0];
  return (
    <section aria-labelledby="catch-title" className="space-y-5">
      <h2 id="catch-title" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Angka penemuan TB sama-sama {kontras.tc_a}% pada 2025</h2>
      <LabelAsal label="HASIL HITUNG TIM" sumber="BPS 2025, 38 provinsi, seluruh pasangan tanpa urutan" seksi="BC02–05" />
      <p>{kontras.a} mencatat keberhasilan pengobatan {kontras.tsr_a}%, sedangkan {kontras.b} {kontras.tsr_b}%.
        Dari {data.sama} pasangan provinsi dengan angka penemuan sama, {data.lebar} berselisih sedikitnya 10 poin persentase
        dalam keberhasilan pengobatan. Dua indikator ini memakai penyebut berbeda.</p>
      <div className="grid gap-4 md:grid-cols-2">
        {contoh.map((row) => (
          <div key={row.provinsi} className="border-t border-line pt-4">
            <h3 className="font-bold">{row.provinsi}, penemuan {row.tc_2025}%</h3>
            <p>{row.provinsi === "Bengkulu" ? "Periksa apakah diagnosis di klinik sudah masuk dalam laporan SITB." : "Uji apakah skrining di luar jam kerja menjangkau lebih banyak pekerja."}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-ink-soft">Dua usulan ini perlu diuji. Perbandingan SKI 2023 dan proksi notifikasi dari 2022 sensitif terhadap penyebut. Studi inventori nasional 2023 memperkirakan 14% kasus baru belum terdiagnosis dan 15,6% kasus terdeteksi belum dilaporkan. Jangan jumlahkan kedua angka. <a className="underline" href="https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2024/featured-topics/the-second-national-tb-inventory-study-in-indonesia">Baca studi WHO</a>.</p>
      <div className="rounded-[18px] bg-panel p-4 sm:p-6">
        <h3 className="mb-2 font-display text-xl font-bold">Berapa hari layanan yang perlu dijamin?</h3>
        <LabelAsal label="SIMULASI" sumber="Model 2, Jateng 2024, batas tetap 140 hari per daerah" seksi="BC11–14" />
        <p className="mt-3 text-sm">Empat mobil rontgen bekerja selama 220 hari. Pilih jatah minimum per kabupaten prioritas. Model membagi ulang 880 hari-unit dengan sasaran terarah dan batas kapasitas tes yang sama.</p>
        <div role="group" aria-label="Jatah minimum per kabupaten prioritas" className="my-4 flex flex-wrap gap-2">
          {pilihan.map((s) => <button key={s.minimum} type="button" aria-pressed={s.minimum === min} onClick={() => setMin(s.minimum)}
            className="min-h-11 rounded-full border border-wine px-4 font-semibold text-ink-strong aria-pressed:bg-primary aria-pressed:text-on-fill">{s.minimum} hari</button>)}
        </div>
        <div aria-live="polite" className="space-y-2">
          <p className="text-xl font-bold">{fmtInt(Math.round(hasil.kasus))} perkiraan temuan, {hasil.prioritas}/7 prioritas, Rp{fmtDec(hasil.juta,2)} juta per temuan</p>
          <p>Dari 35 kabupaten/kota, {hasil.jangkauan} mendapat mobil tambahan. {min === 0 ? "Kabupaten Semarang tidak mendapat alokasi." : "Kabupaten Semarang mendapat " + min + " hari. Estimasi temuan turun " + fmtDec(100*(1-hasil.kasus/dasar.kasus),2) + "% dibanding tanpa jatah minimum."}</p>
          {min === 35 && <p>Pada jatah yang sama, skenario komunitas umum menghasilkan sekitar {fmtInt(Math.round(model[0].kasus))} temuan dengan biaya Rp{fmtDec(model[0].juta,2)} juta per temuan.</p>}
        </div>
        <p className="mt-3 text-sm text-ink-soft">Biaya pemeriksaan diasumsikan tetap. Simulasi di sini memakai batas atas 140 hari untuk setiap pilihan. Modul Jadwalkan juga menyediakan perbandingan lama dengan batas 160 hari tanpa jatah minimum.</p>
      </div>
    </section>
  );
}
