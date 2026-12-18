"""Uji go/no-go topik TB "kasus hilang": G1-G3.

Usage: py -P -X utf8 uji_paradoks_tb.py
Input : data/raw_gonogo/tb/profil_2023_bab6.pdf   (Profil Kesehatan 2023, Lampiran 56.a, data 2022, 34 prov)
        data/raw_gonogo/tb/bps_tbc_prov_2024_2025.csv (BPS "Kasus Penyakit Menurut Provinsi", 38 prov)
        data/processed/dt2_provinsi_38_des2025_master.csv (P0, IPM, penduduk)
        data/shared/master_wilayah_38.csv
Output: data/raw_gonogo/tb/profil2022_tb_prov_34.csv
        data/processed/gonogo_tb_provinsi_38.csv + ringkasan di stdout

Definisi:
- TC (treatment coverage, BPS "Angka Penemuan TBC") = kasus ternotifikasi / estimasi insidensi x 100.
- Porsi hilang = max(0, 100 - TC). Kasus hilang absolut hanya untuk 2022 (estimasi provinsi tersedia).
- Estimasi provinsi Kemenkes = jumlah estimasi kab/kota; TC > 100 berarti estimasi provinsi itu
  di bawah notifikasi (atau ada overdiagnosis), jadi ditandai, tidak dibuang.
"""
import csv
import re
import sys
from pathlib import Path

import pdfplumber

sys.path.insert(0, str(Path(__file__).resolve().parent))
from uji_paradoks_lansia import boot_rho, theil_between  # noqa: E402
from uji_paradoks_slb import spearman  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "data/raw_gonogo/tb"
JAWA = {"DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur", "Banten"}
PAPUA6 = {"Papua", "Papua Barat", "Papua Tengah", "Papua Selatan", "Papua Pegunungan", "Papua Barat Daya"}
ALIAS = {"Kep. Bangka Belitung": "Kepulauan Bangka Belitung"}
NUM = r"[\d.]+(?:,\d+)?"


def num(s):
    return float(s.replace(".", "").replace(",", "."))


def rd(path):
    return list(csv.DictReader(open(path, encoding="utf-8-sig")))


def wilayah(p):
    return "Jawa" if p in JAWA else ("Tanah Papua" if p in PAPUA6 else "Luar Jawa lain")


