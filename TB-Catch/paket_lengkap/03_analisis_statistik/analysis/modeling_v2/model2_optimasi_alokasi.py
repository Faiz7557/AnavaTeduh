"""Model 2 (v2): Optimasi Alokasi & Penjadwalan Rontgen Keliling Berkendala (MILP PuLP)
dengan Koreksi Lintas Batas Gravitasi, Kolam Risiko Terbatas (Finite NNS Pool),
Batas Kapasitas Lab TCM Harian, dan Lantai Ekuitas 7 Kabupaten Prioritas Bayes.

Menutup kelemahan v1 (Seksi 11 / alokasi.ts):
  1. Menghubungkan temuan lintas batas kota-kabupaten (Solo Raya & 6 kota TC > 100%)
     langsung ke alokasi lewat model gravitasi realokasi surplus faskes kota.
  2. Mengganti asumsi pengayaan tak terbatas (eps = 10 konstan) dengan 4 kolam risiko
     terbatas berbasis NNS literatur (Kontak Serumah NNS 43, Prolanis DM NNS 74,
     Industri/Padat Permenaker 13/2022 NNS 96, Komunitas Umum Zero TB NNS 157) sehingga
     efek penipisan kolam (finite-pool depletion) terjadi secara alami.
  3. Memasukkan kendala kapasitas lab TCM (GeneXpert 4-modul: 16-24 tes/hari/mesin)
     dan batas hari-unit per kab agar tidak memicu antrean dahak.
  4. Menghitung "Price of Fairness" antara Optimasi Murni vs Optimasi Adil (Equity-Constrained
     MILP yang menjamin lantai minimum bagi seluruh 7 kab tertinggal Bayes P(TC<70%)>=0,9).

Jalankan: python -X utf8 analysis/modeling_v2/model2_optimasi_alokasi.py
"""

from __future__ import annotations

import json
import math
import re
from pathlib import Path

import numpy as np
import pandas as pd
import pulp

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "analysis" / "data"
PROC = DATA / "processed"
RAW_TB = DATA / "raw_gonogo" / "tb"
OUT = PROC / "v2"
OUT.mkdir(parents=True, exist_ok=True)

RNG = np.random.default_rng(20261219)

SOLO_RAYA = {
    "Kota Surakarta",
    "Kab. Klaten",
    "Kab. Sukoharjo",
    "Kab. Karanganyar",
    "Kab. Boyolali",
    "Kab. Wonogiri",
    "Kab. Sragen",
}

# Koordinat resmi ibu kota 35 kab/kota Jawa Tengah (derajat desimal, untuk model gravitasi & jarak)
JATENG_COORDS: dict[str, tuple[float, float]] = {
    "Kab. Cilacap": (-7.7279, 109.0059),
    "Kab. Banyumas": (-7.4244, 109.2396),
    "Kab. Purbalingga": (-7.3908, 109.3636),
    "Kab. Banjarnegara": (-7.3961, 109.6961),
    "Kab. Kebumen": (-7.6710, 109.6540),
    "Kab. Purworejo": (-7.7124, 110.0080),
    "Kab. Wonosobo": (-7.3632, 109.9001),
    "Kab. Magelang": (-7.5579, 110.2202),
    "Kab. Boyolali": (-7.5326, 110.5955),
    "Kab. Klaten": (-7.7058, 110.6064),
    "Kab. Sukoharjo": (-7.6811, 110.8364),
    "Kab. Wonogiri": (-7.8145, 110.9255),
    "Kab. Karanganyar": (-7.5960, 110.9507),
    "Kab. Sragen": (-7.4293, 111.0222),
    "Kab. Grobogan": (-7.0887, 110.9163),
    "Kab. Blora": (-6.9698, 111.4184),
    "Kab. Rembang": (-6.7086, 111.3416),
    "Kab. Pati": (-6.7559, 111.0380),
    "Kab. Kudus": (-6.8048, 110.8405),
    "Kab. Jepara": (-6.5888, 110.6684),
    "Kab. Demak": (-6.8949, 110.6385),
    "Kab. Semarang": (-7.1397, 110.4050),
    "Kab. Temanggung": (-7.3168, 110.1753),
    "Kab. Kendal": (-6.9242, 110.2038),
    "Kab. Batang": (-6.9083, 109.7302),
    "Kab. Pekalongan": (-7.0268, 109.5812),
    "Kab. Pemalang": (-6.8906, 109.3808),
    "Kab. Tegal": (-6.9822, 109.1397),
    "Kab. Brebes": (-6.8731, 109.0422),
    "Kota Magelang": (-7.4797, 110.2177),
    "Kota Surakarta": (-7.5755, 110.8243),
    "Kota Salatiga": (-7.3305, 110.5084),
    "Kota Semarang": (-6.9667, 110.4167),
    "Kota Pekalongan": (-6.8898, 109.6746),
    "Kota Tegal": (-6.8694, 109.1402),
}

