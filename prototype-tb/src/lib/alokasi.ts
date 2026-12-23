import type { KabKotaTB } from "@/types/temu";

export interface ParameterAlokasi {
  unit: number; // 1..8
  hari: number; // 100..240
  c: number; // 80..250 orang/hari
  eps: number; // 3..20 faktor pengayaan (v1 greedy parity)
}

export type PresetNnsId = "milp_v2b" | "kontak_dm" | "industri_padat" | "komunitas_umum";

export interface ParameterAlokasiV2 {
  unit: number; // 1..8
  hari: number; // 100..240
  c: number; // 80..250 orang/hari
  preset: PresetNnsId;
  koreksiLintasBatas: boolean;
  ekuitas7Bayes: boolean;
  batasTcm: boolean;
  hanyaSoloRaya?: boolean;
}

export interface PresetNnsSpec {
  id: PresetNnsId;
  nama: string;
  ringkas: string;
  porsi: { kontak: number; dm: number; industri: number; umum: number };
  sumber: string;
}

export const PRESET_NNS_LIST: PresetNnsSpec[] = [
  {
    id: "milp_v2b",
    nama: "Optimal NNS (Kontak + DM + Walk-in)",
    ringkas: "22% Kontak, 58% DM/Prolanis, 20% Komunitas (default MILP v2b)",
    porsi: { kontak: 0.224, dm: 0.576, industri: 0.0, umum: 0.2 },
    sumber: "Model 2 v2 (PuLP MILP, Fox 2013 + WHO RR DM + Zero TB)",
  },
  {
    id: "kontak_dm",
    nama: "Intensif Kontak Serumah & DM",
    ringkas: "35% Kontak, 45% DM/Prolanis, 20% Komunitas",
    porsi: { kontak: 0.35, dm: 0.45, industri: 0.0, umum: 0.2 },
    sumber: "Batas operasional investigasi kontak WHO & Prolanis BPJS",
  },
  {
    id: "industri_padat",
    nama: "Kawasan Industri, Lapas & Pesantren",
    ringkas: "15% Kontak, 25% DM, 40% Industri/Lapas, 20% Komunitas",
    porsi: { kontak: 0.15, dm: 0.25, industri: 0.4, umum: 0.2 },
    sumber: "Permenaker 13/2022 + ACF klaster padat",
  },
  {
    id: "komunitas_umum",
    nama: "Komunitas Umum (Tanpa Target NNS)",
    ringkas: "100% Skrining Komunitas Umum (NNS ≈ 157)",
    porsi: { kontak: 0.0, dm: 0.0, industri: 0.0, umum: 1.0 },
    sumber: "Zero TB Yogyakarta (0,86% prevalensi skrining komunitas)",
  },
];

export interface BarisAlokasiKab {
  kode_bps: string;
  kab_kota: string;
  hilang: number;
  penduduk: number;
  tc_mentah: number;
  hari_optimal: number;
  kasus_optimal: number;
  hari_proporsional: number;
  kasus_proporsional: number;
  hari_rata: number;
  kasus_rata: number;
}

export interface HasilAlokasi {
  total_hari_unit: number;
  total_disaring: number;
  total_hilang_jateng: number;
  optimal: { kasus: number; porsi_hilang: number; kab_menerima: number };
  proporsional: { kasus: number; porsi_hilang: number };
  rata: { kasus: number; porsi_hilang: number };
  rasio_opt_vs_prop: number;
  tambahan_persen_vs_prop: number;
  per_kab: BarisAlokasiKab[];
}

export interface BarisAlokasiV2 {
  kode_bps: string;
  kab_kota: string;
  kawasan?: string;
  tc_aktif: number;
  hilang_aktif: number;
  p_tc_lt70: number;
  batas_hari_tcm: number;
  kapasitas_tcm_acf_hari: number;
  hari: number;
  kasus: number;
  hari_prop_umum: number;
  kasus_prop_umum: number;
  orang_kontak: number;
  orang_dm: number;
  orang_industri: number;
  orang_umum: number;
  tcm_harian_estimasi: number;
  melebihi_kapasitas_tcm: boolean;
}

