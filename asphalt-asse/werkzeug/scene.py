import bpy, math
from mathutils import Vector
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.preferences.addon_enable(module='cycles')
def common(w,h,smp):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=smp; sc.cycles.use_denoising=True; sc.cycles.max_bounces=6; sc.cycles.transparent_max_bounces=12
    sc.cycles.use_adaptive_sampling=True; sc.cycles.adaptive_threshold=.03; sc.render.threads_mode='AUTO'
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.resolution_percentage=100; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
    sc.view_settings.exposure=.35; sc.render.image_settings.file_format='PNG'; return sc
def area(loc,to,sx,sy,e,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=col
    o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def cam(loc,to,lens=60,ortho=None):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    c.lens=lens
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    bpy.context.scene.camera=o; return o
def studio(w=900,h=560,smp=48,view='card',size=4.4,lift=0):
    sc=common(w,h,smp)
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.12,.15,.20,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.5
    if view=='top':
        wd.node_tree.nodes['Background'].inputs[1].default_value=1.6
        sc.render.film_transparent=True; area((2,3,7),(0,0,0),6,3,900); cam((0,0,12),(0,0,0),ortho=5.6); bpy.context.scene.camera.rotation_euler=(0,0,0); return
    m=bpy.data.materials.new('floor'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.030,.033,.038,1); b.inputs['Roughness'].default_value=.22
    # Hohlkehle
    V=[];F=[]; prof=[(9,0)]+[(-7-3*math.sin(a/12*math.pi/2),3-3*math.cos(a/12*math.pi/2)) for a in range(13)]+[(-10,12)]
    for x,z in prof:
        V+=[(x,-0,z)]
    vv=[]; d=Vector((.62,.78,0)).normalized(); s=Vector((-d.y,d.x,0))
    for x,z in prof:
        for k in (-20,20): q=d*x+s*k; vv.append((q.x,q.y,z))
    for i in range(len(prof)-1): F.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('f'); me.from_pydata(vv,[],F); me.materials.append(m); me.polygons.foreach_set('use_smooth',[True]*len(F)); o=bpy.data.objects.new('f',me); bpy.context.collection.objects.link(o)
    area((.3,.6,4.6),(0,0,0),5.6,1.7,210); area((5.2,2.4,2.0),(0.6,0,.5),1.1,3.4,150,(1,.95,.88)).visible_glossy=False; area((-2.2,5.0,4.0),(-.4,0,.3),5.0,.8,190,(.80,.89,1)); area((-4,-4.5,2.6),(0,0,.8),4,1,230,(.65,.8,1))
    area((-6.2,-7.8,.6),(-9,-11,3.2),9,1.2,420,(.55,.72,1))
    k=size/4.4; cam((5.6*k,5.3*k,1.55*k),(.02,0,.50*k),lens=52)
