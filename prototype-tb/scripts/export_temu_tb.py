"""Build static analytics bundle `public/data/temu_tb.json` from notebook outputs.

Reads only CSV/JSON/MD outputs produced by `analysis/03_TB_KASUS_HILANG_EndToEnd.ipynb`
and validates claims via `cek_klaim.py`.

Run from `prototype-tb/`:
  python -X utf8 scripts/export_temu_tb.py
"""

from __future__ import annotations

import hashlib
import json
import math
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]
ANALYSIS = ROOT / "analysis"
PROC = ANALYSIS / "data" / "processed"
RAW_TB = ANALYSIS / "data" / "raw_gonogo" / "tb"
SHARED = ANALYSIS / "data" / "shared"
EXP = ANALYSIS / "exports"
OUT_JSON = Path(__file__).resolve().parents[1] / "public" / "data" / "temu_tb.json"

SOLO_RAYA = {
    "Kota Surakarta",
    "Kab. Klaten",
    "Kab. Sukoharjo",
    "Kab. Karanganyar",
    "Kab. Boyolali",
    "Kab. Wonogiri",
    "Kab. Sragen",
}


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def clean_num(val: object, ndigits: int | None = None) -> float | None:
    if val is None:
        return None
    try:
        f = float(val)
    except (TypeError, ValueError):
        return None
    if math.isnan(f) or math.isinf(f):
        return None
    return round(f, ndigits) if ndigits is not None else f


def clean_year_proj(val: object) -> float | None:
    f = clean_num(val, 1)
    if f is None or f >= 9000:
        return None
    return f


def norm_kab(name: str) -> str:
    s = re.sub(r"\s+", " ", str(name).strip())
    s = re.sub(r"^(Kab|Kota)\.\s*", r"\1. ", s)
    return s


def parse_claims(claims_path: Path) -> tuple[list[dict], list[str]]:
    text = claims_path.read_text(encoding="utf-8")
    claims: list[dict] = []
    forbidden: list[str] = []
    idx = 0
    for line in text.splitlines():
        s = line.strip()
        if s.startswith("|") and not s.startswith("|---") and not s.startswith("| Klaim"):
            parts = [p.strip() for p in s.strip("|").split("|")]
            if len(parts) >= 4:
                idx += 1
                lbl = parts[2].replace("`", "").strip("[]").strip()
                claims.append(
                    {
                        "id": f"K-{idx:02d}",
                        "klaim": parts[0],
                        "nilai": parts[1],
                        "label": lbl,
                        "seksi": parts[3],
                    }
                )
        elif s.startswith("**Tidak boleh diklaim"):
            body = s.split(":**", 1)[-1].strip()
            for item in body.split(";"):
                cleaned = item.strip().rstrip(".")
                if cleaned:
                    forbidden.append(cleaned)
    return claims, forbidden


def nilai(v, label: str, sumber: str, seksi: str | None = None, lo=None, hi=None, klaim_id: str | None = None) -> dict:
    d: dict = {"v": v, "label": label, "sumber": sumber}
    if seksi:
        d["seksi"] = seksi
    if lo is not None:
        d["lo"] = lo
    if hi is not None:
        d["hi"] = hi
    if klaim_id:
        d["klaim_id"] = klaim_id
    return d


