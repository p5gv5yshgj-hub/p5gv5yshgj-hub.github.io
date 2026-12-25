import asyncio,sys
from playwright.async_api import async_playwright
A=[('a1','weinberg','trocken','kombi','twingo',.2),('a2','gewerbe','trocken','fiesta','manta',.23),('a3','altstadt','trocken','gti7','mini',.3),('a4','steinbruch','trocken','elk','jimny',.22),('a5','hafen','niesel','octars','camaro',.56),('a6','moor','trocken','jcw','lumiere',.2),('a7','pass','trocken','a110','giulia',.32),('a8','eis','trocken','rs3','volta',.32),('a9','duene','trocken','wrx','titan',.2),('a10','neon','regen','supra','touge',.3),('a11','canyon','trocken','c63','c8',.17),('a12','fuerst','trocken','roma','corsa',.3),('a13','flugplatz','trocken','f40','chiron',.2)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for n,s,w,i,e,z in A:
            if len(sys.argv)>1 and n not in sys.argv[1:]: continue
            c=await b.new_context(viewport={'width':560,'height':400},device_scale_factor=1.5); g=await c.new_page(); g.on('pageerror',lambda e:print('FEHLER',e))
            await g.goto('http://localhost:8123/index.html'); await g.evaluate("document.querySelector('.story')?.remove();localStorage.setItem('asphalt-asse-kamera',3)")
            await g.evaluate("""async([s,w,ids])=>{const d=await import('./daten.js'),r=await import('./rennen.js'),v=await import('./ansicht.js'),S=d.STRECKE[s],n=d.WETTER[w].nass;const q=r.fahre(d.AUTO[ids[0]],1,S,n);const F=ids.map((i,k)=>({auto:d.AUTO[i],n:'',Q:q}));window.AA=q;v.rennansicht(document.querySelector('#app'),{s:S,nass:n,F},()=>{});}""",[s,w,[i,e]])
            await g.wait_for_selector('.vs',state='detached',timeout=90000); await g.evaluate("document.querySelector('.renn').halt=1;for(const q of ['.hud','.un','.ruf','.tropfen'])document.querySelector(q).style.visibility='hidden'")
            await g.evaluate("z=>document.querySelector('.renn').probe(AA.ges*z,24)",z); await g.screenshot(path=f'out/{n}.png'); await c.close()
        await b.close()
asyncio.run(main())
