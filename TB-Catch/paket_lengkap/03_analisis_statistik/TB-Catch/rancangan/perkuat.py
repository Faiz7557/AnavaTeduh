"""Analisis penguat poster TB Catch: mengganti klaim lemah di KRITIK.md. Hasil ke data/perkuat.json.
Jalankan: python -X utf8 -W ignore TB-Catch/rancangan/perkuat.py   (rujukan hal. = Studi Inventori TBC 2023-2024)
"""
import json
from pathlib import Path
import numpy as np,pandas as pd
from scipy import stats
D=Path(__file__).resolve().parent; g=np.random.default_rng(21); N=200000
L=lambda p:np.log(p/(1-p)); I=lambda z:1/(1+np.exp(-z)); q95=lambda v:[float(x) for x in np.percentile(v,[2.5,97.5])]
tarik=lambda p,lo,hi:I(g.normal(L(p/100),(L(hi/100)-L(lo/100))/3.92,N))          # sebaran logit dari titik dan batas 95% laporan
o={}
# 1 rasio peluang, bukan rasio odds (hal. 102-104)
UR=dict(swasta=((27.5,22.9,32.6),(10.7,8.6,13.4)),klinis=((20.6,17.2,24.5),(7.7,6.5,9.2)),anak=((23.5,19.5,28.1),(14.0,12.1,16.1)),ekstra_paru=((20.3,17.6,23.2),(14.7,12.3,17.4)))
o['rasio']={k:dict(a=a[0],b=b[0],rr=a[0]/b[0],ci=q95(tarik(*a)/tarik(*b))) for k,(a,b) in UR.items()}
# 2 porsi kasus lawan porsi yang hilang: ketimpangan akses (jumlah kasus hal. 77, 80)
def porsi(n1,u1,n2,u2): f=lambda a,b:100*n1*a/(n1*a+n2*b); return dict(kasus=100*n1/(n1+n2),hilang=f(u1[0],u2[0]),ci=q95(f(tarik(*u1),tarik(*u2))))
o['porsi']=dict(swasta=porsi(35725,UR['swasta'][0],65602,UR['swasta'][1]),anak=porsi(20009,UR['anak'][0],81318,UR['anak'][1]))
F={'rs':(52399,(16.9,13.8,20.5)),'pkm':(41291,(8.1,6.8,9.5)),'klinik':(4635,(27.6,15.6,44.1)),'dpm':(1210,(77.2,49.3,92.1)),'lab':(1262,(54.8,42.3,66.8)),'balai':(530,(9.2,5.0,16.4))}
H={k:n*tarik(*u) for k,(n,u) in F.items()}; T=sum(H.values()); h={k:n*u[0] for k,(n,u) in F.items()}; kc=('klinik','dpm','lab')
o['porsi']['klinik_dokter_lab']=dict(kasus=100*sum(F[k][0] for k in kc)/sum(n for n,_ in F.values()),hilang=100*sum(h[k] for k in kc)/sum(h.values()),ci=q95(100*sum(H[k] for k in kc)/T))
o['rs']=dict(hilang=100*h['rs']/sum(h.values()),ci=q95(100*H['rs']/T),terhubung=100*(116+367)/(127+399))
# 3 model kebocoran dua faktor: REML, dua kurva sehingga gambar dan R2 cocok
d=pd.read_csv(D/'data/kandidat_31kab.csv',index_col=0); p=d.ur.values/100; y=L(p); v=(d.se.values/100/(p*(1-p)))**2; n=len(d); l=np.log(d.kasus.values); k=d.s_klinis.values
G=np.linspace(-6,1.5,200)
def reml(X,y,v):
    b0=(1e9,)
    for t in G:
        W=1/(v+np.exp(t)); C=(X.T*W)@X; b=np.linalg.solve(C,(X.T*W)@y); e=y-X@b; f=.5*(-np.log(W).sum()+np.linalg.slogdet(C)[1]+(W*e*e).sum())
        if f<b0[0]: b0=(f,np.exp(t),b,np.linalg.inv(C))
    return b0[1:]
