"""Uji go/no-go topik lansia: G1 (Barthel 38 prov), G2 (pasokan keterapian fisik), G3 (hipotesis H1, H2, H5).

Usage: python uji_paradoks_lansia.py
Input : data/raw_gonogo/lansia/{ski_barthel_prov_38.csv, bps_lansia_pct_prov_2025.csv, bps_nakes_prov_2025.csv}
        data/shared/{bps_provinsi_38_indicators.csv, master_wilayah_38.csv}
Output: data/processed/gonogo_lansia_provinsi_38.csv + ringkasan di stdout

Masalah data yang ditangani:
- Tabel BPS nakes 2025 memotong angka >=1.000 jadi digit ribuannya saja (DKI "2" = 2.000-2.999).
  Untuk 4 provinsi terpotong, nilai diperlakukan sebagai interval [k*1000, k*1000+999] dan diambil
  sampel Monte Carlo dengan kendala total nasional "17" = 17.000-17.999 (rejection sampling).
- "Keterapian fisik" = fisioterapis + okupasi + wicara + akupunktur -> batas atas pasokan fisioterapis.
"""
import csv
import math
import random
import statistics as st
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from uji_paradoks_slb import gini, spearman, theil  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "data/raw_gonogo/lansia"
JAWA = {"DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur", "Banten"}
TANAH_PAPUA = {"Papua", "Papua Barat", "Papua Tengah", "Papua Selatan", "Papua Pegunungan", "Papua Barat Daya"}
TERPOTONG = {"DKI Jakarta", "Jawa Barat", "Jawa Tengah", "Jawa Timur"}  # tampil "2","2","3","2" di BPS
NAS_LO, NAS_HI = 17000, 17999  # Indonesia tampil "17"
N_MC = 20000


def rd(path):
    return list(csv.DictReader(open(path, encoding="utf-8-sig")))


def wilayah(p):
    return "Jawa" if p in JAWA else ("Tanah Papua" if p in TANAH_PAPUA else "Luar Jawa lain")


def theil_between(x, w, groups):
    W = sum(w)
    mu = sum(a * b for a, b in zip(x, w)) / W
    out = 0.0
    for g in set(groups):
        idx = [i for i, gg in enumerate(groups) if gg == g]
        wg = sum(w[i] for i in idx)
        mug = sum(x[i] * w[i] for i in idx) / wg
        if mug > 0:
            out += (wg / W) * (mug / mu) * math.log(mug / mu)
    return out


def pct(v, q):
    v = sorted(v)
    return v[min(len(v) - 1, int(q * len(v)))]


def boot_rho(x, y, n=2000, seed=7):
    rnd = random.Random(seed)
    idx = range(len(x))
    rs = []
    for _ in range(n):
        s = [rnd.choice(idx) for _ in idx]
        rs.append(spearman([x[i] for i in s], [y[i] for i in s]))
    # ponytail: bootstrap atas 38 provinsi hanya indikatif (provinsi adalah populasi, bukan sampel)
    return pct(rs, 0.025), pct(rs, 0.975)


