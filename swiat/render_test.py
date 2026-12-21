import bpy, math, os
from mathutils import Vector

sc = bpy.context.scene
sc.render.engine = 'BLENDER_WORKBENCH'
sc.render.resolution_x = 800
sc.render.resolution_y = 450
sc.display.shading.light = 'STUDIO'
sc.display.shading.color_type = 'MATERIAL'

cam = sc.camera
BASE = os.path.dirname(os.path.abspath(__file__))


def ustaw(oczy, cel):
    cam.location = Vector(oczy)
    d = Vector(cel) - Vector(oczy)
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()


def strzel(nazwa):
    sc.render.filepath = os.path.join(BASE, nazwa)
    bpy.ops.render.render(write_still=True)


def blisko(nazwa_ob, plik, dx=3.0, dy=-3.6, dz=2.4, cel_z=0.8):
    ob = bpy.data.objects.get(nazwa_ob)
    if ob is None:
        print('BRAK', nazwa_ob)
        return
    p = ob.matrix_world.translation
    ustaw((p.x + dx, p.y + dy, p.z + dz), (p.x, p.y, p.z + cel_z))
    strzel(plik)


print('SUMA', len(bpy.data.objects))
print('KONT', [o.name for o in bpy.data.objects if o.name.startswith('Kontenery')][:10])
blisko('Kontenery_A_0', 'podglad_kontenery.png', 7.0, -8.0, 5.5, 2.2)
blisko('Beczka_S1_0', 'podglad_plonaca.png', 2.2, -2.6, 2.0, 0.8)
blisko('TV_0', 'podglad_tv.png', 2.2, -2.6, 1.8, 0.5)
blisko('Beczka_b3', 'podglad_plonaca_baza.png', 2.2, -2.6, 2.0, 0.8)
