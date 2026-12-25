"""Tiga skenario jadwal mobil rontgen Jawa Tengah untuk modul Jadwalkan. Semua angka dari satu mesin hitung (Model 2 v2).

Jalankan: python -X utf8 scripts/bangun_jadwal.py
Daerah tertinggal = P(TC < 70%) >= 0,9 DAN TC sesudah koreksi lintas batas masih < 70%. Kabupaten Semarang gugur (86,6%).
"""
import json, os, sys
from pathlib import Path
os.environ["TMPDIR"] = "."  # CBC Windows memerlukan jalur relatif tanpa spasi
import pandas as pd
R = Path(__file__).resolve().parents[1]; A = R.parent / 'analysis'; sys.path.insert(0, str(A / 'modeling_v2'))
import model2_optimasi_alokasi as m

jt = pd.read_csv(A / 'data/processed/v2/v2_jateng_alokasi_milp.csv'); c = pd.read_csv(A / 'data/processed/tb_cea_ringkasan_aux.csv').iloc[0]
kolam = m.build_strata_pools(jt, use_corrected=True); HARI = 880
biaya = HARI * 150 * (c.cxr_per_orang + c.cad_per_bacaan + c.tes_per_disaring * c.tcm_per_tes)
tertinggal = (jt.p_tc_lt70 >= .9) & (jt.tc_terkoreksi < 70)

def milp(terarah):
    a = m.solve_milp_allocation(jt, kolam, total_days=HARI, max_days_per_kab=140, tcm_cap_days=jt.batas_hari_tcm.to_numpy(), active_strata_mask=(terarah, terarah, terarah, True))
    return a['days'], a['cases']
rata = HARI * jt.penduduk_ribu_2024 / jt.penduduk_ribu_2024.sum()
S = [('terarah', *milp(True)), ('penduduk', rata.to_numpy(), m.eval_fixed_days(jt, kolam, rata.to_numpy(), 150)[0]), ('umum', *milp(False))]
for i, d, k in S:
    assert abs(d.sum() - HARI) < 1e-6 and d.max() <= 140, i
o = dict(hari=HARI, biaya_miliar=round(biaya / 1e9, 1), tertinggal=jt.kab_norm[tertinggal].tolist(),
         skenario=[dict(id=i, kasus=round(float(k.sum())), juta=round(biaya / k.sum() / 1e6, 1), kab=int((d > 0).sum()), terjangkau=int(((d > 0) & tertinggal).sum()),
                        baris=[dict(nama=n, tc=round(t, 1), hari=round(float(x)), kasus=round(float(y))) for n, t, x, y in zip(jt.kab_norm, jt.tc_terkoreksi, d, k) if x > 0]) for i, d, k in S])
(R / 'src/lib/jadwal.json').write_text(json.dumps(o, ensure_ascii=False, indent=1), 'utf8')
print(o['tertinggal'], [{k: v for k, v in s.items() if k != 'baris'} for s in o['skenario']])
