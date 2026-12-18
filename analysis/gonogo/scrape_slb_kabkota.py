"""Scrape jumlah program/layanan SLB per kab/kota dari referensi.data.kemendikdasmen.go.id.

Usage: python -I scrape_slb_kabkota.py <out_dir>
Output: <out_dir>/slb_program_per_kabkota.csv (provinsi, kode_wilayah, kabkota, tklb, sdlb, smplb, smlb, total_program)
"""
import csv
import re
import sys
import time
import urllib.request
from html.parser import HTMLParser

BASE = "https://referensi.data.kemendikdasmen.go.id"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}


def get(path):
    req = urllib.request.Request(BASE + path, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")


class Table(HTMLParser):
    """Collect rows of <tbody>; keep the href of the first link in each row."""

    def __init__(self):
        super().__init__()
        self.rows, self.row, self.cell, self.in_body, self.in_cell, self.href = [], None, "", False, False, None

    def handle_starttag(self, tag, attrs):
        if tag == "tbody":
            self.in_body = True
        elif self.in_body and tag == "tr":
            self.row, self.href = [], None
        elif self.in_body and tag in ("td", "th"):
            self.in_cell, self.cell = True, ""
        elif self.in_body and tag == "a" and self.href is None:
            self.href = dict(attrs).get("href")

    def handle_endtag(self, tag):
        if tag == "tbody":
            self.in_body = False
        elif self.in_body and tag in ("td", "th"):
            self.row.append(" ".join(self.cell.split()))
            self.in_cell = False
        elif self.in_body and tag == "tr" and self.row is not None:
            self.rows.append((self.row, self.href))
            self.row = None

    def handle_data(self, data):
        if self.in_cell:
            self.cell += data


def parse(html):
    t = Table()
    t.feed(html)
    return [(r, h) for r, h in t.rows if len(r) >= 7]


def num(s):
    return int(s.replace(".", "") or 0)


def main(out_dir):
    provs = parse(get("/program/slb"))
    out = []
    for row, href in provs:
        prov = row[1].replace("Prov. ", "")
        if not href or prov == "Luar Negeri":
            continue
        kabs = parse(get(href))
        for kr, khref in kabs:
            kk = re.search(r"/program/slb/(\d+)/", khref or "")
            out.append([prov, kk.group(1) if kk else "", kr[1]] + [num(x) for x in kr[2:7]])
        # cross-check: kab rows must sum to the province row
        assert sum(r[-1] for r in out if r[0] == prov) == num(row[6]), prov
        time.sleep(0.3)
    with open(f"{out_dir}/slb_program_per_kabkota.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["provinsi", "kode_wilayah", "kabkota", "tklb", "sdlb", "smplb", "smlb", "total_program"])
        w.writerows(out)
    print(len(provs), "provinsi;", len(out), "kab/kota")


if __name__ == "__main__":
    main(sys.argv[1])
