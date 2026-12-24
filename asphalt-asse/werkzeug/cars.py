import bpy, math, sys, json
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
bpy.ops.preferences.addon_enable(module='cycles')
LOD=1.0; LD=1.0
def lerp(a,b,t): return a+(b-a)*t
def sst(a,b,x):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def pchip(xs,ys,x):
    xs=np.array(xs,float); ys=np.array(ys,float); h=np.diff(xs); d=np.diff(ys)/h
    m=np.zeros(len(xs)); m[0]=d[0]; m[-1]=d[-1]
    for i in range(1,len(xs)-1):
        if d[i-1]*d[i]>0:
            w1=2*h[i]+h[i-1]; w2=h[i]+2*h[i-1]; m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])
    x=np.clip(x,xs[0],xs[-1]); i=np.clip(np.searchsorted(xs,x)-1,0,len(h)-1)
    t=(x-xs[i])/h[i]
    return (2*t**3-3*t**2+1)*ys[i]+(t**3-2*t**2+t)*h[i]*m[i]+(-2*t**3+3*t**2)*ys[i+1]+(t**3-t**2)*h[i]*m[i+1]

def mat(name,col,metal=0,rough=.4,coat=0,emit=0,flake=False,trans=0,holes=None,dirt=0,see=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.03
    if emit: b.inputs['Emission Color'].default_value=(*col,1); b.inputs['Emission Strength'].default_value=emit
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if dirt:
        g2=nt.nodes.new('ShaderNodeNewGeometry'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g2.outputs['Position'],sp.inputs[0]); no=nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=4.5; no.inputs['Detail'].default_value=9; no.inputs['Roughness'].default_value=.72; nt.links.new(g2.outputs['Position'],no.inputs['Vector'])
        mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.25; mr.inputs[2].default_value=dirt; mr.inputs[3].default_value=.62; mr.inputs[4].default_value=-.25; nt.links.new(sp.outputs[2],mr.inputs[0])
        ad=nt.nodes.new('ShaderNodeMath'); ad.operation='ADD'; nt.links.new(mr.outputs[0],ad.inputs[0]); nt.links.new(no.outputs[0],ad.inputs[1])
        ra=nt.nodes.new('ShaderNodeMapRange'); ra.inputs[1].default_value=.66; ra.inputs[2].default_value=.86; nt.links.new(ad.outputs[0],ra.inputs[0])
        mc=nt.nodes.new('ShaderNodeMix'); mc.data_type='RGBA'; mc.inputs[6].default_value=(*col,1); mc.inputs[7].default_value=(.16,.105,.06,1); nt.links.new(ra.outputs[0],mc.inputs[0]); nt.links.new(mc.outputs[2],b.inputs['Base Color'])
        mg=nt.nodes.new('ShaderNodeMapRange'); mg.inputs[3].default_value=rough; mg.inputs[4].default_value=.95; nt.links.new(ra.outputs[0],mg.inputs[0]); nt.links.new(mg.outputs[0],b.inputs['Roughness']); mo=nt.nodes.new('ShaderNodeMapRange'); mo.inputs[3].default_value=coat; mo.inputs[4].default_value=0; nt.links.new(ra.outputs[0],mo.inputs[0]); nt.links.new(mo.outputs[0],b.inputs['Coat Weight'])
    if see:
        tr=nt.nodes.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.62,.70,.72,1); mm=nt.nodes.new('ShaderNodeMixShader'); mm.inputs[0].default_value=see; nt.links.new(b.outputs[0],mm.inputs[1]); nt.links.new(tr.outputs[0],mm.inputs[2]); nt.links.new(mm.outputs[0],nt.nodes['Material Output'].inputs[0])
    if holes:
        # Radausschnitte: im Zylinder um die Achsen durchsichtig
        g=nt.nodes.new('ShaderNodeNewGeometry'); s=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Position'],s.inputs[0])
        def M(op,a,b2):
            n=nt.nodes.new('ShaderNodeMath'); n.operation=op
            for k,v in enumerate((a,b2)):
                if v is None: continue
                if isinstance(v,(int,float)): n.inputs[k].default_value=v
                else: nt.links.new(v,n.inputs[k])
            return n.outputs[0]
        tot=None; X,Y,Z=s.outputs
        for (hx,hz,R) in holes[0]:
            dx=M('SUBTRACT',X,hx); dz=M('SUBTRACT',Z,hz); q=M('ADD',M('MULTIPLY',dx,dx),M('MULTIPLY',dz,dz))
            c=M('LESS_THAN',q,R*R); tot=c if tot is None else M('MAXIMUM',tot,c)
        tot=M('MULTIPLY',tot,M('GREATER_THAN',M('ABSOLUTE',Y,None),holes[1]))
        t=nt.nodes.new('ShaderNodeBsdfTransparent'); mx=nt.nodes.new('ShaderNodeMixShader')
        nt.links.new(tot,mx.inputs[0]); nt.links.new(b.outputs[0],mx.inputs[1]); nt.links.new(t.outputs[0],mx.inputs[2])
        nt.links.new(mx.outputs[0],nt.nodes['Material Output'].inputs[0])
    return m

