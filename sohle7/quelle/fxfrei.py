# Kampfeffekte (kf_*) freistellen: grüner Grund wie frei.py, schwarzer Grund wird durchsichtig; Duo-Szenen (kd_*) als webp
import sys, glob, os, re, numpy as np
AUS=set(sys.argv[1].split(',')) if len(sys.argv)>1 else set() # Namen, die (noch) nicht rein sollen
from PIL import Image
from scipy import ndimage as nd
Q='/mnt/user-data/uploads/ComfyUI-Shared/output/krawall/'; Z='/home/claude/sohle7/bilder/'
FX={}; 
def neu(p):
    D={}
    for f in sorted(glob.glob(Q+p+'_*.png')):
        k=re.match(p+r'_([a-z]+)_0',os.path.basename(f)).group(1); k=re.sub(r'b+$','',k) if not k.endswith('ab') else k; D[k]=f
    for k in AUS: D.pop(k,None)
    return D
for k,f in neu('kf').items():
    a=np.asarray(Image.open(f).convert('RGB')).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]
    if k in('knall','feuer','gas','dampf','wasser','eisen','heilung','schild','treffer'):
        m=a.max(-1); al=np.clip((m-14)/(150 if k not in('schild','dampf') else 215),0,1); rgb=np.clip(a/np.maximum(m/255,.08 if k!='schild' else .3)[...,None],0,255)*.35+a*.65; rgb=np.where(al[...,None]<.98,np.clip(a/np.maximum(al,.05)[...,None],0,255),a)
    else:
        m=np.maximum(r,b); d=g-m; al=np.clip(1-(d-30)/42,0,1); L,n=nd.label(al>.5); s=nd.sum(al>.5,L,range(1,n+1)); keep=np.isin(L,[i+1 for i in range(n) if s[i]>.02*s.max()]); al*=nd.binary_dilation(keep,iterations=2)
        rgb=np.dstack([r,np.where(g>m,m+(g-m)*.12,g),b]); al=np.clip((nd.gaussian_filter(al,.6)-.15)/.8,0,1)
    ys,xs=np.where(al>.12); im=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype('uint8'),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    if k=='feuer': im=im.crop((0,0,im.width,int(im.height*.875)))
    im.thumbnail((256,256),Image.LANCZOS); im.save(Z+f'fx_{k}.webp',quality=84,method=6); FX[k]=1
DU=[]
for k,f in neu('kd').items(): im=Image.open(f).convert('RGB'); im.thumbnail((960,960),Image.LANCZOS); im.save(Z+f'duo_{k}.webp',quality=78,method=6); DU.append(k)
import json
s=open('/home/claude/sohle7/bilder.js').read().split('\nconst FXBILDER')[0].rstrip('\n'); open('/home/claude/sohle7/bilder.js','w').write(s+'\nconst FXBILDER = '+json.dumps(sorted(FX))+', DUOBILDER = '+json.dumps(sorted(DU))+';\n'); print(len(FX),len(DU))
