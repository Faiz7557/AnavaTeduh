import type { Label } from "@/types/temu";

export type LungVisualMode = "anatomi" | "pindai" | "empatlima";

export type LungHotspotId = "apical" | "bronchus" | "baca" | "left-lobe";

export interface LungHotspotMeta {
  id: LungHotspotId;
  badge: string;
  title: string;
  desc: string;
  metric: string;
  label: Label;
  sumber: string;
  klaimId?: string;
  ctaLabel: string;
  /** Lobus yang ditempeli titik, agar ikut bergerak saat lobus membuka. */
  lobus?: string;
  anchor3D: [number, number, number];
  targetPeran: "dinkes" | "lapangan" | "audit";
  targetSub?: string;
}

export const LUNG_HOTSPOTS: LungHotspotMeta[] = [
  {
    id: "apical",
    badge: "Lobus atas kanan",
    title: "Lokasi Klasik Lesi TB Paru Aktif",
    desc: "Pada 2024, selisih estimasi insidensi dan notifikasi WHO sekitar 241 ribu kasus. Selisih ini mencakup ketidakpastian estimasi.",
    metric: "Selisih 2024 ≈ 241 ribu kasus",
    label: "HASIL HITUNG TIM",
    sumber: "Estimasi WHO 2024 − notifikasi 2024",
    klaimId: "K-04",
    ctaLabel: "Buka peta Dinkes",
    anchor3D: [-0.7, 0.58, 0.02],
    lobus: "lobe_R_upper",
    targetPeran: "dinkes",
    targetSub: "petakan",
  },
  {
    id: "bronchus",
    badge: "Percabangan bronkus",
    title: "Baru 2 dari 38 Provinsi Capai TC 90%",
    desc: "Jaringan bronkus melambangkan rujukan puskesmas ke TCM. TB Catch memisahkan celah penemuan, pelaporan swasta, dan retensi OAT 6 bulan antar wilayah.",
    metric: "TC Nasional 2025: 79% (BPS)",
    label: "DATA RESMI",
    sumber: "BPS, Treatment Coverage TBC 2025",
    klaimId: "K-07",
    ctaLabel: "Lihat Prioritas Wilayah",
    anchor3D: [0.0, 0.36, 0.2],
    targetPeran: "dinkes",
    targetSub: "prioritaskan",
  },
  {
    id: "baca",
    badge: "Triase CAD",
    title: "Orkestrator CAD-Agnostic Lokal di Browser",
    desc: "Terbuka untuk mesin CAD tervalidasi lokal (seperti TBScreen.AI UGM / CAD4TB), disertai gerbang usia ≥15 tahun, triase 3-zona, dan cek kualitas gambar lokal.",
    metric: "45 tes TCM/150 org (AUC 0,90)",
    label: "SIMULASI",
    sumber: "Profil CAD-agnostic lapangan WHO (Qin 2021)",
    klaimId: "K-49",
    ctaLabel: "Coba Lapangan (Baca)",
    anchor3D: [-0.66, -0.34, 0.6],
    lobus: "lobe_R_middle",
    targetPeran: "lapangan",
    targetSub: "baca",
  },
  {
    id: "left-lobe",
    badge: "Empat lobus lain",
    title: "839.018 Kasus TB Berhasil Ternotifikasi",
    desc: "Empat dari lima pasien TB sudah masuk pencatatan nasional. Seluruh 50 klaim, validasi eksternal 3 negara, dan model transmisi v2 dapat diaudit terbuka.",
    metric: "839.018 kasus tercatat",
    label: "DATA RESMI",
    sumber: "WHO GTB / Kemenkes RI (notifikasi 2024)",
    klaimId: "K-03",
    ctaLabel: "Buka Lampiran Audit",
    anchor3D: [0.66, 0.1, 0.5],
    lobus: "lobe_L_upper",
    targetPeran: "audit",
    targetSub: "validasi",
  },
];
