"""Uji syarat go/no-go #1-#2: apakah data pasokan SLB per wilayah memunculkan paradoks yang tajam.

Usage: python -I uji_paradoks_slb.py
Input : data/raw_gonogo/slb_program_per_kabkota.csv, data/shared/bps_provinsi_38_indicators.csv
Output: data/processed/gonogo_slb_provinsi_38.csv + ringkasan di stdout
Catatan: SDLB dipakai sebagai proksi jumlah SLB (1 SLB jenjang SD = 1 layanan SDLB).
"""
import csv
import math
import random
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JAWA = {"DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur", "Banten"}
TANAH_PAPUA = {"Papua", "Papua Barat", "Papua Tengah", "Papua Selatan", "Papua Pegunungan", "Papua Barat Daya"}


def norm(p):
    return p.replace("D.K.I.", "DKI").replace("D.I.", "DI").strip()


def theil(x, w):
    """Theil T of per-capita supply x with population weights w; zero-supply units contribute 0 (x ln x -> 0)."""
    mu = sum(a * b for a, b in zip(x, w)) / sum(w)
    return sum(b * (a / mu) * math.log(a / mu) for a, b in zip(x, w) if a > 0) / sum(w)


def theil_between(rows, key):
    W = sum(r["pop_ribu"] for r in rows)
    mu = sum(r["sdlb_per_juta"] * r["pop_ribu"] for r in rows) / W
    b = 0.0
    for g in {r[key] for r in rows}:
        sub = [r for r in rows if r[key] == g]
        wg = sum(r["pop_ribu"] for r in sub)
        mug = sum(r["sdlb_per_juta"] * r["pop_ribu"] for r in sub) / wg
        if mug > 0:
            b += (wg / W) * (mug / mu) * math.log(mug / mu)
    return b


def gini(x, w):
    pts = sorted(zip(x, w))
    W, S = sum(w), sum(a * b for a, b in zip(x, w))
    cum_s = area = 0.0
    for a, b in pts:
        area += (b / W) * (2 * cum_s + a * b / S)
        cum_s += a * b / S
    return 1 - area


def spearman(x, y):
    def rank(v):
        r = [0] * len(v)
        for k, i in enumerate(sorted(range(len(v)), key=lambda i: v[i])):
            r[i] = k
        return r
    rx, ry, n = rank(x), rank(y), len(x)
    return 1 - 6 * sum((a - b) ** 2 for a, b in zip(rx, ry)) / (n * (n * n - 1))


def main():
    kab = list(csv.DictReader(open(ROOT / "data/raw_gonogo/slb_program_per_kabkota.csv", encoding="utf-8")))
    bps = list(csv.DictReader(open(ROOT / "data/shared/bps_provinsi_38_indicators.csv", encoding="utf-8")))
    pop = {r["provinsi"]: float(r["pop_2025_ribu"]) for r in bps}
    pov = {r["provinsi"]: float(r["kemiskinan_p0_mar2025"]) for r in bps}

    agg = defaultdict(lambda: {"sdlb": 0, "total": 0, "n_kab": 0, "kab_nol": 0})
    for r in kab:
        a = agg[norm(r["provinsi"])]
        a["sdlb"] += int(r["sdlb"])
        a["total"] += int(r["total_program"])
        a["n_kab"] += 1
        a["kab_nol"] += int(r["total_program"]) == 0
    mismatch = set(agg) ^ set(pop)
    assert not mismatch, f"nama provinsi tidak cocok: {mismatch}"

    rows = [{"provinsi": p, **a, "pop_ribu": pop[p], "kemiskinan_p0": pov[p],
             "sdlb_per_juta": a["sdlb"] / pop[p] * 1000,
             "wilayah": "Jawa" if p in JAWA else ("Tanah Papua" if p in TANAH_PAPUA else "Luar Jawa lain")}
            for p, a in agg.items()]
    rows.sort(key=lambda r: r["sdlb_per_juta"])
    with open(ROOT / "data/processed/gonogo_slb_provinsi_38.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)

    tot_s, tot_p = sum(r["sdlb"] for r in rows), sum(r["pop_ribu"] for r in rows)
    print(f"SDLB nasional: {tot_s} layanan; {tot_s / tot_p * 1000:.2f} per 1 juta penduduk")
    print(f"Kab/kota tanpa satu pun layanan SLB: {sum(r['kab_nol'] for r in rows)} dari {sum(r['n_kab'] for r in rows)}")
    for g in ("Jawa", "Luar Jawa lain", "Tanah Papua"):
        sub = [r for r in rows if r["wilayah"] == g]
        s, pp = sum(r["sdlb"] for r in sub), sum(r["pop_ribu"] for r in sub)
        print(f"  {g:15s}: {s:5d} SDLB | {s / pp * 1000:5.2f}/juta | kab nol {sum(r['kab_nol'] for r in sub):2d}/{sum(r['n_kab'] for r in sub):3d} "
              f"| pangsa SDLB {s / tot_s:5.1%} vs pangsa penduduk {pp / tot_p:5.1%}")
    print("5 terendah per juta:", [(r["provinsi"], round(r["sdlb_per_juta"], 2)) for r in rows[:5]])
    print("5 tertinggi per juta:", [(r["provinsi"], round(r["sdlb_per_juta"], 2)) for r in rows[-5:]])

    x, w = [r["sdlb_per_juta"] for r in rows], [r["pop_ribu"] for r in rows]
    random.seed(21)
    boots = sorted(gini([r["sdlb_per_juta"] for r in s], [r["pop_ribu"] for r in s])
                   for s in ([random.choice(rows) for _ in rows] for _ in range(2000)))
    # ponytail: bootstrap over 38 provinces is indicative only (provinces are the population, not a sample)
    print(f"Gini pasokan SDLB per kapita (bobot penduduk): {gini(x, w):.3f} [bootstrap 95%: {boots[50]:.3f}-{boots[1949]:.3f}]")
    t = theil(x, w)
    print(f"Theil T: {t:.3f}; porsi antar-wilayah (Jawa / Luar Jawa lain / Tanah Papua): {theil_between(rows, 'wilayah') / t:.1%}")
    print(f"Spearman rho (SDLB per juta vs kemiskinan P0): {spearman(x, [r['kemiskinan_p0'] for r in rows]):.3f} (n={len(rows)})")

    assert abs(gini([1.0] * 5, [1.0] * 5)) < 1e-9  # equal distribution -> 0
    assert abs(theil([1.0] * 5, [1.0] * 5)) < 1e-12


if __name__ == "__main__":
    main()
