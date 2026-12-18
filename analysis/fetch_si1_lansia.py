"""SI-1 (lansia): ekstraksi tabel resmi untuk notebook 03_SI1_LANSIA_EndToEnd.ipynb.

Usage: python -P analysis/fetch_si1_lansia.py
Input (sudah diunduh; PDF tidak di-commit, lihat data/raw_si1/SUMBER.md):
  data/raw_gonogo/lansia/ski2023_dalam_angka.pdf           (Laporan SKI 2023 Dalam Angka, BKPK)
  data/raw_si1/bps/statistik_penduduk_lansia_2025.pdf       (Statistik Penduduk Lanjut Usia 2025, BPS)
  data/raw_si1/who_gho/LIFE_*_IDN.json                      (WHO GHO life tables Indonesia)
  data/raw_si1/bps/bps_lansia_pct_kabkota_2025.csv          (BPS tabel Mjc3OCMy, SUPAS 2025)
  data/raw_si1/bps/bps_lansia_sumber_uang_prov_2025.csv     (BPS tabel MjMxMiMx, Susenas 2025)
Output: data/raw_si1/extracted/*.csv
"""
import csv
import json
import re
from collections import defaultdict
from pathlib import Path

import pdfplumber

ROOT = Path(__file__).resolve().parent / "data"
OUT = ROOT / "raw_si1/extracted"
SKI_PDF = ROOT / "raw_gonogo/lansia/ski2023_dalam_angka.pdf"
SPL_PDF = ROOT / "raw_si1/bps/statistik_penduduk_lansia_2025.pdf"
MASTER = [r["provinsi"] for r in csv.DictReader(open(ROOT / "shared/master_wilayah_38.csv", encoding="utf-8"))]
ALIAS = {"KEP. BANGKA BELITUNG": "Kepulauan Bangka Belitung", "BANGKA BELITUNG": "Kepulauan Bangka Belitung",
         "KEP. RIAU": "Kepulauan Riau", "D I YOGYAKARTA": "DI Yogyakarta", "INDONESIA": "Indonesia"}
NUM = re.compile(r"^(\d+,\d+|NA|-|–|—)$")


def prov_name(s):
    s = s.strip()
    u = s.upper()
    if u in ALIAS:
        return ALIAS[u]
    for m in MASTER:
        if m.upper() == u:
            return m
    return None


def lines(page, tol=4):
    """Words grouped into rows. Drops the diagonal 'bps.go.id' watermark (rotated text matrix) and
    merges superscript footnote digits (slightly higher `top`) into their row."""
    page = page.filter(lambda o: o.get("object_type") != "char" or abs((o.get("matrix") or (1, 0))[1]) < 1e-6)
    rows = []
    for w in sorted(page.extract_words(), key=lambda w: w["top"]):
        if rows and abs(w["top"] - rows[-1][0]) <= tol:
            rows[-1][1].append(w)
        else:
            rows.append([w["top"], [w]])
    return [[w["text"] for w in sorted(ws, key=lambda w: w["x0"])] for _, ws in rows]


def num(tok):
    """BPS: footnote '1' glued to a 2-decimal value ('64,951' = 64,95 + flag RSE 25-50%)."""
    if tok in ("NA", "-", "–", "—"):
        return None, 0
    a, b = tok.split(",")
    if len(b) == 3 and b.endswith("1"):
        return float(f"{a}.{b[:2]}"), 1
    return float(f"{a}.{b}"), 0


def write(name, rows):
    OUT.mkdir(parents=True, exist_ok=True)
    with open(OUT / name, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)
    print(f"{name}: {len(rows)} baris")


def bps_prov_table(pdf, page, cols):
    rows = []
    for toks in lines(pdf.pages[page]):
        k = len(toks)
        while k > 0 and NUM.match(toks[k - 1]):
            k -= 1
        name, vals = prov_name(" ".join(toks[:k])), toks[k:]
        if name and len(vals) == len(cols):
            rec = {"provinsi": name}
            for c, t in zip(cols, vals):
                rec[c], rec[c + "_flag"] = num(t)
            rows.append(rec)
    assert len(rows) == 39 and {r["provinsi"] for r in rows} == set(MASTER) | {"Indonesia"}, (page, len(rows))
    return rows


