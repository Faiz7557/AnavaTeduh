"""Uji serangan atas klaim poster TB Catch. Angkanya dirujuk di KRITIK.md.
Jalankan dari akar repositori: python -X utf8 -W ignore TB-Catch/rancangan/uji_serangan.py 1|2|3
1 = plafon, tangga, rasio risiko, meta-regresi, model capture-recapture | 2 = klaster, spasial, Theil, kesejahteraan | 3 = jadwal Jawa Tengah
"""
import os,sys; os.environ['TMPDIR']='.'
bagian=sys.argv[1] if len(sys.argv)>1 else '1'
def b1():
    import json,sys,itertools
    from pathlib import Path
    import numpy as np,pandas as pd
    from scipy import stats
    sys.path.insert(0,'TB-Catch/rancangan')
    import analisis as A
    U,R=.138,.156
    print('== TANGGA & PLAFON')
    print('plafon skrining versi poster',100*(1-R),'| bila temuan baru langsung tercatat (0 bocor)',100*(1-(1-U)*R),'| plafon lapor',100*(1-U))
    Rk=1-.7891679/(1-U); print('R sisa setelah semua faskes = puskesmas',Rk)
    u90=1-.9/(1-Rk); print('U yang dibutuhkan agar 90% dgn R itu',u90,'penurunan',1-u90/U,'| U=0 =>',1-Rk)
    u90b=(.9-.7891679)/U; print('versi temuan baru tanpa bocor: porsi U yg harus ditemukan',u90b)
    for tot in (1082,): 
        n=(.9-.7891679)*tot*1e3; print('kasus tambahan 79->90 (tercatat)',round(n),'biaya @7,4jt Rp miliar',n*7.4/1e3,'hari-unit @2602/880',n/(2602/880),'van @250 hari',n/(2602/880)/250)
    print('== OR vs RR'); 
    for k,(a,b) in A.BANDING.items(): p,q=a[0]/100,b[0]/100; print(k,'OR',round(p/(1-p)/(q/(1-q)),2),'RR',round(p/q,2),'beda poin',round(100*(p-q),1))
    print('== META-REGRESI'); D=pd.read_csv('TB-Catch/rancangan/data/kandidat_31kab.csv',index_col=0)
    q=D.ur/100;y=np.log(q/(1-q)).values;v=((D.se/100/(q*(1-q)))**2).values;o=np.ones(31);z=lambda c:((c-c.mean())/c.std()).values
    L=np.linspace(-6,1.5,150)
    def reml(X,y,v):
        b0=(1e9,)
        for l in L:
            W=1/(v+np.exp(l));C=(X.T*W)@X;b=np.linalg.solve(C,(X.T*W)@y);e=y-X@b;n=.5*(-np.log(W).sum()+np.linalg.slogdet(C)[1]+(W*e*e).sum())
            if n<b0[0]: b0=(n,np.exp(l),b,np.sqrt(np.diag(np.linalg.inv(C))))
        return b0[1:]
    def loo(X):
        pr,ba=[],[]
        for i in range(31): m=np.arange(31)!=i; pr.append(X[i]@reml(X[m],y[m],v[m])[1]); ba.append(reml(o[m][:,None],y[m],v[m])[1][0])
        return 1-((y-pr)**2).sum()/((y-ba)**2).sum()
    t0=reml(o[:,None],y,v)[0]
    for n,X in {'klinis saja':np.c_[o,z(D.s_klinis)],'volume saja':np.c_[o,z(D.lk)],'klinis+volume':np.c_[o,z(D.s_klinis),z(D.lk)],'JabarBanten':np.c_[o,D.lolos90],'klinis+volume+JB':np.c_[o,z(D.s_klinis),z(D.lk),D.lolos90]}.items():
        t,b,s=reml(X,y,v); print(n,'R2',round(1-t/t0,2),'LOO',round(loo(X),2),'OR',np.exp(b[1:]).round(2),'p',(2*stats.t.sf(abs(b/s),31-X.shape[1]))[1:].round(4))
    print('spearman klinis-ur',stats.spearmanr(D.s_klinis,D.ur),'pearson',stats.pearsonr(D.s_klinis,D.ur))
    m=D.lolos90==0; print('di luar JB',stats.spearmanr(D.s_klinis[m],D.ur[m]))
    print('== 3 dari 6'); print('n JB',int(D.lolos90.sum()),'P(>=3 dari 6)',stats.hypergeom.sf(2,31,8,6),'harapan',6*8/31); print(D.sort_values('ur').ur.tail(8)); print('median ur JB vs lain',D[~m].ur.median(),D[m].ur.median(),'berbobot kasus',np.average(D[~m].ur,weights=D[~m].kasus),np.average(D[m].ur,weights=D[m].kasus))
    print('== MODEL CAPTURE-RECAPTURE (hal. 109) DAN OBAT LEPASAN (hal. 98-100)')
    for n_,u in (('Model 6, AIC 166,4',4800.1/66434.1),('rata-rata laporan',.138),('Model 1, AIC 83,5',15681.1/77315.1)): t_=100*(1-u)*R; print(n_,'belum dx',round(100*u,1),'tak lapor',round(t_,1),'tercatat',round(100-100*u-t_,1),'plafon laporan',round(100-100*u,1))
    print('klinik terhubung',(1792-1304)/(4347-1593),'tidak',1304/1593,'| dokter mandiri terhubung',(891-818)/(1113-933),'tidak',818/933)
