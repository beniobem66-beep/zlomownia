import bpy, os
from mathutils import Vector

for f in ['beczka-v1', 'plonaca-beczka-v1', 'kontener-rdzawy-v1', 'kontener-niebieski-v1', 'kontener-zielony-v1', 'kontener-zolty-v1', 'skrzynia-v1', 'telewizor-av2', 'komputer-v1', 'kuchenka-v1', 'transformator-v1']:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models', f + '.glb')
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(p))
    mn = Vector((1e9, 1e9, 1e9))
    mx = Vector((-1e9, -1e9, -1e9))
    n = 0
    for o in bpy.data.objects:
        if o.type == 'MESH':
            n += 1
            for c in o.bound_box:
                w = o.matrix_world @ Vector(c)
                mn = Vector((min(mn.x, w.x), min(mn.y, w.y), min(mn.z, w.z)))
                mx = Vector((max(mx.x, w.x), max(mx.y, w.y), max(mx.z, w.z)))
    print('GLB', f, 'siatki', n, 'min', [round(v, 2) for v in mn], 'max', [round(v, 2) for v in mx])
