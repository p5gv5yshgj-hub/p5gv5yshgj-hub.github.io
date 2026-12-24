import math, copy, importlib.util, numpy as np
from mathutils import Vector
import fleet_neu as N
from fleet_neu import M, rack, roundel, ball, flap
from fleet_v1 import bar, rbar, lamp, plate, doors, hood, sill
sp=importlib.util.spec_from_file_location('roh','/home/claude/aa/fleet_v1.py'); R=importlib.util.module_from_spec(sp); sp.loader.exec_module(R); B=R.C
def heb(p,dz=0,kr=1,L=None,W=None):
    p=copy.deepcopy(p); z=lambda v:v+dz; b0=p['belt']
    p['top']=[(a,z(b)) for a,b in p['top']]; p['belt']=z(b0); p['gc']+=dz*.8
    if 'cab' in p: p['cab']=[(a,z(b if b<=b0 else b0+(b-b0)*kr)) for a,b in p['cab']]
    kw=(W or p['W'])/p['W']; D=[]
    for d in p['dec']:
        d=list(d); d[1]=[(a*kw if d[0] in 'fr' else a,(b*kw if d[0]=='t' else z(b))) for a,b in d[1]]; D.append(tuple(d))
    p['dec']=D; p['lin']=[(v,[(a,b if v=='t' else z(b)) for a,b in q],*o) for v,q,*o in p['lin']]; p['hand']=[(a,z(b)) for a,b in p.get('hand',[])]
    if p.get('mir'): p['mir']=(p['mir'][0],z(p['mir'][1]))
    p['rlamp']=[(a*kw,z(b),c) for a,b,c in p.get('rlamp',[])]; p['exh']=[(a*kw,z(b),c) for a,b,c in p.get('exh',[])]
    p['box']=[((b[0][0],b[0][1]*kw,z(b[0][2])),(b[1][0],b[1][1]*kw,b[1][2]),*b[2:]) for b in p.get('box',[])]
    if L: k=L/p['L']; p['wb']*=k; p['fo']*=k; p['L']=L
    if W: p['W']=W
    return p
def mk(p,**k): p=copy.deepcopy(p); p.update(k); return p
ohne=lambda p,*z: mk(p,box=[])
# ---- Grundformen
A={}
A['klein']=B['kolibri']; A['kompakt']=B['mistral']; A['kombi']=ohne(B['kombi']); A['limo']=B['limo']; A['coupe']=ohne(B['strada']); A['muscle']=B['dakota']; A['road']=B['vento']; A['gt']=B['lumiere']; A['super']=B['corsa']; A['hyper']=B['furia']; A['sportlimo']=B['autobahn']; A['klassik']=B['wolfram71']; A['strom']=B['volta']; A['tuner']=B['touge']; A['jeep']=ohne(B['elk'])
A['micro']=mk(heb(B['kolibri'],.03,1.06,L=2.78,W=1.58),r=.275,tapf=.20)
A['suv']=mk(heb(B['mistral'],.16,1.04,L=4.45,W=1.86),r=.36,clad=1,gap=.07,tapf=.18,tw=.24)
A['suvsport']=mk(heb(B['mistral'],.17,.92,L=5.05,W=2.0),r=.40,gap=.06,tapf=.18,tw=.28,flare=.06,hip=1.5,rimr=.76,rim='Y')
A['rs']=mk(heb(B['mistral'],-.05,.95,W=1.82),r=.33,flare=.07,hip=1.4,rimr=.76,rim='Y',tw=.24)
A['schnellkombi']=mk(heb(ohne(B['kombi']),-.06,.92,W=1.92),r=.36,flare=.07,hip=1.4,rimr=.77,rim='Y',tw=.26,tapf=.16)
A['kante']=mk(ohne(B['strada']),tapf=.08,tapr=.05,bow=.05,bowr=.04,shr=.04,crease=.022,crown=.01,rake=.0,csm=9,rim='5',flare=.03,dec=[bar(.22,.36,.66),bar(.48,.62,.80,'g'),lamp(.42,.74,.50,.60,rnd=.05,rim=(.006,'k')),lamp(.47,.60,.52,.58,'L',off=.01,rnd=.05),lamp(.44,.80,.66,.78,'r',v='r',rnd=.05),plate(.50),plate(.37,'f')])
A['kante5']=mk(heb(A['kante'],.02,1.08,L=3.75,W=1.64),cab=[(.27,.90),(.42,1.30),(.49,1.37),(.86,1.36),(.99,.95)],win=(.35,.93),pil=[(.62,.64)],csm=8,r=.29,rimr=.66)
A['kugel']=dict(L=4.05,W=1.62,r=.32,fo=.80,wb=2.40,gc=.20,tw=.16,col=(.4,.5,.2),metal=0,top=[(0,.48),(.07,.66),(.22,.88),(.33,.95),(.62,1.02),(.80,.98),(.93,.74),(1,.50)],tapf=.42,tapr=.42,tlf=1.0,tlr=1.1,bow=.12,bowr=.12,fend=.10,fendr=.10,flare=.12,hip=1.1,belt=.97,crease=0,shr=.16,
 cab=[(.30,.90),(.375,1.34),(.46,1.50),(.60,1.48),(.80,1.02)],win=(.35,.72),pil=[(.555,.575)],cw=.80,rw=.62,mir=(.33,1.02),mirm='c',rim='steel',rimr=.62,csm=26,rimc=(.75,.74,.70),dec=[lamp(.52,.62,.60,.78,'r',v='r',rnd=.9),bar(.36,.385,.60,'c'),plate(.46,'f')],rlamp=[(.52,.62,.095)],lin=doors(.36,.565,.97,.30),hand=[(.53,.86)],handm='c')
# ---- Bausteine fürs Aussehen
def band(c,z=.60,h=.10,a=.04,b=.96,slope=0,n=110): return lambda s,X: s.decal('l',[(X(a),z),(X(b),z+slope),(X(b),z+slope+h),(X(a),z+h)],M('b%s%s'%(c,z),c),off=.004,rnd=0,n=n)
def haube(c,y=.0,w=.20,a=.03,b=.27): return lambda s,X: s.decal('t',[(X(a),y-w),(X(b),y-w),(X(b),y+w),(X(a),y+w)],M('h%s%s'%(c,y),c),off=.005,rnd=0,n=26)
def dach(c,w=.20,a=None,b=None):
    def f(s,X):
        q=s.p['cab']; a1,b1=q[2][0]+.02,q[3][0]-.01; s.decal('t',[(X(a1),-w),(X(b1),-w),(X(b1),w),(X(a1),w)],M('dst%s'%(c,),c),off=.006,rnd=0,n=20,cab=True)
    return f
