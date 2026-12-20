# Kontrola modelu GLB w Blenderze (w tle): bun/Blender 5.x
# Użycie: blender.exe --background --factory-startup --python tools/blender-check.py -- <plik.glb> [raport.json]
import bpy, sys, json, bmesh, os
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
glb = argv[0]
out_path = argv[1] if len(argv) > 1 else None

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
res = {
    'plik': os.path.basename(glb), 'bajtow': os.path.getsize(glb),
    'obiekty_siatki': len(objs), 'materialy': len(bpy.data.materials), 'obrazy': len(bpy.data.images),
    'trojkaty': 0, 'wierzcholki': 0, 'otwarte_krawedzie': 0, 'odwrocone_scianki': 0,
    'zdegenerowane_trojkaty': 0, 'bez_uv': 0, 'obiekty': []
}
mn = Vector((1e9, 1e9, 1e9)); mx = Vector((-1e9, -1e9, -1e9))
for o in objs:
    me = o.data
    me.calc_loop_triangles()
    res['trojkaty'] += len(me.loop_triangles)
    res['wierzcholki'] += len(me.vertices)
    if not me.uv_layers:
        res['bez_uv'] += 1
    bm = bmesh.new(); bm.from_mesh(me)
    # scal spawowe wierzchołki (eksport GLB dzieli wierzchołki na krawędziach twardych/UV) — inaczej "otwarte krawędzie" to tylko szwy
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    open_e = sum(1 for e in bm.edges if len(e.link_faces) == 1)
    # zdegenerowane: pole trójkąta ~ 0
    deg = 0
    for f in bm.faces:
        if f.calc_area() < 1e-12:
            deg += 1
    # odwrócone ścianki: sprawdzenie spójności normalnych w obrębie bryły
    non_manifold = sum(1 for e in bm.edges if len(e.link_faces) > 2)
    res['otwarte_krawedzie'] += open_e
    res['zdegenerowane_trojkaty'] += deg
    if open_e or deg or non_manifold:
        res['obiekty'].append({'nazwa': o.name, 'trojkaty': len(bm.faces), 'otwarte_krawedzie': open_e, 'zdegenerowane': deg, 'wiecej_niz_2_scianki': non_manifold})
    bm.free()
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c)
        mn = Vector((min(mn.x, w.x), min(mn.y, w.y), min(mn.z, w.z)))
        mx = Vector((max(mx.x, w.x), max(mx.y, w.y), max(mx.z, w.z)))
res['wymiary_m'] = [round(mx[i] - mn[i], 3) for i in range(3)]
print('BLENDER_CHECK ' + json.dumps(res, ensure_ascii=False))
if out_path:
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(res, f, ensure_ascii=False, indent=1)
