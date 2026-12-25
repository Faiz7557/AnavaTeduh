"""Uji serangan data, statistik, medis, dan biaya prototipe TB Catch. Hanya membaca, tidak mengubah berkas.

Jalankan dari akar repositori: python -X utf8 prototype-tb/scripts/uji_data_statistik.py
Angka bertanda [ASUMSI PENGUJI] adalah pilihan penguji, bukan fakta.
"""
import json
from pathlib import Path

import numpy as np
import pandas as pd

R = Path(__file__).resolve().parents[2]
D = json.loads((R / "prototype-tb/public/data/temu_tb.json").read_text("utf8"))
L = json.loads((R / "prototype-tb/public/data/lacak_cadangan.json").read_text("utf8"))
g = np.random.default_rng(20261225)
judul = lambda s: print(f"\n=== {s}")

judul("DATA 1. Angka aplikasi banding berkas sumber")
bps = pd.read_csv(R / "TB-Catch/sumber/BPS_2025.csv").set_index("provinsi")
prov = pd.DataFrame(D["provinsi"]).set_index("provinsi")
gab = bps.join(prov[["tc_2025", "tsr_2025"]], rsuffix="_app", how="outer")
beda = gab[(gab.tc_2025 != gab.tc_2025_app) | (gab.tsr_2025 != gab.tsr_2025_app)]
print("provinsi/nasional yang berbeda atau tak berpasangan:", beda.to_dict("index"))
raw = pd.read_csv(R / "analysis/data/processed/tb_jateng_kabkota_2024.csv").set_index("kabupaten_kota")
jt = pd.DataFrame(D["jateng"]).set_index("kab_kota")
x = raw.join(jt[["estimasi", "penemuan"]], rsuffix="_app")
print("kab/kota berbeda:", int(((x.estimasi_kasus != x.estimasi) | (x.penemuan_kasus != x.penemuan)).sum()), "dari", len(x))

judul("DATA 2. Konsistensi penyebut Jawa Tengah")
print("TC jumlah 35 kab/kota 2024: %.1f%% | TC provinsi BPS 2024: %s%%, 2025: %s%%" % (100 * jt.penemuan.sum() / jt.estimasi.sum(), prov.tc_2024["Jawa Tengah"], prov.tc_2025["Jawa Tengah"]))
print("Kab/kota TC > 100%%: %d, tertinggi %.0f%%. Provinsi TC > 100%%: %s" % ((jt.tc_mentah > 100).sum(), jt.tc_mentah.max(), prov.index[prov.tc_2025 > 100].tolist()))
print("Kasus 'hilang' dari kab/kota TC<100 saja: %d; selisih bersih provinsi: %d" % ((jt.estimasi - jt.penemuan).clip(lower=0).sum(), jt.estimasi.sum() - jt.penemuan.sum()))

judul("DATA 3. Parameter: berapa yang asumsi, dan berapa yang sumbernya tidak bisa dilacak?")
P = pd.DataFrame(D["parameter"])
print(P.label.value_counts().to_dict())
samar = P[P.sumber.str.contains("verifikasi tabel|^Studi |^Evaluasi |^Analisis Cox|Spesifikasi operasional")]
print(samar[["kode", "nilai", "label", "sumber"]].to_string(index=False, max_colwidth=95))

judul("STAT 1. 'Nyata tertinggal' bila penyebut estimasi juga tidak pasti")
O, E = jt.penemuan.to_numpy(float), jt.estimasi.to_numpy(float)
lama = set(jt.index[jt.p_tc_lt70 >= 0.9])
print("lebar rata-rata CrI 90%% di layar: %.1f poin" % (jt.tc_hi - jt.tc_lo).mean())
print("rentang estimasi nasional WHO 2024: -%.0f%% s.d. +%.0f%%" % (100 * (1 - 905 / 1080), 100 * (1230 / 1080 - 1)))
for cv in (0, 0.08, 0.15, 0.25):  # CV penyebut [ASUMSI PENGUJI]; 0,08 kira-kira setara rentang nasional WHO
    s = np.sqrt(np.log(1 + cv**2))
    tc = g.gamma(O + 0.5, 1, (20000, len(O))) / (E * np.exp(g.normal(-s * s / 2, s, (20000, len(O)))))
    p = (tc < 0.70).mean(0)
    kini = set(jt.index[p >= 0.9])
    print(f"CV penyebut {cv:.0%}: {len(kini)} daerah; gugur dari 7: {sorted(lama - kini)}; lebar 90% rata-rata {100 * np.mean(np.percentile(tc, 95, 0) - np.percentile(tc, 5, 0)):.0f} poin")

