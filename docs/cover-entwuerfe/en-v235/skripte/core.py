import numpy as np,cv2,functools
from PIL import Image
from scipy import ndimage as nd
from seg import F
import os
U=int(os.environ.get('U',4)); H0=480; Q=H0/240
def load(k): return np.array(Image.open(f'de/{k}.webp').convert('RGB'))
def sdf(m): 
    m=m.astype(np.uint8); return (cv2.distanceTransform(m,2,0)-cv2.distanceTransform(1-m,2,0))
def upb(m,): return m
# rows: string, y-range of centroids, exclude boxes; ol = white outline
C={
1:dict(rows=[('BUSFAHREN',(770,830))]),
2:dict(rows=[('PFERDERENNEN',(780,830))]),
4:dict(rows=[('ASS',(640,690)),('ZIEHEN',(770,830))]),
8:dict(rows=[('SCHATZFRAGEN',(790,840))]),
9:dict(rows=[('WERWURDE',(700,745)),('EHER?',(800,850))],white=1),
10:dict(rows=[('EMOJI',(650,700)),('RATEN',(800,850))]),
11:dict(rows=[('ZUNGEN',(700,740)),('BRECHER',(820,860))],white=1),
12:dict(rows=[('SEKUNDEN',(690,730)),('SCHATZEN',(810,850))]),
13:dict(rows=[('DUELL',(730,800))]),
16:dict(rows=[('ZUFALL',(760,830))],white=1),
19:dict(rows=[('PASSTHE',(650,700)),('PHONE',(790,850))]),
20:dict(rows=[('WAHRHEITODER',(690,725)),('PFLICHT',(800,860))]),
0:dict(rows=[('CIRCLE',(760,820))]),
}
def field(k):
    """face field, full image, upsampled"""
    a=load(k); (x0,y0,x1,y1),f=F[k]
    if k==20:
        g0=f; f=lambda a:np.where((np.arange(a.shape[0])[:,None]/U+y0)<745,np.minimum(a[...,1]-150,a[...,2]-150),a[...,1]-118)
    if k==8: x0,x1=24,698
    p=a[y0:y1,x0:x1]; A=np.clip(cv2.resize(p.astype(np.float32),None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC),0,255)
    s=cv2.GaussianBlur(f(A).astype(np.float32),(0,0),U*.35)
    m=s>0
    if C[k].get('white'):
        thr={9:170,11:150,16:150}[k]
        w=cv2.GaussianBlur(A[...,1],(0,0),U*.3)<thr
        w=cv2.morphologyEx(w.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))>0
        lab,n=nd.label(w); seeds=cv2.erode(m.astype(np.uint8),np.ones((2*U+1,2*U+1)))>0
        cnt=np.bincount(lab[seeds],minlength=n+1); tot=np.bincount(lab.ravel(),minlength=n+1)
        keep=(cnt>tot*.25)&(tot<(150*170)*U*U)&(tot>60*U*U); keep[0]=False; m=keep[lab]
    full=np.zeros((965*U,720*U),bool); full[y0*U:y0*U+m.shape[0],x0*U:x0*U+m.shape[1]]=m
    return full
@functools.lru_cache(None)
def letters(k):
    import pickle,os
    p=f'cache/L{k}_{U}.pkl'
    if os.path.exists(p):
        R=pickle.load(open(p,'rb'))
        for r in R: r['mask']=np.unpackbits(r['mask']).reshape(965*U,720*U).astype(bool)
        return R
    R=_letters(k); Q=[dict(r,mask=np.packbits(r['mask'])) for r in R]; pickle.dump(Q,open(p,'wb')); return R
def _letters(k):
    m=field(k); lab,n=nd.label(m); obj=nd.find_objects(lab); L=[]
    for i,sl in enumerate(obj,1):
        h=(sl[0].stop-sl[0].start)/U; w=(sl[1].stop-sl[1].start)/U
        if h<6: continue
        c=lab[sl]==i
        if c.sum()<60*U*U: continue
        L.append(dict(x=sl[1].start/U,y=sl[0].start/U,w=w,h=h,sl=sl,i=i))
    rows=[]; used=np.zeros(n+1,bool)
    for s,(ya,yb) in C[k]['rows']:
        r=[l for l in L if ya<=l['y']+l['h']/2<=yb and l['h']>45]
        r.sort(key=lambda l:l['x']+l['w']/2)
        if len(r)!=len(s): print('!!',k,s,len(r),[(round(l['x']),round(l['y']),round(l['w']),round(l['h'])) for l in r])
        for l,ch in zip(r,s): l['ch']=ch; used[l['i']]=1
        # dots
        X0,X1=r[0]['x'],r[-1]['x']+r[-1]['w']; T=min(l['y'] for l in r); B=max(l['y']+l['h'] for l in r)
        dots=[l for l in L if 'ch' not in l and l['h']<40 and l['x']>X0+20 and l['x']+l['w']<X1-3 and T-28<l['y'] and l['y']+l['h']<B+4 and .5<l['w']/l['h']<2 and k in(8,9,12)]
        for l in dots: used[l['i']]=1
        rm=np.zeros_like(m)
        for l in r+dots:
            c=lab[l['sl']]==l['i']
            if k in(9,11): c=cv2.morphologyEx(np.pad(c,20).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(2*U+3,2*U+3)))[20:-20,20:-20]>0
            rm[l['sl']]|=c
        # fill pinholes
        inv,ni=nd.label(~rm[::1]); sz=np.bincount(inv.ravel()); small=sz<25*U*U; small[0]=False; rm|=small[inv]
        # smooth contour
        rm=cv2.GaussianBlur(rm.astype(np.float32),(0,0),U*(1.1 if k in(9,11,16) else .8))>.5
        rows.append(dict(letters=r,dots=dots,mask=rm,s=s))
    return rows
