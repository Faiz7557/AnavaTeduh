import type { HasilAlokasi } from "@/lib/alokasi";

export interface ParameterBiaya {
  cxr_per_orang: number;
  cad_per_bacaan: number;
  tcm_per_tes: number;
  tes_per_disaring: number;
}

export interface RingkasanBiaya {
  biaya_skrining_cad: number;
  biaya_tcm: number;
  total_biaya: number;
  per_kasus_optimal: number;
  per_kasus_proporsional: number;
  per_kasus_rata: number;
  penghematan_per_kasus: number;
}

/**
 * Biaya program (TRD §5.1 & Seksi 19):
 *   D*c*(cxr_per_orang + cad_per_bacaan) + D*c*tes_per_disaring*tcm_per_tes
 */
export function hitungBiayaProgram(hasil: HasilAlokasi, biaya: ParameterBiaya): RingkasanBiaya {
  const nscr = hasil.total_disaring;
  const biayaSkriningCad = nscr * (biaya.cxr_per_orang + biaya.cad_per_bacaan);
  const biayaTcm = nscr * biaya.tes_per_disaring * biaya.tcm_per_tes;
  const totalBiaya = biayaSkriningCad + biayaTcm;

  const perOpt = hasil.optimal.kasus > 0 ? totalBiaya / hasil.optimal.kasus : 0;
  const perProp = hasil.proporsional.kasus > 0 ? totalBiaya / hasil.proporsional.kasus : 0;
  const perRata = hasil.rata.kasus > 0 ? totalBiaya / hasil.rata.kasus : 0;

  return {
    biaya_skrining_cad: biayaSkriningCad,
    biaya_tcm: biayaTcm,
    total_biaya: totalBiaya,
    per_kasus_optimal: perOpt,
    per_kasus_proporsional: perProp,
    per_kasus_rata: perRata,
    penghematan_per_kasus: Math.max(0, perProp - perOpt),
  };
}