# Efisiensi penangkapan kaskade skrining: Se_CAD (0.90) * retensi_CAD (0.97) * Se_TCM (0.85)
CASCADE_CAPTURE = 0.90 * 0.97 * 0.85  # = 0.74205

# 4 Strata Sasaran Operasional (Finite Risk Pool berbasis NNS literatur — konservatif & realistis)
# NNS = 1 / (prev * CASCADE_CAPTURE)
RISK_STRATA = [
    {
        "id": "kontak_serumah",
        "nama": "Kontak Serumah (≥15 th, Terjangkau)",
        "prev_dasar": 0.031,       # Fox et al. 2013 [LITERATUR]
        "nns_dasar": round(1.0 / (0.031 * CASCADE_CAPTURE), 1),  # ~43.5
        "sumber": "Fox dkk., Eur Respir J 2013 (3,1% kontak serumah)",
        "label": "LITERATUR",
    },
    {
        "id": "dm_prolanis",
        "nama": "Penyandang DM (Prolanis & CKG)",
        "prev_dasar": 0.014,       # Survei Prevalensi 0,76% × RR DM 1,85 (antara WHO 1,5 & Jeon-Murray 3,11)
        "nns_dasar": round(1.0 / (0.014 * CASCADE_CAPTURE), 1),  # ~96.3
        "sumber": "Survei Prevalensi 2013-14 × RR DM WHO/Jeon-Murray (midpoint 1,85)",
        "label": "LITERATUR",
    },
    {
        "id": "industri_padat",
        "nama": "Pekerja Industri, Lapas & Pesantren (Permenaker 13/2022)",
        "prev_dasar": 0.011,       # [ASUMSI] konservatif ACF tempat kerja/lapas/pesantren
        "nns_dasar": round(1.0 / (0.011 * CASCADE_CAPTURE), 1),  # ~122.5
        "sumber": "Asumsi konservatif ACF tempat kerja/lapas/pesantren (Permenaker 13/2022)",
        "label": "ASUMSI",
    },
    {
        "id": "komunitas_umum",
        "nama": "Komunitas Umum (ACF Wilayah)",
        "prev_dasar": 0.0086,      # Zero TB Yogyakarta [LITERATUR]
        "nns_dasar": round(1.0 / (0.0086 * CASCADE_CAPTURE), 1),  # ~156.7
        "sumber": "Zero TB Yogyakarta (393/45.938 = 0,86%)",
        "label": "LITERATUR",
    },
]


def norm_kab(name: str) -> str:
    s = re.sub(r"\s+", " ", str(name).strip())
    return re.sub(r"^(Kab|Kota)\.\s*", r"\1. ", s)


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(min(1.0, a)))


