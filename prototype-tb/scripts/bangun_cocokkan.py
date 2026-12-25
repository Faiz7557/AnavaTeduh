"""Bangun data fitur Cocokkan: angka model (dari TB-Catch/rancangan) dan 100 catatan FIKTIF Pandeglang.

Jalankan: python -X utf8 scripts/bangun_cocokkan.py
34 dari 100 catatan sengaja tidak punya pasangan di SITB, sama dengan proporsi Pandeglang pada Studi Inventori 2023.
"""
import json,hashlib
from datetime import date,timedelta
from pathlib import Path
import numpy as np,pandas as pd
R=Path(__file__).resolve().parents[1]; A=R.parent/'TB-Catch/rancangan/data'; h=json.loads((A/'hasil.json').read_text('utf8')); f=pd.read_csv(A/'inventori_fasyankes.csv'); d=pd.read_csv(A/'inventori_31kab.csv')
B,Z=h['bocor'],h['spasial']; f['porsi']=100*f.catatan*f.ur/(f.catatan*f.ur).sum()
WAJAH={20:('Belum terjaring','Cari','Kirim skrining lebih dulu. Penemuannya paling rendah di antara klaster besar.'),7:('Jaring paling rapat','Cocokkan','Penemuan sudah tinggi, tetapi laporannya masih bisa bocor. Mulai dari pencocokan catatan.'),10:('Terjaring, belum tuntas','Kawal','Kasus sudah banyak ditemukan, tetapi pengobatannya sering tidak tuntas. Dahulukan pendampingan.'),1:('Dua kali tertinggal','Cari dan Kawal','Penemuan dan pengobatan sama-sama tertinggal. Keduanya harus berjalan bersama.')}
K=[]
for k,q in Z['klaster'].items(): n,l,a=WAJAH[int(q['n'])]; K.append(dict(id=int(k),nama=n,n=int(q['n']),langkah=l,alasan=a,tc=round(q['tc'],1),tsr=round(q['tsr'],1),kepadatan=round(q['kepadatan'],1),anggota=sorted(p for p,c in Z['anggota'].items() if str(c)==k)))
o=dict(nasional=dict(u=13.8,u_lo=7.2,u_hi=20.3,r=15.6,r_lo=13.4,r_hi=18.2,tercatat=round(h['dilaporkan'],1),tak_lapor=round(h['tak_lapor'],1),tak_diagnosis=round(h['tak_diagnosis'],1),porsi_lapor=round(h['porsi_lapor']),porsi_lapor_ci=h['porsi_lapor_ci'],kasus_ribu=1082),
 faskes=[dict(jenis=j,ur=float(u),catatan=int(c),porsi=round(p,1)) for j,u,c,p in zip(f.jenis,f.ur,f.catatan,f.porsi)],tangga=[round(x,1) for x in B['tangga']],rs_ribu=round(B['rs_ribu'],1),rs_ci=[round(x,1) for x in B['rs_ci']],
 kabkota=[dict(nama=n,bocor=float(u),lo=float(a),hi=float(b),klinis=round(100*k/(k+t),1),kasus=int(c),jabar_banten=bool(j)) for n,u,a,b,k,t,c,j in zip(d.iloc[:,0],d.ur,d.lo,d.hi,d.klinis,d.bakteriologis,d.kasus,d.lolos90)],
 kurva=[[int(k),round(v,1)] for k,v in B['kurva'].items()],skor=dict(r2=round(B['r2'],2),r2_silang=round(B['r2_loo'],2),odds=round(B['odds'][0],2),odds_lo=round(B['lo'][0],2),odds_hi=round(B['hi'][0],2),siluet=round(Z['siluet'],2),ari=round(Z['ari'],2),moran_tsr=round(Z['moran_tsr']['I'],2),moran_bocor=round(Z['moran_bocor']['I'],2)),
 kantong=Z['kantong'],klaster=sorted(K,key=lambda q:-q['n']))
