# ZŁOMOWNIA — eksport świata z swiat/swiat.blend do gry (5 części: baza + strefy 1–4)
# Uruchomienie (Blender 5.3, bez okna):
#   "/g/blender/blender.exe" --background --factory-startup --python swiat/eksport_swiata.py
#
# Co robi:
#  - otwiera swiat/swiat.blend i ustawia klatkę 200 (pełny świat: trawa, liście, duże drzewa),
#  - dzieli świat na 5 części: baza (r < 45) i strefy 1–4 (45–70, 70–95, 95–120, 120–150),
#  - pomija niebo, deszcz, chmury, kałuże, portale, śmieci z portali i płaską ziemię "Teren"
#    (grę obowiązuje jej własna ziemia i niebo) oraz ogrodzenia r 70/95/120
#    (w grze są własne ogrodzenia, które znikają po zdobyciu poziomu),
#  - wyrównuje poziom ziemi każdej części do y = 0 (baza opuszczona o 0,75 m, strefy o 0,15–0,60 m),
#  - eksportuje GLTF_SEPARATE: swiat/glb/swiat-<część>.gltf + .bin + wspólne tekstury
#    w swiat/glb/tekstury (bez skalowania siatek i bez zmniejszania tekstur).
# W grze (index.html) powtórzone modele idą na instancje, a pojedyncze obiekty tego samego
# materiału są scalane — patrz sekcja "ŚWIAT Z BLENDERA" w index.html.
import bpy, math, time, os, collections

ROOT = os.path.dirname(os.path.abspath(__file__))
BLEND = os.path.join(ROOT, 'swiat.blend')
OUT = os.path.join(ROOT, 'glb')

bpy.ops.wm.open_mainfile(filepath=BLEND)
sc = bpy.context.scene
sc.frame_set(200)

SKIP_PREF = ('Teren', 'Niebo', 'Deszcz', 'Chmura', 'Kaluza', 'Portal', 'Smiec')
ZOFF = {'baza': 0.75, 'strefa1': 0.15, 'strefa2': 0.30, 'strefa3': 0.45, 'strefa4': 0.60}
ZONES = (('baza', 45), ('strefa1', 70), ('strefa2', 95), ('strefa3', 120), ('strefa4', 999))


def zone_of(o):
    n = o.name
    if n.startswith(SKIP_PREF):
        return None
    if n.startswith('Strefa 1 '):
        return 'strefa1'
    if n.startswith('Strefa 2 '):
        return 'strefa2'
    if n.startswith('Strefa 3 '):
        return 'strefa3'
    if n.startswith('Strefa 4 '):
        return 'strefa4'
    if n in ('Baza', 'Plac', 'Ulica'):
        return 'baza'
    d = math.hypot(o.matrix_world.translation.x, o.matrix_world.translation.y)
    for nm, lim in ZONES:
        if d < lim:
            return nm
    return 'strefa4'


groups = collections.defaultdict(list)
tris = collections.Counter()
for o in bpy.data.objects:
    if o.type != 'MESH':
        continue
    z = zone_of(o)
    if z is None:
        continue
    d = math.hypot(o.matrix_world.translation.x, o.matrix_world.translation.y)
    if (abs(d - 70) < 1.2 or abs(d - 95) < 1.2 or abs(d - 120) < 1.2) and o.name.startswith('Plot'):
        continue
    groups[z].append(o)
    o.data.calc_loop_triangles()
    tris[z] += len(o.data.loop_triangles)

os.makedirs(OUT, exist_ok=True)
for nm, _ in ZONES:
    t0 = time.time()
    objs = groups[nm]
    for o in objs:
        d = math.hypot(o.matrix_world.translation.x, o.matrix_world.translation.y)
        if d > 140:  # pierścień granicy mapy (r 150) zostaje na poziomie 0,05
            continue
        o.location.z -= ZOFF[nm]
    for o in bpy.data.objects:
        o.select_set(False)
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    out = os.path.join(OUT, 'swiat-' + nm + '.gltf')
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLTF_SEPARATE', use_selection=True,
        export_animations=False, export_apply=False, export_materials='EXPORT',
        export_cameras=False, export_lights=False, export_extras=False, export_yup=True,
        export_texture_dir='tekstury')
    for o in objs:
        d = math.hypot(o.matrix_world.translation.x, o.matrix_world.translation.y)
        if d > 140:
            continue
        o.location.z += ZOFF[nm]
    for o in objs:
        o.select_set(False)
    binf = out.replace('.gltf', '.bin')
    print('ZONE', nm, 'obj', len(objs), 'tri', tris[nm], 's', round(time.time() - t0, 1),
          'binMB', round(os.path.getsize(binf) / 1048576, 2),
          'gltfKB', round(os.path.getsize(out) / 1024, 1), flush=True)
