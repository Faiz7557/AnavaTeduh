"""
Export enriched TEDUH-ID v2 static bundle & simplified 38-province GeoJSON
for the React/TypeScript prototype.

Reads 100% verified official outputs from `analysis/data/` and `analysis/exports/`
without introducing any synthetic data.
"""
from __future__ import annotations

import json
import math
import re
from pathlib import Path

import geopandas as gpd
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]
ANALYSIS = ROOT / "analysis"
OUT_DATA = ROOT / "prototype" / "public" / "data"
OUT_DATA.mkdir(parents=True, exist_ok=True)


def sat_vapor_pressure_hpa(ta_c: np.ndarray | float) -> np.ndarray:
    ta = np.asarray(ta_c, dtype=float)
    return 6.1121 * np.exp((18.678 - ta / 234.5) * (ta / (257.14 + ta)))


def stull_tw(ta_c: np.ndarray | float, rh_pct: np.ndarray | float) -> np.ndarray:
    """Stull (2011), J. Appl. Meteor. Climatol. 50(11):2267-2269."""
    ta = np.asarray(ta_c, dtype=float)
    rh = np.clip(np.asarray(rh_pct, dtype=float), 5.0, 100.0)
    return (
        ta * np.arctan(0.151977 * np.sqrt(rh + 8.313659))
        + np.arctan(ta + rh)
        - np.arctan(rh - 1.676331)
        + 0.00391838 * (rh ** 1.5) * np.arctan(0.023101 * rh)
        - 4.686035
    )


def compute_wbgt_liljegren(
    ta_c, rh_pct, sw_wm2, ws_ms, lat_deg, doy, hour_lst=13.0, p_hpa=1013.25
):
    """Exact port of Cell 6 from 02_CC1_TEDUH_ID_EndToEnd.ipynb."""
    ta = np.asarray(ta_c, dtype=float)
    rh = np.clip(np.asarray(rh_pct, dtype=float), 5.0, 100.0)
    sw = np.maximum(np.asarray(sw_wm2, dtype=float), 0.0)
    ws = np.maximum(np.asarray(ws_ms, dtype=float), 0.5)
    lat_r = np.deg2rad(np.asarray(lat_deg, dtype=float))
    doy_a = np.asarray(doy, dtype=float)
    hr_a = np.asarray(hour_lst, dtype=float)

    ta_k = ta + 273.15
    ea = (rh / 100.0) * sat_vapor_pressure_hpa(ta)

    decl = np.deg2rad(23.44 * np.sin(2.0 * np.pi * (284.0 + doy_a) / 365.0))
    ha = np.deg2rad(15.0 * (hr_a - 12.0))
    cos_z = np.clip(
        np.sin(lat_r) * np.sin(decl) + np.cos(lat_r) * np.cos(decl) * np.cos(ha),
        0.08,
        1.0,
    )

    s_toa = 1367.0 * cos_z
    kt = np.clip(sw / np.maximum(s_toa, 1.0), 0.0, 1.0)
    f_db = np.where(
        sw > 5.0,
        np.clip(np.exp(3.0 - 1.34 * kt - 1.65 / np.maximum(kt, 0.15)), 0.0, 0.90),
        0.0,
    )

    eps_a = np.clip(0.575 * (np.maximum(ea, 1.0) ** (1.0 / 7.0)), 0.60, 0.98)
    sigma = 5.670374419e-8
    eps_g = 0.95
    alb_g = 0.05
    alb_sfc = 0.20
    d_g = 0.15

    k_air = 0.0241 + 7.5e-5 * ta
    nu_air = 1.328e-5 * ((ta_k / 273.15) ** 1.75) * (1013.25 / p_hpa)
    re = ws * d_g / nu_air
    pr = 0.71
    nu_sph = 2.0 + (0.4 * (re ** 0.5) + 0.06 * (re ** (2.0 / 3.0))) * (pr ** 0.4)
    h_cg = (k_air / d_g) * nu_sph

    q_sw_abs = (
        (1.0 - alb_g)
        * sw
        * (f_db / (4.0 * np.maximum(cos_z, 0.25)) + 0.5 * (1.0 - f_db) + 0.5 * alb_sfc)
    )
    q_lw_in = eps_g * 0.5 * sigma * (eps_a + 1.0) * (ta_k ** 4)
    rhs = q_sw_abs + q_lw_in + h_cg * ta_k

    tg_k = ta_k + np.where(sw > 10.0, 4.0, 0.0)
    for _ in range(8):
        f_val = eps_g * sigma * (tg_k ** 4) + h_cg * tg_k - rhs
        df_val = 4.0 * eps_g * sigma * (tg_k ** 3) + h_cg
        tg_k = tg_k - f_val / df_val
    tg_c = tg_k - 273.15

    tw_psych = stull_tw(ta, rh)
    tw_nat = tw_psych + np.clip(0.0020 * sw / np.sqrt(ws + 0.5), 0.0, 2.2)

    wbgt_out = 0.7 * tw_nat + 0.2 * tg_c + 0.1 * ta
    wbgt_shade = 0.7 * tw_psych + 0.3 * ta
    return wbgt_out, wbgt_shade, tg_c, tw_nat


