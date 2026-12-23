"""Verify numeric integrity between `public/data/temu_tb.json` and `CLAIMS_REGISTER_TB.md`.

Exits with non-zero status if any registered claim mismatches the JSON bundle
(TRD §6 / PRD G5).
"""

from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CLAIMS_MD = ROOT / "analysis" / "exports" / "CLAIMS_REGISTER_TB.md"
JSON_PATH = Path(__file__).resolve().parents[1] / "public" / "data" / "temu_tb.json"


def first_number(text: str) -> float:
    m = re.search(r"[+-]?\d[\d,]*(?:\.\d+)?", text)
    if not m:
        raise ValueError(f"Tidak ada angka dalam '{text}'")
    return float(m.group(0).replace(",", ""))


def main() -> None:
    data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    claims_sha = hashlib.sha256(CLAIMS_MD.read_bytes()).hexdigest()
    errors: list[str] = []

    if data["meta"]["klaim_sha"] != claims_sha:
        errors.append(f"meta.klaim_sha tidak cocok: json={data['meta']['klaim_sha'][:16]} md={claims_sha[:16]}")

    claims_by_id = {c["id"]: c for c in data["klaim"]}

    # Check every Nilai entry with klaim_id against CLAIMS_REGISTER_TB.md text
    def check_nilai(path_label: str, entry: dict) -> None:
        kid = entry.get("klaim_id")
        if not kid:
            return
        if kid not in claims_by_id:
            errors.append(f"{path_label}: klaim_id {kid} tidak ada di register klaim")
            return
        c = claims_by_id[kid]
        if entry["label"] != c["label"]:
            errors.append(f"{path_label} ({kid}): label '{entry['label']}' != register '{c['label']}'")
        expected = first_number(c["nilai"])
        actual = float(entry["v"])
        # Allow minor rounding differences (e.g. 240982 vs 240,982, or 0.07 vs 0.08)
        tol = max(1.0, abs(expected) * 0.005) if abs(expected) >= 10 else 0.05
        if abs(actual - expected) > tol:
            # Handle second number inside compound claim like K-22 (-25.6%/th (historis +1.8%/th))
            nums = [float(x.replace(",", "")) for x in re.findall(r"[+-]?\d[\d,]*(?:\.\d+)?", c["nilai"])]
            if not any(abs(actual - n) <= tol for n in nums):
                errors.append(f"{path_label} ({kid}): nilai {actual} != register '{c['nilai']}' (nums={nums})")

    for k, v in data["nasional"]["kpi"].items():
        check_nilai(f"nasional.kpi.{k}", v)
    for k, v in data["nasional"]["tambahan"].items():
        check_nilai(f"nasional.tambahan.{k}", v)

    # Structural assertions
    if len(data["provinsi"]) != 38:
        errors.append(f"Jumlah provinsi {len(data['provinsi'])} != 38")
    if len(data["jateng"]) != 35:
        errors.append(f"Jumlah kab/kota Jateng {len(data['jateng'])} != 35")
    if len(data["triangulasi"]) != 34:
        errors.append(f"Jumlah triangulasi {len(data['triangulasi'])} != 34")
    if len(data["parameter"]) != 68:
        errors.append(f"Jumlah parameter {len(data['parameter'])} != 68")
    if len(data["hipotesis"]) != 16:
        errors.append(f"Jumlah hipotesis {len(data['hipotesis'])} != 16")
    if len(claims_by_id) != 50:
        errors.append(f"Jumlah klaim {len(claims_by_id)} != 50")

    # Verify Papua Pegunungan TC 41%, Segmen E & DOB 2022 fix (tidak lagi Celah pelaporan)
    pmap = {p["provinsi"]: p for p in data["provinsi"]}
    if pmap["Papua Pegunungan"]["tc_2025"] != 41:
        errors.append(f"Papua Pegunungan TC 2025 = {pmap['Papua Pegunungan']['tc_2025']} != 41")
    if pmap["Papua Pegunungan"].get("segmen_match") != "E" or not pmap["Papua Pegunungan"].get("dob_2022"):
        errors.append("Papua Pegunungan harus Segmen E & dob_2022=True")
    if str(pmap["Papua Pegunungan"].get("tipe_celah", "")).startswith("Celah pelaporan"):
        errors.append("Papua Pegunungan tidak boleh berlabel Celah pelaporan warisan induk")
    if pmap["Kepulauan Riau"]["tc_2025"] != 50:
        errors.append(f"Kepulauan Riau TC 2025 = {pmap['Kepulauan Riau']['tc_2025']} != 50")

    # Verify v2 4-layer modeling invariants
    mv2 = data.get("modeling_v2")
    if not mv2:
        errors.append("Bagian modeling_v2 tidak ditemukan di temu_tb.json")
    else:
        lat24 = mv2["transmisi"]["meta"]["kalibrasi_2024"]["prevalensi_laten_pct"]
        if not (25.0 <= lat24 <= 35.0):
            errors.append(f"Prevalensi laten v2 ({lat24}%) di luar rentang realistis 25-35%")
        ext_rows = mv2["cad_eksternal_ood"]["validasi_multi_pusat"]
        ext_pool = [r for r in ext_rows if "Gabungan Eksternal" in r["kohort"]]
        if not ext_pool or ext_pool[0]["n"] != 576:
            errors.append("Validasi eksternal multi-pusat n=576 tidak valid")
        prof_std = [p for p in mv2["cad_eksternal_ood"]["profil_lapangan_cad_agnostic"] if p["id"] == "lapangan_standar"]
        if not prof_std or not (40.0 <= prof_std[0]["rujukan_tcm_per150_tpp"] <= 50.0):
            errors.append("Profil lapangan AUC 0.90 harus menghasilkan ~45 tes TCM per 150 orang")
        strat_v2b = [s for s in mv2["alokasi_milp"]["perbandingan_strategi"] if "v2b" in s["strategi"]]
        if not strat_v2b or strat_v2b[0]["lagging7_terjangkau"] != 7:
            errors.append("MILP Adil v2b wajib menjangkau 7/7 kab tertinggal Bayes")

    # Verify 8 celah pelaporan provinces
    celah_pel = [t["provinsi"] for t in data["triangulasi"] if t["tipe_celah"].startswith("Celah pelaporan")]
    if len(celah_pel) != 8:
        errors.append(f"Jumlah provinsi celah pelaporan = {len(celah_pel)} != 8")

    # Verify 7 Jateng kab P(TC<70%) >= 0.9
    jt_lag = [k["kab_kota"] for k in data["jateng"] if k["p_tc_lt70"] >= 0.9]
    if len(jt_lag) != 7:
        errors.append(f"Jumlah kab Jateng P(TC<70%)>=0.9 = {len(jt_lag)} != 7")

    if errors:
        print("[FAIL] Verifikasi klaim gagal:", file=sys.stderr)
        for e in errors:
            print("  -", e, file=sys.stderr)
        sys.exit(1)

    print(f"[OK] cek_klaim lulus: {len(claims_by_id)} klaim cocok, SHA-256 terverifikasi, semua struktur valid.")


if __name__ == "__main__":
    main()