judul("STAT 2. Skor 'LTFU' di antrean Jawa Tengah bukan keluaran model Cox")
def skor(p):  # salinan enrichLtfuScore yang dulu ada di LacakModule.tsx, dihapus 25 Desember 2026
    s = 28 + min(35, p["hari_tertunda"] * 1.4) + (18 if p["status"] in ("tertunda_oat", "risiko_putus_oat") else 0) + (10 if p["kelompok_risiko"] in ("lansia", "diabetes") else 0) + (6 if p["kelompok_risiko"] == "kontak_serumah" else 0)
    return min(96, s)
a = pd.DataFrame([dict(p, s=skor(p)) for t in L["tertunda"].values() for p in t])
print("peserta:", len(a), "| status:", a.status.value_counts().to_dict())
print("Strata Tinggi di antrean: %.0f%%. Strata Tinggi pada kohort Cox Jateng di aplikasi: %s%%" % (100 * (a.s >= 70).mean(), D["modeling_v2"]["ltfu_tsr_tpt_dppm"]["evaluasi_survival_6bulan"][0]["distribusi_strata_pct"]["Tinggi"]))
print("Korelasi peringkat skor dengan hari tertunda: %.2f" % a.s.rank().corr(a.hari_tertunda.rank()))

judul("MEDIS 1. Temuan kontak memakai 3,1% (semua TB aktif), padahal pipa hanya menangkap yang TCM positif")
c = D["modeling_v2"]["alokasi_milp"]["komposisi_sasaran_v2b_pct"]
w = np.array([c["kontak_serumah"], c["dm_prolanis"], c["komunitas_umum"]]) / 100
dasar = w @ np.array([0.031, 0.014, 0.0086])
fox = w @ np.array([0.012, 0.014, 0.0086])  # Fox 2013: terbukti mikrobiologis 1,2% (0,9-1,8)
kasus, biaya = 2602.4, D["modeling_v2"]["alokasi_milp"]["total_anggaran_miliar_rp"] * 1000
print("temuan %.0f -> %.0f (%.0f%%), biaya per temuan Rp%.1f jt -> Rp%.1f jt (skala rata, alokasi tetap)" % (kasus, kasus * fox / dasar, 100 * (fox / dasar - 1), biaya / kasus, biaya / (kasus * fox / dasar)))

judul("MEDIS 2. Kontak yang diskrining: siapa indeksnya?")
m = jt[jt.hari_milp_adil_v2b > 0]
kum = 1.5 * m.penemuan + 1.2 * m.hilang_terkoreksi
print("kontak dijadwalkan %d | porsi kolam kontak dari kasus yang BELUM ditemukan: %.0f%%" % (m.orang_kontak_v2b.sum(), 100 * (1.2 * m.hilang_terkoreksi).sum() / kum.sum()))
print("penyandang DM dijadwalkan %d = %.1f%% penduduk 10 daerah" % (m.orang_dm_v2b.sum(), 100 * m.orang_dm_v2b.sum() / m.penduduk.sum()))

judul("BISNIS 1. Kepekaan Rp7,4 juta per temuan")
b = D["biaya"]
print("per orang: rontgen Rp%d, CAD Rp%d, TCM %.2f tes x Rp%d" % (b["cxr_per_orang"], b["cad_per_bacaan"], b["tes_per_disaring"], b["tcm_per_tes"]))
for isi in (150, 80, 40):
    per = b["cxr_per_orang"] * 150 / isi + b["cad_per_bacaan"] + b["tes_per_disaring"] * b["tcm_per_tes"]
    print(f"  {isi} orang/hari: Rp{per:,.0f}/orang, Rp{per * 132000 / kasus / 1e6:.1f} jt per temuan bila hasil per orang tetap")

judul("BISNIS 2. Cocokkan banding Cari, Pandeglang satu triwulan")
kas, bocor, sasaran = 3019, 0.339, 0.16
for ragu in (0.08, 0.30, 0.59):  # dari uji_serangan.ts A6
    jam = (kas * ragu * 10 + kas * bocor * 20) / 60  # [ASUMSI PENGUJI] 10 menit per cek, 20 menit per tindak lanjut faskes
    fte = jam / (65 * 7)
    pulih = kas * (bocor - sasaran)
    rp = fte * 3 * 6e6  # [ASUMSI PENGUJI] Rp6 juta per petugas per bulan
    print(f"ragu {ragu:.0%}: {jam:.0f} jam = {fte:.1f} petugas; {pulih:.0f} kasus kembali tercatat; Rp{rp / pulih:,.0f} per kasus (tenaga saja)")
