"""Generate deterministic synthetic demo data for Supabase (`supabase/seed.sql`)
and offline fallback (`public/data/lacak_cadangan.json`).

Follows `05_Backend_Schema.md §4`:
  - RNG seed: 20261219
  - Parameters read from `analysis/data/raw_gonogo/tb/parameter_literatur_tb.csv`
  - 35 kab_kota (real aggregate Jateng 2024 data)
  - 4 unit_rontgen ("Unit Keliling 1..4")
  - 80 jadwal_dasar (4 units x 20 working days, 4-29 Jan 2027, proportional to hari_optimal)
  - 12,000 peserta (150/unit-day, AUC 0.90 binormal CAD scores — NOT 0.998, zero PII)
  - 30 fasilitas_swasta synthetic rows for 1 demo kab (Kab. Klaten, 3310)
  - Reference date for pending calculation: 2027-01-06

Run from `prototype-tb/`:
  python -X utf8 scripts/seed_sintetis.py
"""

from __future__ import annotations

import json
import re
import uuid
from datetime import date, timedelta
from pathlib import Path

import numpy as np
import pandas as pd
from scipy.stats import norm

ROOT = Path(__file__).resolve().parents[2]
ANALYSIS = ROOT / "analysis"
PROC = ANALYSIS / "data" / "processed"
RAW_TB = ANALYSIS / "data" / "raw_gonogo" / "tb"
PROTO_TB = Path(__file__).resolve().parents[1]

SEED_SQL = PROTO_TB / "supabase" / "seed.sql"
FALLBACK_JSON = PROTO_TB / "public" / "data" / "lacak_cadangan.json"

REF_DATE = date(2027, 1, 6)
RNG_SEED = 20261219

SOLO_RAYA = {
    "Kota Surakarta",
    "Kab. Klaten",
    "Kab. Sukoharjo",
    "Kab. Karanganyar",
    "Kab. Boyolali",
    "Kab. Wonogiri",
    "Kab. Sragen",
}


def norm_kab(name: str) -> str:
    s = re.sub(r"\s+", " ", str(name).strip())
    return re.sub(r"^(Kab|Kota)\.\s*", r"\1. ", s)


def sql_str(s: str | None) -> str:
    if s is None:
        return "null"
    return "'" + str(s).replace("'", "''") + "'"


def working_days(start: date, count: int) -> list[date]:
    out: list[date] = []
    cur = start
    while len(out) < count:
        if cur.weekday() < 5:
            out.append(cur)
        cur += timedelta(days=1)
    return out