def ekstrak_profil2022():
    """Lampiran 56.a: 13 angka per baris setelah nama provinsi."""
    text = pdfplumber.open(RAW / "profil_2023_bab6.pdf").pages[1].extract_text()
    pat = re.compile(rf"^(?:\d+ )?([A-Za-z. ]+?) ((?:{NUM} ){{12}}{NUM})$")
    rows = []
    for line in text.splitlines():
        m = pat.match(line.strip())
        if not m:
            continue
        v = [num(x) for x in m.group(2).split()]
        rows.append({"provinsi": ALIAS.get(m.group(1).strip(), m.group(1).strip()),
                     "notifikasi_2022": int(v[7]), "cnr_2022": v[8],
                     "estimasi_insiden_2022": int(v[9]), "tc_2022": v[10]})
    nas = rows.pop()  # baris Indonesia
    assert nas["provinsi"] == "Indonesia" and len(rows) == 34, (nas["provinsi"], len(rows))
    assert abs(sum(r["notifikasi_2022"] for r in rows) - nas["notifikasi_2022"]) <= 34
    assert abs(sum(r["estimasi_insiden_2022"] for r in rows) - nas["estimasi_insiden_2022"]) <= 34
    with open(RAW / "profil2022_tb_prov_34.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)
    return rows, nas


def main():
    p22, nas22 = ekstrak_profil2022()
    print(f"[G2] Profil 2022: notifikasi {nas22['notifikasi_2022']:,}, estimasi {nas22['estimasi_insiden_2022']:,}, "
          f"TC {nas22['tc_2022']}%")
    over = [r for r in p22 if r["tc_2022"] > 100]
    print("[G2] Provinsi TC>100 (estimasi < notifikasi) 2022: "
          + ", ".join(f"{r['provinsi']} {r['tc_2022']}" for r in over))
    hilang22 = sum(max(0, r["estimasi_insiden_2022"] - r["notifikasi_2022"]) for r in p22)
    print(f"[G2] Kasus hilang 2022 (jumlah provinsi, TC>100 dinolkan): {hilang22:,} "
          f"vs selisih nasional {nas22['estimasi_insiden_2022'] - nas22['notifikasi_2022']:,}")
    top = sorted(p22, key=lambda r: r["notifikasi_2022"] - r["estimasi_insiden_2022"])[:6]
    print("[G2] Kasus hilang absolut terbesar 2022: "
          + ", ".join(f"{r['provinsi']} {r['estimasi_insiden_2022'] - r['notifikasi_2022']:,}" for r in top))

    bps = {r["provinsi"]: r for r in rd(RAW / "bps_tbc_prov_2024_2025.csv")}
    bnas = bps.pop("Indonesia")
    ind = {r["provinsi"]: r for r in rd(ROOT / "data/processed/dt2_provinsi_38_des2025_master.csv")}
    pulau = {r["provinsi"]: r["region_pulau"] for r in rd(ROOT / "data/shared/master_wilayah_38.csv")}
    provs = sorted(bps)
    assert len(provs) == 38 and set(provs) <= set(ind), set(provs) - set(ind)

    out = []
    for p in provs:
        b, i = bps[p], ind[p]
        out.append({"provinsi": p, "wilayah": wilayah(p), "region_pulau": pulau[p],
                    "tc_2024": float(b["tc_2024"]), "tsr_2024": float(b["tsr_2024"]),
                    "tc_2025": float(b["tc_2025"]), "tsr_2025": float(b["tsr_2025"]),
                    "hilang_pct_2025": max(0.0, 100 - float(b["tc_2025"])),
                    "pop_2025_ribu": float(i["pop_2025_ribu"]),
                    "kemiskinan_p0": float(i["kemiskinan_p0_mar2025"]),
                    "ipm_2025": float(i["ipm_2025"])})
    with open(ROOT / "data/processed/gonogo_tb_provinsi_38.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(out[0]))
        w.writeheader()
        w.writerows(out)

    print(f"\n[G1] BPS 38 prov: TC nasional 2024 {bnas['tc_2024']}%, 2025 {bnas['tc_2025']}%; "
          f"TSR 2025 {bnas['tsr_2025']}%")
    print("[G1] Provinsi TC 2025 >= 90 (target Renstra): "
          + ", ".join(r["provinsi"] for r in out if r["tc_2025"] >= 90))
    srt = sorted(out, key=lambda r: r["tc_2025"])
    print("[G1] TC 2025 terendah: " + ", ".join(f"{r['provinsi']} {r['tc_2025']:.0f}" for r in srt[:6]))

    # H1: wilayah. Rerata tertimbang penduduk per wilayah + Theil antarwilayah atas porsi hilang.
    for g in ("Jawa", "Luar Jawa lain", "Tanah Papua"):
        rs = [r for r in out if r["wilayah"] == g]
        wp = sum(r["pop_2025_ribu"] for r in rs)
        tc = sum(r["tc_2025"] * r["pop_2025_ribu"] for r in rs) / wp
        tsr = sum(r["tsr_2025"] * r["pop_2025_ribu"] for r in rs) / wp
        print(f"[H1] {g:15s} n={len(rs):2d}  TC2025 tertimbang {tc:5.1f}  TSR2025 {tsr:5.1f}")
    x = [r["hilang_pct_2025"] + 1e-9 for r in out]
    wts = [r["pop_2025_ribu"] for r in out]
    tb = theil_between(x, wts, [r["wilayah"] for r in out])
    tp = theil_between(x, wts, [r["region_pulau"] for r in out])
    tt = theil_between(x, wts, [r["provinsi"] for r in out])
    print(f"[H1] Theil porsi hilang: total {tt:.3f}; antar 3 wilayah {tb / tt:.1%}; antar 6 pulau {tp / tt:.1%}")

    # H2-H4: asosiasi ekologis (n=38). Bootstrap hanya indikatif.
    for lab, key in (("kemiskinan P0", "kemiskinan_p0"), ("IPM 2025", "ipm_2025")):
        a = [r["tc_2025"] for r in out]
        b = [r[key] for r in out]
        lo, hi = boot_rho(a, b)
        print(f"[H2] rho(TC2025, {lab:13s}) = {spearman(a, b):+.3f}  (boot 95% {lo:+.2f}..{hi:+.2f})")
    a = [r["tc_2025"] for r in out]
    b = [r["tsr_2025"] for r in out]
    print(f"[H3] rho(TC2025, TSR2025) = {spearman(a, b):+.3f}  (penemuan vs keberhasilan)")
    a = [r["tc_2024"] for r in out]
    b = [r["tc_2025"] for r in out]
    print(f"[H4] rho(TC2024, TC2025) = {spearman(a, b):+.3f}  (stabilitas peringkat)")
    low = [r for r in out if r["tc_2025"] < 65]
    # IMDI hanya tersedia 7 provinsi di master DT-2, jadi H5 memakai P0 dan IPM sebagai proksi akses.
    print("[H5] TC2025<65: " + ", ".join(f"{r['provinsi']} TC{r['tc_2025']:.0f}/P0 {r['kemiskinan_p0']:.1f}/IPM {r['ipm_2025']:.1f}"
                                         for r in sorted(low, key=lambda r: r["tc_2025"])))


if __name__ == "__main__":
    main()
