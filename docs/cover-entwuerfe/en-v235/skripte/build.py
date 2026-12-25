import sys; from style import *; from plate import dashmask; from bgfill import laplace; from params import P_
from PIL import Image
def rnd(m,r,c=10):
    m=np.pad(m,80).astype(np.uint8); e=lambda q:cv2.getStructuringElement(2,(2*q+1,2*q+1))
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,e(r)); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,e(c)); return m[80:-80,80:-80]>0
def poly(p,w):
    m=np.zeros((H0,w),np.uint8); cv2.fillPoly(m,[np.round(np.array(p)*16).astype(np.int32)],1,cv2.LINE_8,4); return m>0
def mkV(s,w):
    H=H0; c=w/2; a=s*1.1; b=s*1.12; return norm(rnd(poly([(0,0),(a,0),(c,H*.60),(w-a,0),(w,0),(c+b/2,H),(c-b/2,H)],w),int(s*.27)))
def mkY(s,w):
    H=H0; c=w/2; a=s*1.12; b=s*1.0; return norm(rnd(poly([(0,0),(a,0),(c,H*.36),(w-a,0),(w,0),(c+b/2,H*.64),(c+b/2,H),(c-b/2,H),(c-b/2,H*.64)],w),int(s*.27)))
def dot(s):
    w=int(s*.98); m=np.zeros((H0,w),bool); d=np.zeros((w,w),np.uint8); d[:]=1; m[H0-w:]=rnd(d>0,int(w*.36)); return m
def med(k,ri): return float(np.median([stem(glyph(k,ri,i)) for i,l in enumerate(letters(k)[ri]['letters']) if l['ch'] in 'EHFNLRDTIBP'] or [stem(glyph(k,ri,i)) for i in range(len(letters(k)[ri]['letters']))]))
def wfac(src,dst):
    """width factor from src rows to dst row"""
    A={}
    for l in letters(src[0])[src[1]]['letters']: pass
    W=lambda k,ri:{l['ch']:glyph(k,ri,i).shape[1] for i,l in enumerate(letters(k)[ri]['letters'])}
    a,b=W(*src),W(*dst); c=[b[x]/a[x] for x in a if x in b and x not in 'I?']
    return float(np.median(c)) if c else None
def smooth(g,s=6.5):
    p=cv2.GaussianBlur(np.pad(g,60).astype(np.float32),(0,0),s)>.5
    return norm(p>0)
def get(tok,dst):
    if tok=='.': return dot(med(*dst))
    if tok[0]=='?': return smooth(carve(_get(tok,dst)),6.5)
    return smooth(_get(tok,dst),6.5)
def carve(g):
    g=g.copy(); g[int(.695*H0):int(.765*H0)]=0; return g
def _get(tok,dst):
    """tok: 'E' own row, or ('E',k,row,idx) ; dst=(k,row)"""
    ds=med(*dst)
    if isinstance(tok,str):
        if tok=='V': return mkV(ds,int(150*ds/52))
        if tok=='Y': return mkY(ds,int(182*ds/70))
        if tok=='.': return dot(ds)
        k,ri=dst; idx=[i for i,l in enumerate(letters(k)[ri]['letters']) if l['ch']==tok[0]]; return glyph(k,ri,idx[int(tok[1]) if len(tok)>1 else 0])
    ch,k,ri,i=tok[:4]; g=glyph(k,ri,i); assert letters(k)[ri]['letters'][i]['ch']==ch,(tok,letters(k)[ri]['s'])
    if ch=='I': return norm(cv2.resize(g.astype(np.uint8),(int(g.shape[1]*ds/stem(g)),H0),interpolation=0)>0)
    f=tok[4] if len(tok)>4 else (wfac((k,ri),dst) or 1.)
    g=norm(cv2.resize(g.astype(np.float32),(int(g.shape[1]*f),H0),interpolation=cv2.INTER_AREA)>.5)
    return weight(g,ds-stem(g)) if ch!='S' else weight(g,(ds-stem(g))*.8)
def prof(g):
    q=cv2.dilate(g.astype(np.uint8),np.ones((51,1)))>0; w=g.shape[1]
    L=np.where(q.any(1),q.argmax(1),w); R=np.where(q.any(1),q[:,::-1].argmax(1),w); return L,R
