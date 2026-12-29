# Stellt die gemalten Icons frei -> bilder/ki_<name>.webp (quadratisch)
import glob,os,re
import numpy as np
from PIL import Image
from scipy import ndimage as nd
for f in sorted(glob.glob('/mnt/user-data/uploads/ComfyUI-Shared/output/krawall/ki_*.png')):
    k=re.match(r'(ki_[a-z]+)',os.path.basename(f)).group(1)
    a=np.asarray(Image.open(f).convert('RGB')).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]; m=np.maximum(r,b); d=g-m
    al=np.clip(1-(d-30)/42,0,1); B,n=nd.label(d>38); z=nd.sum(d>38,B,range(1,n+1)); rand=set(np.unique(np.r_[B[0],B[-1],B[:,0],B[:,-1]])); echt=np.isin(B,[i+1 for i in range(n) if i+1 in rand or z[i]>150]); al=np.where(nd.binary_dilation(echt,iterations=3),al,1)
    L,n=nd.label(al>.5); s=nd.sum(al>.5,L,range(1,n+1)); al*=nd.binary_dilation(np.isin(L,[i+1 for i in range(n) if s[i]>.02*s.max()]),iterations=2); al=np.clip((nd.gaussian_filter(al,.6)-.15)/.8,0,1)
    rgb=np.dstack([r,np.where(g>m,m+(g-m)*.12,g),b]); ys,xs=np.where(al>.4)
    im=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype('uint8'),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); S=max(im.size); q=Image.new('RGBA',(S,S)); q.paste(im,((S-im.width)//2,(S-im.height)//2)); q.resize((176,176),Image.LANCZOS).save('/home/claude/sohle7/bilder/'+k+'.webp',quality=88,method=6)