(R/'src/lib/analisis-catch.json').write_text(json.dumps(o,ensure_ascii=False,indent=1),'utf8')
# ---- catatan fiktif
g=np.random.default_rng(20270106); c=lambda L:L[int(g.integers(len(L)))]
DP='Aah Agus Ahmad Asep Ayu Cecep Dadang Dedi Dewi Eka Encep Enok Entin Euis Fitri Hendra Ika Imas Iwan Jajang Kokom Lilis Maman Mimin Nana Neneng Nurul Oman Rohmat Rudi Santi Sarip Siti Suhendi Sukma Tati Ujang Wawan Yanti Yayan'.split(); BL='Abdurahman Anwar Fauzi Gunawan Hidayat Hasanah Iskandar Kurnia Lestari Maulana Mulyadi Mulyani Nurjanah Permana Rahayu Ramdani Rosmiati Saepudin Setiawan Suhaeti Sulastri Suparman Supriadi Suryana Wahyuni Wulandari'.split()
KEC='Banjar Cadasari Cisata Karangtanjung Labuan Majasari Menes Pagelaran Panimbang Saketi'.split(); FAS=dict(rs=['RS Contoh Pandeglang','RS Contoh Labuan'],puskesmas=['Puskesmas Contoh A','Puskesmas Contoh B','Puskesmas Contoh C'],klinik=['Klinik Contoh Menes','Klinik Contoh Saketi'],dpm=['Dokter Mandiri Contoh 1','Dokter Mandiri Contoh 2'],lab=['Lab Contoh Majasari'])
nama_ada=set()
def orang(i):
    while True:
        n=f'{c(DP)} {c(BL)}'
        if n not in nama_ada: nama_ada.add(n); break
    return dict(orang=i,nama=n,lahir=(date(1945,1,1)+timedelta(int(g.integers(0,23000)))),kec=c(KEC),token=hashlib.sha256(f'fiktif-{i}'.encode()).hexdigest()[:8])
def salah_ketik(n):
    a,b=n.split(); i=int(g.integers(1,len(b)-1)); m=int(g.integers(3))
    return f'{a} '+[b[:i]+b[i+1:],b[:i]+b[i]+b[i:],b[:i]+b[i+1]+b[i]+b[i+2:]][m]
def tukar(t): return date(t.year,t.day,t.month) if t.day<=12 and t.day!=t.month else t.replace(year=t.year+1,day=min(t.day,28))
KM={'Rumah sakit':'rs','Puskesmas':'puskesmas','Klinik':'klinik','Dokter praktik mandiri':'dpm','Laboratorium':'lab'}; q=f[f.jenis.isin(KM)]
def bagi(w,n): x=n*np.array(w)/sum(w); k=np.floor(x).astype(int); k[np.argsort(k-x)[:n-k.sum()]]+=1; return k
tak=bagi(q.catatan*q.ur,34); ada=bagi(q.catatan*(100-q.ur),66); J=[KM[j] for j,k in zip(q.jenis,tak) for _ in range(k)]+[KM[j] for j,k in zip(q.jenis,ada) for _ in range(k)]
kl=np.r_[g.permutation([1]*26+[0]*8),g.permutation([1]*32+[0]*34)]; P=[orang(i) for i in range(100)]; C,S=[],[]
sitb=lambda p,**k: S.append({**{x:p[x] for x in ('orang','nama','lahir','kec','token')},**k,'notif':date(2026,12,31)-timedelta(int(g.integers(5,150)))})
for i,p in enumerate(P):
    j=J[i]; x='klinis' if kl[i] else 'bakteriologis'; C.append(dict(orang=i,nama=p['nama'],lahir=p['lahir'],kec=p['kec'],token=p['token'],jenis=j,faskes=c(FAS[j]),sumber='hasil_lab' if j=='lab' else c(['resep_obat','klaim','rekam_medis']) if kl[i] else c(['hasil_lab','rekam_medis']),dx=x,hari=int(g.integers(9,120))))
    if i>=34:                                                        # benar-benar ada di SITB, dengan mutu data berbeda
        u=i-34
        if u<48: sitb(p,nama=p['nama'] if u%3 else salah_ketik(p['nama']))
        elif u<58: sitb(p,nama=salah_ketik(p['nama'])); C[-1]['token']=None
        else: sitb(p,nama=salah_ketik(p['nama']),lahir=tukar(p['lahir']),token=None)
for i in range(6):                                                   # orang lain yang mirip: menguji kehati-hatian petugas
    p=P[i*5+1]; e=orang(200+i); sitb(e,nama=salah_ketik(p['nama']),lahir=p['lahir'].replace(year=p['lahir'].year+1,day=min(p['lahir'].day,28)),kec=p['kec']); C[i*5+1]['token']=None if i%2 else p['token']; S[-1]['token']=None
for i in range(40): sitb(orang(300+i))
for L,a in ((C,'C'),(S,'S')):
    for n,i in enumerate(g.permutation(len(L)),1): L[i]['id']=f'{a}{n:03d}'
    L.sort(key=lambda x:x['id'])
t=lambda L:[{k:(v.isoformat() if isinstance(v,date) else v) for k,v in sorted(x.items())} for x in L]
(R/'src/lib/catatan-demo.json').write_text(json.dumps(dict(catatan=t(C),sitb=t(S)),ensure_ascii=False,indent=None,separators=(',',':')),'utf8')
import collections; print('faskes tak dilaporkan',collections.Counter(J[:34]),'| dilaporkan',collections.Counter(J[34:]),'| SITB',len(S)); print([(k['nama'],k['n'],k['tc'],k['tsr']) for k in o['klaster']],o['tangga'])
