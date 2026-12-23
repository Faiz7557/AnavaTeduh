"""Analisis ulang TB Catch. Jalankan dari folder mana saja dengan python -X utf8."""
from pathlib import Path
from itertools import combinations
import hashlib, json, sys
import os
os.environ["TMPDIR"] = "."  # CBC Windows memerlukan jalur relatif tanpa spasi
import pandas as pd
import numpy as np
from scipy.stats import spearmanr
BASE = Path(__file__).resolve().parent
ROOT = BASE.parent
sys.path.insert(0, str(ROOT / 'analysis/modeling_v2'))
import model2_optimasi_alokasi as model

out = BASE / 'data'
out.mkdir(exist_ok=True)
src = ROOT / 'analysis/data/processed'
files = {}
def read(name):
    f = src / name
    files[f.name] = hashlib.sha256(f.read_bytes()).hexdigest()
    return pd.read_csv(f)

prov = read('v2/v2_provinsi_38_match.csv')
bps = read('../raw_gonogo/tb/bps_tbc_prov_2024_2025.csv')
nat = bps.iloc[-1]
assert nat.provinsi == 'Indonesia' and len(prov)==38 and prov.provinsi.is_unique
assert (prov[bps.columns].sort_values('provinsi').reset_index(drop=True) == bps.iloc[:-1].sort_values('provinsi').reset_index(drop=True)).all().all()
tri = read('tb_triangulasi_dx_notifikasi_34.csv')
assert np.allclose(tri.dx_survei / tri.notif_2023_proksi, tri.rasio_dx_notif)
p = prov[['provinsi','tc_2025','tsr_2025','ipm','indeks_keterpencilan','segmen_match','segmen_nama','rasio_dx_notif_v2']].copy()
p.to_csv(out/'provinsi.csv',index=False)
# Pasangan tak berurutan, tidak independen. Dua tahun dianalisis secara terpisah.
pairs = []
for year in (2024,2025):
    for a,b in combinations(bps.iloc[:-1].to_dict('records'),2):
        tc,tsr = f'tc_{year}',f'tsr_{year}'
        if abs(a[tc]-b[tc])<=2:
            pairs.append([year,a['provinsi'],b['provinsi'],a[tc],b[tc],abs(a[tc]-b[tc]),a[tsr],b[tsr],abs(a[tsr]-b[tsr])])
pairs=pd.DataFrame(pairs,columns='tahun a b tc_a tc_b beda_tc tsr_a tsr_b beda_tsr'.split())
pairs.to_csv(out/'pasangan.csv',index=False)
for y in (2024,2025):
    for tol in (0,1,2):
        q=pairs[(pairs.tahun==y)&(pairs.beda_tc<=tol)]
        print(y,tol,len(q),sum(q.beda_tsr>=10),q.loc[q.beda_tsr.idxmax()].tolist())
same=pairs[(pairs.tahun==2025)&(pairs.beda_tc==0)]
# Kepekaan aturan lama terhadap penyebut yang hanya diproksikan
sens=[]
for factor in (.85,.90,1,1.10,1.15):
    for t in tri[tri.tc_2022<90].itertuples():
        r=t.rasio_dx_notif/factor
        sens.append((t.provinsi,factor,r,r>=1.2))
pd.DataFrame(sens,columns=['provinsi','pengali_proksi','rasio','sinyal_audit']).to_csv(out/'sensitivitas_proksi.csv',index=False)
rho={k:round(float(spearmanr(prov.indeks_keterpencilan,prov[k]).statistic),3) for k in ('tc_2025','tsr_2025')}
print(rho)
jt=read('v2/v2_jateng_alokasi_milp.csv')
cost=read('tb_cea_ringkasan_aux.csv').iloc[0]
budget=880*150*(cost.cxr_per_orang+cost.cad_per_bacaan+cost.tes_per_disaring*cost.tcm_per_tes)
pools=model.build_strata_pools(jt,use_corrected=True)
rows=[]
alloc=jt[['kab_norm','p_tc_lt70','batas_hari_tcm']].copy()
priority=jt.p_tc_lt70>=.9
assert priority.sum()==7
for target,minimum in [(False,35),(True,0),(True,10),(True,20),(True,35),(True,50)]:
    a=model.solve_milp_allocation(jt,pools,equity_min_days_lagging=minimum,max_days_per_kab=140,
        tcm_cap_days=jt.batas_hari_tcm.to_numpy(),active_strata_mask=(target,target,target,True))
    d=a['days']
    assert d.sum()==880 and d[priority].min()>=minimum and (d<=140).all() and (d<=jt.batas_hari_tcm).all()
    label='terarah' if target else 'umum'
    alloc[label+str(minimum)]=d
    rows.append(dict(sasaran=label,minimum=minimum,kasus=round(a['total_cases'],2),juta=round(budget/a['total_cases']/1e6,2),
                     jangkauan=int((d>0).sum()),prioritas=int((d[priority]>0).sum()),terendah=int(d[priority].min())))
print(pd.DataFrame(rows),budget)
pd.DataFrame(rows).to_csv(out/'simulasi.csv',index=False)
alloc.to_csv(out/'hari.csv',index=False)
print(alloc[priority].to_string(index=False))
assert round(rows[0]['kasus'])==1408 and round(rows[4]['kasus'])==2602
data=dict(nasional=int(nat.tc_2025),ambang=int((prov.tc_2025>=90).sum()),rho=rho,sama=len(same),lebar=int(sum(same.beda_tsr>=10)),
          pasangan=same.to_dict('records'),biaya=round(float(budget/1e9),2),model=rows,provinsi=p.to_dict('records') if not p.isna().any().any() else json.loads(p.to_json(orient='records')))
(out/'ringkasan.json').write_text(json.dumps(data,ensure_ascii=False,indent=2,allow_nan=False),'utf8')
(out/'input_sha256.json').write_text(json.dumps(files,indent=2),'utf8')
brief={k:v for k,v in data.items() if k not in ('provinsi','pasangan')}
brief['contoh']=[r for r in data['provinsi'] if r['provinsi'] in ('Bengkulu','Kepulauan Riau')]
brief['kontras']=max(data['pasangan'],key=lambda row:row['beda_tsr'])
(ROOT/'prototype-tb/src/lib/tb-catch.json').write_text(json.dumps(brief,ensure_ascii=False,indent=2),'utf8')
