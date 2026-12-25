"""Uji ketahanan model kebocoran (31 kab/kota): permutasi yang mengulang pencarian 28 pasangan prediktor, lalu buang-daerah."""
from pathlib import Path
import numpy as np,pandas as pd,itertools
from scipy.stats import t as T
d=pd.read_csv(Path(__file__).parent/'data/kandidat_31kab.csv',index_col=0); g=np.random.default_rng(8); q=d.ur.values/100; y=np.log(q/(1-q)); v=(d.se.values/100/(q*(1-q)))**2; o=np.ones(31); z=lambda c:((d[c]-d[c].mean())/d[c].std()).values
L=np.linspace(-6,1.5,60)
def reml(X,y,v):
    best=(1e9,)
    for l in L:
        W=1/(v+np.exp(l)); C=(X.T*W)@X; b=np.linalg.solve(C,(X.T*W)@y); e=y-X@b; n=.5*(-np.log(W).sum()+np.linalg.slogdet(C)[1]+(W*e*e).sum())
        if n<best[0]: best=(n,np.exp(l),b,np.sqrt(np.diag(np.linalg.inv(C))))
    return best[1:]
V=['s_klinis','s_kldpm','s_rs','s_rsw','s_pkm','psw','terhubung','lk']; PR=list(itertools.combinations(V,2)); X={c:np.c_[o,z(c[0]),z(c[1])] for c in PR}
def terbaik(y,v): t0=reml(o[:,None],y,v)[0]; return max((max(0,1-reml(X[c],y,v)[0]/t0),c) for c in PR)
print('terbaik',terbaik(y,v)); N=[]
for _ in range(200): i=g.permutation(31); N.append(terbaik(y[i],v[i])[0])
print('p terkoreksi pencarian 28 pasangan',(np.sum(np.array(N)>=terbaik(y,v)[0])+1)/201,'R2 acak p50/p95',np.percentile(N,[50,95]).round(2),flush=True)
def lap(M,nm,idx=None):
    idx=np.arange(31) if idx is None else idx; t0=reml(o[idx][:,None],y[idx],v[idx])[0]; t2,b,s=reml(M[idx],y[idx],v[idx]); print(nm,'n',len(idx),'R2',round(1-t2/t0,2),'OR',np.exp(b[1:]).round(2),'lo',np.exp(b-1.96*s)[1:].round(2),'hi',np.exp(b+1.96*s)[1:].round(2),'p',(2*T.sf(abs(b/s),len(idx)-M.shape[1]))[1:].round(4))
B=X[('s_klinis','lk')]; lap(B,'klinis+volume'); lap(np.c_[o,d.lolos90],'Jabar-Banten saja'); lap(np.c_[B,d.lolos90],'klinis+volume+JabarBanten')
lap(B,'tanpa Jabar-Banten',np.where(d.lolos90==0)[0]); lap(B,'tanpa kab <300 kasus',np.where(d.kasus>=300)[0]); lap(B,'tanpa Kota Banjar&Cianjur',np.where(~d.index.isin(['Kota Banjar','Cianjur']))[0])
t2,b,s=reml(B,y,v); I=lambda x:100/(1+np.exp(-x)); m,sd=d.s_klinis.mean(),d.s_klinis.std(); print('SD klinis',round(sd,1),'rerata',round(m,1)); [print('klinis',k,'% -> bocor',round(I(b[0]+b[1]*(k-m)/sd),1)) for k in (35,45,55,65,75)]