export interface HasilAlokasiV2 {
  mode_eksak_milp_v2b: boolean;
  total_hari_unit: number;
  total_disaring: number;
  total_hilang_aktif: number;
  kasus_terpilih: number;
  kasus_prop_umum: number;
  kasus_komunitas_tanpa_nns: number;
  rasio_vs_prop_umum: number;
  uplift_nns_x: number;
  kab_menerima: number;
  lagging7_terjangkau: number;
  maks_hari_1kab: number;
  komposisi_pct: { kontak: number; dm: number; industri: number; umum: number };
  per_kab: BarisAlokasiV2[];
}

interface HeapNode {
  gain: number;
  idx: number;
}

class MaxHeap {
  private items: HeapNode[] = [];

  push(node: HeapNode): void {
    this.items.push(node);
    this.bubbleUp(this.items.length - 1);
  }

  pop(): HeapNode {
    const top = this.items[0];
    const last = this.items.pop()!;
    if (this.items.length > 0) {
      this.items[0] = last;
      this.sinkDown(0);
    }
    return top;
  }

  private isHigher(a: HeapNode, b: HeapNode): boolean {
    if (a.gain !== b.gain) return a.gain > b.gain;
    return a.idx < b.idx; // tie-break deterministik sama dengan heapq Python (min (-gain, idx))
  }

  private bubbleUp(i: number): void {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!this.isHigher(this.items[i], this.items[parent])) break;
      const tmp = this.items[i];
      this.items[i] = this.items[parent];
      this.items[parent] = tmp;
      i = parent;
    }
  }

  private sinkDown(i: number): void {
    const n = this.items.length;
    while (true) {
      let best = i;
      const left = (i << 1) + 1;
      const right = left + 1;
      if (left < n && this.isHigher(this.items[left], this.items[best])) best = left;
      if (right < n && this.isHigher(this.items[right], this.items[best])) best = right;
      if (best === i) break;
      const tmp = this.items[i];
      this.items[i] = this.items[best];
      this.items[best] = tmp;
      i = best;
    }
  }
}

/**
 * Kasus ditemukan di kab k setelah d hari-unit (Seksi 11 notebook / TRD §5.1):
 *   F_k(d) = M_k * (1 - exp(-c * eps * d / N_k))
 */
export function kasusDitemukanKab(hilang: number, penduduk: number, d: number, c: number, eps: number): number {
  if (hilang <= 0 || penduduk <= 0 || d <= 0) return 0;
  return hilang * (1 - Math.exp((-c * eps * d) / penduduk));
}

/**
 * Optimasi greedy max-heap pada manfaat marjinal per hari-unit (v1 — dipertahankan untuk uji paritas).
 */
