# Autos als kleine Binärmodelle fürs Rennen: python ex_car.py [ids]
import sys,time,json,gzip,struct,os,math,numpy as np,bpy,bmesh,scene,cars,fleet80,fleet_neu as fleet
from mathutils import Vector
fleet.C.update(fleet80.C); cars.LOD=.34; cars.LD=.45
OUT='/home/claude/p5gv5yshgj-hub.github.io/asphalt-asse/modelle'; os.makedirs(OUT,exist_ok=True)
C0=cars.Car
class Car(C0):
    def pline(s,*a,**k): pass
    def inside(s,*a): pass
    def tube(s,pts,r,m,cyc=False):
        if r<.0075: return True
        if len(pts)>30: pts=pts[::2]
        return C0.tube(s,pts,r,m,cyc)
    def cyl(s,c,r,d,m,cap=True,seg=64):
        o=C0.cyl(s,c,r,d,m,cap,seg)
        if r<.012: s.weg.append(o)
        return o
    def wheels(s): a=len(s.obs); C0.wheels(s); s.rad=(a,a+(len(s.obs)-a)//4,len(s.obs))
    def build(s): s.weg=[]; C0.build(s)
def srgb(c): return [int(round(255*(12.92*x if x<.0031308 else 1.055*x**(1/2.4)-.055))) for x in (min(1,max(0,v)) for v in c)]
def info(m,p,car):
    b=m.node_tree.nodes['Principled BSDF']; v=lambda k:b.inputs[k].default_value; em=v('Emission Strength'); c=list(v('Base Color'))[:3]
    if em: c=list(v('Emission Color'))[:3]
    if b.inputs['Base Color'].links: c=list(p['col']); 
    hole=any(m==x for x in (car.paint,car.black,car.stripe))
    return srgb(c)+[int(v('Metallic')*255),int(max(.05,v('Roughness'))*255),min(255,int(em*18)),255 if hole else 0],bool(b.inputs['Base Color'].links)
def sammle(objs,dg,p,car,mitte=None):
    V={};verts=[];tri=[]
    for o in objs:
        e=o.evaluated_get(dg); me=e.to_mesh(); M=o.matrix_world; N=M.to_3x3().inverted_safe().transposed()
        if not len(me.polygons): continue
        mats=[info(s.material,p,car) for s in o.material_slots]; bm=bmesh.new(); bm.from_mesh(me); e.to_mesh_clear(); bm.normal_update()
        nl=bm.verts.layers.float_vector.new('n0')
        for v in bm.verts: v[nl]=v.normal
        bmesh.ops.dissolve_limit(bm,angle_limit=math.radians(3.2),use_dissolve_boundaries=False,verts=bm.verts,edges=bm.edges,delimit={'MATERIAL'})
        bmesh.ops.triangulate(bm,faces=bm.faces); bm.normal_update()
        for f in bm.faces:
            if f.calc_area()<1e-9: continue
            q=[]; (m,di)=mats[min(f.material_index,len(mats)-1)]; m=list(m)
            for v in f.verts:
                n=(N@(v[nl] if f.smooth else f.normal)).normalized(); x=M@v.co; mm=m
                if di and p.get('dirt'):
                    k=max(0,min(1,(p['dirt']*.62-x.z)/.22+.35*math.sin(x.x*17)*math.sin(x.x*7+x.y*9))); mm=[int(a+(b-a)*k) for a,b in zip(m[:3],(112,92,68))]+[int(m[3]*(1-k)),int(m[4]+(235-m[4])*k)]+m[5:]
                if mitte is not None: x=x-mitte
                key=(round(x.x*1000),round(x.z*1000),round(-x.y*1000),round(n.x*30)*4,round(n.z*30)*4,round(-n.y*30)*4,*mm)
                i=V.get(key)
                if i is None: i=V[key]=len(verts); verts.append(key)
                q.append(i)
            if len(set(q))==3: tri.append(q)
        bm.free()
    a=np.array(verts); t=np.array(tri)
    # Index nach Nutzung sortieren (packt besser)
    return a,t
def pack(a,t):
    d=lambda x: np.diff(x,axis=0,prepend=0)
    return b''.join([a[:,k].astype('<i2').tobytes() for k in range(3)]+[a[:,k].astype('i1').tobytes() for k in range(3,6)]+[a[:,k].astype('u1').tobytes() for k in range(6,13)]+[t.reshape(-1).astype('<u4').tobytes()])
if __name__=='__main__':
    for i in sys.argv[1:] or list(fleet.C):
        t0=time.time(); p=fleet.C[i]; p.setdefault('H',0); scene.reset(); c=Car(p); bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
        r0,r1,r2=c.rad; rad=[o for o in c.obs[r0:r1] if not any(s.material==c.cal for s in o.material_slots)]; weg=set(id(x) for x in c.weg); body=[o for k,o in enumerate(c.obs) if not r0<=k<r2 and o not in c.weg]
        w=p.get('tw',.22); y=c.hw+p.get('flare',.03)*.4-w/2-.012
        A,T=sammle(body,dg,p,c); B,U=sammle(rad,dg,p,c,Vector((c.xf,y,p['r'])))
        h=json.dumps(dict(n=len(A),t=len(T),wn=len(B),wt=len(U),xf=round(c.xf,3),xr=round(c.xr,3),y=round(y,3),r=p['r'],R=round(p['r']+p.get('gap',.05),3),hw=round(c.hw,3),L=p['L'])).encode(); h+=b' '*(-len(h)%4)
        raw=struct.pack('<I',len(h))+h+pack(A,T)+pack(B,U); z=gzip.compress(raw,9,mtime=0); open(f'{OUT}/{i}.bin','wb').write(z); print('EX',i,len(T),len(U),len(A),len(z)//1024,'KB',round(time.time()-t0,1),flush=True)
