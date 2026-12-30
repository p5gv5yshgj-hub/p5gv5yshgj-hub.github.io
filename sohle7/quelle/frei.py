# Stellt die gemalten Figuren frei (grüner Hintergrund), schneidet zu und schreibt bilder/<id>.webp + bilder.js mit Größe und Fußpunkt
import glob, json, os, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
Q='/mnt/user-data/uploads/ComfyUI-Shared/output/krawall/'; Z='/home/claude/sohle7/bilder/'; os.makedirs(Z,exist_ok=True)
TALL={'doktor':.84,'baron':.84,'steiger':.85,'krause':.85,'amboss':.86,'boxer':.94}; M={}
C='/home/claude/kunst/cache.json'; ALT=json.load(open(C)) if os.path.exists(C) else {}; NEU={}; QU={}
WEG=set() if len(sys.argv)<2 else set(sys.argv[1].split(',')) # diese Bilder auslassen
for f in sorted(glob.glob(Q+'k[ragbswv]_*.png')):
    p,k=re.match(r'k([ragbswv])_(\w+?)_0000',os.path.basename(f)).groups()
    if k in('titel','film') or k.startswith('sohle') or (p=='r' and k in('oma','steiger')) or (p=='r' and k=='doktor' and glob.glob(Q+'kr_doktor2*')): continue
    if glob.glob(Q+f'k{p}_{k}b_0*'): continue  # neu gemalte Fassung (…b) ersetzt die alte
    k=k if k=='zkorb' else 'zkorb' if k in('zkorbb','zkorbbb') else k.rstrip('b')
    k={'oma2':'oma','steiger2':'steiger','doktor2':'doktor'}.get(k,k); basis=k.split('_')[0]; name=k+{'r':'','s':'','a':'_a','g':'_g','b':'_ga','w':'_w','v':'_v'}[p]
    if name in WEG: continue
    QU[name]=os.path.basename(f)
    c=ALT.get(name)
    if c and c[0]==os.path.basename(f) and os.path.exists(Z+name+'.webp'): M[name]=c[1]; continue
    a=np.asarray(Image.open(f).convert('RGB')).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]
    m=np.maximum(r,b); d=np.minimum(g-m,(g-m)/np.maximum(g,1)*160-32) if basis=='gustav' else g-m  # Gustavs heller Kohl darf nicht als Hintergrund gelten
    al=np.clip(1-(d-30)/42,0,1)
    # Nur Grün, das am Rand hängt oder eine große Fläche ist, zählt als Hintergrund (Spiegelungen auf Kleidung bleiben)
    B,n=nd.label(d>38); z=nd.sum(d>38,B,range(1,n+1)); rand=set(np.unique(np.r_[B[0],B[-1],B[:,0],B[:,-1]])); echt=np.isin(B,[i+1 for i in range(n) if i+1 in rand or z[i]>900]); al=np.where(nd.binary_dilation(echt,iterations=3),al,1)
    L,n=nd.label(al>.5); s=nd.sum(al>.5,L,range(1,n+1)); am=set(np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]])); keep=np.isin(L,[i+1 for i in range(n) if s[i]==s.max() or (s[i]>max(400,.004*s.max()) and i+1 not in am)]); al*=nd.binary_dilation(keep,iterations=2)
    g2=np.where(g>m,m+(g-m)*.12,g); g2=np.minimum(g2,np.maximum(r*.93,b)) if p=='w' else g2; rgb=np.dstack([r,g2,b])
    al=nd.gaussian_filter(al,.6); al=np.clip((al-.15)/.8,0,1)
    ys,xs=np.where(al>.4); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    fuss=np.where(al[int(y1-(y1-y0)*.1):y1].max(0)>.5)[0]; ax=(fuss.min()+fuss.max())/2
    # Halbe Figur statt Fußmitte, falls ein Stock/eine Laterne den Boden berührt
    if basis in('steiger','krause','baron','doktor','wuttke') and p in'rgs': c=al[int(y0+(y1-y0)*.45):int(y0+(y1-y0)*.75)].sum(0); ax=(np.arange(len(c))*c).sum()/c.sum()-8
    if basis=='pferd': ax=(x0+x1)/2
    im=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype('uint8'),'RGBA').crop((x0,y0,x1,y1))
    h=(y1-y0)*1024/896/(840*TALL.get(basis,1)/112)*(1/1.12 if basis=='amboss' else 1/1.06 if basis=='boxer' else 1/.86 if basis=='oma' else 1)
    H=520 if name[0]=='z' else 400; im=im.resize((round(im.width*H/im.height),H),Image.LANCZOS); im.save(Z+name+'.webp',quality=88,method=6)
    NEU[name]=1; M[name]=[round(float(h),1),round(float((ax-x0)/(x1-x0)),3)]
open('/home/claude/sohle7/bilder.js','w').write('// Erzeugt von quelle/frei.py: Höhe in Figureneinheiten, Fußpunkt (0–1 der Bildbreite)\nconst SPRITES = '+json.dumps(M)+';\n'); print(M)

json.dump({k:[QU[k],M[k]] for k in M},open(C,'w'))
for p in glob.glob(Z+'*.webp'):
    n=os.path.basename(p)[:-5]
    if re.match(r'.*_(a|g|ga|w|v)$',n) and n not in M: os.remove(p)
