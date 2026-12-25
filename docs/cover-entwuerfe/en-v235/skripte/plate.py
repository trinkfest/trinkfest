import sys,numpy as np,cv2
from core import *; from bgfill import laplace
from PIL import Image
# dashes: yellow bars near title, detected by colour, outside of letters
def dashmask(k):
    a=load(k).astype(np.float32); r,g,b=a[...,0],a[...,1],a[...,2]
    m=((r>190)&(g>130)&(b<190)&(r-b>70)); f=np.zeros_like(m)
    for R in letters(k): f|=cv2.resize(R['mask'].astype(np.uint8),(720,965),interpolation=cv2.INTER_AREA)>0
    f=cv2.dilate(f.astype(np.uint8),np.ones((7,7)))>0
    lab,n=nd.label(m&~f,np.ones((3,3))); G=geom(k); T=min(np.polyval(g['T'],[g['x0'],360,g['x1']]).min() for g in G); B=max(np.polyval(g['B'],[g['x0'],360,g['x1']]).max() for g in G)
    out=np.zeros_like(m); info=[]
    for i,s in enumerate(nd.find_objects(lab),1):
        h,w=s[0].stop-s[0].start,s[1].stop-s[1].start; A=(lab[s]==i).sum()
        if 90<A<1800 and s[0].start>T-75 and s[0].stop<B+10 and h<65 and w<65 and A/(h*w)>.25 and a[lab==i][:,1].max()>200: out|=lab==i; info.append((s[1].start,s[0].start,w,h,int(A)))
    return out,info
def plate(k):
    d,info=dashmask(k); u=np.zeros((965,720),np.uint8)
    for R in letters(k): u|=(cv2.resize(R['mask'].astype(np.uint8)*255,(720,965),interpolation=cv2.INTER_AREA)>20).astype(np.uint8)
    e=cv2.dilate(u,cv2.getStructuringElement(2,(29,29)))
    e|=cv2.warpAffine(e,np.float32([[1,0,0],[0,1,22]]),(720,965))
    return d,info,e>0
if __name__=='__main__':
    k=int(sys.argv[1]); d,info,e=plate(k); print(k,info)
    a=load(k); v=a.copy(); v[d]=(0,255,255); v[e&~d]=v[e&~d]//2+np.array([0,90,0],np.uint8)
    f=np.clip(laplace(a,e|(cv2.dilate(d.astype(np.uint8),np.ones((13,13)))>0)),0,255).astype(np.uint8)
    Image.fromarray(np.hstack([v,f])[540:]).save(f'out/plate{k}.png')