class Car:
    def __init__(s,p): s.p=p; s.obs=[]; s.build()
    def mesh(s,name,V,F,m,smooth=True,idx=None):
        me=bpy.data.meshes.new(name); me.from_pydata([tuple(map(float,v)) for v in V],[],F); me.update()
        for x in (m if isinstance(m,list) else [m]): me.materials.append(x)
        if idx is not None: me.polygons.foreach_set('material_index',idx)
        me.polygons.foreach_set('use_smooth',[smooth]*len(me.polygons))
        o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o); s.obs.append(o); return o
    def grid(s,name,P,m,idxf=None):
        n,k=P.shape[:2]; F=[];I=[]
        for i in range(n-1):
            for j in range(k-1):
                F.append((i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1)); I.append(idxf(i,j) if idxf else 0)
        return s.mesh(name,P.reshape(-1,3),F,m,True,I)
    def build(s):
        p=s.p; L,W,H,r=p['L'],p['W'],p['H'],p['r']; hl=L/2
        xf=hl-p['fo']; xr=xf-p['wb']; s.xf,s.xr=xf,xr; gc=p['gc']; hw=W/2; s.hw=hw
        R=r+p.get('gap',.05); zc=r
        holes=([(xf,zc,R),(xr,zc,R)],hw*.55)
        c=p['col']; s.paint=mat('paint',c,p.get('metal',.55),p.get('matt',.28),p.get('coat',1),holes=holes,dirt=p.get('dirt',0)); s.black=mat('black',(.012,.012,.013),0,.45,holes=holes)
        s.trim=mat('trim',(.02,.02,.022),0,.38); s.gloss=mat('gloss',(.008,.008,.01),0,.08,1); s.glass=mat('glass',(.014,.019,.024),.0,.10,.4,see=p.get('see',.62))
        s.chrome=mat('chrome',(.75,.76,.78),1,.12); s.rub=mat('rub',(.018,.018,.018),0,.75); s.rim=mat('rim',p.get('rimc',(.42,.43,.45)),1,.22,.3)
        s.led=mat('led',(.9,.95,1),0,.3,emit=p.get('ledE',7)); s.red=mat('red',(1,.02,.01),0,.3,emit=3.2); s.redd=mat('redd',(.25,.005,.004),0,.12,1)
        s.line=mat('line',(.003,.003,.003),0,.7); s.disc=mat('disc',(.4,.4,.4),1,.35); s.cal=mat('cal',p.get('calc',(.6,.03,.02)),0,.3,1)
        s.lens=mat('lens',(.16,.17,.19),.6,.08,1); s.stripe=mat('stripe',p.get('strc',(.85,.85,.85)),.1,.3,1,holes=holes); s.white=mat('white',(.75,.75,.73),0,.5)
        # ---- Unterkörper
        n=int(150*LOD); k=2*int(30*LOD)+1
        t=np.linspace(0,1,n); t=t-0.09*np.sin(2*np.pi*t)/ (2*np.pi)*3*.55   # Enden dichter
        t=np.clip(t,0,1); X=hl-L*t
        top=pchip([a for a,_ in p['top']],[b for _,b in p['top']],t)
        nose=np.minimum(t,1-t)*L
        el=lambda d,l: 1-np.sqrt(np.clip(1-np.clip(1-d/l,0,1)**2,0,1))
        plan=1-p['tapf']*el(t*L,p.get('tlf',.55))-p['tapr']*el((1-t)*L,p.get('tlr',.5))
        wx=hw*plan*(1-p.get('waist',.02)*np.exp(-((X-(xf+xr)/2)/.75)**2))
        fl=p.get('flare',.03); bump=np.exp(-((X-xf)/.48)**2)*fl+np.exp(-((X-xr)/.52)**2)*fl*p.get('hip',1.3)
        fend=p.get('fend',.03)*np.exp(-((X-xf)/.55)**2)+p.get('fendr',.02)*np.exp(-((X-xr)/.6)**2)
        bot=gc+p.get('lift',.03)*np.exp(-(t*L/.35)**2)+p.get('liftr',.08)*np.exp(-((1-t)*L/.4)**2)
        half=(k-1)//2; P=np.zeros((n,k,3))
        for i in range(n):
            zt=top[i]; zb=bot[i]; h=zt-zb; w=wx[i]+bump[i]*.35
            sh=p.get('shr',.09)
            pts=[]
            for j in range(half+1):
                v=j/half
                if v<.62:           # Seite
                    q=v/.62; z=zb+(h-sh)*q
                    y=w*(.925+.075*math.sin(math.pi*min(1,(q*1.02))**.85*.62)/math.sin(math.pi*.5)) 
                    y=w*(1-.075*(1-q)**2.2-p.get('tumb',.045)*q**2.4)
                    y+=bump[i]*.65*math.exp(-((q-.52)/.4)**2)
                    y-=p.get('crease',.012)*math.exp(-((q-p.get('cq',.70))/.05)**2)*sst(.2,.9,nose[i]); 
                else:               # Schulter + Deckel
                    q=(v-.62)/.38; ys=w*(1-p.get('tumb',.045)); a=min(1,q/.42)*math.pi/2
                    if q<.42: y=ys-sh*1.0*(1-math.cos(a)); z=zt-sh+sh*math.sin(a)
                    else:
                        qq=(q-.42)/.58; y=(ys-sh)*(1-qq); z=zt+p.get('crown',.025)*(1-(1-qq)**2)
                    z+=fend[i]*math.exp(-((y/w-.80)/.17)**2)*(1 if q>.0 else 0)*min(1,q/.3)
                pts.append((y,z))
            for j in range(half+1):
                y,z=pts[j]; f=(y/hw)**2
                near=math.exp(-(t[i]*L/.55)**2); nr=math.exp(-((1-t[i])*L/.5)**2)
                zr=(z-zb)/max(h,.01)
                x=X[i]-near*(p.get('bow',.16)*f+p.get('rake',.06)*zr**2)+nr*(p.get('bowr',.10)*f+p.get('raker',.03)*(1-zr)**2)
                P[i,j]=(x,y,z); P[i,k-1-j]=(x,-y,z)
        # runde Endkappen
        def cap(ring,sgn,rad):
            c0=ring.mean(0); out=[]
            for a in np.linspace(0,math.pi/2,7)[1:]:
                q=ring.copy(); sc=1-rad*(1-math.cos(a))/ (hw*.75)
                q[:,1]=c0[1]+(q[:,1]-c0[1])*sc; q[:,2]=c0[2]+(q[:,2]-c0[2])*np.where(q[:,2]>c0[2],1-rad*(1-math.cos(a))/.28,1)
                q[:,0]+=sgn*rad*.8*math.sin(a); out.append(q)
            last=out[-1]
            for f in (.85,.7,.55,.4,.25,.1,.0):
                q=last.copy(); q[:,1]=last[:,1]*f
                # Wölbung erhalten
                q[:,0]=last[:,0]+sgn*p.get('bow' if sgn>0 else 'bowr',.13)*((last[:,1]/hw)**2-(q[:,1]/hw)**2)
                out.append(q)
            return np.array(out)
        fr=cap(P[0],1,.075)[::-1]; rr=cap(P[-1],-1,.06)
        A=np.concatenate([fr,P,rr]); s.body=s.grid('body',A,s.paint)
        s.bvh=BVHTree.FromPolygons([tuple(v.co) for v in s.body.data.vertices],[tuple(f.vertices) for f in s.body.data.polygons])
        s.xmax=A[:,:,0].max(); s.xmin=A[:,:,0].min(); s.topf=lambda x: float(np.interp(-x,-X,top))
        # ---- Kabine
        if 'cab' in p:
            pr=p['cab']; xs=np.array([hl-L*a for a,_ in pr]); zs=np.array([b for _,b in pr])
            d=np.r_[0,np.cumsum(np.hypot(np.diff(xs),np.diff(zs)))]; dd=np.linspace(0,d[-1],400)
            x=np.interp(dd,d,xs); z=np.interp(dd,d,zs)
            sm=p.get('csm',22); ker=np.hanning(2*sm+1); ker/=ker.sum()
            x=np.convolve(np.pad(x,sm,'reflect',reflect_type='odd'),ker,'valid'); z=np.convolve(np.pad(z,sm,'reflect',reflect_type='odd'),ker,'valid')
            ii=np.linspace(0,399,110).astype(int); x=x[ii]; z=z[ii]; u=np.linspace(0,1,110)
            slope=np.gradient(z,np.r_[0,np.cumsum(np.hypot(np.diff(x),np.diff(z)))])
            wbt=p.get('cw',.90)*hw; wtp=p.get('rw',.70)*hw; roof=max(b for _,b in pr)
            zb=np.array([s.topf(a)-.03 for a in x]); vs=[0,.03,.07,.12]+list(np.linspace(.2,.5,6))+[.56,.6,.64]; 
            K=len(vs)+12; G=np.zeros((110,2*K-1,3)); ns=len(vs)
            belt=p['belt']
            for i in range(110):
                xx=x[i]; base=min(zb[i],belt); zz=max(z[i],base+.004)
                e=min(u[i],1-u[i]); pl=1-p.get('ctf',.10)*math.exp(-(u[i]/.13)**2)-p.get('ctr',.16)*math.exp(-((1-u[i])/.16)**2)
                def wy(zq): 
                    q=np.clip((zq-belt)/(roof-belt),0,1); return lerp(wbt,wtp,q**1.15)*pl
                rc=min(.085,(zz-base)*.45)
                row=[]
                for a in vs: 
                    zq=base+(zz-rc-base)*(a/.64); row.append((wy(zq),zq))
                y0=wy(zz-rc); 
                for a in np.linspace(0,math.pi/2,7)[1:]: row.append((y0-rc*(1-math.cos(a)),zz-rc+rc*math.sin(a)))
                y1=row[-1][0]
                for a in np.linspace(0,1,7)[1:]: row.append((y1*(1-a),zz+p.get('rcrown',.018)*(1-(1-a)**2)))
                for j,(y,zq) in enumerate(row):
                    f=(y/hw)**2; b=p.get('sbow',.22)*f*(1 if x[i]>(xs[0]+xs[-1])/2 else -.6)
                    q=(1-sst(.0,.42,u[i])) if b>0 else sst(.62,1,u[i])
                    G[i,j]=(xx-b*q,y,zq); G[i,2*K-2-j]=(xx-b*q,-y,zq)
            sl=np.degrees(np.arctan2(np.gradient(z),-np.gradient(x)))
            hi=z>belt+.45*(roof-belt)
            rs=np.argmax(z>roof-.035); re=109-np.argmax(z[::-1]>roof-.035)
            pil=[(hl-L*a,hl-L*b) for a,b in p.get('pil',[])]; wx0,wx1=[hl-L*a for a in p['win']]; wx0+=.03*L
            soft=p.get('soft'); roofm=2 if p.get('roofb') else 0
            def idx(i,j):
                jj=j if j<K-1 else 2*K-3-j
                xm=x[i]
                if jj>=ns+3:       # oben
                    if i<rs-1 and u[i]>.015: return 1
                    if i>re+1 and u[i]<.985 and not p.get('noback'): return 1 if p.get('rglass',1) else 0
                    if p.get('pano') and rs+6<i<re-4 and jj>=ns+5: return 1
                    return roofm
                if jj>=ns-1: return roofm if rs-2<i<re+2 else 0
                if jj>=2 and jj<=ns-2 and wx1<xm<wx0 and z[i]-belt>.13:
                    for a,b in pil:
                        if b<xm<a: return 2
                    return 1
                return 0
            s.roofm=mat('roofm',p['roofc'],p.get('metal',.3),.28,1) if 'roofc' in p else s.gloss; s.cab=s.grid('cab',G,[s.paint,s.glass,s.roofm],idx)
            s.inside(xs,belt,roof)
            s.bvc=BVHTree.FromPolygons([tuple(v.co) for v in s.cab.data.vertices],[tuple(f.vertices) for f in s.cab.data.polygons])
            s.roof=roof
        # Unterboden + Radkästen
        s.box((0,0,gc+.10),(L*.86,W*.80,.16),s.line)
        for ax in (xf,xr):
            s.cyl((ax,0,zc+.01),R+.012,W*.80,s.line,cap=True)
            for sd in (1,-1): s.arch(ax,zc,R,sd,p.get('clad',0))
        s.wheels(); s.details()
    # ---- Bausteine
    def box(s,c,d,m,bev=.02,rot=None):
        bpy.ops.mesh.primitive_cube_add(size=1,location=c); o=bpy.context.object; o.scale=d; bpy.ops.object.transform_apply(location=False,rotation=False)
        if rot: o.rotation_euler=rot
        if bev: b=o.modifiers.new('b','BEVEL'); b.width=min(bev,min(d)*.45); b.segments=3
        o.data.materials.append(m); s.obs.append(o); 
        o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); return o
    def cyl(s,c,r,d,m,cap=True,seg=64):
        seg=max(8,int(seg*LD)); bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=c,rotation=(math.pi/2,0,0),vertices=seg); o=bpy.context.object
        o.data.materials.append(m); s.obs.append(o); b=o.modifiers.new('b','BEVEL'); b.width=min(.008,d*.3); b.segments=2; b.limit_method='ANGLE'
        for f in o.data.polygons: f.use_smooth=len(f.vertices)==4
        return o
    def tube(s,pts,r,m,cyc=False):
        cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=2 if LD==1 else 0; sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
        for q,v in zip(sp.points,pts): q.co=(*v,1)
        sp.use_cyclic_u=cyc; cu.materials.append(m); o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); s.obs.append(o); return o
    def arch(s,ax,zc,R,sd,clad):
        pts=[]
        for a in np.linspace(-.25,math.pi+.25,48):
            x=ax+R*math.cos(a); z=zc+R*math.sin(a); h=s.bvh.ray_cast(Vector((x,sd*3,z)),Vector((0,-sd,0)))
            if h[0] is None or z<s.p['gc']+.01: continue
            pts.append((x,h[0].y-sd*.004,z))
        if len(pts)>4: s.tube(pts,.030 if clad else .011,s.trim if clad else s.paint)
    def cast(s,view,a,b,cab=False):
        t=s.bvc if cab else s.bvh
        o,d={'f':((4,a,b),(-1,0,0)),'r':((-4,a,b),(1,0,0)),'l':((a,3,b),(0,-1,0)),'R':((a,-3,b),(0,1,0)),'t':((a,b,4),(0,0,-1))}[view]
        h=t.ray_cast(Vector(o),Vector(d)); 
        return (h[0],h[1]) if h[0] is not None else (None,None)
    def decal(s,view,quad,m,off=.004,rnd=.25,n=14,cab=False,rim=None):
        n=max(4,int(n*LD)); q=np.array(quad,float); V=[];ok=[]
        for i in range(n+1):
            for j in range(n+1):
                a=i/n*2-1;b=j/n*2-1
                a2=a*(1-rnd*(1-math.sqrt(max(0,1-b*b/2)))/ .2929*.5) ; b2=b*(1-rnd*(1-math.sqrt(max(0,1-a*a/2)))/.2929*.5)
                u,v=(a2+1)/2,(b2+1)/2; c=(1-u)*(1-v)*q[0]+u*(1-v)*q[1]+u*v*q[2]+(1-u)*v*q[3]
                h,nn=s.cast(view,c[0],c[1],cab)
                if h is None or (view in 'lR' and any((c[0]-ax)**2+(c[1]-s.p['r'])**2<(s.p['r']+s.p.get('gap',.05)+.012)**2 for ax in (s.xf,s.xr))): V.append((0,0,.2)); ok.append(False)
                else:
                    if nn.dot({'f':Vector((1,0,0)),'r':Vector((-1,0,0)),'l':Vector((0,1,0)),'R':Vector((0,-1,0)),'t':Vector((0,0,1))}[view])<0: nn=-nn
                    V.append(tuple(h+nn*off)); ok.append(True)
        F=[]
        for i in range(n):
            for j in range(n):
                f=(i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1)
                if all(ok[x] for x in f): F.append(f)
        if F: s.mesh('d',V,F,m)
        if rim:
            e=[i*(n+1) for i in range(n)]+[n*(n+1)+j for j in range(n)]+[i*(n+1)+n for i in range(n,0,-1)]+[j for j in range(n,0,-1)]
            pts=[V[x] for x in e if ok[x]]
            if len(pts)>8: s.tube(pts,rim[0],rim[1],True)
    def sym(s,view,quad,m,**k):
        s.decal(view,quad,m,**k)
        if view in 'fr' or view=='t': 
            i=0 if view in 'fr' else 1
            s.decal(view,[((-a if i==0 else a),(b if i==0 else -b)) for a,b in quad],m,**k)
        else: s.decal('R',quad,m,**k)
    def pline(s,view,pts,r=.0045,m=None,cab=False):
        for vw in (['l','R'] if view=='l' else [view]):
            o=[]
            for (a,b),(c,d) in zip(pts[:-1],pts[1:]):
                for t in np.linspace(0,1,14):
                    h,_=s.cast(vw,lerp(a,c,t),lerp(b,d,t),cab)
                    if h is not None: o.append(tuple(h))
            if len(o)>2: s.tube(o,r,m or s.line)
    def wheels(s):
        p=s.p; r=p['r']; tw=p.get('tw',.22); rr=r*p.get('rimr',.70)
        for ax in (s.xf,s.xr):
            h,_=s.cast('l',ax+r+.12,r+.02); edge=s.hw+p.get('flare',.03)*.4
            if p.get('tw_r') and ax==s.xr: w=p['tw_r']
            else: w=tw
            for sd in (1,-1):
                y=sd*(edge-w/2-.012)
                prof=[(rr,-.5),(rr+.012,-.5),(r-.045,-.52),(r-.012,-.45),(r,-.33),(r,.33),(r-.012,.45),(r-.045,.52),(rr+.012,.5),(rr,.5),(rr-.02,.46),(rr-.035,.2),(rr-.05,-.5)]
                N=max(20,int(72*LD)); V=[];F=[]
                for i in range(N):
                    a=2*math.pi*i/N
                    for q,yy in prof: V.append((ax+q*math.cos(a),y+sd*yy*w,r+q*math.sin(a)))
                k=len(prof); I=[]
                for i in range(N):
                    for j in range(k-1): F.append((i*k+j,((i+1)%N)*k+j,((i+1)%N)*k+j+1,i*k+j+1)); I.append(0 if j<8 else 1)
                s.mesh('wheel',V,F,[s.rub,s.rim],True,I)
                if p.get('knob'):
                    for i in range(40):
                        a=2*math.pi*i/40; o=s.box((ax+r*math.cos(a),y,r+r*math.sin(a)),(.03,w*.96,.045),s.rub,.004); o.rotation_euler=(0,-a,0)
                yo=y+sd*w*.36
                s.cyl((ax,y+sd*w*.02,r),rr*.80,.03,s.disc); s.cyl((ax,y-sd*w*.12,r),rr*.97,.02,s.line)
                s.box((ax+rr*.62,y+sd*w*.06,r+.03),(rr*.30,.06,rr*.62),s.cal,.02)
                st=p.get('rim','5'); 
                def spoke(a,wd,tk,r0=.10,r1=.985,m=None,curve=.35):
                    V=[];ca,sa=math.cos(a),math.sin(a); nseg=8
                    for q in np.linspace(r0,r1,nseg):
                        ww=wd*(1+.5*abs(q-.5)); yy=yo+sd*w*(.02-curve*.25*(1-q)**1.5+ (.06*q))
                        for sx,ys in ((-1,-tk),(-.75,0),(.75,0),(1,-tk)):
                            V.append((ax+q*rr*ca-sx*ww*sa,yy+sd*ys,r+q*rr*sa+sx*ww*ca))
                    F=[(i*4+j,(i+1)*4+j,(i+1)*4+j+1,i*4+j+1) for i in range(nseg-1) for j in range(3)]
                    s.mesh('sp',V,F,m or s.rim,False)
                if st=='steel':
                    s.cyl((ax,yo-sd*.03,r),rr*.97,.02,s.rim)
                    for i in range(12): a=i/12*6.283; s.cyl((ax+rr*.74*math.cos(a),yo-sd*.018,r+rr*.74*math.sin(a)),rr*.10,.012,s.line,seg=20)
                    s.cyl((ax,yo-.0,r),rr*.42,.02,s.rim)
                else:
                    ns,dbl,wd={'5':(5,0,.034),'5d':(5,.13,.017),'10':(10,0,.016),'7':(7,0,.024),'6':(6,0,.036),'Y':(7,.09,.012),'m':(20,0,.007)}[st]
                    for i in range(ns):
                        a=i/ns*2*math.pi+.31
                        for dd in ((-dbl,dbl) if dbl else (0,)): spoke(a+dd,wd*r/.33,.035)
                s.cyl((ax,yo-sd*.015,r),rr*.17,.035,s.rim,seg=32); s.cyl((ax,yo+sd*.004,r),rr*.09,.012,s.gloss,seg=24)
                o=s.tube([(ax+rr*.985*math.cos(a),y+sd*w*.49,r+rr*.985*math.sin(a)) for a in np.linspace(0,2*math.pi,max(20,int(72*LD)))[:-1]],.008,s.rim,True)
    def inside(s,xs,belt,roof):
        p=s.p; hw=s.hw; a,b=xs[0]-.12,xs[-1]+.12; n=30; V=[];F=[]
        for i in range(n+1):
            x=a+(b-a)*i/n; w=hw*.80; z=max(s.topf(x)+.035,belt-.02) if i>3 else s.topf(x)+.032
            V+=[(x,-w,z),(x,0,z+.012),(x,w,z)]
        for i in range(n): F+=[(3*i,3*i+3,3*i+4,3*i+1),(3*i+1,3*i+4,3*i+5,3*i+2)]
        s.mesh('innen',V,F,s.line)
        if p.get('open') or p.get('van'): rows=[p.get('sitz',.36)]
        else: rows=[p.get('sitz',(p['win'][0]+p['win'][1])/2-.03)]+([p['sitz2']] if 'sitz2' in p else [])
        if p.get('open'): return
        se=mat('sitz',p.get('sitzc',(.055,.055,.06)),0,.6); h=roof-belt; hl=p['L']/2
        for f in rows:
            x=hl-p['L']*f
            for sd in (1,-1):
                s.box((x,sd*hw*.40,belt+h*.20),(.13,hw*.50,h*.55),se,.05,(0,-.22,0)); s.box((x-.07,sd*hw*.40,belt+h*.60),(.09,hw*.25,h*.24),se,.035,(0,-.15,0))
        x=hl-p['L']*rows[0]+.50; o=s.tube([(x+.05*math.cos(t),hw*.40+.17*math.sin(t),belt+.06+.165*math.cos(t)) for t in np.linspace(0,2*math.pi,40)[:-1]],.014,s.trim,True)
        s.box((x+.17,0,belt+.0),(.20,hw*1.12,.09),s.trim,.04)
    def text(s,view,txt,a,b,size,m,cab=False,off=.010,w=1):
        fc=bpy.data.curves.new('tx','FONT'); fc.body=txt; fc.size=size; fc.align_x='CENTER'; fc.align_y='CENTER'; fc.resolution_u=5 if LD==1 else 2; fc.offset=size*.018*w; o=bpy.data.objects.new('tx',fc); bpy.context.collection.objects.link(o); bpy.context.view_layer.update()
        me=bpy.data.meshes.new_from_object(o); bpy.data.objects.remove(o); import bmesh; bm=bmesh.new(); bm.from_mesh(me)
        for _ in range(3): 
            le=[e for e in bm.edges if e.calc_length()>size*.22]
            if le: bmesh.ops.subdivide_edges(bm,edges=le,cuts=1); bmesh.ops.triangulate(bm,faces=bm.faces)
        hl=s.p['L']/2
        for v in bm.verts:
            u,t=v.co.x,v.co.y
            if view=='l': q=(hl-s.p['L']*a-u,b+t); vv='l'
            elif view=='t': q=(hl-s.p['L']*a-t*-1,b-u*-1*-1); vv='t'
            else: q=(a+u,b+t); vv=view
            h,nn=s.cast(vv,q[0],q[1],cab)
            if h is not None:
                n0={'l':Vector((0,1,0)),'t':Vector((0,0,1)),'f':Vector((1,0,0))}[vv]; v.co=h+n0*off
        me2=bpy.data.meshes.new('txt'); bm.to_mesh(me2); bm.free(); me2.materials.append(m); ob=bpy.data.objects.new('txt',me2); bpy.context.collection.objects.link(ob); s.obs.append(ob)
    def disc3(s,view,a,b,rad,m,off=.006,cab=False):
        x=s.p['L']/2-s.p['L']*a if view in 'lt' else a; V=[];F=[];N=max(14,int(40*LD));K=5
        n0={'l':Vector((0,1,0)),'t':Vector((0,0,1)),'f':Vector((1,0,0))}[view]
        for k in range(K+1):
            for q in range(N):
                t=2*math.pi*q/N; h,_=s.cast(view,x+rad*k/K*math.cos(t),b+rad*k/K*math.sin(t),cab)
                if h is None: return
                V.append(tuple(h+n0*off))
        for k in range(K):
            for q in range(N): F.append((k*N+q,(k+1)*N+q,(k+1)*N+(q+1)%N,k*N+(q+1)%N))
        s.mesh('disc',V,F,m)
    def flat(s,txt,loc,rot,size,m,ex=.004):
        fc=bpy.data.curves.new('tx','FONT'); fc.body=txt; fc.size=size; fc.align_x='CENTER'; fc.align_y='CENTER'; fc.extrude=ex; fc.offset=size*.02; fc.materials.append(m); o=bpy.data.objects.new('tx',fc); o.location=loc; o.rotation_euler=rot; bpy.context.collection.objects.link(o); s.obs.append(o)
    def details(s):
        p=s.p; hl=p['L']/2; L=p['L']; hw=s.hw; X=lambda f: hl-L*f
        lt={'c':s.chrome,'k':s.trim,'g':s.gloss,'l':s.lens,'L':s.led,'r':s.redd,'R':s.red,'p':s.paint,'s':s.stripe,'w':s.white,'n':s.line,'b':s.black}
        for d in p.get('dec',[]):
            v,q,m=d[:3]; o=d[3] if len(d)>3 else {}
            q=[(X(a),b) if v in 'lt' else (a,b) for a,b in q]
            o=dict(o); 
            if 'rim' in o: o['rim']=(o['rim'][0],lt[o['rim'][1]])
            one=o.pop('one',False); (s.decal if one else s.sym)(v,q,lt[m],**o)
        for v,pts,*o in p.get('lin',[]):
            s.pline(v,[(X(a),b) if v in 'lt' else (a,b) for a,b in pts],*( [o[0]] if o else [] ))
        for x,z in p.get('hand',[]):
            for vw,sd in (('l',1),('R',-1)):
                h,_=s.cast(vw,X(x),z)
                if h: s.box((h.x,h.y+sd*.006,h.z),(.17,.022,.026),lt[p.get('handm','p')],.01)
        if p.get('mir'):
            mx,mz=p['mir']
            for sd in (1,-1):
                bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,location=(X(mx),sd*(hw*.93+.03),mz-.02)); o=bpy.context.object; o.scale=(.07,.10,.062); o.rotation_euler=(0,0,sd*.15)
                o.data.materials.append(lt[p.get('mirm','p')]); o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); s.obs.append(o)
                s.box((X(mx),sd*(hw*.86),mz-.03),(.05,.18,.022),s.trim,.008)
        for b in p.get('box',[]):
            c,d,m=b[:3]; rot=b[3] if len(b)>3 else None
            for sd in ((1,-1) if c[1] else (1,)): s.box((X(c[0]),sd*c[1],c[2]),d,lt[m],b[4] if len(b)>4 else .02,rot)
        for (y,z,rad) in p.get('exh',[]):
            for sd in (1,-1):
                o=s.cyl((s.xmin+.03,sd*y,z),rad,.14,s.chrome,seg=32); o.rotation_euler=(0,math.pi/2,0); o=s.cyl((s.xmin-.012,sd*y,z),rad*.8,.075,s.line,seg=32); o.rotation_euler=(0,math.pi/2,0)
        for (y,z,rad) in p.get('rlamp',[]):   # runde Scheinwerfer
            for sd in (1,-1):
                h,_=s.cast('f',sd*y,z)
                if h is None: continue
                for q,m,dx in ((rad*1.12,s.chrome if p.get('rchr',1) else s.gloss,.0),(rad,s.lens,.02),(rad*.55,s.led,.03)):
                    o=s.cyl((h.x-.02+dx,sd*y,z),q,.05,m,seg=48); o.rotation_euler=(0,math.pi/2,0)
        # Kleinteile: Wischer, Antenne, Tankdeckel, Nabenschrauben
        if 'cab' in p and not p.get('open'):
            wx=p['cab'][0][0]
            for y0,y1 in ((-.52,.02),(.08,.60)):
                pts=[]
                for t in np.linspace(0,1,10):
                    h,_=s.cast('t',X(wx+.018+.012*t),lerp(y0,y1,t)*hw,True)
                    if h is not None: pts.append((h.x,h.y,h.z+.012))
                if len(pts)>3: s.tube(pts,.007,s.trim)
        if p.get('tank'): 
            q=p['tank']; h,_=s.cast('l',X(q),p['belt']-.12)
            if h: s.tube([(h.x+.075*math.cos(t),h.y+.002,h.z+.065*math.sin(t)) for t in np.linspace(0,2*math.pi,30)[:-1]],.0035,s.line,True)
        for ax in (s.xf,s.xr):
            for k in range(5):
                a=k/5*6.283; rr=p['r']*p.get('rimr',.7)*.115; yy=s.hw+p.get('flare',.03)*.4-.012-p.get('tw',.22)*.13
                s.cyl((ax+rr*math.cos(a),yy,p['r']+rr*math.sin(a)),.009,.012,s.trim,seg=8)
        for d in p.get('dec',[]):
            if p.get('kz') and d[0]=='f' and d[2]=='w': s.text('f',p['kz'],0,(d[1][0][1]+d[1][2][1])/2,.088,s.trim,off=.018,w=.6)
        if p.get('extra'): p['extra'](s,X)
        if p.get('open'):  # Roadster: Sitze und Überrollbügel
            for sd in (1,-1):
                x0=X(p['open']); zz=s.topf(x0)
                s.box((x0,sd*.36,zz+.08),(.16,.42,.36),s.trim,.07,(0,-.2,0)); s.tube([(x0-.16,sd*.36+.17*math.cos(a),zz+.02+.30*math.sin(a)) for a in np.linspace(0,math.pi,24)],.018,s.chrome)
