"""Analisis dan grafik rancangan TB Catch. Jalankan: python -X utf8 -B TB-Catch/rancangan/analisis.py

Data inventori disalin dari Laporan Hasil Studi Inventori Tuberkulosis Indonesia 2023-2024 (Kemenkes):
under-reporting per kab/kota hal. 106-107, tipe diagnosis hal. 93-94, per fasyankes hal. 101-102, keterhubungan hal. 59-60, catatan kasus hal. 77-79.
Koordinat kab/kota hanya perkiraan ibu kota untuk peletakan titik di peta.
"""
import os; os.environ['TMPDIR']='.'  # CBC Windows butuh jalur relatif tanpa spasi
import sys,json,copy
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import numpy as np,pandas as pd
DIR=Path(__file__).resolve().parent; ROOT=DIR.parents[1]; AN=ROOT/'analysis'
sys.path.insert(0,str(AN/'modeling_v2'))
import model2_optimasi_alokasi as m
U,SU,R,SR=.138,.0334,.156,.0122            # belum terdiagnosis, tak dilaporkan (hal. 101, 109, 111)
CR,NV,TL,AM,ST,MU,BG,DA='#C83E4D','#0D2B3E','#0E7C86','#D9822B','#6E95AD','#64748B','#E6ECF1','#A34E08'
JT=pd.read_csv(AN/'data/processed/v2/v2_jateng_alokasi_milp.csv')
BASE=copy.deepcopy(m.RISK_STRATA)
def jateng(seed):
    s=copy.deepcopy(BASE)
    if seed>=0:
        g=np.random.default_rng(seed)
        for q,(l,h) in zip(s,[(.015,.045),(.0086,.024),(.004,.02),(.004,.013)]): q['prev_dasar']=float(np.exp(g.uniform(np.log(l),np.log(h))))
    m.RISK_STRATA[:]=s; P=m.build_strata_pools(JT,True); pop=JT.penduduk_ribu_2024.values; prop=880*pop/pop.sum()
    kw=dict(equity_min_days_lagging=35,max_days_per_kab=140,   # sama dengan aplikasi: tujuh kabupaten prioritas dijamin 35 hari
        tcm_cap_days=JT.batas_hari_tcm.to_numpy())
    a=m.solve_milp_allocation(JT,P,**kw); u=m.solve_milp_allocation(JT,P,active_strata_mask=(False,False,False,True),**kw)
    return [m.eval_fixed_days(JT,P,prop,mix_weights=(0,0,0,1.))[1],m.eval_fixed_days(JT,P,prop)[1],a['total_cases'],u['total_cases']],a['days'].tolist()
def hitung():
    g=np.random.default_rng(2026); N=400000; r=g.normal(R,SR,N); u=g.normal(U,SU,N).clip(0,1); ci=lambda x:[round(float(v),1) for v in np.percentile(100*x,[2.5,97.5])]
    h=dict(dilaporkan=100*(1-U)*(1-R),tak_lapor=100*(1-U)*R,tak_diagnosis=100*U,porsi_lapor=100*(1-U)*R/(1-(1-U)*(1-R)),porsi_lapor_ci=ci((1-u)*r/(1-(1-u)*(1-r))),
        maks_lapor=100*(1-U),maks_lapor_ci=ci(1-u),p_lapor90=float(np.mean(1-u>=.9)),maks_skrining=100*(1-R),maks_skrining_ci=ci(1-r),p_skrining90=float(np.mean(1-r>=.9)),
        separuh=100*(1-U/2)*(1-R/2),setara=100*(1-.9**.5))
    f=pd.read_csv(DIR/'data/inventori_fasyankes.csv'); f['tak']=f.catatan*f.ur/100; f['porsi']=100*f.tak/f.tak.sum()
    s=np.clip(g.normal(f.ur,f.se,(50000,len(f))),0,100)*f.catatan.values; s=100*s/s.sum(1,keepdims=True); f['plo'],f['phi']=np.percentile(s,[2.5,97.5],axis=0)
    with ProcessPoolExecutor(4) as x: z=list(x.map(jateng,range(-1,120)))
    b,hari=z[0]; M=np.array([v[0] for v in z[1:]]); pr=JT.p_tc_lt70>=.9; hari=np.array(hari); biaya=19200
    h['jateng']=dict(prop_umum=b[0],prop_sasaran=b[1],optimal=b[2],umum_optimal=b[3],rasio=b[2]/b[1],rasio_ci=np.percentile(M[:,2]/M[:,1],[5,95]).round(1).tolist(),lo=np.percentile(M,5,axis=0).round().tolist(),hi=np.percentile(M,95,axis=0).round().tolist(),juta=[round(biaya/v,1) for v in b[:3]],hari={k:int(v) for k,v in zip(JT.kab_norm,hari) if v},prioritas=JT.kab_norm[pr].tolist())
    assert hari.sum()==880 and pr.sum()==7 and (hari[pr]>=35).all() and round(b[2])==2602
    assert abs(h['dilaporkan']+h['tak_lapor']+h['tak_diagnosis']-100)<1e-9 and round(h['dilaporkan'],1)==72.8   # sama dengan 787.450/1.082.000 di laporan
    assert round(787450/1082000*100,1)==72.8 and round(f.porsi[0])==58
    return h,f