def build() -> dict:
    nb_path = ANALYSIS / "03_TB_KASUS_HILANG_EndToEnd.ipynb"
    claims_path = EXP / "CLAIMS_REGISTER_TB.md"
    bundle_orig = json.loads((EXP / "tb_kasus_hilang.json").read_text(encoding="utf-8"))
    repro = json.loads((EXP / "REPRO_TB.json").read_text(encoding="utf-8"))

    who = pd.read_csv(PROC / "tb_who_idn_2000_2024.csv")
    who["celah"] = who["e_inc_num"] - who["c_newinc"]
    who["celah_lo"] = (who["e_inc_num_lo"] - who["c_newinc"]).clip(lower=0)
    who["celah_hi"] = (who["e_inc_num_hi"] - who["c_newinc"]).clip(lower=0)
    who["mort_100k"] = who["e_mort_num"] / who["e_pop_num"] * 1e5
    w24 = who[who["year"] == 2024].iloc[0]

    tc_bps = pd.read_csv(RAW_TB / "bps_tbc_prov_2024_2025.csv")
    tc_nas = tc_bps[tc_bps["provinsi"] == "Indonesia"].iloc[0]

    prov_df = pd.read_csv(PROC / "tb_provinsi_38_master.csv")
    master_38 = pd.read_csv(SHARED / "master_wilayah_38.csv")[["provinsi", "kode_bps"]]
    tri_df = pd.read_csv(PROC / "tb_triangulasi_dx_notifikasi_34.csv")
    paf_df = pd.read_csv(PROC / "tb_paf_provinsi_38.csv")
    tc90_df = pd.read_csv(PROC / "tb_proyeksi_tc90_provinsi.csv")
    mc_df = pd.read_csv(PROC / "tb_montecarlo_kasus_hilang_2022.csv")

    jt_bayes = pd.read_csv(PROC / "tb_jateng_bayes_kabkota.csv")
    jt_raw = pd.read_csv(RAW_TB / "jateng_tbc_kabkota_2024.csv")
    jt_raw["kab_norm"] = jt_raw["kabupaten_kota"].map(norm_kab)
    jt_raw["kode_bps"] = jt_raw["kode_wilayah"].map(lambda x: f"{float(x):.2f}".replace(".", ""))
    kode_map = dict(zip(jt_raw["kab_norm"], jt_raw["kode_bps"]))

    proj_seri_df = pd.read_csv(PROC / "tb_proyeksi_nasional_seri.csv")
    sken_seri_df = pd.read_csv(PROC / "tb_skenario_transmisi_seri.csv")
    sken_tab_df = pd.read_csv(PROC / "tb_model_transmisi_skenario.csv")
    sweep_df = pd.read_csv(PROC / "tb_sweep_cdr.csv")
    cea_tab_df = pd.read_csv(PROC / "tb_cea_kasus_dasar.csv")
    cea_ceac_df = pd.read_csv(PROC / "tb_cea_ceac.csv")
    cea_tor_df = pd.read_csv(PROC / "tb_cea_tornado.csv")
    cea_aux = pd.read_csv(PROC / "tb_cea_ringkasan_aux.csv").iloc[0]

    val_cad_df = pd.read_csv(PROC / "tb_validasi_cad.csv")
    roc_val_df = pd.read_csv(PROC / "tb_cad_roc_val.csv")
    kal_val_df = pd.read_csv(PROC / "tb_cad_kalibrasi_val.csv")
    dca_val_df = pd.read_csv(PROC / "tb_cad_dca_val.csv")
    ssz_df = pd.read_csv(PROC / "tb_cad_ukuran_sampel.csv")

    ev_df = pd.read_csv(PROC / "tb_kausal_evalue.csv")
    cek_df = pd.read_csv(PROC / "tb_kausal_penyesuaian.csv")
    nas_rf_df = pd.read_csv(PROC / "tb_faktor_risiko_nasional.csv")
    hip_df = pd.read_csv(EXP / "REGISTER_HIPOTESIS_TB.csv")
    par_df = pd.read_csv(RAW_TB / "parameter_literatur_tb.csv")

    # V2 4-layer modeling outputs
    V2 = PROC / "v2"
    v2_prov_df = pd.read_csv(V2 / "v2_provinsi_38_match.csv")
    v2_spasial = json.loads((V2 / "v2_spasial_sar_38.json").read_text(encoding="utf-8"))
    v2_trans_seri = pd.read_csv(V2 / "v2_transmisi_seri.csv")
    v2_trans_ring = pd.read_csv(V2 / "v2_transmisi_ringkasan.csv")
    v2_trans_sweep = pd.read_csv(V2 / "v2_transmisi_sweep_cdr.csv")
    v2_trans_meta = json.loads((V2 / "v2_transmisi_meta.json").read_text(encoding="utf-8"))
    v2_jt_milp = pd.read_csv(V2 / "v2_jateng_alokasi_milp.csv")
    v2_alok_meta = json.loads((V2 / "v2_alokasi_meta.json").read_text(encoding="utf-8"))
    # Gunakan nama publik pada catatan profil tanpa mengubah arsip model atau manifes v2.
    v2_cad_meta = json.loads(
        (V2 / "v2_cad_model3_meta.json").read_text(encoding="utf-8").replace("Menunjukkan TEMU-TB", "Menunjukkan TB Catch")
    )
    v2_ltfu = json.loads((V2 / "v2_ltfu_tsr_tpt_dppm.json").read_text(encoding="utf-8"))

    v2_prov_map = {str(r.provinsi): r for r in v2_prov_df.itertuples(index=False)}
    v2_jt_map = {norm_kab(r.kab_norm): r for r in v2_jt_milp.itertuples(index=False)}

    claims, forbidden = parse_claims(claims_path)

    # Assemble nasional.proyeksi
    proyeksi_list = []
    for ind in ("Insidensi", "Kematian"):
        sub = proj_seri_df[proj_seri_df["indikator"] == ind].sort_values("tahun")
        r0 = sub.iloc[0]
        proyeksi_list.append(
            {
                "indikator": ind,
                "tahun": [int(x) for x in sub["tahun"]],
                "fc": [round(float(x), 2) for x in sub["fc"]],
                "lo": [round(float(x), 2) for x in sub["lo"]],
                "hi": [round(float(x), 2) for x in sub["hi"]],
                "target": round(float(r0["target"]), 2),
                "laju_dibutuhkan": round(float(r0["laju_dibutuhkan"]), 4),
                "laju_historis": round(float(r0["laju_historis"]), 4),
                "p_hit": round(float(r0["p_hit"]), 4),
            }
        )

    proj_inc = next(p for p in proyeksi_list if p["indikator"] == "Insidensi")
    proj_mort = next(p for p in proyeksi_list if p["indikator"] == "Kematian")

    # Compute exact national helper values matching CLAIMS_REGISTER_TB.md
    cum_celah = int(who[who["year"] >= 2015]["celah"].sum())
    need90_2024 = int(round(0.9 * float(w24["e_inc_num"]) - float(w24["c_newinc"])))
    n_tc90_2025 = int((prov_df["tc_2025"] >= 90).sum())
    n_tc90_2030 = int((tc90_df["A_laju_nasional"] <= 2030).sum())
    rasio_dx_nas = round(float(tri_df["dx_survei"].sum()) / float(who[who["year"] == 2023]["c_newinc"].iloc[0]), 2)

    from scipy import stats

    rho_p0 = round(float(stats.spearmanr(prov_df["tc_2025"], prov_df["p0"])[0]), 2)
    rho_ipm = round(float(stats.spearmanr(prov_df["tc_2025"], prov_df["ipm"])[0]), 2)
    rho_2425 = round(float(stats.spearmanr(prov_df["tc_2024"], prov_df["tc_2025"])[0]), 2)

    # Optimal vs proportional gain from default Jateng params
    pop_k = jt_bayes["penduduk_ribu_2024"].values * 1000.0
    m_k = jt_bayes["hilang"].values.astype(float)
    d_opt = jt_bayes["hari_optimal"].values.astype(float)
    d_pop = 880.0 * pop_k / pop_k.sum()
    f_opt = float(np.sum(m_k * (1.0 - np.exp(-150.0 * 10.0 * d_opt / pop_k))))
    f_pop = float(np.sum(m_k * (1.0 - np.exp(-150.0 * 10.0 * d_pop / pop_k))))
    gain_pct = round((f_opt / f_pop - 1.0) * 100.0, 1)

    # Merge province tables
    prov_m = (
        prov_df.merge(master_38, on="provinsi", how="left")
        .merge(
            tri_df[["provinsi", "rasio_dx_notif", "tipe_celah"]].rename(columns={"provinsi": "provinsi_induk_34"}),
            on="provinsi_induk_34",
            how="left",
        )
        .merge(paf_df[["provinsi", "paf_dm", "paf_rokok", "paf_gabungan"]], on="provinsi", how="left")
        .merge(tc90_df[["provinsi", "A_laju_nasional", "B_laju_campuran"]], on="provinsi", how="left")
    )

    provinsi_list = []
    for r in prov_m.itertuples(index=False):
        v2p = v2_prov_map[str(r.provinsi)]
        is_dob = bool(v2p.dob_2022)
        provinsi_list.append(
            {
                "provinsi": str(r.provinsi),
                "kode_bps": str(int(r.kode_bps)).zfill(2),
                "provinsi_induk_34": str(r.provinsi_induk_34),
                "wilayah": str(r.wilayah),
                "tc_2024": round(float(r.tc_2024), 1),
                "tc_2025": round(float(r.tc_2025), 1),
                "tsr_2025": round(float(r.tsr_2025), 1),
                "hilang_pct_2025": round(float(r.hilang_pct_2025), 1),
                "berhasil_per100": round(float(r.berhasil_per100), 2),
                "ipm": round(float(r.ipm), 2),
                "p0": round(float(r.p0), 2),
                "kepadatan": round(float(r.kepadatan), 1),
                "tipologi": str(r.tipologi),
                "lisa": str(r.lisa),
                "lisa_fdr": bool(r.lisa_fdr),
                "kaya_tapi_hilang": bool(r.kaya_tapi_hilang),
                "dob_2022": is_dob,
                "tipe_celah": str(v2p.tipe_celah_v2),
                "rasio_dx_notif": None if is_dob else clean_num(r.rasio_dx_notif, 3),
                "segmen_match": str(v2p.segmen_match),
                "segmen_nama": str(v2p.segmen_nama),
                "paket_intervensi": str(v2p.paket_intervensi),
                "kanal_utama": str(v2p.kanal_utama),
                "indeks_keterpencilan": round(float(v2p.indeks_keterpencilan), 2),
                "jarak_hub_km": round(float(v2p.jarak_hub_km), 0),
                "paf_dm": round(float(r.paf_dm), 2),
                "paf_rokok": round(float(r.paf_rokok), 2),
                "paf_gabungan": round(float(r.paf_gabungan), 2),
                "tahun_tc90_A": clean_year_proj(r.A_laju_nasional),
                "tahun_tc90_B": clean_year_proj(r.B_laju_campuran),
            }
        )

    # Assemble Jateng 35 kab/kota
    jateng_list = []
    for r in jt_bayes.itertuples(index=False):
        name = norm_kab(r.kabupaten_kota)
        kode = kode_map.get(name)
        if not kode:
            raise KeyError(f"Kode BPS tidak ditemukan untuk {name}")
        tc_m = float(r.tc_mentah)
        v2k = v2_jt_map[name]
        rec = {
            "kode_bps": kode,
            "kab_kota": name,
            "estimasi": int(r.estimasi_kasus),
            "penemuan": int(r.penemuan_kasus),
            "penduduk": int(round(float(r.penduduk_ribu_2024) * 1000)),
            "success_rate": round(float(r.success_rate), 1),
            "tc_mentah": round(tc_m, 2),
            "tc_terkoreksi": round(float(v2k.tc_terkoreksi), 2),
            "hilang_terkoreksi": round(float(v2k.hilang_terkoreksi), 1),
            "tc_post": round(float(r.tc_post), 2),
            "tc_lo": round(float(r.tc_post_lo), 2),
            "tc_hi": round(float(r.tc_post_hi), 2),
            "p_tc_lt70": round(float(r.p_tc_lt70), 4),
            "artefak_kota": bool(name.startswith("Kota") and tc_m > 100.0),
            "hari_optimal": int(round(float(r.hari_optimal))),
            "kasus_ditemukan_opt": round(float(r.kasus_ditemukan_opt), 2),
            "porsi_hari_median": round(float(r.porsi_hari_median), 4),
            "mesin_tcm_est": int(v2k.mesin_tcm_est),
            "kapasitas_tcm_acf_hari": int(v2k.kapasitas_tcm_acf_hari),
            "batas_hari_tcm": int(v2k.batas_hari_tcm),
            "hari_milp_adil_v2b": int(v2k.hari_milp_adil_v2b),
            "kasus_milp_adil_v2b": round(float(v2k.kasus_milp_adil_v2b), 2),
            "orang_kontak_v2b": int(v2k.orang_kontak_v2b),
            "orang_dm_v2b": int(v2k.orang_dm_v2b),
            "orang_industri_v2b": int(v2k.orang_industri_v2b),
            "orang_umum_v2b": int(v2k.orang_umum_v2b),
            "lat": round(float(v2k.lat), 4),
            "lon": round(float(v2k.lon), 4),
        }
        if name in SOLO_RAYA:
            rec["kawasan"] = "Solo Raya"
        jateng_list.append(rec)

    # Skenario per tahun
    skenario_list = []
    for sk_name, grp in sken_seri_df.groupby("skenario", sort=False):
        g = grp.sort_values("tahun")
        skenario_list.append(
            {
                "skenario": str(sk_name),
                "tahun": [int(x) for x in g["tahun"]],
                "insidensi": [round(float(x), 2) for x in g["inc_100k"]],
                "kematian": [round(float(x), 2) for x in g["mort_100k"]],
                "notif_per_insidensi": [round(float(x), 3) for x in g["notif_per_inc"]],
            }
        )

    skenario_ringkasan = [
        {
            "skenario": str(r.skenario),
            "insidensi_2030": round(float(r.insidensi_2030), 1),
            "kematian_2030": round(float(r.kematian_2030), 2),
            "notif_per_insidensi_2030": round(float(r.notif_per_insidensi_2030), 3),
            "kasus_dicegah_2025_35": round(float(r.kasus_dicegah_2025_35), 0),
            "kematian_dicegah_2025_35": round(float(r.kematian_dicegah_2025_35), 0),
        }
        for r in sken_tab_df.itertuples(index=False)
    ]

    gdp = float(cea_aux["gdp_kapita_rp"])
    cea_tabel = []
    for _, row in cea_tab_df.iterrows():
        strat = str(row.iloc[0])
        cea_tabel.append(
            {
                "strategi": strat,
                "kasus": round(float(row["kasus"]), 2),
                "tes": round(float(row["tes"]), 1),
                "biaya": round(float(row["biaya"]), 0),
                "daly": round(float(row["daly"]), 2),
                "dth": round(float(row["dth"]), 2),
                "sec": round(float(row["sec"]), 2),
                "biaya_per_kasus": round(float(row["biaya_per_kasus"]), 0),
                "icer_vs_pasif": round(float(row["icer_vs_pasif"]), 0),
                "icer_inkremental": clean_num(row["icer_inkremental"], 0),
                "icer_xpdb": round(float(row["icer_vs_pasif"]) / gdp, 4),
            }
        )

    ceac_seri = {
        col: [round(float(v), 4) for v in cea_ceac_df[col]]
        for col in cea_ceac_df.columns
        if col != "wtp_x_pdb"
    }

    cea_tornado = [
        {
            "parameter": str(r.parameter),
            "icer_lo": round(float(r.icer_lo), 4),
            "icer_hi": round(float(r.icer_hi), 4),
            "rentang": round(float(r.rentang), 4),
            "icer_dasar": round(float(r.icer_dasar), 4),
        }
        for r in cea_tor_df.itertuples(index=False)
    ]

    val_ringkasan = [
        {
            "nama": str(r.nama),
            "n": int(r.n),
            "prev": round(float(r.prev), 4),
            "auc": round(float(r.auc), 4),
            "auc_lo": round(float(r.auc_lo), 4),
            "auc_hi": round(float(r.auc_hi), 4),
            "ambang": round(float(r.ambang), 4),
            "sens": round(float(r.sens), 4),
            "sens_lo": round(float(r.sens_lo), 4),
            "spec": round(float(r.spec), 4),
            "spec_lo": round(float(r.spec_lo), 4),
            "spec_hi": round(float(r.spec_hi), 4),
            "lolos_tpp": bool(r.lolos_tpp),
            "brier": round(float(r.brier), 4),
            "brier_platt": round(float(cea_aux["brier_platt"]), 4),
            "kal_slope": round(float(r.kal_slope), 3),
            "kal_intercept": round(float(r.kal_intercept), 3),
        }
        for r in val_cad_df.itertuples(index=False)
    ]

    # Assemble v2 transmission series compactly
    v2_trans_seri_list = []
    for sk_name, grp in v2_trans_seri.groupby("skenario", sort=False):
        g = grp.sort_values("tahun")
        v2_trans_seri_list.append(
            {
                "skenario": str(sk_name),
                "tahun": [int(x) for x in g["tahun"]],
                "insidensi": [round(float(x), 1) for x in g["inc_100k"]],
                "kematian": [round(float(x), 2) for x in g["mort_100k"]],
                "laten_pct": [round(float(x), 1) for x in g["lat_prev_pct"]],
            }
        )

    out = {
        "meta": {
            "versi": "2.0.0",
            "dibuat": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "notebook_sha": sha256_file(nb_path),
            "klaim_sha": sha256_file(claims_path),
        },
        "nasional": {
            "kpi": {
                "estimasi_2024": nilai(
                    int(w24["e_inc_num"]),
                    "DATA RESMI",
                    "WHO Global Tuberculosis Report 2025 (data 2024)",
                    "Seksi 2",
                    lo=int(w24["e_inc_num_lo"]),
                    hi=int(w24["e_inc_num_hi"]),
                    klaim_id="K-01",
                ),
                "notifikasi_2024": nilai(
                    int(w24["c_newinc"]),
                    "DATA RESMI",
                    "WHO GTB / Kemenkes RI (notifikasi 2024)",
                    "Seksi 2",
                    klaim_id="K-03",
                ),
                "celah_2024": nilai(
                    int(w24["celah"]),
                    "HASIL HITUNG TIM",
                    "Estimasi WHO 2024 dikurangi notifikasi resmi 2024",
                    "Seksi 2",
                    lo=int(w24["celah_lo"]),
                    hi=int(w24["celah_hi"]),
                    klaim_id="K-04",
                ),
                "kematian_2024": nilai(
                    int(w24["e_mort_num"]),
                    "DATA RESMI",
                    "WHO Global Tuberculosis Report 2025 (data 2024)",
                    "Seksi 2",
                    lo=int(w24["e_mort_num_lo"]),
                    hi=int(w24["e_mort_num_hi"]),
                    klaim_id="K-02",
                ),
                "tc_2025": nilai(
                    round(float(tc_nas["tc_2025"]), 1),
                    "DATA RESMI",
                    "BPS — Treatment Coverage TBC 2025",
                    "Seksi 3",
                    klaim_id="K-07",
                ),
            },
            "tambahan": {
                "akumulasi_celah_2015_2024": nilai(cum_celah, "HASIL HITUNG TIM", "WHO GTB 2015–2024", "Seksi 2", klaim_id="K-05"),
                "tambahan_cdr90_2024": nilai(need90_2024, "HASIL HITUNG TIM", "0,9 × estimasi − notifikasi 2024", "Seksi 2", klaim_id="K-06"),
                "provinsi_tc90_2025": nilai(n_tc90_2025, "DATA RESMI", "BPS TC 2025 (38 provinsi)", "Seksi 3", klaim_id="K-08"),
                "tsr_2025": nilai(round(float(tc_nas["tsr_2025"]), 1), "DATA RESMI", "BPS — Treatment Success Rate TBC 2025", "Seksi 9"),
                "laju_dibutuhkan_insidensi": nilai(round(proj_inc["laju_dibutuhkan"] * 100, 1), "HASIL HITUNG TIM", "Perpres 67/2021 target 65/100k dari 2024", "Seksi 15", klaim_id="K-22"),
                "laju_historis_insidensi": nilai(round(proj_inc["laju_historis"] * 100, 1), "HASIL HITUNG TIM", "CAGR insidensi WHO 2015–2024", "Seksi 15", klaim_id="K-22"),
                "insidensi_2030_proj": nilai(
                    round(proj_inc["fc"][-1], 0),
                    "SIMULASI",
                    "Holt damped trend (bootstrap 4.000 simulasi)",
                    "Seksi 15",
                    lo=round(proj_inc["lo"][-1], 0),
                    hi=round(proj_inc["hi"][-1], 0),
                    klaim_id="K-21",
                ),
                "kematian_2030_proj": nilai(
                    round(proj_mort["fc"][-1], 1),
                    "SIMULASI",
                    "Holt damped trend (bootstrap 4.000 simulasi)",
                    "Seksi 15",
                    lo=round(proj_mort["lo"][-1], 1),
                    hi=round(proj_mort["hi"][-1], 1),
                    klaim_id="K-23",
                ),
                "provinsi_tc90_2030_nas": nilai(n_tc90_2030, "SIMULASI", "Proyeksi logit TC laju nasional", "Seksi 15", klaim_id="K-24"),
                "rasio_dx_notif_nasional": nilai(rasio_dx_nas, "HASIL HITUNG TIM", "Diagnosis SKI 2023 (EBLUP) ÷ notifikasi 2023", "Seksi 16a", klaim_id="K-25"),
                "rho_tc_kemiskinan": nilai(rho_p0, "HASIL HITUNG TIM", "Spearman 38 provinsi (ekologis)", "Seksi 6", klaim_id="K-11"),
                "rho_tc_ipm": nilai(rho_ipm, "HASIL HITUNG TIM", "Spearman 38 provinsi (ekologis)", "Seksi 6", klaim_id="K-12"),
                "rho_tc_24_25": nilai(rho_2425, "HASIL HITUNG TIM", "Stabilitas peringkat TC 2024–2025", "Seksi 3", klaim_id="K-13"),
                "beban_ekonomi_2024_triliun": nilai(
                    round(float(cea_aux["beban_med_triliun"]), 0),
                    "SIMULASI",
                    "Valuasi DALY kasus hilang 2024 (1× PDB/kapita)",
                    "Seksi 19",
                    lo=round(float(cea_aux["beban_p5_triliun"]), 0),
                    hi=round(float(cea_aux["beban_p95_triliun"]), 0),
                    klaim_id="K-33",
                ),
                "icer_cad_xpdb": nilai(
                    round(float(cea_aux["icer_d_med_xpdb"]), 2),
                    "SIMULASI",
                    "PSA 5.000 simulasi CEA rontgen+CAD vs pasif",
                    "Seksi 19",
                    lo=round(float(cea_aux["icer_d_p5_xpdb"]), 2),
                    hi=round(float(cea_aux["icer_d_p95_xpdb"]), 2),
                    klaim_id="K-32",
                ),
                "icer_cad_p_lt1": nilai(round(float(cea_aux["icer_d_p_lt1"]) * 100, 0), "SIMULASI", "P(ICER < 1× PDB/kapita)", "Seksi 19", klaim_id="K-32"),
                "optimal_vs_prop_pct": nilai(round(gain_pct, 0), "SIMULASI", "Optimasi greedy vs proporsional penduduk (Jateng)", "Seksi 11", klaim_id="K-19"),
            },
            "who_seri": [
                {
                    "tahun": int(r.year),
                    "estimasi": int(r.e_inc_num),
                    "lo": int(r.e_inc_num_lo),
                    "hi": int(r.e_inc_num_hi),
                    "notifikasi": int(r.c_newinc),
                    "kematian": int(r.e_mort_num),
                    "inc_100k": round(float(r.e_inc_100k), 1),
                    "mort_100k": round(float(r.mort_100k), 2),
                    "celah": int(r.celah),
                }
                for r in who.itertuples(index=False)
            ],
            "proyeksi": proyeksi_list,
            "faktor_risiko": [
                {
                    "faktor": str(r.faktor),
                    "kelompok": str(r.kelompok),
                    "kasus": int(round(float(r.kasus))),
                    "lo": int(round(float(r.lo))),
                    "hi": int(round(float(r.hi))),
                    "porsi_insidensi": round(float(r.porsi_insidensi), 3),
                }
                for r in nas_rf_df.itertuples(index=False)
            ],
        },
        "provinsi": provinsi_list,
        "montecarlo_2022": [
            {
                "provinsi": str(r.provinsi),
                "median": round(float(r.hilang_med), 0),
                "p5": round(float(r.hilang_p5), 0),
                "p95": round(float(r.hilang_p95), 0),
                "p_top5": round(float(r.p_top5), 4),
                "hilang_kemenkes_2022": round(float(r.hilang_kemenkes_2022), 0),
            }
            for r in mc_df.sort_values("hilang_med", ascending=False).itertuples(index=False)
        ],
        "triangulasi": [
            {
                "provinsi": str(r.provinsi),
                "tc_2022": round(float(r.tc_2022), 1),
                "rasio_dx_notif": round(float(r.rasio_dx_notif), 3),
                "tipe_celah": str(r.tipe_celah),
                "dx_eblup_pct": round(float(r.dx_eblup_pct), 3),
                "notif_2023_proksi": round(float(r.notif_2023_proksi), 0),
                "dx_survei": round(float(r.dx_survei), 0),
            }
            for r in tri_df.sort_values("rasio_dx_notif", ascending=False).itertuples(index=False)
        ],
        "jateng": jateng_list,
        "alokasi_default": {
            "unit": int(bundle_orig["asumsi_optimasi"]["unit"]),
            "hari": int(bundle_orig["asumsi_optimasi"]["hari"]),
            "c": int(bundle_orig["asumsi_optimasi"]["c"]),
            "eps": float(bundle_orig["asumsi_optimasi"]["eps"]),
        },
        "biaya": {
            "cxr_per_orang": round(float(cea_aux["cxr_per_orang"]), 2),
            "cad_per_bacaan": round(float(cea_aux["cad_per_bacaan"]), 2),
            "tcm_per_tes": round(float(cea_aux["tcm_per_tes"]), 2),
            "tes_per_disaring": round(float(cea_aux["tes_per_disaring"]), 6),
            "gdp_kapita_rp": round(gdp, 0),
        },
        "skenario": skenario_list,
        "skenario_ringkasan": skenario_ringkasan,
        "sweep_cdr": [
            {"cdr": round(float(r.cdr), 3), "insidensi_2030": round(float(r.insidensi_2030), 2)}
            for r in sweep_df.itertuples(index=False)
        ],
        "cea": {
            "tabel": cea_tabel,
            "ceac": {
                "wtp_x_pdb": [round(float(x), 3) for x in cea_ceac_df["wtp_x_pdb"]],
                "seri": ceac_seri,
            },
            "tornado": cea_tornado,
        },
        "validasi_cad": {
            "ringkasan": val_ringkasan,
            "roc": [
                {"ambang": round(float(r.ambang), 5), "se": round(float(r.se), 4), "sp": round(float(r.sp), 4)}
                for r in roc_val_df.itertuples(index=False)
            ],
            "kalibrasi": [
                {
                    "desil": int(r.desil),
                    "pred_mentah": round(float(r.pred_mentah), 4),
                    "obs_mentah": round(float(r.obs_mentah), 4),
                    "pred_platt": round(float(r.pred_platt), 4),
                    "obs_platt": round(float(r.obs_platt), 4),
                }
                for r in kal_val_df.itertuples(index=False)
            ],
            "dca": [
                {"pt": round(float(r.pt), 4), "nb_model": round(float(r.nb_model), 5), "nb_semua": round(float(r.nb_semua), 5)}
                for r in dca_val_df.itertuples(index=False)
            ],
            "ukuran_sampel": [
                {
                    "prevalensi": float(row["prevalensi"]),
                    "presisi": float(row["presisi_+-"]),
                    "n_tb": int(row["n_TB_dibutuhkan"]),
                    "n_total_sens": int(row["n_total_untuk_sens"]),
                    "n_total_spec": int(row["n_total_untuk_spec"]),
                }
                for _, row in ssz_df.iterrows()
            ],
        },
        "kausal": {
            "evalue": [
                {
                    "kovariat": str(row.iloc[0]),
                    "rr": round(float(row["RR~sqrt(OR)"]), 3),
                    "ci_lo": round(float(row["CI_lo"]), 3),
                    "ci_hi": round(float(row["CI_hi"]), 3),
                    "e_titik": round(float(row["E_value_titik"]), 3),
                    "e_ci": round(float(row["E_value_CI"]), 3),
                }
                for _, row in ev_df.iterrows()
            ],
            "penyesuaian": [
                {"himpunan": str(r.himpunan_penyesuaian), "valid": bool(r.menutup_pintu_belakang)}
                for r in cek_df.itertuples(index=False)
            ],
        },
        "hipotesis": [
            {
                "id": str(row["id"]),
                "hipotesis": str(row["hipotesis"]),
                "uji": str(row["uji"]),
                "p": round(float(row["p"]), 5),
                "status": str(row["status"]),
                "q_bh": round(float(row["q_BH_semua"]), 5),
                "p_holm": clean_num(row["p_Holm_konfirmatori"], 5),
                "signifikan": bool(row["signifikan_q<0.10"]),
            }
            for _, row in hip_df.iterrows()
        ],
        "parameter": [
            {
                "kode": str(r.kode),
                "nilai": float(r.nilai),
                "lo": float(r.lo),
                "hi": float(r.hi),
                "satuan": str(r.satuan),
                "label": str(r.label),
                "sumber": str(r.sumber),
            }
            for r in par_df.itertuples(index=False)
        ],
        "klaim": claims,
        "larangan_klaim": forbidden,
        "repro": repro,
        "modeling_v2": {
            "spasial_kausal": v2_spasial,
            "transmisi": {
                "meta": v2_trans_meta,
                "seri": v2_trans_seri_list,
                "ringkasan": v2_trans_ring.to_dict(orient="records"),
                "sweep_cdr": v2_trans_sweep.to_dict(orient="records"),
            },
            "alokasi_milp": v2_alok_meta,
            "cad_eksternal_ood": v2_cad_meta,
            "ltfu_tsr_tpt_dppm": v2_ltfu,
        },
    }
    return out


def main() -> None:
    data = build()
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    # Ensure no NaN/Infinity leaked into JSON
    if "NaN" in text or "Infinity" in text:
        raise ValueError("JSON berisi NaN atau Infinity!")
    OUT_JSON.write_text(text, encoding="utf-8")
    size_kb = OUT_JSON.stat().st_size / 1024
    print(f"[OK] Written {OUT_JSON} ({size_kb:.1f} KB, 38 prov, {len(data['jateng'])} kab/kota, {len(data['klaim'])} klaim)")
    if size_kb >= 400:
        raise ValueError(f"Ukuran temu_tb.json ({size_kb:.1f} KB) melebihi batas 400 KB!")

    # Run claim verifier immediately
    cek_script = Path(__file__).resolve().parent / "cek_klaim.py"
    if cek_script.exists():
        res = subprocess.run([sys.executable, "-X", "utf8", str(cek_script)], check=False)
        if res.returncode != 0:
            sys.exit(res.returncode)


if __name__ == "__main__":
    main()
