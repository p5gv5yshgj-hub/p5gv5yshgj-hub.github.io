import sys,time,bpy,scene,cars,fleet80,fleet_neu as fleet
fleet.C.update(fleet80.C)
view=sys.argv[1]; w,h,s=map(int,sys.argv[2:5]); ids=sys.argv[5:] or list(fleet80.C)
import os; os.makedirs('out',exist_ok=True)
for i in ids:
    t=time.time(); p=fleet.C[i]; p.setdefault('H',0); scene.reset(); cars.Car(p); scene.studio(w,h,s,view,max(4.3,p['L'],p['top'][3][1]*4.0)*(p.get('zoom',1) if view=='card' else 1)); bpy.context.scene.render.filepath=f'/home/claude/aa/out/{view}_{i}.png'; bpy.ops.render.render(write_still=True); print('OK',i,round(time.time()-t,1),flush=True)