# Tabel 5.35-5.41 laporan inventori hal. 101-105: persen tak dilaporkan (batas 95%)
BANDING={'swasta':((27.5,22.9,32.6),(10.7,8.6,13.4)),'klinis':((20.6,17.2,24.5),(7.7,6.5,9.2)),'anak':((23.5,19.5,28.1),(14.0,12.1,16.1)),'ekstra_paru':((20.3,17.6,23.2),(14.7,12.3,17.4)),'jawa_bali':((17.6,14.6,21.2),(12.6,9.5,16.7)),'perempuan':((16.4,14.1,19.0),(15.1,12.8,17.7))}
def tambahan():
    from scipy.stats import norm; from scipy.optimize import minimize_scalar
    g=np.random.default_rng(11); L=lambda q:np.log(q/(1-q)); I=lambda z:1/(1+np.exp(-z)); f=lambda t:(L(t[0]/100),(L(t[2]/100)-L(t[1]/100))/3.92); o={}
    for k,(a,b) in BANDING.items(): (x,sx),(y,sy)=f(a),f(b); s=np.hypot(sx,sy); o[k]=dict(odds=np.exp(x-y),lo=np.exp(x-y-1.96*s),hi=np.exp(x-y+1.96*s),p=2*norm.sf(abs(x-y)/s))
    K=sorted(o,key=lambda k:o[k]['p']); q=1.
    for i in range(len(K),0,-1): q=min(q,o[K[i-1]]['p']*len(K)/i); o[K[i-1]]['q']=q                      # Benjamini-Hochberg
    N=200000; r1=I(g.normal(*f((41.3,36.4,46.4)),N)); r2=I(g.normal(*f((15.6,13.4,18.2)),N)); u1,u2=g.normal(.184,SU,N).clip(.01,.5),g.normal(U,SU,N).clip(.01,.4)
    A,B=np.log((1-r2)/(1-r1)),np.log((1-u2)/(1-u1)); a0,b0=np.log(.844/.587),np.log(.862/.816)
    P=pd.read_csv(AN/'data/processed/tb_provinsi_38_master.csv'); w=P.pop_2025_ribu.values; x=(100-P.tc_2025).clip(lower=1).values.astype(float); w_=P.wilayah.values
    def theil(w,x,r): s=w*x/(w*x).sum(); p=w/w.sum(); return 100*sum(s[r==k].sum()*np.log(s[r==k].sum()/p[r==k].sum()) for k in np.unique(r))/np.sum(s*np.log(s/p))
    bt=[]
    for _ in range(3000): i=np.concatenate([g.choice(np.where(w_==k)[0],(w_==k).sum()) for k in np.unique(w_)]); bt.append(theil(w[i],x[i],w_[i]))
    D=pd.read_csv(DIR/'data/inventori_31kab.csv'); q=D.ur.values/100; y=L(q); v=(D.se.values/100/(q*(1-q)))**2; X=np.c_[np.ones(31),D.lolos90.values]
    def pas(t): W=1/(v+t); C=(X.T*W)@X; b=np.linalg.solve(C,(X.T*W)@y); return W,C,b,y-X@b
    def nll(t): W,C,b,e=pas(np.exp(t)); return .5*(-np.log(W).sum()+np.linalg.slogdet(C)[1]+(W*e*e).sum())
    W,C,b,e=pas(np.exp(minimize_scalar(nll,bounds=(-9,3),method='bounded').x)); se=np.linalg.inv(C)[1,1]**.5
    return dict(odds=o,lmdi=dict(laporan=100*a0/(a0+b0),ci=np.percentile(100*A/(A+B),[2.5,97.5]).round().tolist()),theil=dict(antar=theil(w,x,w_),ci=np.percentile(bt,[2.5,97.5]).round().tolist(),cakupan={k:float(np.average(P.tc_2025[w_==k],weights=w[w_==k])) for k in np.unique(w_)}),meta=dict(odds=float(np.exp(b[1])),lo=float(np.exp(b[1]-1.96*se)),hi=float(np.exp(b[1]+1.96*se)),p=float(2*norm.sf(abs(b[1]/se)))))