def ski_char_table(pdf, page, n_est, start_label, stop_label):
    """SKI table by characteristic: label + n_est*(pct, lo, hi) + N tertimbang."""
    out, on, group = [], False, ""
    for toks in lines(pdf.pages[page]):
        text = " ".join(toks)
        if text.startswith(start_label):
            on = True
        if not on:
            continue
        if text.startswith(stop_label):
            break
        clean = [t.strip("()") for t in toks if t not in ("-", "–", "—")]
        vals = [t for t in clean if re.fullmatch(r"\d+,\d", t)]
        if len(vals) == 3 * n_est and re.fullmatch(r"[\d.]+", clean[-1]):
            label = " ".join(clean[:clean.index(vals[0])])
            v = [float(x.replace(",", ".")) for x in vals]
            out.append({"kelompok": group, "kategori": label, "n_tertimbang": int(clean[-1].replace(".", "")),
                        **{f"v{i}_{s}": v[3 * i + j] for i in range(n_est) for j, s in enumerate(("pct", "lo", "hi"))}})
        elif not vals:
            group = text
    return out


def main():
    ski = pdfplumber.open(SKI_PDF)
    spl = pdfplumber.open(SPL_PDF)

    # --- SKI 2023 ---
    t818 = ski_char_table(ski, 352, 5, "Kelompok Umur", "Survei Kesehatan")
    assert len(t818) == 18 and t818[2]["kategori"] == "80+" and t818[2]["v0_pct"] == 83.3, t818[:3]
    names = ["mandiri", "ringan", "sedang", "berat", "total"]
    rows = []
    for r in t818:
        rec = {"kelompok": r["kelompok"], "kategori": r["kategori"], "n_tertimbang": r["n_tertimbang"]}
        for i, nm in enumerate(names):
            for s in ("pct", "lo", "hi"):
                rec[f"{nm}_{s}"] = r[f"v{i}_{s}"]
        rows.append(rec)
    write("ski_barthel_karakteristik.csv", rows)

    care = []
    for toks in lines(ski.pages[353]):
        if toks and toks[0] == "INDONESIA":
            v = [float(t.replace(",", ".")) for t in toks if re.fullmatch(r"\d+,\d", t)]
            for i, c in enumerate(["keluarga", "art", "tenaga_terlatih", "perawat", "tidak_ada"]):
                care.append({"perawat": c, "pct": v[3 * i], "lo": v[3 * i + 1], "hi": v[3 * i + 2], "n_tertimbang": 1684})
    assert care and care[0]["pct"] == 80.8
    write("ski_caregiver_nasional.csv", care)

    act = [r for r in ski_char_table(ski, 545, 2, "Kelompok Umur", "Jenis Kelamin") if r["kategori"][:2].isdigit()]
    assert any(r["kategori"].startswith("65") and r["v1_pct"] == 52.8 for r in act), act[-3:]
    write("ski_aktivitas_fisik_umur.csv", [{"umur": r["kategori"].replace(" ", ""), "cukup_pct": r["v0_pct"], "cukup_lo": r["v0_lo"],
                                            "cukup_hi": r["v0_hi"], "kurang_pct": r["v1_pct"], "kurang_lo": r["v1_lo"],
                                            "kurang_hi": r["v1_hi"], "n_tertimbang": r["n_tertimbang"]} for r in act])

    why = [r for r in ski_char_table(ski, 547, 4, "Kelompok Umur", "Jenis Kelamin") if r["kategori"][:2].isdigit()]
    assert any(r["kategori"].startswith("65") and r["v2_pct"] == 88.7 for r in why), why[-3:]
    write("ski_alasan_tidak_aktif_umur.csv", [{"umur": r["kategori"].replace(" ", ""), "tidak_ada_waktu": r["v0_pct"], "malas": r["v1_pct"],
                                              "sudah_lansia": r["v2_pct"], "sudah_lansia_lo": r["v2_lo"], "sudah_lansia_hi": r["v2_hi"],
                                              "tidak_ada_rekan": r["v3_pct"], "n_tertimbang": r["n_tertimbang"]} for r in why])

    # --- BPS Statistik Penduduk Lanjut Usia 2025 (Susenas Maret 2025) ---
    write("bps_lansia_tinggal_prov_2025.csv", bps_prov_table(spl, 64, ["sendiri", "bersama_pasangan", "keluarga_inti", "tiga_generasi", "lainnya"]))
    write("bps_lansia_hp_prov_2025.csv", bps_prov_table(spl, 92, ["laki", "perempuan", "perkotaan", "perdesaan", "total"]))
    write("bps_lansia_internet_prov_2025.csv", bps_prov_table(spl, 93, ["laki", "perempuan", "perkotaan", "perdesaan", "total"]))
    write("bps_lansia_keluhan_prov_2025.csv", bps_prov_table(spl, 123, ["perkotaan", "perdesaan", "laki", "perempuan", "total"]))
    write("bps_lansia_kesakitan_prov_2025.csv", bps_prov_table(spl, 124, ["perkotaan", "perdesaan", "laki", "perempuan", "total"]))
    write("bps_lansia_pengeluaran_prov_2025.csv", bps_prov_table(spl, 199, ["b40", "m40", "t20", "jumlah"]))

    # --- WHO GHO life tables Indonesia ---
    codes = {"LIFE_0000000031": "lx", "LIFE_0000000033": "nLx", "LIFE_0000000034": "Tx", "LIFE_0000000035": "ex"}
    lt = defaultdict(dict)
    for code, col in codes.items():
        for r in json.load(open(ROOT / f"raw_si1/who_gho/{code}_IDN.json", encoding="utf-8"))["value"]:
            age = r["Dim2"].replace("AGEGROUP_YEARS", "")
            lt[(r["TimeDim"], r["Dim1"].replace("SEX_", ""), age)][col] = r["NumericValue"]
    write("who_life_table_idn.csv", [{"tahun": y, "sex": s, "umur": a, **v} for (y, s, a), v in sorted(lt.items())])

    # --- BPS CSV unduhan: kab/kota (dengan kolom provinsi) & sumber uang ---
    kab, prov = [], None
    for row in list(csv.reader(open(ROOT / "raw_si1/bps/bps_lansia_pct_kabkota_2025.csv", encoding="utf-8-sig")))[3:]:
        if len(row) < 2 or not row[0] or not row[1]:
            continue
        p = prov_name(row[0])
        if p and row[0].isupper():
            prov = p
            continue
        kab.append({"provinsi": prov, "kabkota": row[0], "lansia_pct": float(row[1])})
    assert len(kab) == 514, len(kab)
    write("bps_lansia_pct_kabkota_2025.csv", kab)

    su = []
    for row in csv.reader(open(ROOT / "raw_si1/bps/bps_lansia_sumber_uang_prov_2025.csv", encoding="utf-8-sig")):
        p = prov_name(row[0]) if row else None
        if p:
            # fixed layout: value columns 1,2,4,6,7,9 (others hold RSE footnote flags); jumlah at 11
            f = [None if row[i] in ("NA", "–", "-", "") else float(row[i].strip(",").replace(",", ".")) for i in (1, 2, 4, 6, 7, 9)]
            assert abs(float(row[11]) - 100) < 0.01, row
            su.append({"provinsi": p, **dict(zip(["pekerjaan", "pensiun", "tabungan", "keluarga", "jamsos_bansos", "lainnya"], f))})
    assert {r["provinsi"] for r in su} >= set(MASTER), set(MASTER) - {r["provinsi"] for r in su}
    write("bps_lansia_sumber_uang_prov_2025.csv", su)


if __name__ == "__main__":
    main()