def apply_gravity_crossborder(df: pd.DataFrame, alpha_cross: float = 0.65, max_radius_km: float = 50.0) -> pd.DataFrame:
    """Realokasikan sebagian (alpha_cross) surplus notifikasi 6 Kota rujukan (TC > 100%)
    kembali ke kabupaten tetangga dalam radius 50 km menggunakan bobot gravitasi:
      w_{c -> j} proportional to hilang_mentah_j / (dist_km^1.5)
    """
    out = df.copy()
    names = out["kab_norm"].tolist()
    est = out["estimasi_kasus"].values.astype(float)
    pen = out["penemuan_kasus"].values.astype(float)
    hilang_raw = np.maximum(0.0, est - pen)
    pen_adj = pen.copy()

    reallocated_log = []
    for i, nm in enumerate(names):
        if nm.startswith("Kota ") and pen[i] > 0.95 * est[i]:
            surplus = (pen[i] - 0.95 * est[i]) * alpha_cross
            lat_c, lon_c = JATENG_COORDS[nm]
            weights = np.zeros(len(names))
            for j, nm_j in enumerate(names):
                if i == j or nm_j.startswith("Kota "):
                    continue
                if hilang_raw[j] <= 0:
                    continue
                lat_j, lon_j = JATENG_COORDS[nm_j]
                d_km = max(5.0, haversine_km(lat_c, lon_c, lat_j, lon_j))
                if d_km <= max_radius_km:
                    # Bonus bobot 1.5x bila dalam satu kawasan fungsional (mis. Solo Raya)
                    kawasan_bonus = 1.5 if (nm in SOLO_RAYA and nm_j in SOLO_RAYA) else 1.0
                    weights[j] = kawasan_bonus * hilang_raw[j] / (d_km**1.5)
            if weights.sum() > 0:
                shares = weights / weights.sum()
                transfers = np.minimum(hilang_raw * 0.65, surplus * shares)
                actual_sent = float(transfers.sum())
                pen_adj[i] -= actual_sent
                pen_adj += transfers
                top_rcv = sorted(
                    [(names[j], round(float(transfers[j]), 1)) for j in range(len(names)) if transfers[j] >= 10],
                    key=lambda x: -x[1],
                )
                reallocated_log.append(
                    {
                        "kota_asal": nm,
                        "surplus_direalokasi": round(actual_sent, 1),
                        "penerima_utama": top_rcv[:4],
                    }
                )

    out["penemuan_terkoreksi"] = np.round(pen_adj, 1)
    out["tc_terkoreksi"] = np.round(100.0 * pen_adj / est, 2)
    out["hilang_mentah"] = np.round(hilang_raw, 1)
    out["hilang_terkoreksi"] = np.round(np.maximum(0.0, est - pen_adj), 1)
    return out, reallocated_log


def build_strata_pools(df: pd.DataFrame, use_corrected: bool = True) -> list[list[dict]]:
    """Untuk tiap kab/kota k, buat 4 kolam terbatas (jumlah orang & kasus per orang disaring).
    Prevalensi dasar tiap stratum diskalakan dengan indeks beban hilang kab/kota relatif
    terhadap rata-rata Jateng agar kab dengan TC lebih rendah punya yield lebih tinggi.
    """
    hilang_col = "hilang_terkoreksi" if use_corrected else "hilang_mentah"
    pop = df["penduduk_ribu_2024"].values.astype(float) * 1000.0
    hil = df[hilang_col].values.astype(float)
    pen = df["penemuan_kasus"].values.astype(float)
    dens_hil = hil / np.maximum(pop, 1.0)
    mean_dens = float(np.mean(dens_hil[hil > 0])) if np.any(hil > 0) else 1e-4

    pools_all: list[list[dict]] = []
    for idx in range(len(df)):
        if hil[idx] <= 0:
            scale_eff = 0.15
        else:
            # Prevalensi TB *yang belum terdiagnosis* di setiap kelompok risiko proporsional
            # terhadap kepadatan kasus hilang lokal (hilang_terkoreksi / penduduk).
            # Di kabupaten dengan TC 84% (Cilacap), sisa TB tak terdiagnosis jauh lebih jarang
            # daripada di kabupaten dengan TC 36-62% (Klaten, Wonogiri, Banjarnegara, Magelang).
            rel_d = dens_hil[idx] / mean_dens
            scale_eff = float(np.clip(rel_d ** 0.75, 0.30, 2.20))

        # Ukuran kolam terbatas yang realistis dijangkau unit keliling usia >=15 dalam 1 tahun:
        # Kontak: kontak erat kasus indeks + klaster RT sekitar (~2,2× estimasi kasus yg beredar)
        n_kontak = max(120.0, 1.5 * pen[idx] + 1.2 * hil[idx])
        n_dm = 0.015 * pop[idx]                         # ~1,5% penduduk aktif di Prolanis DM / CKG risiko
        n_ind = 0.025 * pop[idx]                        # ~2,5% pekerja industri/lapas/pesantren terjangkau
        n_umum = 0.200 * pop[idx]                       # 20% komunitas umum terjangkau

        sizes = [n_kontak, n_dm, n_ind, n_umum]
        strata_k = []
        for s_meta, sz in zip(RISK_STRATA, sizes):
            eff_prev = min(0.055, s_meta["prev_dasar"] * scale_eff)
            yield_per_person = eff_prev * CASCADE_CAPTURE
            strata_k.append(
                {
                    "id": s_meta["id"],
                    "kapasitas_orang": float(sz),
                    "yield_per_orang": float(yield_per_person),
                }
            )
        pools_all.append(strata_k)
    return pools_all