def spasial():
    """Klaster, autokorelasi, dan regresi spasial 38 provinsi. Tetangga: 4 ibu kota terdekat."""
    from sklearn.cluster import KMeans; from sklearn.metrics import silhouette_score
    P=pd.read_csv(AN/'data/processed/tb_provinsi_38_master.csv'); I=pd.read_csv(DIR/'data/inventori_31kab.csv'); g=np.random.default_rng(12); zs=lambda v:(v-v.mean())/v.std()
    def bobot(la,lo,k=4):
        la,lo=np.radians(la),np.radians(lo); D=2*6371*np.arcsin(np.sqrt(np.sin((la[:,None]-la)/2)**2+np.cos(la[:,None])*np.cos(la)*np.sin((lo[:,None]-lo)/2)**2)); W=np.zeros_like(D)
        for i in range(len(la)): W[i,np.argsort(D[i])[1:k+1]]=1/k
        return W
    def moran(x,W,B=9999): z=zs(x); m=(z*(W@z)).mean(); s=np.array([(q*(W@q)).mean() for q in (g.permutation(z) for _ in range(B))]); return dict(I=float(m),p=float((np.sum(abs(s-s.mean())>=abs(m-s.mean()))+1)/(B+1)))
    W=bobot(P.lat.values,P.lon.values); y=P.tsr_2025.values.astype(float); n=38
    z=zs(y); L=W@z; p=np.empty(n); B=49999                                                              # LISA: permutasi bersyarat satu sisi
    for i in range(n): o=np.delete(z,i); s=o[np.argpartition(g.random((B,n-1)),4,axis=1)[:,:4]].mean(1); p[i]=(min((s>=L[i]).sum(),(s<=L[i]).sum())+1)/(B+1)
    r=np.sort(p); k=np.where(r<=.05*np.arange(1,n+1)/n)[0]; batas=r[k[-1]] if len(k) else 0; kantong=P.provinsi[(p<=batas)&(z<0)&(L<0)].tolist()
    P['tc']=((P.tc_2024+P.tc_2025)/2).clip(upper=100); P['tsr']=(P.tsr_2024+P.tsr_2025)/2; F=['tc','tsr','log_kepadatan']; X=((P[F]-P[F].mean())/P[F].std(ddof=0)).values
    from sklearn.metrics import adjusted_rand_score
    km=lambda X,m=50:KMeans(4,n_init=m,random_state=0).fit(X); P['klaster']=km(X).labels_; ari=float(np.median([adjusted_rand_score(P.klaster,km(X[i],3).predict(X)) for i in (g.integers(0,n,n) for _ in range(100))]))
    acak=[silhouette_score(q,km(q,3).labels_) for q in (g.multivariate_normal(np.zeros(3),np.corrcoef(X.T),n) for _ in range(100))]
    K=P.groupby('klaster').agg(n=('provinsi','size'),tc=('tc','median'),tsr=('tsr','median'),p0=('p0','median'),kepadatan=('kepadatan','median'))
    for c in ('tc','p0','kepadatan'): K['r_'+c]=K[c].rank().astype(int)
    return dict(moran_tsr=moran(y,W),moran_tc=moran(P.tc_2025.values.astype(float),W),moran_bocor=moran(I.ur.values,bobot(I.lat.values,I.lon.values)),kantong=kantong,siluet=float(silhouette_score(X,P.klaster)),ari=ari,siluet_acak95=float(np.percentile(acak,95)),klaster={int(k):{c:float(v) for c,v in q.items()} for k,q in K.iterrows()},anggota=dict(zip(P.provinsi,P.klaster.astype(int).tolist())))
def bocor():
    """Mengapa sebagian daerah lebih bocor, dan perbaikan mana yang paling berdampak."""
    from scipy.optimize import minimize_scalar; from scipy.stats import t as T
    D=pd.read_csv(DIR/'data/inventori_31kab.csv'); f=pd.read_csv(DIR/'data/inventori_fasyankes.csv'); g=np.random.default_rng(5); n=len(D); o=np.ones(n); z=lambda v:((v-v.mean())/v.std()).values
    q=D.ur.values/100; y=np.log(q/(1-q)); v=(D.se.values/100/(q*(1-q)))**2; kl=100*D.klinis/(D.klinis+D.bakteriologis); X=np.c_[o,z(kl),z(np.log(D.kasus))]
    def reml(X,y,v):
        def pas(t): W=1/(v+t); C=(X.T*W)@X; b=np.linalg.solve(C,(X.T*W)@y); return W,C,b,y-X@b
        def nll(l): W,C,b,e=pas(np.exp(l)); return .5*(-np.log(W).sum()+np.linalg.slogdet(C)[1]+(W*e*e).sum())
        t2=np.exp(minimize_scalar(nll,bounds=(-9,3),method='bounded').x); W,C,b,e=pas(t2); return t2,b,np.sqrt(np.diag(np.linalg.inv(C)))
    t0=reml(o[:,None],y,v)[0]; t2,b,s=reml(X,y,v); pr,ba=[],[]
    for i in range(n): m=np.arange(n)!=i; pr.append(X[i]@reml(X[m],y[m],v[m])[1]); ba.append(reml(o[m][:,None],y[m],v[m])[1][0])
    kurva={k:float(100/(1+np.exp(-(b[0]+b[1]*(k-kl.mean())/kl.std())))) for k in range(26,80,3)}
    semua=R*(1-(f.catatan*np.minimum(f.ur,8.1)).sum()/(f.catatan*f.ur).sum())
    tak=f.catatan*f.ur; tot=tak.sum(); rs=(f.jenis=='Rumah sakit').values; turun=R*(tak.sum()-(f.catatan*np.where(rs,8.1,f.ur)).sum())/tot; sim=[]
    for _ in range(20000): u=np.clip(g.normal(f.ur,f.se),0,100); r=g.normal(R,SR); a=np.clip(g.normal(U,SU),0,.5); sim.append(100*(1-a)*r*(1-(f.catatan*np.where(rs,np.minimum(u,u[1]),u)).sum()/(f.catatan*u).sum()))
    return dict(tangga=[float(100*(1-U)*(1-R)),float(100*(1-U)*(1-R+turun)),float(100*(1-U)*(1-R+semua)),90.25],r2=float(1-t2/t0),r2_loo=float(1-np.sum((y-pr)**2)/np.sum((y-ba)**2)),odds=np.exp(b[1:]).tolist(),lo=np.exp(b-1.96*s)[1:].tolist(),hi=np.exp(b+1.96*s)[1:].tolist(),p=(2*T.sf(abs(b/s),n-3))[1:].tolist(),kurva=kurva,sd_klinis=float(kl.std()),
        klinis_dari_bocor=float(100*55074*.206/(55074*.206+45842*.077)),rs_poin=float(100*(1-U)*turun),rs_ci=np.percentile(sim,[2.5,97.5]).tolist(),rs_ribu=float(1082*(1-U)*turun),skrining_juta=float(1082*(1-U)*turun/1000/(27/2700)))
