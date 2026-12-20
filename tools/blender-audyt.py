# Część 2 — pełny audyt modelu GLB w Blenderze (w tle).
# Użycie: blender.exe --background --factory-startup --python tools/blender-audyt.py -- <plik.glb> [raport.json]
# Sprawdza: A geometria/domknięcie, B normalne/zwroty ścianek, C przenikanie/duplikaty (z-fighting), D UV, E (dane do oceny wizualnej).
import bpy, sys, json, bmesh, os, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
glb = argv[0]
out_path = argv[1] if len(argv) > 1 else None

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']

res = {
    'plik': os.path.basename(glb), 'bajtow': os.path.getsize(glb),
    'obiekty': len(objs), 'materialy': len(bpy.data.materials), 'obrazy': len(bpy.data.images),
    'trojkaty': 0,
    'A_otwarte_krawedzie': 0, 'A_krawedzie_ponad_2': 0, 'A_zdegenerowane': 0, 'A_otwarte_bryly': [], 'A_plaszczyzny': 0,
    'B_niespojne_zwroty': 0, 'B_odwrocone_sciankowe': [], 'B_ujemna_objetosc': [],
    'C_duplikaty_trojkatow': 0, 'C_duplikaty_przyklady': [], 'C_przeciecia_par': 0, 'C_przeciecia_top': [],
    'D_uv_outliers': [], 'D_bez_uv': 0,
    'wiszace': [], 'grupy_wiszace': 0,
    'wymiary': [0, 0, 0], 'min_z': 0,
}

mesh_info = []  # do wykrywania duplikatów i przeciec
tri_hash = {}
bbox_all_min = Vector((1e9, 1e9, 1e9)); bbox_all_max = Vector((-1e9, -1e9, -1e9))

for o in objs:
    me = o.data
    me.calc_loop_triangles()
    mw = o.matrix_world
    verts_w = [mw @ v.co for v in me.vertices]
    tris = [tuple(t.vertices) for t in me.loop_triangles]
    res['trojkaty'] += len(tris)
    mat_names = []
    if o.material_slots:
        for s in o.material_slots:
            if s.material: mat_names.append(s.material.name)
    if not me.uv_layers:
        res['D_bez_uv'] += 1
    bbmin = Vector((min(v.x for v in verts_w), min(v.y for v in verts_w), min(v.z for v in verts_w)))
    bbmax = Vector((max(v.x for v in verts_w), max(v.y for v in verts_w), max(v.z for v in verts_w)))
    for i in range(3):
        bbox_all_min[i] = min(bbox_all_min[i], bbmin[i]); bbox_all_max[i] = max(bbox_all_max[i], bbmax[i])

    # bmesh po spawaniu (do topologii, zwrotów i objetosci)
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.verts.ensure_lookup_table(); bm.edges.ensure_lookup_table(); bm.faces.ensure_lookup_table()
    open_e = 0; nonman = 0; incons = 0
    for e in bm.edges:
        n = len(e.link_faces)
        if n == 1: open_e += 1
        elif n > 2: nonman += 1
        elif n == 2:
            # spójny zwrot: dwie ścianki powinny przechodzić krawędzią w przeciwnych kierunkach
            f1, f2 = e.link_faces
            def dir_in(f):
                for l in f.loops:
                    if l.edge == e:
                        return l.vert == e.verts[0]
                return None
            if dir_in(f1) == dir_in(f2): incons += 1
    deg = sum(1 for f in bm.faces if f.calc_area() < 1e-12)
    vol = None
    if open_e == 0 and nonman == 0 and len(bm.faces) >= 4:
        try: vol = bm.calc_volume(signed=True)
        except Exception: vol = None
    # UV: rozciagnięcie (stosunek pola UV do pola 3D wzgledem mediany bryły)
    uv_out = 0
    if me.uv_layers:
        uvl = me.uv_layers.active.data
        areas = []
        for p in me.polygons:
            if len(p.vertices) < 3: continue
            a3 = p.area
            uvs = [uvl[li].uv for li in p.loop_indices]
            au = 0.0
            for k in range(1, len(uvs) - 1):
                au += abs((uvs[k].x - uvs[0].x) * (uvs[k + 1].y - uvs[0].y) - (uvs[k + 1].x - uvs[0].x) * (uvs[k].y - uvs[0].y)) * 0.5
            if a3 > 1e-12: areas.append(au / a3)
        if len(areas) >= 8:
            areas_s = sorted(areas); med = areas_s[len(areas_s) // 2]
            if med > 1e-12:
                uv_out = sum(1 for a in areas if a > med * 25 or a < med / 25)
    if vol is not None and vol < -1e-9:
        res['B_ujemna_objetosc'].append({'nazwa': o.name, 'objetosc_m3': round(vol, 6)})
    if incons: res['B_niespojne_zwroty'] += incons
    if open_e == 0 and deg == 0 and incons == 0 and len(bm.faces) == 2 and nonman == 0:
        res['A_plaszczyzny'] += 1
    elif open_e > 0 and nonman == 0:
        res['A_otwarte_bryly'].append({'nazwa': o.name, 'otwarte': open_e, 'trojkaty': len(bm.faces), 'materialy': mat_names})
    res['A_otwarte_krawedzie'] += open_e
    res['A_krawedzie_ponad_2'] += nonman
    res['A_zdegenerowane'] += deg
    if uv_out: res['D_uv_outliers'].append({'nazwa': o.name, 'powyzej_25x_mediany': uv_out, 'trojkaty': len(bm.faces)})
    bm.free()

    # duplikaty trójkątów w przestrzeni świata (z-fighting / zdublowane bryły)
    cm = [(round(v.x, 4), round(v.y, 4), round(v.z, 4)) for v in verts_w]
    for t in tris:
        key = tuple(sorted([cm[t[0]], cm[t[1]], cm[t[2]]]))
        prev = tri_hash.get(key)
        if prev is None:
            tri_hash[key] = (o.name, mat_names[0] if mat_names else '')
        else:
            res['C_duplikaty_trojkatow'] += 1
            if len(res['C_duplikaty_przyklady']) < 8 and prev[0] != o.name:
                res['C_duplikaty_przyklady'].append(prev[0] + ' <-> ' + o.name)

    # BVH w przestrzeni świata (do przecięć i wiszących elementów)
    w_tris = [[verts_w[t[0]], verts_w[t[1]], verts_w[t[2]]] for t in tris]
    idx = list(range(len(tris)))
    try:
        bvh = BVHTree.FromPolygons(verts_w, tris, all_triangles=True)
    except Exception:
        bvh = None
    mesh_info.append({'name': o.name, 'bvh': bvh, 'min': bbmin, 'max': bbmax, 'tris': len(tris), 'mats': mat_names, 'verts': verts_w})

# C: pary obiektów, których trójkąty się przecinają
pairs = []
for i in range(len(mesh_info)):
    a = mesh_info[i]
    if a['bvh'] is None: continue
    for j in range(i + 1, len(mesh_info)):
        b = mesh_info[j]
        if b['bvh'] is None: continue
        if a['max'].x < b['min'].x or b['max'].x < a['min'].x: continue
        if a['max'].y < b['min'].y or b['max'].y < a['min'].y: continue
        if a['max'].z < b['min'].z or b['max'].z < a['min'].z: continue
        try:
            ov = a['bvh'].overlap(b['bvh'])
        except Exception:
            ov = []
        if ov:
            pairs.append((i, j, len(ov)))
res['C_przeciecia_par'] = len(pairs)
pairs.sort(key=lambda x: -x[2])
for i, j, n in pairs[:10]:
    res['C_przeciecia_top'].append({'a': mesh_info[i]['name'], 'b': mesh_info[j]['name'], 'par_trojkatow': n, 'mat_a': (mesh_info[i]['mats'][0] if mesh_info[i]['mats'] else ''), 'mat_b': (mesh_info[j]['mats'][0] if mesh_info[j]['mats'] else '')})

# E: elementy wiszące — grupy obiektów (styk/odstęp <= 6 mm), które nie dotykają podłogi (min z > 5 mm)
n = len(mesh_info)
parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]; x = parent[x]
    return x