export function hitungAlokasi(jateng: KabKotaTB[], params: ParameterAlokasi): HasilAlokasi {
  const n = jateng.length;
  const totalHari = Math.max(0, Math.round(params.unit * params.hari));
  const { c, eps } = params;

  const hilangArr = jateng.map((k) => Math.max(0, k.estimasi - k.penemuan));
  const popArr = jateng.map((k) => k.penduduk);
  const totalPop = popArr.reduce((acc, v) => acc + v, 0);
  const totalHilang = hilangArr.reduce((acc, v) => acc + v, 0);

  const dOpt = new Array<number>(n).fill(0);
  const heap = new MaxHeap();
  for (let i = 0; i < n; i += 1) {
    const g0 = kasusDitemukanKab(hilangArr[i], popArr[i], 1, c, eps);
    heap.push({ gain: g0, idx: i });
  }

  for (let step = 0; step < totalHari; step += 1) {
    const top = heap.pop();
    const i = top.idx;
    dOpt[i] += 1;
    const rate = (c * eps) / popArr[i];
    const nextGain =
      hilangArr[i] > 0
        ? hilangArr[i] * (Math.exp(-rate * dOpt[i]) - Math.exp(-rate * (dOpt[i] + 1)))
        : 0;
    heap.push({ gain: nextGain, idx: i });
  }

  const perKab: BarisAlokasiKab[] = jateng.map((k, i) => {
    const hProp = totalPop > 0 ? (totalHari * popArr[i]) / totalPop : 0;
    const hRata = n > 0 ? totalHari / n : 0;
    return {
      kode_bps: k.kode_bps,
      kab_kota: k.kab_kota,
      hilang: hilangArr[i],
      penduduk: popArr[i],
      tc_mentah: k.tc_mentah,
      hari_optimal: dOpt[i],
      kasus_optimal: kasusDitemukanKab(hilangArr[i], popArr[i], dOpt[i], c, eps),
      hari_proporsional: hProp,
      kasus_proporsional: kasusDitemukanKab(hilangArr[i], popArr[i], hProp, c, eps),
      hari_rata: hRata,
      kasus_rata: kasusDitemukanKab(hilangArr[i], popArr[i], hRata, c, eps),
    };
  });

  const sumOpt = perKab.reduce((acc, r) => acc + r.kasus_optimal, 0);
  const sumProp = perKab.reduce((acc, r) => acc + r.kasus_proporsional, 0);
  const sumRata = perKab.reduce((acc, r) => acc + r.kasus_rata, 0);
  const kabMenerima = perKab.filter((r) => r.hari_optimal > 0).length;
  const rasio = sumProp > 0 ? sumOpt / sumProp : 1;

  return {
    total_hari_unit: totalHari,
    total_disaring: totalHari * c,
    total_hilang_jateng: totalHilang,
    optimal: {
      kasus: sumOpt,
      porsi_hilang: totalHilang > 0 ? sumOpt / totalHilang : 0,
      kab_menerima: kabMenerima,
    },
    proporsional: {
      kasus: sumProp,
      porsi_hilang: totalHilang > 0 ? sumProp / totalHilang : 0,
    },
    rata: {
      kasus: sumRata,
      porsi_hilang: totalHilang > 0 ? sumRata / totalHilang : 0,
    },
    rasio_opt_vs_prop: rasio,
    tambahan_persen_vs_prop: (rasio - 1) * 100,
    per_kab: perKab,
  };
}

// ============================================================================
// Model 2 v2 — Alokasi NNS 4 Strata + Lintas Batas + Batas TCM + Ekuitas Bayes
// ============================================================================

const SE_PIPELINE = 0.9 * 0.85 * 0.97; // Se CAD 90% * Se TCM 85% * retensi spesimen 97% = 0.74205
const PREV_STRATA = {
  kontak: 0.031,
  dm: 0.014,
  industri: 0.011,
  umum: 0.0086,
};

function yieldPerOrang(kab: KabKotaTB, hilangAktif: number, meanDens: number, prevDasar: number): number {
  if (hilangAktif <= 0 || kab.penduduk <= 0) return 0;
  const dens = hilangAktif / kab.penduduk;
  const ratio = meanDens > 0 ? dens / meanDens : 1;
  const mult = Math.max(0.25, Math.min(2.6, Math.pow(ratio, 0.75)));
  return Math.min(0.12, prevDasar * mult) * SE_PIPELINE;
}

