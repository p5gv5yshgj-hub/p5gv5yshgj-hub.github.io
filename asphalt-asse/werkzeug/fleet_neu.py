import math, numpy as np
from fleet_v1 import C, bar, rbar, lamp, plate, doors, hood, sill
from cars import mat
def M(n,c,**k): return mat(n,c,k.pop('metal',0),k.pop('rough',.4),k.pop('coat',.5),**k)
def rack(s,X,a,b,z,w,m,n=4,rail=.018):
    for y in (w,-w): s.tube([(X(a),y,z),(X(b),y,z)],rail,m)
    for i in range(n): x=X(a+(b-a)*i/(n-1)); s.tube([(x,-w,z),(x,w,z)],rail*.8,m)
def roundel(s,view,a,b,r,no,size,cab=False):
    s.disc3(view,a,b,r,M('rw',(.82,.82,.80)),.006,cab); s.text(view,no,a,b,size,M('rk',(.01,.01,.01)),cab,.012)
def ball(s,c,r,m):
    import bpy
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=r,location=c); o=bpy.context.object; o.data.materials.append(m); o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); s.obs.append(o)
def flap(s,X):
    red=M('mf',(.55,.02,.02),rough=.6)
    for ax in (s.xf,s.xr):
        for sd in (1,-1): s.box((ax-s.p['r']-.10,sd*(s.hw-.07),.24),(.018,.26,.30),red,.005)

def espresso(s,X):
    k=M('kaffee',(.10,.035,.012)); w=M('tasse',(.85,.82,.75)); s.text('l','ESPRESSO',.45,.62,.15,w)
    z=s.roof+.03; s.cyl((X(.55),0,z),.24,.02,w).rotation_euler=(0,0,0); s.cyl((X(.55),0,z+.11),.15,.20,w).rotation_euler=(0,0,0); s.cyl((X(.55),0,z+.205),.13,.02,k).rotation_euler=(0,0,0)
    s.tube([(X(.55)+.14+.07*math.sin(t),.0,z+.12+.06*math.cos(t)) for t in np.linspace(0,math.pi,14)],.018,w)
C['kolibri'].update(col=(.17,.06,.022),roofb=1,roofc=(.72,.66,.54),metal=.1,mirm='w',see=.6,sitzc=(.45,.36,.24),extra=espresso,tank=.86)
def giftig(s,X):
    k=M('gk',(.01,.01,.01)); s.decal('t',[(X(.04),-.17),(X(.24),-.20),(X(.24),.20),(X(.04),.17)],k,off=.005,rnd=.02,n=20); s.text('l','180',.47,.62,.30,k,w=2)
    for z in (.30,.34): s.pline('l',[(.27,z),(.74,z)],.008,k)
C['kolibri_rs'].update(col=(.55,.72,.0),metal=.15,roofc=(.012,.012,.012),mirm='g',extra=giftig,tank=.86,sitzc=(.45,.55,.0),calc=(.8,.65,0))
def lichter(s,X):
    f=[(1,.10,.05),(1,.65,.05),(.1,.8,.2),(.1,.4,1),(1,.2,.7)]; m=[M('li%d'%i,c,emit=9) for i,c in enumerate(f)]; d=s.trim
    for sd in (1,-1):
        P=[]
        for i in range(19):
            t=i/18; x=X(.36+.46*t); y=sd*s.hw*.64; z=s.roof+.035-.035*abs(math.sin(t*math.pi*6)); P.append((x,y,z)); 
            if i%1==0: ball(s,(x,y,z-.02),.030,m[i%5])
        s.tube(P,.006,d)
    s.text('l','PARTY',.44,.66,.20,M('pw',(.85,.85,.82))); s.text('l','LINIE',.645,.66,.20,M('pw2',(.85,.85,.82)))
C['mistral'].update(col=(.02,.22,.50),extra=lichter,sitz=.50,sitz2=.70,tank=.86,see=.6)
def familie(s,X):
    b=M('box',(.03,.032,.035),rough=.25,coat=1); z=s.roof; s.box((X(.62),-.28,z+.24),(1.75,.62,.32),b,.13); rack(s,X,.48,.80,z+.05,.62,s.chrome,3)
    # Fahrrad auf der linken Seite
    r=M('rad',(.75,.12,.02)); y=.38; zz=z+.40
    for cx in (.52,.735): s.tube([(X(cx)+.31*math.cos(t),y,zz+.31*math.sin(t)-.02) for t in np.linspace(0,2*math.pi,44)[:-1]],.018,s.rub,True); s.tube([(X(cx)+.27*math.cos(t),y,zz+.27*math.sin(t)-.02) for t in np.linspace(0,2*math.pi,44)[:-1]],.008,s.chrome,True)
    a,h,c,d,e=(X(.735),y,zz-.02),(X(.655),y,zz+.42),(X(.64),y,zz-.04),(X(.55),y,zz+.42),(X(.52),y,zz-.02)
    for q in ([a,c,h,a],[c,d],[h,d],[d,e]): s.tube(q,.018,r)
    s.box((X(.66),y,zz+.47),(.24,.09,.04),s.trim,.02); s.tube([(X(.55),y-.22,zz+.50),(X(.55),y+.22,zz+.50)],.012,s.trim)