def clean_num(v, digits=3):
    if v is None or (isinstance(v, float) and (math.isnan(v) or math.isinf(v))):
        return None
    if isinstance(v, (np.floating, float)):
        return round(float(v), digits)
    if isinstance(v, (np.integer, int)):
        return int(v)
    return v


def parse_claims_md(path: Path) -> list[dict]:
    claims = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("| CC1-"):
            parts = [p.strip() for p in line.strip("|").split("|")]
            if len(parts) >= 4:
                claims.append(
                    {
                        "id": parts[0],
                        "claim": parts[1],
                        "tag": parts[2].replace("`", ""),
                        "source": parts[3],
                    }
                )
    return claims


def build_heatmap_dict(df_h: pd.DataFrame, loc_col: str = "lokasi") -> dict:
    """Returns { loc: { out: 12x12, shade: 12x12, ta: 12x12 } } for hours 6..17 x months 1..12."""
    sub = df_h[df_h["hour"].between(6, 17)].copy()
    result = {}
    for loc, g in sub.groupby(loc_col):
        piv_out = (
            g.pivot_table(index="hour", columns="month", values="wbgt_out", aggfunc="mean")
            .reindex(index=range(6, 18), columns=range(1, 13))
            .round(1)
        )
        piv_sh = (
            g.pivot_table(index="hour", columns="month", values="wbgt_shade", aggfunc="mean")
            .reindex(index=range(6, 18), columns=range(1, 13))
            .round(1)
        )
        piv_ta = (
            g.pivot_table(index="hour", columns="month", values="t2m", aggfunc="mean")
            .reindex(index=range(6, 18), columns=range(1, 13))
            .round(1)
        )
        result[loc] = {
            "out": piv_out.values.tolist(),
            "shade": piv_sh.values.tolist(),
            "ta": piv_ta.values.tolist(),
        }
    return result


def build_hourly_24h_by_month(df_h: pd.DataFrame, loc_col: str = "lokasi") -> dict:
    """Mean 24-hour profiles per month (1..12) for offline fallback in TEDUH-Clock."""
    result = {}
    for loc, g in df_h.groupby(loc_col):
        months = {}
        for m, gm in g.groupby("month"):
            prof = (
                gm.groupby("hour")[["t2m", "rh2m", "wbgt_out", "wbgt_shade"]]
                .mean()
                .reindex(range(24))
                .round(1)
            )
            months[str(int(m))] = {
                "ta": prof["t2m"].tolist(),
                "rh": prof["rh2m"].tolist(),
                "out": prof["wbgt_out"].tolist(),
                "shade": prof["wbgt_shade"].tolist(),
            }
        result[loc] = months
    return result