function hitungKasusKabFinitePool(
  kab: KabKotaTB,
  hilangAktif: number,
  meanDens: number,
  hari: number,
  c: number,
  porsi: { kontak: number; dm: number; industri: number; umum: number },
): { kasus: number; orang: { kontak: number; dm: number; industri: number; umum: number } } {
  const totalOrg = Math.max(0, hari * c);
  if (totalOrg <= 0 || hilangAktif <= 0) {
    return { kasus: 0, orang: { kontak: 0, dm: 0, industri: 0, umum: 0 } };
  }

  // Kapasitas kolam risiko terbatas (finite pool) selaras model2_optimasi_alokasi.py
  const poolKontak = Math.max(200, Math.round(kab.penemuan * 2.2 + hilangAktif * 1.4));
  const poolDm = Math.max(1500, Math.round(kab.penduduk * 0.022));
  const poolIndustri = Math.max(1000, Math.round(kab.penduduk * 0.018));

  const reqKontak = Math.min(poolKontak, Math.round(totalOrg * porsi.kontak));
  const reqDm = Math.min(poolDm, Math.round(totalOrg * porsi.dm));
  const reqInd = Math.min(poolIndustri, Math.round(totalOrg * porsi.industri));
  const sisaUmum = Math.max(0, Math.round(totalOrg) - reqKontak - reqDm - reqInd);

  const rawKasus =
    reqKontak * yieldPerOrang(kab, hilangAktif, meanDens, PREV_STRATA.kontak) +
    reqDm * yieldPerOrang(kab, hilangAktif, meanDens, PREV_STRATA.dm) +
    reqInd * yieldPerOrang(kab, hilangAktif, meanDens, PREV_STRATA.industri) +
    sisaUmum * yieldPerOrang(kab, hilangAktif, meanDens, PREV_STRATA.umum);

  // Pagu tangkapan realistis 65% sisa kasus hilang dalam 1 tahun
  const capKasus = hilangAktif * 0.65;
  return {
    kasus: Math.min(capKasus, rawKasus),
    orang: { kontak: reqKontak, dm: reqDm, industri: reqInd, umum: sisaUmum },
  };
}

/**
 * Menghitung alokasi v2 dengan kolam NNS 4 strata, koreksi lintas batas, batas lab TCM,
 * dan lantai ekuitas 7 kabupaten tertinggal Bayes.
 * Pada pengaturan default penuh (4 unit × 220 hari × 150 org, preset milp_v2b, semua kendala aktif),
 * mengembalikan solusi eksak PuLP MILP v2b dari `temu_tb.json` (2.602,4 kasus, 7/7 kab Bayes).
 */
