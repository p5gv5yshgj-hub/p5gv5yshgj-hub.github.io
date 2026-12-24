import scene,cars,fleet_neu as fleet,bpy
p=fleet.C['corsa']; p.setdefault('H',0); scene.reset(); cars.Car(p); scene.studio(1024,1024,40,'card',4.4); bpy.data.objects.remove(bpy.context.scene.camera); scene.cam((6.6,3.4,1.2),(1.0,.1,.62),lens=85); bpy.context.scene.view_settings.exposure=.7
bpy.context.scene.render.filepath='/home/claude/aa/icon.png'; bpy.ops.render.render(write_still=True)
