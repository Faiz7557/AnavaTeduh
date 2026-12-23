import json,struct,numpy as np
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def load(f):
    b=open(f,'rb').read(); n=struct.unpack_from('<I',b,12)[0]; j=json.loads(b[20:20+n]); o=20+n+8
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; d=np.dtype(CT[a['componentType']]); c=NC[a['type']]
        off=o+v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0)
        if st and st!=d.itemsize*c: return np.stack([np.frombuffer(b,d,c,off+k*st) for k in range(a['count'])])
        return np.frombuffer(b,d,a['count']*c,off).reshape(-1,c)
    r={}; par={c:i for i,x in enumerate(j['nodes']) for c in x.get('children',[])}
    for i,x in enumerate(j['nodes']):
        if 'mesh' not in x: continue
        V=[];F=[];k=0
        for p in j['meshes'][x['mesh']]['primitives']:
            v=acc(p['attributes']['POSITION']).astype(float); V.append(v); F.append(acc(p['indices']).reshape(-1,3).astype(int)+k); k+=len(v)
        r[x['name']]=(np.vstack(V),np.vstack(F),j['nodes'][par[i]]['name'] if i in par else '')
    return r
def weld(V,F,tol=1e-5):
    _,i,inv=np.unique(np.round(V/tol).astype(np.int64),axis=0,return_index=True,return_inverse=True); inv=inv.ravel()
    F=inv[F]; F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]; return V[i],F
def merge(ms):
    V=[];F=[];k=0
    for v,f in ms: V.append(v);F.append(f+k);k+=len(v)
    return np.vstack(V),np.vstack(F)
def vol(V,F): a,b,c=V[F[:,0]],V[F[:,1]],V[F[:,2]]; return np.einsum('ij,ij->i',a,np.cross(b,c)).sum()/6
def bnd(F):
    e=np.sort(np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); _,c=np.unique(e,axis=0,return_counts=True); return (c==1).sum(),(c>2).sum()