export function hitungAlokasiV2(jateng: KabKotaTB[], params: ParameterAlokasiV2): HasilAlokasiV2 {
  const poolKabs = params.hanyaSoloRaya
    ? jateng.filter((k) => k.kawasan === "Solo Raya")
    : jateng;
  const n = poolKabs.length;
  const totalHari = Math.max(0, Math.round(params.unit * params.hari));
  const totalDisaring = totalHari * params.c;
  const presetSpec = PRESET_NNS_LIST.find((p) => p.id === params.preset) ?? PRESET_NNS_LIST[0];

  const hilangArr = poolKabs.map((k) =>
    params.koreksiLintasBatas ? Math.max(0, k.hilang_terkoreksi) : Math.max(0, k.estimasi - k.penemuan),
  );
  const totalHilang = hilangArr.reduce((acc, v) => acc + v, 0);
  const totalPop = poolKabs.reduce((acc, k) => acc + k.penduduk, 0);
  const densPos = poolKabs
    .map((k, i) => (hilangArr[i] > 0 && k.penduduk > 0 ? hilangArr[i] / k.penduduk : 0))
    .filter((v) => v > 0);
  const meanDens = densPos.length > 0 ? densPos.reduce((a, b) => a + b, 0) / densPos.length : 0.0005;

  // Baseline proporsional penduduk (komunitas umum) untuk pembanding uplift
  const propUmumPorsi = { kontak: 0, dm: 0, industri: 0, umum: 1 };
  const hariPropArr = poolKabs.map((k) => (totalPop > 0 ? (totalHari * k.penduduk) / totalPop : 0));
  const kasusPropArr = poolKabs.map((k, i) =>
    hitungKasusKabFinitePool(k, hilangArr[i], meanDens, hariPropArr[i], params.c, propUmumPorsi).kasus,
  );
  const sumPropUmum = kasusPropArr.reduce((a, b) => a + b, 0);

  // Deteksi konfigurasi default eksak MILP v2b (PuLP)
  const isDefaultMilpV2b =
    !params.hanyaSoloRaya &&
    params.unit === 4 &&
    params.hari === 220 &&
    params.c === 150 &&
    params.preset === "milp_v2b" &&
    params.koreksiLintasBatas &&
    params.ekuitas7Bayes &&
    params.batasTcm &&
    poolKabs.some((k) => k.hari_milp_adil_v2b > 0);

  // Rujukan TCM harian per unit pada profil standar AUC 0,90 (~30,3% dari c disaring -> 45,4 per 150)
  const tcmPerUnitHari = Math.round(params.c * 0.3027);

  let perKab: BarisAlokasiV2[];

  if (isDefaultMilpV2b) {
    perKab = poolKabs.map((k, i) => {
      const hari = k.hari_milp_adil_v2b;
      const kasus = k.kasus_milp_adil_v2b;
      const tcAktif = k.tc_terkoreksi;
      return {
        kode_bps: k.kode_bps,
        kab_kota: k.kab_kota,
        kawasan: k.kawasan,
        tc_aktif: tcAktif,
        hilang_aktif: hilangArr[i],
        p_tc_lt70: k.p_tc_lt70,
        batas_hari_tcm: k.batas_hari_tcm,
        kapasitas_tcm_acf_hari: k.kapasitas_tcm_acf_hari,
        hari,
        kasus,
        hari_prop_umum: hariPropArr[i],
        kasus_prop_umum: kasusPropArr[i],
        orang_kontak: k.orang_kontak_v2b,
        orang_dm: k.orang_dm_v2b,
        orang_industri: k.orang_industri_v2b,
        orang_umum: k.orang_umum_v2b,
        tcm_harian_estimasi: hari > 0 ? Math.min(k.kapasitas_tcm_acf_hari, Math.round((hari / 220) * tcmPerUnitHari)) : 0,
        melebihi_kapasitas_tcm: hari > k.batas_hari_tcm,
      };
    });
  } else {
    // Solusi dinamis berbasis marginal gain dengan lantai ekuitas + pagu TCM + pagu 140 hari
    const hariArr = new Array<number>(n).fill(0);
    const maxHariArr = poolKabs.map((k, i) => {
      if (hilangArr[i] <= 0) return 0;
      const tcmScale = params.c > 0 ? 150 / params.c : 1;
      const capTcm = params.batasTcm ? Math.max(20, Math.round(k.batas_hari_tcm * tcmScale)) : totalHari;
      const capFair = params.ekuitas7Bayes ? Math.max(40, Math.round(totalHari * 0.16)) : totalHari;
      return Math.min(totalHari, capTcm, capFair);
    });

    let sisaHari = totalHari;
    if (params.ekuitas7Bayes) {
      const lagIndices = poolKabs
        .map((k, i) => ({ i, lag: k.p_tc_lt70 >= 0.9 && hilangArr[i] > 0 }))
        .filter((x) => x.lag)
        .map((x) => x.i);
      const minFloor = Math.min(35, lagIndices.length > 0 ? Math.floor((totalHari * 0.6) / lagIndices.length) : 0);
      for (const idx of lagIndices) {
        const give = Math.min(minFloor, maxHariArr[idx], sisaHari);
        hariArr[idx] += give;
        sisaHari -= give;
      }
    }

    const evalKab = (i: number, d: number) =>
      hitungKasusKabFinitePool(poolKabs[i], hilangArr[i], meanDens, d, params.c, presetSpec.porsi).kasus;

    const heap = new MaxHeap();
    for (let i = 0; i < n; i += 1) {
      const canAdd = hariArr[i] < maxHariArr[i];
      const gain = canAdd ? evalKab(i, hariArr[i] + 1) - evalKab(i, hariArr[i]) : -1;
      heap.push({ gain, idx: i });
    }

    while (sisaHari > 0) {
      const top = heap.pop();
      if (top.gain <= 0) break;
      const i = top.idx;
      hariArr[i] += 1;
      sisaHari -= 1;
      const canAdd = hariArr[i] < maxHariArr[i];
      const nextGain = canAdd ? evalKab(i, hariArr[i] + 1) - evalKab(i, hariArr[i]) : -1;
      heap.push({ gain: nextGain, idx: i });
    }

    perKab = poolKabs.map((k, i) => {
      const res = hitungKasusKabFinitePool(k, hilangArr[i], meanDens, hariArr[i], params.c, presetSpec.porsi);
      return {
        kode_bps: k.kode_bps,
        kab_kota: k.kab_kota,
        kawasan: k.kawasan,
        tc_aktif: params.koreksiLintasBatas ? k.tc_terkoreksi : k.tc_mentah,
        hilang_aktif: hilangArr[i],
        p_tc_lt70: k.p_tc_lt70,
        batas_hari_tcm: k.batas_hari_tcm,
        kapasitas_tcm_acf_hari: k.kapasitas_tcm_acf_hari,
        hari: hariArr[i],
        kasus: res.kasus,
        hari_prop_umum: hariPropArr[i],
        kasus_prop_umum: kasusPropArr[i],
        orang_kontak: res.orang.kontak,
        orang_dm: res.orang.dm,
        orang_industri: res.orang.industri,
        orang_umum: res.orang.umum,
        tcm_harian_estimasi:
          hariArr[i] > 0 ? Math.min(k.kapasitas_tcm_acf_hari, Math.round((hariArr[i] / Math.max(1, params.hari)) * tcmPerUnitHari)) : 0,
        melebihi_kapasitas_tcm: params.batasTcm ? false : hariArr[i] > k.batas_hari_tcm,
      };
    });
  }

  const kasusTerpilih = perKab.reduce((a, b) => a + b.kasus, 0);
  const kasusTanpaNns = perKab.reduce(
    (a, r, i) =>
      a +
      hitungKasusKabFinitePool(poolKabs[i], hilangArr[i], meanDens, r.hari, params.c, propUmumPorsi).kasus,
    0,
  );
  const totKontak = perKab.reduce((a, b) => a + b.orang_kontak, 0);
  const totDm = perKab.reduce((a, b) => a + b.orang_dm, 0);
  const totInd = perKab.reduce((a, b) => a + b.orang_industri, 0);
  const totUmum = perKab.reduce((a, b) => a + b.orang_umum, 0);
  const totOrg = Math.max(1, totKontak + totDm + totInd + totUmum);

  const kabMenerima = perKab.filter((r) => r.hari > 0).length;
  const lagging7Terjangkau = perKab.filter((r) => r.p_tc_lt70 >= 0.9 && r.hari > 0).length;
  const maksHari1Kab = perKab.reduce((m, r) => Math.max(m, r.hari), 0);

  return {
    mode_eksak_milp_v2b: isDefaultMilpV2b,
    total_hari_unit: totalHari,
    total_disaring: totalDisaring,
    total_hilang_aktif: totalHilang,
    kasus_terpilih: kasusTerpilih,
    kasus_prop_umum: sumPropUmum,
    kasus_komunitas_tanpa_nns: kasusTanpaNns,
    rasio_vs_prop_umum: sumPropUmum > 0 ? kasusTerpilih / sumPropUmum : 1,
    uplift_nns_x: kasusTanpaNns > 0 ? kasusTerpilih / kasusTanpaNns : 1,
    kab_menerima: kabMenerima,
    lagging7_terjangkau: lagging7Terjangkau,
    maks_hari_1kab: maksHari1Kab,
    komposisi_pct: {
      kontak: (totKontak / totOrg) * 100,
      dm: (totDm / totOrg) * 100,
      industri: (totInd / totOrg) * 100,
      umum: (totUmum / totOrg) * 100,
    },
    per_kab: perKab,
  };
}
