from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); g=b.new_page(viewport={'width':390,'height':760},device_scale_factor=1.5); g.on('pageerror',lambda e:print('ERR',e.stack[:400])); n=0
    def bild(t=''):
        global n; g.wait_for_timeout(650); g.screenshot(path=f't{n}.png'); print(n,t,'|',g.evaluate("$('hinweis').className?$('hinweis').innerText.replace(/\\n/g,' '):'-'"),g.evaluate("G?G.round+' '+me().kohle:''")); n+=1
    def karte(): # Karte antippen, auf die die Hand zeigt
        x=g.evaluate("()=>{const z=document.querySelector('.zeig').getBoundingClientRect(),a=$('app').getBoundingClientRect();return [parseFloat(document.querySelector('.zeig').style.left)+a.left,parseFloat(document.querySelector('.zeig').style.top)+a.top]}"); g.mouse.click(*x)
    def kampf():
        g.evaluate("speed=30"); g.wait_for_function("phase==='plan'&&!B",timeout=60000); g.evaluate("speed=1")
    g.goto('http://localhost:8123/'); g.wait_for_timeout(1200); g.click('#play'); bild('Start'); g.click('[data-tut=los]'); bild(); karte(); bild(); karte(); bild(); karte(); g.wait_for_timeout(1000); bild('Kampf'); kampf(); bild('R2'); karte(); bild(); karte(); bild('R2 fertig'); g.click('#fight',force=True); kampf(); bild('R3')
    q=g.evaluate("()=>{const u=me().units.find(u=>u.uid===G.tutZieh);if(!u)return null;const a=ortU(u),z=geo.p([2,1,3,0,4].find(c=>!me().units.some(x=>x.b<0&&x.c===c&&x.r===0)),4),e=ortFeld(z[0],z[1]);return [a.x,a.y,e.x,e.y]}")
    if q: g.mouse.move(q[0],q[1]); g.mouse.down(); g.mouse.move(q[2],q[3],steps=8); g.mouse.up()
    bild('gezogen'); g.click('#fight',force=True); kampf(); bild('R4')
    g.click('#fight',force=True); kampf(); bild('R5'); print(g.evaluate("JSON.stringify([G.tut,M.tut,M.tipps,G.players.map(p=>p.hp)])"))
    # Neuerungen
    for t in (85,205,330,470):
        g.evaluate("t=>{store('sohle7.v2.partie',null);G=null;M.games=5;M.ein=5;M.tro=M.max=t;begin();closeSheet()}",t); bild(f'{t} R1'); g.evaluate("()=>{botTurn(G,me());renderMatch()}"); bild(f'{t} gekauft')
    g.evaluate("()=>{while(G.round<4)startRound(G);next();document.querySelector('.auftritt')?.remove();me().units.forEach((u,i)=>{if(u.b<0){u.r=0;u.c=i%5}});G.boss=1;machBoss(G);renderMatch()}"); bild('Boss'); b.close()
W=Image.new('RGB',(7*282,3*552))
for i in range(min(n,21)): m=Image.open(f't{i}.png'); m.thumbnail((280,550)); W.paste(m,(i%7*282,i//7*552))
W.save('tut.png')
