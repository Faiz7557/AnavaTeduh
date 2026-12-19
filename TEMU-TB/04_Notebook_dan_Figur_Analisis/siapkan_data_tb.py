"""Siapkan data bersih untuk notebook 03_TB_KASUS_HILANG_EndToEnd.ipynb.

Usage: py -P -X utf8 gonogo/siapkan_data_tb.py
Input : data/raw_gonogo/lansia/ski2023_dalam_angka.pdf  (SKI 2023 Dalam Angka)
        data/raw_gonogo/tb/{who_tb_estimates.csv, who_tb_notifications.csv,
                            jateng_tbc_kabkota_2024.csv, bps_jateng_penduduk_kabkota_2024.csv}
Output: data/processed/tb_ski2023_prov_38.csv   (prevalensi TBC dx dokter, DM dx dokter >=15, merokok >=10, + 95% CI)
        data/processed/tb_who_idn_2000_2024.csv  (estimasi & notifikasi nasional WHO)
        data/processed/tb_jateng_kabkota_2024.csv (estimasi, penemuan, SR, penduduk, kepadatan)

Halaman PDF (1-based) diverifikasi manual 2026-12-19:
  214 = Tabel 6.14 TBC paru dx dokter; 276 = Tabel 7.10 DM dx dokter >=15 th; 464 = Tabel 11.29 merokok >=10 th.
"""
import csv
import re
from pathlib import Path

import pdfplumber

ROOT = Path(__file__).resolve().parents[1]
RAW_TB = ROOT / "data/raw_gonogo/tb"
PROC = ROOT / "data/processed"
SKI_PDF = ROOT / "data/raw_gonogo/lansia/ski2023_dalam_angka.pdf"
# "Sulawesi Gorontalo": artefak teks PDF Tabel 7.10 (baris Gorontalo; Sulawesi Tenggara tercetak terpisah).
ALIAS = {"Bangka Belitung": "Kepulauan Bangka Belitung", "INDONESIA": "Indonesia",
         "Sulawesi Gorontalo": "Gorontalo"}
N = r"\d+(?:,\d+)?"


def f(s):
    return float(s.replace(",", "."))


def provinsi_master():
    return {r["provinsi"] for r in csv.DictReader(open(ROOT / "data/shared/master_wilayah_38.csv", encoding="utf-8-sig"))}


def parse_ski(page_no, pattern, cols):
    """Ambil baris 'Nama angka...' dari satu halaman SKI; kembalikan dict provinsi -> nilai."""
    text = pdfplumber.open(SKI_PDF).pages[page_no - 1].extract_text()
    out = {}
    for line in text.splitlines():
        m = re.match(rf"^([A-Za-z ]+?) {pattern}", line.strip())
        if m:
            name = ALIAS.get(m.group(1).strip(), m.group(1).strip())
            out[name] = {c: f(v) for c, v in zip(cols, m.groups()[1:])}
    return out


def main():
    master = provinsi_master()
    tb = parse_ski(214, rf"({N}) ({N}) - ({N}) [\d.]+$", ["tb_dx_pct", "tb_dx_lo", "tb_dx_hi"])
    dm = parse_ski(276, rf"({N}) ({N}) - ({N}) [\d.]+$", ["dm_dx15_pct", "dm_dx15_lo", "dm_dx15_hi"])
    rk = parse_ski(464, rf"({N}) ({N})-({N}) ({N}) ({N})-({N})",
                   ["rokok_harian_pct", "rokok_harian_lo", "rokok_harian_hi",
                    "rokok_kadang_pct", "rokok_kadang_lo", "rokok_kadang_hi"])
    for lab, d in (("TB", tb), ("DM", dm), ("rokok", rk)):
        miss = (master | {"Indonesia"}) - set(d)
        assert not miss, (lab, miss)
    rows = []
    for p in sorted(master) + ["Indonesia"]:
        r = {"provinsi": p, **tb[p], **dm[p], **rk[p]}
        r["rokok_saat_ini_pct"] = round(r["rokok_harian_pct"] + r["rokok_kadang_pct"], 2)
        rows.append(r)
    write(PROC / "tb_ski2023_prov_38.csv", rows)
    print(f"[OK] SKI 2023: {len(rows) - 1} provinsi + nasional (TB {tb['Indonesia']['tb_dx_pct']}%, "
          f"DM {dm['Indonesia']['dm_dx15_pct']}%, rokok harian {rk['Indonesia']['rokok_harian_pct']}%)")

    est = {int(r["year"]): r for r in csv.DictReader(open(RAW_TB / "who_tb_estimates.csv", encoding="utf-8-sig"))
           if r["iso3"] == "IDN"}
    notif = {int(r["year"]): r for r in csv.DictReader(open(RAW_TB / "who_tb_notifications.csv", encoding="utf-8-sig"))
             if r["iso3"] == "IDN"}
    keep_e = ["e_pop_num", "e_inc_100k", "e_inc_100k_lo", "e_inc_100k_hi", "e_inc_num", "e_inc_num_lo", "e_inc_num_hi",
              "e_mort_num", "e_mort_num_lo", "e_mort_num_hi", "c_cdr", "c_cdr_lo", "c_cdr_hi"]
    keep_n = ["c_newinc", "new_labconf", "new_clindx", "new_ep", "ret_rel_labconf", "ret_rel_clindx", "ret_rel_ep"]
    who = []
    for y in sorted(est):
        r = {"year": y}
        r.update({k: est[y].get(k, "") for k in keep_e})
        r.update({k: notif.get(y, {}).get(k, "") for k in keep_n})
        who.append(r)
    write(PROC / "tb_who_idn_2000_2024.csv", who)
    print(f"[OK] WHO IDN: {who[0]['year']}-{who[-1]['year']}, {len(who)} tahun")

    pop = {norm(r["kabupaten_kota"]): r for r in csv.DictReader(open(RAW_TB / "bps_jateng_penduduk_kabkota_2024.csv",
                                                                     encoding="utf-8-sig"))}
    jt = []
    for r in csv.DictReader(open(RAW_TB / "jateng_tbc_kabkota_2024.csv", encoding="utf-8-sig")):
        k = norm(r["kabupaten_kota"])
        jt.append({"kabupaten_kota": pop[k]["kabupaten_kota"], "estimasi_kasus": int(r["estimasi_kasus"]),
                   "penemuan_kasus": int(r["jumlah_penemuan_kasus"]), "success_rate": float(r["success_rate"]),
                   "penduduk_ribu_2024": float(pop[k]["penduduk_ribu_2024"]),
                   "kepadatan_per_km2_2024": float(pop[k]["kepadatan_per_km2_2024"])})
    assert len(jt) == 35
    write(PROC / "tb_jateng_kabkota_2024.csv", jt)
    print(f"[OK] Jateng: {len(jt)} kab/kota, estimasi {sum(r['estimasi_kasus'] for r in jt):,}, "
          f"penemuan {sum(r['penemuan_kasus'] for r in jt):,}")


def norm(s):
    return re.sub(r"[^a-z]", "", s.lower().replace("kab.", "kab "))


def write(path, rows):
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)


if __name__ == "__main__":
    main()
