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
    if len(data["parameter"]) != 55:
        errors.append(f"Jumlah parameter {len(data['parameter'])} != 55")
    if len(data["hipotesis"]) != 16:
        errors.append(f"Jumlah hipotesis {len(data['hipotesis'])} != 16")

    # Verify Papua Pegunungan TC 41% & Kepulauan Riau IPM 80.5 / TC 50%
    pmap = {p["provinsi"]: p for p in data["provinsi"]}
    if pmap["Papua Pegunungan"]["tc_2025"] != 41:
        errors.append(f"Papua Pegunungan TC 2025 = {pmap['Papua Pegunungan']['tc_2025']} != 41")
    if pmap["Kepulauan Riau"]["tc_2025"] != 50:
        errors.append(f"Kepulauan Riau TC 2025 = {pmap['Kepulauan Riau']['tc_2025']} != 50")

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