def gambar(h,f):
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, geopandas as gpd
    from matplotlib.colors import ListedColormap
    from matplotlib import font_manager as fm
    for q in (Path(os.environ.get('LOCALAPPDATA','.'))/'Microsoft/Windows/Fonts').glob('Montserrat-*.ttf'): fm.fontManager.addfont(str(q))
    plt.rcParams.update({'font.family':['Montserrat','DejaVu Sans'],'svg.fonttype':'none','axes.edgecolor':NV,'text.color':NV,'axes.labelcolor':NV,'xtick.color':NV,'ytick.color':NV,'font.size':10})
    def simpan(fig,n):
        for e in ('svg','png'): fig.savefig(DIR/f'gambar/{n}.{e}',dpi=220,bbox_inches='tight',facecolor='white')
        plt.close(fig)
    bersih=lambda a,*s:[a.spines[k].set_visible(False) for k in (s or ('top','right'))]
    id_=lambda v,d=0:f'{v:,.{d}f}'.replace(',','_').replace('.',',').replace('_','.')
    # K1 sel kosong
    fig,a=plt.subplots(figsize=(9,5)); X,Y=np.meshgrid(np.linspace(0,24,300),np.linspace(0,46,300)); C=(1-X/100)*(1-Y/100)*100
    a.contourf(X,Y,C,levels=[0,50,60,70,80,90,101],colors=['#D98A92','#E6A9AF','#F0C6CA','#F8E0E2','#FCF1F1','#BFE3E3'])
    q=a.contour(X,Y,C,levels=[60,70,80],colors='white',linewidths=1.4); a.clabel(q,fmt=lambda v:f'{v:.0f}%',fontsize=9,colors=MU,manual=[(21,24),(21,12),(9.3,11.8)])
    a.contour(X,Y,C,levels=[90],colors=TL,linewidths=3); a.text(.35,1.0,'Zona target\n≥90%',color=TL,weight='bold',fontsize=9.5,va='bottom')
    x,y=100*U,100*R; ar=lambda p,q,c,ls='-':a.annotate('',q,p,arrowprops=dict(arrowstyle='-|>',color=c,lw=2.6,ls=ls,shrinkA=9,shrinkB=0,mutation_scale=18))
    ar((18.4,41.3),(x+.35,y+2.2),MU,'--'); ar((x,y),(x,.2),AM); ar((x,y),(.2,y),CR); ar((x,y),(5.3,5.5),TL)
    a.errorbar(x,y,xerr=[[x-7.2],[20.3-x]],yerr=[[y-13.4],[18.2-y]],color=NV,lw=1.1,capsize=3,alpha=.55); a.scatter([18.4,x],[41.3,y],s=[80,150],color=[MU,NV],zorder=5); a.scatter(5.13,5.13,s=150,color=TL,zorder=5,marker='*')
    a.text(18.0,42.2,'2017',weight='bold',color=MU,ha='right'); a.text(x+1.5,y+1.2,'2023: 73%',weight='bold',fontsize=12)
    bx=dict(boxstyle='round,pad=.35',fc='white',ec='none',alpha=.92)
    a.text(.5,y+1.5,f"Hanya tambah skrining\nmentok ±{h['maks_skrining']:.0f}%",color=CR,weight='bold',va='bottom',bbox=bx); a.text(x+.7,5.6,f"Hanya rapikan laporan\nmentok ±{h['maks_lapor']:.0f}%",color=AM,weight='bold',va='center',bbox=bx)
    a.text(6.1,8.6,'Dua jalur\nbisa 90%',color=TL,weight='bold',ha='left',va='center',bbox=bx)
    a.set(xlim=(0,24),ylim=(0,46),xlabel='Belum terdiagnosis (% dari semua kasus)',ylabel='Terdiagnosis tetapi tak dilaporkan\n(% dari kasus terdeteksi)'); bersih(a); a.set_title('Satu jalur saja tidak sampai 90%',loc='left',weight='bold',fontsize=15,pad=12); simpan(fig,'K1_sel_kosong_peta_menuju_90')
    # K2 seratus kasus
    fig,a=plt.subplots(figsize=(9,3)); w=[TL]*73+[AM]*13+[CR]*14
    for i,c in enumerate(w): a.add_patch(plt.Circle((i//5,4-i%5),.4,color=c))
    a.set(xlim=(-.7,19.7),ylim=(-1.9,5.6),aspect='equal'); a.axis('off')
    for t,s,c,p in ((0,'73 tercatat',TL,'left'),(14.6,'13 didiagnosis,\ntak dilaporkan',AM,'center'),(17.2,'14 belum\nterdiagnosis',CR,'left')): a.text(t-.4,-.75,s,color=c,weight='bold',va='top',ha=p,fontsize=10.5)
    a.text(-.4,5.0,'Dari 100 kasus TB baru, 27 tidak ada di catatan',weight='bold',fontsize=14); simpan(fig,'K2_seratus_kasus')
    # K3 laju vs jumlah
    fig,(a,b)=plt.subplots(1,2,figsize=(9,3.7)); p=f.sort_values('ur'); k=[AM if v=='Dokter praktik mandiri' else ST for v in p.jenis]
    a.barh(p.jenis,p.ur,color=k,xerr=1.96*p.se.clip(upper=11),error_kw=dict(ecolor=MU,lw=1)); [a.text(v+1.96*min(e,11)+3,i,f'{v:.0f}%',va='center',weight='bold',fontsize=9) for i,(v,e) in enumerate(zip(p.ur,p.se))]; a.set_xlim(0,122)
    a.set_title('Tingkat: paling bocor di dokter mandiri',loc='left',weight='bold',fontsize=10.5); a.set_xticks([])
    p=f.sort_values('porsi'); b.barh(p.jenis,p.porsi,color=[AM if v=='Rumah sakit' else ST for v in p.jenis],xerr=[p.porsi-p.plo,p.phi-p.porsi],error_kw=dict(ecolor=MU,lw=1)); [b.text(max(h_,v)+1.5,i,f'{v:.0f}%',va='center',weight='bold',fontsize=9) for i,(v,h_) in enumerate(zip(p.porsi,p.phi))]
    b.set_title('Jumlah: terbanyak dari rumah sakit',loc='left',weight='bold',fontsize=10.5); b.set_xticks([]); b.set_xlim(0,76); [bersih(v,'top','right','bottom') for v in (a,b)]; fig.tight_layout(w_pad=2); simpan(fig,'K3_tingkat_vs_jumlah')
    # K4 peta dua lapis
    P=pd.read_csv(AN/'data/processed/tb_provinsi_38_master.csv'); G=gpd.read_file(AN/'data/shared/indo_38_prov.geojson'); c='provinsi' if 'provinsi' in G.columns else 'PROVINSI'; G['provinsi']=G[c].replace({'Daerah Istimewa Yogyakarta':'DI Yogyakarta'})
    G=G.merge(P[['provinsi','tc_2025']],on='provinsi',how='left'); assert G.tc_2025.notna().all() and len(G)==38
    I=pd.read_csv(DIR/'data/inventori_31kab.csv'); warna=['#E58E96','#F2C4B8','#CFE3E6','#8CC5C8']; G['k']=pd.cut(G.tc_2025,[0,60,75,90,200],labels=False,right=False)
    fig,a=plt.subplots(figsize=(10,4.9)); G.plot(ax=a,color=[warna[int(v)] for v in G.k],edgecolor='white',lw=.5); T=[(0,15,'#FFFFFF'),(15,25,'#F2B36B'),(25,99,DA)]
    for l,u,cc in T: s=I[(I.ur>=l)&(I.ur<u)]; a.scatter(s.lon,s.lat,s=s.ur*6,color=cc,edgecolor=NV,lw=1,zorder=4)
    for n,dx,dy in (('Pandeglang',-6.0,-2.0),('Cianjur',-4.2,-4.0),('Kota Banjar',2.2,-4.3),('Barito Selatan',-.6,6.6),('Tanjung Jabung Timur',3.4,4.6)):
        s=I[I.kabkota==n].iloc[0]; a.annotate(f'{n} {id_(s.ur)}%',(s.lon,s.lat),(s.lon+dx,s.lat+dy),fontsize=9,weight='bold',color=DA,ha='center',arrowprops=dict(arrowstyle='-',color=NV,lw=.8),zorder=6)
    a.set(xlim=(94,142),ylim=(-13.2,9.2)); a.axis('off')
    from matplotlib.lines import Line2D; from matplotlib.patches import Patch
    l1=a.legend(handles=[Patch(color=v,label=t) for v,t in zip(warna,('<60%','60–74%','75–89%','≥90%'))],title='Cakupan penemuan 2025',loc='upper center',bbox_to_anchor=(.62,1.0),ncol=4,frameon=False,fontsize=8.5,title_fontsize=9); a.add_artist(l1)
    a.legend(handles=[Line2D([],[],marker='o',ls='',mfc=v,mec=NV,ms=q,label=t) for v,t,q in (('#FFFFFF','<15%',7),('#F2B36B','15–24%',9),(DA,'≥25%',12))],title='Didiagnosis tak dilaporkan, 31 kab/kota 2023',loc='lower right',ncol=3,frameon=False,fontsize=8.5,title_fontsize=9)
    a.set_title('Lulus target belum tentu tuntas',loc='left',weight='bold',fontsize=15); simpan(fig,'K4_peta_dua_lapis')
    # K5 31 kab/kota
    I=I.sort_values('ur').reset_index(drop=True); fig,a=plt.subplots(figsize=(9,3.5)); k=np.where(I.lolos90==1,DA,ST)
    a.errorbar(I.index,I.ur,yerr=[I.ur-I.lo,I.hi-I.ur],fmt='none',ecolor=k,lw=1.6); a.scatter(I.index,I.ur,color=k,s=34,zorder=3); a.axhline(15.6,color=NV,ls='--',lw=1); a.text(0,16.6,'Nasional 15,6%',fontsize=9,weight='bold')
    a.set_xticks(I.index); a.set_xticklabels(I.kabkota,rotation=60,ha='right',fontsize=7.5); [t.set_color(v) for t,v in zip(a.get_xticklabels(),k)]; a.set_ylabel('Tak dilaporkan (%)'); bersih(a); a.set_title('Oranye: kabupaten/kota di Jawa Barat dan Banten, dua provinsi yang lulus target 90%',loc='left',weight='bold',fontsize=10.5); simpan(fig,'K5_31_kabkota')
    # K6 perbaikan 2017-2023
    fig,a=plt.subplots(figsize=(4.8,3.9))
    for n,p0,p1,c,dy in (('Klinik, dokter, lab',95.9,37.6,DA,0),('Rumah sakit',62.2,16.9,AM,5),('Nasional',41.3,15.6,NV,-1),('Puskesmas',15,8.1,TL,-4)): a.plot([0,1],[p0,p1],color=c,lw=3,marker='o',ms=8); a.text(-.06,p0,f'{id_(p0)}%',ha='right',va='center',color=c,weight='bold'); a.text(1.06,p1+dy,f'{id_(p1)}%  {n}',va='center',color=c,weight='bold',fontsize=9.5)
    a.set(xlim=(-.3,2.15),ylim=(0,102),xticks=[0,1],yticks=[]); a.set_xticklabels(['2017','2023']); bersih(a,'top','right','left'); a.set_title('Kebocoran laporan bisa ditekan',loc='left',weight='bold',fontsize=12); simpan(fig,'K6_pelaporan_membaik')
    # K7 Jateng
    j=h['jateng']; fig,(a,b)=plt.subplots(1,2,figsize=(9,3.6),width_ratios=[1,1.15]); v=[j['prop_umum'],j['prop_sasaran'],j['optimal']]
    a.bar(range(3),v,color=[BG,ST,TL],yerr=[[max(0,q-l) for q,l in zip(v,j['lo'])],[max(0,u-q) for q,u in zip(v,j['hi'])]],error_kw=dict(ecolor=MU,lw=1,capsize=3))
    for i,q in enumerate(v): a.text(i,j['hi'][i]+330,id_(q),ha='center',weight='bold',fontsize=13); a.text(i,j['hi'][i]+90,f"Rp{id_(j['juta'][i],1)} jt/temuan",ha='center',fontsize=8)
    a.set_xticks(range(3)); a.set_xticklabels(['Rata penduduk,\nwarga umum','Rata penduduk,\nwarga berisiko','TB Catch,\nwarga berisiko'],fontsize=8.5); a.set_yticks([]); a.set_ylim(0,4500); bersih(a,'top','right','left'); a.set_title('Perkiraan temuan (simulasi)',loc='left',weight='bold',fontsize=10.5)
    d=pd.Series(j['hari']).sort_values(); b.barh([s.replace('Kab. ','') for s in d.index],d,color=[TL if s in j['prioritas'] else ST for s in d.index]); [b.text(v+2,i,f'{v} hari',va='center',fontsize=8.5,weight='bold') for i,v in enumerate(d)]; b.set_xticks([]); b.set_xlim(0,170); bersih(b,'top','right','bottom'); b.set_title('Jadwal 880 hari (teal: 6 prioritas)',loc='left',weight='bold',fontsize=10.5); fig.tight_layout(w_pad=2); simpan(fig,'K7_jateng_jadwal')
    # K8 IPM vs cakupan
    fig,a=plt.subplots(figsize=(5.6,3.7)); a.scatter(P.ipm,P.tc_2025,s=P.pop_2025_ribu/90,color=ST,alpha=.75,edgecolor='white'); a.axhline(90,color=TL,ls='--',lw=1.2); a.text(55,92,'Target 90%',color=TL,weight='bold',fontsize=9)
    for n,dx,dy,ha in (('Kepulauan Riau',.4,-7,'center'),('Papua Pegunungan',.8,-1,'left'),('Banten',1.2,0,'left'),('Kalimantan Timur',.6,4,'left')): s=P[P.provinsi==n].iloc[0]; a.scatter(s.ipm,s.tc_2025,s=max(30,s.pop_2025_ribu/90),color=CR,zorder=3); a.text(s.ipm+dx,s.tc_2025+dy,f'{n} {s.tc_2025:.0f}%',color=CR,weight='bold',fontsize=8.5,ha=ha)
    a.set(xlabel='Indeks Pembangunan Manusia 2025',ylabel='Cakupan penemuan (%)',xlim=(53,90),ylim=(35,118)); bersih(a); a.set_title('IPM tinggi belum menjamin penemuan (ρ = −0,03)',loc='left',weight='bold',fontsize=10.5); simpan(fig,'K8_ipm_cakupan')
    # K9 obat lepasan
    fig,a=plt.subplots(figsize=(4.8,2)); 
    for i,(n,v,c) in enumerate((('Terhubung',12.8,TL),('Tidak terhubung',83.9,CR))): a.barh(1-i,100,color=BG,height=.6); a.barh(1-i,v,color=c,height=.6); a.text(v+2 if v<50 else v-2,1-i,f'{v:.0f}%',va='center',ha='left' if v<50 else 'right',weight='bold',color=c if v<50 else 'white',fontsize=13); a.text(-2,1-i,n,ha='right',va='center',weight='bold',fontsize=9.5)
    a.set(xlim=(-42,100),ylim=(-.5,1.6)); a.axis('off'); a.set_title('Pasien yang diberi obat TB lepasan',loc='left',weight='bold',fontsize=11); simpan(fig,'K9_obat_lepasan')
    # K10 tipologi K-Means (label klaster dari notebook 03_TB, k=4)
    fig,a=plt.subplots(figsize=(8.6,3)); K=P.groupby('klaster').agg(n=('provinsi','size'),tc=('tc_2025','median'),ts=('tsr_2025','median')).sort_values('n',ascending=False); assert K.n.tolist()==[25,7,5,1]
    k=[CR,TL,AM,NV]; a.pie(K.n,colors=k,startangle=90,counterclock=False,radius=1.15,center=(0,0),wedgeprops=dict(width=.42,edgecolor='white',lw=2)); a.text(0,0,'38\nprovinsi',ha='center',va='center',weight='bold',fontsize=13)
    for i,(t,(_,r)) in enumerate(zip(('Penemuan rendah, pengobatan baik','Penemuan tinggi (Jawa–Bali)','Penemuan cukup, pengobatan rendah (Tanah Papua)','Keduanya rendah (Papua Pegunungan)'),K.iterrows())): y=.95-.62*i; a.text(1.6,y,f'{r.n:.0f}',weight='bold',fontsize=17,color=k[i],va='center',ha='right'); a.text(1.75,y+.12,t,weight='bold',fontsize=9.5,va='center'); a.text(1.75,y-.13,f'Median penemuan {r.tc:.0f}%, pengobatan berhasil {r.ts:.0f}%',fontsize=8.5,color=MU,va='center')
    a.set(xlim=(-1.3,6.2),ylim=(-1.3,1.3)); simpan(fig,'K10_tipologi')
    # K11 celah 25 tahun
    w=pd.read_csv(AN/'data/processed/tb_who_idn_2000_2024.csv'); y=w.year; e,n,l,u=[w[c]/1e3 for c in ('e_inc_num','c_newinc','e_inc_num_lo','e_inc_num_hi')]
    fig,a=plt.subplots(figsize=(7.6,3.6)); a.fill_between(y,l,u,color=ST,alpha=.22,lw=0); a.fill_between(y,n,e,color=CR,alpha=.14,lw=0); a.plot(y,e,color=NV,lw=2.4); a.plot(y,n,color=TL,lw=3)
    a.text(2000,890,'Perkiraan kasus (WHO)',weight='bold'); a.text(2006,150,'Kasus tercatat',color=TL,weight='bold'); a.annotate('Pandemi',(2020,n[y==2020].iloc[0]),(2018.4,190),fontsize=9,color=MU,arrowprops=dict(arrowstyle='-',color=MU))
    a.annotate('',(2024,n.iloc[-1]),(2024,e.iloc[-1]),arrowprops=dict(arrowstyle='<->',color=CR,lw=2)); a.text(2024.3,960,'2024:\n241 ribu\nbelum tercatat',color=CR,weight='bold',va='center',fontsize=9.5); a.set(xlim=(2000,2028.5),ylim=(0,1290),ylabel='Ribu kasus per tahun',xticks=[2000,2005,2010,2015,2020,2024]); bersih(a); simpan(fig,'K11_celah_25_tahun')
    # K0 tata letak A3
    fig=plt.figure(figsize=(8.27,11.69)); q=fig.add_axes([0,0,1,1]); q.set(xlim=(0,100),ylim=(0,141.4)); q.axis('off')
    def kotak(x,y,w,t,label,img=None,isi=None,c=NV,fc='white'):
        q.add_patch(plt.Rectangle((x,y),w,t,fc=fc,ec=c,lw=1.3)); q.text(x+.9,y+t-1,label,va='top',weight='bold',fontsize=7,color=c if fc=='white' else 'white')
        if img: v=fig.add_axes([(x+.8)/100,(y+.6)/141.4,(w-1.6)/100,(t-3.6)/141.4]); v.imshow(plt.imread(img)); v.axis('off')
        if isi: q.text(x+.9,y+t-3.4,isi,va='top',fontsize=6.3,color=NV if fc=='white' else 'white',linespacing=1.45)
    D=DIR/'gambar'
    kotak(2,126,96,13.4,'HEADER',fc=NV); q.text(50,133.6,'YANG TAK TERHITUNG',ha='center',weight='bold',fontsize=19,color='white'); q.text(50,129.2,'Sekitar separuhnya sudah didiagnosis, tetapi tidak dilaporkan',ha='center',fontsize=9,color='#F2B36B',weight='bold')
    kotak(2,109.5,24,15.3,'A. Tahukah Kamu?',isi='±345 orang meninggal\nkarena TB setiap hari\n(WHO, 2024).\n\nNotifikasi 2025: 860.814,\nnaik 94% sejak 2021.',c=CR); kotak(27,109.5,33,15.3,'B. 25 tahun mengejar celah',D/'K11_celah_25_tahun.png'); kotak(61,109.5,37,15.3,'C. Seratus kasus, dua celah',D/'K2_seratus_kasus.png')
    kotak(2,84,46,24.3,'D. SEL KOSONG: peta menuju 90%',D/'K1_sel_kosong_peta_menuju_90.png',c=TL); kotak(49,84,49,24.3,'E. Peta dua lapis',D/'K4_peta_dua_lapis.png')
    kotak(2,68,38,14.8,'F. Tingkat vs jumlah',D/'K3_tingkat_vs_jumlah.png'); kotak(41,68,17,14.8,'G. Bisa ditekan',D/'K6_pelaporan_membaik.png'); kotak(59,68,19,14.8,'H. IPM bukan jaminan',D/'K8_ipm_cakupan.png'); kotak(79,68,19,14.8,'I. Akibatnya bagi pasien',D/'K9_obat_lepasan.png')
    kotak(2,58.5,96,8.3,'J. TB CATCH: satu dasbor, dua jalur',fc=TL)
    for i,t in enumerate(('1  PETAKAN\nCelah mana yang dominan?','2  COCOKKAN\nSudah didiagnosis, belum dilapor','3  CARI\nJadwal rontgen dan triase AI','4  KAWAL\nRujukan sampai pengobatan tuntas')): q.text(4+24*i,61.6,t,fontsize=6.8,color='white',weight='bold',va='center',linespacing=1.5)
    kotak(2,40.5,46,16.8,'K. Jalur Cocokkan: Pandeglang, Banten',D/'K5_31_kabkota.png',c=AM); kotak(49,40.5,49,16.8,'L. Jalur Cari: 35 kab/kota Jawa Tengah',D/'K7_jateng_jadwal.png',c=CR)
    kotak(2,28.5,62,10.8,'M. Ilustrasi alur dan mockup aplikasi',isi='Klinik → pencocokan catatan → mobil rontgen → tes → pasien sembuh.\nGaya ilustrasi mengikuti sketsa. Layar aplikasi memakai tampilan TB Catch.'); kotak(65,28.5,33,10.8,'N. Siapa yang perlu dikawal?',D/'K10_tipologi.png')
    kotak(2,14.5,34,12.8,'O. SWOT (satu kali)',isi='S  Dua jalur, metode terbuka\nW  Belum diuji di lapangan\nO  SITB–SATUSEHAT, rontgen portabel\nT  Beban lapor, stigma, stok tes'); kotak(37,14.5,30,12.8,'P. Kalau dua jalur jalan',isi='73%  keadaan 2023\n79%  laporan setara puskesmas\n86%  kedua celah tinggal separuh\n90%  kedua celah tinggal ±5%',c=TL); kotak(68,14.5,30,12.8,'Q. Kesimpulan + QR + sumber',isi='Cocokkan yang sudah ditemukan.\nCari yang belum. Kawal semuanya.')
    kotak(2,1.5,96,11.8,'BINGKAI RESMI ANAVA #21',c=MU); fig.savefig(DIR/'gambar/K0_tata_letak.png',dpi=170,facecolor='white'); plt.close(fig)
if __name__=='__main__':
    J=DIR/'data/hasil.json'
    if '--gambar' in sys.argv: h=json.loads(J.read_text('utf8'))      # pakai hasil simulasi tersimpan
    else:
        h,f=hitung(); h['tambahan']=tambahan(); h['spasial']=spasial(); h['bocor']=bocor(); h['fasyankes']=json.loads(f.to_json(orient='records')); J.write_text(json.dumps(h,ensure_ascii=False,indent=1,default=float,allow_nan=False),'utf8')
    f=pd.DataFrame(h['fasyankes']); print(json.dumps({k:v for k,v in h.items() if k!='fasyankes'},ensure_ascii=False,default=float)); print(f.round(1).to_string())
    gambar(h,f); print('gambar',len(list((DIR/'gambar').glob('*.png'))))
