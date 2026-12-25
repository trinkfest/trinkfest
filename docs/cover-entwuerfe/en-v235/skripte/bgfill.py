import numpy as np,cv2
from core import *
import scipy.sparse as sp, scipy.sparse.linalg as sl
def laplace(img,mask):
    """membrane fill multi-res + grain"""
    a=img.astype(np.float32).copy(); 
    lv=[(a,mask)]
    while min(lv[-1][0].shape[:2])>16:
        b,m=lv[-1]; w=(~m).astype(np.float32); h,wd=m.shape; n=(max(1,wd//2),max(1,h//2))
        W=cv2.resize(w,n,interpolation=cv2.INTER_AREA); B=cv2.resize(b*w[...,None],n,interpolation=cv2.INTER_AREA)/np.maximum(W,1e-6)[...,None]
        lv.append((B,W<.01))
    x=lv[-1][0]
    for b,m in lv[::-1]:
        x=cv2.resize(x,(m.shape[1],m.shape[0]),interpolation=cv2.INTER_LINEAR); x[~m]=b[~m]
        for _ in range(120):
            y=cv2.blur(x,(3,3)); x[m]=y[m]
    return x
