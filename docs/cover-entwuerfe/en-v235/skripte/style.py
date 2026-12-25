import numpy as np,cv2,sys,pickle,os
from core import *
cv2.setNumThreads(1)
NT=24; NA=24
# depth px, k (convergence per px from center), wo outline width px ; auto-fitted when None
def smooth_field(f): return cv2.GaussianBlur(f,(0,0),U*.6)
def normals(sd):
    s=cv2.GaussianBlur(sd,(0,0),U*.9); gx=cv2.Sobel(s,5,1,0); gy=cv2.Sobel(s,5,0,1); return np.arctan2(-gy,-gx) # outward
class Lut:
    """mean colour over coords (list of index arrays float), with wrap on last axis = angle"""
    def __init__(s,shape,sig,wrap=True): s.sh=shape; s.sig=sig; s.wrap=wrap
    def fit(s,co,col,w=None):
        idx=[np.clip(np.round(c).astype(int),0,n-1) if not(s.wrap and i==len(s.sh)-1) else np.round(c).astype(int)%n for i,(c,n) in enumerate(zip(co,s.sh))]
        fl=np.ravel_multi_index(idx,s.sh); N=np.prod(s.sh); w=np.ones(len(fl)) if w is None else w
        cnt=np.bincount(fl,w,minlength=N).reshape(s.sh); T=[]
        mode=['nearest']*(len(s.sh)-1)+(['wrap'] if s.wrap else ['nearest'])
        den=nd.gaussian_filter(cnt,s.sig,mode=mode); den2=nd.gaussian_filter(cnt,[q*4+1 for q in s.sig],mode=mode)
        for c in range(col.shape[1]):
            a=np.bincount(fl,w*col[:,c],minlength=N).reshape(s.sh)
            n1=nd.gaussian_filter(a,s.sig,mode=mode); n2=nd.gaussian_filter(a,[q*4+1 for q in s.sig],mode=mode)
            g=col[:,c].mean(); m2=(n2+1e-3*g)/(den2+1e-3); T.append((n1+1.0*m2)/(den+1.0))
        s.T=T; return s
    def __call__(s,co):
        co=[np.asarray(c,np.float32) for c in co]; T=s.T
        if s.wrap:
            T=[np.concatenate([t,t[...,:1]],-1) for t in T]; co[-1]=co[-1]%s.sh[-1]
        co=[np.clip(c,0,n-1+(1 if s.wrap and i==len(s.sh)-1 else 0)) for i,(c,n) in enumerate(zip(co,s.sh))]
        return np.stack([nd.map_coordinates(t,co,order=1,mode='nearest') for t in T],-1)
ang=lambda th:(th%(2*np.pi))/(2*np.pi)*NA
def roi(face,pad=46):
    ys,xs=np.where(face[::4,::4]); y0,y1=max(0,ys.min()*4-pad*U),min(face.shape[0],ys.max()*4+pad*U); x0,x1=max(0,xs.min()*4-pad*U),min(face.shape[1],xs.max()*4+pad*U)
    return (y0//U*U,-(-y1//U)*U,x0//U*U,-(-x1//U)*U)
def side(S,cx,depth,k,ox,xg):
    """returns t(0..1, 9=none) for extruded region of silhouette S; steps"""
    n=max(8,int(depth*U/2)); H,W=S.shape; t=np.full(S.shape,9.,np.float32); t[S]=0; s8=S.astype(np.uint8)
    for i in range(1,n+1):
        a=i/n; sc=1-k*a # x' = cx+(x-cx)*sc + ox*a
        M=np.float32([[sc,0,cx*(1-sc)+ox*a],[0,1,depth*U*a]])
        m=cv2.warpAffine(s8,M,(W,H),flags=cv2.INTER_NEAREST)>0
        t[m&(t>1)]=a
    return t
def offs(t,cx,depth,k,xg): # source x for point at t
    return None
def side_theta(t,S,cx,depth,k,ox,th,xg,yg):
    a=np.where(t<=1,t,0); sc=1-k*a; xs=(xg-cx*(1-sc)-ox*a)/sc; ys=yg-depth*U*a
    c=cv2.remap(np.cos(th).astype(np.float32),xs.astype(np.float32),ys.astype(np.float32),1); s=cv2.remap(np.sin(th).astype(np.float32),xs.astype(np.float32),ys.astype(np.float32),1)
    return np.arctan2(s,c)
class Row: pass
def prep(face,P,geo,x0,y0):
    """all geometric fields for a row face mask (roi)"""
    r=Row(); r.face=face; sd=sdf(face); r.d=sd/U; r.th=normals(sd)
    H,W=face.shape; xg,yg=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32)); r.xg,r.yg=xg,yg
    r.S=r.d>-P['wo'] if P['wo'] else face
    sS=sdf(r.S); thS=normals(sS); cx=P.get('cx',360)*U-x0
    r.t=side(r.S,cx,P['dep'],P['k'],P.get('ox',0)*U,xg); r.ts=side_theta(r.t,r.S,cx,P['dep'],P['k'],P.get('ox',0)*U,thS,xg,yg)
    E=r.t<=1; r.E=E; sE=sdf(E); r.de=-sE/U; r.te=normals(sE)
    X=(xg+x0)/U; Y=(yg+y0)/U; r.v=np.clip((Y-np.polyval(geo['T'],X))/(np.polyval(geo['B'],X)-np.polyval(geo['T'],X)),-.1,1.1)
    r.X=(X-geo['x0'])/(geo['x1']-geo['x0'])
    return r