def zwei(c,y=.16,w=.07,b=.27): return lambda s,X: [haube(c,q,w,.03,b)(s,X) for q in (-y,y)]
def text(t,c,a=.47,z=.62,g=.18): return lambda s,X: s.text('l',t,a,z,g,M('t'+t,c))
def nr(n,a=.47,z=.62,r=.19): return lambda s,X: roundel(s,'l',a,z,r,str(n),r*1.25)
def streifen(c,n=5,a=.32,z=(.36,.80),w=.025,d=.05,sl=.06):
    def f(s,X):
        m=M('sr%s'%(c,),c)
        for k in range(n): q=a+d*k; s.decal('l',[(X(q),z[0]),(X(q+w),z[0]),(X(q+w+sl),z[1]),(X(q+sl),z[1])],m,off=.004,rnd=0,n=14)
    return f
def punkte(c,r=.075):
    def f(s,X):
        m=M('p%s'%(c,),c)
        for a,z in ((.33,.55),(.40,.74),(.47,.52),(.54,.72),(.62,.54),(.69,.72)): s.disc3('l',a,z,r,m)
        for a,y in ((.09,-.35),(.09,.30),(.17,0),(.22,-.45),(.22,.42)): s.disc3('t',a,y,r*1.2,m)
    return f
def karo(c,z=.40,rows=2,g=.055):
    def f(s,X):
        m=M('k%s'%(c,),c); L=s.p['L']; w=g*2/L
        for i in range(int(.62/w)):
            for j in range(rows):
                if (i+j)%2: q=.24+i*w; s.decal('l',[(X(q),z+j*g*2),(X(q+w),z+j*g*2),(X(q+w),z+j*g*2+g*2),(X(q),z+j*g*2+g*2)],m,off=.005,rnd=0,n=3)
    return f
def tricolor(cs,a=.36,w=.045,sl=.08):
    def f(s,X):
        for k,c in enumerate(cs): q=a+w*k; s.decal('l',[(X(q),.28),(X(q+w),.28),(X(q+w+sl),.86),(X(q+sl),.86)],M('tc%s'%(c,),c),off=.004,rnd=0,n=30)
    return f
def flammen(c=(1,.28,.0),c2=(1,.75,.05)):
    def f(s,X):
        for cc,k,o in ((c,1,.004),(c2,.62,.006)):
            m=M('fl%s'%(cc,),cc)
            for a,z,l in ((.06,.42,.30),(.10,.52,.42),(.06,.62,.36),(.22,.40,.34),(.26,.68,.26)):
                s.decal('l',[(X(a),z-.05*k),(X(a+l*k),z+.02),(X(a+l*k),z+.03),(X(a),z+.06*k)],m,off=o,rnd=.4,n=60)
    return f
def neon(c,e=14):
    def f(s,X):
        n=M('ne%s'%(c,),c,emit=e)
        for sd in (1,-1): s.tube([(X(.29),sd*s.hw*.88,s.p['gc']+.015),(X(.72),sd*s.hw*.88,s.p['gc']+.015)],.018,n)
    return f
def schweller(c,e=9): return lambda s,X: s.box((X(.51),s.hw-.04,s.p['gc']+.07),(s.p['wb']*.62,.02,.02),M('sw%s'%(c,),c,emit=e),.004)
def fluegel(c=(.012,.012,.014),h=.24,a=.95,w=.80):
    def f(s,X):
        m=M('flg%s'%(c,),c,rough=.3,coat=1); hh=s.cast('t',X(a),s.hw*w*.55,True)[0] if 'cab' in s.p else None; z=max(s.topf(X(a)),hh.z if hh else 0)-.02; W=s.hw*w
        s.box((X(a),0,z+h),(.30,W*2,.03),m,.01)
        for sd in (1,-1): s.box((X(a),sd*W*.62,z+h/2),(.16,.03,h),m,.01); s.box((X(a),sd*W,z+h),(.34,.02,.13),m,.005)
    return f
def lichter(n=4,z=.05,a=None):
    def f(s,X):
        q=a or s.p['cab'][1][0]+.02
        for i in range(n): y=(i-(n-1)/2)*.30; s.cyl((X(q),y,s.roof+.08+z),.085,.07,s.lens,seg=30).rotation_euler=(0,math.pi/2,0); s.cyl((X(q)+.038,y,s.roof+.08+z),.062,.02,s.led,seg=30).rotation_euler=(0,math.pi/2,0)
    return f
