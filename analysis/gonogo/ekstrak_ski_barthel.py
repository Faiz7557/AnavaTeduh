"""Ekstrak Tabel 8.17 SKI 2023 (ketergantungan Barthel lansia >=60 per provinsi) dari PDF "Laporan SKI 2023 Dalam Angka".

Usage: python -P ekstrak_ski_barthel.py <path ski2023_dalam_angka.pdf>
Output: data/raw_gonogo/lansia/ski_barthel_prov_38.csv

Catatan label Papua: di PDF, 6 baris Tanah Papua tercetak berlabel
PBD, Papua, Papua Selatan, Papua Tengah, Papua Pegunungan, PBD (PBD muncul dua kali).
Urutan sebenarnya dipulihkan dari N tertimbang: N/(jumlah lansia BPS 2025) konsisten (~1/350)
hanya bila urutannya PB, PBD, Papua, Papua Selatan, Papua Tengah, Papua Pegunungan
(urutan baku SKI di tabel lain). Uji kecocokan ada di uji_paradoks_lansia.py.
"""
import csv
import re
import sys
from collections import defaultdict
from pathlib import Path

import pdfplumber

ROOT = Path(__file__).resolve().parents[1]
PAGE = 351  # 0-based; halaman cetak 313
PAPUA_URUT_BAKU = ["Papua Barat", "Papua Barat Daya", "Papua", "Papua Selatan", "Papua Tengah", "Papua Pegunungan"]
COLS = ["mandiri", "ringan", "sedang", "berat", "total"]
NUM = re.compile(r"^\d+,\d$")


def main(pdf_path):
    page = pdfplumber.open(pdf_path).pages[PAGE]
    assert "Tabel 8. 17" in (page.extract_text() or ""), "halaman Tabel 8.17 bergeser"
    lines = defaultdict(list)
    for w in page.extract_words():
        lines[round(w["top"])].append(w)
    rows = []
    for y in sorted(lines):
        ws = sorted(lines[y], key=lambda w: w["x0"])
        name = " ".join(w["text"] for w in ws if w["x0"] < 155)
        nums = [w["text"] for w in ws if NUM.match(w["text"])]
        n_w = [w["text"] for w in ws if w["x0"] > 495]
        if len(nums) != 15 or not n_w:
            continue
        v = [float(t.replace(",", ".")) for t in nums]
        rec = {"provinsi_tercetak": name, "n_tertimbang": int(n_w[0].replace(".", ""))}
        for i, c in enumerate(COLS):
            rec[f"{c}_pct"], rec[f"{c}_lo"], rec[f"{c}_hi"] = v[3 * i: 3 * i + 3]
        rows.append(rec)
    assert len(rows) == 39 and rows[-1]["provinsi_tercetak"] == "INDONESIA", len(rows)
    for rec, name in zip(rows[32:38], PAPUA_URUT_BAKU):
        rec["provinsi"] = name
    for rec in rows[:32] + rows[38:]:
        rec["provinsi"] = {"Bangka Belitung": "Kepulauan Bangka Belitung", "INDONESIA": "Indonesia"}.get(
            rec["provinsi_tercetak"], rec["provinsi_tercetak"])
    for rec in rows:
        rec["tergantung_pct"] = round(100 - rec["mandiri_pct"], 1)
        rec["label_dikoreksi"] = int(rec in rows[32:38] and rec["provinsi"] != rec["provinsi_tercetak"])
    out = ROOT / "data/raw_gonogo/lansia/ski_barthel_prov_38.csv"
    keys = ["provinsi", "provinsi_tercetak", "label_dikoreksi", "tergantung_pct"] + \
           [f"{c}_{s}" for c in COLS for s in ("pct", "lo", "hi")] + ["n_tertimbang"]
    with open(out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=keys)
        w.writeheader()
        w.writerows({k: r[k] for k in keys} for r in rows)
    print(f"{len(rows)} baris -> {out}")


if __name__ == "__main__":
    main(sys.argv[1])
