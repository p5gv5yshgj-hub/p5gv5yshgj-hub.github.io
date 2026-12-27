# Macht aus den Rohbildern die Spielbilder: Rand weg, Ton, WebP, Prüfsumme -> bilder/ und bilder_liste.js
import cv2,numpy as np,glob,os,sys,hashlib,json
sys.path.insert(0,'/home/claude/bfbild'); os.chdir('/home/claude/bfbild'); import ort,dart
from PIL import Image
Z='/home/claude/p5gv5yshgj-hub.github.io/big-fish/bilder/'; os.makedirs(Z,exist_ok=True)
def raus(n,a,q=74):
    im=Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA if a.shape[2]==4 else cv2.COLOR_BGR2RGB)); im.save(Z+n+'.webp',quality=q,method=6)
def schnitt(a,rand,w,h): # Rand abschneiden (auch ausgefranstes Papier) und mittig auf das Seitenverhältnis bringen
    H0,W0=a.shape[:2]; hell=(a.min(2)>226)
    while rand<.085:
        r=int(W0*rand); k=np.concatenate([hell[r,r:W0-r],hell[H0-r-1,r:W0-r],hell[r:H0-r,r],hell[r:H0-r,W0-r-1]])
        if k.mean()<.03: break
        rand+=.007
    H,W=a.shape[:2]; r=int(W*rand); a=a[r:H-r,r:W-r]; H,W=a.shape[:2]
    if W*h>H*w: k=H*w//h; x=(W-k)//2; a=a[:,x:x+k]
    else: k=W*h//w; y=(H-k)//2; a=a[y:y+k]
    return cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
O=['Ort_1_Absteige','Ort_2_Kneipe','Ort_3_Kneipe_neu','Ort_4_Edelkneipe','Ort_b5_Zechenhalle','Ort_b6_Trainingszentrum','Ort_b7_Studio','Ort_b8_Halle','Ort_b9_WM']
x0,y0,b=128,20,1140; h=int(b*214/400); KB=(462,66,612,216) # Kopf-Ausschnitt im Rohbild
if 'orte' in sys.argv:
    for i,n in enumerate(O,1):
        B=ort.ort(n+'_00001_.png','fertig/'+n+'.png'); raus(f'ort{i}',cv2.resize(ort.ton(B)[y0:y0+h,x0:x0+b],(1140,610)),78)
    for i in range(1,6):
        K,a=ort.kopf(i); p=np.dstack([ort.ton(K),(np.clip(a,0,1)*255).astype(np.uint8)])[KB[1]:KB[3],KB[0]:KB[2]]; raus(f'kopf{i}',p,86)
    print('KOPF',[round(v,3) for v in ((KB[0]-x0)/b*100,(KB[1]-y0)/h*100,150/b*100)])
    # Barrel und Flights: der exakte Pfeil auf gemaltem Tuch
    T=cv2.imread('roh/Menue_gl7.jpg'); U=cv2.imread('roh/Menue_stil4.jpg')
    G=T[40:300,60:640]; G=cv2.resize(cv2.GaussianBlur(G,(0,0),2),(768,768)).astype(np.float32); korn=T[60:200,120:300].astype(np.float32); korn-=cv2.GaussianBlur(korn,(0,0),4); G+=np.tile(np.clip(korn,-12,12),(6,5,1))[:768,:768]
    def pf(mitte,winkel,laenge,ziel):
        c,s=np.cos(np.radians(winkel)),np.sin(np.radians(winkel)); L,H=laenge,laenge*498/1600; q=lambda u,v:(mitte[0]+c*u-s*v,mitte[1]+s*u+c*v); E=[q(-L/2,-H/2),q(L/2,-H/2),q(L/2,H/2),q(-L/2,H/2)]
        S=[(x+14,y+20) for x,y in E]; _,al=dart.setz(np.zeros_like(G),'d_pfeil.png',S,seed=3); al=al if al.ndim==3 else al[...,None]; B=G*(1-cv2.GaussianBlur(al.astype(np.float32),(0,0),6)[...,None]*.45); B,_=dart.setz(B,'d_pfeil.png',E,seed=3); raus(ziel,cv2.resize(np.clip(B,0,255).astype(np.uint8),(400,400)),80)
    pf((384,384),-38,820,'m_barrel'); pf((560,300),-38,1500,'m_flight')
for p in sorted(glob.glob('roh/*.jpg')):
    n=os.path.basename(p)[:-4]; g,k=n.split('_',1); a=cv2.imread(p)
    if g=='Menue': raus('m_'+k,ort.ton(schnitt(a,.035,520,520)),72)
    elif g in('Bez','Alltag','Ereignis'): raus({'Bez':'b_','Alltag':'a_','Ereignis':'e_'}[g]+k,ort.ton(schnitt(a,.028,880,495)),70)
    elif g=='Titel': raus('t_'+k,ort.ton(schnitt(a,.02,960,540)),72)
    elif g=='Star': raus('s_'+k,schnitt(a,.02,360,360),78)
    elif g=='Still': raus('v'+k,ort.ton(schnitt(a,.02,720,1300)),74)
# Filme: nur geprüfte (filme/vN.mp4), gleicher Zuschnitt und Ton wie das Standbild, klein gerechnet
import subprocess
for p in sorted(glob.glob('filme/v*.mp4')):
    n=os.path.basename(p)[:-4]; subprocess.run(['ffmpeg','-y','-v','error','-i',p,'-an','-vf',f"crop=iw*.96:ih*.96,scale=576:-2,format=yuv420p",'-c:v','libx264','-preset','slow','-crf','25','-movflags','+faststart',Z+n+'.mp4'],check=True)
L={os.path.splitext(os.path.basename(f))[0]+('.mp4' if f.endswith('mp4') else ''):hashlib.md5(open(f,'rb').read()).hexdigest()[:5] for f in sorted(glob.glob(Z+'*'))}
open('/home/claude/bigfish/bilder_liste.js','w').write('// von bilder.py erzeugt: Name und Prüfsumme\nconst BL='+json.dumps(L,separators=(',',':'))+';\n')
print(len(L),'Bilder',round(sum(os.path.getsize(Z+f) for f in os.listdir(Z))/1e6,1),'MB')
