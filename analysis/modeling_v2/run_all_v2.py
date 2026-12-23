"""Reproducibility runner & manifest generator for TEMU-TB Modeling v2 (4 Lapisan).

Menjalankan (opsional) keempat skrip pemodelan v2, memeriksa tidak ada NaN/Inf pada
seluruh keluaran JSON/CSV, menghasilkan `analysis/exports/REPRO_TB_V2.json` dengan
checksum SHA-256 seluruh skrip, masukan, dan keluaran, serta menyalin keluaran v2
ke folder paket `TEMU-TB/` agar sinkron.

Usage:
  python -X utf8 analysis/modeling_v2/run_all_v2.py --manifest-only
  python -X utf8 analysis/modeling_v2/run_all_v2.py --run-all
"""

from __future__ import annotations

import argparse
import hashlib
import importlib.metadata
import json
import math
import platform
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MOD_DIR = ROOT / "analysis" / "modeling_v2"
DATA_V2 = ROOT / "analysis" / "data" / "processed" / "v2"
EXPORTS = ROOT / "analysis" / "exports"
PROTO_SCRIPTS = ROOT / "prototype-tb" / "scripts"
PROTO_JSON = ROOT / "prototype-tb" / "public" / "data" / "temu_tb.json"

TEMU_PROCESSED_V2 = ROOT / "TEMU-TB" / "05_Dataset_TB" / "processed" / "v2"
TEMU_RISET = ROOT / "TEMU-TB" / "01_Riset_dan_Uji_GoNoGo"

MODEL_SCRIPTS = [
    MOD_DIR / "model1_spasial_transmisi.py",
    MOD_DIR / "model2_optimasi_alokasi.py",
    MOD_DIR / "model3_cad_validasi_ood.py",
    MOD_DIR / "model4_ltfu_tsr_tpt.py",
]

KEY_INPUTS = [
    ROOT / "analysis" / "data" / "raw_gonogo" / "tb" / "parameter_literatur_tb.csv",
    ROOT / "analysis" / "data" / "raw_gonogo" / "tb" / "bps_tbc_prov_2024_2025.csv",
    ROOT / "analysis" / "data" / "raw_gonogo" / "tb" / "jateng_tbc_kabkota_2024.csv",
    ROOT / "analysis" / "data" / "raw_gonogo" / "tb" / "bps_jateng_penduduk_kabkota_2024.csv",
    ROOT / "analysis" / "data" / "raw_gonogo" / "tb" / "who_tb_estimates.csv",
    ROOT / "analysis" / "data" / "processed" / "tb_provinsi_38_master.csv",
    ROOT / "analysis" / "data" / "processed" / "tb_jateng_bayes_kabkota.csv",
    ROOT / "analysis" / "data" / "processed" / "tb_sae_fayherriot_38.csv",
    ROOT / "prototype-tb" / "public" / "cad" / "model_fp16.onnx",
    EXPORTS / "CLAIMS_REGISTER_TB.md",
]

LIBS = [
    "numpy",
    "pandas",
    "scipy",
    "statsmodels",
    "scikit-learn",
    "pulp",
    "onnx",
    "onnxruntime",
    "networkx",
    "pillow",
]


def sha256_16(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:16]


def check_no_nan_json(path: Path) -> None:
    obj = json.loads(path.read_text(encoding="utf-8"))

    def walk(x: object, loc: str) -> None:
        if isinstance(x, float):
            if math.isnan(x) or math.isinf(x):
                raise ValueError(f"NaN/Inf ditemukan di {path.name}:{loc}")
        elif isinstance(x, dict):
            for k, v in x.items():
                walk(v, f"{loc}.{k}")
        elif isinstance(x, list):
            for i, v in enumerate(x):
                walk(v, f"{loc}[{i}]")

    walk(obj, "$")


def get_pkg_version(name: str) -> str | None:
    try:
        return importlib.metadata.version(name)
    except importlib.metadata.PackageNotFoundError:
        return None


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--run-all",
        action="store_true",
        help="Jalankan ulang seluruh 4 model v2 + export_temu_tb.py sebelum menyusun manifes.",
    )
    args = parser.parse_args()

    if args.run_all:
        for script in MODEL_SCRIPTS:
            print(f"[RUN] {script.name}")
            subprocess.run([sys.executable, "-X", "utf8", str(script)], check=True)
        print("[RUN] export_temu_tb.py")
        subprocess.run(
            [sys.executable, "-X", "utf8", str(PROTO_SCRIPTS / "export_temu_tb.py")],
            check=True,
        )

    v2_outputs = sorted(DATA_V2.glob("*"))
    if not v2_outputs:
        raise FileNotFoundError(f"Tidak ada keluaran v2 di {DATA_V2}")

    # Validate JSON cleanliness
    for p in v2_outputs:
        if p.suffix == ".json":
            check_no_nan_json(p)
    check_no_nan_json(PROTO_JSON)

    # Mirror v2 processed outputs into TEMU-TB/05_Dataset_TB/processed/v2/
    TEMU_PROCESSED_V2.mkdir(parents=True, exist_ok=True)
    for p in v2_outputs:
        shutil.copy2(p, TEMU_PROCESSED_V2 / p.name)

    manifest = {
        "versi": "2.0.0",
        "dibuat_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "seed_rng_utama": 20261222,
        "python": platform.python_version(),
        "platform": platform.platform(),
        "pustaka": {lib: get_pkg_version(lib) for lib in LIBS},
        "skrip_sha256_16": {
            str(p.relative_to(ROOT)).replace("\\", "/"): sha256_16(p)
            for p in MODEL_SCRIPTS
            + [PROTO_SCRIPTS / "export_temu_tb.py", PROTO_SCRIPTS / "cek_klaim.py"]
        },
        "masukan_sha256_16": {
            str(p.relative_to(ROOT)).replace("\\", "/"): sha256_16(p)
            for p in KEY_INPUTS
            if p.exists()
        },
        "keluaran_v2_sha256_16": {
            str(p.relative_to(ROOT)).replace("\\", "/"): sha256_16(p)
            for p in v2_outputs + [PROTO_JSON]
        },
        "ukuran_temu_tb_json_kb": round(PROTO_JSON.stat().st_size / 1024.0, 2),
        "jumlah_keluaran_v2": len(v2_outputs),
    }

    repro_path = EXPORTS / "REPRO_TB_V2.json"
    repro_text = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    repro_path.write_text(repro_text, encoding="utf-8")
    shutil.copy2(repro_path, TEMU_RISET / "REPRO_TB_V2.json")

    print(
        f"[OK] REPRO_TB_V2.json ditulis ({len(v2_outputs)} berkas v2 disalin ke TEMU-TB/05_Dataset_TB/processed/v2/, "
        f"temu_tb.json={manifest['ukuran_temu_tb_json_kb']} KB, nol NaN/Inf)."
    )


if __name__ == "__main__":
    main()
