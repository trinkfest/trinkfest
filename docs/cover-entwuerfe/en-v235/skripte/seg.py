import numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
U=6
def load(k): return np.array(Image.open(f'de/{k}.webp').convert('RGB'))
def up(a): return np.clip(cv2.resize(a.astype(np.float32),None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC),0,255)
r=lambda a:a[...,0]; g=lambda a:a[...,1]; b=lambda a:a[...,2]
# signed "faceness" >0 inside
F={
1:((20,720,700,890),lambda a:g(a)-125),
2:((10,735,712,900),lambda a:np.minimum(g(a)-115,(g(a)-r(a)-15)*1.0+np.maximum(0,(g(a)-215)*3))),
3:((40,660,690,880),lambda a:np.minimum(r(a)-190,300)),
4:((50,595,680,905),lambda a:np.minimum(g(a)-72,(r(a)-205)*2)),
8:((10,725,712,885),lambda a:g(a)-98),
9:((25,645,690,885),lambda a:np.minimum(b(a)-120,(b(a)-g(a))-62)),
10:((85,610,640,905),lambda a:g(a)-120),
11:((70,650,650,905),lambda a:np.minimum(r(a)-165,r(a)-g(a)-85)),
12:((30,650,690,900),lambda a:np.minimum(g(a)-160,b(a)-160)),
13:((20,670,700,925),lambda a:g(a)-118),
16:((80,705,660,905),lambda a:np.minimum(r(a)-160,r(a)-g(a)-80)),
19:((60,600,680,920),lambda a:g(a)-118),
20:((20,660,700,920),lambda a:g(a)-118),
0:((30,690,700,890),lambda a:np.minimum(g(a)-150,b(a)-150)),
}
def comps(k,minh=45):
    (x0,y0,x1,y1),f=F[k]
    a=up(load(k)[y0:y1,x0:x1]); s=f(a); s=cv2.GaussianBlur(s.astype(np.float32),(0,0),U*.35)
    m=s>0
    lab,n=nd.label(m); out=[]
    for i,sl in enumerate(nd.find_objects(lab),1):
        h=(sl[0].stop-sl[0].start)/U; w=(sl[1].stop-sl[1].start)/U
        c=lab[sl]==i
        if h<minh or c.sum()<(minh*12)*U*U: continue
        # fill tiny holes
        inv,ni=nd.label(~np.pad(c,1)); 
        sz=np.bincount(inv.ravel())
        for j in range(1,ni+1):
            if sz[j]<30*U*U: c|=(inv==j)[1:-1,1:-1]
        out.append((x0+sl[1].start/U,y0+sl[0].start/U,w,h,c))
    return out,m
if __name__=='__main__':
    import sys
    rows=[]
    for k in F:
        o,m=comps(k); 
        v=np.zeros(m.shape+(3,),np.uint8); v[m]=(70,70,70)
        (x0,y0,_,_)=F[k][0]
        for i,(x,y,w,h,c) in enumerate(o):
            yy,xx=int(round((y-y0)*U)),int(round((x-x0)*U)); s=v[yy:yy+c.shape[0],xx:xx+c.shape[1]]; s[c]=[(255,120,120),(120,255,120),(120,160,255),(255,255,120)][i%4]
            cv2.putText(v,str(i),(xx+20,yy+90),0,3,(0,0,0),10)
        v=cv2.resize(v,(560,int(v.shape[0]*560/v.shape[1])),interpolation=cv2.INTER_AREA); cv2.putText(v,'c%d'%k,(2,14),0,.5,(255,255,255),1); rows.append(v); print(k,len(o),[(round(x),round(y),round(w),round(h)) for x,y,w,h,_ in o])
    cols=[[],[],[]]
    for i,v in enumerate(rows): cols[i%3].append(v)
    cc=[np.vstack(c) for c in cols]; H=max(c.shape[0] for c in cc)
    Image.fromarray(np.hstack([np.pad(c,((0,H-c.shape[0]),(0,6),(0,0))) for c in cc])).save('seg.png')