def b2():
    import sys,warnings; warnings.filterwarnings('ignore')
    sys.path.insert(0,'TB-Catch/rancangan')
    import numpy as np,pandas as pd,json
    from scipy import stats
    from sklearn.cluster import KMeans,AgglomerativeClustering
    from sklearn.metrics import silhouette_score,adjusted_rand_score as ARI
    P=pd.read_csv('analysis/data/processed/tb_provinsi_38_master.csv'); H=json.load(open('TB-Catch/rancangan/data/hasil.json',encoding='utf8')); n=38
    P['tc']=((P.tc_2024+P.tc_2025)/2).clip(upper=100);P['tsr']=(P.tsr_2024+P.tsr_2025)/2
    lab=P.provinsi.map(H['spasial']['anggota']).values
    Z=lambda F,D=P:((D[F]-D[F].mean())/D[F].std(ddof=0)).values
    X=Z(['tc','tsr','log_kepadatan'])
    print('== K-MEANS'); 
    for k in range(2,8): m=KMeans(k,n_init=50,random_state=0).fit(X); print(k,round(silhouette_score(X,m.labels_),3),np.bincount(m.labels_))
    a=KMeans(4,n_init=50,random_state=0).fit(Z(['tc','tsr'])).labels_; print('tanpa kepadatan sil',round(silhouette_score(Z(['tc','tsr']),a),2),'ARI thd poster',round(ARI(lab,a),2),np.bincount(a))
    Q=P.copy();Q['tc']=Q.tc_2025.clip(upper=100);Q['tsr']=Q.tsr_2025; b=KMeans(4,n_init=50,random_state=0).fit(Z(['tc','tsr','log_kepadatan'],Q)).labels_; print('data 2025 saja ARI',round(ARI(lab,b),2),np.bincount(b))
    w=AgglomerativeClustering(4).fit_predict(X); print('Ward ARI',round(ARI(lab,w),2),np.bincount(w))
    i=P.provinsi!='Papua Pegunungan'; D=P[i]; 
    for k in (2,3,4): c=KMeans(k,n_init=50,random_state=0).fit(Z(['tc','tsr','log_kepadatan'],D)).labels_; print('tanpa PapPeg k',k,round(silhouette_score(Z(['tc','tsr','log_kepadatan'],D),c),3),np.bincount(c),'ARI',round(ARI(lab[i],c),2))
    P['lab']=lab; print(P.groupby('lab')[['tc_2025','tsr_2025']].agg(['min','median','max'])); print(P[P.lab==0][['provinsi','tc_2025','tsr_2025']].to_string()); print(P[P.lab==1][['provinsi','tc_2025','tsr_2025']].to_string())
    print('== BOCOR per klaster'); I=pd.read_csv('TB-Catch/rancangan/data/inventori_31kab.csv')
    pv={'Kota Medan':'Sumatera Utara','Simalungun':'Sumatera Utara','Deli Serdang':'Sumatera Utara','Bulukumba':'Sulawesi Selatan','Kota Makassar':'Sulawesi Selatan','Nganjuk':'Jawa Timur','Kediri':'Jawa Timur','Gresik':'Jawa Timur','Pasuruan':'Jawa Timur','Sidoarjo':'Jawa Timur','Kota Tarakan':'Kalimantan Utara','Kebumen':'Jawa Tengah','Kota Semarang':'Jawa Tengah','Pekalongan':'Jawa Tengah','Buton Selatan':'Sulawesi Tenggara','Bogor':'Jawa Barat','Bandung':'Jawa Barat','Subang':'Jawa Barat','Bekasi':'Jawa Barat','Cianjur':'Jawa Barat','Kota Banjar':'Jawa Barat','Sabu Raijua':'Nusa Tenggara Timur','Kota Jakarta Utara':'DKI Jakarta','Tangerang':'Banten','Pandeglang':'Banten','Kota Palembang':'Sumatera Selatan','Kota Padang':'Sumatera Barat','Tulang Bawang':'Lampung','Seluma':'Bengkulu','Tanjung Jabung Timur':'Jambi','Barito Selatan':'Kalimantan Tengah'}
    I['prov']=I.kabkota.map(pv); I['kl']=I.prov.map(H['spasial']['anggota']); g=I.groupby('kl'); print(g.ur.agg(['size','median','mean','min','max']).round(1)); print('berbobot',g.apply(lambda q:np.average(q.ur,weights=q.kasus)).round(1).to_dict())
    J=I[I.kl==1]; print(J.assign(jb=J.lolos90).groupby('jb').ur.agg(['size','median','mean'])); print(J[J.lolos90==0][['kabkota','ur']].to_string())
    print('provinsi terwakili',I.prov.nunique(),'per klaster',I.groupby('kl').prov.nunique().to_dict()); print('MW klaster1 vs lain',stats.mannwhitneyu(I.ur[I.kl==1],I.ur[I.kl!=1]))
    print('== MORAN')
    def bob(la,lo,k=4):
        la,lo=np.radians(la),np.radians(lo);D=2*6371*np.arcsin(np.sqrt(np.sin((la[:,None]-la)/2)**2+np.cos(la[:,None])*np.cos(la)*np.sin((lo[:,None]-lo)/2)**2));W=np.zeros_like(D)
        for i in range(len(la)):W[i,np.argsort(D[i])[1:k+1]]=1/k
        return W,D
    r=np.random.default_rng(1)
    def mor(x,W,B=9999):
        z=(x-x.mean())/x.std();m=(z*(W@z)).mean();s=np.array([(q*(W@q)).mean() for q in (r.permutation(z) for _ in range(B))]);return round(m,3),round((np.sum(abs(s-s.mean())>=abs(m-s.mean()))+1)/(B+1),4)
    W,_=bob(P.lat.values,P.lon.values);print('TSR semua',mor(P.tsr_2025.values.astype(float),W))
    t=P[P.wilayah!='Tanah Papua'];Wt,_=bob(t.lat.values,t.lon.values);print('TSR tanpa Papua',mor(t.tsr_2025.values.astype(float),Wt))
    W3,D3=bob(I.lat.values,I.lon.values); nn=np.sort(D3,1)[:,1:5]; print('jarak 4 tetangga km median/maks',np.median(nn).round(),nn.max().round()); q=I.ur.values/100
    for k in (1,2,3,4,5,6): print('k',k,'UR',mor(I.ur.values,bob(I.lat.values,I.lon.values,k)[0],4999),'logit',mor(np.log(q/(1-q)),bob(I.lat.values,I.lon.values,k)[0],4999))
    big=I[I.kasus>=500]; print('hanya >=500 kasus n',len(big),mor(np.log(big.ur/(100-big.ur)).values,bob(big.lat.values,big.lon.values)[0]))
    E1=I.kabkota; same=I.prov.values[:,None]==I.prov.values; np.fill_diagonal(same,0); ok=same.sum(1)>0; Ws=same/np.maximum(same.sum(1,keepdims=True),1); s=I[ok]; Ws=(s.prov.values[:,None]==s.prov.values).astype(float); np.fill_diagonal(Ws,0); Ws/=Ws.sum(1,keepdims=True); print('tetangga=se-provinsi n',len(s),mor(np.log(s.ur/(100-s.ur)).values,Ws))
    print('== THEIL & KESEJAHTERAAN'); 
    x=(100-P.tc_2025).clip(lower=1).values.astype(float);w=P.pop_2025_ribu.values.astype(float)
    def th(w,x,rg): s=w*x/(w*x).sum();p=w/w.sum();return 100*sum(s[rg==k].sum()*np.log(s[rg==k].sum()/p[rg==k].sum()) for k in np.unique(rg))/np.sum(s*np.log(s/p))
    wl=P.wilayah.values; print('poster',th(w,x,wl)); print('floor',{f:round(th(w,(100-P.tc_2025).clip(lower=f).values.astype(float),wl)) for f in (.1,1,3,5,10)}); jb=P.provinsi.isin(['Jawa Barat','Banten']).values; print('tanpa Jabar+Banten',th(w[~jb],x[~jb],wl[~jb])); print('pakai cakupan TC, bukan celah',th(w,P.tc_2025.values.astype(float),wl))
    print('grup hanya JabarBanten vs lain',th(w,x,jb.astype(int)))
    print('grup acak ukuran sama p95',np.percentile([th(w,x,r.permutation(wl)) for _ in range(3000)],[50,95]))
    for a in ('ipm','p0'): 
        for nm,m in (('38',np.ones(38,bool)),('luar Papua',(P.wilayah!='Tanah Papua').values),('luar Jawa',(P.wilayah!='Jawa').values)):
            for t in ('tc_2025','tsr_2025'): c=stats.spearmanr(P[a][m],P[t][m]); print(a,t,nm,round(c[0],2),'p',round(c[1],3),end=' | ')
        print()
    se=1/np.sqrt(35)*1.03; print('rho minimum terdeteksi n=38 power80',np.tanh((1.96+.84)*se).round(2))
    v=lambda k:np.average(P.tc_2025[P.wilayah==k],weights=w[P.wilayah==k]); print('Jawa tanpa Jabar+Banten',np.average(P.tc_2025[(P.wilayah=='Jawa')&~jb],weights=w[(P.wilayah=='Jawa')&~jb]),'Jawa clip100',np.average(P.tc_2025.clip(upper=100)[P.wilayah=='Jawa'],weights=w[P.wilayah=='Jawa']))
    print('beda papua vs luar jawa median',P.groupby('wilayah').tc_2025.median().to_dict())
    S=pd.read_csv('analysis/data/processed/tb_faktor_risiko_nasional.csv');print(S.to_string())
