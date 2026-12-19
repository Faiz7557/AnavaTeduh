import type { KabKotaTB } from "@/types/temu";

export interface ParameterAlokasi {
  unit: number; // 1..8
  hari: number; // 100..240
  c: number;    // 80..250 orang/hari
  eps: number;  // 3..20 faktor pengayaan
}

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
 * Optimasi greedy max-heap pada manfaat marjinal per hari-unit.
 * Optimal global karena F_k(d) cekung terpisah.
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
