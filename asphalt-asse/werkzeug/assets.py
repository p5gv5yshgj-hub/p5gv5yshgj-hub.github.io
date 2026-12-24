from PIL import Image; import fleet, json, os
for i in fleet.C:
    Image.open(f'out/card_{i}.png').convert('RGB').save(f'app/bilder/{i}.webp',quality=84,method=6); Image.open(f'out/top_{i}.png').convert('RGBA').save(f'app/bilder/t_{i}.webp',quality=88)
for t in json.load(open('tracks.json')):
    f=f'out/strecke_{t}.png'; im=Image.open(f).convert('RGB'); print(t,im.size)
    im.save(f'app/bilder/s_{t}.webp',quality=76,method=5); im.resize((240,240),Image.LANCZOS).save(f'app/bilder/s_{t}_k.webp',quality=80)
im=Image.open('icon.png').convert('RGB')
for n,s in (('icon-512',512),('icon-192',192),('apple-touch-icon',180)): im.resize((s,s),Image.LANCZOS).save(f'app/{n}.png')