STEM=set('BDEFHIKLNPR')
@functools.lru_cache(None)
def geom(k):
    out=[]
    for r in letters(k):
        xs,tp,bt,sx,sv=[],[],[],[],[]
        for l in r['letters']:
            sl=l['sl']; c=r['mask'][sl]; h=c.shape[0]
            if l['ch']=='?': continue
            ya=np.where(c.any(1))[0]; t,b=ya[0],ya[-1]
            top=np.where(c[t:t+int(h*.06)])[1].mean(); bot=np.where(c[b-int(h*.06):b])[1].mean()
            tp.append((l['x']+top/U,l['y']+t/U)); bt.append((l['x']+bot/U,l['y']+b/U))
            if k==9 and l['ch']=='U': tp.pop()
            if l['ch'] in STEM:
                ys=np.arange(int(h*.2),int(h*.8)); le=c[ys].argmax(1); a,_=np.polyfit(ys,le,1); sx.append(l['x']+l['w']/2); sv.append(a); l['sl1']=a
        tp,bt=np.array(tp),np.array(bt)
        d=2 if len(tp)>=5 else (1 if len(tp)>2 else 0)
        T=np.polyfit(tp[:,0],tp[:,1],d); B=np.polyfit(bt[:,0],bt[:,1],d)
        if len(sx)>2: SL=np.polyfit(sx,sv,1)
        else: SL=np.array([0,np.mean(sv) if sv else 0.])
        x0=r['letters'][0]['x']; e=r['letters'][-1]; x1=e['x']+e['w']
        gaps=[]
        out.append(dict(T=T,B=B,SL=SL,x0=x0,x1=x1,h=float(np.mean(np.polyval(B,tp[:,0])-np.polyval(T,tp[:,0])))))
    return out
PADG=120
@functools.lru_cache(None)
def glyph(k,row,idx):
    """rectified glyph SDF, height H0 -> (field, width). coordinate: rows v*H0+PADG"""
    r=letters(k)[row]; g=geom(k)[row]; l=r['letters'][idx]
    lab,_=nd.label(r['mask']); sl=l['sl']; ids=np.bincount(lab[sl].ravel()); ids[0]=0; m=lab==ids.argmax()
    if l['ch']=='?':
        for d in r['dots']:
            if abs(d['x']+d['w']/2-l['x']-l['w']/2)<30 and d['y']>l['y']: m|=lab==np.bincount(lab[d['sl']].ravel())[1:].argmax()+1
    f=sdf(m)
    ys,xs=np.where(m); xc=(xs.min()+xs.max())/2/U; slope=l.get('sl1',np.polyval(g['SL'],xc))
    W=int(H0*2.2)
    uu,vv=np.meshgrid(np.arange(W)-W/2,np.arange(H0+2*PADG)-PADG)
    y0,y1=ys.min()/U,ys.max()/U
    xb=xc+uu*(y1-y0)/H0
    Tx=np.polyval(g['T'],xb)-np.polyval(g['T'],xc); Bx=np.polyval(g['B'],xb)-np.polyval(g['B'],xc)
    v=vv/H0
    Y=y0+(y1-y0)*v+(Tx*(1-v)+Bx*v); X=xb+slope*(Y-(y0+y1)/2)
    s=cv2.remap(f.astype(np.float32),(X*U).astype(np.float32),(Y*U).astype(np.float32),cv2.INTER_LINEAR,borderValue=-200)
    return norm(s>0)
def norm(m):
    """crop to bbox and rescale to height H0; returns bool mask (H0 x w)"""
    ys,xs=np.where(m); c=m[ys.min():ys.max()+1,xs.min():xs.max()+1].astype(np.float32)
    w=max(2,round(c.shape[1]*H0/c.shape[0]))
    c=cv2.resize(cv2.GaussianBlur(c,(0,0),1.2),(w,H0),interpolation=cv2.INTER_LINEAR); return c>.5
def stem(m):
    d=cv2.distanceTransform(np.pad(m,3).astype(np.uint8),2,0); loc=(d==cv2.dilate(d,np.ones((17,17))))&(d>16); return 2*float(np.median(d[loc])) if loc.any() else 2*float(d.max())
def weight(m,delta):
    if abs(delta)<1: return m
    return norm(sdf(np.pad(m,80))>-delta/2)
if __name__=='__main__':
    R=[]
    for k in C:
        for ri,r in enumerate(letters(k)):
            G=[glyph(k,ri,i) for i in range(len(r['s']))]
            row=np.hstack([np.pad(x,((6,6),(8,8))) for x in G]); st=[round(stem(x)) for x in G]
            g=geom(k)[ri]; print(k,r['s'],'h%.0f'%g['h'],'slope %.2f..%.2f'%(np.polyval(g['SL'],g['x0']),np.polyval(g['SL'],g['x1'])),'stem',int(np.median(st)),'w',[x.shape[1] for x in G])
            im=(row*255).astype(np.uint8); im=cv2.resize(im,(im.shape[1]*70//im.shape[0],70),interpolation=cv2.INTER_AREA); R.append(np.pad(im,((0,3),(0,1100-im.shape[1]))) if im.shape[1]<1100 else im[:,:1100])
    Image.fromarray(np.vstack(R)).save('glyphs.png')