X=np.c_[np.ones(n),(k-k.mean())/10,(l-l.mean())/np.log(2)]; t0=reml(X[:,:1],y,v)[0]; t2,b,C=reml(X,y,v); s=np.sqrt(np.diag(C)); pr=[];ba=[]
for i in range(n): m=np.arange(n)!=i; pr.append(X[i]@reml(X[m],y[m],v[m])[1]); ba.append(reml(X[m][:,:1],y[m],v[m])[1][0])
kur=lambda kasus:[[int(x),float(100*I(b@[1,(x-k.mean())/10,(np.log(kasus)-l.mean())/np.log(2)]))] for x in range(26,79,4)]
o['model']=dict(r2=1-t2/t0,r2_silang=1-((y-pr)**2).sum()/((y-ba)**2).sum(),klinis_per10=np.exp(b[1]),klinis_ci=np.exp(b[1]+np.array([-1.96,1.96])*s[1]).tolist(),kasus_x2=np.exp(b[2]),kasus_ci=np.exp(b[2]+np.array([-1.96,1.96])*s[2]).tolist(),p=(2*stats.t.sf(abs(b/s),n-3))[1:].tolist(),kecil=kur(200),besar=kur(5000))
m=d.lolos90.values==0; t_,b_,C_=reml(X[m],y[m],v[m]); o['model']['tanpa_jabar_banten']=dict(klinis=np.exp(b_[1]),ci=np.exp(b_[1]+np.array([-1.96,1.96])*C_[1,1]**.5).tolist(),kasus=np.exp(b_[2]),kasus_ci=np.exp(b_[2]+np.array([-1.96,1.96])*C_[2,2]**.5).tolist())
# 4 radar kebocoran: diagram corong 31 daerah, batas dilonggarkan untuk ragam antardaerah (Spiegelhalter)
mu=.156; z=(y-L(mu))/np.sqrt(v); w=np.clip(z,*np.percentile(z,[10,90])); phi=max(1,(w**2).mean()); tau=max(0,(n*phi-(n-1))/((1/v).sum()-(1/v**2).sum()/(1/v).sum())); za=(y-L(mu))/np.sqrt(v+tau); pv=stats.norm.sf(za); r=np.argsort(pv); q=np.empty(n); q[r]=np.minimum.accumulate((pv[r]*n/np.arange(1,n+1))[::-1])[::-1]
o['radar']=dict(tau=tau,phi=phi,bendera=[dict(nama=d.index[i],ur=float(d.ur.iloc[i]),q=float(q[i]),kasus=int(d.kasus.iloc[i])) for i in r if q[i]<.05])
# batas corong per jumlah kasus: ragam sampel ~ c/kasus, c ditaksir dari data
c=np.exp(np.mean(np.log(v*d.kasus.values))); o['radar']['batas']=[[int(x),float(100*I(L(mu)+1.96*np.sqrt(c/x+tau))),float(100*I(L(mu)-1.96*np.sqrt(c/x+tau)))] for x in (75,100,150,250,500,1000,2500,5000,13500)]
# 5 Jawa Barat dan Banten lawan daerah lain
XJ=np.c_[np.ones(n),d.lolos90.values]; _,bj,CJ=reml(XJ,y,v); o['jabar_banten']=dict(median=float(d.ur[~m].median()),lain=float(d.ur[m].median()),kira=float(100*I(bj.sum())),kira_lain=float(100*I(bj[0])),p=float(2*stats.t.sf(abs(bj[1]/CJ[1,1]**.5),n-2)),p_mw=float(stats.mannwhitneyu(d.ur[~m],d.ur[m]).pvalue))
# 6 plafon satu jalur di dua model capture-recapture (hal. 109)
R=.156; o['plafon']={nm:dict(laporan=100*(1-u),skrining=100*(1-(1-u)*R),laporan_puskesmas=100*(1-u)*(1-.0845)) for nm,u in dict(resmi=.138,rendah=.072,tinggi=.203).items()}
# 7 dari 79% (2025) ke 90%, porsi dua lubang memakai 2023
K=860814/.79; sel=21.
def tangga(a): tl=sel*a; bd=sel-tl; det=100-bd; naik=max(0,tl-.081*det); return naik,11-naik,(11-naik)/bd
o['tangga']=dict(kasus_ribu=K/1e3,butuh_ribu=.11*K/1e3,**{nm:dict(zip(('laporan_poin','cari_poin','cari_porsi'),tangga(a))) for nm,a in dict(titik=.4935,rendah=.38,tinggi=.67).items()}); o['tangga']['laporan_ribu']=o['tangga']['titik']['laporan_poin']*K/1e5; o['tangga']['cari_ribu']=o['tangga']['titik']['cari_poin']*K/1e5
# 8 rancangan uji coba Pandeglang dan daya deteksi faskes senyap
def nn(a,b,al=.05,pw=.8): zz=stats.norm.ppf(1-al/2)*np.sqrt(2*(a+b)/2*(1-(a+b)/2))+stats.norm.ppf(pw)*np.sqrt(a*(1-a)+b*(1-b)); return zz**2/(a-b)**2
deff=1+(20-1)*.05; o['uji']=dict(n_dasar=nn(.34,.16),deff=deff,n=nn(.34,.16,pw=.9)*deff,per_hari=3019*4*.339/250)
def daya(m_,a=.831,b=.5): c_=stats.binom.ppf(.01,m_,a)-1; return float(stats.binom.cdf(c_,m_,b)) if c_>=0 else 0.
o['senyap']=dict(n80=next(x for x in range(5,200) if all(daya(j)>=.8 for j in range(x,x+10))),alfa=.01)
# 9 uji coba dengan daerah pembanding (selisih dalam selisih); pembanding diandaikan tetap 29% seperti Cianjur
va=lambda p_:p_*(1-p_); o['uji']['n_banding']=(stats.norm.ppf(.975)+stats.norm.ppf(.8))**2*(va(.34)+va(.16)+2*va(.29))/(.34-.16)**2*deff
# 10 faskes senyap: lama mengumpulkan 21 resep (kasus 3 bulan hal. 77, faskes hal. 11) dan salah alarm bila faskes normal beragam
o['senyap']['minggu']={nm:21/(ks/fk/13) for nm,ks,fk in (('rs',52399,433),('klinik',4635,688),('dokter',1210,267))}
def alarm(rho): a_,b_=.831*(1/rho-1),.169*(1/rho-1); return float(np.mean(g.binomial(21,g.beta(a_,b_,N))<stats.binom.ppf(.01,21,.831)))
o['senyap']['alarm']={'0.05':alarm(.05),'0.10':alarm(.10)}
json.dump(o,open(D/'data/perkuat.json','w',encoding='utf8'),ensure_ascii=False,indent=1,default=float); print(json.dumps(o,ensure_ascii=False,indent=1,default=float))
