import sys,numpy as np; from hub import *
D='../hubmap_dl/3d-vh-m-'; L=load(D+'lung.glb'); T=load(D+'trachea.glb'); B=load(D+'main-bronchus.glb')
lobes={}
for n,(v,f,p) in L.items():
    if 'lobe' in p and 'hronch' not in n and p.startswith('VH_M_lungs'): lobes.setdefault(p,[]).append((v,f))
tot=0;vols={}
for p,ms in lobes.items():
    V,F=weld(*merge(ms),tol=2e-5); vols[p]=vol(V,F)*1e6; print(p,len(ms),'patch',len(V),'v',len(F),'t edge terbuka/nonmanifold',bnd(F),'vol %.0f mL'%vols[p],'cm',np.round(np.ptp(V,0)*100,1))
R=sum(v for k,v in vols.items() if '_R_' in k); Lf=sum(v for k,v in vols.items() if '_L_' in k); print('vol R %.0f L %.0f R share %.2f'%(R,Lf,R/(R+Lf)))
def axis(V):
    c=V.mean(0); u,s,vt=np.linalg.svd(V-c,full_matrices=False); a=vt[0]; a=a if a[1]<0 else -a; t=(V-c)@a; return c,a,np.ptp(t)
tc,ta,_=axis(T['VH_M_tracheal_cartilage'][0]); V=T['VH_M_tracheal_cartilage'][0]
print('trakea panjang kartilago cm %.1f'%(np.ptp(V@ta)*100)); s=V[np.abs((V-tc)@ta)<.004]; print('diameter luar kartilago LR/AP mm',np.ptp(s,0)*1000)
for sd in 'left','right':
    V=B[f'VH_M_{sd}_main_bronchus'][0]; c,a,l=axis(V)
    ang=lambda a,b:np.degrees(np.arccos(abs(a@b)))
    fr=lambda a:a[:2]/np.linalg.norm(a[:2])
    print(sd,'panjang PCA mm %.0f'%(l*1000),'sudut 3D %.0f'%ang(a,ta),'sudut koronal thd trakea %.0f'%ang(fr(a),fr(ta)),a.round(2))
