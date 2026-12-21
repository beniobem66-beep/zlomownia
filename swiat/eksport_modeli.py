import bpy, os

BASE = r'G:\Lokalne Ai\swiat'
MODELS = os.path.abspath(os.path.join(BASE, '..', 'models'))
os.environ['SWIAT_BEZ_ZAPISU'] = '1'

plik = os.path.join(BASE, 'zadanie.py')
kod = open(plik, encoding='utf-8').read()
exec(compile(kod, plik, 'exec'), {'__name__': '__main__', '__file__': plik})


def potomki(o):
    out = [o]
    for c in o.children:
        out += potomki(c)
    return out


def eksport(root_name, out_name, zero_rot=False):
    root = bpy.data.objects.get(root_name)
    if root is None:
        print('BRAK', root_name)
        return
    objs = potomki(root)
    root.location = (0.0, 0.0, 0.0)
    if zero_rot:
        root.rotation_euler = (0.0, 0.0, 0.0)
    for o in bpy.context.view_layer.objects:
        o.select_set(False)
    for o in objs:
        o.hide_set(False)
        o.select_set(True)
    bpy.context.view_layer.objects.active = root
    bpy.ops.export_scene.gltf(filepath=os.path.join(MODELS, out_name + '.glb'), export_format='GLB',
                              use_selection=True, export_yup=True)
    print('EXPORT', out_name, 'obiektow', len(objs))


lista = [
    ('Opona_S1_0', 'opona-v1', False),
    ('Stos_S1_0', 'stos-opon-v1', False),
    ('Paleta_S1_0', 'paleta-v1', False),
    ('Lampa_0', 'lampa-v1', False),
    ('Slupek_0', 'slupek-v1', False),
    ('Bariera_0', 'bariera-v1', False),
    ('Szpula_0', 'szpula-v1', False),
    ('Krzak_S1_0', 'krzak-v1', False),
    ('Halda_S1_0', 'halda-v1', True),
    ('Plot_stary_0', 'plot-stary-v1', False),
]
for r, o, zr in lista:
    eksport(r, o, zr)
