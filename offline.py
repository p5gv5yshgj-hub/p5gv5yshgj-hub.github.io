"""Erzeugt für jedes Spiel offline.json (Liste aller Dateien für den Offline-Betrieb). Nach neuen oder geänderten Dateien ausführen: python3 offline.py"""
import hashlib, json, os, re, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
# Ordner -> welche Dateien der gemeinsame Lader zusätzlich zu den Grunddateien des Service Workers holt
EXTRA = {
    '.': lambda f: f.startswith(('gesichter/', 'koepfe3/')),
    'asphalt-asse': lambda f: f.startswith(('modelle/', 'bilder/b_', 'ton/m_')) or (f.startswith('bilder/s_') and not f.endswith('_k.webp')),
    'big-fish': lambda f: f.startswith('bilder/'),
    'maloche': lambda f: f.startswith('bilder/'), 'maloche/idle': None, 'rueggeberg': None, 'zechen-defense': None, 'dombrowski': None, 'sohle7': lambda f: f.startswith('film/'), 'attacke-pott': None, 'amtszeit': None,
}
TEIL = open('offline-sw-teil.js').read()
for ordner, nimm in EXTRA.items():
    sw = open(f'{ordner}/sw.js').read(); sw = sw[:sw.index('// ---- gemeinsamer Teil')]
    grund = sorted(set(x for x in re.findall(r"""['"]((?:[\w-]+/)*[\w.-]+\.(?:html|js|css|webp|png|woff2|m4a|webmanifest)|\./)['"]""", sw)))
    for g in grund:
        assert g == './' or os.path.exists(f'{ordner}/{g}'), (ordner, g)
    extra = {}
    if nimm:
        for d, _, fs in os.walk(ordner):
            for f in fs:
                p = os.path.relpath(os.path.join(d, f), ordner)
                if nimm(p): extra[p] = hashlib.md5(open(os.path.join(d, f), 'rb').read()).hexdigest()[:8]
    extra = dict(sorted(extra.items()))
    pruef = [sw, TEIL, extra] + [hashlib.md5(open(g[1:] if g[0] == '/' else f'{ordner}/{g}', 'rb').read()).hexdigest() for g in grund + ['/offline.js'] if g != './']
    nr = hashlib.md5(json.dumps(pruef).encode()).hexdigest()[:8]; open(f'{ordner}/sw.js', 'w').write(sw + TEIL.replace("'STAND'", f"'{nr}'"))
    json.dump({'nr': nr, 'grund': grund, 'extra': extra, 'fassung': re.search(r"const C = '([^']+)'", sw).group(1) + '.' + nr}, open(f'{ordner}/offline.json', 'w'), separators=(',', ':'))
    # Dateien, die niemand offline ablegt: Hinweis, damit nichts vergessen wird
    fremd = [p for p in subprocess.check_output(['git', 'ls-files', '-co', '--exclude-standard', ordner], text=True).split('\n') if p and re.search(r'\.(js|css|webp|png|jpg|mp3|mp4|woff2|bin)$', p)]
    fremd = [os.path.relpath(p, ordner) for p in fremd]; fremd = [p for p in fremd if p not in grund and p not in extra and p not in ('sw.js', 'offline.js', 'offline-sw-teil.js') and not re.match(r'(quelle|werkzeug|idle|tools)/', p) and (ordner != '.' or '/' not in p or p.startswith(('bilder/', 'fonts/')))]
    if fremd: print('  !! nicht offline:', ordner, fremd[:12], len(fremd))
    print(f'{ordner:16} {len(grund):4} Grunddateien, {len(extra):4} weitere, {sum(os.path.getsize(f"{ordner}/{p}") for p in extra)/1e6:.1f} MB')