C['kombi'].update(col=(.10,.17,.16),box=[],extra=familie,sitz=.44,sitz2=.62,tank=.87,see=.6)
def dickkopf(s,X):
    z=s.roof+.07; rack(s,X,.38,.90,z,.62,s.trim,6,.02); g=M('kan',(.13,.15,.05),rough=.6); red=M('kr',(.5,.03,.02),rough=.6)
    for i,(f,m) in enumerate(((.46,g),(.53,g),(.60,red))): s.box((X(f),.32,z+.19),(.17,.38,.34),m,.04)
    s.cyl((X(.76),-.10,z+.13),.35,.24,s.rub).rotation_euler=(0,0,0); s.box((X(-.03),0,.52),(.20,1.35,.16),s.trim,.03); s.cyl((X(-.045),0,.60),.075,.55,s.chrome)
    s.tube([(X(.23),-.86,1.05),(X(.29),-.88,1.35),(X(.335),-.84,s.roof-.02),(X(.335),-.84,s.roof+.25)],.045,s.trim)
    for y in (-.45,-.15,.15,.45): s.cyl((X(.355),y,s.roof+.12),.085,.06,s.lens,seg=30).rotation_euler=(0,math.pi/2,0); s.cyl((X(.355)+.032,y,s.roof+.12),.06,.02,s.led,seg=30).rotation_euler=(0,math.pi/2,0)
C['elk'].update(col=(.28,.10,.03),box=[C['elk']['box'][1]],dirt=1.25,extra=dickkopf,sitz=.46,sitz2=.64,see=.6)
def traum(s,X):
    f=[(.75,.05,.30),(.05,.55,.75),(.85,.80,.10)]
    for i,c in enumerate(f): s.decal('l',[(X(.10+.02*i),.47+.05*i),(X(.93),.55+.05*i),(X(.93),.585+.05*i),(X(.10+.02*i),.505+.05*i)],M('st%d'%i,c),off=.004,rnd=.02,n=110)
    s.box((X(.955),0,1.13),(.24,1.52,.035),s.paint,.015)
    for y in (.55,-.55): s.box((X(.955),y,1.02),(.14,.03,.20),s.paint,.01)
C['strada'].update(col=(.16,.03,.30),metal=.6,rim='Y',rimc=(.72,.72,.74),box=[],extra=traum,sitz=.52,see=.6,tank=.85)
def baustelle(s,X):
    o=M('or',(.85,.25,.0)); w=M('ws',(.8,.8,.78)); z=s.roof
    rack(s,X,.36,.90,z+.07,.70,s.trim,4,.02); al=M('alu',(.62,.63,.65),metal=1,rough=.3)
    for y0 in (.42,-.10):
        for y in (y0-.19,y0+.19): s.tube([(X(.30),y,z+.14),(X(.93),y,z+.14)],.026,al)
        for i in range(12): x=X(.32+.60*i/11); s.tube([(x,y0-.19,z+.14),(x,y0+.19,z+.14)],.016,al)
    for f in (.30,): s.cyl((X(f),0,z+.07),.085,.13,M('rkl',(1,.35,.0),emit=5)).rotation_euler=(0,0,0)
    n=17
    for i in range(n): a=.27+.70*i/n; b=.70/n; s.decal('l',[(X(a),.62),(X(a+b),.62),(X(a+b+.012),.76),(X(a+.012),.76)],o if i%2 else w,off=.005,rnd=.0,n=6)
    s.text('l','EILIGE BAUSTELLE',.70,.90,.135,M('tb',(.02,.02,.02)))
C['kasten'].update(col=(.62,.62,.58),dirt=1.15,extra=baustelle,van=1,sitz=.335,see=.6); C['kasten']['dec']=[d for d in C['kasten']['dec'] if d[0]!='l']
def taxi(s,X):
    y=M('ts',(1,.62,.03),emit=2.6); s.box((X(.50),0,s.roof+.12),(.17,.62,.17),y,.04); s.box((X(.50),0,s.roof+.03),(.20,.50,.05),s.trim,.02); s.flat('TAXI',(X(.50)+.088,0,s.roof+.12),(math.pi/2,0,math.pi/2),.16,M('tk',(.01,.01,.01)))
    s.text('l','TAXI',.45,.66,.19,M('tx',(.02,.02,.02))); s.text('l','rund um die Uhr',.63,.66,.085,M('tx2',(.02,.02,.02)))