def main() -> None:
    rng = np.random.default_rng(RNG_SEED)
    pl = pd.read_csv(RAW_TB / "parameter_literatur_tb.csv").set_index("kode")
    pv = lambda k: float(pl.loc[k, "nilai"])

    jt_bayes = pd.read_csv(PROC / "tb_jateng_bayes_kabkota.csv")
    jt_raw = pd.read_csv(RAW_TB / "jateng_tbc_kabkota_2024.csv")
    jt_raw["kab_norm"] = jt_raw["kabupaten_kota"].map(norm_kab)
    jt_raw["kode_bps"] = jt_raw["kode_wilayah"].map(lambda x: f"{float(x):.2f}".replace(".", ""))
    kode_map = dict(zip(jt_raw["kab_norm"], jt_raw["kode_bps"]))

    # Prepare 35 kab_kota rows
    kabs = []
    for r in jt_bayes.itertuples(index=False):
        nama = norm_kab(r.kabupaten_kota)
        kode = kode_map[nama]
        kabs.append(
            {
                "kode_bps": kode,
                "nama": nama,
                "provinsi": "Jawa Tengah",
                "penduduk": int(round(float(r.penduduk_ribu_2024) * 1000)),
                "estimasi_2024": int(r.estimasi_kasus),
                "penemuan_2024": int(r.penemuan_kasus),
                "kawasan": "Solo Raya" if nama in SOLO_RAYA else None,
                "hari_optimal": int(round(float(r.hari_optimal))),
                "tc": float(r.tc),
            }
        )

    # 4 unit_rontgen
    units = [{"id": i, "nama": f"Unit Keliling {i}"} for i in range(1, 5)]

    # 80 jadwal_dasar (4 units x 20 working days, 4-29 Jan 2027)
    # Allocate proportional to hari_optimal (ensuring top optimal kabs get proportional slots,
    # and all 35 kabs have synthetic screening history so every kab in Lacak is inspectable!)
    workdays = working_days(date(2027, 1, 4), 20)
    assert workdays[-1] == date(2027, 1, 29), f"Unexpected last workday: {workdays[-1]}"

    total_opt_days = sum(k["hari_optimal"] for k in kabs)
    # Largest remainder apportionment of 80 slots across kabs with hari_optimal > 0
    raw_slots = [(k["kode_bps"], 80.0 * k["hari_optimal"] / total_opt_days) for k in kabs if k["hari_optimal"] > 0]
    int_slots = {code: int(np.floor(val)) for code, val in raw_slots}
    rem = 80 - sum(int_slots.values())
    for code, _ in sorted(raw_slots, key=lambda x: -(x[1] - np.floor(x[1])))[:rem]:
        int_slots[code] += 1

    slot_pool: list[str] = []
    for code, cnt in sorted(int_slots.items()):
        slot_pool.extend([code] * cnt)
    assert len(slot_pool) == 80

    # Assign across 4 units x 20 working days
    jadwal_rows = []
    for idx_slot, kab_kode in enumerate(slot_pool):
        unit_id = (idx_slot % 4) + 1
        tgl = workdays[idx_slot // 4]
        jadwal_rows.append({"unit_id": unit_id, "kab_kode": kab_kode, "tanggal": tgl.isoformat()})

    # Generate 12,000 synthetic peserta across all 35 kab/kota
    # Give every kab a base floor of 150 peserta (35*150 = 5,250) + remaining 6,750 proportional to hari_optimal/hilang
    # so EVERY kab/kota in Jateng has rich cascade + pending rows AND priority kabs (Klaten, Banjarnegara, etc.) have high volume!
    total_peserta = 12_000
    base_per_kab = 150
    extra_pool = total_peserta - base_per_kab * len(kabs)
    weights = np.array([max(1.0, k["hari_optimal"] * 2.0 + max(0.0, k["estimasi_2024"] - k["penemuan_2024"]) / 500.0) for k in kabs])
    weights /= weights.sum()
    extra_counts = np.floor(weights * extra_pool).astype(int)
    diff = extra_pool - int(extra_counts.sum())
    extra_counts[np.argsort(-(weights * extra_pool - extra_counts))[:diff]] += 1
    kab_counts = [base_per_kab + int(e) for e in extra_counts]
    assert sum(kab_counts) == total_peserta

    # Epidemiological & CAD parameters from parameter_literatur_tb.csv
    yield_base = pv("yield_acf")   # 0.0086
    auc_cad = pv("auc_cad")        # 0.90 (field performance, NOT 0.998!)
    sens_op = pv("sens_op")        # 0.90
    sens_tcm = pv("sens_tcm")      # 0.85
    spec_tcm = pv("spec_tcm")      # 0.98
    ltfu_pra_tcm = 0.15            # 05_Backend_Schema §4: LTFU pra-TCM 15%
    ltfu_pra_oat = 0.05            # 05_Backend_Schema §4: 5% TCM+ tidak mulai OAT dalam 7 hari

    # Binormal ROC separation for AUC = 0.90 (equal-variance normal): d = sqrt(2) * Phi^-1(AUC)
    d_sep = np.sqrt(2.0) * norm.ppf(auc_cad)
    # Threshold for Se = 90%: z_tb ~ N(d_sep, 1) -> P(Z >= t) = 0.90 => t = d_sep - Phi^-1(0.90)
    z_thresh = d_sep - norm.ppf(sens_op)

    risk_groups = ["kontak_serumah", "diabetes", "lansia", "perokok", "umum"]
    risk_probs = [0.22, 0.18, 0.20, 0.22, 0.18]
    age_groups = ["15-29", "30-44", "45-59", "60+"]
    age_probs = [0.20, 0.28, 0.30, 0.22]

    peserta_rows = []
    seq = 0
    for kab, n_k in zip(kabs, kab_counts):
        # Scale yield by kab missing share: higher missing % -> higher active TB yield
        missing_share = max(0.05, min(0.75, 1.0 - kab["tc"] / 100.0))
        yield_k = np.clip(yield_base * (0.65 + 2.2 * missing_share), 0.005, 0.032)

        is_tb = rng.random(n_k) < yield_k
        z_lat = rng.normal(0.0, 1.0, n_k) + is_tb.astype(float) * d_sep
        # Logistic mapping centered near z_thresh so skor_cad in (0, 1) preserves exact ROC AUC = 0.90
        skor_cad = 1.0 / (1.0 + np.exp(-1.35 * (z_lat - z_thresh)))
        skor_cad = np.clip(skor_cad, 0.0005, 0.9995)
        abnormal = z_lat >= z_thresh  # exact Se 90% threshold (skor_cad >= 0.50)

        risks = rng.choice(risk_groups, size=n_k, p=risk_probs)
        ages = rng.choice(age_groups, size=n_k, p=age_probs)
        # Screening date within 3 to 45 days before REF_DATE (2027-01-06)
        days_ago = rng.integers(3, 46, size=n_k)

        for i in range(n_k):
            seq += 1
            pid = str(uuid.UUID(int=int(rng.integers(0, 1 << 63)) | (int(rng.integers(0, 1 << 63)) << 64), version=4))
            kode = f"SIM-JT-{seq:05d}" if seq >= 10000 else f"SIM-JT-{seq:04d}"
            tgl_scr = REF_DATE - timedelta(days=int(days_ago[i]))
            hasil_tcm: str | None = None

            if not abnormal[i]:
                status = "normal"
                tgl_st = tgl_scr
            else:
                u_ltfu = rng.random()
                if u_ltfu < ltfu_pra_tcm:
                    # Either pending > 7 days or recently abnormal or lost
                    if days_ago[i] > 8:
                        status = "hilang" if rng.random() < 0.22 else "tertunda_tcm"
                        tgl_st = tgl_scr
                    else:
                        status = "abnormal"
                        tgl_st = tgl_scr
                else:
                    # Tested with TCM
                    tcm_pos = (rng.random() < sens_tcm) if is_tb[i] else (rng.random() < (1.0 - spec_tcm))
                    if not tcm_pos:
                        hasil_tcm = "negatif"
                        status = "tcm_negatif"
                        tgl_st = min(REF_DATE, tgl_scr + timedelta(days=int(rng.integers(1, 5))))
                    else:
                        hasil_tcm = "positif_rif_resisten" if rng.random() < 0.03 else "positif_rif_sensitif"
                        tcm_date = min(REF_DATE, tgl_scr + timedelta(days=int(rng.integers(1, 5))))
                        days_since_tcm = (REF_DATE - tcm_date).days
                        # ~10-15% delayed OAT if enough time elapsed, ensuring rich tertunda_oat queue
                        if rng.random() < max(ltfu_pra_oat, 0.14) and days_since_tcm > 8:
                            status = "tertunda_oat"
                            tgl_st = tcm_date
                        elif days_since_tcm <= 3 and rng.random() < 0.25:
                            status = "tcm_positif"
                            tgl_st = tcm_date
                        else:
                            oat_date = min(REF_DATE, tcm_date + timedelta(days=int(rng.integers(1, 4))))
                            u_out = rng.random()
                            if days_ago[i] >= 30 and u_out < 0.55:
                                status = "tuntas"
                            elif days_ago[i] >= 25 and u_out < 0.62:
                                status = "putus_berobat"
                            else:
                                status = "mulai_oat"
                            tgl_st = oat_date

            hari_tertunda = (REF_DATE - tgl_st).days if status in ("tertunda_tcm", "tertunda_oat") else 0
            peserta_rows.append(
                {
                    "id": pid,
                    "kode": kode,
                    "kab_kode": kab["kode_bps"],
                    "kelompok_risiko": str(risks[i]),
                    "kelompok_umur": str(ages[i]),
                    "tgl_skrining": tgl_scr.isoformat(),
                    "skor_cad": round(float(skor_cad[i]), 4),
                    "status_dasar": status,
                    "tgl_status": tgl_st.isoformat(),
                    "hasil_tcm": hasil_tcm,
                    "hari_tertunda": int(hari_tertunda),
                }
            )

    # 30 synthetic private facilities for 1 demo kab: Kab. Klaten (3310)
    jenis_list = ["rs_swasta"] * 5 + ["klinik"] * 15 + ["dpm"] * 10
    jenis_label = {"rs_swasta": "RS Swasta Sintetis", "klinik": "Klinik Pratama Sintetis", "dpm": "Praktik Dokter Mandiri Sintetis"}
    fasilitas_rows = []
    for idx_f, j in enumerate(jenis_list, start=1):
        diag = int(rng.integers(25, 110) if j == "rs_swasta" else (rng.integers(8, 35) if j == "klinik" else rng.integers(3, 16)))
        # Simulate reporting gap: clinics & DPMs report lower fraction to SITB
        rep_rate = float(rng.uniform(0.55, 0.92) if j == "rs_swasta" else (rng.uniform(0.15, 0.65) if j == "klinik" else rng.uniform(0.0, 0.45)))
        rep = int(round(diag * rep_rate))
        fasilitas_rows.append(
            {
                "kab_kode": "3310",
                "nama_sintetis": f"{jenis_label[j]} {idx_f:02d}",
                "jenis": j,
                "didiagnosis_2024": diag,
                "dilaporkan_sitb_2024": rep,
            }
        )

    # Write supabase/seed.sql
    SEED_SQL.parent.mkdir(parents=True, exist_ok=True)
    lines: list[str] = [
        "-- Seed deterministik TEMU-TB (RNG 20261219). Semua data individu SINTETIS, tanpa PII.",
        "begin;",
        "truncate table public.aksi_sesi, public.jadwal_sesi, public.sesi_demo, public.peserta, public.jadwal_dasar, public.fasilitas_swasta, public.unit_rontgen, public.kab_kota restart identity cascade;",
        "",
        "insert into public.kab_kota (kode_bps, nama, provinsi, penduduk, estimasi_2024, penemuan_2024, kawasan) values",
    ]
    lines.append(
        ",\n".join(
            f"  ({sql_str(k['kode_bps'])}, {sql_str(k['nama'])}, {sql_str(k['provinsi'])}, {k['penduduk']}, {k['estimasi_2024']}, {k['penemuan_2024']}, {sql_str(k['kawasan'])})"
            for k in kabs
        )
        + ";"
    )
    lines.append("")
    lines.append("insert into public.unit_rontgen (id, nama) values")
    lines.append(",\n".join(f"  ({u['id']}, {sql_str(u['nama'])})" for u in units) + ";")
    lines.append("")
    lines.append("insert into public.jadwal_dasar (unit_id, kab_kode, tanggal) values")
    lines.append(",\n".join(f"  ({j['unit_id']}, {sql_str(j['kab_kode'])}, {sql_str(j['tanggal'])})" for j in jadwal_rows) + ";")
    lines.append("")
    lines.append("insert into public.fasilitas_swasta (kab_kode, nama_sintetis, jenis, didiagnosis_2024, dilaporkan_sitb_2024) values")
    lines.append(
        ",\n".join(
            f"  ({sql_str(f['kab_kode'])}, {sql_str(f['nama_sintetis'])}, {sql_str(f['jenis'])}, {f['didiagnosis_2024']}, {f['dilaporkan_sitb_2024']})"
            for f in fasilitas_rows
        )
        + ";"
    )
    lines.append("")

    # Chunk peserta inserts (1,000 rows per INSERT for fast Postgres ingestion)
    chunk_size = 1000
    for start in range(0, len(peserta_rows), chunk_size):
        chunk = peserta_rows[start : start + chunk_size]
        lines.append(
            "insert into public.peserta (id, kode, kab_kode, kelompok_risiko, kelompok_umur, tgl_skrining, skor_cad, status_dasar, tgl_status, hasil_tcm) values"
        )
        lines.append(
            ",\n".join(
                f"  ({sql_str(p['id'])}, {sql_str(p['kode'])}, {sql_str(p['kab_kode'])}, {sql_str(p['kelompok_risiko'])}, "
                f"{sql_str(p['kelompok_umur'])}, {sql_str(p['tgl_skrining'])}, {p['skor_cad']:.4f}, {sql_str(p['status_dasar'])}, "
                f"{sql_str(p['tgl_status'])}, {sql_str(p['hasil_tcm'])})"
                for p in chunk
            )
            + ";"
        )
    lines.append("commit;")
    SEED_SQL.write_text("\n".join(lines) + "\n", encoding="utf-8")

    # Build offline fallback JSON: public/data/lacak_cadangan.json
    by_kab_kaskade: dict[str, list[dict]] = {}
    by_kab_tertunda: dict[str, list[dict]] = {}

    df_p = pd.DataFrame(peserta_rows)
    dites_set = {"dites_tcm", "tcm_negatif", "tcm_positif", "tertunda_oat", "mulai_oat", "tuntas", "putus_berobat"}
    pos_set = {"tcm_positif", "tertunda_oat", "mulai_oat", "tuntas", "putus_berobat"}
    oat_set = {"mulai_oat", "tuntas", "putus_berobat"}

    for kab in kabs:
        code = kab["kode_bps"]
        sub = df_p[df_p["kab_kode"] == code]
        st = sub["status_dasar"]
        by_kab_kaskade[code] = [
            {"tahap": "disaring", "jumlah": int(len(sub))},
            {"tahap": "abnormal", "jumlah": int((st != "normal").sum())},
            {"tahap": "dites_tcm", "jumlah": int(st.isin(dites_set).sum())},
            {"tahap": "tcm_positif", "jumlah": int(st.isin(pos_set).sum())},
            {"tahap": "mulai_oat", "jumlah": int(st.isin(oat_set).sum())},
            {"tahap": "tuntas", "jumlah": int((st == "tuntas").sum())},
        ]
        pend = sub[st.isin({"tertunda_tcm", "tertunda_oat"}) & (sub["hari_tertunda"] > 7)].sort_values(
            "hari_tertunda", ascending=False
        ).head(50)
        by_kab_tertunda[code] = [
            {
                "peserta_id": str(r.id),
                "kode": str(r.kode),
                "status": str(r.status_dasar),
                "hari_tertunda": int(r.hari_tertunda),
                "kelompok_risiko": str(r.kelompok_risiko),
                "kelompok_umur": str(r.kelompok_umur),
                "skor_cad": float(r.skor_cad),
            }
            for r in pend.itertuples(index=False)
        ]

    fallback = {
        "meta": {
            "label": "SIMULASI",
            "seed": RNG_SEED,
            "tanggal_acuan": REF_DATE.isoformat(),
            "auc_cad_sintetis": auc_cad,
            "total_peserta": len(peserta_rows),
            "catatan": "Data individu fiktif dibangkitkan dari parameter literatur (AUC 0,90). Tanpa PII.",
        },
        "kab_kota": [
            {k: v for k, v in kb.items() if k in ("kode_bps", "nama", "penduduk", "estimasi_2024", "penemuan_2024", "kawasan")}
            for kb in kabs
        ],
        "unit_rontgen": units,
        "jadwal_dasar": jadwal_rows,
        "kaskade": by_kab_kaskade,
        "tertunda": by_kab_tertunda,
        "fasilitas_swasta": fasilitas_rows,
    }
    FALLBACK_JSON.parent.mkdir(parents=True, exist_ok=True)
    FALLBACK_JSON.write_text(json.dumps(fallback, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    n_pend_tot = sum(len(v) for v in by_kab_tertunda.values())
    print(
        f"[OK] Generated seed.sql ({SEED_SQL.stat().st_size / 1024:.1f} KB, {len(peserta_rows)} peserta, "
        f"{len(jadwal_rows)} jadwal, {len(fasilitas_rows)} fasilitas) & lacak_cadangan.json "
        f"({FALLBACK_JSON.stat().st_size / 1024:.1f} KB, {n_pend_tot} tertunda >7 hari)"
    )


if __name__ == "__main__":
    main()
