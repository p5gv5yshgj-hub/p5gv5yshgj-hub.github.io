import bpy, math, random, json, sys, os, time
import numpy as np
from mathutils import Vector
import scene
TR=json.load(open('tracks.json')); S=.1
def node_mat(name,c1,c2,sc=3,rough=.9,bump=0,c3=None,sc2=40):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=.25
    g=nt.nodes.new('ShaderNodeNewGeometry')
    def noise(s,d=8):
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=d; n.inputs['Roughness'].default_value=.65; nt.links.new(g.outputs['Position'],n.inputs['Vector']); return n
    n=noise(sc); r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.36; r.color_ramp.elements[1].position=.64; r.color_ramp.elements[0].color=(*c1,1); r.color_ramp.elements[1].color=(*c2,1)
    if c3: e=r.color_ramp.elements.new(.5); e.color=(*c3,1)
    nt.links.new(n.outputs[0],r.inputs[0]); n2=noise(sc2,4); mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='OVERLAY'; mx.inputs[0].default_value=.45
    nt.links.new(r.outputs[0],mx.inputs[6]); nt.links.new(n2.outputs[0],mx.inputs[7]); nt.links.new(mx.outputs[2],b.inputs['Base Color'])
    if bump: bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.4; nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def flat(name,c,rough=.7,metal=0,var=0):
    m=bpy.data.materials.new(name); m['c']=c; m['r']=rough; m['v']=var; m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if var:
        o=nt.nodes.new('ShaderNodeObjectInfo'); h=nt.nodes.new('ShaderNodeHueSaturation'); h.inputs['Color'].default_value=(*c,1); mp=nt.nodes.new('ShaderNodeMapRange'); mp.inputs[3].default_value=1-var; mp.inputs[4].default_value=1+var*1.4
        nt.links.new(o.outputs['Random'],mp.inputs[0]); nt.links.new(mp.outputs[0],h.inputs['Value']); mp2=nt.nodes.new('ShaderNodeMapRange'); mp2.inputs[3].default_value=.5-var*.07; mp2.inputs[4].default_value=.5+var*.05; nt.links.new(o.outputs['Random'],mp2.inputs[0]); nt.links.new(mp2.outputs[0],h.inputs['Hue']); nt.links.new(h.outputs[0],b.inputs['Base Color'])
    return m
def mesh(n,V,F,m,smooth=False):
    me=bpy.data.meshes.new(n); me.from_pydata(V,[],F); me.materials.append(m); me.polygons.foreach_set('use_smooth',[smooth]*len(F)); return me
REC=[]; GEL=[]
def ob(me,loc=(0,0,0),rot=0,sc=(1,1,1)):
    o=bpy.data.objects.new('o',me)
    if 'k' in me:
        o.visible_camera=False; o.visible_glossy=False; q=sc if isinstance(sc,tuple) else (sc,)*3; REC.append((me['k'],[tuple(m['c']) if 'c' in m else (.42,.35,.27) for m in me.materials],me.materials[0].get('v',0),me.materials[-1].get('r',.9),[round(v,2) for v in (loc[0],-loc[1],loc[2],rot,*q)]))
    o.location=loc; o.rotation_euler=(0,0,rot); o.scale=sc if isinstance(sc,tuple) else (sc,)*3; bpy.context.collection.objects.link(o); return o
def canopy(rnd,m,kon=False):
    V=[];F=[]
    if kon:
        n=11
        for l in range(4):
            r=1-.22*l; z=.5+l*.75; b=len(V); V.append((0,0,z+1.0))
            for i in range(n*2): a=math.pi*i/n; q=r*(1 if i%2 else .62)*rnd.uniform(.85,1.1); V.append((q*math.cos(a),q*math.sin(a),z-.1*(i%2)))
            for i in range(n*2): F.append((b,b+1+i,b+1+(i+1)%(2*n)))
    else:
        import bmesh
        for k in range(16):
            bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=rnd.uniform(.28,.46)); a=rnd.uniform(0,6.28); q=rnd.uniform(0,.68)**.8; c=(q*math.cos(a),q*math.sin(a),1.1+.5*(1-q*q)+rnd.uniform(-.1,.15)); b=len(V)
            for v in bm.verts: j=1+rnd.uniform(-.2,.2); V.append((c[0]+v.co.x*j,c[1]+v.co.y*j,c[2]+v.co.z*j*.8))
            for f in bm.faces: F.append(tuple(b+v.index for v in f.verts))
            bm.free()
    me=mesh('tree',V,F,m); me['k']='kon' if kon else 'laub'; return me
def boxm(m,top=None):
    V=[(x,y,z) for z in (0,1) for y in (-.5,.5) for x in (-.5,.5)]; me=mesh('b',V,[(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6),(4,5,7,6)],m)
    me['k']='box'
    if top: me.materials.append(top); me.polygons[4].material_index=1
    return me
def kist(k,m,top): b=boxm(m,top); b['k']=k; return b
def gable(m,roof):
    V=[(-.5,-.5,0),(.5,-.5,0),(.5,.5,0),(-.5,.5,0),(-.5,-.5,.6),(.5,-.5,.6),(.5,.5,.6),(-.5,.5,.6),(-.55,0,1.1),(.55,0,1.1),(-.55,-.58,.56),(.55,-.58,.56),(.55,.58,.56),(-.55,.58,.56)]
    me=mesh('h',V,[(0,1,5,4),(2,3,7,6),(1,2,6,9,5),(3,0,4,8,7),(10,11,9,8),(12,13,8,9)],m); me['k']='haus'; me.materials.append(roof); me.polygons[4].material_index=1; me.polygons[5].material_index=1; return me