C['limo'].update(col=(.72,.64,.42),metal=0,rim='10',extra=taxi,sitz=.47,sitz2=.62,see=.6,tank=.85)
def last(s,X):
    h=M('holz',(.30,.17,.07),rough=.8,coat=0); b=M('fass',(.03,.16,.40),rough=.4)
    s.box((X(.70),.32,1.42),(.72,.62,.56),h,.01); s.box((X(.70),.32,1.42),(.74,.05,.58),M('h2',(.20,.11,.045),rough=.8,coat=0),.005)
    for x,y in ((.86,.38),(.86,-.32),(.72,-.36)): s.cyl((X(x),y,1.52),.27,.76,b).rotation_euler=(0,0,0); 
    for x,y in ((.86,.38),(.86,-.32),(.72,-.36)): s.tube([(X(x)+.275*math.cos(t),y+.275*math.sin(t),1.58) for t in np.linspace(0,6.283,30)[:-1]],.014,b,True)
    for y in (-.48,-.16,.16,.48): s.cyl((X(.64),y,1.84),.09,.07,s.lens,seg=30).rotation_euler=(0,math.pi/2,0); s.cyl((X(.64)+.038,y,1.84),.065,.02,s.led,seg=30).rotation_euler=(0,math.pi/2,0)
C['pritsche'].update(col=(.50,.44,.30),dirt=1.35,extra=last,sitz=.43,see=.6)
def samurai(s,X):
    r=M('sr',(.62,.02,.02)); s.disc3('t',.20,0,.30,r,.005); s.decal('l',[(X(.08),.36),(X(.92),.40),(X(.92),.45),(X(.08),.41)],r,off=.004,rnd=.05,n=100)
C['vento'].update(col=(.76,.75,.71),metal=0,rimc=(.55,.38,.12),extra=samurai,tank=.84)
def pony(s,X):
    c=s.chrome
    for k in range(4):
        for sd in (1,-1): s.cyl((X(.205+.022*k),sd*.17,1.10),.035,.13,c,seg=20).rotation_euler=(0,.5,0)
    s.box((X(.235),0,1.06),(.46,.26,.12),s.trim,.03); s.tube([(X(.33),1.0,.24),(X(.72),1.0,.24)],.045,c); s.text('l','V8',.90,.72,.18,M('v8',(.75,.08,.02)))
C['dakota'].update(col=(.012,.012,.014),strc=(.80,.20,.0),extra=pony,sitz=.54,tank=.86)
def rally(s,X):
    roundel(s,'l',.44,.66,.22,'26',.27); flap(s,X); y=M('ry',(.85,.65,.0)); 
    s.decal('t',[(X(.05),-.62),(X(.27),-.30),(X(.27),.10),(X(.05),-.22)],y,off=.005,rnd=.02,n=22); s.text('t','26',.17,.38,.26,M('r2',(.9,.9,.88)))
C['rallye'].update(col=(.015,.08,.36),strc=(.85,.65,.0),dirt=1.0,extra=rally,sitz=.50,roofc=(.80,.80,.78),see=.6)
def vorstand(s,X):
    c=s.chrome; s.pline('l',[(.36,.955),(.60,.975),(.82,.99)],.010,c); s.pline('l',[(.22,.30),(.78,.30)],.012,c)
    for sd in (1,-1):
        s.tube([(X(.10),sd*.72,.80),(X(.10),sd*.72,1.16)],.008,c); f=M('fl',(.45,.02,.03),rough=.6); s.mesh('fahne',[(X(.10)-.24*i/8,sd*.72+.03*math.sin(i*1.1),1.15-.17*j) for i in range(9) for j in range(2)],[(2*i,2*i+2,2*i+3,2*i+1) for i in range(8)],f)
C['autobahn'].update(col=(.02,.035,.10),extra=vorstand,see=.22,sitz=.48,sitz2=.64,tank=.87)
def strom(s,X):
    b=M('ne',(.0,.55,1),emit=8); s.box((X(.51),s.hw-.035,.215),(1.95,.02,.022),b,.004); s.pline('l',[(.08,.72),(.30,.80),(.60,.80),(.95,.86)],.008,b)
    s.mesh('blitz',[(X(.47)+x,0,0) for x in (0,)]*3,[(0,1,2)],b); q=[(.10,.16),(-.03,.16),(-.10,-.02),(-.01,-.02),(-.06,-.18),(.11,.04),(.02,.04)]
    V=[]
    for u,t in q: h,_=s.cast('l',X(.42)-u*-1,.56+t); V.append((h.x,h.y+.008,h.z))
    s.mesh('blitz',V,[(0,1,2,3,6),(3,4,5,6)],b,False)