def b3():
    import os; os.environ['TMPDIR']='.'
    import sys,copy; sys.path.insert(0,'TB-Catch/rancangan')
    import numpy as np,analisis as A
    m,JT=A.m,A.JT
    pop=JT.penduduk_ribu_2024.values; prop=880*pop/pop.sum(); cap=JT.batas_hari_tcm.to_numpy(); kw=dict(equity_min_days_lagging=35,max_days_per_kab=140,tcm_cap_days=cap)
    P=m.build_strata_pools(JT,True); a=m.solve_milp_allocation(JT,P,**kw); base=m.eval_fixed_days(JT,P,prop)
    print('poster',a['total_cases'],base[1],'ev MILP lewat eval',m.eval_fixed_days(JT,P,a['days'])[1])
    ada=(JT.hilang_terkoreksi>0).values; h=JT.hilang_terkoreksi.values
    def r(d): return m.eval_fixed_days(JT,P,d)[1]
    p1=np.where(ada,pop,0); p1=880*p1/p1.sum(); p2=880*h/h.sum(); top=np.zeros(35); 
    print('pembanding lain: penduduk hanya kab bercelah',r(p1),'| sebanding kasus hilang',r(np.minimum(p2,140)),p2.max())
    o=np.argsort(-h/pop); s=880; d=np.zeros(35)
    for i in o: d[i]=min(140,cap[i],s); s-=d[i]
    print('aturan sederhana: urut celah per penduduk, isi 140 hari',r(d),{JT.kab_norm[i]:d[i] for i in o if d[i]}); 
    print('rasio poster vs pembanding wajar',a['total_cases']/r(np.minimum(p2,140)),a['total_cases']/r(d))
    print('per hari unit 150 org: temuan/1000 orang optimal',a['total_cases']/132,'prop',base[1]/132)
    ob=[sum(a['strata_people'][:,g]) for g in range(4)]; print('bauran',np.round(ob))
    # yield tak bergantung TC (skala seragam)
    def pools(ex,cm=1.0):
        P=m.build_strata_pools(JT,True)
        for k in range(35):
            s0=.15 if h[k]<=0 else float(np.clip((h[k]/(pop[k]*1000)/np.mean((h/(pop*1000))[h>0]))**.75,.3,2.2))
            s1=.15 if h[k]<=0 else float(np.clip((h[k]/(pop[k]*1000)/np.mean((h/(pop*1000))[h>0]))**ex,.3,2.2)); s1=s1 if ex else 1.
            for g in range(4): P[k][g]['yield_per_orang']=min(.055,m.RISK_STRATA[g]['prev_dasar']*s1)*m.CASCADE_CAPTURE
        return P
    for ex in (0,.25,.5,.75,1): 
        Q=pools(ex); x=m.solve_milp_allocation(JT,Q,**kw)['total_cases']; b=m.eval_fixed_days(JT,Q,prop)[1]; print('eksponen skala',ex,'optimal baru/prop',round(x/b,2),'| jadwal poster di dunia ini / prop',round(m.eval_fixed_days(JT,Q,a['days'])[1]/b,2))
    # kasus hilang = hanya yang belum terdiagnosis; sebagian celah sebenarnya tak dilaporkan
    g=np.random.default_rng(3); rr=[]
    for _ in range(400):
        J=JT.copy(); sh=np.clip(g.beta(2.5,2.5,35),0.05,.95); est=J.estimasi_kasus*np.exp(g.normal(0,.2,35)); J['hilang_terkoreksi']=np.maximum(0,est-J.penemuan_terkoreksi)*sh
        Q=m.build_strata_pools(J,True); rr.append(m.eval_fixed_days(J,Q,a['days'])[1]/m.eval_fixed_days(J,Q,prop)[1])
    print('ketidakpastian estimasi kasus 20% + porsi celah yg benar-benar belum terdiagnosis: rasio',np.percentile(rr,[2.5,25,50,75,97.5]).round(2),'P(<=1)',np.mean(np.array(rr)<=1),'P(<1.5)',np.mean(np.array(rr)<1.5))
    # biaya semarang yield
    print('yield Semarang 1% umum: biaya/temuan juta',19200/(132000*.01),'biaya/orang rb',19200e3/132000)
{'1':b1,'2':b2,'3':b3}[bagian]()