def pack(gs,gap):
    x=0; pos=[]; prev=None; sp=0
    for g in gs:
        if g is None: sp=1; continue
        if prev is not None:
            _,R=prof(prev); L,_=prof(g); mn=(R+L).min(); kern=min(mn,30*Q)
            x+=prev.shape[1]+gap*Q-kern+(sp if sp!=1 else SPACE*Q)
        pos.append((g,int(x))); prev=g; sp=0
    W=int(x+prev.shape[1]); m=np.zeros((H0,W),bool)
    for g,x in pos: m[:,x:x+g.shape[1]]|=g
    return m
def warp(flat,geo):
    X0,X1=geo['x0'],geo['x1']; Hh,Wd=965*U,720*U
    f=sdf(np.pad(flat,PADG)).astype(np.float32); y0,y1=560,960
    hh=lambda x:np.polyval(geo['B'],x)-np.polyval(geo['T'],x); X0+=max(0,-np.polyval(geo['SL'],X0))*hh(X0)/2; X1-=max(0,np.polyval(geo['SL'],X1))*hh(X1)/2
    X,Y=np.meshgrid((np.arange(Wd)+.5)/U,(np.arange(y0*U,y1*U)+.5)/U); xb=X.copy(); T,B=np.poly1d(geo['T']),np.poly1d(geo['B'])
    for _ in range(6): xb=X-np.polyval(geo['SL'],np.clip(xb,X0,X1))*(Y-(T(xb)+B(xb))/2)
    # shear at the ends must stay inside extents
    v=(Y-T(xb))/(B(xb)-T(xb)); u=(xb-X0)/(X1-X0)*flat.shape[1]
    s=cv2.remap(f,(u+PADG).astype(np.float32),(v*H0+PADG).astype(np.float32),1,borderValue=-300)
    m=np.zeros((Hh,Wd),bool); m[y0*U:y1*U]=s>0; return m
def fitgeo(g,x0,x1,dT=0,dB=0,cxs=None,flat=1.0,sl=1.0):
    """new envelope: same curve shape, shift top/bottom"""
    n=dict(g); n['T']=g['T'].copy(); n['B']=g['B'].copy(); n['T'][-1]+=dT; n['B'][-1]+=dB; n['x0'],n['x1']=x0,x1; n['SL']=g['SL']*sl; return n
SPACE=80
from jobs import JOBS
def cached(k,P):
    import hashlib
    h=hashlib.md5(repr([(a,b) for a,b in sorted(P.items()) if a not in('bg','dash')]).encode()+P['bg'].astype(np.float32).tobytes()+P['dash'].tobytes()+open('style.py','rb').read()+open('core.py','rb').read()).hexdigest()[:10]
    p=f'cache/S{k}_{U}_{h}.pkl'
    if os.path.exists(p): return pickle.load(open(p,'rb'))
    st=learn(k,P)
    for s in st: s['P']={a:b for a,b in s['P'].items() if a not in('bg','dash')}
    pickle.dump(st,open(p,'wb')); return st
def objmask(k):
    a=load(k).astype(int); O=np.zeros((965,720),bool)
    for (x0,y0,x1,y1),f in OBJ.get(k,[]): 
        c=a[y0:y1,x0:x1]; m=f(c[...,0],c[...,1],c[...,2]).astype(np.uint8); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5))); m=cv2.dilate(m,np.ones((3,3))); O[y0:y1,x0:x1]|=m>0
    return O
