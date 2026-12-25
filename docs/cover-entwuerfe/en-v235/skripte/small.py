import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
from bgfill import laplace
Z=6
def erase(o,box,f,dil=7,poly=None):
    if poly is not None: P=np.array(poly); box=(P[:,0].min(),P[:,1].min(),P[:,0].max()+1,P[:,1].max()+1)
    x0,y0,x1,y1=box; c=o[y0:y1,x0:x1]; m=f(c[...,0],c[...,1],c[...,2]).astype(np.uint8)
    if poly is not None: pm=np.zeros(o.shape[:2],np.uint8); cv2.fillPoly(pm,[P.astype(np.int32)],1); m&=pm[y0:y1,x0:x1]
    m=cv2.dilate(m,cv2.getStructuringElement(2,(dil,dil)))>0
    M=np.zeros(o.shape[:2],bool); M[y0:y1,x0:x1]=m
    a,b=max(0,y0-30),y1+30; p=laplace(o[a:b],M[a:b]); r=o.copy(); r[a:b][M[a:b]]=p[M[a:b]]; return r
def tmask(txt,font,size,idx=0,track=0):
    F=ImageFont.truetype(font,size,index=idx); w=int(F.getlength(txt))+80; im=Image.new('L',(w,size*2)); ImageDraw.Draw(im).text((40,size*.3),txt,font=F,fill=255); return np.array(im)
def place(o,mask,M,col,sh=None):
    """M: maps mask px -> image px (3x3)"""
    S=np.diag([Z,Z,1.]).astype(float); A=cv2.warpPerspective(mask,S@M,(720*Z,700*Z),flags=cv2.INTER_AREA); A=cv2.resize(A,(720,700),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    A=np.pad(A,((0,o.shape[0]-700),(0,0)))
    if sh:
        dx,dy,bl,c,al=sh; s=cv2.GaussianBlur(cv2.warpAffine(A,np.float32([[1,0,dx],[0,1,dy]]),(720,965)),(0,0),bl)[...,None]*al; o=o*(1-s)+np.array(c)*s
    return o*(1-A[...,None])+np.array(col,np.float32)*A[...,None]
def line(o,txt,font,cx,by,w,ang,col,idx=0,h=None,sh=None,size=200):
    """centered at cx, baseline by, width w px, rotation deg; h = cap/ascender px height optional"""
    m=tmask(txt,font,size,idx); ys,xs=np.where(m>128); x0,x1=xs.min(),xs.max(); F=ImageFont.truetype(font,size,index=idx); base=size*.3+F.getmetrics()[0]
    H=tmask('l',font,size,idx); top=np.where(H>128)[0].min(); sx=w/(x1-x0); sy=(h/(base-top)) if h else sx
    a=np.deg2rad(ang); R=np.array([[np.cos(a),-np.sin(a),cx],[np.sin(a),np.cos(a),by],[0,0,1]]); T=np.array([[sx,0,-sx*(x0+x1)/2],[0,sy,-sy*base],[0,0,1.]]); return place(o,m,R@T,col,sh)
AV='/System/Library/Fonts/Avenir Next Condensed.ttc'
def s9(o):
    o=erase(o,None,lambda r,g,b:r<205,7,[(222,98),(500,66),(508,90),(568,100),(568,148),(172,182),(166,140),(222,124)])
    br=(74,34,16)
    o=line(o,'... accidentally',AV,364,111,268,-5.2,br,8,29); return line(o,'like their ex’s story?',AV,366,152,386,-5.2,br,8,29)
def s11(o):
    gr=lambda r,g,b:(r<205)|(g<175)
    o=erase(o,(208,88,540,132),gr,7); o=erase(o,(190,134,284,184),gr,7); o=erase(o,(293,152,368,204),gr,7); o=erase(o,(378,134,490,182),gr,7)
    G=(22,96,14); P=(226,30,120)
    o=line(o,'She sells seashells','lil.ttf',377,124,318,-1.6,G,0,31); o=line(o,'shhh','lil.ttf',238,176,74,-4,P,0,30); o=line(o,'shell','lil.ttf',331,191,66,8,P,0,29); return line(o,'Shesh...','lil.ttf',430,172,96,-7,P,0,28)
def s12(o): 
    
    o=o.copy(); a,b=346,372; t=np.linspace(0,1,b-a)[:,None]
    for y in range(250,263): o[y,a:b]=o[y,a-3:a].mean(0)*(1-t)+o[y,b:b+3].mean(0)*t
    return o
def label(o,toks,quad,fr):
    from build import get,pack; from core import H0
    gs=[get(t,(20,1)) for t in toks]; m=pack(gs,14); W=m.shape[1]; q=np.float32(quad); a,b=(1-fr)/2,(1+fr)/2
    tl=q[0]+(q[1]-q[0])*a; tr=q[0]+(q[1]-q[0])*b; bl=q[3]+(q[2]-q[3])*a; br=q[3]+(q[2]-q[3])*b
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[W,0],[W,H0],[0,H0]]),np.float32([tl,tr,br,bl])); return place(o,(m*255).astype(np.uint8),M.astype(float),(250,248,250),(1.,2.,.9,(20,10,30),.55))
def s20(o):
    w=lambda r,g,b:np.minimum(np.minimum(r,g),b)>95
    o=erase(o,None,w,9,[(338,512),(343,510),(449,529),(438,557),(328,537)]); o=erase(o,None,lambda r,g,b:(r>100)&(g>110),9,[(276,570),(282,568),(405,589),(396,618),(270,592)])
    D=[('D',13,0,0,1.),('A',10,1,1,.85),('R',10,1,0,.92),('E',4,1,2,.95)]
    T=[('T',20,1,6),('R',10,1,0,.92),('U',12,0,3),('T',20,1,6),('H',20,1,5)]
    o=label(o,D,[(334,515),(446,533),(435,553),(329,534)],.70); return label(o,T,[(277,571),(402,592),(393,613),(272,588)],.74)
SM={9:s9,11:s11,12:s12,20:s20}
_s20=s20
def s20b(o):
    o=_s20(o); c=o[655:690,300:450]; r,g,b=c[...,0],c[...,1],c[...,2]; m=((b>r*.62)&(c.min(2)<140)&(b>g*1.25)).astype(np.float32); m[:8]=0
    m=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3))),(0,0),.7)[...,None]*(c.min(2)<170)[...,None]; o[655:690,300:450]=c*(1-m)+np.array([88,14,12])*m; return o
SM[20]=s20b
