"""Macht aus den gezeichneten Vorlagen die Spielbilder: python3 tools/bilder.py ORDNER (Dateien PB_*.jpg, Zuordnung in ORDNER/../wahl.json)
Schneidet den Papierrand ab, speichert bilder/*.webp und schreibt js/bilder.js mit Prüfsummen."""
import cv2, hashlib, json, os, sys
import numpy as np
Q = sys.argv[1]; HIER = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); Z = HIER + '/bilder'; os.makedirs(Z, exist_ok=True)
WAHL = json.load(open(os.path.join(Q, '..', 'wahl.json')))   # Spielname -> Vorlage
def rand(im):  # heller Papierrand: so weit nach innen, bis die Kante nicht mehr fast weiß ist
    h, w = im.shape[:2]; g = im.min(axis=2).astype(np.int16); sat = im.max(axis=2) - im.min(axis=2)
    hell = ((g > 186) & (sat < 34))
    def tief(m):
        t = 0
        for i in range(int(len(m) * .045)):
            if m[i].mean() > .16: t = i + 1
        return t
    o, u, l, r = tief(hell), tief(hell[::-1]), tief(hell.T), tief(hell.T[::-1])
    return o, u, l, r
SCHNITT = json.load(open(os.path.join(Q, '..', 'schnitt.json'))) if os.path.exists(os.path.join(Q, '..', 'schnitt.json')) else {}   # Spielname -> Ausschnitt [x0, y0, x1, y1] von 0 bis 1
liste = {}
for n, v in sorted(WAHL.items()):
    im = cv2.imread(f'{Q}/{v}.jpg')
    if im is None: print('fehlt', n, v); continue
    if n in SCHNITT: h, w = im.shape[:2]; a = SCHNITT[n]; im = im[int(a[1] * h):int(a[3] * h), int(a[0] * w):int(a[2] * w)]
    h, w = im.shape[:2]
    if n.startswith('g_'):
        e = int(w * .09); im = im[int(h * .03):h - 2 * e + int(h * .03), e:w - e]; im = cv2.resize(im, (256, 256), interpolation=cv2.INTER_AREA); q = 84
    else:
        o, u, l, r = (24, 24, 24, 24) if n.startswith('str_') else rand(im)
        if max(o, u, l, r) > 6: o, u, l, r = [x + (0 if n.startswith('str_') else 10) for x in (o, u, l, r)]
        else: o = u = l = r = 8
        s = max(o, u, 1) * 0; x0, x1, y0, y1 = l, w - r, o, h - u; bw, bh = x1 - x0, y1 - y0
        if bw / bh > 1.6: d = bw - int(bh * 1.6); x0 += d // 2; x1 = x0 + int(bh * 1.6)
        else: d = bh - int(bw / 1.6); y0 += d // 2; y1 = y0 + int(bw / 1.6)
        im = cv2.resize(im[y0:y1, x0:x1], (1000, 625), interpolation=cv2.INTER_LANCZOS4 if x1 - x0 < 1000 else cv2.INTER_AREA); q = 80
        if x1 - x0 < 820: print('stark beschnitten', n, x1 - x0)
    ok, b = cv2.imencode('.webp', im, [cv2.IMWRITE_WEBP_QUALITY, q]); b = b.tobytes(); p = f'{Z}/{n}.webp'
    if not os.path.exists(p) or open(p, 'rb').read() != b: open(p, 'wb').write(b)
    liste[n] = hashlib.md5(b).hexdigest()[:6]
for f in os.listdir(Z):
    if f[:-5] not in liste: os.remove(f'{Z}/{f}')
RAUCH = json.load(open(os.path.join(Q, '..', 'rauch.json'))) if os.path.exists(os.path.join(Q, '..', 'rauch.json')) else {}
open(HIER + '/js/bilder.js', 'w').write('// Erzeugt von tools/bilder.py\nwindow.GEMALT_LISTE=' + json.dumps(liste, separators=(',', ':')) + ';\nwindow.GEMALT_RAUCH=' + json.dumps(RAUCH, separators=(',', ':')) + ';\n')
print(len(liste), 'Bilder', round(sum(os.path.getsize(f'{Z}/{f}') for f in os.listdir(Z)) / 1e6, 1), 'MB')
