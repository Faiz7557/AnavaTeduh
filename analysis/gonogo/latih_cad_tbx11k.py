"""Latih model demo CAD (ResNet-18) pada TBX11K untuk triase TB vs non-TB.

Dataset: TBX11K (Liu dkk., CVPR 2020), CC BY 4.0, https://mmcheng.net/tb/.
Split: daftar resmi train -> latih; daftar resmi val -> uji (label test resmi tidak dipublikasikan).
Keluaran:
  data/processed/tb_cad_prediksi.csv   (file, split, y, skor) -> dibaca Seksi 12a & 20 notebook
  exports/CAD_METRIK_TBX11K.json       (AUC, konfigurasi, waktu)
  data/raw_tb_cad/resnet18_tbx11k.pt   (bobot; tidak di-commit)
Akurasi pada TBX11K BUKAN bukti kinerja di Indonesia ([PROTOTIPE]).
Jalankan dari root repo: py -X utf8 analysis/gonogo/latih_cad_tbx11k.py
"""
import csv
import json
import os
import sys
import time
from pathlib import Path

import numpy as np
import torch
import torchvision
from PIL import Image
from sklearn.metrics import roc_auc_score

BASE = Path(__file__).resolve().parents[1]
SRC = BASE / "data" / "raw_tb_cad_src"
CACHE = BASE / "data" / "raw_tb_cad"
CACHE.mkdir(parents=True, exist_ok=True)
SIZE, EPOCHS, BS, SEED = 224, int(os.environ.get("CAD_EPOCHS", 4)), 32, 20261219
torch.manual_seed(SEED); np.random.seed(SEED)
torch.set_num_threads(os.cpu_count() or 4)


def cari_root():
    hits = [p.parent for p in SRC.rglob("lists") if p.is_dir() and (p.parent / "imgs").is_dir()]
    if not hits:
        sys.exit(f"Folder TBX11K (berisi imgs/ dan lists/) tidak ditemukan di {SRC}")
    return hits[0]


def baca_daftar(root, nama):
    f = root / "lists" / nama
    if not f.exists():
        sys.exit(f"Daftar split {f} tidak ada; isi lists/: {sorted(p.name for p in (root / 'lists').iterdir())}")
    rel = [ln.strip().split()[0] for ln in f.read_text().splitlines() if ln.strip()]
    y = np.array([1 if r.split("/")[0] == "tb" else 0 for r in rel], dtype=np.int64)
    return rel, y


def muat(root, rel, tag):
    npy = CACHE / f"cache_{tag}_{SIZE}.npy"
    if npy.exists():
        return np.load(npy)
    arr = np.empty((len(rel), SIZE, SIZE), dtype=np.uint8)
    for i, r in enumerate(rel):
        arr[i] = np.asarray(Image.open(root / "imgs" / r).convert("L").resize((SIZE, SIZE), Image.BILINEAR))
        if i % 1000 == 0:
            print(f"  muat {tag}: {i}/{len(rel)}", flush=True)
    np.save(npy, arr)
    return arr


MEAN = torch.tensor([0.485, 0.456, 0.406]).view(1, 3, 1, 1)
STD = torch.tensor([0.229, 0.224, 0.225]).view(1, 3, 1, 1)


def ke_tensor(batch_u8, augment=False):
    x = torch.from_numpy(batch_u8).float().div(255).unsqueeze(1)
    if augment:  # rotasi +-7 derajat dan skala +-7,5%
        rad = (torch.rand(len(x)) - 0.5) * 14 * np.pi / 180
        s = 1 + (torch.rand(len(x)) - 0.5) * 0.15
        theta = torch.zeros(len(x), 2, 3)
        theta[:, 0, 0] = torch.cos(rad) / s; theta[:, 0, 1] = -torch.sin(rad) / s
        theta[:, 1, 0] = torch.sin(rad) / s; theta[:, 1, 1] = torch.cos(rad) / s
        grid = torch.nn.functional.affine_grid(theta, x.shape, align_corners=False)
        x = torch.nn.functional.grid_sample(x, grid, padding_mode="border", align_corners=False)
    return (x.repeat(1, 3, 1, 1) - MEAN) / STD


def prediksi(net, X):
    net.eval(); out = []
    with torch.no_grad():
        for i in range(0, len(X), 64):
            out.append(torch.sigmoid(net(ke_tensor(X[i:i + 64])).squeeze(1)))
    return torch.cat(out).numpy()


def main():
    t0 = time.time()
    root = cari_root()
    print(f"[OK] Root TBX11K: {root}")
    rel_tr, y_tr = baca_daftar(root, "TBX11K_train.txt")
    rel_va, y_va = baca_daftar(root, "TBX11K_val.txt")
    print(f"[OK] train {len(rel_tr)} (TB {y_tr.sum()}), val {len(rel_va)} (TB {y_va.sum()})")
    X_tr, X_va = muat(root, rel_tr, "train"), muat(root, rel_va, "val")

    net = torchvision.models.resnet18(weights="IMAGENET1K_V1")
    net.fc = torch.nn.Linear(512, 1)
    opt = torch.optim.AdamW(net.parameters(), lr=3e-4, weight_decay=1e-4)
    steps = EPOCHS * int(np.ceil(len(X_tr) / BS))
    sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=3e-4, total_steps=steps)
    lossf = torch.nn.BCEWithLogitsLoss(pos_weight=torch.tensor((1 - y_tr.mean()) / y_tr.mean()))
    hist = []
    for ep in range(EPOCHS):
        net.train(); idx = np.random.permutation(len(X_tr)); tl = 0.0
        for b in range(0, len(idx), BS):
            j = idx[b:b + BS]
            opt.zero_grad()
            loss = lossf(net(ke_tensor(X_tr[j], augment=True)).squeeze(1), torch.from_numpy(y_tr[j]).float())
            loss.backward(); opt.step(); sched.step(); tl += loss.item() * len(j)
        auc_va = roc_auc_score(y_va, prediksi(net, X_va))
        hist.append({"epoch": ep + 1, "loss": tl / len(X_tr), "auc_val": auc_va, "menit": (time.time() - t0) / 60})
        print(f"  epoch {ep + 1}/{EPOCHS}: loss {tl / len(X_tr):.4f}, AUC val {auc_va:.4f} ({(time.time() - t0) / 60:.1f} mnt)", flush=True)

    p_va = prediksi(net, X_va)
    torch.save(net.state_dict(), CACHE / "resnet18_tbx11k.pt")
    with open(BASE / "data" / "processed" / "tb_cad_prediksi.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["file", "split", "y", "skor"])
        w.writerows([(r, "val", int(y), round(float(p), 6)) for r, y, p in zip(rel_va, y_va, p_va)])
    met = {"dataset": "TBX11K (CC BY 4.0, Liu dkk. CVPR 2020)", "model": "ResNet-18 ImageNet, fine-tune penuh",
           "ukuran": SIZE, "epoch": EPOCHS, "seed": SEED, "n_train": len(rel_tr), "n_uji_val": len(rel_va),
           "tb_uji": int(y_va.sum()), "auc_val": float(roc_auc_score(y_va, p_va)), "riwayat": hist,
           "menit_total": (time.time() - t0) / 60, "label": "[PROTOTIPE] bukan bukti kinerja di Indonesia"}
    (BASE / "exports" / "CAD_METRIK_TBX11K.json").write_text(json.dumps(met, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"[OK] AUC val {met['auc_val']:.4f}; prediksi -> data/processed/tb_cad_prediksi.csv ({met['menit_total']:.1f} mnt)")


if __name__ == "__main__":
    main()
