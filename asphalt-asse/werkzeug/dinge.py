# Eigene kleine Motive: Kisten, Pokal, Münzen, Karten
import bpy,math,sys,random,scene
from mathutils import Vector
def M(n,c,rough=.4,metal=0,coat=0,emit=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emit
    return m
def box(c,s,m,bev=.04,rot=(0,0,0),seg=4):
    bpy.ops.mesh.primitive_cube_add(location=c,rotation=rot); o=bpy.context.object; o.scale=[x/2 for x in s]; bpy.ops.object.transform_apply(location=False,rotation=False); o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg
    bpy.ops.object.shade_smooth_by_angle(angle=.6); return o
def cyl(c,r,d,m,rot=(0,0,0),bev=.01,v=64,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=c,rotation=rot,vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=d,location=c,rotation=rot,vertices=v)
    o=bpy.context.object; o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3
    bpy.ops.object.shade_smooth_by_angle(angle=.6); return o
def tor(c,R,r,m,rot=(0,0,0)): bpy.ops.mesh.primitive_torus_add(location=c,major_radius=R,minor_radius=r,rotation=rot,major_segments=72,minor_segments=20); o=bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
def rohr(p,r,m):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=6; s=cu.splines.new('POLY'); s.points.add(len(p)-1)
    for a,b in zip(s.points,p): a.co=(*b,1)
    o=bpy.data.objects.new('t',cu); cu.materials.append(m); bpy.context.collection.objects.link(o); return o
def dreh(prof,m,c=(0,0,0),n=96):
    V=[];F=[]; k=len(prof)
    for i in range(n): a=i/n*2*math.pi; V+=[(c[0]+r*math.cos(a),c[1]+r*math.sin(a),c[2]+z) for r,z in prof]
    for i in range(n):
        for j in range(k-1): F.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    me=bpy.data.meshes.new('d'); me.from_pydata(V,[],F); me.materials.append(m); o=bpy.data.objects.new('d',me); bpy.context.collection.objects.link(o); me.polygons.foreach_set('use_smooth',[True]*len(F)); return o
def karo(y,z0,x0,n,g,ma,mb,z=0):
    for i in range(n):
        for j in range(2): box((x0+g*(i+.5),y,z0+g*(j+.5)),(g,.012,g),ma if (i+j)%2 else mb,0)
def bau(k):
    chrom=M('c',(.75,.77,.80),.15,1); dunkel=M('d',(.02,.022,.026),.45); gold=M('g',(1,.62,.14),.18,1); weiss=M('w',(.85,.85,.83),.5); schw=M('s',(.015,.015,.017),.5); orange=M('o',(.95,.20,.02),.3,0,1); gummi=M('gu',(.018,.018,.02),.75)
    if k=='kiste0':
        p=M('p',(.42,.25,.12),.85); t=M('t',(.62,.47,.26),.35); box((0,0,.55),(1.7,1.25,1.1),p,.02)
        box((0,0,1.112),(1.71,.26,.012),t,0); box((0,-.632,.86),(.26,.012,.5),t,0) ; box((.855,0,.86),(.012,.26,.5),t,0)
        for s,a in((1,-.55),(-1,.62)): o=box((0,s*.80,1.24),(1.66,.62,.03),p,.008,(a*s*-1 if s<0 else -a,0,0))
        for i in range(3): box((-.45+.16*i,-.632,.36),(.07,.012,.26),orange,0,(0,.35,0))
    if k=='kiste1':
        b=M('b',(.02,.16,.52),.32,.3,1); box((0,0,.42),(1.9,1.05,.84),b,.05); box((0,0,.98),(1.9,1.05,.26),b,.07); box((0,0,.86),(1.93,1.08,.035),chrom,.01); rohr([(-.6,0,1.1),(-.6,0,1.34),(-.5,0,1.42),(.5,0,1.42),(.6,0,1.34),(.6,0,1.1)],.05,chrom)
        for x in(-.55,.55): box((x,-.55,.84),(.24,.06,.30),chrom,.02); box((x,-.585,.80),(.12,.03,.10),dunkel,.01)
        for i in range(3): box((-.14+.14*i,-.532,.40),(.065,.012,.34),weiss,0,(0,.35,0))
    if k=='kiste2':
        g=M('gr',(.03,.34,.13),.30,.3,1); box((0,0,.72),(1.5,1.05,1.12),g,.05); box((0,0,1.32),(1.6,1.13,.09),dunkel,.03)
        for i,h in enumerate((.24,.24,.36)): z=.38+(.12 if i==0 else .39 if i==1 else .73); box((0,-.535,z),(1.32,.05,h-.03),M('gr%d'%i,(.05,.44,.18),.28,.3,1),.015); box((0,-.585,z+h*.22),(.9,.04,.045),chrom,.015)
        for x in(-.6,.6):
            for y in(-.38,.38): cyl((x,y,.10),.10,.09,gummi,(math.pi/2,0,0))
        rohr([(.78,-.35,1.15),(.98,-.35,1.2),(.98,.35,1.2),(.78,.35,1.15)],.035,chrom); cyl((-.35,.05,1.44),.20,.16,orange); box((.3,0,1.41),(.55,.10,.05),chrom,.02,(0,0,.5)); tor((.60,.12,1.41),.09,.035,chrom)
    if k=='kiste3':
        l=M('l',(.17,.04,.36),.45); box((0,0,.60),(1.85,1.15,1.16),l,.02)
        for x in(-.92,.92):
            for y in(-.57,.57): box((x,y,.6),(.09,.09,1.2),chrom,.015)
            for z in(.03,1.17): box((x,0,z),(.09,1.2,.09),chrom,.015)
        for y in(-.57,.57):
            for z in(.03,1.17): box((0,y,z),(1.88,.09,.09),chrom,.015)
        box((0,0,.80),(1.87,1.17,.06),chrom,.01)
        for x in(-.92,.92):
            for y in(-.57,.57):
                for z in(.03,1.17): bpy.ops.mesh.primitive_uv_sphere_add(radius=.10,location=(x,y,z)); bpy.context.object.data.materials.append(chrom); bpy.ops.object.shade_smooth()
        for x in(-.5,.5): box((x,-.595,.80),(.24,.03,.24),chrom,.02); cyl((x,-.62,.80),.06,.05,dunkel,(math.pi/2,0,0))
        karo(-.582,.20,-.48,6,.16,weiss,schw)
    if k=='kiste4':
        g=M('go',(.85,.47,.08),.25,1); box((0,0,.72),(1.5,1.2,1.44),g,.07); box((0,-.60,.72),(1.24,.09,1.18),M('go2',(1,.62,.16),.18,1),.04); box((0,-.64,.72),(1.08,.04,1.02),M('d2',(.10,.06,.02),.35,.6),.02)
        tor((.12,-.72,.74),.27,.035,chrom,(math.pi/2,0,0)); cyl((.12,-.69,.74),.07,.14,chrom,(math.pi/2,0,0))
        for a in(math.pi/2,math.pi*7/6,math.pi*11/6): rohr([(.12,-.72,.74),(.12+.27*math.cos(a),-.72,.74+.27*math.sin(a))],.03,chrom)
        cyl((-.33,-.67,.95),.11,.05,g,(math.pi/2,0,0)); 
        for z in(.38,1.06): cyl((-.66,-.62,z),.055,.26,chrom)
        for x in(-.55,.55):
            for y in(-.4,.4): box((x,y,-.02),(.22,.22,.10),dunkel,.02)
    if k=='pokal':
        prof=[(.02,.74),(.10,.74),(.09,.90),(.13,1.0),(.36,1.14),(.52,1.40),(.60,1.75),(.62,1.92),(.66,1.96),(.62,2.0),(.57,1.94),(.54,1.72),(.45,1.42),(.30,1.22),(.02,1.16)]; dreh(prof,gold)
        for s in(1,-1): rohr([(s*(.56+.32*math.sin(t)*1.0),0,1.82-.62*(1-math.cos(t))/2*1.0) for t in [i/16*math.pi for i in range(17)]],.05,gold)
        dreh([(0,.74),(.16,.74),(.24,.66),(.26,.58)],gold); tor((0,0,.30),.46,.22,gummi)
        for i in range(28): a=i/28*6.283; box((.685*math.cos(a),.685*math.sin(a),.30),(.03,.07,.26),gummi,.008,(0,0,a))
        cyl((0,0,.42),.34,.36,chrom); cyl((0,0,.57),.27,.06,gold)
        s=5; P=[(math.cos(math.pi/2+i*math.pi/5)*(.20 if i%2==0 else .085),math.sin(math.pi/2+i*math.pi/5)*(.20 if i%2==0 else .085)) for i in range(10)]
        me=bpy.data.meshes.new('st'); me.from_pydata([(x,-.60,1.62+z) for x,z in P]+[(x,-.52,1.62+z) for x,z in P],[],[tuple(range(10))]+[(i,(i+1)%10,10+(i+1)%10,10+i) for i in range(10)]); me.materials.append(orange); o=bpy.data.objects.new('st',me); bpy.context.collection.objects.link(o)
    if k=='muenzen':
        r=random.Random(4)
        def mu(c,rot=(0,0,0)): cyl(c,.40,.10,gold,rot,.02); q=Vector((0,0,.052)); from mathutils import Euler; q.rotate(Euler(rot)); tor(Vector(c)+q,.31,.022,gold,rot); cyl(Vector(c)+q*.9,.13,.03,M('mo',(.80,.36,.03),.25,1),rot,.01)
        for (x,y),n in {(-.55,.25):5,(.35,.35):8,(-.1,-.35):3,(.75,-.25):4}.items():
            for i in range(n): mu((x+r.uniform(-.04,.04),y+r.uniform(-.04,.04),.05+i*.105))
        mu((-.62,-.55,.38),(1.15,.1,.5)); mu((1.05,-.62,.05)); mu((.28,-.80,.05))
    if k=='karten':
        for i,(a,c) in enumerate(((.30,(.03,.22,.55)),(.0,(.20,.05,.40)),(-.30,(.95,.20,.02)))):
            m=M('k%d'%i,c,.35,0,.6); x=-.42+.42*i; y=.10-.10*i; z=.95-.05*abs(i-1); R=(math.pi/2,0,0)
            e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e); e.location=(x,y,z); e.rotation_euler=(-.12,a,0)
            def an(o): o.parent=e
            an(box((0,0,0),(1.0,.05,1.4),weiss,.02)); an(box((0,-.018,0),(.90,.05,1.30),m,.02))
            for j in range(3): an(box((-.16+.16*j,-.046,0),(.07,.006,.72),weiss,0,(0,.35,0)))