def union(a, b):
    ra, rb = find(a), find(b)
    if ra != rb: parent[ra] = rb

TOL = 0.006
bvh_idx = [i for i in range(n) if mesh_info[i]['bvh'] is not None]
for ii in range(len(bvh_idx)):
    i = bvh_idx[ii]; a = mesh_info[i]
    for jj in range(ii + 1, len(bvh_idx)):
        j = bvh_idx[jj]; b = mesh_info[j]
        if a['max'].x + TOL < b['min'].x or b['max'].x + TOL < a['min'].x: continue
        if a['max'].y + TOL < b['min'].y or b['max'].y + TOL < a['min'].y: continue
        if a['max'].z + TOL < b['min'].z or b['max'].z + TOL < a['min'].z: continue
        near = False
        try:
            if a['bvh'].overlap(b['bvh']): near = True
        except Exception: pass
        if not near:
            # test odległości: próbkuj wierzchołki mniejszej siatki
            small, big = (a, b) if a['tris'] <= b['tris'] else (b, a)
            step = max(1, len(small['verts']) // 200)
            for v in small['verts'][::step]:
                hit = big['bvh'].find_nearest(v, TOL)
                if hit is not None and hit[0] is not None and hit[3] is not None and hit[3] <= TOL:
                    near = True; break
        if near: union(i, j)
from collections import defaultdict
groups = defaultdict(list)
for i in range(n): groups[find(i)].append(i)
floating = []
for g, members in groups.items():
    gminz = min(mesh_info[i]['min'].z for i in members)
    if gminz > 0.005:
        floating.extend(members)
res['grupy_wiszace'] = sum(1 for g, m in groups.items() if min(mesh_info[i]['min'].z for i in m) > 0.005)
res['wiszace'] = [{'nazwa': mesh_info[i]['name'], 'trojkaty': mesh_info[i]['tris'], 'min_z_mm': round(mesh_info[i]['min'].z * 1000, 1), 'mat': (mesh_info[i]['mats'][0] if mesh_info[i]['mats'] else '')} for i in sorted(floating)][:12]

res['wymiary'] = [round(bbox_all_max[i] - bbox_all_min[i], 3) for i in range(3)]
res['min_z'] = round(bbox_all_min.z, 4)

# porządkuj listy
res['A_otwarte_bryly'].sort(key=lambda x: -x['otwarte'])
res['A_otwarte_bryly'] = res['A_otwarte_bryly'][:14]
print('BLENDER_AUDYT ' + json.dumps(res, ensure_ascii=False))
if out_path:
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(res, f, ensure_ascii=False, indent=1)