DF=14;DS=22
fco=lambda r,m:[ (r.v[m]+.1)/1.2*59, np.minimum(r.d[m],DF)*2 ]
def learn(k,P,verbose=0):
    img=load(k).astype(np.float32); bg=P['bg'].astype(np.float32)
    big=np.clip(cv2.resize(img,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC),0,255); bgb=cv2.resize(bg,None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR)
    st=[]; rows=letters(k); G=geom(k); prev=None
    for ri,r in enumerate(rows):
        y0,y1,x0,x1=roi(r['mask']); face=r['mask'][y0:y1,x0:x1]; p=dict(P,**P.get('r%d'%ri,{}))
        q=prep(face,p,G[ri],x0,y0); I=big[y0:y1,x0:x1]; Bk=bgb[y0:y1,x0:x1]
        occ=np.zeros_like(face)
        for rj,o in enumerate(rows):
            if rj!=ri:
                om=o['mask'][y0:y1,x0:x1]; po=dict(P,**P.get('r%d'%rj,{}))
                occ|=sdf(om)>-U*(po['wo']+ (6 if rj>ri else po['dep']+8))
        dash=P['dash'][y0//U:y1//U,x0//U:x1//U]; dash=cv2.resize(dash.astype(np.uint8),(face.shape[1],face.shape[0]),interpolation=0)>0
        occ|=dash
        sub=np.zeros_like(face); sub[::2,::2]=1
        s={'P':p}
        f=q.face&sub&~occ
        s['base']=Lut((60,),(.6 if p['wo']==7.5 else 2.2,),False).fit([(q.v[f&(q.d>7)]+.1)/1.2*59],I[f&(q.d>7)])
        def fb(m): return s['base']([(q.v[m]+.1)/1.2*59])
        s['rim']=Lut((4,DF*2+1,NA),(.6,.5,1.0)).fit([q.v[f]*3,np.minimum(q.d[f],DF)*2,ang(q.th[f])],I[f]-fb(f))
        res=I[f]-fb(f)-s['rim']([q.v[f]*3,np.minimum(q.d[f],DF)*2,ang(q.th[f])])
        s['fx']=Lut((24,),(1.6,),False).fit([q.X[f]*23],res)
        e=0
        if p['wo']:
            o=q.S&~q.face&sub&~occ
            s['ol']=Lut((int(p['wo']*2)+2,NA),(.45,1.0)).fit([-q.d[o]*2,ang(q.th[o])],I[o])
        m=q.E&~q.S&sub&~occ
        L=[q.v[m]*0+q.X[m]*5,q.t[m]*(NT-1),ang(q.ts[m])]
        s['side']=Lut((6,NT,NA),(.9,.7,.9)).fit(L,I[m]); e+=float(np.abs(I[m]-s['side'](L)).mean())
        # outside: ratio to bg
        w=~q.E&(q.de<DS)&sub&~occ
        L=[q.X[w]*3,q.de[w]*2,ang(q.te[w])]
        rat=np.clip((I[w]+6)/(Bk[w]+6),0,P.get('cap',2.2))
        s['out']=Lut((4,DS*2+1,NA),(.7,.6,1.3)).fit(L,rat,(Bk[w].mean(1)+10)/60)
        s['err']=e; s['ov']=float(np.abs(I[w][q.de[w]<4]-0).mean())
        st.append(s)
    return st
def render_row(canvas,face,s,geo,y0,x0):
    """canvas: float upsampled full image (modified)"""
    H,W=face.shape; P=s['P']; q=prep(face,P,geo,x0,y0); C_=canvas[y0:y0+H,x0:x0+W]; out=C_.copy()
    w=~q.E&(q.de<DS); fade=np.clip((DS-q.de[w])/8,0,1)[:,None]
    rat=s['out']([q.X[w]*3,q.de[w]*2,ang(q.te[w])]); rat=1+(rat-1)*fade; RR=np.ones(out.shape,np.float32); RR[w]=rat; wm=(~q.E).astype(np.float32); s2=2.2*U
    nb=cv2.GaussianBlur(RR*wm[...,None],(0,0),s2)/np.maximum(cv2.GaussianBlur(wm,(0,0),s2),1e-3)[...,None]; mx=np.clip((q.de-1)/4,0,1)[...,None]
    RR=RR*(1-mx)+nb*mx; out[w]=(C_[w]+6)*RR[w]-6
    m=q.E&~q.S; out[m]=s['side']([q.X[m]*5,q.t[m]*(NT-1),ang(q.ts[m])])
    if P['wo']:
        o=q.S&~q.face; out[o]=s['ol']([-q.d[o]*2,ang(q.th[o])])
    f=q.face; out[f]=s['base']([(q.v[f]+.1)/1.2*59])+s['rim']([q.v[f]*3,np.minimum(q.d[f],DF)*2,ang(q.th[f])])*np.clip((DF-q.d[f])/7,0,1)[:,None]+s['fx']([q.X[f]*23])
    canvas[y0:y0+H,x0:x0+W]=np.clip(out,0,255); return q
