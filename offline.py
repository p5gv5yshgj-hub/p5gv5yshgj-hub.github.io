"""Erzeugt für jedes Spiel offline.json (Liste aller Dateien für den Offline-Betrieb). Nach neuen oder geänderten Dateien ausführen: python3 offline.py"""
import hashlib, json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
# Ordner -> welche Dateien der gemeinsame Lader zusätzlich zu den Grunddateien des Service Workers holt
EXTRA = {
    '.': lambda f: f.startswith(('gesichter/', 'koepfe3/')),
    'asphalt-asse': lambda f: f.startswith(('modelle/', 'bilder/b_')) or (f.startswith('bilder/s_') and not f.endswith('_k.webp')),
    'big-fish': lambda f: f.startswith('bilder/'),
    'maloche': None, 'maloche/idle': None, 'rueggeberg': None, 'zechen-defense': None,
}
for ordner, nimm in EXTRA.items():
    sw = open(f'{ordner}/sw.js').read()
    grund = sorted(set(x for x in re.findall(r"""['"]((?:[\w-]+/)*[\w.-]+\.(?:html|js|css|webp|png|woff2|webmanifest)|\./)['"]""", sw)))
    for g in grund:
        assert g == './' or os.path.exists(f'{ordner}/{g}'), (ordner, g)
    extra = {}
    if nimm:
        for d, _, fs in os.walk(ordner):
            for f in fs:
                p = os.path.relpath(os.path.join(d, f), ordner)
                if nimm(p): extra[p] = hashlib.md5(open(os.path.join(d, f), 'rb').read()).hexdigest()[:8]
    extra = dict(sorted(extra.items()))
    nr = hashlib.md5(json.dumps([sw, extra]).encode()).hexdigest()[:10]
    json.dump({'nr': nr, 'grund': grund, 'extra': extra}, open(f'{ordner}/offline.json', 'w'), separators=(',', ':'))
    print(f'{ordner:16} {len(grund):4} Grunddateien, {len(extra):4} weitere, {sum(os.path.getsize(f"{ordner}/{p}") for p in extra)/1e6:.1f} MB')