def dachding(art,a=.58,**k):
    def f(s,X):
        z=s.roof+.02; x=X(a); m=lambda n,c,**q: M(n+str(c),c,**q); up=lambda o: setattr(o,'rotation_euler',(0,0,0))
        if art=='ente':
            g=m('en',(1,.62,.0),coat=1); ball(s,(x,0,z+.17),.20,g); ball(s,(x+.16,0,z+.40),.13,g); s.box((x+.31,0,z+.39),(.12,.11,.04),m('sn',(.95,.18,.0)),.02); [ball(s,(x+.26,q,z+.45),.022,s.line) for q in (-.06,.06)]; s.box((x-.20,0,z+.25),(.14,.16,.08),g,.03,(0,.5,0))
        elif art=='schild':
            c=k.get('c',(.9,.1,.05)); s.box((x,0,z+.13),(.15,k.get('b',.70),.21),m('sc',c,emit=k.get('e',1.2)),.03); s.flat(k['t'],(x+.079,0,z+.13),(math.pi/2,0,math.pi/2),k.get('g',.15),m('sct',k.get('tc',(.95,.95,.92)),emit=.6))
        elif art=='ski':
            rack(s,X,a-.10,a+.12,z+.06,.60,s.chrome,2)
            for i,c in enumerate(((.9,.1,.1),(.9,.1,.1),(.1,.4,.9),(.1,.4,.9))): y=-.42+.16*i; q=m('ski',c); s.box((x,y,z+.11),(1.7,.09,.02),q,.005); s.tube([(x+.84,y,z+.11),(x+.95,y,z+.14),(x+1.02,y,z+.22)],.02,q)
        elif art=='surf':
            rack(s,X,a-.10,a+.12,z+.06,.60,s.trim,2)
            for y,c,c2 in ((.26,(.95,.80,.35),(.9,.2,.1)),(-.24,(.1,.6,.65),(.95,.95,.9))):
                V=[(x+1.05*math.cos(t),y+.25*math.sin(t)*(1-.25*math.cos(t)),z+.13+.05*math.cos(t)**2) for t in np.linspace(0,2*math.pi,41)[:-1]]; V2=[(p[0],p[1],p[2]-.05) for p in V]; n=len(V); s.mesh('sb',V+V2,[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m('sb',c,coat=1),False); s.box((x,y,z+.135),(1.9,.03,.055),m('sb2',c2),.002)
        elif art=='zelt':
            s.box((x,0,z+.10),(1.3,1.15,.10),s.trim,.03); t=m('ze',k.get('c',(.75,.35,.05)),rough=.9); s.mesh('z',[(x-.6,-.55,z+.15),(x+.6,-.55,z+.15),(x+.6,.55,z+.15),(x-.6,.55,z+.15),(x-.55,0,z+.85),(x+.55,0,z+.85)],[(0,1,5,4),(2,3,4,5),(1,2,5),(3,0,4)],t,False)
        elif art=='tanne':
            g=m('ta',(.02,.12,.04),rough=.9); s.cyl((x-.75,0,z+.12),.05,.4,m('st',(.2,.1,.04))).rotation_euler=(0,math.pi/2,0)
            import bpy
            for i in range(4): bpy.ops.mesh.primitive_cone_add(vertices=14,radius1=.36-.07*i,radius2=.04,depth=.55,location=(x-.45+.36*i,0,z+.34),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.data.materials.append(g); s.obs.append(o)
        elif art=='box':
            s.box((x,0,z+.20),(1.65,.80,.30),m('bx',k.get('c',(.03,.03,.035)),coat=1,rough=.25),.12); rack(s,X,a-.12,a+.12,z+.04,.60,s.chrome,2)
        elif art=='koffer':
            rack(s,X,a-.14,a+.16,z+.05,.55,s.chrome,4)
            for dx,y,c,h in ((.32,.22,(.35,.15,.05),.24),(.30,-.28,(.06,.18,.25),.28),(-.25,.0,(.45,.30,.12),.22),(-.2,.02,(.4,.05,.05),.40)): s.box((x+dx,y,z+.08+h/2+(.2 if h==.40 else 0)*0),(.48,.44,h),m('kf',c,rough=.6),.03)
        elif art=='sirene':
            s.box((x,0,z+.06),(.24,1.05,.05),s.trim,.02); [s.box((x,q,z+.12),(.20,.36,.10),m('si',k.get('c',(1,.45,0)),emit=5),.03) for q in (-.30,.30)]
        elif art=='kanu':
            rack(s,X,a-.12,a+.12,z+.05,.55,s.trim,2); g=m('ka',k.get('c',(.75,.10,.04)),coat=1); n=24; V=[]
            for i in range(n+1):
                t=i/n*2-1; w=.34*(1-t*t)**.6+.01; h=.30*(1-.2*t*t)
                V+=[(x+1.35*t,w*math.cos(q),z+.10+h*math.sin(q)) for q in np.linspace(0,math.pi,9)]
            s.mesh('kn',V,[(i*9+j,(i+1)*9+j,(i+1)*9+j+1,i*9+j+1) for i in range(n) for j in range(8)],g)
        elif art=='ohren':
            c=k.get('c',(.05,.05,.05)); import bpy
            for sd in (1,-1): bpy.ops.mesh.primitive_cone_add(vertices=20,radius1=.15,radius2=.01,depth=.32,location=(x,sd*.42,z+.13)); o=bpy.context.object; o.scale=(.5,1,1); o.data.materials.append(m('oh',c)); s.obs.append(o)
        elif art=='finne':
            s.mesh('fin',[(x+.25,-.02,z),(x-.35,-.02,z),(x-.30,-.01,z+.36),(x+.25,.02,z),(x-.35,.02,z),(x-.30,.01,z+.36)],[(0,1,2),(5,4,3),(0,2,5,3),(1,4,5,2)],s.paint,False)
        elif art=='krone':
            g=m('kr',(1,.65,.12),metal=1,rough=.2); up(s.cyl((x,0,z+.08),.24,.14,g))
            for i in range(7): t=i/7*6.283; import bpy; bpy.ops.mesh.primitive_cone_add(vertices=10,radius1=.06,radius2=.005,depth=.18,location=(x+.21*math.cos(t),.21*math.sin(t),z+.22)); o=bpy.context.object; o.data.materials.append(g); s.obs.append(o); ball(s,(x+.21*math.cos(t),.21*math.sin(t),z+.32),.025,m('pe',(.7,.02,.05)))
        elif art=='korb':
            up(s.cyl((x,0,z+.14),.27,.26,m('ko',(.40,.24,.09),rough=.9))); [ball(s,(x+.12*math.cos(t),.12*math.sin(t),z+.29),.075,m('ap',c)) for t,c in ((0,(.6,.05,.03)),(2.1,(.5,.6,.05)),(4.2,(.8,.4,.03)))]
        elif art=='schuessel':
            up(s.cyl((x,0,z+.12),.03,.24,s.chrome)); ball(s,(x,0,z+.36),.17,m('ss',(.8,.8,.82),rough=.3)); s.tube([(x,0,z+.36),(x+.32,0,z+.52)],.012,s.chrome)
        elif art=='kaktus':
            g=m('kk',(.06,.28,.08),rough=.8); up(s.cyl((x,0,z+.07),.17,.14,m('tp',(.55,.20,.08)))); s.tube([(x,0,z+.12),(x,0,z+.55)],.075,g); s.tube([(x,0,z+.30),(x,.17,z+.30),(x,.17,z+.46)],.045,g); s.tube([(x,0,z+.24),(x,-.16,z+.24),(x,-.16,z+.38)],.045,g)
    return f
def fahnen(c): 
    def f(s,X):
        for sd in (1,-1): s.tube([(X(.12),sd*.70,s.topf(X(.12))),(X(.12),sd*.70,s.topf(X(.12))+.34)],.008,s.chrome); s.mesh('fh',[(X(.12)-.24*i/8,sd*.70+.03*math.sin(i*1.1),s.topf(X(.12))+.33-.17*j) for i in range(9) for j in range(2)],[(2*i,2*i+2,2*i+3,2*i+1) for i in range(8)],M('fh%s'%(c,),c,rough=.6))
    return f
def rohre(s,X):
    for sd in (1,-1): s.tube([(X(.32),sd*(s.hw+.02),.22),(X(.70),sd*(s.hw+.02),.22)],.042,s.chrome)
def lader(s,X):
    s.box((X(.22),0,s.topf(X(.22))+.09),(.42,.34,.16),s.chrome,.03); s.box((X(.21),0,s.topf(X(.21))+.21),(.34,.26,.07),s.trim,.02)
Z=[]; C={}
def car(id,ort,name,bj,st,an,re,ps,sec,v,h,arch,col,*fx,sp=None,**k):
    p=copy.deepcopy(A[arch]); p['col']=col; p.setdefault('see',.55); w=p['win']; 
    if arch!='road': p['sitz']=k.pop('sitz',(w[0]+w[1])/2-(.06 if w[1]-w[0]>.42 else .0)); 
    if w[1]-w[0]>.52: p['sitz2']=(w[0]+w[1])/2+.13
    p['tank']=.86; p.update(k); p['extra']=lambda s,X: [f(s,X) for f in fx]; C[id]=p; Z.append((id,ort,name,bj,st,an,re,(ps,sec,v),h,sp))
F_,H_,A_='Front','Heck','Allrad'; S_,L_,G_='Straße','Semi-Slick','Gelände'
W=(.82,.82,.80); K=(.012,.012,.014); ROT=(.55,.02,.02); GOLD=(.60,.40,.12)
# ===== Serie
car('golf','Wolfsburg','Der Volksheld',2013,0,F_,S_,150,8.6,216,75,'kompakt',(.28,.30,.32),band(ROT,.50,.05),text('HELD',W,.46,.66,.20),metal=.8,kz='HELD 7')
car('golf1','Wolfsburg','Urvater',1976,0,F_,S_,110,9.2,182,78,'kante5',(.60,.62,.10),karo(K,.36,1,.045),dachding('koffer',.66),metal=0,kz='OPA 76',rim='steel',rimc=(.6,.6,.6))
car('passat','Emden','Dienstwagen',2015,0,F_,S_,150,8.9,216,71,'kombi',(.05,.06,.075),dachding('box',.62),text('km 412.000',(.6,.6,.6),.80,.66,.085),metal=.8,see=.35,kz='FIRMA 1')
car('up','Bratislava','Stadtfloh',2012,0,F_,S_,75,13.2,171,72,'micro',(.80,.22,.02),punkte(K,.07),metal=0,kz='FLOH 1')
car('kaefer','Wolfsburg','Krabbeltier',1972,0,H_,S_,50,18.7,130,62,'kugel',(.42,.62,.50),dachding('korb',.52),text('1972',W,.46,.70,.13),see=.65,kz='KRABB 1')
car('tiguan','Wolfsburg','Elternabend',2016,0,A_,S_,150,9.3,200,66,'suv',(.16,.05,.07),dachding('ski',.60),text('BABY AN BORD',W,.66,.80,.085),metal=.7,kz='ELTERN 3')
car('astra','Rüsselsheim','Blitzableiter',2018,0,F_,S_,125,9.5,205,72,'kompakt',(.02,.10,.16),dachding('schuessel',.60),streifen((.95,.80,.10),2,.38,(.34,.84),.03,.06,-.05),metal=.6,kz='BLITZ 5',zoom=1.1)
car('corsaf','Rüsselsheim','Fahrschule',2020,0,F_,S_,100,9.9,194,73,'klein',(.78,.78,.76),dachding('schild',.50,t='FAHRSCHULE',c=(.02,.16,.60),b=1.0),band((.02,.16,.60),.42,.08),text('3. Versuch',(.02,.16,.60),.45,.64,.13),metal=0,kz='UEB 3')
car('manta','Bochum','Fuchsschwanz',1977,0,H_,S_,110,10,187,70,'kante',(.85,.42,.0),haube(K,0,.40),band(K,.36,.12),fluegel(K,.14),lambda s,X:(s.tube([(X(.90),.75,s.topf(X(.90))),(X(.93),.80,s.topf(X(.9))+.85)],.008,s.trim),s.tube([(X(.93),.80,s.topf(X(.9))+.85),(X(.955),.80,s.topf(X(.9))+.72),(X(.96),.80,s.topf(X(.9))+.55)],.045,M('fuchs',(.45,.16,.03),rough=1))),metal=0,rim='5',rimc=(.7,.7,.7),kz='BO MA 77')
car('capri','Köln','Kölsche Jung',1981,0,H_,S_,160,8,210,70,'kante',(.50,.02,.02),band(W,.30,.20),text('KÖLLE',ROT,.47,.40,.14),dachding('schild',.52,t='ALAAF',c=(.02,.10,.45),b=.85,g=.17),metal=.2,rim='Y',rimc=(.7,.7,.7),kz='K 1111')
car('focus','Saarlouis','Kurvenkumpel',2014,0,F_,S_,125,11,193,77,'kompakt',(.02,.30,.55),band(W,.40,.07,slope=.22),band((.95,.45,.0),.50,.04,slope=.22),metal=.6,kz='KURVE 9')
car('fiesta','Köln','Fräulein Flott',2017,0,F_,S_,100,10.5,183,77,'klein',(.70,.05,.22),punkte(W,.055),dach(W,.22),metal=.3,mirm='w',kz='FLOTT 1',rim='7')
car('mini','Oxford','Kleiner Lord',2014,0,F_,S_,136,7.9,210,81,'klein',(.02,.16,.10),nr(1,.45,.60,.17),dachding('krone',.55),zwei(W,.30,.05),metal=.5,roofc=W,mirm='w',kz='LORD 1',zoom=1.1,rim='10')
car('a3','Ingolstadt','Ringträger',2020,0,F_,S_,150,8.4,224,77,'kompakt',(.44,.40,.34),lambda s,X:[s.tube([(X(.40+.04*i)+.11*math.cos(t),s.cast('l',X(.40+.04*i)+.11*math.cos(t),.64+.11*math.sin(t))[0].y+.012,.64+.11*math.sin(t)) for t in np.linspace(0,6.283,30)[:-1]],.012,M('go',(1,.65,.15),metal=1,rough=.2),True) for i in (0,3)],band(K,.33,.05),metal=.9,kz='RING 1',rim='5d')
car('a4','Ingolstadt','Außendienst',2015,0,F_,S_,190,7.9,231,75,'schnellkombi',(.36,.38,.41),text('TERMIN 14 UHR',K,.50,.64,.10),dachding('koffer',.64),metal=.9,rim='10',see=.4,kz='TERMIN 14')
car('b1','Leipzig','Einser-Schüler',2019,0,F_,S_,140,8.5,213,78,'kompakt',(.03,.16,.55),text('1+',W,.46,.62,.36),haube(W,-.35,.05),metal=.6,rim='Y',kz='NOTE 1')
car('a200','Rastatt','Sternchen',2018,0,F_,S_,163,8,225,76,'kompakt',(.62,.60,.56),lambda s,X:[s.text('l','*',a,z,g,M('gs',(.95,.65,.12),metal=.6)) for a,z,g in ((.33,.62,.30),(.42,.48,.42),(.50,.70,.26),(.60,.50,.36),(.68,.68,.30))],metal=.8,rim='5d',kz='STERN 8')
car('smart','Hambach','Parklücke',2007,0,H_,S_,71,13.3,145,66,'micro',(.80,.62,.05),haube(K,0,.62,.03,.17),text('PASST!',K,.47,.62,.22),metal=0,L=2.55,wb=1.72,fo=.42,roofc=K,kz='P 50')
car('panda','Turin','Bergziege',2012,0,A_,G_,85,12.1,166,66,'klein',(.62,.54,.38),dachding('ohren',.40,c=(.35,.28,.18)),dachding('tanne',.68),metal=0,dirt=1.05,clad=1,kz='MEEEH 4',zoom=1.14)
car('clio','Flins','Croissant',2012,0,F_,S_,90,12.2,182,74,'klein',(.50,.27,.07),tricolor(((.02,.08,.45),W,(.60,.02,.03)),.38,.05),dachding('korb',.55),metal=.2,kz='CAFE 2',rim='10')
car('twingo','Frankreich','Quietscheente',1996,0,F_,S_,58,13.4,151,68,'micro',(.02,.42,.58),dachding('ente',.55),punkte((.85,.92,.95),.05),metal=0,L=3.35,wb=2.2,kz='QUAK 1',zoom=1.1)
car('p208','Frankreich','Kleiner Löwe',2019,0,F_,S_,100,9.9,188,75,'klein',(.80,.45,.02),streifen((.30,.10,.01),7,.27,(.42,.84),.018,.055,.03),metal=.4,rim='Y',roofc=K,kz='ROAR 8',L=3.95,wb=2.5)
car('yaris','Japan','Sparfuchs',2020,0,F_,S_,116,9.7,175,72,'klein',(.68,.24,.04),haube(W,0,.22),band(W,.24,.14),text('3,8 L',W,.46,.62,.20),dachding('ohren',.44,c=(.15,.05,.01)),metal=.1,kz='SPAR 38')
car('corolla','Japan','Weltbürger',2019,0,F_,S_,122,10.9,180,72,'limo',(.02,.24,.34),dachding('koffer',.56),lambda s,X:[s.disc3('l',a,.64,.07,M('fz%d'%i,c)) for i,(a,c) in enumerate(((.36,ROT),(.41,W),(.46,(.0,.3,.1)),(.52,(.9,.6,.0)),(.58,(.02,.1,.5)),(.64,(.4,.1,.45))))],metal=.6,kz='WELT 12')
car('jimny','Japan','Kleiner Kletterer',2018,0,A_,G_,102,11.9,145,60,'jeep',(.42,.48,.08),dachding('zelt',.66),lichter(3),L=3.55,W=1.62,wb=2.2,fo=.68,r=.34,dirt=1.3,metal=0,kz='KLETT 1',zoom=1.32)
car('duster','Rumänien','Karpatenwolf',2021,0,A_,S_,150,10.4,198,66,'suv',(.20,.22,.23),dachding('ohren',.38,c=(.07,.07,.08)),streifen((.85,.85,.82),3,.40,(.40,.88),.012,.03,-.05),metal=.5,dirt=1.25,kz='WOLF 13')
car('sandero','Rumänien','Preisbrecher',2021,0,F_,S_,90,11.7,178,69,'klein',(.70,.68,.62),dachding('schild',.52,t='-50 %',c=(.85,.05,.03),b=.75,g=.19),text('SALE',ROT,.46,.60,.28),metal=0,rim='steel',kz='BILLIG 1',L=3.95,wb=2.5)
car('i30','Tschechien','Morgenruhe',2017,0,F_,S_,140,8.9,210,73,'kompakt',(.50,.30,.42),haube((.90,.62,.42),0,.34),dachding('surf',.60),metal=.6,kz='RUHE 6')
car('leon','Katalonien','Löwenherz',2018,0,F_,S_,150,8,215,78,'kompakt',(.62,.05,.03),band((.95,.62,.05),.34,.05),band((.95,.62,.05),.44,.05),nr(9,.46,.64,.16),metal=.5,rim='Y',rimc=GOLD,kz='LEO 9')
car('id3','Sachsen','Stiller Sachse',2020,0,H_,S_,204,7.3,160,75,'kompakt',(.76,.78,.78),schweller((.1,.9,.6)),streifen((.08,.60,.42),9,.66,(.40,.92),.010,.022,.02),text('pssst',(.08,.60,.42),.44,.64,.20),metal=.2,roofc=K,kz='LEISE 3',ledE=13,rim='5d')
car('zoe','Frankreich','Steckdose',2019,0,F_,S_,135,9.5,140,71,'klein',(.02,.26,.60),lambda s,X:s.tube([(X(.80)+.1*math.sin(t*2),s.hw*.86+.05*math.cos(t),.95-.035*t) for t in np.linspace(0,14,60)],.022,M('kab',(.95,.45,.0))),text('100 %',W,.45,.62,.20),schweller((.1,.6,1)),metal=.5,kz='VOLT 9',L=3.9,wb=2.45)
car('i3','Leipzig','Raumkapsel',2013,0,H_,S_,170,7.3,150,74,'micro',(.70,.70,.70),dachding('schuessel',.60),band(K,.30,.30,.26,.80),schweller((.2,.5,1)),L=3.8,wb=2.45,W=1.72,r=.33,metal=.3,roofc=K,kz='ORBIT 3',zoom=1.12)
# ===== Sport
E=lambda *a:a
eck=E('Eckenbeißer','+5 Handling in engen Ecken','handling',5,'ecke'); tro=E('Kurvengefühl','+4 Handling bei trockener Straße','handling',4,'trocken'); ers=E('Vollgas-Start','+8 Beschleunigung in Runde 1','beschl',8,'erste'); spt=E('Ohne Sperre','+8 Tempo ab der Hälfte','tempo',8,'spaet'); brg=E('Bergsteiger','+5 Beschleunigung bergauf','beschl',5,'berg'); let=E('Schlussspurt','+6 Beschleunigung in der letzten Runde','beschl',6,'letzte'); reg=E('Regentänzer','+6 Handling bei Regen','handling',6,'regen'); lh=E('Spätbremser','+5 Handling in der letzten Runde','handling',5,'letzte'); hh=E('Eingefahren','+5 Handling ab der Hälfte','handling',5,'spaet'); sch=E('Staubfresser','+6 Handling auf Schotter','handling',6,'schotter')
car('b3','München','Linke Spur',2019,1,H_,S_,190,6.8,235,80,'limo',(.05,.09,.20),band((.80,.80,.80),.34,.02),text('PLATZ DA',W,.47,.64,.14),sp=spt,metal=.8,rim='Y',kz='LINKS 3',see=.35)
car('gti7','Wolfsburg','Karohemd',2017,1,F_,S_,245,6.2,250,84,'rs',(.66,.66,.64),karo(ROT,.34,3,.05),haube(ROT,-.40,.05),sp=eck,metal=.1,kz='KARO 7',rimc=K)
car('golfr','Wolfsburg','Wolfsrudel',2020,1,A_,S_,320,4.7,250,86,'rs',(.10,.12,.14),dachding('ohren',.42,c=(.05,.06,.07)),streifen((.30,.55,.70),4,.36,(.36,.82),.014,.035,-.06),neon((.15,.5,1),7),sp=reg,metal=.9,kz='RUDEL 4',rimc=(.6,.6,.62))
car('civicr','Swindon','Flügelmonster',2017,1,F_,L_,320,5.8,272,89,'rs',(.36,.02,.40),fluegel(K,.42,.94,.95),streifen((.1,.9,.4),4,.34,(.34,.80),.03,.07,.05),sp=eck,metal=.5,kz='FLUG 1',rimc=(.1,.9,.4))
car('megane','Dijon','Tricolore',2018,1,F_,L_,300,5.7,260,88,'rs',(.80,.80,.78),tricolor(((.02,.08,.50),W,(.62,.02,.03)),.20,.09,.14),nr(14,.62,.60,.17),fluegel((.62,.02,.03),.16),sp=lh,metal=0,kz='ALLEZ 1',rimc=(.02,.08,.5))
car('i30n','Korea','Nürburg-Schüler',2017,1,F_,S_,275,6.1,250,86,'rs',(.22,.52,.72),band(ROT,.22,.05),text('20,8 KM',W,.46,.62,.16),fluegel(K,.15),haube(K,0,.45),sp=hh,metal=.1,kz='RING 208',rimc=(.35,.35,.36))
car('formentor','Barcelona','Kupferkopf',2020,1,A_,S_,310,4.9,250,82,'suv',(.05,.07,.075),band((.65,.27,.10),.52,.05),haube((.65,.27,.10),0,.30),sp=reg,matt=.5,coat=.15,rimc=(.65,.27,.10),rim='Y',kz='KUPFER 5',clad=0,see=.35)
car('s3','Ingolstadt','Stiller Ring',2020,1,A_,S_,310,4.8,250,84,'rs',(.50,.52,.12),band(K,.30,.09),streifen(K,3,.60,(.40,.84),.02,.05,.05),sp=reg,metal=.6,kz='STILL 3',roofc=K)
car('rs3','Ingolstadt','Fünfzylinder-Oper',2021,1,A_,S_,400,3.8,250,87,'rs',(.03,.30,.16),text('1-2-4-5-3',(.95,.75,.2),.46,.62,.17),fluegel(K,.13),flammen(),sp=ers,metal=.6,kz='OPER 5',rimc=GOLD)
car('m2','Leipzig','Halbstarker',2018,1,H_,S_,410,4.4,250,88,'coupe',(.05,.32,.62),flammen((.9,.9,.9),(.05,.32,.62)),fluegel(K,.10),sp=ers,metal=.6,rim='Y',rimc=K,flare=.07,r=.33,kz='STARK 2')
car('m3e30','München','Tourenmeister',1986,1,H_,L_,200,6.7,235,85,'kante',(.80,.80,.76),nr(86,.47,.60,.20),band((.05,.35,.65),.30,.06),band((.35,.05,.35),.36,.06),band(ROT,.42,.06),fluegel(W,.26,.94,.78),sp=eck,metal=0,rim='m',rimc=GOLD,kz='1986 M',flare=.06)
car('m3e46','München','Reihensechser',2000,1,H_,S_,343,5.2,250,88,'coupe',(.60,.28,.02),lambda s,X:[s.disc3('l',.36+.045*i,.62,.055,M('zy',K)) for i in range(6)],zwei(K,.30,.05),sp=tro,metal=.6,rim='Y',rimc=(.5,.5,.52),flare=.06,kz='SECHS 6',tapf=.24)
car('a45','Affalterbach','Taschenrakete',2019,1,A_,S_,421,3.9,270,87,'rs',(.55,.57,.60),haube(ROT,0,.50,.03,.12),band(ROT,.24,.14,.70,.97),text('3-2-1',ROT,.46,.62,.24),fluegel(ROT,.22),sp=ers,metal=.9,kz='RAKET 1',rimc=ROT)
car('c63','Affalterbach','Donnerwetter',2015,1,H_,S_,510,4,250,83,'sportlimo',(.16,.17,.20),streifen((.95,.85,.25),2,.40,(.34,.88),.035,.08,-.07),rohre,sp=let,metal=.4,matt=.5,coat=.1,kz='BUMM 63')
car('z4','Graz','Offen für alles',2018,1,H_,S_,340,4.5,250,85,'road',(.02,.42,.40),band(W,.38,.03),dachding('ente',.90) if 0 else haube(W,.30,.05),text('OFFEN',W,.50,.60,.16),sp=tro,metal=.7,rimc=(.6,.6,.62),L=4.25,wb=2.5,kz='OFFEN 4')
car('supra','Japan','Drachentöter',2019,1,H_,S_,340,4.3,250,87,'tuner',(.62,.66,.68),flammen((.05,.45,.15),(.55,.85,.10)),sp=hh,metal=.5,rimc=K,kz='DRACHE 9')
car('gt86','Japan','Driftschüler',2012,1,H_,S_,200,7.6,226,87,'coupe',(.72,.20,.30),text('QUER',W,.47,.60,.30),fluegel(W,.30),band(K,.24,.07),sp=eck,metal=.1,rim='6',rimc=W,kz='QUER 86',tapf=.26)
car('z370','Japan','Zornröschen',2009,1,H_,S_,328,5.3,250,84,'coupe',(.30,.01,.05),lambda s,X:[ball(s,(X(a),y,s.topf(X(a))+.03),.07,M('ro',(.75,.03,.12),rough=.7)) for a,y in ((.10,-.35),(.14,-.22),(.18,-.38),(.12,-.10),(.20,-.15))],band((.05,.25,.08),.50,.03,slope=.10),sp=lh,metal=.6,rim='7',rimc=(.55,.55,.57),kz='DORN 7',tapf=.28)
car('wrx','Japan','Schotterwelle',2014,1,A_,G_,300,5.2,255,86,'limo',(.02,.40,.34),band((.75,.90,.85),.36,.05,slope=.10),band((.75,.90,.85),.46,.05,slope=.10),band((.75,.90,.85),.56,.05,slope=.10),fluegel((.02,.40,.34),.34),flap,sp=sch,metal=.3,dirt=1.05,rim='10',rimc=W,kz='WELLE 4')
car('evo','Japan','Zehnte Stufe',2008,1,A_,L_,295,5.4,242,88,'limo',(.50,.02,.02),nr(10,.45,.62,.20),fluegel(K,.36),lichter(2),streifen(W,5,.60,(.38,.80),.02,.045,.05),sp=eck,metal=.1,rim='6',rimc=(.5,.5,.5),kz='STUFE 10')
car('cayman','Zuffenhausen','Kleiner Bruder',2016,1,H_,S_,300,5.1,275,92,'gt',(.80,.55,.03),band(K,.26,.06),text('auch schnell',K,.50,.58,.12),sp=tro,metal=.2,rim='5',rimc=K,L=4.38,kz='KLEIN 2')
car('jcw','Oxford','Frecher Lord',2015,1,F_,L_,231,6.3,246,85,'klein',(.04,.05,.05),nr(37,.46,.60,.19),zwei(ROT,.30,.09),dachding('krone',.52),lichter(4,-.03,.33),sp=eck,metal=.3,roofc=ROT,mirm='r',flare=.06,r=.30,rim='Y',rimc=W,kz='FRECH 1',zoom=1.1)
car('a110','Dieppe','Bergfloh',2017,1,H_,S_,252,4.5,250,92,'klassik',(.05,.22,.42),punkte(W,.05),zwei(W,.20,.05,.36),sp=brg,metal=.6,rim='10',rimc=(.6,.6,.62),L=4.18,kz='FLOH 110',box=[])
car('camaro','Detroit','Route 66',2016,1,H_,S_,453,4.4,250,79,'muscle',(.40,.10,.03),lader,rohre,lambda s,X:s.text('l','66',.47,.62,.34,M('r66',(.85,.80,.65))),sp=ers,metal=.5,strc=(.85,.80,.65),rimc=(.75,.75,.76),box=[],kz='RT 66')
car('v60p','Göteborg','Elchtest',2016,1,A_,S_,367,4.8,250,82,'schnellkombi',(.02,.34,.62),lambda s,X:[s.tube([(X(.42),sd*.18,s.roof),(X(.42),sd*.42,s.roof+.28),(X(.42),sd*.62,s.roof+.52)],.032,M('gw',(.45,.30,.15),rough=.8)) and s.tube([(X(.42),sd*.42,s.roof+.28),(X(.40),sd*.38,s.roof+.52)],.026,M('gw',(.45,.30,.15),rough=.8)) and s.tube([(X(.42),sd*.52,s.roof+.40),(X(.44),sd*.76,s.roof+.42)],.026,M('gw',(.45,.30,.15),rough=.8)) for sd in (1,-1)],band((.95,.75,.05),.40,.07),sp=reg,metal=.3,kz='ELCH 6',zoom=1.05)
car('octars','Böhmen','Schneller Einkauf',2017,1,F_,S_,245,6.6,250,81,'schnellkombi',(.10,.45,.12),dachding('korb',.60),text('KASSE 3',W,.46,.62,.17),band(K,.26,.06),sp=let,metal=.5,rimc=K,kz='KASSE 3')
# ===== Selten
car('rs6','Neckarsulm','Kinder an Bord',2019,2,A_,S_,600,3.6,250,86,'schnellkombi',(.34,.35,.36),dachding('box',.62,c=(.75,.12,.02)),text('RUHE DAHINTEN',(.80,.12,.02),.50,.62,.115),fluegel(K,.03),sp=spt,matt=.55,coat=.08,metal=.5,rimc=K,kz='KITA 6',see=.35)
car('p911','Zuffenhausen','Zahnarztliebling',2019,2,H_,S_,450,3.7,308,92,'gt',(.72,.78,.78),band((.10,.62,.60),.32,.05),text('BITTE LÄCHELN',(.10,.62,.60),.52,.58,.10),sp=tro,metal=.4,rim='5',rimc=(.6,.6,.62),L=4.5,kz='ZAHN 32')
car('gt3','Zuffenhausen','Nordschleifen-König',2021,2,H_,L_,510,3.4,318,97,'gt',(.10,.50,.62),fluegel(K,.36,.93,.90),dachding('krone',.60),nr(7,.52,.58,.17),haube(K,0,.45,.03,.20),sp=lh,metal=.1,rim='Y',rimc=GOLD,L=4.55,kz='6:55')
car('taycan','Zuffenhausen','Stromsportler',2019,2,A_,S_,761,2.8,260,89,'strom',(.62,.20,.38),schweller((1,.3,.6)),streifen((1,.75,.85),6,.60,(.36,.86),.012,.03,.05),sp=ers,metal=.7,kz='WATT 761',rimc=(.6,.6,.62),belt=.98)
car('plaid','Kalifornien','Karierter Blitz',2021,2,A_,S_,1020,2.1,322,83,'strom',(.20,.01,.03),karo((.55,.05,.06),.34,4,.05),schweller((1,.1,.1)),sp=ers,metal=.6,kz='KARO 1020',rim='7',rimc=K)
car('m4csl','Garching','Leichtgewicht',2022,2,H_,L_,550,3.7,307,94,'tuner',(.55,.55,.52),haube(K,0,.42),dach(K,.40),band(ROT,.20,.03),text('-100 KG',ROT,.47,.60,.16),sp=hh,metal=.2,rimc=GOLD,kz='LEICHT 4')
car('amggt','Affalterbach','Lange Haube',2017,2,H_,L_,585,3.6,318,91,'gt',(.18,.42,.05),zwei(K,.18,.08,.42),fluegel(K,.24,.94,.84),sp=let,matt=.45,coat=.2,metal=.7,rimc=K,rim='Y',kz='LANG 585')
car('r8','Neckarsulm','Zehn Töpfe',2019,2,A_,S_,620,3.1,331,91,'super',(.75,.76,.77),lambda s,X:[s.disc3('l',.34+.035*(i%5),.46+.14*(i//5),.045,M('to',(.02,.12,.5))) for i in range(10)],fluegel(K,.12),sp=reg,metal=.9,rim='Y',rimc=K,kz='TOPF 10')
car('huracan',"Sant’Agata",'Wirbelwind',2019,2,A_,L_,640,2.9,325,93,'hyper',(.05,.42,.62),lambda s,X:s.decal and [s.tube([(X(.45)+(.05+.018*t)*math.cos(t),s.cast('l',X(.45)+(.05+.018*t)*math.cos(t),.50+(.03+.013*t)*math.sin(t))[0].y+.01,.50+(.03+.013*t)*math.sin(t)) for t in np.linspace(0,13,70)],.012,M('ww',W))],sp=tro,metal=.6,rimc=W,kz='WIND 12')
car('roma','Maranello','La Dolce Vita',2020,2,H_,S_,620,3.4,320,89,'gt',(.36,.30,.24),tricolor(((.0,.25,.08),W,(.55,.02,.03)),.40,.022,.03),band(GOLD,.24,.02),sp=hh,metal=.95,rim='10',rimc=GOLD,sitzc=(.35,.12,.05),see=.6,kz='CIAO 1')
car('mc720','Woking','Papaya-Pfeil',2017,2,H_,L_,720,2.9,341,95,'super',(.92,.30,.02),band((.02,.30,.45),.28,.12,.04,.60,.12),haube((.02,.30,.45),0,.12),fluegel(K,.16),sp=lh,metal=.1,rim='7',rimc=K,kz='PAPAYA')
car('c8','Kentucky','Sterne und Streifen',2020,2,H_,S_,482,3.5,296,90,'super',(.76,.76,.74),band(ROT,.24,.05),band(ROT,.34,.05),band(ROT,.44,.05),lambda s,X:s.decal('t',[(X(.04),-.62),(X(.26),-.62),(X(.26),.0),(X(.04),.0)],M('bl',(.02,.06,.30)),off=.005,rnd=0,n=24),lambda s,X:[s.text('t','*',.08+.055*i,-.48+.20*j,.26,M('st',W),off=.012) for i in range(4) for j in range(3)],sp=ers,metal=.1,rim='5',rimc=(.02,.06,.30),kz='USA 50')
car('nsx','Japan','Stiller Ninja',2016,2,A_,S_,581,2.9,308,91,'super',(.02,.022,.025),band(ROT,.54,.035,.03,.97,.06),neon((1,.05,.05),7),sp=reg,matt=.6,coat=.05,metal=.3,rim='6',rimc=K,see=.2,kz='NINJA')
car('conti','Crewe','Butler im Frack',2018,2,A_,S_,635,3.7,333,82,'gt',(.012,.012,.014),haube(W,0,.26,.03,.38),band((.7,.7,.72),.50,.015),lambda s,X:[ball(s,(X(.08+.07*i),0,s.topf(X(.08+.07*i))+.03),.035,s.gloss) for i in range(4)],sp=spt,metal=.2,rim='10',rimc=(.75,.75,.76),sitzc=(.5,.35,.2),L=4.85,kz='SIR 1')
car('urus',"Sant’Agata",'Stier im Anzug',2018,2,A_,S_,650,3.6,305,82,'suvsport',(.75,.48,.02),lambda s,X:[s.tube([(X(.42),sd*.30,s.roof),(X(.42),sd*.62,s.roof+.08),(X(.415),sd*.80,s.roof+.22),(X(.40),sd*.80,s.roof+.42)],.05,M('ho',(.80,.76,.65))) for sd in (1,-1)],band(K,.42,.10),sp=let,metal=.4,rimc=K,roofc=K,kz='MUH 650')
car('giulia','Cassino','Kleeblatt',2016,2,H_,S_,510,3.9,307,90,'sportlimo',(.42,.01,.02),lambda s,X:[s.disc3('l',.44+a,.62+z,.062,M('kl',(.02,.35,.08))) for a,z in ((0,.07),(.016,0),(-.016,0),(0,-.07))],band(W,.26,.025),sp=tro,metal=.7,rim='5',rimc=(.35,.35,.37),kz='GLUECK 4')
# ===== Legende
car('chiron','Molsheim','Das Millionending',2016,3,A_,S_,1500,2.4,420,92,'hyper',(.02,.05,.22),band(GOLD,.20,.05),haube(GOLD,0,.05),dach(GOLD,.05),lambda s,X:s.text('l','3.000.000',.46,.56,.13,M('mio',(1,.65,.15),metal=1,rough=.2)),sp=E('Achter Gang','+3 Tempo ab der Hälfte','tempo',3,'spaet'),metal=.8,rimc=GOLD,W=2.04,fend=.12,box=[],tapf=.26,kz='MIO 3',L=4.55)
car('f40','Maranello','Das letzte Original',1987,3,H_,L_,478,4.1,324,90,'super',(.70,.55,.02),fluegel((.70,.55,.02),.30,.95,.92),nr(40,.46,.52,.19),band(K,.20,.05),sp=E('Turboloch','+7 Beschleunigung ab der Hälfte','beschl',7,'spaet'),metal=0,rim='5',rimc=(.6,.6,.62),crease=.02,shr=.05,tapf=.10,kz='1987')
car('cgt','Leipzig','Holzknauf',2003,3,H_,L_,612,3.9,330,92,'road',(.30,.31,.32),band((.45,.22,.07),.36,.09),haube((.45,.22,.07),0,.16),fluegel(K,.20,.95,.82),sp=E('Feines Holz','+3 Handling bei trockener Straße','handling',3,'trocken'),metal=.95,L=4.55,W=1.92,wb=2.72,fo=.95,r=.35,tw=.26,rimc=(.6,.6,.62),kz='BUCHE 1')
car('s918','Zuffenhausen','Stromrakete',2013,3,A_,L_,887,2.6,345,97,'super',(.70,.72,.72),band((.35,.85,.05),.22,.06),schweller((.4,1,.05)),fluegel(K,.26,.94,.88),streifen((.35,.85,.05),5,.52,(.36,.74),.02,.04,.05),sp=E('Voller Akku','+4 Beschleunigung in Runde 1','beschl',4,'erste'),metal=.8,rimc=K,rim='Y',kz='PLUG 918')
car('f1','Woking','Drei Sitze',1992,3,H_,S_,627,3.2,386,91,'super',(.10,.015,.12),nr(3,.46,.54,.18),lambda s,X:[s.disc3('t',.08+.05*i,0,.08,M('d3',(.75,.72,.66))) for i in range(3)],band(GOLD,.24,.03),sp=E('Goldener Motor','+3 Handling ab der Hälfte','handling',3,'spaet'),metal=.9,rim='5',rimc=GOLD,L=4.35,kz='1 2 3')
car('nevera','Kroatien','Adriasturm',2021,3,A_,S_,1914,2,412,93,'hyper',(.02,.40,.46),band(W,.30,.03,.04,.96,.10),band(W,.38,.03,.04,.96,.10),band(W,.46,.03,.04,.96,.10),neon((.1,.9,1),12),sp=E('Sturmböe','+3 Handling, wenn es regnet','handling',3,'regen'),metal=.7,rimc=(.55,.75,.78),kz='STURM 12')