def main(k,w=400):
    scene.reset(); sc=scene.common(w,w,40); sc.render.film_transparent=True; wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; b=wd.node_tree.nodes['Background']; b.inputs[0].default_value=(.35,.42,.52,1); b.inputs[1].default_value=.7
    bau(k); h={'pokal':1.0,'muenzen':.42,'karten':.93}.get(k,.70); d={'pokal':5.6,'muenzen':5.0,'karten':5.2}.get(k,5.6)
    scene.area((-2.5,-3.5,4.2),(0,0,h),2.4,2.4,330); scene.area((3.2,-2.0,1.8),(0,0,h),1,3,170,(1,.85,.7)); scene.area((0,3.5,3),(0,0,h),4,1.2,260,(.6,.8,1)); a=0 if k in('pokal','karten') else -.45
    scene.cam((d*math.sin(-a)*.95,-d*math.cos(a),h+(1.0 if k in('pokal','karten') else 2.1)),(0,0,h),lens=62)
    sc.render.image_settings.color_mode='RGBA'; sc.render.filepath=f'/home/claude/aa/out/d_{k}.png'; bpy.ops.render.render(write_still=True)
for k in sys.argv[1:] or ['kiste0','kiste1','kiste2','kiste3','kiste4','pokal','muenzen','karten']: main(k); print('OK',k,flush=True)
