"""Generate 20 TBX11K validation sample images + Grad-CAM layer4 overlays (40 PNGs total).

Selection (Implementation Plan I-4):
  - 10 TB images (including 1 false negative below TPP threshold)
  - 10 non-TB images (mix of healthy + sick non-TB, including 1 false positive / highest non-TB)
  - Total 20 sample pairs = 40 PNGs in `public/cad/sampel/` + `manifest.json` with attribution.

Run from `prototype-tb/`:
  python -X utf8 scripts/gradcam_sampel.py
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import torch
import torchvision
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ANALYSIS = ROOT / "analysis"
CAD_CACHE = ANALYSIS / "data" / "raw_tb_cad"
TBX_ROOT = ANALYSIS / "data" / "raw_tb_cad_src" / "TBX11K"
PROTO_TB = Path(__file__).resolve().parents[1]
OUT_DIR = PROTO_TB / "public" / "cad" / "sampel"

MEAN = torch.tensor([0.485, 0.456, 0.406], dtype=torch.float32).view(1, 3, 1, 1)
STD = torch.tensor([0.229, 0.224, 0.225], dtype=torch.float32).view(1, 3, 1, 1)
INFER_SIZE = 224
DISPLAY_SIZE = 384
ATRIBUSI = "TBX11K, CC BY 4.0, Liu dkk. 2020"


def colormap_temu(norm_map: np.ndarray) -> np.ndarray:
    """Map [0, 1] Grad-CAM activation to RGBA using TEMU-TB warm alert ramp.

    Low values (< 0.18) fade to fully transparent so the radiograph remains clear;
    mid-high values transition seafoam/mango -> coral -> bougainvillea.
    """
    v = np.clip(norm_map, 0.0, 1.0)
    h, w = v.shape
    rgba = np.zeros((h, w, 4), dtype=np.uint8)

    # Color stops: (pos, R, G, B)
    stops = [
        (0.0, 10, 143, 157),    # teal
        (0.35, 217, 138, 58),   # mango (#d98a3a)
        (0.70, 198, 90, 75),    # coral-heat (#c65a4b)
        (1.0, 184, 34, 123),    # bougainvillea (#b8227b)
    ]
    r = np.zeros_like(v)
    g = np.zeros_like(v)
    b = np.zeros_like(v)
    for (p0, r0, g0, b0), (p1, r1, g1, b1) in zip(stops[:-1], stops[1:]):
        mask = (v >= p0) & (v <= p1)
        t = np.where(mask, (v - p0) / max(p1 - p0, 1e-6), 0.0)
        r = np.where(mask, r0 + t * (r1 - r0), r)
        g = np.where(mask, g0 + t * (g1 - g0), g)
        b = np.where(mask, b0 + t * (b1 - b0), b)

    alpha = np.clip((v - 0.16) / 0.84, 0.0, 1.0) ** 0.85 * 225.0
    rgba[..., 0] = np.clip(r, 0, 255).astype(np.uint8)
    rgba[..., 1] = np.clip(g, 0, 255).astype(np.uint8)
    rgba[..., 2] = np.clip(b, 0, 255).astype(np.uint8)
    rgba[..., 3] = np.clip(alpha, 0, 255).astype(np.uint8)
    return rgba


def compute_gradcam(net: torch.nn.Module, x_tensor: torch.Tensor) -> np.ndarray:
    acts: list[torch.Tensor] = []
    grads: list[torch.Tensor] = []

    def fwd_hook(_m, _inp, out):
        acts.append(out.detach())

    def bwd_hook(_m, _gin, gout):
        grads.append(gout[0].detach())

    h1 = net.layer4.register_forward_hook(fwd_hook)
    h2 = net.layer4.register_full_backward_hook(bwd_hook)
    try:
        net.zero_grad()
        x_req = x_tensor.clone().requires_grad_(True)
        logit = net(x_req)[0, 0]
        logit.backward()
        a = acts[0][0]   # (C, H, W)
        g = grads[0][0]  # (C, H, W)
        weights = g.mean(dim=(1, 2), keepdim=True)
        cam = torch.relu((weights * a).sum(dim=0)).cpu().numpy()
        if cam.max() > 0:
            cam = (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)
        return cam
    finally:
        h1.remove()
        h2.remove()


def subcat_of(rel_path: str) -> str:
    prefix = rel_path.split("/")[0]
    if prefix == "tb":
        return "tb"
    if prefix == "health":
        return "sehat"
    return "sakit_non_tb"


def main() -> None:
    scores_npz = CAD_CACHE / "onnx_val_scores.npz"
    pt_path = CAD_CACHE / "resnet18_tbx11k.pt"
    if not scores_npz.exists() or not pt_path.exists():
        sys.exit("Jalankan export_onnx.py terlebih dahulu agar onnx_val_scores.npz tersedia.")

    z = np.load(scores_npz, allow_pickle=True)
    rel = [str(r) for r in z["rel"]]
    y = z["y"].astype(int)
    p_ox = z["p_onnx"].astype(float)
    ambang_tpp = float(z["ambang_tpp"][0])

    # Select 10 TB (including 1 false negative) and 10 non-TB (including 1 false positive)
    tb_idx = np.where(y == 1)[0]
    non_idx = np.where(y == 0)[0]

    # Sort TB descending by score
    tb_sorted = tb_idx[np.argsort(-p_ox[tb_idx])]
    # 1 false negative: lowest-score TB below ambang_tpp
    tb_below = tb_idx[p_ox[tb_idx] < ambang_tpp]
    fn_i = int(tb_below[np.argmin(p_ox[tb_below])]) if len(tb_below) else int(tb_sorted[-1])
    # 1 borderline TB just above ambang_tpp
    tb_above = tb_idx[p_ox[tb_idx] >= ambang_tpp]
    border_tb = int(tb_above[np.argmin(p_ox[tb_above])])
    # 8 well-spaced confident TB positives strictly above ambang_tpp
    rem_tb = [int(i) for i in tb_sorted if int(i) not in (fn_i, border_tb) and p_ox[int(i)] >= ambang_tpp]
    pick_tb = [rem_tb[int(round(k))] for k in np.linspace(0, len(rem_tb) - 1, 8)] + [border_tb, fn_i]

    # Sort non-TB descending by score
    non_sorted = non_idx[np.argsort(-p_ox[non_idx])]
    # 1 false positive: highest-score non-TB (>= ambang_tpp)
    fp_i = int(non_sorted[0])
    # Pick mix of sick_non_tb and healthy strictly below ambang_tpp for the remaining 9
    sick_rem = [int(i) for i in non_sorted[1:] if subcat_of(rel[int(i)]) == "sakit_non_tb" and p_ox[int(i)] < ambang_tpp]
    health_rem = [int(i) for i in non_sorted[1:] if subcat_of(rel[int(i)]) == "sehat" and p_ox[int(i)] < ambang_tpp]
    pick_sick = [sick_rem[int(round(k))] for k in np.linspace(0, len(sick_rem) - 1, 4)]
    pick_health = [health_rem[int(round(k))] for k in np.linspace(0, len(health_rem) - 1, 5)]
    pick_non = pick_health + pick_sick + [fp_i]

    selected = pick_tb + pick_non
    assert len(selected) == 20 and len(set(selected)) == 20, f"Selection error: {len(selected)}"

    net = torchvision.models.resnet18(weights=None)
    net.fc = torch.nn.Linear(512, 1)
    net.load_state_dict(torch.load(pt_path, map_location="cpu", weights_only=True))
    net.eval()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    # Remove any stale PNGs
    for old in OUT_DIR.glob("*.png"):
        old.unlink()

    manifest = []
    for k, idx in enumerate(selected, start=1):
        rel_p = rel[idx]
        img_path = TBX_ROOT / "imgs" / rel_p
        im_gray = Image.open(img_path).convert("L")
        im_disp = im_gray.resize((DISPLAY_SIZE, DISPLAY_SIZE), Image.BILINEAR)
        im_inf = im_gray.resize((INFER_SIZE, INFER_SIZE), Image.BILINEAR)

        arr_u8 = np.asarray(im_inf, dtype=np.uint8)
        x = torch.from_numpy(arr_u8).float().div(255.0).unsqueeze(0).unsqueeze(0)
        x = (x.repeat(1, 3, 1, 1) - MEAN) / STD

        cam = compute_gradcam(net, x)
        cam_img = Image.fromarray((cam * 255).astype(np.uint8), mode="L").resize(
            (DISPLAY_SIZE, DISPLAY_SIZE), Image.BILINEAR
        )
        cam_norm = np.asarray(cam_img, dtype=np.float32) / 255.0
        cam_rgba = Image.fromarray(colormap_temu(cam_norm), mode="RGBA")

        sample_id = f"smp-{k:02d}"
        orig_name = f"{sample_id}_orig.png"
        cam_name = f"{sample_id}_cam.png"
        im_disp.save(OUT_DIR / orig_name, optimize=True)
        cam_rgba.save(OUT_DIR / cam_name, optimize=True)

        gt = "tb" if y[idx] == 1 else "non_tb"
        sc = float(p_ox[idx])
        rujuk_tpp = sc >= ambang_tpp
        is_mis = (gt == "tb" and not rujuk_tpp) or (gt == "non_tb" and rujuk_tpp)
        subcat = subcat_of(rel_p)

        if idx == fn_i:
            catatan = "Contoh salah klasifikasi (negatif palsu pada ambang TPP): TB lolos skrining AI — bukti CAD tidak menggantikan penilaian klinis & TCM."
        elif idx == fp_i:
            catatan = "Contoh salah klasifikasi (positif palsu pada ambang TPP): kelainan paru non-TB memicu skor tinggi — menegaskan perlunya konfirmasi TCM."
        elif idx == border_tb:
            catatan = "Kasus TB batas ambang: sensitif terhadap penggeser kapasitas TCM."
        elif gt == "tb":
            catatan = "TB aktif (TBX11K val) dengan skor tinggi dan sorotan area paru terduga."
        elif subcat == "sakit_non_tb":
            catatan = "Kelainan paru non-TB (TBX11K val) — uji ketahanan model membedakan TB vs non-TB."
        else:
            catatan = "Rontgen paru sehat (TBX11K val) dengan skor rendah."

        manifest.append(
            {
                "id": sample_id,
                "kode": f"SMP-{k:02d}",
                "orig": f"/cad/sampel/{orig_name}",
                "cam": f"/cad/sampel/{cam_name}",
                "ground_truth": gt,
                "subkategori": subcat,
                "skor_onnx": round(sc, 4),
                "rujuk_default": bool(rujuk_tpp),
                "salah_klasifikasi": bool(is_mis),
                "catatan": catatan,
                "atribusi": ATRIBUSI,
            }
        )

    out_manifest = {
        "atribusi": ATRIBUSI,
        "ambang_tpp": round(ambang_tpp, 4),
        "jumlah_sampel": len(manifest),
        "jumlah_tb": sum(1 for m in manifest if m["ground_truth"] == "tb"),
        "jumlah_non_tb": sum(1 for m in manifest if m["ground_truth"] == "non_tb"),
        "jumlah_salah_klasifikasi": sum(1 for m in manifest if m["salah_klasifikasi"]),
        "sampel": manifest,
    }
    (OUT_DIR / "manifest.json").write_text(json.dumps(out_manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    pngs = list(OUT_DIR.glob("*.png"))
    total_kb = sum(p.stat().st_size for p in pngs) / 1024
    print(
        f"[OK] Generated {len(pngs)} PNGs ({total_kb:.1f} KB total) + manifest.json "
        f"(TB={out_manifest['jumlah_tb']}, non-TB={out_manifest['jumlah_non_tb']}, "
        f"salah_klasifikasi={out_manifest['jumlah_salah_klasifikasi']})"
    )


if __name__ == "__main__":
    main()
