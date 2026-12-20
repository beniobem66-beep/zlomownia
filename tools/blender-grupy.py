# Grupy elementów (styk/odstęp <= 6 mm) w modelu GLB — do wykrywania części wiszących i szczelin.
# Użycie: blender.exe --background --factory-startup --python tools/blender-grupy.py -- <plik.glb> [raport.json]
import bpy, sys, json, os
from mathutils import Vector
from mathutils.bvhtree import BVHTree

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
glb = argv[0]
out_path = argv[1] if len(argv) > 1 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
M = []
for o in objs:
    me = o.data; mw = o.matrix_world
    verts = [mw @ v.co for v in me.vertices]
    tris = [tuple(p.vertices) for p in me.polygons]
    if not tris: continue
    mn = Vector((min(v.x for v in verts), min(v.y for v in verts), min(v.z for v in verts)))
    mx = Vector((max(v.x for v in verts), max(v.y for v in verts), max(v.z for v in verts)))
    M.append({'name': o.name, 'bvh': BVHTree.FromPolygons(verts, tris, all_triangles=False), 'min': mn, 'max': mx, 'tris': len(tris), 'verts': verts})

n = len(M)
parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]; x = parent[x]
    return x
def union(a, b):
    ra, rb = find(a), find(b)
    if ra != rb: parent[ra] = rb

TOL = 0.006
for i in range(n):
    a = M[i]
    for j in range(i + 1, n):
        b = M[j]
        if a['max'].x + TOL < b['min'].x or b['max'].x + TOL < a['min'].x: continue
        if a['max'].y + TOL < b['min'].y or b['max'].y + TOL < a['min'].y: continue
        if a['max'].z + TOL < b['min'].z or b['max'].z + TOL < a['min'].z: continue
        near = False
        try:
            if a['bvh'].overlap(b['bvh']): near = True
        except Exception: pass
        if not near:
            small, big = (a, b) if a['tris'] <= b['tris'] else (b, a)
            for v in small['verts']:
                hit = big['bvh'].find_nearest(v, TOL)
                if hit[0] is not None and hit[3] is not None and hit[3] <= TOL:
                    near = True; break
        if near: union(i, j)

from collections import defaultdict
groups = defaultdict(list)
for i in range(n): groups[find(i)].append(i)
gg = []
minz_all = min(m['min'].z for m in M)
for r, idx in groups.items():
    gminz = min(M[i]['min'].z for i in idx)
    gmaxz = max(M[i]['max'].z for i in idx)
    gg.append({'obj': [M[i]['name'] for i in idx[:10]], 'n': len(idx), 'tris': sum(M[i]['tris'] for i in idx), 'minz_mm': round(gminz * 1000, 1), 'maxz_mm': round(gmaxz * 1000, 1), 'grounded': gminz <= minz_all + 0.006})
# najbliższa odległość grupy nie-grounded do grupy grounded (minimalna odległość wierzchołek->BVH)
ground_ids = [k for k, g in enumerate(gg) if g['grounded']]
for k, g in enumerate(gg):
    if g['grounded']:
        g['dist_to_ground_mm'] = 0.0
        continue
    idx = groups[list(groups.keys())[k]]
    best = 1e9
    for i in idx:
        for gi in ground_ids:
            gidx = groups[list(groups.keys())[gi]]
            for j in gidx:
                if M[i]['tris'] > 60 and (M[j]['tris'] > M[i]['tris']): pass
                for v in M[i]['verts']:
                    hit = M[j]['bvh'].find_nearest(v)
                    if hit[0] is not None and hit[3] < best: best = hit[3]
            if best < 0.03: break
        if best < 0.03: break
    g['dist_to_ground_mm'] = round(best * 1000, 1) if best < 1e8 else None
gg.sort(key=lambda g: (g['grounded'], g['minz_mm']))
res = {'plik': os.path.basename(glb), 'min_z_mm': round(minz_all * 1000, 1), 'grupy': len(gg), 'grupy_nie_przytwierdzone': [g for g in gg if not g['grounded']], 'grupy_przytwierdzone': len(ground_ids)}
print('BLENDER_GRUPY ' + json.dumps(res, ensure_ascii=False))
if out_path:
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(res, f, ensure_ascii=False, indent=1)