def main() -> None:
    print("Loading verified datasets...")
    v1 = json.loads((ANALYSIS / "exports" / "teduh_id.json").read_text(encoding="utf-8"))
    macro = json.loads(
        (ANALYSIS / "data" / "raw_cc1" / "macro_context_cc1.json").read_text(encoding="utf-8")
    )
    prov_df = pd.read_csv(ANALYSIS / "data" / "processed" / "cc1_provinsi_38_master.csv")
    annual_df = pd.read_parquet(ANALYSIS / "data" / "processed" / "cc1_annual_panel_1984_2025.parquet")
    cities_meta = pd.read_csv(ANALYSIS / "data" / "raw_cc1" / "cities_8_case_studies.csv")
    cities_cf = pd.read_csv(ANALYSIS / "data" / "processed" / "cc1_counterfactual_8cities_2024.csv")

    h38 = pd.read_parquet(ANALYSIS / "data" / "raw_cc1" / "nasa_power" / "nasa_hourly_38prov_2024.parquet")
    h8 = pd.read_parquet(ANALYSIS / "data" / "raw_cc1" / "nasa_power" / "nasa_hourly_8cities_2024.parquet")

    for hdf in (h38, h8):
        dt = pd.to_datetime(hdf["datetime_lst"])
        hdf["month"] = dt.dt.month
        hdf["doy"] = dt.dt.dayofyear
        hdf["hour"] = dt.dt.hour
        w_o, w_s, tg, tnw = compute_wbgt_liljegren(
            hdf["t2m"].values,
            hdf["rh2m"].values,
            hdf["sw_dwn_wh_m2"].values,
            hdf["ws2m"].values,
            hdf["lat"].values,
            hdf["doy"].values,
            hdf["hour"].values,
        )
        hdf["wbgt_out"] = w_o
        hdf["wbgt_shade"] = w_s

    # Exact 2024 mean daily max dry-bulb air temperature per province (for Tmax vs WBGT map toggle!)
    h38["date"] = pd.to_datetime(h38["datetime_lst"]).dt.date
    daily_t2m_max = (
        h38.groupby(["lokasi", "date"])["t2m"].max().groupby("lokasi").mean().to_dict()
    )
    daily_wbgt_max = (
        h38.groupby(["lokasi", "date"])["wbgt_out"].max().groupby("lokasi").mean().to_dict()
    )

    # Enriched 38 provinces list
    prov_cols = [
        "kode_kemendagri", "kode_bps", "provinsi", "region_pulau", "ibukota",
        "lat", "lon", "elev_m_approx", "elev_flag_high", "catatan_geografi",
        "informal_pct_2025", "formal_pct_2025", "kemiskinan_p0_mar2025",
        "pop_2025_ribu", "pdrb_kapita_2024_ribu_rp", "ump_2026_rp", "ipm_2025",
        "hari_exceed_275_2024", "hari_menipu_2024", "share_menipu_pct",
        "wbgt_max_mean_2024", "wbgt_p95_2024",
        "wbgt_mean_1984_2000", "wbgt_mean_2020_2025",
        "days275_1984_2000", "days275_2020_2025", "delta_days275_42yr",
        "days290_1984_2000", "days290_2020_2025",
        "mk_wbgt_decade_c", "mk_wbgt_p", "mk_d275_decade", "mk_d275_p",
        "mu0_1984", "mu1_shift_42yr", "sigma", "xi", "lrt_stat", "lrt_p",
        "rl20_1984_c", "rl20_2025_c", "rp_2025_of_1984_20yr_event",
        "wbgt_janoct_2026", "days275_janoct_2026", "anom_wbgt_2026_c", "delta_days275_2026",
        "wlf_300w_pct", "wlf_400w_pct", "wlf_blend_350w_pct",
        "work_hrs_gt_275_2024", "work_hrs_gt_290_2024", "work_hrs_gt_305_2024",
        "est_pekerja_informal_ribu", "upah_informal_proxy_rp_bln", "erosi_upah_pekerja_mid_rp_bln",
        "kerugian_ekonomi_low_triliun_rp", "kerugian_ekonomi_mid_triliun_rp", "kerugian_ekonomi_high_triliun_rp",
        "idx_hazard", "idx_exposure", "idx_vuln", "teduh_risk_score",
        "lisa_quad", "lisa_p", "tipologi_gmm",
        "jam_bahaya_base", "jam_bahaya_shift", "jam_bahaya_shelter", "jam_bahaya_kombinasi",
        "reduksi_jam_shift_pct", "reduksi_jam_shelter_pct", "reduksi_jam_kombinasi_pct",
        "wlf400_base_pct", "wlf400_shift_pct", "wlf400_shelter_pct", "wlf400_kombinasi_pct",
        "hemat_wlf_shift_pp", "hemat_wlf_kombinasi_pp",
        "target_bpu_outdoor_ribu", "biaya_subsidi_bpu_miliar_rp_thn", "hemat_upah_kombinasi_triliun_rp_thn",
        "hrs275_ssp245_2050", "wlf400_ssp245_2050", "hrs275_ssp585_2050", "wlf400_ssp585_2050",
    ]
    provinces_38 = []
    for _, row in prov_df.iterrows():
        rec = {c: clean_num(row[c], 3) for c in prov_cols if c in prov_df.columns}
        p_name = rec["provinsi"]
        rec["t2m_max_mean_2024"] = clean_num(daily_t2m_max.get(p_name), 2)
        rec["wbgt_hourly_max_mean_2024"] = clean_num(daily_wbgt_max.get(p_name), 2)
        provinces_38.append(rec)

    # Compact 42-year annual panel (1984-2025)
    years = sorted(annual_df["year"].unique().astype(int).tolist())
    annual_by_prov = {}
    for prov, g in annual_df.groupby("provinsi"):
        g = g.sort_values("year").set_index("year").reindex(years)
        annual_by_prov[prov] = {
            "d275": [int(x) if pd.notna(x) else 0 for x in g["days_gt_275"]],
            "d290": [int(x) if pd.notna(x) else 0 for x in g["days_gt_290"]],
            "wmax": [round(float(x), 2) if pd.notna(x) else None for x in g["wbgt_max"]],
            "wmean": [round(float(x), 2) if pd.notna(x) else None for x in g["wbgt_mean"]],
            "tmax": [round(float(x), 2) if pd.notna(x) else None for x in g["t2m_max_ann"]],
            "ddec": [int(x) if pd.notna(x) else 0 for x in g["days_deceptive"]],
        }

    # Heatmaps for all 38 provinces & 8 cities
    heatmaps_38 = build_heatmap_dict(h38, "lokasi")
    heatmaps_8 = build_heatmap_dict(h8, "lokasi")
    hourly_8_by_month = build_hourly_24h_by_month(h8, "lokasi")

    cities_merged = cities_meta.merge(cities_cf, on=["kota", "provinsi", "zona_iklim"], how="left")
    cities_8 = []
    for _, r in cities_merged.iterrows():
        kota = r["kota"]
        cities_8.append(
            {
                "city_id": r["city_id"],
                "kota": kota,
                "provinsi": r["provinsi"],
                "lat": clean_num(r["lat"], 4),
                "lon": clean_num(r["lon"], 4),
                "elev_m": int(r["elev_m"]),
                "zona_iklim": r["zona_iklim"],
                "alasan_studi_kasus": r["alasan_studi_kasus"],
                "backtest_2024": {
                    "jam_bahaya_base": int(r["jam_bahaya_base"]),
                    "jam_bahaya_shift": int(r["jam_bahaya_shift"]),
                    "jam_bahaya_shelter": int(r["jam_bahaya_shelter"]),
                    "jam_bahaya_kombinasi": int(r["jam_bahaya_kombinasi"]),
                    "reduksi_jam_shift_pct": clean_num(r["reduksi_jam_shift_pct"], 2),
                    "reduksi_jam_shelter_pct": clean_num(r["reduksi_jam_shelter_pct"], 2),
                    "reduksi_jam_kombinasi_pct": clean_num(r["reduksi_jam_kombinasi_pct"], 2),
                    "wlf400_base_pct": clean_num(r["wlf400_base_pct"], 2),
                    "wlf400_shift_pct": clean_num(r["wlf400_shift_pct"], 2),
                    "wlf400_shelter_pct": clean_num(r["wlf400_shelter_pct"], 2),
                    "wlf400_kombinasi_pct": clean_num(r["wlf400_kombinasi_pct"], 2),
                    "hemat_wlf_shift_pp": clean_num(r["hemat_wlf_shift_pp"], 2),
                    "hemat_wlf_kombinasi_pp": clean_num(r["hemat_wlf_kombinasi_pp"], 2),
                },
                "heatmap_12x12": heatmaps_8[kota],
                "hourly_24h_by_month": hourly_8_by_month[kota],
            }
        )

    # Exact physics reference cases for TypeScript Vitest parity (< 1e-6 C)
    ref_inputs = [
        {"name": "stull_standard", "ta": 20.0, "rh": 50.0, "sw": 0.0, "ws": 2.0, "lat": -7.7714, "doy": 180, "hour": 12.0},
        {"name": "yogya_midday_hot", "ta": 32.1, "rh": 72.0, "sw": 820.0, "ws": 1.8, "lat": -7.7714, "doy": 285, "hour": 12.0},
        {"name": "pekanbaru_humid", "ta": 33.4, "rh": 78.0, "sw": 760.0, "ws": 1.2, "lat": 0.5071, "doy": 115, "hour": 13.0},
    ]
    physics_refs = []
    for c in ref_inputs:
        wo, ws_sh, tg, tnw = compute_wbgt_liljegren(
            c["ta"], c["rh"], c["sw"], c["ws"], c["lat"], c["doy"], c["hour"]
        )
        tw_stull = float(stull_tw(c["ta"], c["rh"]))
        physics_refs.append(
            {
                **c,
                "expected": {
                    "tw_stull": round(tw_stull, 8),
                    "wbgt_out": round(float(wo), 8),
                    "wbgt_shade": round(float(ws_sh), 8),
                    "tg_c": round(float(tg), 8),
                    "tw_nat": round(float(tnw), 8),
                },
            }
        )

    claims = parse_claims_md(ANALYSIS / "exports" / "CLAIMS_REGISTER_CC1.md")

    bundle = {
        "metadata": v1["metadata"],
        "macro_context": macro,
        "claims_register": claims,
        "cmip6_projections": v1["cmip6_projections"],
        "provinces_38": provinces_38,
        "annual_panel": {
            "years": years,
            "by_province": annual_by_prov,
        },
        "heatmaps_38prov": heatmaps_38,
        "cities_8": cities_8,
        "physics_reference_cases": physics_refs,
    }

    out_json = OUT_DATA / "teduh_master_v2.json"
    out_json.write_text(json.dumps(bundle, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    print(f"[OK] Wrote {out_json} ({out_json.stat().st_size / 1024:.1f} KB)")

    # Simplify GeoJSON for fast 60fps SVG D3-Geo rendering
    gdf = gpd.read_file(ANALYSIS / "data" / "shared" / "indo_38_prov.geojson")
    name_map = {
        "Daerah Istimewa Yogyakarta": "DI Yogyakarta",
        "DKI Jakarta": "DKI Jakarta",
    }
    gdf["provinsi"] = gdf["PROVINSI"].replace(name_map)
    valid_names = set(prov_df["provinsi"])
    missing = valid_names - set(gdf["provinsi"])
    extra = set(gdf["provinsi"]) - valid_names
    assert not missing and not extra, f"GeoJSON mismatch! missing={missing}, extra={extra}"

    gdf["geometry"] = gdf["geometry"].simplify(tolerance=0.025, preserve_topology=True)
    gdf_out = gdf[["KODE_PROV", "provinsi", "geometry"]].copy()
    raw_geo = json.loads(gdf_out.to_json())

    # Round coordinates to 3 decimals (~110m precision) to keep payload ~110 KB
    def round_coords(obj):
        if isinstance(obj, list):
            if obj and isinstance(obj[0], (int, float)):
                return [round(float(x), 3) for x in obj]
            return [round_coords(x) for x in obj]
        return obj

    for feat in raw_geo["features"]:
        feat["geometry"]["coordinates"] = round_coords(feat["geometry"]["coordinates"])

    out_geo = OUT_DATA / "indo_38_simple.geojson"
    out_geo.write_text(json.dumps(raw_geo, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    print(f"[OK] Wrote {out_geo} ({out_geo.stat().st_size / 1024:.1f} KB) — 38/38 provinces matched!")
    print("Physics reference cases:")
    for ref in physics_refs:
        print(" ", ref["name"], ref["expected"])


if __name__ == "__main__":
    main()