from jobs import OBJ
def make(k,dbg=False):
    J=JOBS[k]; img=load(k).astype(np.float32); O=objmask(k)
    d,info=dashmask(k); dd=cv2.dilate(d.astype(np.uint8),cv2.getStructuringElement(2,(19,19)))>0
    # old text area
    u=np.zeros((965,720),np.uint8)
    for R in letters(k): u|=(cv2.resize(R['mask'].astype(np.uint8)*255,(720,965),interpolation=cv2.INTER_AREA)>20).astype(np.uint8)
    e=cv2.dilate(u,cv2.getStructuringElement(2,(27,27))); e|=cv2.warpAffine(e,np.float32([[1,0,0],[0,1,22]]),(720,965)); e=e>0
    O&=~(cv2.dilate(u,np.ones((J.get('ou',7),)*2))>0)
    fr=np.zeros_like(e); fr[:,:J.get('fr',14)]=fr[:,720-J.get('fr',14):]=1; e&=~fr
    if 'poly' in J:
        pm=np.zeros((965,720),np.uint8); cv2.fillPoly(pm,[np.array(J['poly'])],1); e&=~((pm>0)&(cv2.dilate(u,np.ones((7,7)))==0))
    fill=J.get('fill',laplace)
    full=fill(img,e|dd|O|(fr if k==8 else False)); 
    if 'poly' in J:
        pm=np.zeros((965,720),np.uint8); cv2.fillPoly(pm,[np.array(J['poly'])],1); full=np.where((pm>0)[...,None],laplace(img,(e|dd)&(pm>0)|(pm==0)),full)
    if 'plank' in J:
        yr,ya,yb=J['plank']; c=img[ya:yb].mean((0,2)); c=c/cv2.GaussianBlur(c[None],(0,0),14)[0]; ram=np.clip((np.arange(965)-yr)/12,0,1)[:,None]
        full=full*(1+(c[None]-1)*ram)[...,None]
    plate_=img.copy(); fe=cv2.GaussianBlur((e&~dd).astype(np.float32),(0,0),1.2)[...,None]*(e|0)[...,None]; plate_=np.where(e[...,None],full,img)
    keepd=dd&~e if J.get('dash') is None else np.zeros_like(dd)
    if J.get('dash') is not None: plate_[dd]=full[dd]
    else: plate_[dd]=img[dd] if J.get('dashkeep',1) else full[dd]
    plate_[O]=img[O]
    rng=np.random.default_rng(1); n=cv2.GaussianBlur(rng.normal(0,1,(965,720)).astype(np.float32),(0,0),.8)[...,None]; plate_[e]=(plate_+n*2.2)[e]
    # moved dashes
    if J.get('dash'):
        edge=np.clip((np.minimum(np.arange(720),719-np.arange(720))-2)/8,0,1); al=np.clip((img-full)[...,1]/70-.12,0,1)*edge*(cv2.GaussianBlur(dd.astype(np.float32),(0,0),2)*dd)
        dz=dd.copy(); dz[J.get('dashmax',965):]=0; lab,n=nd.label(dz); 
        for i,s in enumerate(nd.find_objects(lab),1):
            cx=(s[1].start+s[1].stop)/2; cy=(s[0].start+s[0].stop)/2; mv=J['dash'](cx,cy)
            if mv is None: continue
            dx,dy=mv; M=np.float32([[1,0,dx],[0,1,dy]]); m=(lab==i)
            A=cv2.warpAffine((al*m).astype(np.float32),M,(720,965)); I=cv2.warpAffine(img,M,(720,965)); plate_=plate_*(1-A[...,None])+I*A[...,None]
    P=dict(bg=full,dash=dd|O,wo=0,dep=18,k=.03); P.update(P_[k]); st=cached(k,P); G=geom(k)
    can=cv2.resize(plate_,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC); 
    NE=np.zeros((965,720),bool)
    for ri,row in enumerate(J['rows']):
        global SPACE; SPACE=row.get('sp',80); dst=(k,row.get('style',ri)); gs=[None if t==' ' else get(t,row.get('gl',dst)) for t in row['t']]
        flat=pack(gs,row.get('gap',16)); geo=fitgeo(G[ri],*row['x'],*row.get('d',(0,0)),sl=row.get('sl',1.)); face=warp(flat,geo)
        h=np.polyval(geo['B'],360)-np.polyval(geo['T'],360); 
        if dbg: print(k,ri,'stretch %.2f'%((row['x'][1]-row['x'][0])/(flat.shape[1]*h/H0)),flat.shape)
        y0,y1,x0,x1=roi(face); q=render_row(can,face[y0:y1,x0:x1],st[ri],geo,y0,x0)
    out=cv2.resize(can,(720,965),interpolation=cv2.INTER_AREA)
    if J.get('ontop'): Os=cv2.GaussianBlur(O.astype(np.float32),(0,0),.8)[...,None]*O[...,None]; out=out*(1-Os)+img*Os
    # untouched area stays bit-identical to the original
    from small import SM
    if k in SM: out=SM[k](out)
    return np.clip(out,0,255).astype(np.uint8)
if __name__=='__main__':
    k=int(sys.argv[1])
    o=make(k,True); Image.fromarray(o).save(f'out/en{k}.png'); a=load(k)
    Image.fromarray(np.hstack([a,o])[560:]).save(f'out/ab{k}.png')