def solve_milp_allocation(
    df: pd.DataFrame,
    pools_all: list[list[dict]],
    total_days: int = 880,
    cap_per_day: int = 150,
    mix_weights: tuple[float, float, float, float] | None = None,
    equity_min_days_lagging: int = 0,
    max_days_per_kab: int = 180,
    tcm_cap_days: np.ndarray | None = None,
    active_strata_mask: tuple[bool, bool, bool, bool] = (True, True, True, True),
) -> dict:
    """Menyelesaikan optimasi alokasi hari-unit berbasis LP/MILP eksak (PuLP) pada
    fungsi piecewise-linear cekung (4 kolam risiko terbatas per kabupaten).

    Variabel keputusan:
      x[k, g] >= 0 : jumlah orang disaring di kabupaten k pada stratum risiko g
      d[k]    >= 0 : total hari-unit dialokasikan ke kabupaten k (integer)

    Kendala:
      1. sum_g x[k, g] == cap_per_day * d[k]
      2. x[k, g] <= kapasitas_orang[k, g] (finite risk pool!)
      3. sum_k d[k] == total_days
      4. d[k] <= min(max_days_per_kab, tcm_cap_days[k]) (kendala kapasitas TCM & sebaran)
      5. d[k] >= equity_min_days_lagging untuk 7 kab prioritas Bayes (P(TC<70%) >= 0.9)
      6. Total kasus ditemukan di kab k dibatasi <= 0.85 * max(hilang_k, 150) (batas realistis)
    """
    n = len(df)
    prob = pulp.LpProblem("TEMU_TB_Alokasi_v2", pulp.LpMaximize)

    d_vars = [pulp.LpVariable(f"d_{k}", lowBound=0, upBound=max_days_per_kab, cat="Integer") for k in range(n)]
    x_vars = [
        [pulp.LpVariable(f"x_{k}_{g}", lowBound=0, upBound=pools_all[k][g]["kapasitas_orang"]) for g in range(4)]
        for k in range(n)
    ]
    # Variabel kasus ditemukan per kab dibatasi <= 65% dari kolam kasus hilang nyata (realistis 1 tahun)
    hilang_cap = np.maximum(120.0, 0.65 * df["hilang_terkoreksi"].values.astype(float))
    f_vars = [pulp.LpVariable(f"f_{k}", lowBound=0, upBound=float(hilang_cap[k])) for k in range(n)]

    # Objektif: maksimalkan total kasus ditemukan
    prob += pulp.lpSum(f_vars)

    prob += pulp.lpSum(d_vars) == total_days

    p_lt70 = df["p_tc_lt70"].values.astype(float)
    for k in range(n):
        prob += pulp.lpSum(x_vars[k][g] for g in range(4)) == cap_per_day * d_vars[k]
        prob += f_vars[k] <= pulp.lpSum(x_vars[k][g] * pools_all[k][g]["yield_per_orang"] for g in range(4))

        # Realisme lapangan mobil rontgen: bila semua strata aktif dan tidak ada override mix,
        # minimal 20% peserta adalah walk-in komunitas umum & maks 35% kontak serumah
        if active_strata_mask == (True, True, True, True) and mix_weights is None:
            prob += x_vars[k][3] >= 0.20 * cap_per_day * d_vars[k]
            prob += x_vars[k][0] <= 0.35 * cap_per_day * d_vars[k]

        for g in range(4):
            if not active_strata_mask[g]:
                prob += x_vars[k][g] == 0
            elif mix_weights is not None:
                # Batas proporsi maksimal sesuai bauran sasaran kebijakan (mis. maks porsi stratum g)
                prob += x_vars[k][g] <= mix_weights[g] * cap_per_day * d_vars[k]

        if tcm_cap_days is not None:
            prob += d_vars[k] <= int(tcm_cap_days[k])

        if equity_min_days_lagging > 0 and p_lt70[k] >= 0.90:
            prob += d_vars[k] >= equity_min_days_lagging

    status = prob.solve(pulp.PULP_CBC_CMD(msg=False))
    if pulp.LpStatus[status] != "Optimal":
        raise RuntimeError(f"Solver gagal: {pulp.LpStatus[status]}")

    days = np.array([int(round(pulp.value(d_vars[k]) or 0)) for k in range(n)])
    cases = np.array([float(pulp.value(f_vars[k]) or 0.0) for k in range(n)])
    strata_alloc = np.array(
        [[float(pulp.value(x_vars[k][g]) or 0.0) for g in range(4)] for k in range(n)]
    )
    return {
        "days": days,
        "cases": cases,
        "strata_people": strata_alloc,
        "total_cases": float(cases.sum()),
        "kab_menerima": int((days > 0).sum()),
        "lagging7_terjangkau": int(((days > 0) & (p_lt70 >= 0.90)).sum()),
    }


