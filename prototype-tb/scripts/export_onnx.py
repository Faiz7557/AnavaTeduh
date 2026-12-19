"""Export trained ResNet-18 TBX11K model to ONNX FP16 and verify parity on 1,800 val images.

Outputs:
  public/cad/model_fp16.onnx              (<= 25 MB, opset 17, keep_io_types=True)
  public/cad/meta.json                    (preprocessing spec, ONNX-derived TPP threshold & ROC)
  tests/fixtures/cad_preprocess_fixture.json (pixel->tensor parity fixture for Vitest)

Run from `prototype-tb/`:
  python -X utf8 scripts/export_onnx.py
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import onnx
import onnxruntime as ort
import torch
import torchvision
from onnxconverter_common import float16
from PIL import Image
from sklearn.metrics import roc_auc_score

ROOT = Path(__file__).resolve().parents[2]
ANALYSIS = ROOT / "analysis"
CAD_CACHE = ANALYSIS / "data" / "raw_tb_cad"
TBX_ROOT = ANALYSIS / "data" / "raw_tb_cad_src" / "TBX11K"
PROTO_TB = Path(__file__).resolve().parents[1]
OUT_DIR = PROTO_TB / "public" / "cad"
FIXTURE_PATH = PROTO_TB / "tests" / "fixtures" / "cad_preprocess_fixture.json"

MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32).reshape(1, 3, 1, 1)
STD = np.array([0.229, 0.224, 0.225], dtype=np.float32).reshape(1, 3, 1, 1)
SIZE = 224


def load_val_list() -> tuple[list[str], np.ndarray]:
    f = TBX_ROOT / "lists" / "TBX11K_val.txt"
    rel = [ln.strip().split()[0] for ln in f.read_text(encoding="utf-8").splitlines() if ln.strip()]
    y = np.array([1 if r.split("/")[0] == "tb" else 0 for r in rel], dtype=np.int64)
    return rel, y


def preprocess_u8(batch_u8: np.ndarray) -> np.ndarray:
    x = batch_u8.astype(np.float32) / 255.0
    x = np.repeat(x[:, None, :, :], 3, axis=1)
    return (x - MEAN) / STD


def sigmoid(x: np.ndarray) -> np.ndarray:
    return 1.0 / (1.0 + np.exp(-np.clip(x, -60.0, 60.0)))


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    FIXTURE_PATH.parent.mkdir(parents=True, exist_ok=True)

    pt_path = CAD_CACHE / "resnet18_tbx11k.pt"
    val_npy = CAD_CACHE / "cache_val_224.npy"
    if not pt_path.exists() or not val_npy.exists():
        sys.exit(f"Model atau cache val tidak ditemukan di {CAD_CACHE}")

    net = torchvision.models.resnet18(weights=None)
    net.fc = torch.nn.Linear(512, 1)
    net.load_state_dict(torch.load(pt_path, map_location="cpu", weights_only=True))
    net.eval()

    fp32_tmp = OUT_DIR / "_tmp_fp32.onnx"
    fp16_out = OUT_DIR / "model_fp16.onnx"

    dummy = torch.randn(1, 3, SIZE, SIZE, dtype=torch.float32)
    torch.onnx.export(
        net,
        dummy,
        str(fp32_tmp),
        export_params=True,
        opset_version=17,
        do_constant_folding=True,
        input_names=["citra"],
        output_names=["logit"],
        dynamic_axes={"citra": {0: "batch"}, "logit": {0: "batch"}},
        dynamo=False,
    )

    model_fp32 = onnx.load(str(fp32_tmp))
    onnx.checker.check_model(model_fp32)
    model_fp16 = float16.convert_float_to_float16(model_fp32, keep_io_types=True)
    onnx.save(model_fp16, str(fp16_out))
    fp32_tmp.unlink(missing_ok=True)

    size_mb = fp16_out.stat().st_size / (1024 * 1024)
    print(f"[OK] Exported {fp16_out} ({size_mb:.2f} MB)")
    if size_mb > 25.0:
        sys.exit(f"[FAIL] Ukuran ONNX {size_mb:.2f} MB melebihi batas 25 MB")

    # Parity test on all 1,800 validation images
    rel_va, y_va = load_val_list()
    X_va = np.load(val_npy)
    assert len(X_va) == len(y_va) == 1800, f"Unexpected val size: {len(X_va)}"

    # PyTorch FP32 predictions
    pt_scores = []
    with torch.no_grad():
        for i in range(0, len(X_va), 64):
            xb = torch.from_numpy(preprocess_u8(X_va[i : i + 64]))
            logits = net(xb).squeeze(1).numpy()
            pt_scores.append(sigmoid(logits))
    p_pt = np.concatenate(pt_scores)

    # ONNX Runtime FP16 predictions
    sess = ort.InferenceSession(str(fp16_out), providers=["CPUExecutionProvider"])
    ox_scores = []
    for i in range(0, len(X_va), 64):
        xb = preprocess_u8(X_va[i : i + 64]).astype(np.float32)
        logits = sess.run(["logit"], {"citra": xb})[0].reshape(-1)
        ox_scores.append(sigmoid(logits))
    p_ox = np.concatenate(ox_scores)

    auc_pt = float(roc_auc_score(y_va, p_pt))
    auc_ox = float(roc_auc_score(y_va, p_ox))
    delta_auc = abs(auc_ox - auc_pt)
    corr = float(np.corrcoef(p_pt, p_ox)[0, 1])
    max_diff = float(np.max(np.abs(p_pt - p_ox)))

    print(
        f"[PARITY] n={len(y_va)} | AUC PyTorch={auc_pt:.6f} | AUC ONNX FP16={auc_ox:.6f} "
        f"| |dAUC|={delta_auc:.6f} | r={corr:.6f} | max|diff|={max_diff:.6f}"
    )

    if delta_auc > 0.002:
        sys.exit(f"[FAIL] |delta_auc|={delta_auc:.6f} > 0.002")
    if corr < 0.999:
        sys.exit(f"[FAIL] korelasi skor={corr:.6f} < 0.999")

    # Compute TPP threshold & ROC strictly from ONNX outputs (TRD §4.3)
    ambang_tpp = float(np.quantile(p_ox[y_va == 1], 0.10, method="lower"))
    se_tpp = float((p_ox[y_va == 1] >= ambang_tpp).mean())
    sp_tpp = float((p_ox[y_va == 0] < ambang_tpp).mean())

    # Build clean ROC curve sorted descending by threshold
    qs = np.unique(np.r_[0.0, np.linspace(0.0, 1.0, 41), np.quantile(p_ox, np.linspace(0.0, 1.0, 160)), ambang_tpp, 1.0])
    roc_points = []
    for t in qs[::-1]:
        se = float((p_ox[y_va == 1] >= t).mean())
        sp = float((p_ox[y_va == 0] < t).mean())
        roc_points.append({"ambang": round(float(t), 6), "se": round(se, 4), "sp": round(sp, 4)})

    meta = {
        "model": "ResNet-18 TBX11K (CC BY 4.0, Liu dkk. 2020)",
        "label": "PROTOTIPE",
        "onnx": "model_fp16.onnx",
        "ukuran_mb": round(size_mb, 2),
        "opset": 17,
        "input": {
            "nama": "citra",
            "bentuk": [1, 3, SIZE, SIZE],
            "grayscale_ulang_3": True,
            "mean": [0.485, 0.456, 0.406],
            "std": [0.229, 0.224, 0.225],
            "resize": "bilinear",
        },
        "output": {"nama": "logit", "aktivasi": "sigmoid"},
        "ambang_tpp": round(ambang_tpp, 4),
        "se_tpp": round(se_tpp, 4),
        "sp_tpp": round(sp_tpp, 4),
        "auc_val": round(auc_pt, 6),
        "n_val": int(len(y_va)),
        "tb_val": int(y_va.sum()),
        "roc": roc_points,
        "paritas": {
            "auc_pytorch": round(auc_pt, 6),
            "auc_onnx": round(auc_ox, 6),
            "delta_auc": round(delta_auc, 6),
            "korelasi_skor": round(corr, 6),
            "maks_selisih_skor": round(max_diff, 6),
            "lulus": True,
        },
    }
    (OUT_DIR / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

    # Save ONNX val scores cache for gradcam_sampel.py so scores are 100% consistent
    np.savez(
        CAD_CACHE / "onnx_val_scores.npz",
        rel=np.array(rel_va),
        y=y_va,
        p_onnx=p_ox,
        p_pt=p_pt,
        ambang_tpp=np.array([ambang_tpp]),
    )

    # Generate deterministic preprocessing parity fixture for Vitest (TRD §11)
    # 1) Synthetic 4x4 RGB image -> grayscale -> bilinear 224x224 -> NCHW ImageNet normalized
    rng = np.random.default_rng(20261219)
    rgb_4x4 = rng.integers(0, 256, size=(4, 4, 3), dtype=np.uint8)
    rgba_4x4 = np.concatenate([rgb_4x4, np.full((4, 4, 1), 255, dtype=np.uint8)], axis=-1)
    pil_gray = Image.fromarray(rgb_4x4, mode="RGB").convert("L")
    gray_4x4 = np.asarray(pil_gray, dtype=np.uint8)
    pil_res = pil_gray.resize((SIZE, SIZE), Image.BILINEAR)
    t_syn = preprocess_u8(np.asarray(pil_res, dtype=np.uint8)[None, :, :])[0]

    # Sample 32 deterministic coordinates across all 3 channels
    coords = [(int(c), int(r), int(col)) for c in (0, 1, 2) for r in (0, 55, 111, 167, 223) for col in (0, 111, 223)]
    fixture = {
        "width": 4,
        "height": 4,
        "rgba": rgba_4x4.reshape(-1).tolist(),
        "gray_4x4": gray_4x4.reshape(-1).tolist(),
        "sample_coords": coords,
        "sample_values": [round(float(t_syn[c, r, col]), 6) for (c, r, col) in coords],
        "channel_means": [round(float(t_syn[c].mean()), 6) for c in range(3)],
        "channel_stds": [round(float(t_syn[c].std()), 6) for c in range(3)],
    }
    FIXTURE_PATH.write_text(json.dumps(fixture, indent=2), encoding="utf-8")
    print(f"[OK] Written meta.json (ambang_tpp={ambang_tpp:.4f}, Se={se_tpp:.3f}, Sp={sp_tpp:.3f}) & preprocess fixture.")


if __name__ == "__main__":
    main()