def main():
    ind = rd(ROOT / "data/shared/bps_provinsi_38_indicators.csv")
    pop = {r["provinsi"]: float(r["pop_2025_ribu"]) for r in ind}
    p0 = {r["provinsi"]: float(r["kemiskinan_p0_mar2025"]) for r in ind}
    pulau = {r["provinsi"]: r["region_pulau"] for r in rd(ROOT / "data/shared/master_wilayah_38.csv")}
    lpct = {r["provinsi"]: float(r["lansia_pct"]) for r in rd(RAW / "bps_lansia_pct_prov_2025.csv")}
    bar = {r["provinsi"]: r for r in rd(RAW / "ski_barthel_prov_38.csv")}
    nas = bar.pop("Indonesia")
    nakes = {r["Provinsi"]: r["Jumlah Tenaga Keterapian Fisik"] for r in rd(RAW / "bps_nakes_prov_2025.csv")
             if r["Provinsi"] in pop}
    provs = sorted(pop)
    for d, nm in ((lpct, "lansia"), (bar, "barthel"), (nakes, "nakes"), (pulau, "master")):
        assert set(d) == set(pop), f"{nm}: {set(d) ^ set(pop)}"

    lansia = {p: pop[p] * lpct[p] / 100 for p in provs}  # ribu orang
    tot_l = sum(lansia.values())
    print(f"Lansia 60+ 2025: {tot_l / 1000:.2f} juta ({tot_l / sum(pop.values()):.2%} penduduk)")

    # --- G1: validasi tabel Barthel + koreksi label Papua via N tertimbang ---
    k = float(nas["n_tertimbang"]) / tot_l
    dev = {p: math.log(float(bar[p]["n_tertimbang"]) / (lansia[p] * k)) for p in provs}
    dev_printed = [math.log(float(r["n_tertimbang"]) / (lansia[r["provinsi_tercetak"]] * k))
                   for r in bar.values() if r["label_dikoreksi"] == "1"]
    papua_fix = [dev[p] for p in TANAH_PAPUA]
    print("\n[G1] Barthel SKI 2023 38 provinsi terekstrak. Cek N tertimbang vs jumlah lansia BPS:")
    print(f"  median |log rasio| 32 prov non-Papua: {st.median(abs(dev[p]) for p in provs if p not in TANAH_PAPUA):.3f}")
    print(f"  Tanah Papua, label dikoreksi : rata |log rasio| {st.mean(map(abs, papua_fix)):.3f}")
    print(f"  Tanah Papua, label tercetak  : rata |log rasio| {st.mean(map(abs, dev_printed)):.3f}")
    assert st.mean(map(abs, papua_fix)) < st.mean(map(abs, dev_printed)), "koreksi label Papua tidak didukung N"
    print(f"  Mandiri nasional {nas['mandiri_pct']}% (CI {nas['mandiri_lo']}-{nas['mandiri_hi']}); tergantung {nas['tergantung_pct']}%")
    small = [(p, int(bar[p]["n_tertimbang"])) for p in provs if int(bar[p]["n_tertimbang"]) < 300]
    print(f"  Provinsi N tertimbang <300 (CI lebar): {small}")
    terg = {p: float(bar[p]["tergantung_pct"]) for p in provs}
    terg_lo = {p: 100 - float(bar[p]["mandiri_hi"]) for p in provs}
    sig_hi = [p for p in provs if terg_lo[p] > 100 - float(nas["mandiri_lo"])]
    print(f"  Tergantung signifikan > nasional (CI bawah prov > CI atas nas): {sig_hi}")
    top = sorted(provs, key=lambda p: -terg[p])[:5]
    print("  5 tertinggi % tergantung:", [(p, terg[p], f"{terg_lo[p]:.1f}-{100 - float(bar[p]['mandiri_lo']):.1f}") for p in top])
    print("  5 terendah:", [(p, terg[p]) for p in sorted(provs, key=lambda p: terg[p])[:5]])

    # --- G2: pasokan keterapian fisik, 4 provinsi terpotong -> interval + kendala nasional ---
    known = {p: int(nakes[p]) for p in provs if p not in TERPOTONG}
    s_known = sum(known.values())
    lo_t = sum(int(nakes[p]) * 1000 for p in TERPOTONG)
    print(f"\n[G2] Keterapian fisik: {len(known)} prov utuh (jumlah {s_known}); 4 prov terpotong {sorted(TERPOTONG)}")
    print(f"  Rentang total 4 prov terpotong: {lo_t}-{lo_t + 3996}; agar nasional 17.000-17.999 perlu {NAS_LO - s_known}-{NAS_HI - s_known}")
    rnd = random.Random(21)
    draws = []
    while len(draws) < N_MC:
        d = {p: int(nakes[p]) * 1000 + rnd.randint(0, 999) for p in TERPOTONG}
        if NAS_LO <= s_known + sum(d.values()) <= NAS_HI:
            draws.append(d)

    groups3 = [wilayah(p) for p in provs]
    groups6 = [pulau[p] for p in provs]
    w = [lansia[p] for p in provs]
    zl = {p: (lpct[p] - st.mean(lpct.values())) / st.pstdev(lpct.values()) for p in provs}
    zt = {p: (terg[p] - st.mean(terg.values())) / st.pstdev(terg.values()) for p in provs}
    res = {"theil": [], "b3": [], "b6": [], "gini": [], "jawa": [], "luar": [], "papua": [], "rho_need": []}
    ranks = {p: [] for p in provs}
    quad = {p: 0 for p in provs}
    for d in draws:
        sup = {p: (known.get(p) or d[p]) / lansia[p] * 100 for p in provs}  # per 100 ribu lansia
        x = [sup[p] for p in provs]
        t = theil(x, w)
        res["theil"].append(t)
        res["b3"].append(theil_between(x, w, groups3) / t)
        res["b6"].append(theil_between(x, w, groups6) / t)
        res["gini"].append(gini(x, w))
        for g, key in (("Jawa", "jawa"), ("Luar Jawa lain", "luar"), ("Tanah Papua", "papua")):
            idx = [j for j, gg in enumerate(groups3) if gg == g]
            res[key].append(sum(x[j] * w[j] for j in idx) / sum(w[j] for j in idx))
        for r_, p in enumerate(sorted(provs, key=lambda p: sup[p])):
            ranks[p].append(r_ + 1)
        # kuadran: need = a*z(% lansia) + (1-a)*z(% tergantung), bobot a acak; supply = per 100 ribu lansia
        a = rnd.choice((0.25, 0.5, 0.75))
        need = {p: a * zl[p] + (1 - a) * zt[p] for p in provs}
        mn, ms = st.median(need.values()), st.median(x)
        for p in provs:
            quad[p] += need[p] > mn and sup[p] < ms
        res["rho_need"].append(spearman([need[p] for p in provs], x))
    need05 = {p: 0.5 * zl[p] + 0.5 * zt[p] for p in provs}

    def ci(v):
        return f"{st.median(v):.3f} [P5 {pct(v, .05):.3f} - P95 {pct(v, .95):.3f}]"

    print(f"  Monte Carlo diterima: {N_MC} draw")
    print(f"  Pasokan per 100 ribu lansia, rata tertimbang: Jawa {ci(res['jawa'])} | Luar Jawa lain {ci(res['luar'])} | Tanah Papua {ci(res['papua'])}")
    print(f"  P(Jawa < Luar Jawa lain) = {sum(a < b for a, b in zip(res['jawa'], res['luar'])) / N_MC:.3f}")
    print(f"  Gini (bobot lansia) {ci(res['gini'])}; Theil T {ci(res['theil'])}")
    print(f"  Porsi Theil antar-wilayah Jawa/Luar/Papua {ci(res['b3'])}; antar 6 pulau {ci(res['b6'])}")
    mr = {p: st.median(ranks[p]) for p in provs}
    print("  Peringkat terendah (1=paling sedikit per lansia):", [(p, mr[p]) for p in sorted(provs, key=mr.get)[:8]])
    print("  Peringkat Jawa:", [(p, mr[p], f"{min(ranks[p])}-{max(ranks[p])}") for p in sorted(JAWA, key=mr.get)])

    # --- G3: H1 (tua tapi mandiri) dan H5 (gradien kemiskinan) ---
    print("\n[G3] Hipotesis")
    xs, ys = [lpct[p] for p in provs], [terg[p] for p in provs]
    lo, hi = boot_rho(xs, ys)
    print(f"  H1 rho(% lansia, % tergantung) = {spearman(xs, ys):.3f} [boot 95% {lo:.3f}-{hi:.3f}] n=38")
    big = [p for p in provs if int(bar[p]["n_tertimbang"]) >= 300]
    xb, yb = [lpct[p] for p in big], [terg[p] for p in big]
    lo, hi = boot_rho(xb, yb)
    print(f"     hanya N>=300: rho = {spearman(xb, yb):.3f} [{lo:.3f}-{hi:.3f}] n={len(big)}")
    print(f"     DIY: lansia {lpct['DI Yogyakarta']}% tergantung {terg['DI Yogyakarta']}% | nasional {nas['tergantung_pct']}%")
    zp = [p0[p] for p in provs]
    lo, hi = boot_rho(zp, ys)
    print(f"  H5 rho(kemiskinan P0, % tergantung) = {spearman(zp, ys):.3f} [{lo:.3f}-{hi:.3f}]")
    print(f"  Need vs supply rho (MC) {ci(res['rho_need'])}")

    stab = {p: quad[p] / N_MC for p in provs}
    stable = sorted((p for p in provs if stab[p] >= 0.8), key=lambda p: -stab[p])
    print(f"  Kuadran 'need tinggi, pasokan rendah' stabil >=80% draw: {[(p, round(stab[p], 2)) for p in stable]}")

    out = []
    for p in provs:
        sup_med = st.median((known.get(p) or d[p]) / lansia[p] * 100 for d in draws)
        out.append({"provinsi": p, "wilayah": wilayah(p), "region_pulau": pulau[p], "lansia_pct_2025": lpct[p],
                    "lansia_ribu_2025": round(lansia[p], 1), "tergantung_pct_ski2023": terg[p],
                    "tergantung_lo": round(terg_lo[p], 1), "tergantung_hi": round(100 - float(bar[p]["mandiri_lo"]), 1),
                    "n_tertimbang_ski": bar[p]["n_tertimbang"], "label_ski_dikoreksi": bar[p]["label_dikoreksi"],
                    "keterapian_fisik_2025": known.get(p, f"{int(nakes[p])}xxx"), "keterapian_terpotong": int(p in TERPOTONG),
                    "keterapian_per100rb_lansia_median": round(sup_med, 2), "peringkat_pasokan_median": mr[p],
                    "need_z_a05": round(need05[p], 3), "p_kuadran_need_tinggi_pasokan_rendah": round(stab[p], 3),
                    "kemiskinan_p0": p0[p]})
    with open(ROOT / "data/processed/gonogo_lansia_provinsi_38.csv", "w", newline="", encoding="utf-8") as f:
        wr = csv.DictWriter(f, fieldnames=list(out[0]))
        wr.writeheader()
        wr.writerows(sorted(out, key=lambda r: r["peringkat_pasokan_median"]))

    assert abs(theil_between([1.0, 2.0], [1.0, 1.0], ["a", "b"]) - theil([1.0, 2.0], [1.0, 1.0])) < 1e-12  # 1 per grup -> semua antar
    assert all(NAS_LO <= s_known + sum(d.values()) <= NAS_HI for d in draws[:100])


if __name__ == "__main__":
    main()
