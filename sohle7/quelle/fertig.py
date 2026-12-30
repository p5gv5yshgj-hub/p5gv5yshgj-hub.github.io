# Icon, Liste der Hintergründe und Service Worker neu schreiben
import os, glob, re, sys
from PIL import Image, ImageDraw, ImageFilter
R='/home/claude/sohle7/'; Q='/mnt/user-data/uploads/ComfyUI-Shared/output/krawall/'
so=[]
for i in range(1,8):
    f=glob.glob(Q+f'kr_sohle{i}_0*.png')
    if f: Image.open(f[0]).convert('RGB').save(R+f'bilder/sohle{i}.webp',quality=80,method=6); so.append(i)
t=sorted(glob.glob(Q+'kr_titel*.png'))
if t: Image.open(t[-1]).convert('RGB').save(R+'bilder/titel.webp',quality=82,method=6)
for f in sorted(glob.glob(Q+'sz_z*.png')):
    k=re.match(r'sz_z([a-z]+)_0',os.path.basename(f)).group(1); k='korb' if k.startswith('kor') else k.rstrip('b'); Image.open(f).convert('RGB').save(R+f'bilder/szene_{k}.webp',quality=78,method=6)
s=open(R+'bilder.js').read().split('\nconst SOHLENBILDER')[0].rstrip('\n'); open(R+'bilder.js','w').write(s+f'\nconst SOHLENBILDER = {so}, TITELBILD = {"true" if t else "false"};\n')
S=1024; im=Image.new('RGB',(S,S),'#ff8a2a'); d=ImageDraw.Draw(im)
import math
for i in range(12):
    a=i*math.pi/6; d.polygon([(S/2,S*.55),(S/2+S*1.2*math.cos(a),S*.55+S*1.2*math.sin(a)),(S/2+S*1.2*math.cos(a+.26),S*.55+S*1.2*math.sin(a+.26))],fill='#ffb52e')
k='steiger'; f=Image.open(R+f'bilder/{k}.webp').convert('RGBA'); z=S*1.42/f.height; f=f.resize((int(f.width*z),int(f.height*z)),Image.LANCZOS)
al=f.split()[3]; x=int(S*.5-f.width*.43); y=int(S*.03)
sh=Image.new('L',(S,S),0); sh.paste(al,(x,y)); o=sh.filter(ImageFilter.MaxFilter(25)); im.paste('#2b1512',(0,0),o); im.paste(f,(x,y),f)
for n,g in(('icon-512',512),('icon-192',192),('apple-touch-icon',180)): im.resize((g,g),Image.LANCZOS).save(R+n+'.png')
v=sys.argv[1]; b=sorted('bilder/'+os.path.basename(p) for p in glob.glob(R+'bilder/*.webp'))
D=['/offline.js','offline.json','./','index.html','sim.js','bilder.js','art.js','ui.js','schrift/lilita.woff2','schrift/nunito-700.woff2','schrift/nunito-800.woff2','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png']+b
open(R+'sw.js','w').write("// Bei jedem Update die Nummer hochzählen und danach python3 offline.py ausführen.\nconst C = 'sohle7-v%s', D = [%s];\nconst LAGER = 'sohle7-offline', BILDER = /\\/sohle7\\/film\\//;\n// ---- gemeinsamer Teil\n"%(v,','.join("'%s'"%x for x in D)))
print(len(b),'Bilder',sum(os.path.getsize(R+p) for p in b)//1024,'KB')