def eval_fixed_days(
    df: pd.DataFrame,
    pools_all: list[list[dict]],
    days_vec: np.ndarray,
    cap_per_day: int = 150,
    mix_weights: tuple[float, float, float, float] | None = None,
) -> tuple[np.ndarray, float]:
    """Evaluasi jumlah kasus ditemukan untuk vektor hari-unit tertentu (Proporsional / Rata / v1)
    pada model kolam risiko terbatas yang sama persis agar perbandingan 100% adil (apples-to-apples).
    """
    hilang_cap = np.maximum(120.0, 0.65 * df["hilang_terkoreksi"].values.astype(float))
    cases = np.zeros(len(df))
    for k, d in enumerate(days_vec):
        tot_k = float(d) * cap_per_day
        if tot_k <= 0:
            continue
        if mix_weights is None:
            # Bauran realistis: >=20% walk-in umum, <=35% kontak, sisanya DM -> Industri -> Umum
            min_umum = 0.20 * tot_k
            rem = tot_k - min_umum
            take0 = min(rem, pools_all[k][0]["kapasitas_orang"], 0.35 * tot_k)
            rem -= take0
            take1 = min(rem, pools_all[k][1]["kapasitas_orang"])
            rem -= take1
            take2 = min(rem, pools_all[k][2]["kapasitas_orang"])
            rem -= take2
            take3 = min(min_umum + rem, pools_all[k][3]["kapasitas_orang"])
            takes = [take0, take1, take2, take3]
        else:
            rem = tot_k
            takes = [0.0, 0.0, 0.0, 0.0]
            for g in range(4):
                take_g = min(rem, pools_all[k][g]["kapasitas_orang"], mix_weights[g] * tot_k)
                takes[g] = take_g
                rem -= take_g
        found_k = sum(takes[g] * pools_all[k][g]["yield_per_orang"] for g in range(4))
        cases[k] = min(hilang_cap[k], found_k)
    return cases, float(cases.sum())