C['volta'].update(col=(.07,.085,.10),metal=.75,rimc=(.04,.04,.045),extra=strom,sitz=.47,sitz2=.63,see=.55,ledE=16)
def pferd(s,X):
    i=M('iv',(.80,.74,.58)); 
    for y in (-.13,.13): s.decal('t',[(X(.03),y-.06),(X(.28),y-.06),(X(.28),y+.06),(X(.03),y+.06)],i,off=.004,rnd=.0,n=24)
    roundel(s,'l',.47,.55,.17,'8',.24)
C['corsa'].update(col=(.40,.006,.008),extra=pferd,sitz=.50,see=.55,rimc=(.60,.46,.18),sitzc=(.40,.20,.09))
def tokio(s,X):
    n=M('un',(1,.05,.55),emit=16); L=s.p['L']
    for sd in (1,-1): s.tube([(X(.29),sd*.82,.135),(X(.73),sd*.82,.135)],.018,n)
    g=M('sg',(.60,.62,.66),metal=.9,rough=.25)
    for k in range(5): a=.30+.05*k; s.decal('l',[(X(a),.30),(X(a+.028),.30),(X(a+.095),.78),(X(a+.067),.78)],g,off=.004,rnd=.0,n=16)
C['touge'].update(col=(.045,.02,.12),metal=.85,rimc=(.75,.76,.78),extra=tokio,sitz=.52,see=.5)
def agent(s,X):
    c=s.chrome; s.pline('l',[(.43,.905),(.62,.925),(.80,.935)],.010,c); s.pline('l',[(.26,.24),(.77,.24)],.012,c)
    s.decal('l',[(X(.30),.62),(X(.40),.66),(X(.40),.685),(X(.30),.66)],c,off=.006,rnd=.1)
C['lumiere'].update(col=(.085,.09,.10),metal=.95,rimc=(.70,.70,.72),extra=agent,see=.15,sitz=.53,tank=.86)
def schrank(s,X):
    z=s.roof+.12; rack(s,X,.40,.92,z,.72,s.trim,7,.022); s.tube([(X(.10),.90,1.33),(X(.10),1.02,1.62),(X(.10)-.0,1.02,1.62)],.012,s.chrome); s.box((X(.76),.0,z+.17),(.95,1.0,.30),M('kiste',(.035,.036,.038),rough=.5),.05)
C['titan'].update(col=(.035,.045,.035),matt=.55,coat=.12,dirt=1.3,extra=schrank,sitz=.47,sitz2=.68,see=.5)
def stier(s,X):
    k=M('kc',(.012,.012,.014),rough=.3,coat=1); 
    for y in (-1,1): s.decal('t',[(X(.03),y*.10),(X(.19),y*.34),(X(.19),y*.42),(X(.03),y*.20)],k,off=.005,rnd=.0,n=20)
    s.box((X(.97),0,1.31),(.42,1.98,.03),k,.01)
    for y in (.62,-.62): s.box((X(.955),y,1.12),(.10,.04,.40),k,.01,(0,.35,0))
    for y in (.98,-.98): s.box((X(.97),y,1.27),(.46,.025,.24),k,.01)
    for i in range(4): s.box((X(.67+.05*i),0,1.035-.012*i),(.05,.95,.02),k,.005,(0,.35,0))
f=C['furia']; f.update(col=(.28,.62,.02),metal=.45,W=2.08,shr=.045,crease=.03,flare=.07,tapf=.12,bow=.07,tapr=.05,extra=stier,sitz=.47,see=.5); f['box']=[f['box'][0],f['box'][-1]]
f['cab']=[(.20,.68),(.41,1.04),(.48,1.075),(.56,1.06),(.92,.92)]
def theo(s,X): roundel(s,'l',.545,.60,.17,'71',.21); i=M('cr',(.78,.72,.55)); s.decal('t',[(X(.05),-.20),(X(.37),-.20),(X(.37),.20),(X(.05),.20)],i,off=.004,rnd=.0,n=26)
C['wolfram71'].update(extra=theo,sitz=.52,see=.62,sitzc=(.32,.14,.05),tank=.86)
for i,t in dict(kolibri='TASSE 2',mistral='PARTY 1',kombi='PAPA 04',strada='1992 S',kasten='EILT 1',limo='TAXI 24',elk='WOLGA 4').items(): C[i]['kz']=t

for i,z in dict(kombi=1.15,elk=1.10,kasten=1.05,titan=1.05,pritsche=1.02).items(): C[i]['zoom']=z
for i,t in dict(pritsche='TANK 3',vento='SAMU 88',kolibri_rs='GIFT 180').items(): C[i]['kz']=t
C['rallye']['dec']=[(d[0],d[1],d[2],dict(d[3],n=150)) if d[0]=='l' else d for d in C['rallye']['dec']]
