import base64,re
F='node_modules/@fontsource/'
ff=''.join("@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(F+f'{d}/files/{d}-latin-{w}-normal.woff2','rb').read()).decode()) for n,d,w in [('Barlow Condensed','barlow-condensed',700),('Barlow','barlow',400),('Barlow','barlow',600)])
r=lambda f:open(f).read()
def js(f): return '\n'.join(l for l in r(f).split('\n') if not l.startswith("if (typeof module"))
import os; os.makedirs('dist',exist_ok=True)
import hashlib,json
TON='Object.assign(BL,'+json.dumps({'ton/'+f:hashlib.md5(open('ton/'+f,'rb').read()).hexdigest()[:5] for f in sorted(os.listdir('ton'))},separators=(',',':'))+');\n'
h=f'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><title>Big Fish</title>
<meta name="claude:search" content="Big Fish ist ein deutschsprachiges Karrierespiel über einen Darts-Profi fürs Handy. Man startet mit 16 in der Kneipenliga, trainiert, steigert zwölf Werte in Scoring, Doppel und Nerven, kauft Ausrüstung und spielt Matches auf einer gezeichneten Dartscheibe. Der Weg führt durch sechs Ligen auf die European Tour, in die Premier League und zu EM und WM. Karriere-Simulator, Sportmanager, Darts-Spiel.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0a2a21"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Big Fish">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="icon-192.png">
<style>
{r('stil.css')}</style></head><body><div id="app"><div id="rahmen" style="display:contents"></div><div id="spiel"></div><div id="buehne"></div><div id="rueck" role="dialog" aria-label="Saisonrückblick"></div><div id="blatt" role="dialog" aria-modal="true"></div></div>
<script>
{r('hoehe.js')}</script><script>
{js('kern.js')}
</script><script>
{js('ereignisse.js')}
{js('alltag.js')}
{js('beziehung.js')}
{js('neu52/neu52.js')}
{r('kommentar.js')}
</script><script>
{r('bilder_liste.js')}{r('bild.js')}
{TON}{r('halle.js')}
{r('ui.js')}
</script><style>{ff}</style><script src="/offline.js" data-app="big-fish" data-lager="bigfish-bilder-1" data-warten async></script></body></html>'''
open('dist/index.html','w').write(h); print(len(h)//1024,'KB')
