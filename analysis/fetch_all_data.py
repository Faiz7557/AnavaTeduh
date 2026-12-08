"""
Unified Public Data Fetcher for KIS ANAVA #21 (FMIPA UGM)
Topics:
  - DT-2: IMUN-FIN ATLAS (Transformasi Digital)
  - CC-1: TEDUH-ID (Perubahan Iklim)

Integrity Policy:
  - Fetches ONLY real, official/open public datasets.
  - NEVER fabricates official values and NEVER bypasses CAPTCHA/WAF/login walls.
  - Logs exact status of every source into data/fetch_manifest.json.
"""

from __future__ import annotations

import json
import os
import re
import time
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime
from pathlib import Path
from typing import Any

import pandas as pd
import requests

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
SHARED_DIR = DATA_DIR / "shared"
RAW_DT2 = DATA_DIR / "raw_dt2"
RAW_CC1 = DATA_DIR / "raw_cc1"

for d in [
    SHARED_DIR,
    RAW_DT2 / "ojk_lpbbti",
    RAW_DT2 / "imdi",
    RAW_DT2 / "snlik",
    RAW_CC1 / "nasa_power" / "cache_daily",
    RAW_CC1 / "nasa_power" / "cache_hourly_38",
    RAW_CC1 / "nasa_power" / "cache_hourly_8cities",
    RAW_CC1 / "cckp_cmip6",
    RAW_CC1 / "bmkg",
    DATA_DIR / "processed",
    BASE_DIR / "exports",
    BASE_DIR / "figures",
]:
    d.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept": "application/json, text/html, */*;q=0.8",
}

SESSION = requests.Session()
SESSION.headers.update(HEADERS)


def req_with_retry(url: str, timeout: int = 45, retries: int = 3, backoff: float = 2.0) -> requests.Response:
    last_exc: Exception | None = None
    for attempt in range(retries):
        try:
            resp = SESSION.get(url, timeout=timeout)
            if resp.status_code in (429, 500, 502, 503, 504):
                time.sleep(backoff * (attempt + 1))
                continue
            return resp
        except Exception as exc:
            last_exc = exc
            time.sleep(backoff * (attempt + 1))
    if last_exc:
        raise last_exc
    raise RuntimeError(f"Failed request after retries: {url}")


# ---------------------------------------------------------------------------
# 1. GeoJSON 38 Provinsi Indonesia
# ---------------------------------------------------------------------------
def fetch_geojson_38() -> dict[str, Any]:
    out_path = SHARED_DIR / "indo_38_prov.geojson"
    if out_path.exists() and out_path.stat().st_size > 100_000:
        gj = json.loads(out_path.read_text(encoding="utf-8"))
        return {
            "status": "cached",
            "path": str(out_path),
            "features": len(gj.get("features", [])),
            "bytes": out_path.stat().st_size,
        }

    repos = [
        ("ardian28", "GeoJson-Indonesia-38-Provinsi"),
        ("denyherianto", "indonesia-geojson-topojson-maps-with-38-provinces"),
        ("mashadinoor", "Indonesia-Geojson-2026"),
        ("mikysetiawan", "indonesia-geojson-maps-38-province-514-cities"),
    ]
    errors = []
    for owner, repo in repos:
        for branch in ("main", "master"):
            tree_url = f"https://api.github.com/repos/{owner}/{repo}/git/trees/{branch}?recursive=1"
            try:
                tr = req_with_retry(tree_url, timeout=30, retries=2)
                if tr.status_code != 200:
                    continue
                items = tr.json().get("tree", [])
                geo_candidates = [
                    it["path"]
                    for it in items
                    if it.get("type") == "blob"
                    and it["path"].lower().endswith((".geojson", ".json"))
                    and any(k in it["path"].lower() for k in ("prov", "38", "indonesia"))
                    and "kab" not in it["path"].lower()
                    and "kota" not in it["path"].lower()
                    and "city" not in it["path"].lower()
                    and "cities" not in it["path"].lower()
                    and "kecamatan" not in it["path"].lower()
                    and "topo" not in it["path"].lower()
                ]
                # Sort preferring smaller clean province files with '38' or 'prov'
                geo_candidates.sort(key=lambda p: (0 if "38" in p else 1, 0 if "prov" in p.lower() else 1, len(p)))
                for rel_path in geo_candidates[:5]:
                    raw_url = f"https://raw.githubusercontent.com/{owner}/{repo}/{branch}/{urllib.parse.quote(rel_path)}"
                    resp = req_with_retry(raw_url, timeout=60, retries=2)
                    if resp.status_code == 200 and len(resp.content) > 50_000:
                        try:
                            gj = resp.json()
                            feats = gj.get("features", [])
                            if len(feats) == 38:
                                out_path.write_bytes(resp.content)
                                return {
                                    "status": "ok",
                                    "source_url": raw_url,
                                    "path": str(out_path),
                                    "features": len(feats),
                                    "bytes": len(resp.content),
                                }
                        except Exception as je:
                            errors.append(f"{raw_url} JSON error: {je}")
            except Exception as e:
                errors.append(f"{owner}/{repo}@{branch} -> {e}")
    return {"status": "failed", "errors": errors}


# ---------------------------------------------------------------------------
# 2. NASA POWER Daily (1981-2025 + optional 2026) for 38 Provincial Capitals
# ---------------------------------------------------------------------------
def _fetch_nasa_daily_one(row: dict[str, Any], start: str, end: str, cache_dir: Path) -> pd.DataFrame:
    code = str(row["kode_kemendagri"])
    cache_file = cache_dir / f"daily_{code}_{start}_{end}.json"
    if cache_file.exists() and cache_file.stat().st_size > 1000:
        payload = json.loads(cache_file.read_text(encoding="utf-8"))
    else:
        params = "T2M,T2M_MAX,T2M_MIN,RH2M,ALLSKY_SFC_SW_DWN,WS2M"
        url = (
            "https://power.larc.nasa.gov/api/temporal/daily/point"
            f"?parameters={params}&community=AG"
            f"&longitude={row['lon']}&latitude={row['lat']}"
            f"&start={start}&end={end}&format=JSON"
        )
        resp = req_with_retry(url, timeout=90, retries=4, backoff=3.0)
        if resp.status_code != 200:
            raise RuntimeError(f"NASA daily {row['provinsi']} HTTP {resp.status_code}: {resp.text[:200]}")
        payload = resp.json()
        cache_file.write_text(json.dumps(payload), encoding="utf-8")

    pdata = payload["properties"]["parameter"]
    dates = sorted(pdata["T2M"].keys())
    df = pd.DataFrame({
        "date": pd.to_datetime(dates, format="%Y%m%d"),
        "kode_kemendagri": int(row["kode_kemendagri"]),
        "kode_bps": int(row["kode_bps"]),
        "provinsi": row["provinsi"],
        "t2m": [pdata["T2M"][d] for d in dates],
        "t2m_max": [pdata["T2M_MAX"][d] for d in dates],
        "t2m_min": [pdata["T2M_MIN"][d] for d in dates],
        "rh2m": [pdata["RH2M"][d] for d in dates],
        "sw_dwn_mj_m2": [pdata["ALLSKY_SFC_SW_DWN"][d] for d in dates],
        "ws2m": [pdata["WS2M"][d] for d in dates],
    })
    for col in ["t2m", "t2m_max", "t2m_min", "rh2m", "sw_dwn_mj_m2", "ws2m"]:
        df[col] = pd.to_numeric(df[col], errors="coerce")
        df.loc[df[col] <= -900, col] = float("nan")
    return df


def fetch_nasa_daily_38(master_df: pd.DataFrame) -> dict[str, Any]:
    out_main = RAW_CC1 / "nasa_power" / "nasa_daily_38prov_1981_2025.parquet"
    cache_dir = RAW_CC1 / "nasa_power" / "cache_daily"
    records = master_df.to_dict(orient="records")

    result: dict[str, Any] = {}
    # Main 1981-2025
    if out_main.exists() and out_main.stat().st_size > 1_000_000:
        df_check = pd.read_parquet(out_main)
        result["daily_1981_2025"] = {
            "status": "cached",
            "rows": int(len(df_check)),
            "provinces": int(df_check["provinsi"].nunique()),
            "path": str(out_main),
        }
    else:
        dfs = []
        errs = []
        with ThreadPoolExecutor(max_workers=4) as ex:
            futs = {
                ex.submit(_fetch_nasa_daily_one, r, "19810101", "20251231", cache_dir): r["provinsi"]
                for r in records
            }
            for fut in as_completed(futs):
                prov = futs[fut]
                try:
                    dfs.append(fut.result())
                except Exception as e:
                    errs.append(f"{prov}: {e}")
        if dfs:
            df_all = pd.concat(dfs, ignore_index=True).sort_values(["kode_kemendagri", "date"])
            df_all.to_parquet(out_main, index=False)
            result["daily_1981_2025"] = {
                "status": "ok" if not errs else "partial",
                "rows": int(len(df_all)),
                "provinces": int(df_all["provinsi"].nunique()),
                "date_min": str(df_all["date"].min().date()),
                "date_max": str(df_all["date"].max().date()),
                "missing_t2m_max": int(df_all["t2m_max"].isna().sum()),
                "errors": errs,
                "path": str(out_main),
            }
        else:
            result["daily_1981_2025"] = {"status": "failed", "errors": errs}

    # Optional 2026 YTD (Jan - Oct 2026)
    out_2026 = RAW_CC1 / "nasa_power" / "nasa_daily_38prov_2026.parquet"
    if out_2026.exists() and out_2026.stat().st_size > 50_000:
        df26 = pd.read_parquet(out_2026)
        result["daily_2026"] = {
            "status": "cached",
            "rows": int(len(df26)),
            "date_max": str(df26["date"].max().date()),
            "path": str(out_2026),
        }
    else:
        # Test 1 province first (Jakarta) to verify 2026 availability
        try:
            test_row = [r for r in records if int(r["kode_kemendagri"]) == 31][0]
            df_test = _fetch_nasa_daily_one(test_row, "20260101", "20261031", cache_dir)
            valid_rows = df_test["t2m_max"].notna().sum()
            if valid_rows >= 30:
                dfs26 = [df_test]
                errs26 = []
                with ThreadPoolExecutor(max_workers=4) as ex:
                    futs = {
                        ex.submit(_fetch_nasa_daily_one, r, "20260101", "20261031", cache_dir): r["provinsi"]
                        for r in records if int(r["kode_kemendagri"]) != 31
                    }
                    for fut in as_completed(futs):
                        prov = futs[fut]
                        try:
                            dfs26.append(fut.result())
                        except Exception as e:
                            errs26.append(f"{prov}: {e}")
                df26 = pd.concat(dfs26, ignore_index=True).sort_values(["kode_kemendagri", "date"])
                df26 = df26[df26["t2m_max"].notna()].copy()
                df26.to_parquet(out_2026, index=False)
                result["daily_2026"] = {
                    "status": "ok" if not errs26 else "partial",
                    "rows": int(len(df26)),
                    "provinces": int(df26["provinsi"].nunique()),
                    "date_min": str(df26["date"].min().date()),
                    "date_max": str(df26["date"].max().date()),
                    "errors": errs26,
                    "path": str(out_2026),
                }
            else:
                result["daily_2026"] = {"status": "unavailable", "valid_rows_test": int(valid_rows)}
        except Exception as e:
            result["daily_2026"] = {"status": "unavailable", "note": str(e)[:250]}

    return result


# ---------------------------------------------------------------------------
# 3. NASA POWER Hourly 2024 (LST) for 38 Provinces + 8 Case-Study Cities
# ---------------------------------------------------------------------------
def _fetch_nasa_hourly_one(id_key: str, label: str, lat: float, lon: float, cache_dir: Path) -> pd.DataFrame:
    cache_file = cache_dir / f"hourly_{id_key}_2024.json"
    if cache_file.exists() and cache_file.stat().st_size > 1000:
        payload = json.loads(cache_file.read_text(encoding="utf-8"))
    else:
        params = "T2M,RH2M,ALLSKY_SFC_SW_DWN,WS2M"
        url = (
            "https://power.larc.nasa.gov/api/temporal/hourly/point"
            f"?parameters={params}&community=RE"
            f"&longitude={lon}&latitude={lat}"
            "&start=20240101&end=20241231&format=JSON&time-standard=LST"
        )
        resp = req_with_retry(url, timeout=90, retries=4, backoff=3.0)
        if resp.status_code != 200:
            raise RuntimeError(f"NASA hourly {label} HTTP {resp.status_code}: {resp.text[:200]}")
        payload = resp.json()
        cache_file.write_text(json.dumps(payload), encoding="utf-8")

    pdata = payload["properties"]["parameter"]
    stamps = sorted(pdata["T2M"].keys())
    dt = pd.to_datetime(stamps, format="%Y%m%d%H")
    df = pd.DataFrame({
        "datetime_lst": dt,
        "id_key": id_key,
        "lokasi": label,
        "lat": float(lat),
        "lon": float(lon),
        "t2m": [pdata["T2M"][s] for s in stamps],
        "rh2m": [pdata["RH2M"][s] for s in stamps],
        "sw_dwn_wh_m2": [pdata["ALLSKY_SFC_SW_DWN"][s] for s in stamps],
        "ws2m": [pdata["WS2M"][s] for s in stamps],
    })
    for col in ["t2m", "rh2m", "sw_dwn_wh_m2", "ws2m"]:
        df[col] = pd.to_numeric(df[col], errors="coerce")
        df.loc[df[col] <= -900, col] = float("nan")
    return df


def fetch_nasa_hourly_all(master_df: pd.DataFrame, cities_df: pd.DataFrame) -> dict[str, Any]:
    res: dict[str, Any] = {}

    # 38 provinces
    out_38 = RAW_CC1 / "nasa_power" / "nasa_hourly_38prov_2024.parquet"
    cache_38 = RAW_CC1 / "nasa_power" / "cache_hourly_38"
    if out_38.exists() and out_38.stat().st_size > 1_000_000:
        d38 = pd.read_parquet(out_38)
        res["hourly_38prov_2024"] = {"status": "cached", "rows": int(len(d38)), "locations": int(d38["lokasi"].nunique()), "path": str(out_38)}
    else:
        dfs, errs = [], []
        with ThreadPoolExecutor(max_workers=4) as ex:
            futs = {
                ex.submit(_fetch_nasa_hourly_one, str(r["kode_kemendagri"]), r["provinsi"], r["lat"], r["lon"], cache_38): r["provinsi"]
                for r in master_df.to_dict(orient="records")
            }
            for fut in as_completed(futs):
                loc = futs[fut]
                try:
                    dfs.append(fut.result())
                except Exception as e:
                    errs.append(f"{loc}: {e}")
        if dfs:
            df38 = pd.concat(dfs, ignore_index=True).sort_values(["id_key", "datetime_lst"])
            df38.to_parquet(out_38, index=False)
            res["hourly_38prov_2024"] = {
                "status": "ok" if not errs else "partial",
                "rows": int(len(df38)),
                "locations": int(df38["lokasi"].nunique()),
                "errors": errs,
                "path": str(out_38),
            }
        else:
            res["hourly_38prov_2024"] = {"status": "failed", "errors": errs}

    # 8 cities
    out_8 = RAW_CC1 / "nasa_power" / "nasa_hourly_8cities_2024.parquet"
    cache_8 = RAW_CC1 / "nasa_power" / "cache_hourly_8cities"
    if out_8.exists() and out_8.stat().st_size > 200_000:
        d8 = pd.read_parquet(out_8)
        res["hourly_8cities_2024"] = {"status": "cached", "rows": int(len(d8)), "locations": int(d8["lokasi"].nunique()), "path": str(out_8)}
    else:
        dfs, errs = [], []
        with ThreadPoolExecutor(max_workers=4) as ex:
            futs = {
                ex.submit(_fetch_nasa_hourly_one, r["city_id"], r["kota"], r["lat"], r["lon"], cache_8): r["kota"]
                for r in cities_df.to_dict(orient="records")
            }
            for fut in as_completed(futs):
                loc = futs[fut]
                try:
                    dfs.append(fut.result())
                except Exception as e:
                    errs.append(f"{loc}: {e}")
        if dfs:
            df8 = pd.concat(dfs, ignore_index=True).sort_values(["id_key", "datetime_lst"])
            df8.to_parquet(out_8, index=False)
            res["hourly_8cities_2024"] = {
                "status": "ok" if not errs else "partial",
                "rows": int(len(df8)),
                "locations": int(df8["lokasi"].nunique()),
                "errors": errs,
                "path": str(out_8),
            }
        else:
            res["hourly_8cities_2024"] = {"status": "failed", "errors": errs}

    return res


# ---------------------------------------------------------------------------
# 4. World Bank CCKP CMIP6 Projections (SSP2-4.5 & SSP5-8.5, 2020-2059)
# ---------------------------------------------------------------------------
def fetch_cckp_cmip6() -> dict[str, Any]:
    out_dir = RAW_CC1 / "cckp_cmip6"
    results = {}

    queries = {
        "tas_anom_ssp245_2020_2039": "cmip6-x0.25_climatology_tas_anomaly_annual_2020-2039_median_ssp245_ensemble_all_mean/IDN",
        "tas_anom_ssp245_2040_2059": "cmip6-x0.25_climatology_tas_anomaly_annual_2040-2059_median_ssp245_ensemble_all_mean/IDN",
        "tas_anom_ssp585_2020_2039": "cmip6-x0.25_climatology_tas_anomaly_annual_2020-2039_median_ssp585_ensemble_all_mean/IDN",
        "tas_anom_ssp585_2040_2059": "cmip6-x0.25_climatology_tas_anomaly_annual_2040-2059_median_ssp585_ensemble_all_mean/IDN",
        "tas_ts_ssp245_2015_2100": "cmip6-x0.25_timeseries_tas_timeseries_annual_2015-2100_median_ssp245_ensemble_all_mean/IDN",
        "tas_ts_ssp585_2015_2100": "cmip6-x0.25_timeseries_tas_timeseries_annual_2015-2100_median_ssp585_ensemble_all_mean/IDN",
        "tasmax_anom_ssp245_2040_2059": "cmip6-x0.25_climatology_tasmax_anomaly_annual_2040-2059_median_ssp245_ensemble_all_mean/IDN",
        "tasmax_anom_ssp585_2040_2059": "cmip6-x0.25_climatology_tasmax_anomaly_annual_2040-2059_median_ssp585_ensemble_all_mean/IDN",
        "tas_clim_hist_1995_2014": "cmip6-x0.25_climatology_tas_climatology_annual_1995-2014_median_historical_ensemble_all_mean/IDN",
    }

    bases = [
        "https://cckpapi.worldbank.org/cckp/v1/",
        "https://datacatalogapi.worldbank.org/ddhxext/v3/cckp/",
    ]

    summary_rows = []
    for key, path_suffix in queries.items():
        out_file = out_dir / f"{key}.json"
        if out_file.exists() and out_file.stat().st_size > 100:
            results[key] = "cached"
            continue
        ok = False
        err_msgs = []
        for base in bases:
            url = f"{base}{path_suffix}?_format=json"
            try:
                resp = req_with_retry(url, timeout=45, retries=2)
                if resp.status_code == 200 and len(resp.content) > 50:
                    data = resp.json()
                    out_file.write_text(json.dumps(data, indent=2), encoding="utf-8")
                    results[key] = f"ok ({base})"
                    ok = True
                    break
                err_msgs.append(f"{base} -> HTTP {resp.status_code}")
            except Exception as e:
                err_msgs.append(f"{base} -> {e}")
        if not ok:
            results[key] = f"failed: {'; '.join(err_msgs)}"

    # Also test Open-Meteo CMIP6 HighResMIP for 8 key cities (1981-2050 daily projection check)
    om_out = out_dir / "open_meteo_cmip6_8cities_2025_2050.parquet"
    if not om_out.exists():
        try:
            cities_df = pd.read_csv(RAW_CC1 / "cities_8_case_studies.csv")
            om_dfs = []
            for r in cities_df.to_dict(orient="records"):
                url = (
                    "https://climate-api.open-meteo.com/v1/climate"
                    f"?latitude={r['lat']}&longitude={r['lon']}"
                    "&start_date=2025-01-01&end_date=2050-12-31"
                    "&models=EC_Earth3P_HR,MRI_AGCM3_2_S,CMCC_CM2_VHR4"
                    "&daily=temperature_2m_mean,temperature_2m_max,relative_humidity_2m_mean"
                )
                resp = req_with_retry(url, timeout=60, retries=2)
                if resp.status_code == 200:
                    js = resp.json()
                    daily = js.get("daily", {})
                    if "time" in daily:
                        d = pd.DataFrame(daily)
                        d["city_id"] = r["city_id"]
                        d["kota"] = r["kota"]
                        om_dfs.append(d)
            if om_dfs:
                df_om = pd.concat(om_dfs, ignore_index=True)
                df_om.to_parquet(om_out, index=False)
                results["open_meteo_cmip6_8cities"] = {"status": "ok", "rows": int(len(df_om)), "path": str(om_out)}
            else:
                results["open_meteo_cmip6_8cities"] = {"status": "unavailable"}
        except Exception as e:
            results["open_meteo_cmip6_8cities"] = {"status": "failed", "error": str(e)[:200]}
    else:
        results["open_meteo_cmip6_8cities"] = {"status": "cached", "path": str(om_out)}

    return results


# ---------------------------------------------------------------------------
# 5. OJK LPBBTI Archive (.xlsx 2023-2025) - Strict Normal Public Fetch Only
# ---------------------------------------------------------------------------
def fetch_ojk_lpbbti_archive() -> dict[str, Any]:
    out_dir = RAW_DT2 / "ojk_lpbbti"
    index_urls = [
        "https://www.ojk.go.id/id/kanal/iknb/data-dan-statistik/fintech/Default.aspx",
        "https://ojk.go.id/id/kanal/iknb/data-dan-statistik/fintech/Default.aspx",
        "https://www.ojk.go.id/id/kanal/pvml/data-dan-statistik/fintech/Default.aspx",
        "https://www.ojk.go.id/id/kanal/iknb/data-dan-statistik/Default.aspx",
    ]
    res: dict[str, Any] = {"index_urls_checked": [], "downloaded": [], "skipped_cached": [], "errors": []}

    existing = sorted(out_dir.glob("*.xlsx"))
    if len(existing) >= 12:
        res["status"] = "cached"
        res["file_count"] = len(existing)
        res["files"] = [f.name for f in existing]
        return res

    page_links: set[str] = set()
    xlsx_urls: set[str] = set()

    for idx_url in index_urls:
        try:
            resp = req_with_retry(idx_url, timeout=30, retries=2)
            res["index_urls_checked"].append({"url": idx_url, "status": resp.status_code, "len": len(resp.text)})
            if resp.status_code == 200:
                html = resp.text
                if any(tok in html.lower() for tok in ("captcha", "incapsula", "cf-challenge")):
                    res["status"] = "blocked_by_bot_protection"
                    res["note"] = "OJK website presented bot-protection/WAF; halted per compliance policy."
                    return res
                for m in re.findall(r'href=["\']([^"\']+(?:lpbbti|fintech|p2p)[^"\']*\.aspx)["\']', html, flags=re.I):
                    page_links.add(urllib.parse.urljoin(idx_url, m))
                for m in re.findall(r'href=["\']([^"\']+\.xlsx)["\']', html, flags=re.I):
                    xlsx_urls.add(urllib.parse.urljoin(idx_url, m))
                if page_links or xlsx_urls:
                    break
        except Exception as e:
            res["errors"].append(f"{idx_url} -> {e}")

    # Also test canonical /fintech/Pages/ monthly patterns (2023-2025)
    months_id = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember",
    ]
    base_pages_list = [
        "https://www.ojk.go.id/id/kanal/iknb/data-dan-statistik/fintech/Pages/",
    ]
    candidate_pages = list(page_links)
    for bp in base_pages_list:
        for yr in [2025, 2024, 2023]:
            for mon in reversed(months_id):
                candidate_pages.append(f"{bp}Statistik-LPBBTI-{mon}-{yr}.aspx")
                candidate_pages.append(f"{bp}Statistik-P2P-Lending-Periode-{mon}-{yr}.aspx")
                candidate_pages.append(f"{bp}Statistik-LPBBTI-Periode-{mon}-{yr}.aspx")
                candidate_pages.append(f"{bp}Statistik-Fintech-Lending-Periode-{mon}-{yr}.aspx")

    seen_pages = set()
    unique_pages = []
    for p in candidate_pages:
        pl = p.lower()
        if pl not in seen_pages:
            seen_pages.add(pl)
            unique_pages.append(p)

    waf_detected = False
    found_pages = []
    for idx, page_url in enumerate(unique_pages):
        try:
            r = SESSION.get(page_url, timeout=20)
            if r.status_code == 403 and idx < 4:
                waf_detected = True
                res["status"] = "blocked_http_403"
                res["note"] = "OJK returned HTTP 403; halted politely."
                break
            if r.status_code != 200:
                continue
            txt = r.text
            if any(tok in txt.lower() for tok in ("captcha", "incapsula", "cf-challenge")):
                waf_detected = True
                res["status"] = "blocked_by_bot_protection"
                break
            found = re.findall(r'href=["\']([^"\']+\.xlsx)["\']', txt, flags=re.I)
            if found:
                found_pages.append(page_url)
            for href in found:
                xlsx_urls.add(urllib.parse.urljoin(page_url, href))
        except Exception as e:
            if idx < 4:
                res["errors"].append(f"{page_url} -> {e}")
        time.sleep(0.12)

    res["discovered_pages_count"] = len(found_pages)
    res["discovered_xlsx_count"] = len(xlsx_urls)
    if waf_detected:
        return res

    for xurl in sorted(xlsx_urls):
        fname = os.path.basename(urllib.parse.unquote(urllib.parse.urlparse(xurl).path))
        fname = re.sub(r'[<>:"/\\|?*]', "_", fname)
        if not fname.lower().endswith(".xlsx"):
            continue
        dest = out_dir / fname
        if dest.exists() and dest.stat().st_size > 10_000:
            res["skipped_cached"].append(fname)
            continue
        try:
            rx = req_with_retry(xurl, timeout=45, retries=2)
            if rx.status_code == 200 and len(rx.content) > 10_000 and rx.content[:2] == b"PK":
                dest.write_bytes(rx.content)
                res["downloaded"].append({"file": fname, "bytes": len(rx.content), "url": xurl})
            else:
                res["errors"].append(f"{xurl} -> HTTP {rx.status_code} (len={len(rx.content)})")
        except Exception as e:
            res["errors"].append(f"{xurl} -> {e}")
        time.sleep(0.15)

    all_files = sorted(out_dir.glob("*.xlsx"))
    res["status"] = "ok" if len(all_files) > 0 else "no_files_found"
    res["file_count"] = len(all_files)
    res["files"] = [f.name for f in all_files]
    return res


def probe_ojk_sjkpublic() -> dict[str, Any]:
    url = "https://data.ojk.go.id/SJKPublic"
    try:
        r = SESSION.get(url, timeout=20)
        return {
            "url": url,
            "http_status": r.status_code,
            "note": "Portal interaktif SJKPublic OJK (mulai Jan 2026); memerlukan pemilihan filter & ekspor manual via browser bila API publik tidak tersedia.",
        }
    except Exception as e:
        return {"url": url, "status": "unreachable", "error": str(e)[:200]}


def main() -> None:
    print(f"[{datetime.now().isoformat(timespec='seconds')}] Starting unified public data fetch...")
    master_df = pd.read_csv(SHARED_DIR / "master_wilayah_38.csv")
    cities_df = pd.read_csv(RAW_CC1 / "cities_8_case_studies.csv")

    manifest: dict[str, Any] = {"timestamp": datetime.now().isoformat(timespec="seconds"), "sources": {}}

    print("1/5 Fetching 38-province GeoJSON...")
    manifest["sources"]["geojson_38"] = fetch_geojson_38()
    print("   ->", manifest["sources"]["geojson_38"].get("status"))

    print("2/5 Fetching NASA POWER Daily (1981-2025 + 2026 check) for 38 provinces...")
    manifest["sources"]["nasa_daily"] = fetch_nasa_daily_38(master_df)
    print("   ->", {k: v.get("status") for k, v in manifest["sources"]["nasa_daily"].items()})

    print("3/5 Fetching NASA POWER Hourly (2024 LST) for 38 provinces + 8 cities...")
    manifest["sources"]["nasa_hourly"] = fetch_nasa_hourly_all(master_df, cities_df)
    print("   ->", {k: v.get("status") for k, v in manifest["sources"]["nasa_hourly"].items()})

    print("4/5 Fetching World Bank CCKP & Open-Meteo CMIP6 projections...")
    manifest["sources"]["cmip6"] = fetch_cckp_cmip6()
    print("   -> keys:", len(manifest["sources"]["cmip6"]))

    print("5/5 Fetching OJK LPBBTI public archive (.xlsx 2023-2025)...")
    manifest["sources"]["ojk_lpbbti_archive"] = fetch_ojk_lpbbti_archive()
    manifest["sources"]["ojk_sjkpublic_probe"] = probe_ojk_sjkpublic()
    print("   -> OJK status:", manifest["sources"]["ojk_lpbbti_archive"].get("status"),
          "files:", manifest["sources"]["ojk_lpbbti_archive"].get("file_count", 0))

    manifest_path = DATA_DIR / "fetch_manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nDone! Manifest written to: {manifest_path}")


if __name__ == "__main__":
    main()
