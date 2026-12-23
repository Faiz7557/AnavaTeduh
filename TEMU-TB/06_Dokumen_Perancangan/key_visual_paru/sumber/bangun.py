import json,struct,numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter,map_coordinates
from hub import *
D='../hubmap_dl/3d-vh-m-'; L=load(D+'lung.glb');T=load(D+'trachea.glb');B=load(D+'main-bronchus.glb');A=load(D+'blood-vasculature.glb')
def loop(V,F):
    n=len(V); e=np.sort(np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); opp=np.concatenate([F[:,2],F[:,0],F[:,1]])
    E,inv,c=np.unique(e,axis=0,return_inverse=True,return_counts=True); inv=inv.ravel()
    so=np.zeros((len(E),3)); np.add.at(so,inv,V[opp]); mid=(V[E[:,0]]+V[E[:,1]])/2
    P=np.where((c==2)[:,None],.75*mid+so/8,mid)
    nb=np.zeros((n,3));k=np.zeros(n)
    for a,b in((0,1),(1,0)): np.add.at(nb,E[:,a],V[E[:,b]]); np.add.at(k,E[:,a],1)
    k=np.maximum(k,3); be=(5/8-(3/8+np.cos(2*np.pi/k)/4)**2)/k; Q=V*(1-k*be)[:,None]+nb*be[:,None]
    bv=np.unique(E[c!=2]); Q[bv]=V[bv]
    m=len(F); ab,bc,ca=n+inv[:m],n+inv[m:2*m],n+inv[2*m:]
    return np.vstack([Q,P]),np.vstack([np.stack(x,1) for x in((F[:,0],ab,ca),(F[:,1],bc,ab),(F[:,2],ca,bc),(ab,bc,ca))])
def nrm(V,F):
    fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); N=np.zeros_like(V)
    for i in range(3): np.add.at(N,F[:,i],fn)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-20)
G={}
for n,(v,f,p) in L.items():
    if 'lobe' in p and p.startswith('VH_M_lungs'): G.setdefault(p.replace('VH_M_lungs_','lobe_').replace('_lobe',''),[]).append((v,f))
lob={}
for k,ms in G.items():
    V0,F0=weld(*merge(ms),tol=2e-5); V,F=loop(*loop(V0,F0)); dev=cKDTree(V).query(V0)[0]*1000
    print(k,len(V),'v',len(F),'t | vol %.0f -> %.0f mL | geser rata2 %.2f mm p99 %.2f maks %.2f'%(vol(V0,F0)*1e6,vol(V,F)*1e6,dev.mean(),np.percentile(dev,99),dev.max())); lob[k]=(V,F,nrm(V,F))
al=np.vstack([v for v,_,_ in lob.values()]); lo,hi=al.min(0)-.05,al.max(0)+.05; h=.002; dim=np.ceil((hi-lo)/h).astype(int)
occ=np.zeros(dim,bool); g=np.stack(np.meshgrid(*[np.arange(d) for d in dim],indexing='ij'),-1).reshape(-1,3)*h+lo
for V,F,N in lob.values():
    i=np.all((g>V.min(0)-h)&(g<V.max(0)+h),1); idx=np.where(i)[0]; _,q=cKDTree(V).query(g[idx],workers=-1)
    s=np.einsum('ij,ij->i',g[idx]-V[q],N[q])<0; occ.ravel()[idx[s]]=True
print('volume voxel %.0f mL'%(occ.sum()*h**3*1e6))
bl={r:gaussian_filter(occ.astype(np.float32),r/h*.6) for r in(.006,.014,.030)}
smp=lambda b,P:map_coordinates(b,((P-lo)/h).T,order=1,mode='constant')
out=[]
for k,(V,F,N) in lob.items():
    ao=1-np.clip(sum(w*smp(bl[r],V+N*r) for r,w in((.006,.35),(.014,.35),(.030,.3)))*1.7,0,1)
    th=np.clip(sum(smp(bl[r],V-N*r) for r in(.014,.030))/2*1.25-.15,0,1)
    d=np.min([cKDTree(o[0]).query(V,workers=-1)[0] for j,o in lob.items() if j!=k and j[5]==k[5]],0)
    fi=np.exp(-(d/.0028)**1.3)
    print(k,'ao %.2f..%.2f'%(ao.min(),ao.max()),'tebal p5 %.2f p95 %.2f'%tuple(np.percentile(th,[5,95])),'fisura>.5: %.0f%%'%(100*(fi>.5).mean()))
    out.append((k,V,F,N,np.stack([ao,th,fi],1)))
def add(name,ms):
    V,F=weld(*merge([(v,f) for v,f,_ in ms])); out.append((name,V,F,nrm(V,F),None))
add('trachea',[T['VH_M_trachea'],T['VH_M_carina']]); add('trachea_cartilage',[T['VH_M_tracheal_cartilage'],B['VH_M_cartilage_of_the_main_bronchus_L'],B['VH_M_cartilage_of_the_main_bronchus_R']])
add('main_bronchi',[B['VH_M_left_main_bronchus'],B['VH_M_right_main_bronchus']])
add('bronchi_lobar',[x for n,x in L.items() if x[2] in('VH_M_lobar_bronchi_R','VH_M_lobar_bronchus_L') or n in('VH_M_right_lower_lobar_bronchus','VH_M_left_lingular_bronchus')])
add('artery',[x for n,x in A.items() if 'pulmonary_artery' in n or 'pulmonary_trunk' in n]); add('vein',[x for n,x in A.items() if 'pulmonary_vein' in n])
C=(al.min(0)+al.max(0))/2; K=1.87/np.ptp(al,0)[1]
bn=bytearray();bv=[];ac=[];me=[];no=[]
def put(a,t,ty,tg,mm=False):
    while len(bn)%4: bn.append(0)
    bv.append(dict(buffer=0,byteOffset=len(bn),byteLength=a.nbytes,target=tg)); bn.extend(a.tobytes()); x=dict(bufferView=len(bv)-1,componentType=t,count=len(a) if ty!='SCALAR' else a.size,type=ty)
    if mm: x.update(min=a.min(0).tolist(),max=a.max(0).tolist())
    ac.append(x); return len(ac)-1
for n,V,F,N,c in out:
    at=dict(POSITION=put(((V-C)*K).astype('<f4'),5126,'VEC3',34962,True),NORMAL=put(N.astype('<f4'),5126,'VEC3',34962))
    if c is not None: at['COLOR_0']=put(c.astype('<f4'),5126,'VEC3',34962)
    me.append(dict(name=n,primitives=[dict(attributes=at,indices=put(F.astype('<u4').ravel(),5125,'SCALAR',34963))])); no.append(dict(name=n,mesh=len(me)-1))
while len(bn)%4: bn.append(0)
j=json.dumps(dict(asset=dict(version='2.0',copyright='HuBMAP HRA 3D Reference Organs v1.4, CC BY 4.0, modified'),scene=0,scenes=[dict(nodes=list(range(len(no))))],nodes=no,meshes=me,accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(bn))])).encode(); j+=b' '*(-len(j)%4)
open('kv.glb','wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(bn))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(bn),0x4E4942)+bn)
print('kv.glb %.1f MB, skala 1 unit = %.1f cm'%((28+len(j)+len(bn))/1e6,100/K))