def main(tid,res,smp):
    REC.clear(); GEL.clear()
    rnd=random.Random(tid); T=TR[tid]; P=np.array(T['pts'])*[S,-S]+[-50,50]; n=len(P); scene.reset(); sc=scene.common(res,res,smp); sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.25
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.45,.62,.9,1); w.node_tree.nodes['Background'].inputs[1].default_value=.75
    l=bpy.data.lights.new('s','SUN'); l.energy=4.6; l.angle=.012; l.color=(1,.93,.82); o=bpy.data.objects.new('s',l); o.rotation_euler=(math.radians(44),0,math.radians(218)); bpy.context.collection.objects.link(o)
    scene.cam((0,0,80),(0,0,0),ortho=100); sc.camera.rotation_euler=(0,0,0)
    tan=np.roll(P,-1,0)-np.roll(P,1,0); tan/=np.linalg.norm(tan,axis=1)[:,None]; nor=np.c_[-tan[:,1],tan[:,0]]
    hw={'altstadt':1.05,'zubringer':1.55,'flugplatz':1.5,'fuerst':1.12,'hafen':1.2,'canyon':1.55,'eis':1.45,'duene':1.35}.get(tid,1.25); z0=[.02]
    def strip(a,b,m,sel=None,idx=None,mats=None):
        z0[0]+=.004; V=[];F=[];I=[]
        for i in range(n): V+=[(*(P[i]+nor[i]*a),z0[0]),(*(P[i]+nor[i]*b),z0[0])]
        for i in range(n):
            if sel is None or sel(i): j=(i+1)%n; F.append((2*i,2*j,2*j+1,2*i+1)); I.append(idx(i) if idx else 0)
        me=mesh('s',V,F,m); 
        for x in (mats or []): me.materials.append(x)
        me.polygons.foreach_set('material_index',I); ob(me)
    turn=np.abs(np.array([tan[i][0]*tan[(i+3)%n][1]-tan[i][1]*tan[(i+3)%n][0] for i in range(n)]))
    def dist(x,y): return float(np.sqrt(((P-[x,y])**2).sum(1)).min())
    inside_poly=lambda x,y,Q: sum(((Q[i][1]>y)!=(Q[(i+1)%len(Q)][1]>y)) and (x<(Q[(i+1)%len(Q)][0]-Q[i][0])*(y-Q[i][1])/(Q[(i+1)%len(Q)][1]-Q[i][1])+Q[i][0]) for i in range(len(Q)))%2==1
    used=[]
    def free(x,y,r,road=0.6):
        if dist(x,y)<hw+road+r: return False
        return all((x-a)**2+(y-b)**2>(r+c)**2 for a,b,c in used)
    def rect(x,y,wd,dp,rot):   # Rechteck frei?
        c,s=math.cos(rot),math.sin(rot); R=math.hypot(wd,dp)/2
        k=5
        for i in range(k):
            for j in range(k):
                u=(i/(k-1)-.5)*wd; v=(j/(k-1)-.5)*dp
                if dist(x+u*c-v*s,y+u*s+v*c)<hw+1.0: return False
        return all((x-a)**2+(y-b)**2>(R*.82+q)**2 for a,b,q in used)
    def patch(x,y,wd,dp,rot,m,z):
        me=mesh('p',[(-.5,-.5,0),(.5,-.5,0),(.5,.5,0),(-.5,.5,0)],[(0,1,2,3)],m); ob(me,(x,y,z),rot,(wd,dp,1))
    ground={'gewerbe':((.10,.105,.10),(.17,.17,.16),(.07,.10,.045)),'zubringer':((.07,.12,.03),(.13,.17,.05),(.09,.14,.04)),'waldring':((.045,.075,.02),(.09,.12,.035),(.06,.09,.025)),'altstadt':((.16,.15,.135),(.23,.215,.19),(.11,.14,.06)),
     'steinbruch':((.36,.27,.17),(.52,.43,.30),(.43,.34,.22)),'talsperre':((.06,.11,.03),(.12,.16,.05),(.08,.13,.035)),'flugplatz':((.10,.13,.045),(.19,.19,.085),(.13,.155,.055)),'weinberg':((.15,.14,.06),(.21,.17,.09),(.10,.13,.04)),
     'moor':((.06,.13,.03),(.13,.19,.05),(.12,.10,.06)),'hafen':((.13,.135,.14),(.20,.20,.20),(.16,.155,.15)),'pass':((.17,.19,.10),(.60,.62,.66),(.25,.24,.21)),'bergsee':((.06,.14,.03),(.13,.21,.05),(.09,.17,.04)),'eis':((.66,.71,.78),(.82,.85,.90),(.74,.78,.84)),
     'duene':((.50,.30,.14),(.66,.43,.22),(.58,.36,.18)),'neon':((.07,.07,.08),(.12,.12,.13),(.09,.09,.10)),'canyon':((.36,.16,.08),(.50,.25,.13),(.42,.20,.10)),'kueste':((.20,.18,.09),(.32,.27,.16),(.12,.15,.05)),'fuerst':((.20,.19,.17),(.30,.28,.25),(.12,.16,.06))}[tid]
    neu=tid in ('moor','hafen','pass','bergsee','eis','duene','neon','canyon','kueste','fuerst')
    G=node_mat('g',ground[0],ground[1],.10,.95,.35,ground[2],1.6)
    # Gelände (Steinbruch mit Terrassen)
    if tid in('steinbruch','duene','canyon','eis'):
        k=240; V=[];F=[]
        for i in range(k+1):
            for j in range(k+1):
                x=-52+104*i/k; y=-52+104*j/k; d=dist(x,y); h=1.8*math.sin(x*.09+1)*math.cos(y*.11)+1.4*math.sin(x*.21+y*.17); q=min(1,max(0,(d-2.4)/7)); hh=(abs(h)*1.5+1.0)*q; st=math.floor(hh/.8)*.8;
                if tid=='duene': hh=(1.5+1.3*math.sin(x*.16+math.sin(y*.09)*2.2)+.5*math.sin(x*.37+y*.11))*q*1.1; V.append((x,y,hh)); continue
                if tid=='eis': V.append((x,y,(abs(h)*.5+.25*math.sin(x*.5)*math.sin(y*.45)+.25)*q)); continue
                if tid=='canyon': q=min(1,max(0,(d-4.5)/3)); m2=max(0,h-.3)*q; V.append((x,y,min(4.2,math.floor(m2*2.2)*1.0+min(1,max(0,((m2*2.2)%1-.75)*4)))+.1*q)); continue
                fr=hh/.8-math.floor(hh/.8); V.append((x,y,st+.8*min(1,max(0,(fr-.7)/.3))+rnd.uniform(0,.05)*q))
        for i in range(k):
            for j in range(k): a=i*(k+1)+j; F.append((a,a+k+1,a+k+2,a+1))
        ob(mesh('t',V,F,G)); GEL.append([V[(k-(b*k//120))+(a*k//120)*(k+1)][2] for b in range(121) for a in range(121)])
    else: patch(0,0,130,130,0,G,0)
    asp=node_mat('asp',(.045,.047,.052),(.075,.077,.082),.35,.8,0,None,5); white=flat('w',(.75,.75,.72)); red=flat('r',(.55,.03,.02)); rubber=node_mat('rub',(.028,.029,.032),(.05,.05,.055),.5,.7,0,None,6)
    dirt=node_mat('dirt',(.20,.15,.09),(.30,.23,.14),.4,.95,0,None,4); conc=node_mat('conc',(.24,.24,.225),(.33,.33,.31),.2,.9,0,None,3)
    if tid=='flugplatz':
        for y,wd in ((34,13),(-35.5,13)): patch(0,y,112,wd,0,conc,.006)
        patch(45,-2,12,92,0,conc,.007); patch(-2,18.5,92,10,-.05,conc,.008)
        for i in range(14): patch(-46+i*7,38.2,3.2,.35,0,white,.012); patch(-46+i*7,-39.8,3.2,.35,0,white,.012)
    if tid=='eis': strip(-hw-.5,hw+.5,node_mat('sn1',(.72,.77,.84),(.84,.87,.92),.6,.8)); strip(-hw,hw,node_mat('sn2',(.44,.53,.64),(.58,.66,.76),.5,.35,0,None,5)); sn=node_mat('sn3',(.33,.42,.54),(.48,.57,.68),.7,.3); strip(-.75,-.4,sn); strip(.4,.75,sn)
    elif tid=='duene': strip(-hw-.5,hw+.5,node_mat('sd1',(.42,.25,.12),(.54,.34,.18),.5,.95)); strip(-hw,hw,node_mat('sd2',(.34,.20,.10),(.45,.28,.15),.6,.95,.2,None,5)); sd3=node_mat('sd3',(.28,.165,.08),(.38,.235,.12),.7,.95); strip(-.75,-.4,sd3); strip(.4,.75,sd3)
    elif tid=='steinbruch': strip(-hw-.55,hw+.55,node_mat('sr2',(.27,.20,.125),(.40,.31,.20),.5,.95,0,None,4)); strip(-hw,hw,node_mat('sr',(.22,.165,.105),(.33,.25,.165),.6,.95,.2,None,5)); strip(-.75,-.4,dirt); strip(.4,.75,dirt)
    else:
        if tid in('altstadt','fuerst','neon'): strip(-hw-.6,hw+.6,node_mat('geh',(.25,.24,.22),(.36,.34,.31),.8,.9,0,None,8)); asp=asp if tid!='altstadt' else node_mat('kopf',(.075,.072,.07),(.135,.13,.125),1.2,.75,.1,None,14)
        elif tid!='flugplatz': strip(-hw-.5,hw+.5,dirt)
        strip(-hw,hw,asp); strip(-.55,.45,rubber,lambda i: True)
        if 0: strip(-hw+.06,-hw+.16,white); strip(hw-.16,hw-.06,white)
        if 0: strip(-.05,.05,white,lambda i:i%6<3)
        if 0:
            tb=lambda i: max(turn[(i+k)%n] for k in range(-4,3))>.045
            for a,b in ((-hw-.38,-hw),(hw,hw+.38)): strip(a,b,red,tb,lambda i:(i//2)%2,[white])
    # Startlinie
    for r in range(0):
        for c in range(10):
            q=P[0]+tan[0]*(r*.28)+nor[0]*((c+.5)/10*2-1)*hw; patch(q[0],q[1],.28,hw*.2,math.atan2(tan[0][1],tan[0][0]),white if (r+c)%2 else rubber,.12)
    # Bäume
    g1=flat('t1',(.045,.085,.018),.9,0,.35); g2=flat('t2',(.02,.05,.022),.9,0,.3); g3=flat('t3',(.09,.115,.02),.9,0,.4)
    dec=[canopy(rnd,g1) for _ in range(3)]+[canopy(rnd,g3)]; kon=[canopy(rnd,g2,True) for _ in range(3)]
    def trees(N,kn,rmin,rmax,ok=lambda x,y:True,road=.9,tries=6):
        c=0
        for _ in range(N*tries):
            if c>=N: break
            x,y=rnd.uniform(-52,52),rnd.uniform(-52,52); r=rnd.uniform(rmin,rmax)
            if not ok(x,y) or dist(x,y)<hw+road+r*.9 or any((x-a)**2+(y-b)**2<(q*.9+r*.3)**2 for a,b,q in used): continue
            ob(rnd.choice(kon if rnd.random()<kn else dec),(x,y,0),rnd.uniform(0,6.3),r); c+=1
    wall=flat('wall',(.55,.52,.46),.9); 
    if tid=='gewerbe':
        roofs=[flat('ro%d'%i,c,.6,0,.12) for i,c in enumerate([(.38,.39,.40),(.20,.21,.23),(.44,.42,.38),(.10,.16,.25),(.26,.10,.07)])]; glas=flat('gl',(.10,.16,.22),.15); H=[boxm(wall,r) for r in roofs]; un=boxm(flat('un',(.5,.5,.5),.5,.6)); gb=boxm(glas); cont=[boxm(flat('c%d'%i,c,.6)) for i,c in enumerate([(.45,.05,.03),(.03,.13,.35),(.05,.25,.12),(.6,.35,.03),(.5,.5,.48)])]; pk=node_mat('pk',(.06,.062,.066),(.09,.09,.095),.4)
        for _ in range(900):
            x,y=rnd.uniform(-48,48),rnd.uniform(-48,48); wd,dp=rnd.uniform(7,17),rnd.uniform(6,12)
            if not rect(x,y,wd+1,dp+1,0): continue
            hh=rnd.uniform(1.8,3.6); ob(rnd.choice(H),(x,y,0),0,(wd,dp,hh)); used.append((x,y,math.hypot(wd,dp)/2*.86))
            for i in range(int(wd//2.4)):
                if rnd.random()<.8: ob(gb,(x-wd/2+1.4+i*2.4,y,hh),0,(.7,dp*.62,.12))
            for _ in range(4): ob(un,(x+rnd.uniform(-.4,.4)*wd,y+rnd.uniform(-.4,.4)*dp,hh),0,(.7,.6,.5))
            patch(x,y,wd+2.0,dp+2.0,0,pk,.01)
        for _ in range(700):
            x,y=rnd.uniform(-49,49),rnd.uniform(-49,49); a=rnd.choice([0,math.pi/2])
            if free(x,y,1.4,1.0): ob(rnd.choice(cont),(x,y,0),a,(2.5,1.0,1.0)); used.append((x,y,1.25))
            if len(used)>130: break
        trees(170,.05,.7,1.2)
    if tid=='altstadt':
        rf=[flat('zr%d'%i,c,.85,0,.22) for i,c in enumerate([(.34,.10,.05),(.40,.14,.07),(.26,.085,.05),(.17,.16,.16)])]; ws=[flat('zw%d'%i,c) for i,c in enumerate([(.6,.55,.45),(.55,.42,.28),(.6,.6,.58)])]; H=[gable(rnd.choice(ws),r) for r in rf for _ in range(2)]
        # Häuserzeilen entlang der Straße
        for sd in (1,-1):
            i=0
            while i<n:
                for off in (3.4,):
                    q=P[i]+nor[i]*sd*(hw+off); wd,dp=rnd.uniform(2.6,3.8),rnd.uniform(3.2,4.0); a=math.atan2(tan[i][1],tan[i][0])
                    if rect(q[0],q[1],wd,dp,a): ob(rnd.choice(H),(*q,0),a,(wd,dp,rnd.uniform(2.4,3.6))); used.append((*q,1.75))
                i+=3
        ob(boxm(flat('k',(.5,.46,.4)),flat('kd',(.10,.2,.17))),(-1,1,0),.1,(3.2,8,5)); used.append((-1,1,4.6)); ob(gable(ws[0],rf[3]),(-1,5.5,0),.1,(3.4,3.4,9))
        for _ in range(1500):
            x,y=rnd.uniform(-50,50),rnd.uniform(-50,50); wd,dp=rnd.uniform(2.6,5),rnd.uniform(2.6,4); a=rnd.choice([0,math.pi/2])+rnd.uniform(-.08,.08)
            if rect(x,y,wd,dp,a): ob(rnd.choice(H),(x,y,0),a,(wd,dp,rnd.uniform(2.2,3.6))); used.append((x,y,math.hypot(wd,dp)/2*.9))
        trees(260,.05,.6,1.1)
    fields=[node_mat('f%d'%i,a,b,.3,.95,0,None,3) for i,(a,b) in enumerate([((.30,.24,.08),(.40,.32,.12)),((.10,.16,.035),(.15,.21,.05)),((.17,.115,.06),(.24,.17,.095)),((.07,.13,.03),(.10,.17,.04)),((.34,.31,.07),(.42,.38,.10))])]
    if tid in('zubringer','weinberg','talsperre'):
        k=0
        for _ in range(500):
            x,y=rnd.uniform(-50,50),rnd.uniform(-50,50); wd,dp=rnd.uniform(9,24),rnd.uniform(8,18); a=.12+rnd.uniform(-.04,.04)
            if tid=='talsperre' and math.hypot(x,y)<38: continue
            if tid=='weinberg' and abs(x)<46: continue
            if rect(x,y,wd,dp,a): patch(x,y,wd,dp,a,rnd.choice(fields),.012+.0005*k); used.append((x,y,math.hypot(wd,dp)/2*.80)); k+=1
        used_f=list(used)
    if tid=='zubringer':
        used.clear(); 
        def edge(x,y): return not any((x-a)**2+(y-b)**2<(r*.95)**2 for a,b,r in used_f)
        trees(700,.25,.7,1.5,edge); H=[gable(wall,flat('zz',(.33,.11,.06),.85,0,.2)),boxm(wall,flat('zg',(.35,.35,.36)))]
        for _ in range(12):
            x,y=rnd.uniform(-45,45),rnd.uniform(-45,45)
            if rect(x,y,5,4,0): ob(rnd.choice(H),(x,y,0),rnd.uniform(0,1.5),(4.5,3,2.6)); used.append((x,y,3))
    if tid=='waldring':
        glade=[(rnd.uniform(-40,40),rnd.uniform(-40,40),rnd.uniform(4,9)) for _ in range(7)]
        trees(2900,.5,.9,1.7,lambda x,y: all((x-a)**2+(y-b)**2>r*r for a,b,r in glade),.6)
    if tid=='talsperre':
        m=flat('wasser',(.012,.05,.065),.09); Q=[]
        for i in range(0,n,4): c=P.mean(0); v=P[i]-c; Q.append(tuple(P[i]-nor[i]*0+(c-P[i])/np.linalg.norm(v)*4.6))
        # Ufer glätten
        Q=np.array(Q); 
        for _ in range(5): Q=(np.roll(Q,1,0)+2*Q+np.roll(Q,-1,0))/4
        for g,z,mm in ((1.05,.013,dirt),(1.0,.016,m)):
            c=Q.mean(0); R=c+(Q-c)*g; me=mesh('see',[(*q,z) for q in R]+[(*c,z)],[(i,(i+1)%len(R),len(R)) for i in range(len(R))],mm); ob(me)
        LQ=[tuple(c+(q-c)*1.09) for q in Q]
        used[:]=[u for u in used]; uf=list(used); used.clear()
        trees(1500,.55,.8,1.6,lambda x,y: not inside_poly(x,y,LQ) and not any((x-a)**2+(y-b)**2<(r*.9)**2 for a,b,r in uf))
        bt=boxm(flat('boot',(.8,.8,.8)))
        for _ in range(9):
            x,y=rnd.uniform(-22,22),rnd.uniform(-22,22)
            if inside_poly(x,y,[tuple(c+(q-c)*.85) for q in Q]): ob(bt,(x,y,0),rnd.uniform(0,6),(1.3,.42,.3))
    if tid=='flugplatz':
        H=boxm(wall,flat('hg',(.33,.35,.36),.5,.3)); 
        for x in (-34,-22,-10,2,14): 
            if rect(x,-14,9,8,0): ob(H,(x,-14,0),0,(9,8,3.4)); used.append((x,-14,6.5)); [ob(boxm(flat('rp',(.25,.26,.27))),(x-3.4+i*1.7,-14,3.4),0,(.12,8,.12)) for i in range(5)]
        ob(boxm(wall,flat('tw',(.5,.08,.05))),(26,-14,0),0,(2.6,2.6,7)); used.append((26,-14,3)); wh=flat('fl',(.72,.73,.75),.3)
        for x,y,a in ((-30,-25,.4),(-20,-25.5,-.3),(-6,-25,.2)):
            ob(boxm(wh),(x,y,.5),a,(5.2,.55,.6)); ob(boxm(wh),(x+.4*math.cos(a),y+.4*math.sin(a),.8),a,(.9,6,.1)); ob(boxm(wh),(x-2.3*math.cos(a),y-2.3*math.sin(a),.8),a,(.5,2,.1))
        trees(420,.3,.7,1.4,lambda x,y: abs(y-34)>8 and abs(y+35.5)>8 and not(38<x) and abs(y-18.5+.05*x)>7 and (abs(x)>36 or y<-42 or -12<y<8 and rnd.random()<.2 or y>42))
        trees(150,.3,.7,1.4,lambda x,y: abs(y)>43.5 and not(38<x<52 and abs(y)<48))
    if tid=='steinbruch':
        rock=node_mat('rk',(.33,.27,.2),(.5,.43,.33),1); import bmesh; RK=[]
        for _ in range(4):
            bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1)
            for v in bm.verts: v.co*=rnd.uniform(.65,1.2)
            me=bpy.data.meshes.new('r'); bm.to_mesh(me); me.materials.append(rock); me['k']='fels'; RK.append(me); bm.free()
        for _ in range(900):
            x,y=rnd.uniform(-50,50),rnd.uniform(-50,50); r=rnd.uniform(.12,.55)**1.2
            if dist(x,y)>hw+.8+r: ob(rnd.choice(RK),(x,y,max(0,min(1,(dist(x,y)-2.4)/7))*1.2),rnd.uniform(0,6),r)
        yl=flat('yl',(.62,.36,.02),.5); dk=flat('dk',(.03,.03,.03))
        for x,y,a in ((-18,24,.4),(20,18,1.8),(4,-4,.9),(-26,-10,2.4)):
            if dist(x,y)>5: ob(boxm(yl),(x,y,1.6),a,(2.4,1.5,1.3)); ob(boxm(yl),(x+1.9*math.cos(a),y+1.9*math.sin(a),2.2),a,(2.2,.3,.3)); ob(boxm(dk),(x,y,1.2),a,(2.7,1.9,.5))
        trees(230,.6,.5,1.1,lambda x,y: abs(x)>41 or abs(y)>42)
    if tid=='weinberg':
        used.clear(); vine=flat('v',(.075,.14,.025),.9,0,.35); vb=boxm(vine)
        for i in range(-52,53,1):
            y=i*1.0; x=-51
            while x<51:
                L=rnd.uniform(.9,1.4)
                if dist(x,y)>hw+1.0 and abs(x+.6)%13>.7 : ob(vb,(x,y+math.sin(x*.12)*.8,0),math.cos(x*.12)*.09+rnd.uniform(-.05,.05),(L,rnd.uniform(.38,.52),.8))
                x+=1.25
        H=[gable(wall,flat('zz',(.33,.11,.06),.85,0,.2))]
    if neu:
        def streu(N,k,rmin,rmax,ok=lambda x,y:True,road=.9,sp=1,zz=0):
            c=0
            for _ in range(N*6):
                if c>=N: break
                x,y=rnd.uniform(-51,51),rnd.uniform(-51,51); r=rnd.uniform(rmin,rmax)
                if not ok(x,y) or dist(x,y)<hw+road+r*sp or any((x-a)**2+(y-b)**2<(q*.95+r*.5)**2 for a,b,q in used): continue
                ob(rnd.choice(k),(x,y,zz),rnd.uniform(0,6.3),r); c+=1
        def reihe(H,wd,dp,hh,off=3.4,sch=3,gap=0):     # Haeuserzeile an der Strasse
            for sd in (1,-1):
                for i in range(0,n,sch):
                    w,d=rnd.uniform(*wd),rnd.uniform(*dp); q=P[i]+nor[i]*sd*(hw+off+d/2-1.7); a=math.atan2(tan[i][1],tan[i][0])
                    if rect(q[0],q[1],w+gap,d,a) and abs(q[0])<51 and abs(q[1])<51: ob(rnd.choice(H),(*q,0),a,(w,d,rnd.uniform(*hh))); used.append((*q,math.hypot(w,d)/2*.72))
        def fuell(H,N,wd,dp,hh,ok=lambda x,y:True):
            for _ in range(N):
                x,y=rnd.uniform(-50,50),rnd.uniform(-50,50); w,d=rnd.uniform(*wd),rnd.uniform(*dp); a=rnd.choice([0,math.pi/2])+rnd.uniform(-.05,.05)
                if ok(x,y) and rect(x,y,w,d,a): ob(rnd.choice(H),(x,y,0),a,(w,d,rnd.uniform(*hh))); used.append((x,y,math.hypot(w,d)/2*.85))
        def wasser(Q,col=(.012,.05,.075),rand=None,z=.016):
            mm=flat('w%d'%len(Q),col,.09); c=np.mean(Q,0)
            if rand: me=mesh('ufer',[(*(c+(np.array(q)-c)*1.05),z-.003) for q in Q],[tuple(range(len(Q)))],rand); ob(me)
            ob(mesh('see',[(*q,z) for q in Q],[tuple(range(len(Q)))],mm))
        def innen(g=4.2,k=6):   # geglaettete Flaeche im Inneren
            c=P.mean(0); Q=np.array([P[i]+(c-P[i])/np.linalg.norm(P[i]-c)*g for i in range(0,n,4)])
            for _ in range(k): Q=(np.roll(Q,1,0)+2*Q+np.roll(Q,-1,0))/4
            return Q
        stein=flat('stein',(.42,.38,.32),.95,0,.12); import bmesh; RK=[]
        fc={'pass':(.40,.39,.38),'canyon':(.52,.24,.12),'duene':(.55,.36,.20),'eis':(.50,.54,.60)}.get(tid,(.42,.38,.33))
        for _ in range(3):
            bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1)
            for v in bm.verts: v.co*=rnd.uniform(.65,1.2)
            me=bpy.data.meshes.new('r'); bm.to_mesh(me); me.materials.append(flat('fe',fc,.95,0,.15)); me['k']='fels'; RK.append(me); bm.free()
        def zeug(k,c):       # Platzhalter fuer Palmen und Kakteen (Form kommt im Spiel)
            V=[];F=[]
            if k=='palme':
                for i in range(7): a=i/7*6.283; b=len(V); V+=[(0,0,2.5),(.75*math.cos(a-.18),.75*math.sin(a-.18),2.55),(1.25*math.cos(a),1.25*math.sin(a),2.0),(.75*math.cos(a+.18),.75*math.sin(a+.18),2.55)]; F.append((b,b+1,b+2,b+3))
            for x,h in (((0,2.5),) if k=='palme' else ((0,1.9),(.3,1.2),(-.3,1.0))): b=len(V); w=.09; V+=[(x-w,-w,0),(x+w,-w,0),(x+w,w,0),(x-w,w,0),(x-w,-w,h),(x+w,-w,h),(x+w,w,h),(x-w,w,h)]; F+=[(b,b+1,b+5,b+4),(b+1,b+2,b+6,b+5),(b+2,b+3,b+7,b+6),(b+3,b,b+4,b+7),(b+4,b+5,b+6,b+7)]
            me=mesh(k,V,F,flat(k,c,.9,0,.25)); me['k']=k; return me
        if tid=='moor':
            for y in np.arange(-48,50,12.5):   # Trockenmauern
                x=-50
                while x<50:
                    if dist(x,y+math.sin(x*.1)*1.5)>hw+1.4: ob(boxm(stein),(x,y+math.sin(x*.1)*1.5,0),math.cos(x*.1)*.15,(1.3,.28,.42))
                    x+=1.25
            for x in np.arange(-44,50,17):
                y=-50
                while y<50:
                    if dist(x,y)>hw+1.4: ob(boxm(stein),(x,y,0),math.pi/2,(1.3,.28,.42))
                    y+=1.25
            fuell([gable(stein,flat('sch',(.10,.11,.13),.85,0,.2))],50,(3,4.4),(2.4,3),(2.0,2.6)); sf=boxm(flat('schaf',(.72,.70,.64)))
            streu(150,[sf],.34,.42,road=.6); trees(330,.15,.6,1.3); streu(120,RK,.2,.55)
        if tid in('hafen',):
            Q=[(-52,-52),(-22,-52),(-22,-30),(-52,-30)]; wasser(Q,(.012,.045,.06)); Q2=[(4,15),(28,15),(28,0),(4,0)]
            if min(dist(*q) for q in Q2)>3: wasser(Q2)
            nass=lambda x,y:(x<-21 and y<-29) or (2<x<30 and -2<y<17)
            cont=[boxm(flat('c%d'%i,c,.6)) for i,c in enumerate([(.45,.05,.03),(.03,.13,.35),(.05,.25,.12),(.6,.35,.03),(.5,.5,.48),(.35,.12,.30)])]; hallen=[kist('box',flat('zi',(.32,.12,.07)),flat('hd%d'%i,c,.6)) for i,c in enumerate([(.18,.19,.21),(.30,.31,.32)])]
            fuell(hallen,220,(8,14),(6,9),(2.6,3.8),lambda x,y:not nass(x,y))
            for _ in range(700):
                x,y=rnd.uniform(-49,49),rnd.uniform(-49,49)
                if nass(x,y) or not rect(x,y,2.6,1.1,0): continue
                for l in range(rnd.choice([1,1,2,3])): ob(rnd.choice(cont),(x,y,l*1.0),0,(2.5,1.0,.98))
                used.append((x,y,1.3))
                if len(used)>230: break
            kr=boxm(flat('kran',(.65,.20,.02),.5))
            for x,y in ((-20,-20),(0,6),(31,6),(-36,-27)):
                if dist(x,y)>4: [ob(kr,(x+dx,y+dy,0),0,(.3,.3,6)) for dx in(-1.1,1.1) for dy in(-1.1,1.1)]; ob(kr,(x,y,6),0,(2.7,2.7,.6)); ob(kr,(x-3,y,6.6),0,(11,.7,.5))
            for x,y,a in ((-38,-42,.1),(15,7,1.5)): ob(boxm(flat('sr',(.35,.05,.04))),(x,y,0),a,(12,3,.9)); ob(boxm(flat('sw',(.7,.7,.68))),(x-4*math.cos(a),y-4*math.sin(a),.9),a,(2.4,2.4,1.7))
        if tid=='pass':
            streu(950,RK,.18,1.0,road=.7); streu(60,RK,1.4,2.6,road=1.2); trees(420,1,.7,1.4)
        if tid=='bergsee':
            Q=innen(5.5,10); wasser(Q,(.01,.075,.085),dirt); LQ=[tuple(P.mean(0)+(q-P.mean(0))*1.12) for q in Q]; frei=lambda x,y: not inside_poly(x,y,LQ)
            fuell([gable(flat('hz',(.30,.17,.08)),flat('hr',(.15,.09,.06),.85,0,.2)),gable(flat('hw',(.62,.60,.55)),flat('hr2',(.20,.10,.06),.85,0,.2))],70,(3.4,4.6),(3,3.8),(2.2,2.9),frei); trees(1150,.85,.8,1.7,frei); streu(90,RK,.25,.8,frei)
        if tid=='eis':
            g2=flat('t2s',(.30,.38,.40),.9,0,.35); kon=[canopy(rnd,g2,True) for _ in range(3)]; trees(1300,1,.7,1.5,lambda x,y: math.sin(x*.13)+math.cos(y*.11)>-.5,.8); streu(100,RK,.3,.8)
            fuell([gable(flat('rh',(.42,.05,.03)),flat('sd',(.78,.81,.86),.8,0,.05))],40,(3,4),(2.6,3.2),(2,2.6))
        if tid=='duene':
            lehm=[kist('flach',flat('lw%d'%i,c),flat('ld%d'%i,tuple(v*.92 for v in c),.9)) for i,c in enumerate([(.56,.33,.18),(.62,.42,.26),(.50,.27,.14)])]
            streu(130,[zeug('palme',(.09,.17,.04))],.8,1.25,road=1.0); fuell(lehm,130,(2.6,5),(2.6,4.4),(1.6,3.4),lambda x,y: math.hypot(x+8,y+6)<17 or math.hypot(x-32,y-36)<11); streu(130,RK,.15,.6)
        if tid=='neon':
            tu=[kist('turm',flat('tw%d'%i,c),flat('td%d'%i,(.10,.10,.12))) for i,c in enumerate([(.16,.17,.21),(.22,.20,.22),(.12,.15,.20),(.26,.24,.25)])]
            reihe(tu,(3,5),(3.2,5),(3.5,9),3.6,4,.2); fuell(tu,900,(3,7),(3,7),(4,13)); trees(130,0,.5,.8)
        if tid=='canyon':
            streu(420,RK,.15,.8,road=1); streu(26,RK,2.4,4.2,road=2.4); streu(240,[zeug('kaktus',(.09,.17,.06))],.7,1.25,road=.8); ho=boxm(flat('ht',(.45,.36,.25)),flat('hb',(.5,.08,.05)))
            fuell([ho],25,(4,6),(3,4),(1.7,2.2))
        if tid=='kueste':
            Q=innen(4.6,3); Q=np.array(Q); half=[(-52,-52),(-52,-34),(-40,-40),(-22,-46),(0,-43),(22,-45),(40,-41),(52,-30),(52,-52)]; wasser(half,(.01,.09,.13),node_mat('sandk',(.55,.44,.28),(.66,.55,.37),1)); frei=lambda x,y: not inside_poly(x,y,[(a*1.0,b+2.5) for a,b in half])
            vi=[kist('flach',flat('vw%d'%i,c),flat('vd%d'%i,d,.85,0,.1)) for i,(c,d) in enumerate([((.68,.62,.52),(.50,.45,.38)),((.68,.45,.30),(.45,.42,.38))])]+[gable(flat('vg',(.68,.60,.46)),flat('vgr',(.42,.17,.08),.85,0,.2))]
            fuell(vi,170,(3,5),(3,4.4),(2,3.6),lambda x,y: frei(x,y) and rnd.random()<.8); streu(170,[zeug('palme',(.07,.15,.035))],.85,1.3,frei,.8); trees(420,.45,.5,1.1,frei); streu(120,RK,.2,.7,frei)
            seg=boxm(flat('yw',(.78,.78,.78),.4))
            for x,y,a in ((-30,-49,.2),(-8,-49,2),(12,-49,.1),(33,-48,1)): ob(seg,(x,y,0),a,(2.4,.75,.5)); ob(seg,(x,y,.5),a,(1.0,.55,.4))
        if tid=='fuerst':
            be=[(-14,-2),(20,-2),(20,12),(-14,12)]; hb=[q for q in be]; ok=min(dist(*q) for q in be)>2.6
            half=[(-52,-52),(-52,-40),(52,-40),(52,-52)]; wasser(half,(.01,.08,.12)); 
            frei=lambda x,y: y>-38.5
            ho=[kist('flach',flat('mw%d'%i,c),flat('md%d'%i,d,.85,0,.15)) for i,(c,d) in enumerate([((.70,.62,.48),(.42,.36,.30)),((.72,.52,.36),(.40,.35,.30)),((.70,.68,.64),(.36,.36,.36)),((.66,.56,.50),(.42,.20,.10))])]+[gable(flat('mg',(.70,.58,.42)),flat('mgr',(.42,.16,.08),.85,0,.2))]
            reihe(ho,(2.8,4.4),(3,4.2),(3.0,6.0),3.4,3,.1); fuell(ho,1300,(2.8,5.4),(2.8,5),(3,7.5),frei); streu(150,[zeug('palme',(.07,.15,.035))],.7,1.05,frei,.55); trees(150,.05,.5,.8,frei)
            seg=boxm(flat('yw',(.80,.80,.80),.4)); stg=boxm(flat('stg',(.42,.30,.18)))
            for i in range(14): x=-46+i*7; ob(seg,(x,-46+rnd.uniform(-1,1),0),math.pi/2+rnd.uniform(-.05,.05),(rnd.uniform(3,5),1.0,.6)); ob(seg,(x,-46.5,.6),math.pi/2,(1.6,.75,.5)); ob(stg,(x+3.5,-43.5,0),math.pi/2,(6,.4,.14))
        # Luftbild fuer Vorschau und Streckenwahl, mit allem drauf
        if smp:
            for o_ in bpy.data.objects:
                if o_.type=='MESH': o_.visible_camera=True
            sc.render.resolution_x=sc.render.resolution_y=1600 if res>1500 else 400
            if tid=='neon': sc.view_settings.exposure=-1.1
            sc.render.filepath=f'/home/claude/aa/out/luft_{tid}.png'; bpy.ops.render.render(write_still=True); sc.view_settings.exposure=.25; sc.render.resolution_x=sc.render.resolution_y=res
            for o_ in bpy.data.objects:
                if o_.type=='MESH' and 'k' in o_.data: o_.visible_camera=False
    # Export: Dinge in der Landschaft als kompakte Liste
    hexc=lambda c:'%02x%02x%02x'%tuple(int(255*(12.92*x if x<.0031308 else 1.055*x**(1/2.4)-.055)) for x in c)
    grp={}
    for kk,cs,v,rr,q in REC: grp.setdefault((kk,'.'.join(hexc(c) for c in cs),v,rr),[]).extend(q)
    import gzip
    D=dict(hw=hw,g=[dict(k=a,c=b,v=round(v,2),r=round(rr,2),d=q) for (a,b,v,rr),q in grp.items()]); 
    if GEL: D['h']=[round(x,2) for x in GEL[0]]
    open(f'/home/claude/p5gv5yshgj-hub.github.io/asphalt-asse/modelle/s_{tid}.bin','wb').write(gzip.compress(json.dumps(D,separators=(',',':'),default=float).encode(),9,mtime=0)); print('REC',tid,len(REC),flush=True)
    if smp==0: return
    o=f'/home/claude/aa/out/boden_{tid}.png'; sc.render.filepath=o; t=time.time(); bpy.ops.render.render(write_still=True); print('OK',tid,len(bpy.data.objects),round(time.time()-t),flush=True)
if __name__=='__main__':
    r,s=map(int,sys.argv[1:3])
    for t in (sys.argv[3:] or TR): main(t,r,s)