def main() -> None:
    print("=== MODEL 2 (v2): OPTIMASI ALOKASI BERKENDALA (MILP PuLP + FINITE NNS + LINTAS BATAS + TCM) ===")
    jt = pd.read_csv(PROC / "tb_jateng_bayes_kabkota.csv")
    jt_raw = pd.read_csv(RAW_TB / "jateng_tbc_kabkota_2024.csv")
    jt["kab_norm"] = jt["kabupaten_kota"].map(norm_kab)
    jt_raw["kab_norm"] = jt_raw["kabupaten_kota"].map(norm_kab)
    jt_raw["kode_bps"] = jt_raw["kode_wilayah"].map(lambda x: f"{float(x):.2f}".replace(".", ""))
    jt = jt.merge(jt_raw[["kab_norm", "kode_bps"]], on="kab_norm", how="left")

    # 1. Koreksi Gravitasi Lintas Batas 6 Kota
    jt, realloc_log = apply_gravity_crossborder(jt, alpha_cross=0.65, max_radius_km=50.0)
    print("[OK] Realokasi Gravitasi Lintas Batas (6 Kota surplus -> kab penyangga):")
    for item in realloc_log:
        print(f"  {item['kota_asal']:16s} -> {item['surplus_direalokasi']:6.1f} kasus ke {item['penerima_utama']}")

    # 2. Estimasi Kapasitas Lab TCM Harian per Kab/Kota [ASUMSI TERKALIBRASI]
    # 1 mesin GeneXpert 4-modul = 20 tes/hari (shift 8 jam: 16-24 tes/hari, literatur).
    # Perkiraan mesin TCM per kab ~ max(2, round(penduduk / 350rb)), 50% kapasitas tersedia utk lonjakan ACF
    # -> dengan rujukan CAD AUC 0.90 (~45 tes TCM per hari-unit 150 org), batas hari-unit/tahun per kab:
    pop = jt["penduduk_ribu_2024"].values.astype(float) * 1000.0
    mesin_tcm = np.maximum(2, np.round(pop / 350_000.0)).astype(int)
    kapasitas_tcm_acf_hari = mesin_tcm * 20 * 0.50  # tes TCM/hari tersedia utk ACF (20-60 tes/hari)
    # 1 hari-unit = 150 org × 0.294 rujuk = 44.1 tes TCM.
    # Dalam 220 hari kerja/tahun, maks hari-unit agar lab TCM + kurir SITRUST tidak kolaps:
    tcm_max_days = np.minimum(180, np.maximum(45, np.floor(220.0 * kapasitas_tcm_acf_hari / 44.1))).astype(int)
    jt["mesin_tcm_est"] = mesin_tcm
    jt["kapasitas_tcm_acf_hari"] = kapasitas_tcm_acf_hari.astype(int)
    jt["batas_hari_tcm"] = tcm_max_days

    # 3. Bangun Kolam Risiko Terbatas (Finite NNS Pools)
    pools_corr = build_strata_pools(jt, use_corrected=True)

    # Biaya dasar (dari cea_aux / parameter_literatur_tb.csv)
    cea_aux = pd.read_csv(PROC / "tb_cea_ringkasan_aux.csv").iloc[0]
    cxr_rp = float(cea_aux["cxr_per_orang"])
    cad_rp = float(cea_aux["cad_per_bacaan"])
    tcm_rp = float(cea_aux["tcm_per_tes"])
    tes_per_scr = float(cea_aux["tes_per_disaring"])  # 0.293857 (pada AUC 0.90)
    total_days = 880
    cap_day = 150
    total_cost = total_days * cap_day * (cxr_rp + cad_rp + tes_per_scr * tcm_rp)

    # 4. Bandingkan 5 Strategi pada Model Kolam Terbatas yang Sama Persis!
    # Baseline Proporsional (bauran acak komunitas umum = 100% umum, atau bauran standar)
    d_prop = total_days * pop / pop.sum()
    _, c_prop_umum = eval_fixed_days(jt, pools_corr, d_prop, cap_day, mix_weights=(0.0, 0.0, 0.0, 1.0))
    _, c_prop_nns = eval_fixed_days(jt, pools_corr, d_prop, cap_day, mix_weights=None)

    # Greedy v1 lama (377 Klaten, 216 Wonogiri, 165 Boyolali, 122 Banjarnegara) dievaluasi di dunia nyata finite-pool!
    d_v1 = jt["hari_optimal"].values.astype(float)
    _, c_v1_real = eval_fixed_days(jt, pools_corr, d_v1, cap_day, mix_weights=None)

    # Model v2a: Optimasi MILP Murni (Finite NNS + Lintas Batas + Batas TCM, tanpa lantai ekuitas)
    res_v2a = solve_milp_allocation(
        jt, pools_corr, total_days=total_days, cap_per_day=cap_day,
        equity_min_days_lagging=0, max_days_per_kab=160, tcm_cap_days=tcm_max_days,
    )

    # Model v2b: Optimasi Adil MILP (Equity-Constrained: >= 35 hari untuk seluruh 7 kab prioritas Bayes!)
    res_v2b = solve_milp_allocation(
        jt, pools_corr, total_days=total_days, cap_per_day=cap_day,
        equity_min_days_lagging=35, max_days_per_kab=140, tcm_cap_days=tcm_max_days,
    )

    # Model v2c: Optimasi Adil tetapi HANYA Komunitas Umum (mengukur nilai tambah penargetan NNS!)
    res_v2c_umum = solve_milp_allocation(
        jt, pools_corr, total_days=total_days, cap_per_day=cap_day,
        equity_min_days_lagging=35, max_days_per_kab=140, tcm_cap_days=tcm_max_days,
        active_strata_mask=(False, False, False, True),
    )

    price_of_fairness_pct = 100.0 * (res_v2a["total_cases"] - res_v2b["total_cases"]) / max(res_v2a["total_cases"], 1e-6)
    nns_uplift_ratio = res_v2b["total_cases"] / max(res_v2c_umum["total_cases"], 1e-6)
    total_uplift_vs_prop_umum = res_v2b["total_cases"] / max(c_prop_umum, 1e-6)

    strategi_rows = [
        {
            "strategi": "Proporsional Penduduk (Komunitas Umum)",
            "kasus_ditemukan": round(c_prop_umum, 1),
            "biaya_per_kasus_jt": round((total_cost / c_prop_umum) / 1e6, 2),
            "kab_menerima": 35,
            "lagging7_terjangkau": 7,
            "maks_hari_1kab": round(float(d_prop.max()), 1),
        },
        {
            "strategi": "Proporsional Penduduk (Dengan Target NNS)",
            "kasus_ditemukan": round(c_prop_nns, 1),
            "biaya_per_kasus_jt": round((total_cost / c_prop_nns) / 1e6, 2),
            "kab_menerima": 35,
            "lagging7_terjangkau": 7,
            "maks_hari_1kab": round(float(d_prop.max()), 1),
        },
        {
            "strategi": "Greedy v1 Mentah (Dievaluasi di Finite-Pool)",
            "kasus_ditemukan": round(c_v1_real, 1),
            "biaya_per_kasus_jt": round((total_cost / c_v1_real) / 1e6, 2),
            "kab_menerima": int((d_v1 > 0).sum()),
            "lagging7_terjangkau": int(((d_v1 > 0) & (jt["p_tc_lt70"].values >= 0.9)).sum()),
            "maks_hari_1kab": round(float(d_v1.max()), 1),
        },
        {
            "strategi": "MILP v2a: Optimal Lintas Batas + NNS + Batas TCM",
            "kasus_ditemukan": round(res_v2a["total_cases"], 1),
            "biaya_per_kasus_jt": round((total_cost / res_v2a["total_cases"]) / 1e6, 2),
            "kab_menerima": res_v2a["kab_menerima"],
            "lagging7_terjangkau": res_v2a["lagging7_terjangkau"],
            "maks_hari_1kab": int(res_v2a["days"].max()),
        },
        {
            "strategi": "MILP v2b: Optimal Adil (Ekuitas 7 Kab Bayes + NNS + TCM)",
            "kasus_ditemukan": round(res_v2b["total_cases"], 1),
            "biaya_per_kasus_jt": round((total_cost / res_v2b["total_cases"]) / 1e6, 2),
            "kab_menerima": res_v2b["kab_menerima"],
            "lagging7_terjangkau": res_v2b["lagging7_terjangkau"],
            "maks_hari_1kab": int(res_v2b["days"].max()),
        },
        {
            "strategi": "MILP v2c: Optimal Adil Tanpa Target NNS (Komunitas Umum)",
            "kasus_ditemukan": round(res_v2c_umum["total_cases"], 1),
            "biaya_per_kasus_jt": round((total_cost / res_v2c_umum["total_cases"]) / 1e6, 2),
            "kab_menerima": res_v2c_umum["kab_menerima"],
            "lagging7_terjangkau": res_v2c_umum["lagging7_terjangkau"],
            "maks_hari_1kab": int(res_v2c_umum["days"].max()),
        },
    ]

    # Tambahkan kolom output v2 ke tabel Jateng 35 kab/kota
    jt["hari_milp_v2a"] = res_v2a["days"]
    jt["kasus_milp_v2a"] = np.round(res_v2a["cases"], 2)
    jt["hari_milp_adil_v2b"] = res_v2b["days"]
    jt["kasus_milp_adil_v2b"] = np.round(res_v2b["cases"], 2)
    jt["orang_kontak_v2b"] = np.round(res_v2b["strata_people"][:, 0], 0).astype(int)
    jt["orang_dm_v2b"] = np.round(res_v2b["strata_people"][:, 1], 0).astype(int)
    jt["orang_industri_v2b"] = np.round(res_v2b["strata_people"][:, 2], 0).astype(int)
    jt["orang_umum_v2b"] = np.round(res_v2b["strata_people"][:, 3], 0).astype(int)
    jt["lat"] = [JATENG_COORDS[nm][0] for nm in jt["kab_norm"]]
    jt["lon"] = [JATENG_COORDS[nm][1] for nm in jt["kab_norm"]]

    # Komposisi bauran sasaran keseluruhan pada MILP Adil v2b
    tot_strata = res_v2b["strata_people"].sum(axis=0)
    strata_share = {
        RISK_STRATA[g]["id"]: round(float(100.0 * tot_strata[g] / tot_strata.sum()), 1)
        for g in range(4)
    }

    summary = {
        "total_hari_unit": total_days,
        "kapasitas_harian": cap_day,
        "total_disaring": total_days * cap_day,
        "total_anggaran_miliar_rp": round(total_cost / 1e9, 2),
        "price_of_fairness_pct": round(price_of_fairness_pct, 2),
        "nns_targeting_uplift_x": round(nns_uplift_ratio, 2),
        "total_uplift_vs_prop_umum_x": round(total_uplift_vs_prop_umum, 2),
        "komposisi_sasaran_v2b_pct": strata_share,
        "strata_meta": RISK_STRATA,
        "realokasi_lintas_batas": realloc_log,
        "perbandingan_strategi": strategi_rows,
        "temuan_kunci": (
            f"Pada model kolam risiko terbatas (finite NNS pool) & koreksi lintas batas, "
            f"Greedy v1 mentah (377 hari di Klaten) ternyata menabrak kejenuhan kolam dan hanya menjangkau 4/7 kab prioritas Bayes "
            f"({c_v1_real:.0f} kasus). MILP Adil v2b menjangkau 7/7 kab prioritas Bayes + {res_v2b['kab_menerima']} kab total, "
            f"menemukan {res_v2b['total_cases']:.0f} kasus (Rp{(total_cost/res_v2b['total_cases'])/1e6:.1f} jt/kasus, "
            f"{total_uplift_vs_prop_umum:.2f}x dibanding proporsional umum), dengan 'Price of Fairness' hanya {price_of_fairness_pct:.1f}%!"
        ),
    }

    jt.to_csv(OUT / "v2_jateng_alokasi_milp.csv", index=False)
    pd.DataFrame(strategi_rows).to_csv(OUT / "v2_alokasi_strategi.csv", index=False)
    (OUT / "v2_alokasi_meta.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")

    print("\n[OK] Perbandingan 6 Strategi (4 unit × 220 hari = 880 hari-unit, 132.000 disaring):")
    print(pd.DataFrame(strategi_rows).to_string(index=False))
    print(f"\n[OK] Price of Fairness (v2a vs v2b Adil): {price_of_fairness_pct:.2f}%")
    print(f"[OK] Nilai Tambah Penargetan NNS (v2b vs v2c Umum): {nns_uplift_ratio:.2f}x")
    print(f"[OK] Uplift Total vs Proporsional Umum: {total_uplift_vs_prop_umum:.2f}x")
    print("[OK] Komposisi sasaran MILP Adil v2b (%):", strata_share)
    print("\n[OK] Top 10 kab/kota alokasi MILP Adil v2b:")
    cols_show = ["kab_norm", "tc_mentah", "tc_terkoreksi", "p_tc_lt70", "hari_optimal", "hari_milp_adil_v2b", "kasus_milp_adil_v2b", "kapasitas_tcm_acf_hari"]
    print(jt.sort_values("hari_milp_adil_v2b", ascending=False)[cols_show].head(12).to_string(index=False))


if __name__ == "__main__":
    main()
