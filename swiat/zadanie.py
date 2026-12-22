import bpy, bmesh, math, random, os
from mathutils import Matrix, Vector

# 2026-12-21: przebudowa mapy po podmianie modelu auto-v1 (nowy wrak auta) w katalogu/laboratorium.

# ===== unikanie kolizji przy rozmieszczaniu modeli (2026-12-21) =====
_ZAJETE = []


def _wymiary(klucz):
    if klucz.startswith('kontener'):
        return (3.40, 2.46)
    return {
        'auto-v1': (2.60, 1.58),
        'pralka-v1': (0.40, 0.92),
        'lodowka-v1': (0.42, 1.70),
        'kuchenka-v1': (0.40, 0.92),
        'komputer-v1': (0.34, 0.48),
        'transformator-v1': (0.58, 1.35),
        'telewizor-av2': (0.46, 0.55),
        'beczka-v1': (0.38, 0.92),
        'plonaca-beczka-v1': (0.42, 0.95),
        'skrzynia-v1': (0.74, 0.85),
        'paleta': (0.78, 0.20),
        'stos-opon': (0.45, 1.15),
        'opona-v1': (0.36, 0.24),
        'szpula-v1': (0.62, 1.05),
        'ph-opona-v1': (0.34, 0.35),
        'ph-bariera-betonowa-v1': (0.95, 0.85),
        'ph-auto-przykryte-v1': (2.30, 1.75),
        'ph-kosz-v1': (0.34, 1.00),
    }.get(klucz, (0.50, 0.90))


def _styk(x, y, r, z0, z1, pomij=None):
    for (_n, px, py, pr, pz0, pz1) in _ZAJETE:
        if pomij and _n.startswith(pomij):
            continue
        if z1 <= pz0 + 0.15 or z0 >= pz1 - 0.15:
            continue
        if (x - px) ** 2 + (y - py) ** 2 < (r + pr + 0.22) ** 2:
            return True
    return False


def zajmij(nazwa, klucz, x, y, z, skala=1.0, wymus=False, pomij=None):
    r, h = _wymiary(klucz)
    r *= skala
    zz0 = z - 0.15
    zz1 = z + h * skala
    if not wymus and _styk(x, y, r, zz0, zz1, pomij):
        krok = max(0.80, r * 0.55)
        for i in range(1, 80):
            a = i * 2.39996323
            rad = krok * math.sqrt(i)
            xx = x + rad * math.cos(a)
            yy = y + rad * math.sin(a)
            if not _styk(xx, yy, r, zz0, zz1, pomij):
                x, y = xx, yy
                break
    _ZAJETE.append((nazwa, x, y, r, zz0, zz1))
    return x, y

for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
for m in list(bpy.data.materials):
    bpy.data.materials.remove(m)
try:
    _SZABLONY.clear()
except NameError:
    pass
try:
    _TEKSTURY.clear()
except NameError:
    pass
for _me in list(bpy.data.meshes):
    if _me.users == 0:
        bpy.data.meshes.remove(_me)
for _im in list(bpy.data.images):
    if _im.users == 0 and _im.name not in ('Render Result', 'Viewer Node'):
        bpy.data.images.remove(_im)
for _tx in list(bpy.data.texts):
    if _tx.name.startswith('postep_gry'):
        bpy.data.texts.remove(_tx)


def mat(nazwa, kolor, rough=0.9, metal=0.0):
    m = bpy.data.materials.new(nazwa)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*kolor, 1.0)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    m.diffuse_color = (*kolor, 1.0)
    return m


_TEKSTURY = {}


def tekstura(plik):
    if plik in _TEKSTURY:
        return _TEKSTURY[plik]
    sc = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib', 'tex', plik))
    img = bpy.data.images.load(sc)
    img.name = plik
    img.pack()
    _TEKSTURY[plik] = img
    return img


def tekstura_sw(plik):
    """Tekstura swiata z katalogu swiat/tekstury (CC0, patrz swiat/tekstury/SOURCES.md)."""
    if plik in _TEKSTURY:
        return _TEKSTURY[plik]
    sc = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tekstury', plik))
    img = bpy.data.images.load(sc)
    img.name = plik
    img.pack()
    _TEKSTURY[plik] = img
    return img


def mat_tex(nazwa, plik, rough=0.9, metal=0.0, podglad=(0.5, 0.5, 0.5), emisja=0.0):
    m = bpy.data.materials.new(nazwa)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes.get('Principled BSDF')
    tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = tekstura(plik)
    tex.location = (-360, 180)
    nt.links.new(tex.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emisja > 0:
        nt.links.new(tex.outputs['Color'], b.inputs['Emission Color'])
        b.inputs['Emission Strength'].default_value = emisja
    m.diffuse_color = (*podglad, 1.0)
    return m


# ===== Tekstury PBR 1K (ambientCG, CC0) — swiat/tekstury/pbr/<katalog>/ =====
_PBR_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tekstury', 'pbr')


def tekstura_pbr(plik):
    if plik in _TEKSTURY:
        return _TEKSTURY[plik]
    img = bpy.data.images.load(plik)
    img.name = os.path.basename(plik)
    img.pack()
    _TEKSTURY[plik] = img
    return img


def mat_pbr(nazwa, katalog, podglad=(0.5, 0.5, 0.5), rough=0.95, metal=0.0):
    """Material PBR z teksturami 1K ambientCG (CC0): kolor, chropowatosc, metalicznosc, normalna.
    Mapowanie po UV (siatki bez UV dostaja rzut pudelkowy w nadaj_uv_pbr)."""
    m = bpy.data.materials.new(nazwa)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes.get('Principled BSDF')

    def tex(sufiks, cs):
        p = os.path.join(_PBR_DIR, katalog, katalog + sufiks)
        if not os.path.exists(p):
            return None
        n = nt.nodes.new('ShaderNodeTexImage')
        n.image = tekstura_pbr(p)
        try:
            n.image.colorspace_settings.name = cs
        except Exception:
            pass
        n.location = (-420, 0)
        return n

    c = tex('_Color.jpg', 'sRGB')
    if c:
        nt.links.new(c.outputs['Color'], b.inputs['Base Color'])
    r = tex('_Roughness.jpg', 'Non-Color')
    if r:
        nt.links.new(r.outputs['Color'], b.inputs['Roughness'])
    else:
        b.inputs['Roughness'].default_value = rough
    me = tex('_Metalness.jpg', 'Non-Color')
    if me:
        nt.links.new(me.outputs['Color'], b.inputs['Metallic'])
    else:
        b.inputs['Metallic'].default_value = metal
    nr = tex('_NormalGL.jpg', 'Non-Color')
    if nr:
        nm = nt.nodes.new('ShaderNodeNormalMap')
        nt.links.new(nr.outputs['Color'], nm.inputs['Color'])
        nt.links.new(nm.outputs['Normal'], b.inputs['Normal'])
    m.diffuse_color = (*podglad, 1.0)
    return m


def nowy(nazwa, verts, faces, material):
    me = bpy.data.meshes.new(nazwa)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(nazwa, me)
    bpy.context.collection.objects.link(ob)
    ob.data.materials.append(material)
    return ob


def pierscien_plaski(nazwa, r0, r1, material, z=0.02, seg=160):
    verts = []
    faces = []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        c, s = math.cos(a), math.sin(a)
        verts += [(r0 * c, r0 * s, z), (r1 * c, r1 * s, z)]
    for i in range(seg):
        j = (i + 1) % seg
        faces.append((2 * i, 2 * j, 2 * j + 1, 2 * i + 1))
    return nowy(nazwa, verts, faces, material)


def plot(nazwa, r, grubosc, wysokosc, material, z=0.0, seg=160):
    r0, r1 = r - grubosc / 2, r + grubosc / 2
    verts = []
    faces = []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        c, s = math.cos(a), math.sin(a)
        verts += [(r0 * c, r0 * s, z), (r1 * c, r1 * s, z),
                  (r1 * c, r1 * s, z + wysokosc), (r0 * c, r0 * s, z + wysokosc)]
    for i in range(seg):
        j = (i + 1) % seg
        a, b, c, d = 4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 3
        e, f, g, h = 4 * j, 4 * j + 1, 4 * j + 2, 4 * j + 3
        faces += [(a, e, f, b), (b, f, g, c), (c, g, h, d), (a, b, c, d), (e, h, g, f)]
    return nowy(nazwa, verts, faces, material)


def plot_ring(prefix, r, grubosc, wysokosc, material, segmenty=90, z=0.05):
    e = bpy.data.objects.new(prefix, None)
    bpy.context.collection.objects.link(e)
    e.location = (0, 0, z)
    dl = 2 * math.pi * r / segmenty * 1.08
    for i in range(segmenty):
        a = 2 * math.pi * i / segmenty
        ob = box('Plot_seg', -dl / 2, -grubosc / 2, 0.0, dl / 2, grubosc / 2, wysokosc, material)
        ob.location = (r * math.cos(a), r * math.sin(a), 0.0)
        ob.rotation_euler = (0, 0, a + math.pi / 2)
        ob.parent = e
    return e


def box(nazwa, x0, y0, z0, x1, y1, z1, material):
    verts = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0),
             (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
    faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    return nowy(nazwa, verts, faces, material)


def grupa(nazwa, x, y, kat):
    e = bpy.data.objects.new(nazwa, None)
    bpy.context.collection.objects.link(e)
    e.location = (x, y, 0.75)
    e.rotation_euler = (0, 0, math.radians(kat))
    return e


def dodaj(e, ob):
    ob.parent = e
    return ob


def dach(e, L, Wd, H, h, material, okap=0.5):
    x0, x1 = -L / 2 - okap, L / 2 + okap
    y0, y1 = -Wd / 2 - okap, Wd / 2 + okap
    zp = H + h
    verts = [(x0, y0, H), (x1, y0, H), (x1, y1, H), (x0, y1, H),
             (x0, 0, zp), (x1, 0, zp)]
    faces = [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5)]
    return dodaj(e, nowy('Dach', verts, faces, material))


# 22.12.2026: materialy budynkow i haldy na teksturach PBR 1K ambientCG (CC0) — przeniesione ze swiata testowego
M_BETON = mat_pbr('Beton', 'Concrete034_1K-JPG', podglad=(0.50, 0.50, 0.48), rough=0.95)
M_CEGLA = mat_pbr('Cegla', 'PaintedPlaster017_1K-JPG', podglad=(0.42, 0.22, 0.16), rough=0.9)
M_BLACHA = mat_pbr('Blacha', 'CorrugatedSteel009_1K-JPG', podglad=(0.52, 0.54, 0.55), rough=0.5, metal=0.6)
M_DACH = mat('Dach', (0.16, 0.17, 0.19), rough=0.7)
M_BRAMA = mat('Brama', (0.20, 0.26, 0.32), rough=0.5, metal=0.5)
M_OKNO = mat('Okno', (0.05, 0.08, 0.10), rough=0.15, metal=0.3)
M_RDZA = mat('Rdza', (0.30, 0.16, 0.09), rough=0.95)
M_PEKN = mat('Pekniecie', (0.05, 0.045, 0.04), rough=1.0)
M_PLAMA = mat('Plama', (0.36, 0.35, 0.33), rough=0.95)
M_OPONA = mat_tex('Opona', 'swiat-guma.jpg', rough=0.95, podglad=(0.07, 0.07, 0.075))
M_BECZKA = mat('Beczka', (0.35, 0.18, 0.10), rough=0.75, metal=0.3)
M_FELGA = mat('Felga', (0.45, 0.45, 0.46), rough=0.5, metal=0.7)
M_STAL = mat('Stal', (0.38, 0.39, 0.42), rough=0.55, metal=0.7)
M_ZOLTY = mat_tex('Zolty', 'swiat-farba-zolta.jpg', rough=0.6, podglad=(0.78, 0.62, 0.10))
M_LAMPA = mat_tex('Lampa_swiatlo', 'swiat-lampa.jpg', rough=0.3, podglad=(1.0, 0.93, 0.72), emisja=1.5)
M_DREWNO2 = mat('Drewno_jasne', (0.48, 0.35, 0.20), rough=0.85)
M_BECZKA2 = mat('Beczka_niebieska', (0.18, 0.26, 0.34), rough=0.6, metal=0.4)
M_BECZKA3 = mat('Beczka_zielona', (0.28, 0.33, 0.22), rough=0.6, metal=0.4)
M_BECZKA_WEW = mat('Beczka_wew', (0.12, 0.09, 0.07), rough=0.9, metal=0.2)
M_PRALKA = mat('Pralka', (0.78, 0.78, 0.76), rough=0.45)
M_LODOWKA = mat('Lodowka', (0.82, 0.80, 0.74), rough=0.4)
M_TV = mat('TV', (0.14, 0.12, 0.10), rough=0.5)
M_KRZAK = mat_tex('Krzak', 'swiat-kora.jpg', rough=0.95, podglad=(0.28, 0.20, 0.12))
M_LISCIE = mat('Liscie', (0.17, 0.36, 0.11), rough=0.85)
M_TRAWA = mat('Trawa', (0.19, 0.37, 0.10), rough=0.95)
M_TRAWA2 = mat('Trawa_mloda', (0.29, 0.45, 0.13), rough=0.95)
M_WRAK1 = mat('Wrak_rdzawy', (0.35, 0.18, 0.12), rough=0.9, metal=0.2)
M_WRAK2 = mat('Wrak_niebieski', (0.25, 0.30, 0.32), rough=0.8, metal=0.3)
M_HALDA = mat_pbr('Halda', 'Rust004_1K-JPG', podglad=(0.27, 0.23, 0.19), rough=0.95)
M_HALDA2 = mat_pbr('Halda_rdza', 'Rust004_1K-JPG', podglad=(0.35, 0.22, 0.13), rough=0.95)
MT_STAL = mat_tex('Stal_tex', 'swiat-stal.jpg', rough=0.55, metal=0.7, podglad=(0.42, 0.43, 0.45))
MT_FELGA = mat_tex('Felga_tex', 'swiat-stal.jpg', rough=0.5, metal=0.75, podglad=(0.52, 0.52, 0.54))
MT_PEKN = mat_tex('Ciemny_tex', 'swiat-ciemny.jpg', rough=0.8, metal=0.2, podglad=(0.06, 0.055, 0.05))
MT_DREWNO2 = mat_tex('Drewno_jasne_tex', 'swiat-drewno-jasne.jpg', rough=0.85, podglad=(0.5, 0.38, 0.24))
MT_DREWNO = mat_tex('Drewno_tex', 'swiat-drewno-ciemne.jpg', rough=0.85, podglad=(0.32, 0.2, 0.12))
MT_BETON = mat_tex('Beton_tex', 'swiat-beton.jpg', rough=0.95, podglad=(0.5, 0.5, 0.48))
MT_RDZA = mat_tex('Rdza_tex', 'swiat-rdza.jpg', rough=0.95, podglad=(0.3, 0.16, 0.09))
MT_PLAMA = mat_tex('Plama_tex', 'swiat-plama.jpg', rough=0.95, podglad=(0.36, 0.35, 0.33))
MT_DACH = mat_tex('Dach_tex', 'swiat-ciemny.jpg', rough=0.7, metal=0.4, podglad=(0.16, 0.17, 0.19))
MT_OGRODZENIE = mat_tex('Drewno_stare_tex', 'swiat-drewno-stare.jpg', rough=0.9, podglad=(0.3, 0.2, 0.14))


def walec(nazwa, r, h, material, seg=12, r2=None):
    if r2 is None:
        r2 = r
    verts = []
    for z, rr in ((0, r), (h, r2)):
        for i in range(seg):
            a = 2 * math.pi * i / seg
            verts.append((rr * math.cos(a), rr * math.sin(a), z))
    faces = []
    for i in range(seg):
        j = (i + 1) % seg
        faces.append((i, j, seg + j, seg + i))
    faces.append(tuple(range(seg - 1, -1, -1)))
    faces.append(tuple(range(seg, 2 * seg)))
    return wygladz(nowy(nazwa, verts, faces, material), 35.0)


def torus(nazwa, R, r, material, seg=14, bok=8):
    verts = []
    faces = []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for j in range(bok):
            b = 2 * math.pi * j / bok
            rr = R + r * math.cos(b)
            verts.append((rr * math.cos(a), rr * math.sin(a), r * math.sin(b)))
    for i in range(seg):
        for j in range(bok):
            i2 = (i + 1) % seg
            j2 = (j + 1) % bok
            faces.append((i * bok + j, i2 * bok + j, i2 * bok + j2, i * bok + j2))
    return wygladz(nowy(nazwa, verts, faces, material), 60.0)


def wygladz(ob, kat=35.0):
    me = ob.data
    if me.polygons:
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
        if hasattr(me, 'set_sharp_from_angle'):
            me.set_sharp_from_angle(angle=math.radians(kat))
        me.update()
    return ob


def zaokraglij(ob, w=0.012, segmenty=2, kat=35.0):
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bm.edges.ensure_lookup_table()
    kraw = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(25.0)]
    if kraw:
        bmesh.ops.bevel(bm, geom=kraw, offset=w, offset_type='OFFSET', segments=segmenty,
                        profile=0.5, affect='EDGES', clamp_overlap=True)
        bm.to_mesh(ob.data)
        ob.data.update()
    bm.free()
    return wygladz(ob, kat)


def nadaj_uv(ob, skala=1.0):
    me = ob.data
    if me.uv_layers or not me.polygons:
        return
    uvl = me.uv_layers.new(name='UVMap')
    verts = me.vertices
    for poly in me.polygons:
        n = poly.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for li in poly.loop_indices:
            v = verts[me.loops[li].vertex_index].co
            if az >= ax and az >= ay:
                u, w = v.x, v.y
            elif ax >= ay:
                u, w = v.y, v.z
            else:
                u, w = v.x, v.z
            uvl.data[li].uv = (u / skala, w / skala)


def uv_walcowa(ob, skala=1.0):
    me = ob.data
    if me.uv_layers or not me.polygons:
        return
    rmax = max((math.hypot(v.co.x, v.co.y) for v in me.vertices), default=1.0) or 1.0
    powt = max(1, int(round(2 * math.pi * rmax / skala)))
    uvl = me.uv_layers.new(name='UVMap')
    verts = me.vertices
    for poly in me.polygons:
        us = []
        for li in poly.loop_indices:
            c = verts[me.loops[li].vertex_index].co
            a = math.atan2(c.y, c.x)
            us.append(((a / (2 * math.pi)) % 1.0) * powt)
        if max(us) - min(us) > powt * 0.5:
            us = [u + powt if u < powt * 0.5 else u for u in us]
        for li, u in zip(poly.loop_indices, us):
            c = verts[me.loops[li].vertex_index].co
            uvl.data[li].uv = (u, c.z / skala)


def uv_wszystkie(e, skala=1.0, walcowe=()):
    for o in e.children_recursive:
        if o.type != 'MESH':
            continue
        baza = o.name.split('.')[0]
        if walcowe and baza.endswith(tuple(walcowe)):
            uv_walcowa(o, skala)
        else:
            nadaj_uv(o, skala)


def obrot(nazwa, profil, material, seg=32, kat=35.0):
    verts = []
    faces = []
    pierscienie = []
    dol = gora = None
    for idx, (r, z) in enumerate(profil):
        if r <= 1e-6:
            if idx == 0:
                dol = len(verts)
                verts.append((0.0, 0.0, z))
            elif idx == len(profil) - 1:
                gora = len(verts)
                verts.append((0.0, 0.0, z))
            continue
        s = len(verts)
        for i in range(seg):
            a = 2 * math.pi * i / seg
            verts.append((r * math.cos(a), r * math.sin(a), z))
        pierscienie.append(s)
    for k in range(len(pierscienie) - 1):
        s0, s1 = pierscienie[k], pierscienie[k + 1]
        for i in range(seg):
            i2 = (i + 1) % seg
            faces.append((s0 + i, s0 + i2, s1 + i2, s1 + i))
    if dol is not None and pierscienie:
        s0 = pierscienie[0]
        for i in range(seg):
            i2 = (i + 1) % seg
            faces.append((dol, s0 + i2, s0 + i))
    if gora is not None and pierscienie:
        s1 = pierscienie[-1]
        for i in range(seg):
            i2 = (i + 1) % seg
            faces.append((s1 + i, s1 + i2, gora))
    return wygladz(nowy(nazwa, verts, faces, material), kat)


def _rurka_do(verts, faces, punkty, promienie, seg=8):
    P = [Vector(p) for p in punkty]
    n = len(P)
    if isinstance(promienie, (int, float)):
        promienie = [promienie] * n
    start = len(verts)
    u_prev = None
    for i in range(n):
        if i == 0:
            t = P[1] - P[0]
        elif i == n - 1:
            t = P[-1] - P[-2]
        else:
            t = P[i + 1] - P[i - 1]
        t.normalize()
        if u_prev is None:
            ref = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
            u = t.cross(ref)
        else:
            u = u_prev - t * u_prev.dot(t)
        if u.length < 1e-6:
            ref = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
            u = t.cross(ref)
        u.normalize()
        u_prev = u
        v = t.cross(u)
        rr = promienie[i]
        for k in range(seg):
            a = 2 * math.pi * k / seg
            p = P[i] + (u * math.cos(a) + v * math.sin(a)) * rr
            verts.append(tuple(p))
    for i in range(n - 1):
        for k in range(seg):
            k2 = (k + 1) % seg
            faces.append((start + i * seg + k, start + i * seg + k2,
                          start + (i + 1) * seg + k2, start + (i + 1) * seg + k))
    faces.append(tuple(start + k for k in range(seg - 1, -1, -1)))
    b0 = start + (n - 1) * seg
    faces.append(tuple(b0 + k for k in range(seg)))


def rurka(nazwa, punkty, promienie, material, seg=8, kat=60.0):
    verts = []
    faces = []
    _rurka_do(verts, faces, punkty, promienie, seg)
    return wygladz(nowy(nazwa, verts, faces, material), kat)


def krzywa(p0, p1, p2, n=6):
    out = []
    for i in range(n):
        t = i / (n - 1)
        q = (1 - t) ** 2
        r = 2 * (1 - t) * t
        s = t * t
        out.append((q * p0[0] + r * p1[0] + s * p2[0],
                    q * p0[1] + r * p1[1] + s * p2[1],
                    q * p0[2] + r * p1[2] + s * p2[2]))
    return out


def halda(nazwa, r, h, material, seed):
    rr_ = random.Random(seed)
    seg = 40
    pierscienie = 9
    a1, a2 = rr_.uniform(0.04, 0.11), rr_.uniform(0.03, 0.08)
    p1, p2 = rr_.uniform(0, 6.28), rr_.uniform(0, 6.28)
    ti = rr_.uniform(1.15, 1.45)

    def promien(a, s):
        garb = 0.10 * math.sin(6 * a + 9.0 * s + p1) * s * (1.0 - s) * 4.0
        return r * (1.0 - s) ** 0.85 * (1.0 + a1 * math.sin(3 * a + p1) + a2 * math.sin(5 * a + p2) + garb)

    def wysokosc(a, s):
        return h * (1.0 - (1.0 - s) ** ti) * (1.0 + 0.05 * math.sin(2 * a + p2) + 0.06 * math.sin(4 * a + p1 + 3.0 * s) * s * (1.0 - s) * 4.0)

    verts = []
    faces = []
    dol = len(verts)
    verts.append((0.0, 0.0, 0.0))
    pierscienie_idx = []
    for j in range(pierscienie):
        s = j / pierscienie
        start = len(verts)
        for i in range(seg):
            a = 2 * math.pi * i / seg
            rad = promien(a, s)
            verts.append((rad * math.cos(a), rad * math.sin(a), wysokosc(a, s)))
        pierscienie_idx.append(start)
    gora = len(verts)
    verts.append((rr_.uniform(-0.04, 0.04) * r, rr_.uniform(-0.04, 0.04) * r, h))
    for i in range(seg):
        i2 = (i + 1) % seg
        faces.append((dol, pierscienie_idx[0] + i2, pierscienie_idx[0] + i))
    for k in range(pierscienie - 1):
        s0, s1 = pierscienie_idx[k], pierscienie_idx[k + 1]
        for i in range(seg):
            i2 = (i + 1) % seg
            faces.append((s0 + i, s0 + i2, s1 + i2, s1 + i))
    s1 = pierscienie_idx[-1]
    for i in range(seg):
        i2 = (i + 1) % seg
        faces.append((s1 + i, s1 + i2, gora))
    e = bpy.data.objects.new(nazwa, None)
    bpy.context.collection.objects.link(e)
    stozek = wygladz(nowy(nazwa + '_stozek', verts, faces, material), 70.0)
    stozek.parent = e
    # kawalki zlomu na zboczu (zaokraglone blachy, rury, bryly)
    for k in range(rr_.randint(8, 12)):
        a = rr_.uniform(0, 2 * math.pi)
        s = rr_.uniform(0.14, 0.74)
        rad = promien(a, s)
        zz = wysokosc(a, s)
        mat_b = rr_.choice((MT_RDZA, M_HALDA2, MT_PLAMA, MT_DACH, MT_DREWNO2))
        typ = rr_.random()
        if typ < 0.50:
            L = rr_.uniform(0.45, 0.9)
            Wd = rr_.uniform(0.3, 0.55)
            bit = zaokraglij(box(nazwa + '_bit', -L / 2, -Wd / 2, -0.025, L / 2, Wd / 2, 0.025, mat_b), 0.012, 2)
            obr_x = rr_.uniform(-0.5, 0.5)
        elif typ < 0.78:
            Lr = rr_.uniform(0.7, 0.95)
            bit = rurka(nazwa + '_rura', [(-Lr / 2, 0, 0), (0, 0.04, 0), (Lr / 2, 0, 0)], rr_.uniform(0.055, 0.08), mat_b, seg=14)
            obr_x = rr_.uniform(-0.4, 0.4)
        elif typ < 0.90:
            bit = obrot(nazwa + '_bryla', [(0.0, -0.12), (0.18, -0.10), (0.24, 0.0), (0.16, 0.12), (0.0, 0.15)], mat_b, seg=16)
            obr_x = 0.0
        else:
            bit = torus(nazwa + '_opona', 0.27, 0.095, M_OPONA, seg=28, bok=12)
            obr_x = rr_.uniform(-0.3, 0.3)
        bit.location = (rad * 0.90 * math.cos(a), rad * 0.90 * math.sin(a), zz + 0.02)
        bit.rotation_euler = (obr_x, -0.28, a + math.pi / 2 + rr_.uniform(-0.4, 0.4))
        bit.parent = e
    uv_wszystkie(e, r * 0.6)
    return e


def dyski(nazwa, punkty, r, h, material, seg=16, kat=40.0):
    verts = []
    faces = []
    for (cx, cy, cz) in punkty:
        s = len(verts)
        for i in range(seg):
            a = 2 * math.pi * i / seg
            x, y = r * math.cos(a), r * math.sin(a)
            verts.append((cx + x, cy + y, cz - h / 2))
            verts.append((cx + x, cy + y, cz + h / 2))
        for i in range(seg):
            i2 = (i + 1) % seg
            faces.append((s + 2 * i, s + 2 * i2, s + 2 * i2 + 1, s + 2 * i + 1))
        faces.append(tuple(s + 2 * i for i in range(seg - 1, -1, -1)))
        faces.append(tuple(s + 2 * i + 1 for i in range(seg)))
    return wygladz(nowy(nazwa, verts, faces, material), kat)


def opona_mesh(nazwa, material, R, szer, seg=192):
    h = szer / 2.0
    rin = R * 0.585
    profil = [
        (rin, -h * 0.55, 0),
        (rin + 0.012, -h * 0.80, 0),
        (rin + 0.05, -h * 0.94, 0),
        (rin + 0.085, -h * 0.88, 0),
        (R - 0.11, -h * 1.02, 0),
        (R - 0.075, -h * 1.05, 0),
        (R - 0.045, -h * 1.00, 0),
        (R - 0.020, -h * 0.90, 0),
        (R - 0.004, -h * 0.74, 0),
        (R, -h * 0.62, 1),
        (R, -h * 0.34, 1),
        (R, 0.0, 1),
        (R, h * 0.34, 1),
        (R, h * 0.62, 1),
        (R - 0.004, h * 0.74, 0),
        (R - 0.020, h * 0.90, 0),
        (R - 0.045, h * 1.00, 0),
        (R - 0.075, h * 1.05, 0),
        (R - 0.11, h * 1.02, 0),
        (rin + 0.085, h * 0.88, 0),
        (rin + 0.05, h * 0.94, 0),
        (rin + 0.012, h * 0.80, 0),
        (rin, h * 0.55, 0),
    ]

    def rowki(a, pz):
        u = pz / h
        # rowki gladko zanikaja na barkach, zeby opona byla okragla
        bark = 1.0
        if abs(u) > 0.44:
            t = min(1.0, (abs(u) - 0.44) / 0.18)
            bark = 1.0 - t * t * (3.0 - 2.0 * t)
        # szerokie skosne rowki bieznika + dwie bruzdy obwodowe
        g1 = max(0.0, math.cos(14 * a + 2.4 * u)) ** 8
        g2 = math.exp(-((abs(u) - 0.5) / 0.11) ** 2)
        g3 = math.exp(-(u / 0.10) ** 2) * 0.6
        return bark * (0.017 * g1 + 0.010 * g2) + 0.006 * g3

    n = len(profil)
    verts = []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for (pr, pz, tp) in profil:
            if tp == 1:
                u = pz / h
                rr = R - 0.010 * u * u - rowki(a, pz)
            else:
                rr = pr
            verts.append((rr * math.cos(a), rr * math.sin(a), pz))
    faces = []
    for i in range(seg):
        i2 = (i + 1) % seg
        for j in range(n):
            j2 = (j + 1) % n
            faces.append((i * n + j, i2 * n + j, i2 * n + j2, i * n + j2))
    return wygladz(nowy(nazwa, verts, faces, material), 60.0)


def opona(nazwa, x, y, R, szer, lezaca, kat, z0=0.17):
    """Opona zamiast proceduralnej: skan Poly Haven ph-opona-v1 (CC0, 0,60 m srednicy, 2880 tri).
    Skan stoi w pliku (kolo w XZ, os Y, srodek w (0,0,0)) — lezaca obracamy o 90 stopni wokol X."""
    skala = max(0.5, (2.0 * R) / 0.60)
    if lezaca:
        return wstaw_model(nazwa, 'ph-opona-v1', x, y, z0 + 0.08 * skala, math.degrees(kat),
                           pitch=math.pi / 2, skala=skala, wolne=False)
    return wstaw_model(nazwa, 'ph-opona-v1', x, y, z0 + R, math.degrees(kat), skala=skala, wolne=False)


def nowy_kat(nazwa, x, y, z0, kat=0.0):
    e = bpy.data.objects.new(nazwa, None)
    bpy.context.collection.objects.link(e)
    e.location = (x, y, z0)
    e.rotation_euler = (0, 0, math.radians(kat))
    return e


def paleta(nazwa, x, y, z0, kat=0.0, wolne=True):
    x, y = zajmij(nazwa, 'paleta', x, y, z0, wymus=not wolne)
    e = nowy_kat(nazwa, x, y, z0, kat)
    for i in range(5):
        by = -0.40 + i * 0.2
        dodaj(e, zaokraglij(box('Deska', -0.60, by - 0.075, 0.10, 0.60, by + 0.075, 0.13, MT_DREWNO2), 0.008, 2))
    for i in range(3):
        bx = -0.50 + i * 0.5
        for by in (-0.34, 0.0, 0.34):
            dodaj(e, zaokraglij(box('Klocek', bx - 0.07, by - 0.08, 0.0, bx + 0.07, by + 0.08, 0.10, MT_DREWNO2), 0.012, 2))
    for i in range(3):
        by = -0.36 + i * 0.36
        dodaj(e, zaokraglij(box('Deska_dol', -0.60, by - 0.075, 0.0, 0.60, by + 0.075, 0.025, MT_DREWNO2), 0.008, 2))
    pkt = []
    for i in range(5):
        by = -0.40 + i * 0.2
        for bx in (-0.52, 0.0, 0.52):
            pkt.append((bx, by, 0.133))
    dodaj(e, dyski('Paleta_gwozdz', pkt, 0.018, 0.014, MT_STAL, seg=12))
    uv_wszystkie(e, 0.55)
    return e


def skrzynia_drewniana(nazwa, x, y, z0, kat=0.0, L=1.2, Wd=0.8, H=0.8):
    e = nowy_kat(nazwa, x, y, z0, kat)
    dodaj(e, box('Skrzynia', -L / 2 + 0.04, -Wd / 2 + 0.04, 0.0, L / 2 - 0.04, Wd / 2 - 0.04, H, M_DREWNO2))
    for sx in (-1, 1):
        for sy in (-1, 1):
            cx, cy = sx * (L / 2 - 0.05), sy * (Wd / 2 - 0.05)
            dodaj(e, box('Listwa', cx - 0.06, cy - 0.06, 0, cx + 0.06, cy + 0.06, H + 0.02, M_DREWNO))
    for zb in (0.06, H - 0.12):
        dodaj(e, box('Ramka', -L / 2, -Wd / 2 - 0.015, zb, L / 2, -Wd / 2 + 0.05, zb + 0.08, M_DREWNO))
        dodaj(e, box('Ramka', -L / 2, Wd / 2 - 0.05, zb, L / 2, Wd / 2 + 0.015, zb + 0.08, M_DREWNO))
        dodaj(e, box('Ramka', -L / 2 - 0.015, -Wd / 2, zb, -L / 2 + 0.05, Wd / 2, zb + 0.08, M_DREWNO))
        dodaj(e, box('Ramka', L / 2 - 0.05, -Wd / 2, zb, L / 2 + 0.015, Wd / 2, zb + 0.08, M_DREWNO))
    for i in range(3):
        bx = -L / 2 + 0.2 + i * ((L - 0.4) / 2)
        dodaj(e, box('Deska_gora', bx - 0.09, -Wd / 2 - 0.01, H, bx + 0.09, Wd / 2 + 0.01, H + 0.025, M_DREWNO2))
    return e


def beczka_stalowa(nazwa, x, y, z0, kat=0.0, kolor=None, przewrocona=False):
    if kolor is None:
        kolor = rnd.choice((M_BECZKA, M_BECZKA2, M_BECZKA3))
    e = nowy_kat(nazwa, x, y, z0, kat)
    if przewrocona:
        e.rotation_euler = (math.radians(90), 0, math.radians(kat))
        e.location = (x, y, z0 + 0.30)
    R = 0.29
    H = 0.88
    dodaj(e, walec('Beczka_korpus', R, H, kolor, seg=24))
    for zz in (0.02, 0.29, 0.56, H - 0.06):
        ob = dodaj(e, walec('Beczka_obrecza', R + 0.012, 0.045, kolor, seg=24))
        ob.location = (0, 0, zz)
    d = dodaj(e, walec('Beczka_wieko', R - 0.012, 0.02, M_BECZKA_WEW, seg=24))
    d.location = (0, 0, H - 0.03)
    for (kx, ky) in ((0.16, 0.05), (-0.14, -0.10)):
        k = dodaj(e, walec('Beczka_korek', 0.028, 0.022, M_STAL, seg=10))
        k.location = (kx, ky, H - 0.02)
    return e


def szpula(nazwa, x, y, z0, kat=0.0, lezaca=False):
    x, y = zajmij(nazwa, 'szpula-v1', x, y, z0)
    e = nowy_kat(nazwa, x, y, z0, kat)
    R = 0.62
    szer = 0.72
    if lezaca:
        e.rotation_euler = (math.radians(90), 0, math.radians(kat))
        e.location = (x, y, z0 + R)
    for zz in (0, szer - 0.06):
        t = dodaj(e, zaokraglij(walec('Szpula_tarcza', R, 0.06, MT_DREWNO2, seg=48), 0.018, 2))
        t.location = (0, 0, zz)
    rd = dodaj(e, zaokraglij(walec('Szpula_rdzen', 0.30, szer - 0.12, MT_DREWNO, seg=32), 0.014, 2))
    rd.location = (0, 0, 0.06)
    os_ = dodaj(e, walec('Szpula_os', 0.07, szer + 0.16, MT_STAL, seg=20))
    os_.location = (0, 0, -0.08)
    dodaj(e, obrot('Szpula_kabel', [
        (0.0, 0.12), (0.335, 0.12), (0.355, 0.135), (0.36, 0.16), (0.36, 0.50),
        (0.355, 0.525), (0.335, 0.54), (0.0, 0.54)], M_OPONA, seg=36))
    pkt = []
    for i in range(6):
        a = 2 * math.pi * i / 6 + 0.3
        pkt.append((0.45 * math.cos(a), 0.45 * math.sin(a), szer - 0.04))
    dodaj(e, dyski('Szpula_bolt', pkt, 0.035, 0.05, MT_STAL, seg=10))
    uv_wszystkie(e, 0.8, ('Szpula_kabel',))
    return e


def bariera(nazwa, x, y, z0, kat=0.0, dl=1.8):
    """Bariera betonowa zamiast proceduralnej: skan Poly Haven ph-bariera-betonowa-v1 (CC0, 1,55 m)."""
    return wstaw_model(nazwa, 'ph-bariera-betonowa-v1', x, y, z0 + 0.01, kat, wolne=False)


def slupek(nazwa, x, y, z0, kat=0.0):
    e = nowy_kat(nazwa, x, y, z0, kat)
    dodaj(e, obrot('Slupek_stopa', [
        (0.0, 0.0), (0.13, 0.0), (0.138, 0.006), (0.138, 0.016), (0.126, 0.03),
        (0.10, 0.036), (0.0, 0.036)], MT_STAL, seg=36))
    dodaj(e, obrot('Slupek', [
        (0.0, 0.03), (0.070, 0.03), (0.074, 0.036), (0.074, 0.50), (0.074, 0.80),
        (0.074, 0.86), (0.068, 0.872), (0.050, 0.880), (0.025, 0.884), (0.0, 0.885)],
        M_ZOLTY, seg=36))
    dodaj(e, obrot('Slupek_pas', [
        (0.0, 0.50), (0.076, 0.50), (0.079, 0.506), (0.079, 0.624), (0.076, 0.63), (0.0, 0.63)],
        MT_PEKN, seg=36))
    dodaj(e, obrot('Slupek_cap', [
        (0.0, 0.78), (0.078, 0.78), (0.082, 0.787), (0.082, 0.84), (0.075, 0.855),
        (0.055, 0.865), (0.028, 0.870), (0.0, 0.871)], MT_STAL, seg=36))
    uv_wszystkie(e, 0.4, ('Slupek', 'Slupek_pas', 'Slupek_cap'))
    return e


def lampa(nazwa, x, y, z0, kat=0.0, h=6.0):
    e = nowy_kat(nazwa, x, y, z0, kat)
    dodaj(e, zaokraglij(box('Lampa_stopa', -0.30, -0.30, 0.0, 0.30, 0.30, 0.20, MT_BETON), 0.035, 3))
    dodaj(e, obrot('Lampa_kolnierz', [
        (0.0, 0.20), (0.15, 0.20), (0.15, 0.225), (0.135, 0.245), (0.09, 0.255), (0.0, 0.255)],
        MT_STAL, seg=28))
    mast = dodaj(e, walec('Lampa_maszt', 0.090, h - 0.2, MT_STAL, seg=28, r2=0.058))
    mast.location = (0, 0, 0.2)
    dodaj(e, rurka('Lampa_ramie', krzywa((0.0, 0.0, h - 0.50), (0.0, 0.0, h + 0.10), (0.62, 0.0, h + 0.02), 7),
                  [0.060, 0.056, 0.052, 0.048, 0.044, 0.041, 0.038], MT_STAL, seg=14))
    dodaj(e, zaokraglij(box('Lampa_oprawa', 0.52, -0.20, h - 0.14, 1.14, 0.20, h + 0.06, MT_DACH), 0.06, 3))
    dodaj(e, zaokraglij(box('Lampa_swiatlo', 0.58, -0.15, h - 0.175, 1.08, 0.15, h - 0.13, M_LAMPA), 0.02, 2))
    dodaj(e, zaokraglij(box('Lampa_skrzynka', 0.02, -0.17, 0.82, 0.30, 0.17, 1.32, MT_DACH), 0.025, 2))
    dodaj(e, rurka('Lampa_wzmocnienie', krzywa((0.0, 0.0, h - 1.05), (0.10, 0.0, h - 0.45), (0.42, 0.0, h + 0.02), 5),
                  0.018, MT_STAL, seg=10))
    uv_wszystkie(e, 1.0, ('Lampa_maszt', 'Lampa_kolnierz'))
    return e


def stos_opon(nazwa, x, y, z0, n=4, kat=0.0, R=0.33, szer=0.20):
    x, y = zajmij(nazwa, 'stos-opon', x, y, z0)
    e = nowy_kat(nazwa, x, y, z0, kat)
    sk = (2.0 * R) / 0.60
    gr = 0.16 * sk * 0.95  # grubosc skanu ph-opona po przeskalowaniu
    for i in range(n):
        dx = rnd.uniform(-0.025, 0.025)
        dy = rnd.uniform(-0.025, 0.025)
        opona(nazwa + '_t%d' % i, x + dx, y + dy, R, szer, True, rnd.uniform(0, 6.28), z0=z0 + i * gr)
    return e


def wrak_auta(nazwa, x, y, z0, kat, kolor):
    e = nowy_kat(nazwa, x, y, z0, kat)
    dodaj(e, box('Wrak_nadwozie', -2.1, -0.85, 0.45, 2.1, 0.85, 0.95, kolor))
    dodaj(e, box('Wrak_maska', 1.25, -0.80, 0.88, 2.15, 0.80, 0.99, kolor))
    dodaj(e, box('Wrak_kabina', -1.25, -0.76, 0.95, 0.75, 0.76, 1.32, kolor))
    dodaj(e, box('Wrak_dach', -1.15, -0.68, 1.32, 0.45, 0.68, 1.40, kolor))
    dodaj(e, box('Wrak_szyba', 0.76, -0.66, 1.00, 0.80, 0.66, 1.30, M_OKNO))
    dodaj(e, box('Wrak_szyba', -1.30, -0.66, 1.00, -1.25, 0.66, 1.30, M_OKNO))
    for sy in (-1, 1):
        dodaj(e, box('Wrak_szyba', -1.05, sy * 0.76 - 0.02, 1.00, 0.55, sy * 0.76 + 0.02, 1.28, M_OKNO))
    for (cx, cy) in ((-1.35, -0.72), (1.35, -0.72), (-1.35, 0.72), (1.35, 0.72)):
        dodaj(e, box('Bloczek', cx - 0.16, cy - 0.16, 0.0, cx + 0.16, cy + 0.16, 0.45, M_BETON))
    return e


def pralka_stara(nazwa, x, y, z0, kat=0.0):
    e = nowy_kat(nazwa, x, y, z0, kat)
    dodaj(e, box('Pralka_korpus', -0.30, -0.28, 0.0, 0.30, 0.28, 0.85, M_PRALKA))
    dodaj(e, box('Pralka_panel', -0.30, -0.295, 0.72, 0.30, -0.27, 0.85, M_DACH))
    d = torus('Pralka_drzwi', 0.19, 0.035, M_FELGA, seg=20, bok=8)
    d.rotation_euler = (math.radians(90), 0, 0)
    d.location = (0, -0.29, 0.40)
    d.parent = e
    s = walec('Pralka_szyba', 0.14, 0.02, M_OKNO, seg=20)
    s.rotation_euler = (math.radians(90), 0, 0)
    s.location = (0, -0.30, 0.40)
    s.parent = e
    return e


def lodowka_stara(nazwa, x, y, z0, kat=0.0):
    e = nowy_kat(nazwa, x, y, z0, kat)
    dodaj(e, box('Lodowka_korpus', -0.30, -0.30, 0.0, 0.30, 0.32, 1.62, M_LODOWKA))
    dodaj(e, box('Lodowka_szczelina', -0.30, -0.306, 0.78, 0.30, -0.295, 0.83, M_PEKN))
    dodaj(e, box('Lodowka_uchwyt', 0.20, -0.36, 0.95, 0.24, -0.30, 1.25, M_STAL))
    dodaj(e, box('Lodowka_uchwyt', 0.20, -0.36, 0.30, 0.24, -0.30, 0.62, M_STAL))
    return e


def telewizor_stary(nazwa, x, y, z0, kat=0.0):
    e = nowy_kat(nazwa, x, y, z0, kat)
    dodaj(e, box('TV_obudowa', -0.32, -0.22, 0.0, 0.32, 0.22, 0.42, M_TV))
    dodaj(e, box('TV_ekran', -0.24, -0.235, 0.08, 0.16, -0.215, 0.34, M_OKNO))
    dodaj(e, box('TV_panel', 0.20, -0.235, 0.10, 0.29, -0.22, 0.34, M_BECZKA_WEW))
    return e


def krzak(nazwa, x, y, z0, kat=0.0, skala=1.0):
    e = nowy_kat(nazwa, x, y, z0, kat)
    verts = []
    faces = []
    liscie_pkt = []
    # krotki, wygiety pien
    pien = [(0.0, 0.0, 0.0), (0.006, 0.002, 0.08), (0.014, 0.006, 0.17),
            (0.022, 0.008, 0.26), (0.026, 0.006, 0.35), (0.024, 0.003, 0.43)]
    _rurka_do(verts, faces, pien, [0.080, 0.070, 0.062, 0.054, 0.046, 0.038], seg=10)
    # galezie glowne: kazda zaczyna sie w pniu i wygina na zewnatrz i do gory
    lb = 9
    for i in range(lb):
        a = 2 * math.pi * i / lb + rnd.uniform(-0.28, 0.28)
        zb = rnd.uniform(0.05, 0.38)
        L = rnd.uniform(0.55, 1.0)
        cx, cy = math.cos(a), math.sin(a)
        p0 = (0.018 * cx, 0.018 * cy, zb)
        p1 = (0.36 * L * cx, 0.36 * L * cy, zb + 0.24 * L)
        p2 = (0.88 * L * cx, 0.88 * L * cy, zb + rnd.uniform(0.38, 0.60) * L)
        pts = krzywa(p0, p1, p2, 6)
        rad = [0.036 * (1.0 - 0.84 * k / 5) + 0.004 for k in range(6)]
        _rurka_do(verts, faces, pts, rad, seg=8)
        for kk in (2, 3, 4, 5):
            liscie_pkt.append(pts[kk])
        # galezie boczne: kazda zaczyna sie na galezi (w jej srodku), wiec ja dotyka
        for m in range(rnd.randint(2, 3)):
            k = rnd.randint(2, 4)
            q = pts[k]
            ab = a + rnd.choice((-1, 1)) * rnd.uniform(0.45, 1.2)
            Lt = rnd.uniform(0.24, 0.42)
            ux, uy = math.cos(ab), math.sin(ab)
            r0 = (q[0], q[1], q[2])
            r1 = (q[0] + 0.36 * Lt * ux, q[1] + 0.36 * Lt * uy, q[2] + 0.26 * Lt)
            r2 = (q[0] + 0.82 * Lt * ux, q[1] + 0.82 * Lt * uy, q[2] + rnd.uniform(0.38, 0.55) * Lt)
            tp = krzywa(r0, r1, r2, 5)
            trad = [0.018 * (1.0 - 0.82 * kk / 4) + 0.003 for kk in range(5)]
            _rurka_do(verts, faces, tp, trad, seg=6)
            for kk in (2, 3, 4):
                liscie_pkt.append(tp[kk])
            if rnd.random() < 0.5:
                # drobna witka na koncu galezi bocznej
                kk2 = rnd.randint(2, 3)
                q2 = tp[kk2]
                ab2 = ab + rnd.choice((-1, 1)) * rnd.uniform(0.4, 0.9)
                L2 = rnd.uniform(0.14, 0.24)
                ux2, uy2 = math.cos(ab2), math.sin(ab2)
                w0 = (q2[0], q2[1], q2[2])
                w1 = (q2[0] + 0.4 * L2 * ux2, q2[1] + 0.4 * L2 * uy2, q2[2] + 0.30 * L2)
                w2 = (q2[0] + 0.85 * L2 * ux2, q2[1] + 0.85 * L2 * uy2, q2[2] + 0.50 * L2)
                _rurka_do(verts, faces, krzywa(w0, w1, w2, 4), [0.010, 0.007, 0.005, 0.003], seg=5)
                liscie_pkt.append(w2)
    dodaj(e, wygladz(nowy('Krzak_galezie', verts, faces, M_KRZAK), 65.0))
    # liscie — zielone, wyrastaja z czasem (klatki 28..155 zaleznie od strefy)
    _lr = random.Random(sum(ord(ch) for ch in nazwa) + 77)
    _lv = []
    _lf = []
    for (_lx, _ly, _lz) in liscie_pkt:
        for _k in range(2):
            dl = _lr.uniform(0.10, 0.20)
            sz = _lr.uniform(0.055, 0.10)
            ax, ay, az = _lr.uniform(-1, 1), _lr.uniform(-1, 1), _lr.uniform(-0.4, 1.0)
            ln = math.sqrt(ax * ax + ay * ay + az * az) or 1.0
            ax, ay, az = ax / ln, ay / ln, az / ln
            ux, uy, uz = (ay, -ax, 0.0) if abs(az) < 0.9 else (1.0, 0.0, 0.0)
            un = math.sqrt(ux * ux + uy * uy + uz * uz) or 1.0
            ux, uy, uz = ux / un, uy / un, uz / un
            ox = _lx + _lr.uniform(-0.04, 0.04)
            oy = _ly + _lr.uniform(-0.04, 0.04)
            oz = _lz + _lr.uniform(-0.03, 0.03)
            _s = len(_lv)
            _lv.append((ox, oy, oz))
            _lv.append((ox + ax * dl * 0.45 + ux * sz, oy + ay * dl * 0.45 + uy * sz, oz + az * dl * 0.45 + uz * sz))
            _lv.append((ox + ax * dl, oy + ay * dl, oz + az * dl))
            _lv.append((ox + ax * dl * 0.45 - ux * sz, oy + ay * dl * 0.45 - uy * sz, oz + az * dl * 0.45 - uz * sz))
            _lf.append((_s, _s + 1, _s + 2, _s + 3))
    _liscie = nowy('Krzak_liscie', _lv, _lf, M_LISCIE)
    _liscie.parent = e
    _kl = {'Krzak_S1': (28, 105), 'Krzak_S2': (45, 122), 'Krzak_S3': (62, 138), 'Krzak_S4': (80, 155)}.get(nazwa[:8], (25, 100))
    _liscie.scale = (0.001, 0.001, 0.001)
    _liscie.keyframe_insert('scale', frame=_kl[0])
    _liscie.scale = (1.0, 1.0, 1.0)
    _liscie.keyframe_insert('scale', frame=_kl[1])
    uv_wszystkie(e, 0.45)
    e.scale = (skala, skala, skala)
    return e


def plot_stary(nazwa, x, y, z0, kat=0.0, dl=4.0):
    e = nowy_kat(nazwa, x, y, z0, kat)
    for i in range(3):
        px = -dl / 2 + i * (dl / 2)
        p = obrot('Plot_slupek', [
            (0.0, 0.0), (0.062, 0.0), (0.068, 0.008), (0.066, 0.03), (0.058, 0.055),
            (0.055, 0.90), (0.058, 1.42), (0.052, 1.47), (0.032, 1.50), (0.0, 1.51)], MT_OGRODZENIE, seg=24)
        p.location = (px, 0, 0)
        dodaj(e, p)
    dodaj(e, zaokraglij(box('Plot_sztacheta', -dl / 2, -0.03, 0.55, dl / 2, 0.03, 0.72, MT_OGRODZENIE), 0.012, 2))
    dodaj(e, zaokraglij(box('Plot_sztacheta', -dl / 2, -0.03, 1.15, dl / 2, 0.03, 1.32, MT_OGRODZENIE), 0.012, 2))
    for i in range(3):
        px = -dl / 2 + i * (dl / 2)
        for pz in (0.55, 1.15):
            gw = dodaj(e, walec('Plot_gwozdz', 0.014, 0.085, MT_STAL, seg=12))
            gw.rotation_euler = (math.radians(90), 0, 0)
            gw.location = (px, 0.042, pz + 0.085)
    uv_wszystkie(e, 0.6, ('Plot_slupek',))
    return e


_GLB_KAT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models'))
_SZABLONY = {}


def _kolor_podgladu(m):
    if m is None or not m.use_nodes:
        return
    b = m.node_tree.nodes.get('Principled BSDF')
    if b is None:
        return
    wej = b.inputs['Base Color']
    r = g = bl = None
    if wej.is_linked:
        nd = wej.links[0].from_node
        if nd.type == 'TEX_IMAGE' and nd.image is not None:
            try:
                pik = nd.image.pixels[:]
                n = len(pik)
                krok = max(4, ((n // 4) // 3000) * 4)
                sr = sg = sb = 0.0
                cnt = 0
                for i in range(0, n - 3, krok):
                    sr += pik[i]
                    sg += pik[i + 1]
                    sb += pik[i + 2]
                    cnt += 1
                if cnt:
                    r, g, bl = sr / cnt, sg / cnt, sb / cnt
            except Exception:
                pass
    if r is None:
        w = wej.default_value
        r, g, bl = w[0], w[1], w[2]
    m.diffuse_color = (min(1.0, r), min(1.0, g), min(1.0, bl), 1.0)


def wczytaj_glb(plik):
    if plik in _SZABLONY:
        return _SZABLONY[plik]
    przed = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(_GLB_KAT, plik + '.glb'))
    nowe = [o for o in bpy.data.objects if o not in przed]
    mac = {o: o.matrix_world.copy() for o in nowe if o.type == 'MESH'}
    for o in list(nowe):
        if o.type != 'MESH':
            bpy.data.objects.remove(o, do_unlink=True)
    meshe = list(mac.keys())
    for o in meshe:
        o.data.transform(mac[o])
        o.matrix_world = Matrix.Identity(4)
        o.hide_set(True)
        o.hide_render = True
        for ms in o.data.materials:
            _kolor_podgladu(ms)
    _SZABLONY[plik] = meshe
    return meshe


def wstaw_model(nazwa, plik, x, y, z, kat=0.0, roll=0.0, pitch=0.0, skala=1.0, wolne=True):
    x, y = zajmij(nazwa, plik, x, y, z, skala, wymus=not wolne)
    e = bpy.data.objects.new(nazwa, None)
    bpy.context.collection.objects.link(e)
    e.location = (x, y, z)
    e.rotation_euler = (pitch, roll, math.radians(kat))
    e.scale = (skala, skala, skala)
    for t in wczytaj_glb(plik):
        n = t.copy()
        bpy.context.collection.objects.link(n)
        n.parent = e
        n.hide_render = False
        try:
            n.hide_set(False)
        except Exception:
            pass
    return e


def pekniecie(e, nazwa, x0, z0, dl, y_off, material, seed=1):
    rr_ = random.Random(seed)
    n = 7
    pts = [(x0, z0)]
    for i in range(n):
        pts.append((pts[-1][0] + rr_.uniform(-0.16, 0.16), pts[-1][1] + dl / n))
    verts = []
    faces = []
    w = 0.035
    for (px, pz) in pts:
        verts += [(px - w, y_off, pz), (px + w, y_off, pz)]
    for i in range(len(pts) - 1):
        a = 2 * i
        faces.append((a, a + 1, a + 3, a + 2))
    return dodaj(e, nowy(nazwa, verts, faces, material))


def dekoruj(e, L, Wd, H, seed):
    rr_ = random.Random(seed)
    for strona in (-1, 1):
        yoff = strona * (Wd / 2 + 0.025)
        for k in range(4):
            sx = rr_.uniform(-L / 2 + 1.0, L / 2 - 1.0)
            w = rr_.uniform(0.25, 0.7)
            h = rr_.uniform(0.8, min(2.6, H - 0.6))
            z0 = rr_.choice((0.45, 0.45, H - h - 0.3))
            dodaj(e, box('Rdza', sx - w / 2, yoff - 0.02, z0, sx + w / 2, yoff + 0.02, z0 + h, M_RDZA))
        px = rr_.uniform(-L / 2 + 2.0, L / 2 - 2.0)
        pw = rr_.uniform(1.0, 2.2)
        ph = rr_.uniform(0.8, 1.8)
        dodaj(e, box('Plama', px - pw / 2, yoff - 0.015, 0.5, px + pw / 2, yoff + 0.015, 0.5 + ph, M_PLAMA))
        for k in range(2):
            cx = rr_.uniform(-L / 2 + 1.0, L / 2 - 1.0)
            pekniecie(e, 'Pekniecie', cx, 0.5, rr_.uniform(1.5, H - 1.2), yoff, M_PEKN, rr_.randint(1, 9999))
    for strona in (-1, 1):
        xoff = strona * (L / 2 + 0.03)
        for k in range(2):
            sy = rr_.uniform(-Wd / 2 + 0.8, Wd / 2 - 0.8)
            w = rr_.uniform(0.6, 1.4)
            h = rr_.uniform(0.5, 1.2)
            z0 = rr_.uniform(0.9, max(1.0, H - h - 0.8))
            dodaj(e, box('Rdza_bok', xoff - 0.02, sy - w / 2, z0, xoff + 0.02, sy + w / 2, z0 + h, M_RDZA))


def budynek(nazwa, L, Wd, H, h_dachu, sciana, x, y, kat, bramy=1, okna=True):
    e = grupa(nazwa, x, y, kat)
    # cokol z betonu
    dodaj(e, box(nazwa + '_cokol', -L / 2 - 0.25, -Wd / 2 - 0.25, 0, L / 2 + 0.25, Wd / 2 + 0.25, 0.45, M_BETON))
    # sciany
    dodaj(e, box(nazwa + '_sciany', -L / 2, -Wd / 2, 0.45, L / 2, Wd / 2, H, sciana))
    # dach
    dach(e, L, Wd, H, h_dachu, M_DACH)
    # bramy wjazdowe z przodu (front = -Y)
    szer = 4.2
    odstep = 6.0
    for i in range(bramy):
        bx = (i - (bramy - 1) / 2) * odstep
        b = dodaj(e, box('Brama', bx - szer / 2, -Wd / 2 - 0.10, 0.45, bx + szer / 2, -Wd / 2 + 0.05, 4.0, M_BRAMA))
        b.name = 'Brama_' + nazwa + '_%d' % i
    # pas okien po bokach
    if okna:
        for strona in (-1, 1):
            for i in range(max(1, int((L - 4) / 5))):
                wx = -L / 2 + 3.0 + i * 5.0
                if wx > L / 2 - 3.5:
                    continue
                dodaj(e, box(nazwa + '_okno', wx - 1.0, strona * (Wd / 2) - 0.06, 2.2,
                             wx + 1.0, strona * (Wd / 2) + 0.06, 3.4, M_OKNO))
    dekoruj(e, L, Wd, H, int(abs(x * 13 + y * 7)) + 5)
    return e


# ================= MAPA =================
# teren
ziemia = mat('Ziemia', (0.20, 0.17, 0.13))
nowy('Teren', [(-200, -200, 0), (200, -200, 0), (200, 200, 0), (-200, 200, 0)], [(0, 1, 2, 3)], ziemia)

BAZA_R = 45
# strefy (piercienie wokol bazy)
strefy = [
    ('Strefa 1 Plytkie zlomowisko', BAZA_R, 70, (0.33, 0.28, 0.22)),
    ('Strefa 2 Stare osiedle', 70, 95, (0.28, 0.31, 0.24)),
    ('Strefa 3 Strefa wojskowa', 95, 120, (0.24, 0.29, 0.21)),
    ('Strefa 4 Glebiny', 120, 150, (0.18, 0.20, 0.22)),
]
for i, (n, r0, r1, kol) in enumerate(strefy):
    pierscien_plaski(n, r0, r1, mat(n, kol), z=0.15 + 0.15 * i)

# centralna baza
pierscien_plaski('Baza', 0, BAZA_R, mat('Baza', (0.42, 0.47, 0.33)), z=0.75)
pierscien_plaski('Plac', 0, 19, M_BETON, z=0.80)

# ogrodzenia miedzy strefami i granica mapy
ogrodzenie = mat('Ogrodzenie', (0.55, 0.56, 0.58), rough=0.5, metal=0.8)
for r in (BAZA_R, 70, 95, 120):
    plot_ring('Plot r=%d' % r, r, 0.4, 2.0, ogrodzenie)
plot_ring('Granica mapy', 150, 0.7, 2.6, mat('Granica', (0.35, 0.35, 0.36), rough=0.6, metal=0.5))

# ================= CENTRALNA BAZA =================
# ulica pierscieniowa wokol placu (beton, r 19..23)
pierscien_plaski('Ulica', 19, 23, mat('Ulica', (0.33, 0.33, 0.32), rough=0.9), z=0.85)

# ============ START GRY: tylko 2 obiekty ============
# 1. Punkt obslugi (terminal ZLOM OS + sklep) — maly budynek przy placu
budynek('Punkt obslugi', 9, 6, 3.6, 1.4, M_BLACHA, 0, 27, -90, bramy=1)

# 2. Wiata pieca — otwarty dach na slupach + piec z kominem
w = grupa('Wiata pieca', 22, -14, 110)
for sx, sy in ((-4, -2.5), (4, -2.5), (4, 2.5), (-4, 2.5)):
    dodaj(w, box('Slup', sx - 0.15, sy - 0.15, 0, sx + 0.15, sy + 0.15, 4.0, M_BLACHA))
dodaj(w, box('Wiata_dach', -5, -3.5, 4.0, 5, 3.5,4.3, M_DACH))
dodaj(w, box('Piec', -1.5, -1.2, 0, 1.5, 1.2, 2.2, mat('Piec', (0.25, 0.24, 0.23), rough=0.8, metal=0.4)))
dodaj(w, box('Komin', 0.4, -0.4, 2.2, 1.1, 0.4, 6.5, mat('Komin', (0.30, 0.28, 0.26))))

# ============ BUDYNKI ZAMKNIETE (widoczne od startu, otwieraja sie z postepem) ============
M_DREWNO = mat('Drewno', (0.35, 0.24, 0.14), rough=0.85)


def zabij_deskami(e, Wd, bramy=1):
    szer = 4.2
    odstep = 6.0
    for i in range(bramy):
        bx = (i - (bramy - 1) / 2) * odstep
        for k, zz in enumerate((1.1, 2.1, 3.0)):
            od = 0.16 + 0.05 * k
            ob = dodaj(e, box('Deska', bx - szer / 2 - 0.4, -Wd / 2 - od, zz - 0.12,
                              bx + szer / 2 + 0.4, -Wd / 2 - od + 0.1, zz + 0.12, M_DREWNO))
            ob.name = 'Deski_' + e.name + '_%d_%d' % (i, k)


# Strefa 2 (Lv 3): Warsztat — drzewko technologiczne
e_war = budynek('Warsztat (zamkniety)', 14, 9, 5.5, 2.2, M_CEGLA, -28, 15, 62, bramy=1)
zabij_deskami(e_war, 9, 1)
# Strefa 3 (Lv 5): Garaz — drony
e_gar = budynek('Garaz (zamkniety)', 12, 9, 5.0, 2.2, M_BLACHA, -20, -30, 146, bramy=2)
zabij_deskami(e_gar, 9, 2)
# Strefa 4 (Lv 7): Magazyn — przechowywanie i sprzedaz hurtowa
e_mag = budynek('Magazyn (zamkniety)', 18, 11, 7.0, 2.6, M_BLACHA, 21, 20, -46, bramy=2)
zabij_deskami(e_mag, 11, 2)


# ============ SYSTEM OTWIERANIA BRAMY PO ODBLOKOWANIU ============
# Kazdy budynek ma wlasna animacje: deski opadaja w dol, brama jedzie w gore (30 klatek).
def odblokuj(budynek, klatka, czas=30):
    for ob in bpy.data.objects:
        if ob.name.startswith('Deski_' + budynek.name):
            ob.keyframe_insert('location', frame=klatka - 1)
            ob.location.z = -3.5
            ob.keyframe_insert('location', frame=klatka + czas)
            ob.location.z = 0.0
        elif ob.name.startswith('Brama_' + budynek.name):
            ob.keyframe_insert('location', frame=klatka - 1)
            ob.location.z = 3.6
            ob.keyframe_insert('location', frame=klatka + czas)
            ob.location.z = 0.0


odblokuj(e_war, 40)   # Strefa 2
odblokuj(e_gar, 100)  # Strefa 3
odblokuj(e_mag, 160)  # Strefa 4
bpy.context.scene.frame_start = 1
bpy.context.scene.frame_end = 200
bpy.context.scene.frame_set(1)

# ================= DEKORACJE MAPY (zlomowisko) =================
rnd = random.Random(20261221)


def na_ziemi(nazwa, ob, x, y, kat=0.0, skala=1.0, z0=0.17):
    ob.location = (x, y, z0)
    ob.rotation_euler = (0, 0, kat)
    if skala != 1.0:
        ob.scale = (skala, skala, skala)
    return ob


def losuj_xy(r0, r1):
    a = rnd.uniform(0, 2 * math.pi)
    rr = math.sqrt(rnd.uniform(r0 * r0, r1 * r1))
    return rr * math.cos(a), rr * math.sin(a)


def strefa_smieci(nazwa, r0, r1, ile_hald, ile_opon, ile_beczek, ile_blach, rozmiar=1.0, z0=0.17):
    for k in range(ile_hald):
        x, y = losuj_xy(r0, r1)
        rr = rnd.uniform(1.2, 3.6) * rozmiar
        hh = rnd.uniform(0.5, 1.7) * rozmiar
        m = rnd.choice((M_HALDA, M_HALDA, M_HALDA2))
        ob = halda('Halda_%s_%d' % (nazwa, k), rr, hh, m, rnd.randint(1, 99999))
        na_ziemi('Halda', ob, x, y, rnd.uniform(0, 6.28), z0=z0)
    for k in range(ile_opon):
        x, y = losuj_xy(r0, r1)
        R = rnd.uniform(0.28, 0.36)
        szer = rnd.uniform(0.17, 0.24)
        opona('Opona_%s_%d' % (nazwa, k), x, y, R, szer, rnd.random() < 0.75, rnd.uniform(0, 6.28), z0=z0)
    for k in range(ile_beczek):
        x, y = losuj_xy(r0, r1)
        if k % 5 == 0:
            wstaw_model('Beczka_%s_%d' % (nazwa, k), 'plonaca-beczka-v1', x, y, z0, rnd.uniform(0, 360))
        elif k % 5 == 4:
            roll = rnd.choice((math.pi / 2, -math.pi / 2))
            wstaw_model('Beczka_%s_%d' % (nazwa, k), 'beczka-v1', x, y, z0 + 0.31, rnd.uniform(0, 360), roll=roll)
        else:
            wstaw_model('Beczka_%s_%d' % (nazwa, k), 'beczka-v1', x, y, z0, rnd.uniform(0, 360))
    for k in range(ile_blach):
        x, y = losuj_xy(r0, r1)
        m = rnd.choice((M_RDZA, M_PLAMA, M_DACH))
        ob = box('Blacha_%s_%d' % (nazwa, k), -0.6, -0.4, 0, 0.6, 0.4, 0.06, m)
        ob.location = (x, y, z0 + 0.02)
        ob.rotation_euler = (rnd.uniform(-0.2, 0.2), rnd.uniform(-0.2, 0.2), rnd.uniform(0, 6.28))
        s = rnd.uniform(0.6, 1.6)
        ob.scale = (s, s, 1.0)


def strefa_1():
    z0 = 0.17
    haldy = []
    for k in range(14):
        x, y = losuj_xy(50, 66)
        rr = rnd.uniform(2.0, 4.5)
        hh = rnd.uniform(0.8, 2.0)
        ob = halda('Halda_S1_%d' % k, rr, hh, rnd.choice((M_HALDA, M_HALDA2)), rnd.randint(1, 99999))
        na_ziemi('Halda', ob, x, y, rnd.uniform(0, 6.28), z0=z0)
        haldy.append((x, y, rr, hh))
    # auta — nasz model auto-v1 (jedno lezy na boku)
    for k in range(4):
        x, y = losuj_xy(52, 66)
        if k == 3:
            wstaw_model('Auto_%d' % k, 'auto-v1', x, y, z0 + 0.92, rnd.uniform(0, 360), roll=math.pi / 2)
        else:
            wstaw_model('Auto_%d' % k, 'auto-v1', x, y, z0, rnd.uniform(0, 360),
                        roll=rnd.uniform(-0.06, 0.06), pitch=rnd.uniform(-0.05, 0.05))
    # pralki — nasz model pralka-v1 (5 stoi, 2 leza, 2 na haldach)
    for k in range(9):
        if k < 5:
            x, y = losuj_xy(49, 67)
            wstaw_model('Pralka_%d' % k, 'pralka-v1', x, y, z0, rnd.uniform(0, 360),
                        roll=rnd.uniform(-0.12, 0.12), pitch=rnd.uniform(-0.10, 0.10))
        elif k < 7:
            x, y = losuj_xy(49, 67)
            if rnd.random() < 0.5:
                roll, dz = math.pi / 2, 0.33
            else:
                roll, dz = -math.pi / 2, 0.67
            wstaw_model('Pralka_%d' % k, 'pralka-v1', x, y, z0 + dz, rnd.uniform(0, 360), roll=roll)
        else:
            hx, hy, hr, hh = rnd.choice(haldy)
            a = rnd.uniform(0, 6.28)
            x, y = hx + math.cos(a) * hr * 0.35, hy + math.sin(a) * hr * 0.35
            wstaw_model('Pralka_%d' % k, 'pralka-v1', x, y, z0 + hh * 0.55, rnd.uniform(0, 360),
                        roll=rnd.uniform(-0.5, 0.5), pitch=rnd.uniform(-0.35, 0.35))
    # lodowki — nasz model lodowka-v1 (3 stoja, 2 leza, 1 na haldzie)
    for k in range(6):
        if k < 3:
            x, y = losuj_xy(49, 67)
            wstaw_model('Lodowka_%d' % k, 'lodowka-v1', x, y, z0, rnd.uniform(0, 360),
                        roll=rnd.uniform(-0.08, 0.08), pitch=rnd.uniform(-0.06, 0.06))
        elif k < 5:
            x, y = losuj_xy(49, 67)
            if rnd.random() < 0.5:
                roll, dz = math.pi / 2, 0.41
            else:
                roll, dz = -math.pi / 2, 0.31
            wstaw_model('Lodowka_%d' % k, 'lodowka-v1', x, y, z0 + dz, rnd.uniform(0, 360), roll=roll)
        else:
            hx, hy, hr, hh = rnd.choice(haldy)
            a = rnd.uniform(0, 6.28)
            x, y = hx + math.cos(a) * hr * 0.30, hy + math.sin(a) * hr * 0.30
            wstaw_model('Lodowka_%d' % k, 'lodowka-v1', x, y, z0 + hh * 0.62, rnd.uniform(0, 360),
                        roll=rnd.uniform(-0.4, 0.4), pitch=rnd.uniform(-0.25, 0.25))
    for k in range(10):
        x, y = losuj_xy(49, 67)
        if k < 7:
            wstaw_model('TV_%d' % k, 'telewizor-av2', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.12, 0.12))
        elif k == 7:
            wstaw_model('TV_%d' % k, 'telewizor-av2', x, y, z0 + 0.28, rnd.uniform(0, 360), roll=-math.pi / 2)
        else:
            wstaw_model('TV_%d' % k, 'telewizor-av2', x, y, z0 + 0.12, rnd.uniform(0, 360), roll=math.pi / 2)
    for k in range(9):
        x, y = losuj_xy(49, 67)
        stos_opon('Stos_S1_%d' % k, x, y, z0, n=rnd.randint(2, 5), kat=rnd.uniform(0, 360))
    for k in range(16):
        x, y = losuj_xy(49, 67)
        opona('Opona_S1_%d' % k, x, y, rnd.uniform(0.28, 0.36), rnd.uniform(0.17, 0.24), rnd.random() < 0.75, rnd.uniform(0, 6.28), z0=z0)
    for k in range(14):
        x, y = losuj_xy(49, 67)
        if k < 4:
            wstaw_model('Beczka_S1_%d' % k, 'plonaca-beczka-v1', x, y, z0, rnd.uniform(0, 360))
        elif k < 11:
            wstaw_model('Beczka_S1_%d' % k, 'beczka-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.06, 0.06))
        else:
            roll = rnd.choice((math.pi / 2, -math.pi / 2))
            wstaw_model('Beczka_S1_%d' % k, 'beczka-v1', x, y, z0 + 0.31, rnd.uniform(0, 360), roll=roll)
    for k in range(5):
        x, y = losuj_xy(50, 66)
        paleta('Paleta_S1_%d' % k, x, y, z0, kat=rnd.uniform(0, 360))
    for k in range(5):
        x, y = losuj_xy(50, 66)
        if k < 3:
            wstaw_model('Skrzynia_S1_%d' % k, 'skrzynia-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.06, 0.06))
        else:
            roll = rnd.choice((math.pi / 2, -math.pi / 2))
            dz = 0.28 if roll > 0 else 0.26
            wstaw_model('Skrzynia_S1_%d' % k, 'skrzynia-v1', x, y, z0 + dz, rnd.uniform(0, 360), roll=roll)
    for k in range(4):
        x, y = losuj_xy(50, 66)
        wstaw_model('Kuchenka_%d' % k, 'kuchenka-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.08, 0.08))
    for k in range(4):
        x, y = losuj_xy(50, 66)
        wstaw_model('Komputer_%d' % k, 'komputer-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.08, 0.08))
    wx, wy = 60 * math.cos(math.radians(120)), 60 * math.sin(math.radians(120))
    wstaw_model('Transformator_0', 'transformator-v1', wx, wy, z0, 30)
    for k in range(12):
        x, y = losuj_xy(49, 67)
        m = rnd.choice((M_RDZA, M_PLAMA, M_DACH))
        ob = box('Blacha_S1_%d' % k, -0.7, -0.5, 0.0, 0.7, 0.5, 0.05, m)
        ob.location = (x, y, z0 + 0.02)
        ob.rotation_euler = (rnd.uniform(-0.2, 0.2), rnd.uniform(-0.2, 0.2), rnd.uniform(0, 6.28))
        s = rnd.uniform(0.8, 1.8)
        ob.scale = (s, s, 1.0)
    for k in range(22):
        x, y = losuj_xy(47.5, 68)
        krzak('Krzak_S1_%d' % k, x, y, z0, rnd.uniform(0, 360), rnd.uniform(0.6, 1.3))
    for k, (r, kt) in enumerate(((50.5, 25), (54, 165), (60, 285))):
        x, y = r * math.cos(math.radians(kt)), r * math.sin(math.radians(kt))
        plot_stary('Plot_stary_%d' % k, x, y, z0, kt + 70, dl=4.0)


def stos_kontenerow(nazwa, x, y, kat, lista, z0=0.17):
    x, y = zajmij(nazwa, 'kontener', x, y, z0, pomij=nazwa)
    a = math.radians(kat)
    for i, (dx, dy, poziom, plik, obr, roll) in enumerate(lista):
        wx = x + dx * math.cos(a) - dy * math.sin(a)
        wy = y + dx * math.sin(a) + dy * math.cos(a)
        wstaw_model('%s_%d' % (nazwa, i), plik, wx, wy, z0 + poziom * 2.61, kat + obr, roll=math.radians(roll), wolne=False)


# miejsca pod stosy kontenerow zarezerwowane przed losowaniem strefy 1 (kazdy kontener osobno, z obrotem stosu)
for _kn, _kr, _kk, _ko, _off in (
        ('Kontenery_A', 62, 70, 25, ((0, 0), (0, 2.52))),
        ('Kontenery_B', 63, 250, 110, ((0, 0),))):
    _cx, _cy = _kr * math.cos(math.radians(_kk)), _kr * math.sin(math.radians(_kk))
    _ca = math.radians(_ko)
    for _dx, _dy in _off:
        zajmij(_kn, 'kontener', _cx + _dx * math.cos(_ca) - _dy * math.sin(_ca),
               _cy + _dx * math.sin(_ca) + _dy * math.cos(_ca), 0.17, wymus=True)

strefa_1()
stos_kontenerow('Kontenery_A', 62 * math.cos(math.radians(70)), 62 * math.sin(math.radians(70)), 25,
                 [(0, 0, 0, 'kontener-rdzawy-v1', 0, 0),
                  (0, 2.52, 0, 'kontener-niebieski-v1', 2, 0),
                  (0.1, 1.28, 1, 'kontener-zolty-v1', -3, 0)])
stos_kontenerow('Kontenery_B', 63 * math.cos(math.radians(250)), 63 * math.sin(math.radians(250)), 110,
                 [(0, 0, 0, 'kontener-zielony-v1', 0, 0),
                  (0.15, 0.05, 1, 'kontener-rdzawy-v1', 3, 0)])
def strefa_2():
    z0 = 0.32
    haldy = []
    for k in range(30):
        x, y = losuj_xy(74, 92)
        rr = rnd.uniform(2.2, 4.8)
        hh = rnd.uniform(0.9, 2.2)
        ob = halda('Halda_S2_%d' % k, rr, hh, rnd.choice((M_HALDA, M_HALDA2)), rnd.randint(1, 99999))
        na_ziemi('Halda', ob, x, y, rnd.uniform(0, 6.28), z0=z0)
        haldy.append((x, y, rr, hh))
    # kontenery (2 stosy)
    stos_kontenerow('Kontenery_S2A', 83 * math.cos(math.radians(40)), 83 * math.sin(math.radians(40)), 70,
                     [(0, 0, 0, 'kontener-niebieski-v1', 0, 0),
                      (0, 2.52, 0, 'kontener-zielony-v1', 3, 0),
                      (0.0, 1.28, 1, 'kontener-rdzawy-v1', -1.5, 0)], z0=z0)
    stos_kontenerow('Kontenery_S2B', 86 * math.cos(math.radians(210)), 86 * math.sin(math.radians(210)), 30,
                     [(0, 0, 0, 'kontener-zolty-v1', 0, 0),
                      (0.0, 0.05, 1, 'kontener-niebieski-v1', 2.0, 0)], z0=z0)
    # transformatory
    for k in range(5):
        x, y = losuj_xy(75, 91)
        wstaw_model('Transformator_S2_%d' % k, 'transformator-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.05, 0.05))
    # AGD i elektronika
    for k in range(6):
        x, y = losuj_xy(74, 92)
        wstaw_model('Kuchenka_S2_%d' % k, 'kuchenka-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.08, 0.08))
    for k in range(7):
        x, y = losuj_xy(74, 92)
        wstaw_model('Komputer_S2_%d' % k, 'komputer-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.08, 0.08))
    for k in range(7):
        x, y = losuj_xy(74, 92)
        wstaw_model('Pralka_S2_%d' % k, 'pralka-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.10, 0.10))
    for k in range(4):
        x, y = losuj_xy(74, 92)
        wstaw_model('Lodowka_S2_%d' % k, 'lodowka-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.08, 0.08))
    for k in range(9):
        x, y = losuj_xy(74, 92)
        wstaw_model('TV_S2_%d' % k, 'telewizor-av2', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.10, 0.10))
    # beczki (2 plonace, 4 stoja, 2 leza)
    for k in range(14):
        x, y = losuj_xy(74, 92)
        if k < 3:
            wstaw_model('Beczka_S2_%d' % k, 'plonaca-beczka-v1', x, y, z0, rnd.uniform(0, 360))
        elif k < 9:
            wstaw_model('Beczka_S2_%d' % k, 'beczka-v1', x, y, z0, rnd.uniform(0, 360))
        else:
            roll = rnd.choice((math.pi / 2, -math.pi / 2))
            wstaw_model('Beczka_S2_%d' % k, 'beczka-v1', x, y, z0 + 0.31, rnd.uniform(0, 360), roll=roll)
    # skrzynie, palety, szpule, bariery, slupki, lampy
    for k in range(5):
        x, y = losuj_xy(74, 92)
        wstaw_model('Skrzynia_S2_%d' % k, 'skrzynia-v1', x, y, z0, rnd.uniform(0, 360))
    for k in range(7):
        x, y = losuj_xy(74, 92)
        paleta('Paleta_S2_%d' % k, x, y, z0, kat=rnd.uniform(0, 360))
    for k in range(3):
        x, y = losuj_xy(74, 92)
        szpula('Szpula_S2_%d' % k, x, y, z0, kat=rnd.uniform(0, 360), lezaca=(k == 1))
    for k, kt in enumerate((110, 155, 320)):
        x, y = 78 * math.cos(math.radians(kt)), 78 * math.sin(math.radians(kt))
        bariera('Bariera_S2_%d' % k, x, y, z0, kat=kt + 90)
    for k, kt in enumerate((95, 250)):
        x, y = 76 * math.cos(math.radians(kt)), 76 * math.sin(math.radians(kt))
        lampa('Lampa_S2_%d' % k, x, y, z0, kat=kt)
    # stosy i luzne opony, blachy, krzaki, stare ogrodzenia
    for k in range(9):
        x, y = losuj_xy(74, 92)
        stos_opon('Stos_S2_%d' % k, x, y, z0, n=rnd.randint(2, 4), kat=rnd.uniform(0, 360))
    for k in range(16):
        x, y = losuj_xy(74, 92)
        opona('Opona_S2_%d' % k, x, y, rnd.uniform(0.28, 0.36), rnd.uniform(0.17, 0.24), rnd.random() < 0.75, rnd.uniform(0, 6.28), z0=z0)
    for k in range(16):
        x, y = losuj_xy(74, 92)
        m = rnd.choice((M_RDZA, M_PLAMA, M_DACH))
        ob = box('Blacha_S2_%d' % k, -0.7, -0.5, 0.0, 0.7, 0.5, 0.05, m)
        ob.location = (x, y, z0 + 0.02)
        ob.rotation_euler = (rnd.uniform(-0.2, 0.2), rnd.uniform(-0.2, 0.2), rnd.uniform(0, 6.28))
    for k in range(22):
        x, y = losuj_xy(72, 93)
        krzak('Krzak_S2_%d' % k, x, y, z0, rnd.uniform(0, 360), rnd.uniform(0.6, 1.2))
    for k, (r, kt) in enumerate(((77, 85), (88, 265), (82, 170))):
        x, y = r * math.cos(math.radians(kt)), r * math.sin(math.radians(kt))
        plot_stary('Plot_stary_S2_%d' % k, x, y, z0, kt + 80, dl=4.0)
    # 2 auta (jedno na boku)
    for k in range(3):
        x, y = losuj_xy(76, 90)
        if k == 1:
            wstaw_model('Auto_S2_%d' % k, 'auto-v1', x, y, z0 + 0.92, rnd.uniform(0, 360), roll=math.pi / 2)
        else:
            wstaw_model('Auto_S2_%d' % k, 'auto-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.05, 0.05))


strefa_2()


def strefa_3():
    z0 = 0.47
    # czolgi (wraki)
    for k in range(2):
        x, y = losuj_xy(100, 116)
        wstaw_model('Czolg_S3_%d' % k, 'czolg-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.04, 0.04))
    # wieze obserwacyjne
    for k, kt in enumerate((60, 235)):
        x, y = 107 * math.cos(math.radians(kt)), 107 * math.sin(math.radians(kt))
        wstaw_model('Wieza_S3_%d' % k, 'wieza-v1', x, y, z0, kt + 90)
    # ramie KOP-3R (wrak sprzetu wojskowego)
    x, y = losuj_xy(101, 110)
    wstaw_model('Ramie_S3_0', 'ramie-kop3r-v1', x, y, z0, rnd.uniform(0, 360))
    # drony
    for k in range(2):
        x, y = losuj_xy(100, 117)
        wstaw_model('Dron_S3_%d' % k, 'dron-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.12, 0.12))
    # terminale i komputery
    for k in range(2):
        x, y = losuj_xy(100, 116)
        wstaw_model('Terminal_S3_%d' % k, 'terminal-v1', x, y, z0, rnd.uniform(0, 360))
    for k in range(4):
        x, y = losuj_xy(100, 117)
        wstaw_model('Komputer_S3_%d' % k, 'komputer-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.08, 0.08))
    # transformatory
    for k in range(4):
        x, y = losuj_xy(99, 116)
        wstaw_model('Transformator_S3_%d' % k, 'transformator-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.05, 0.05))
    # kontenery (2 stosy)
    stos_kontenerow('Kontenery_S3A', 109 * math.cos(math.radians(130)), 109 * math.sin(math.radians(130)), 70,
                     [(0, 0, 0, 'kontener-zielony-v1', 0, 0),
                      (0, 2.52, 0, 'kontener-rdzawy-v1', 2, 0),
                      (0.0, 1.28, 1, 'kontener-zolty-v1', -2, 0)], z0=z0)
    stos_kontenerow('Kontenery_S3B', 110 * math.cos(math.radians(300)), 110 * math.sin(math.radians(300)), 25,
                     [(0, 0, 0, 'kontener-rdzawy-v1', 0, 0),
                      (0.0, 0.05, 1, 'kontener-zielony-v1', 2.5, 0)], z0=z0)
    # beczki (4 plonace, 8 stoja, 6 lezy)
    for k in range(18):
        x, y = losuj_xy(99, 117)
        if k < 4:
            wstaw_model('Beczka_S3_%d' % k, 'plonaca-beczka-v1', x, y, z0, rnd.uniform(0, 360))
        elif k < 12:
            wstaw_model('Beczka_S3_%d' % k, 'beczka-v1', x, y, z0, rnd.uniform(0, 360))
        else:
            roll = rnd.choice((math.pi / 2, -math.pi / 2))
            wstaw_model('Beczka_S3_%d' % k, 'beczka-v1', x, y, z0 + 0.31, rnd.uniform(0, 360), roll=roll)
    # skrzynie, palety, szpule, bariery, slupki, lampy
    for k in range(7):
        x, y = losuj_xy(100, 117)
        wstaw_model('Skrzynia_S3_%d' % k, 'skrzynia-v1', x, y, z0, rnd.uniform(0, 360))
    for k in range(5):
        x, y = losuj_xy(100, 117)
        paleta('Paleta_S3_%d' % k, x, y, z0, kat=rnd.uniform(0, 360))
    for k in range(2):
        x, y = losuj_xy(100, 116)
        szpula('Szpula_S3_%d' % k, x, y, z0, kat=rnd.uniform(0, 360), lezaca=(k == 1))
    for k, kt in enumerate((40, 65, 90, 200)):
        x, y = 99 * math.cos(math.radians(kt)), 99 * math.sin(math.radians(kt))
        bariera('Bariera_S3_%d' % k, x, y, z0, kat=kt + 90)
    for k, kt in enumerate((20, 145, 265)):
        x, y = 101 * math.cos(math.radians(kt)), 101 * math.sin(math.radians(kt))
        lampa('Lampa_S3_%d' % k, x, y, z0, kat=kt)
    # stosy i luzne opony, blachy, krzaki, stare ogrodzenia, auta
    for k in range(7):
        x, y = losuj_xy(99, 117)
        stos_opon('Stos_S3_%d' % k, x, y, z0, n=rnd.randint(2, 4), kat=rnd.uniform(0, 360))
    for k in range(10):
        x, y = losuj_xy(99, 117)
        opona('Opona_S3_%d' % k, x, y, rnd.uniform(0.28, 0.36), rnd.uniform(0.17, 0.24), rnd.random() < 0.75, rnd.uniform(0, 6.28), z0=z0)
    for k in range(14):
        x, y = losuj_xy(99, 117)
        m = rnd.choice((M_RDZA, M_PLAMA, M_DACH))
        ob = box('Blacha_S3_%d' % k, -0.7, -0.5, 0.0, 0.7, 0.5, 0.05, m)
        ob.location = (x, y, z0 + 0.02)
        ob.rotation_euler = (rnd.uniform(-0.2, 0.2), rnd.uniform(-0.2, 0.2), rnd.uniform(0, 6.28))
    for k in range(18):
        x, y = losuj_xy(98, 118)
        krzak('Krzak_S3_%d' % k, x, y, z0, rnd.uniform(0, 360), rnd.uniform(0.6, 1.2))
    for k, (r, kt) in enumerate(((102, 15), (113, 185), (106, 275))):
        x, y = r * math.cos(math.radians(kt)), r * math.sin(math.radians(kt))
        plot_stary('Plot_stary_S3_%d' % k, x, y, z0, kt + 80, dl=4.0)
    for k in range(2):
        x, y = losuj_xy(101, 115)
        if k == 1:
            wstaw_model('Auto_S3_%d' % k, 'auto-v1', x, y, z0 + 0.92, rnd.uniform(0, 360), roll=math.pi / 2)
        else:
            wstaw_model('Auto_S3_%d' % k, 'auto-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.05, 0.05))
    for k in range(26):
        x, y = losuj_xy(99, 117)
        rr = rnd.uniform(2.2, 5.0)
        hh = rnd.uniform(0.9, 2.4)
        ob = halda('Halda_S3_%d' % k, rr, hh, rnd.choice((M_HALDA, M_HALDA2)), rnd.randint(1, 99999))
        na_ziemi('Halda', ob, x, y, rnd.uniform(0, 6.28), z0=z0)


strefa_3()
def strefa_4():
    z0 = 0.62
    # reaktory (najglebsza strefa — ciezkie maszyny)
    for k in range(2):
        x, y = losuj_xy(128, 144)
        wstaw_model('Reaktor_S4_%d' % k, 'reaktor-v1', x, y, z0, rnd.uniform(0, 360))
    # wieze i ramie KOP-3R
    for k, kt in enumerate((40, 220)):
        x, y = 132 * math.cos(math.radians(kt)), 132 * math.sin(math.radians(kt))
        wstaw_model('Wieza_S4_%d' % k, 'wieza-v1', x, y, z0, kt + 90)
    x, y = losuj_xy(128, 142)
    wstaw_model('Ramie_S4_0', 'ramie-kop3r-v1', x, y, z0, rnd.uniform(0, 360))
    # prasy
    for k in range(2):
        x, y = losuj_xy(127, 143)
        wstaw_model('Prasa_S4_%d' % k, 'prasa-v1', x, y, z0, rnd.uniform(0, 360))
    # czolg (wrak)
    for k in range(2):
        x, y = losuj_xy(127, 143)
        wstaw_model('Czolg_S4_%d' % k, 'czolg-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.05, 0.05))
    for k in range(3):
        x, y = losuj_xy(127, 143)
        wstaw_model('Dron_S4_%d' % k, 'dron-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.1, 0.1))
    # terminal, komputery, transformatory
    x, y = losuj_xy(127, 143)
    wstaw_model('Terminal_S4_0', 'terminal-v1', x, y, z0, rnd.uniform(0, 360))
    for k in range(3):
        x, y = losuj_xy(127, 143)
        wstaw_model('Komputer_S4_%d' % k, 'komputer-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.08, 0.08))
    for k in range(4):
        x, y = losuj_xy(126, 142)
        wstaw_model('Transformator_S4_%d' % k, 'transformator-v1', x, y, z0, rnd.uniform(0, 360), roll=rnd.uniform(-0.05, 0.05))
    # kontenery (3 stosy, wyzsze)
    stos_kontenerow('Kontenery_S4A', 134 * math.cos(math.radians(100)), 134 * math.sin(math.radians(100)), 60,
                     [(0, 0, 0, 'kontener-rdzawy-v1', 0, 0),
                      (0, 2.52, 0, 'kontener-zolty-v1', 2, 0),
                      (0.0, 1.28, 1, 'kontener-niebieski-v1', -2, 0),
                      (0.05, 0.05, 2, 'kontener-zielony-v1', 3, 0)], z0=z0)
    stos_kontenerow('Kontenery_S4B', 134 * math.cos(math.radians(280)), 134 * math.sin(math.radians(280)), 20,
                     [(0, 0, 0, 'kontener-zielony-v1', 0, 0),
                      (0.0, 0.05, 1, 'kontener-rdzawy-v1', 2.5, 0)], z0=z0)
    stos_kontenerow('Kontenery_S4C', 138 * math.cos(math.radians(190)), 138 * math.sin(math.radians(190)), 110,
                     [(0, 0, 0, 'kontener-niebieski-v1', 0, 0),
                      (0.0, 0.05, 1, 'kontener-zolty-v1', -2.0, 0)], z0=z0)
    # beczki (6 plonacych, 8 stoi, 6 lezy)
    for k in range(28):
        x, y = losuj_xy(126, 143)
        if k < 8:
            wstaw_model('Beczka_S4_%d' % k, 'plonaca-beczka-v1', x, y, z0, rnd.uniform(0, 360))
        elif k < 20:
            wstaw_model('Beczka_S4_%d' % k, 'beczka-v1', x, y, z0, rnd.uniform(0, 360))
        else:
            roll = rnd.choice((math.pi / 2, -math.pi / 2))
            wstaw_model('Beczka_S4_%d' % k, 'beczka-v1', x, y, z0 + 0.31, rnd.uniform(0, 360), roll=roll)
    # skrzynie, palety, szpule, bariery, lampy
    for k in range(8):
        x, y = losuj_xy(127, 143)
        wstaw_model('Skrzynia_S4_%d' % k, 'skrzynia-v1', x, y, z0, rnd.uniform(0, 360))
    for k in range(4):
        x, y = losuj_xy(127, 143)
        paleta('Paleta_S4_%d' % k, x, y, z0, kat=rnd.uniform(0, 360))
    for k in range(2):
        x, y = losuj_xy(127, 143)
        szpula('Szpula_S4_%d' % k, x, y, z0, kat=rnd.uniform(0, 360), lezaca=(k == 1))
    for k, kt in enumerate((70, 95, 205, 300)):
        x, y = 125 * math.cos(math.radians(kt)), 125 * math.sin(math.radians(kt))
        bariera('Bariera_S4_%d' % k, x, y, z0, kat=kt + 90)
    for k, kt in enumerate((35, 150, 265)):
        x, y = 127 * math.cos(math.radians(kt)), 127 * math.sin(math.radians(kt))
        lampa('Lampa_S4_%d' % k, x, y, z0, kat=kt)
    # stosy i luzne opony, blachy, krzaki, stare ogrodzenia
    for k in range(8):
        x, y = losuj_xy(126, 143)
        stos_opon('Stos_S4_%d' % k, x, y, z0, n=rnd.randint(2, 4), kat=rnd.uniform(0, 360))
    for k in range(10):
        x, y = losuj_xy(126, 143)
        opona('Opona_S4_%d' % k, x, y, rnd.uniform(0.28, 0.36), rnd.uniform(0.17, 0.24), rnd.random() < 0.75, rnd.uniform(0, 6.28), z0=z0)
    for k in range(20):
        x, y = losuj_xy(126, 143)
        m = rnd.choice((M_RDZA, M_PLAMA, M_DACH))
        ob = box('Blacha_S4_%d' % k, -0.7, -0.5, 0.0, 0.7, 0.5, 0.05, m)
        ob.location = (x, y, z0 + 0.02)
        ob.rotation_euler = (rnd.uniform(-0.2, 0.2), rnd.uniform(-0.2, 0.2), rnd.uniform(0, 6.28))
    for k in range(20):
        x, y = losuj_xy(126, 144)
        krzak('Krzak_S4_%d' % k, x, y, z0, rnd.uniform(0, 360), rnd.uniform(0.6, 1.2))
    for k, (r, kt) in enumerate(((129, 15), (140, 175))):
        x, y = r * math.cos(math.radians(kt)), r * math.sin(math.radians(kt))
        plot_stary('Plot_stary_S4_%d' % k, x, y, z0, kt + 80, dl=4.0)
    # duze haldy
    for k in range(48):
        x, y = losuj_xy(126, 144)
        rr = rnd.uniform(2.8, 5.5)
        hh = rnd.uniform(1.2, 3.0)
        ob = halda('Halda_S4_%d' % k, rr, hh, rnd.choice((M_HALDA, M_HALDA2)), rnd.randint(1, 99999))
        na_ziemi('Halda', ob, x, y, rnd.uniform(0, 6.28), z0=z0)


strefa_4()

# ================= DEKORACJE CENTRALNEJ BAZY =================
def biegun(r, kat):
    a = math.radians(kat)
    return r * math.cos(a), r * math.sin(a)


BZ = 0.75
# maszty oswietleniowe wokol bazy (ramie w strone placu)
for i, k in enumerate((0, 128, 180, 270, 315)):
    x, y = biegun(24.5, k)
    lampa('Lampa_%d' % i, x, y, BZ, kat=k + 180)
# slupki przy placu
for i, k in enumerate((45, 135, 225, 315)):
    x, y = biegun(19.6, k)
    slupek('Slupek_%d' % i, x, y, 0.80)
# bariery betonowe przy ulicy
for i, k in enumerate((248, 296)):
    x, y = biegun(23.6, k)
    bariera('Bariera_%d' % i, x, y, BZ, kat=k - 90)

# palety i skrzynie przy Punkcie obslugi (po prawej stronie budynku)
paleta('Paleta_0', 6.4, 27.6, BZ, kat=12)
paleta('Paleta_1', 6.4, 27.6, BZ + 0.14, kat=5, wolne=False)
skrzynia_drewniana('Skrzynia_0', 6.8, 30.2, BZ, kat=-8)
skrzynia_drewniana('Skrzynia_1', 6.8, 30.2, BZ + 0.82, kat=4, L=1.0, Wd=0.7, H=0.6)
# beczki i szpula kablowa po przeciwnej stronie placu
bx, by = biegun(27, 200)
wstaw_model('Beczka_b0', 'beczka-v1', bx, by, BZ)
wstaw_model('Beczka_b1', 'beczka-v1', bx + 0.72, by + 0.10, BZ, kat=40)
wstaw_model('Beczka_b2', 'beczka-v1', bx + 0.30, by + 0.62, BZ, kat=80)
wstaw_model('Beczka_b3', 'plonaca-beczka-v1', bx + 1.10, by + 0.90, BZ, kat=25)
szpula('Szpula_0', *biegun(28.5, 262), BZ, kat=20, lezaca=True)
# stosy opon
sx, sy = biegun(27, 350)
stos_opon('Stos_opon_0', sx, sy, BZ, n=4, kat=15)
sx, sy = biegun(30, 194)
stos_opon('Stos_opon_1', sx, sy, BZ, n=3, kat=60)
sx, sy = biegun(29, 300)
stos_opon('Stos_opon_2', sx, sy, BZ, n=5, kat=110)
# palety i skrzynie w drugim zakatku bazy
paleta('Paleta_2', *biegun(30, 10), BZ, kat=35)
skrzynia_drewniana('Skrzynia_2', *biegun(30.6, 6), BZ, kat=25)
wstaw_model('Beczka_c0', 'beczka-v1', *biegun(29, 300), BZ, kat=15)
wstaw_model('Beczka_c1', 'beczka-v1', *biegun(29.8, 303), BZ, kat=60)

# ================= SKANY POLY HAVEN W SWIECIE (11 modeli, CC0, 1k PBR) =================
# Przeniesione ze swiata testowego (swiat/test/scena_test.py): 30 skanow na halde Halda_S1_0
# (strefa 1) + auto pod plandeka i bariera betonowa obok haldy. Opony i bariery w strefach sa
# juz skanami (opona(), bariera() u gory) — procedura nie tworzy juz opon ani barier proceduralnych.
# Tekstury PBR budynkow i hald: siatki bez UV dostaja rzut pudelkowy (nadaj_uv_pbr).


def wstaw_skan(plik, x, y, z, kat=0.0, rx=0.0, skala=1.0, nazwa=None):
    """Model z models/<plik>.glb na ziemi/haldzie: obrot, skala, stopka na wysokosci z (min Z po obrocie)."""
    e = bpy.data.objects.new(nazwa or ('Skan_' + plik), None)
    bpy.context.collection.objects.link(e)
    e.rotation_euler = (rx, 0.0, math.radians(kat))
    e.scale = (skala, skala, skala)
    for t in wczytaj_glb(plik):
        n = t.copy()
        bpy.context.collection.objects.link(n)
        n.parent = e
        n.hide_render = False
        try:
            n.hide_set(False)
        except Exception:
            pass
    bpy.context.view_layer.update()
    mz = min((o.matrix_world @ Vector(c)).z for o in e.children if o.type == 'MESH' for c in o.bound_box)
    e.location = (x, y, z - mz + 0.02)
    return e


def skany_halda_s1():
    objs = [o for o in bpy.data.objects if o.type == 'MESH' and o.name.startswith('Halda_S1_0')]
    if not objs:
        print('BRAK HALDY Halda_S1_0')
        return 0
    mn = Vector((1e9, 1e9, 1e9))
    mx = Vector((-1e9, -1e9, -1e9))
    for o in objs:
        for c in o.bound_box:
            w = o.matrix_world @ Vector(c)
            mn.x = min(mn.x, w.x); mn.y = min(mn.y, w.y); mn.z = min(mn.z, w.z)
            mx.x = max(mx.x, w.x); mx.y = max(mx.y, w.y); mx.z = max(mx.z, w.z)
    hc = Vector(((mn.x + mx.x) / 2, (mn.y + mx.y) / 2, 0))
    hR = min(mx.x - mn.x, mx.y - mn.y) / 2.0
    hbase, htop = mn.z, mx.z
    print('HALDA_S1_0', [round(v, 2) for v in (hc.x, hc.y, hR, hbase, htop)])

    def powierzchnia(x, y):
        r = math.hypot(x - hc.x, y - hc.y)
        if r >= hR:
            return hbase
        return hbase + (htop - hbase) * (1 - (r / hR) ** 2) ** 0.8

    z0 = 0.17
    ile = 0
    for i, (plik, x, y, kat) in enumerate((
            ('ph-auto-przykryte-v1', hc.x + hR * 0.05, hc.y - hR * 1.20, 35.0),
            ('ph-bariera-betonowa-v1', hc.x - hR * 1.15, hc.y + hR * 0.25, 75.0))):
        x, y = zajmij('Skan_duzy_%d' % i, plik, x, y, z0, 1.0)
        wstaw_skan(plik, x, y, z0, kat=kat, skala=1.0, nazwa='Skan_duzy_%d' % i)
        ile += 1

    rr_ = random.Random(7)
    uzyte = []

    def na_haldzie(plik, skala=1.0, rx=0.0, wycinek=(0.0, 0.85)):
        nonlocal ile
        for _ in range(80):
            a = rr_.uniform(0, 2 * math.pi)
            r = hR * math.sqrt(rr_.uniform(wycinek[0] ** 2, wycinek[1] ** 2))
            x = hc.x + r * math.cos(a)
            y = hc.y + r * math.sin(a)
            if all(math.hypot(x - ux, y - uy) > 0.55 * skala for ux, uy in uzyte):
                uzyte.append((x, y))
                wstaw_skan(plik, x, y, powierzchnia(x, y) + 0.03, kat=rr_.uniform(0, 360), rx=rx,
                           skala=skala, nazwa='Skan_%d' % ile)
                ile += 1
                return
        print('POMINIETO', plik)

    for _ in range(7):
        na_haldzie('ph-opona-v1', skala=rr_.uniform(0.85, 1.15), rx=rr_.choice((0.0, math.radians(90))))
    for _ in range(5):
        na_haldzie(rr_.choice(('ph-felga-1-v1', 'ph-felga-2-v1')), skala=1.0, rx=rr_.choice((0.0, math.radians(85))))
    for _ in range(4):
        na_haldzie('ph-worek-v1', skala=rr_.uniform(0.9, 1.2))
    for _ in range(6):
        na_haldzie('ph-puszka-v1', skala=rr_.uniform(1.2, 2.2))
    for _ in range(2):
        na_haldzie('ph-kanister-v1', skala=1.0)
    for _ in range(2):
        na_haldzie('ph-puszka-oleju-v1', skala=1.0)
    for _ in range(2):
        na_haldzie('ph-butla-v1', skala=1.0)
    for _ in range(2):
        na_haldzie('ph-kosz-v1', skala=rr_.uniform(0.45, 0.6), rx=math.radians(75))
    print('SKANY_NA_HALDZIE', ile)
    return ile


skany_halda_s1()


def nadaj_uv_pbr():
    """Siatki z materialami PBR (budynki, plac, cokoly) nie mialy UV — rzut pudelkowy co 1,5 m."""
    cel = (M_BETON, M_CEGLA, M_BLACHA, M_HALDA, M_HALDA2)
    ile = 0
    for o in list(bpy.data.objects):
        if o.type != 'MESH' or not o.data.materials or o.data.uv_layers:
            continue
        if any(m in cel for m in o.data.materials):
            nadaj_uv(o, 1.5)
            ile += 1
    print('UV_PBR_SIATKI', ile)
    return ile


nadaj_uv_pbr()

# ================= KAMERA I SWIATLO =================
cam_d = bpy.data.cameras.new('Kamera')
cam_d.lens = 35
cam = bpy.data.objects.new('Kamera', cam_d)
bpy.context.collection.objects.link(cam)
cam.location = (0, -130, 95)
cam.rotation_euler = (math.radians(53), 0, 0)
bpy.context.scene.camera = cam

sun_d = bpy.data.lights.new('Slonce', 'SUN')
sun_d.energy = 3.0
sun = bpy.data.objects.new('Slonce', sun_d)
bpy.context.collection.objects.link(sun)
sun.rotation_euler = (math.radians(50), math.radians(10), math.radians(35))

# ================= TEREN, POGODA I ROSLINNOSC (klatki 1..200) =================
# Klatka 1: deszcz, kaluze, szare niebo, gola ziemia, nagie krzaki, male drzewka.
# Klatka 200: slonce, blekitne niebo, trawa, zielone krzaki, duze drzewa, suche kaluze.
_rnd_e = random.Random(77123)


def _kula(v, f, cx, cy, cz, rx, ry, rz, seg=8, piers=4):
    s0 = len(v)
    v.append((cx, cy, cz + rz))
    for j in range(1, piers):
        el = math.pi * j / piers
        z = cz + rz * math.cos(el)
        rr_ = math.sin(el)
        for k in range(seg):
            aa = 2 * math.pi * k / seg
            v.append((cx + rx * rr_ * math.cos(aa), cy + ry * rr_ * math.sin(aa), z))
    v.append((cx, cy, cz - rz))
    top = s0
    bot = len(v) - 1
    for k in range(seg):
        k2 = (k + 1) % seg
        f.append((top, s0 + 1 + k, s0 + 1 + k2))
    for j in range(piers - 2):
        r0 = s0 + 1 + j * seg
        r1 = r0 + seg
        for k in range(seg):
            k2 = (k + 1) % seg
            f.append((r0 + k, r1 + k, r1 + k2, r0 + k2))
    rl = s0 + 1 + (piers - 2) * seg
    for k in range(seg):
        k2 = (k + 1) % seg
        f.append((bot, rl + k2, rl + k))


def animuj_mat(m, klatki, emisja=False):
    b = m.node_tree.nodes.get('Principled BSDF')
    for fr, kol in klatki:
        b.inputs['Base Color'].default_value = (*kol, 1.0)
        b.inputs['Base Color'].keyframe_insert('default_value', frame=fr)
        if emisja:
            b.inputs['Emission Color'].default_value = (*kol, 1.0)
            b.inputs['Emission Color'].keyframe_insert('default_value', frame=fr)
    m.diffuse_color = (*klatki[-1][1], 1.0)


# grunt: mokry i szary na deszczu -> zielony i zyzny pod sloncem
_grunt = {
    'Ziemia': ((0.14, 0.12, 0.10), (0.17, 0.26, 0.10)),
    'Baza': ((0.30, 0.34, 0.24), (0.29, 0.47, 0.19)),
    'Strefa 1 Plytkie zlomowisko': ((0.27, 0.23, 0.18), (0.30, 0.42, 0.19)),
    'Strefa 2 Stare osiedle': ((0.23, 0.25, 0.19), (0.27, 0.42, 0.19)),
    'Strefa 3 Strefa wojskowa': ((0.20, 0.23, 0.17), (0.25, 0.40, 0.19)),
    'Strefa 4 Glebiny': ((0.15, 0.17, 0.18), (0.21, 0.34, 0.17)),
}
for _mn, (_k1, _k2) in _grunt.items():
    _m = bpy.data.materials.get(_mn)
    if _m is None:
        continue
    animuj_mat(_m, [(1, _k1), (40, _k1), (120, tuple(a * 0.45 + b * 0.55 for a, b in zip(_k1, _k2))), (195, _k2)])


# --- pomocniki: wolne miejsce ---
def wolne_e(x, y, marg=0.4):
    for (_n, px, py, pr, pz0, pz1) in _ZAJETE:
        if (x - px) ** 2 + (y - py) ** 2 < (pr + marg) ** 2:
            return False
    return True


_BUILD_CYRK = [(0, 27, 7.5), (-28, 15, 9.5), (-20, -30, 8.5), (21, 20, 11.5), (22, -14, 6.5)]


def wolne_baza(x, y):
    for (bx, by, br) in _BUILD_CYRK:
        if (x - bx) ** 2 + (y - by) ** 2 < br * br:
            return False
    return True


_PLOTY_R = (45, 70, 95, 120, 150)


# --- DRZEWA (rosna z czasem: male drzewko -> duze drzewo) ---
def drzewo(nazwa, x, y, z0, kat, skala, f0, f1):
    e = nowy_kat(nazwa, x, y, z0, kat)
    H = _rnd_e.uniform(2.1, 3.0)
    verts = []
    faces = []
    _rurka_do(verts, faces, krzywa((0, 0, 0), (0.08, 0.02, H * 0.5), (0.04, 0.0, H), 7),
              [0.20 * (1 - 0.62 * k / 6) + 0.02 for k in range(7)], seg=10)
    for i in range(5):
        a = 2 * math.pi * i / 5 + _rnd_e.uniform(-0.3, 0.3)
        zb = H * _rnd_e.uniform(0.55, 0.9)
        L = _rnd_e.uniform(0.9, 1.5)
        cx, cy = math.cos(a), math.sin(a)
        p0 = (0.0, 0.0, zb)
        p1 = (0.45 * L * cx, 0.45 * L * cy, zb + 0.35 * L)
        p2 = (0.95 * L * cx, 0.95 * L * cy, zb + _rnd_e.uniform(0.45, 0.75) * L)
        _rurka_do(verts, faces, krzywa(p0, p1, p2, 5), [0.10 * (1 - 0.78 * k / 4) + 0.01 for k in range(5)], seg=7)
    pie = wygladz(nowy(nazwa + '_pien', verts, faces, M_KRZAK), 65.0)
    pie.parent = e
    # korona — klomby lisci
    kv = []
    kf = []
    for i in range(26):
        a = _rnd_e.uniform(0, 2 * math.pi)
        rad = _rnd_e.uniform(0.1, 1.45)
        zz = H + _rnd_e.uniform(-0.7, 1.2)
        rr_ = _rnd_e.uniform(0.38, 0.62)
        _kula(kv, kf, rad * math.cos(a), rad * math.sin(a), zz, rr_ * 1.15, rr_ * 1.15, rr_ * 0.85, seg=7, piers=4)
    kor = wygladz(nowy(nazwa + '_korona', kv, kf, M_LISCIE), 80.0)
    kor.parent = e
    e.scale = (0.14 * skala, 0.14 * skala, 0.14 * skala)
    e.keyframe_insert('scale', frame=f0)
    e.scale = (skala, skala, skala)
    e.keyframe_insert('scale', frame=f1)
    kor.scale = (0.01, 0.01, 0.01)
    kor.keyframe_insert('scale', frame=f0 + 25)
    kor.scale = (1.0, 1.0, 1.0)
    kor.keyframe_insert('scale', frame=f1 + 15)
    kor.scale = (1.0, 1.0, 1.0)
    _ZAJETE.append((nazwa, x, y, 1.5 * skala, z0, z0 + H * skala))
    return e


for (_dn, _r0, _r1, _z0, _ile, _f0a, _f0b) in (
        ('Drzewo_B', 26, 43, 0.75, 7, 25, 55),
        ('Drzewo_S1', 48, 68, 0.15, 10, 42, 78),
        ('Drzewo_S2', 72, 93, 0.30, 12, 58, 94),
        ('Drzewo_S3', 97, 118, 0.45, 11, 74, 110),
        ('Drzewo_S4', 122, 148, 0.60, 12, 90, 126)):
    _post = 0
    _k = 0
    while _k < _ile and _post < 400:
        _post += 1
        _x, _y = losuj_xy(_r0, _r1)
        _rad = math.hypot(_x, _y)
        if not wolne_e(_x, _y, 2.8):
            continue
        if _z0 == 0.75 and not wolne_baza(_x, _y):
            continue
        if any(abs(_rad - _fr) < 1.6 for _fr in _PLOTY_R):
            continue
        _sk = _rnd_e.uniform(0.85, 1.25)
        _f0 = _rnd_e.uniform(_f0a, _f0b)
        drzewo('%s_%d' % (_dn, _k), _x, _y, _z0, _rnd_e.uniform(0, 360), _sk, _f0, _f0 + _rnd_e.uniform(75, 95))
        _k += 1


# --- TRAWA (kepki zdziebel, wyrastaja falami od bazy na zewnatrz) ---
def grupa_trawy(nazwa, r0, r1, z0, ile, material, seed):
    rr = random.Random(seed)
    v = []
    f = []
    zrobione = 0
    proby = 0
    while zrobione < ile and proby < ile * 14:
        proby += 1
        _a = rr.uniform(0, 2 * math.pi)
        _rad = math.sqrt(rr.uniform(r0 * r0, r1 * r1))
        x, y = _rad * math.cos(_a), _rad * math.sin(_a)
        if not wolne_e(x, y, 0.4):
            continue
        if z0 == 0.75 and not wolne_baza(x, y):
            continue
        if any(abs(_rad - fr) < 1.0 for fr in _PLOTY_R):
            continue
        zrobione += 1
        for _ in range(rr.randint(4, 7)):
            bx = x + rr.uniform(-0.16, 0.16)
            by = y + rr.uniform(-0.16, 0.16)
            h = rr.uniform(0.16, 0.42)
            a1 = rr.uniform(0, 2 * math.pi)
            w = rr.uniform(0.04, 0.075)
            lean = rr.uniform(0.05, 0.20)
            dx, dy = math.cos(a1) * lean, math.sin(a1) * lean
            px, py = -math.sin(a1) * w, math.cos(a1) * w
            s = len(v)
            v.append((bx - px, by - py, z0 - 0.02))
            v.append((bx + px, by + py, z0 - 0.02))
            v.append((bx + dx, by + dy, z0 + h))
            f.append((s, s + 1, s + 2))
    return nowy(nazwa, v, f, material)


for (_gn, _r0, _r1, _z0, _ile, _bat, _fs, _fe, _sd) in (
        ('Trawa_Baza', 24, 43.5, 0.75, 880, 8, 20, 45, 5001),
        ('Trawa_S1', 47, 68.5, 0.15, 760, 8, 30, 60, 5002),
        ('Trawa_S2', 71.5, 93.5, 0.30, 840, 8, 48, 78, 5003),
        ('Trawa_S3', 96.5, 118.5, 0.45, 665, 7, 65, 95, 5004),
        ('Trawa_S4', 121.5, 148.5, 0.60, 560, 7, 85, 115, 5005)):
    _rr_g = random.Random(_sd)
    _na_partie = _ile // _bat + 1
    for _b in range(_bat):
        _mat_g = M_TRAWA if _b % 2 == 0 else M_TRAWA2
        _ob_g = grupa_trawy('%s_%d' % (_gn, _b), _r0, _r1, _z0, _na_partie, _mat_g, _sd * 100 + _b)
        _fg0 = _rr_g.uniform(_fs, _fe)
        _ob_g.scale = (1.0, 1.0, 0.001)
        _ob_g.keyframe_insert('scale', frame=_fg0)
        _ob_g.scale = (1.0, 1.0, 1.0)
        _ob_g.keyframe_insert('scale', frame=_fg0 + 55)


# --- KALUZE (sa na deszczu, wysychaja gdy wychodzi slonce) ---
# Material kaluzy: darmowa tekstura PBR "Wet Mud Puddles" (CC0 Materials):
# dyfuzja (mokre bloto z kaluzami), chropowatosc (czarne = gladka woda), normalna.
# Kolor jest przyciemniony i schlodzony (wezel Mix Multiply), zeby wygladal jak woda.
M_KALUZA = mat('Kaluza', (0.10, 0.14, 0.18), rough=0.1, metal=0.0)
_ntk = M_KALUZA.node_tree
_bk = _ntk.nodes.get('Principled BSDF')
_tk_d = _ntk.nodes.new('ShaderNodeTexImage'); _tk_d.image = tekstura_sw('kaluza-dyfuzja.jpg'); _tk_d.location = (-680, 260)
_tk_r = _ntk.nodes.new('ShaderNodeTexImage'); _tk_r.image = tekstura_sw('kaluza-chropowatosc.jpg'); _tk_r.location = (-680, -40)
_tk_n = _ntk.nodes.new('ShaderNodeTexImage'); _tk_n.image = tekstura_sw('kaluza-normalna.jpg'); _tk_n.location = (-680, -340)
try:
    _tk_r.image.colorspace_settings.name = 'Non-Color'
    _tk_n.image.colorspace_settings.name = 'Non-Color'
except Exception:
    pass
_tk_m = _ntk.nodes.new('ShaderNodeMixRGB'); _tk_m.blend_type = 'MULTIPLY'; _tk_m.location = (-340, 240)
_tk_m.inputs['Fac'].default_value = 1.0
_tk_m.inputs['Color2'].default_value = (0.42, 0.48, 0.56, 1.0)
_ntk.links.new(_tk_d.outputs['Color'], _tk_m.inputs['Color1'])
_ntk.links.new(_tk_m.outputs['Color'], _bk.inputs['Base Color'])
_ntk.links.new(_tk_m.outputs['Color'], _bk.inputs['Emission Color'])
_bk.inputs['Emission Strength'].default_value = 0.16
_ntk.links.new(_tk_r.outputs['Color'], _bk.inputs['Roughness'])
_tk_nm = _ntk.nodes.new('ShaderNodeNormalMap'); _tk_nm.location = (-340, -320)
_tk_nm.inputs['Strength'].default_value = 0.7
_ntk.links.new(_tk_n.outputs['Color'], _tk_nm.inputs['Color'])
_ntk.links.new(_tk_nm.outputs['Normal'], _bk.inputs['Normal'])


def kaluza(nazwa, x, y, z, rx, ry, seed, f_dry0, f_dry1):
    rr = random.Random(seed)
    n = 22
    v = []
    f = []
    for i in range(n):
        a = 2 * math.pi * i / n
        wob = 1.0 + 0.16 * math.sin(3 * a + seed) + 0.09 * math.sin(5 * a + seed * 2)
        v.append((rx * wob * math.cos(a), ry * wob * math.sin(a), 0.0))
    f.append(tuple(range(n)))
    ob = nowy(nazwa, v, f, M_KALUZA)
    # UV: kaluza miesci cala teksture (0..1) z malym marginesem
    _uvk = ob.data.uv_layers.new(name='UVMap')
    for _li, _lp in enumerate(ob.data.loops):
        _co = ob.data.vertices[_lp.vertex_index].co
        _uvk.data[_li].uv = (0.5 + _co.x / (2.0 * rx) * 0.92, 0.5 + _co.y / (2.0 * ry) * 0.92)
    ob.location = (x, y, z)
    ob.scale = (1.0, 1.0, 1.0)
    ob.keyframe_insert('scale', frame=1)
    ob.keyframe_insert('scale', frame=f_dry0)
    ob.scale = (0.01, 0.01, 1.0)
    ob.keyframe_insert('scale', frame=f_dry1)
    return ob


for _i, (_kr, _kk, _rx, _ry, _kz) in enumerate((
        (31, 20, 2.6, 1.4, 0.757), (35, 110, 2.0, 1.2, 0.757),
        (30, 215, 2.8, 1.6, 0.757), (38, 300, 1.8, 1.1, 0.757),
        (53, 40, 3.0, 1.7, 0.157), (58, 130, 2.4, 1.3, 0.157),
        (63, 220, 3.2, 1.8, 0.157), (55, 310, 2.2, 1.2, 0.157),
        (78, 60, 3.2, 1.8, 0.307), (85, 170, 2.6, 1.5, 0.307),
        (80, 270, 3.5, 2.0, 0.307),
        (104, 85, 3.4, 1.9, 0.457), (110, 210, 2.8, 1.6, 0.457),
        (101, 330, 3.0, 1.7, 0.457),
        (130, 30, 3.6, 2.0, 0.607), (138, 150, 3.0, 1.7, 0.607))):
    _kx, _ky = _kr * math.cos(math.radians(_kk)), _kr * math.sin(math.radians(_kk))
    _f0 = _rnd_e.uniform(60, 85)
    kaluza('Kaluza_%d' % _i, _kx, _ky, _kz, _rx, _ry, 300 + _i, _f0, _f0 + _rnd_e.uniform(45, 70))


# --- DESZCZ (klatki 1..44; potem znika) ---
# Nakladka deszczu: darmowa tekstura "rain" (OpenGameArt, CC0) na 8 duzych
# plaszczyznach dookola mapy. Tekstura przesuwa sie w dol (wezly), obiekt opada.
_m_deszcz = mat('Deszcz', (0.80, 0.86, 0.94), rough=1.0)
_m_deszcz.diffuse_color = (0.80, 0.86, 0.94, 0.5)
_ntd = _m_deszcz.node_tree
_bd = _ntd.nodes.get('Principled BSDF')
_bd.inputs['Base Color'].default_value = (0.0, 0.0, 0.0, 1.0)
_bd.inputs['Emission Strength'].default_value = 1.0
_tc_d = _ntd.nodes.new('ShaderNodeTexCoord'); _tc_d.location = (-980, 120)
_map_d = _ntd.nodes.new('ShaderNodeMapping'); _map_d.location = (-760, 120)
_map_d.inputs['Scale'].default_value = (3.25, 5.0, 1.0)   # powtarzanie: kreski ~1 m
_map_d.inputs['Location'].default_value = (0.0, 0.0, 0.0)
_map_d.inputs['Location'].keyframe_insert('default_value', frame=1)
_map_d.inputs['Location'].default_value = (0.0, 5.0, 0.0)
_map_d.inputs['Location'].keyframe_insert('default_value', frame=44)
_tex_d = _ntd.nodes.new('ShaderNodeTexImage'); _tex_d.image = tekstura_sw('deszcz-nalozka.png'); _tex_d.location = (-480, 120)
_ntd.links.new(_tc_d.outputs['UV'], _map_d.inputs['Vector'])
_ntd.links.new(_map_d.outputs['Vector'], _tex_d.inputs['Vector'])
_ntd.links.new(_tex_d.outputs['Color'], _bd.inputs['Emission Color'])
_ntd.links.new(_tex_d.outputs['Alpha'], _bd.inputs['Alpha'])
for _tryb in ('BLENDED', 'BLEND'):
    try:
        _m_deszcz.surface_render_method = _tryb
        break
    except Exception:
        try:
            _m_deszcz.blend_method = _tryb
            break
        except Exception:
            pass
try:
    _m_deszcz.use_backface_culling = False
except Exception:
    pass
# linearne przesuwanie tekstury w dol (bez zwalniania na koncu)
try:
    for _fc in _ntd.animation_data.action.fcurves:
        for _kp in _fc.keyframe_points:
            _kp.interpolation = 'LINEAR'
except Exception:
    pass

_rr_d = random.Random(9981)
_dv = []
_df = []
for _i in range(8):
    _a0 = 2 * math.pi * _i / 8 + 0.2
    _cx, _cy = 52.0 * math.cos(_a0), 52.0 * math.sin(_a0)
    _tx, _ty = -math.sin(_a0), math.cos(_a0)   # kierunek wzdluz plaszczyzny
    _hw, _hh = 46.0, 85.0
    _s = len(_dv)
    for _u, _z in ((-1, -3.0), (1, -3.0), (1, _hh), (-1, _hh)):
        _dv.append((_cx + _tx * _u * _hw, _cy + _ty * _u * _hw, _z))
    _df.append((_s, _s + 1, _s + 2, _s + 3))
_deszcz = nowy('Deszcz', _dv, _df, _m_deszcz)
try:
    _uvd = _deszcz.data.uv_layers.new(name='UVMap')
    _uv_quad = ((0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0))
    for _li, _lp in enumerate(_deszcz.data.loops):
        _uvd.data[_li].uv = _uv_quad[_lp.vertex_index % 4]
except Exception:
    pass
_deszcz.location = (0.0, 0.0, 10.0)
_deszcz.keyframe_insert('location', frame=1)
_deszcz.location = (0.0, 0.0, -16.0)
_deszcz.keyframe_insert('location', frame=44)
_deszcz.scale = (1.0, 1.0, 1.0)
_deszcz.keyframe_insert('scale', frame=42)
_deszcz.scale = (0.001, 0.001, 0.001)
_deszcz.keyframe_insert('scale', frame=46)
try:
    _deszcz.visible_shadow = False
except Exception:
    pass


# --- PORTALE NA NIEBIE I WYLATUJACE SMIECI (tylko na poczatku, klatki 1..76) ---
# Znikaja razem z postepem: 0% (klatka 1) = pierwszy portal, 38% (klatka 76) = juz nic nie ma.
# Na poczatku (deszcz, szare niebo) co chwile w innym miejscu nieba otwiera sie
# portal i wylatuja z niego smieci. To tylko scena: smieci leca lukiem i znikaja
# w powietrzu (nie spadaja na mape, nie zajmuja miejsca w _ZAJETE).
# Grafika: darmowe tekstury "Particle Pack" (Kenney, CC0): portal-piercien.png,
# portal-piercien2.png, portal-wir.png (opis w swiat/tekstury/SOURCES.md).
# Smieci: modele Poly Haven (CC0, 1k PBR) z biblioteki models/ph-*.glb.

def _mat_portal(nazwa, plik, kolor, sila):
    m = mat(nazwa, (0.02, 0.02, 0.02), rough=1.0)
    nt = m.node_tree
    b = nt.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (0.0, 0.0, 0.0, 1.0)
    b.inputs['Emission Strength'].default_value = sila
    tc = nt.nodes.new('ShaderNodeTexCoord'); tc.location = (-900, 80)
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = tekstura_sw(plik); tex.location = (-660, 80)
    nt.links.new(tc.outputs['UV'], tex.inputs['Vector'])
    mix = nt.nodes.new('ShaderNodeMixRGB'); mix.blend_type = 'MULTIPLY'; mix.location = (-360, 80)
    mix.inputs['Fac'].default_value = 1.0
    mix.inputs['Color2'].default_value = (*kolor, 1.0)
    nt.links.new(tex.outputs['Color'], mix.inputs['Color1'])
    nt.links.new(mix.outputs['Color'], b.inputs['Emission Color'])
    nt.links.new(tex.outputs['Alpha'], b.inputs['Alpha'])
    for _tryb in ('BLENDED', 'BLEND'):
        try:
            m.surface_render_method = _tryb
            break
        except Exception:
            try:
                m.blend_method = _tryb
                break
            except Exception:
                pass
    try:
        m.use_backface_culling = False
    except Exception:
        pass
    m.diffuse_color = (*kolor, 0.9)
    return m


M_PORTAL_WIR = _mat_portal('Portal_wir', 'portal-wir.png', (1.0, 0.42, 0.08), 3.0)
M_PORTAL_PIERC = _mat_portal('Portal_piercien', 'portal-piercien.png', (1.0, 0.24, 0.04), 2.8)
M_PORTAL_PIERC2 = _mat_portal('Portal_piercien2', 'portal-piercien2.png', (1.0, 0.30, 0.05), 2.8)
M_PORTAL_TLO = _mat_portal('Portal_tlo', 'portal-wir.png', (0.10, 0.035, 0.015), 0.9)


def _kwadrat_portal(nazwa, material):
    ob = nowy(nazwa, [(-1.0, -1.0, 0.0), (1.0, -1.0, 0.0), (1.0, 1.0, 0.0), (-1.0, 1.0, 0.0)],
              [(0, 1, 2, 3)], material)
    uv = ob.data.uv_layers.new(name='UVMap')
    _uvq = ((0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0))
    for _li, _lp in enumerate(ob.data.loops):
        uv.data[_li].uv = _uvq[_lp.vertex_index]
    try:
        ob.visible_shadow = False
    except Exception:
        pass
    return ob


def portal(nazwa, x, y, z, promien, f0, f_zam, wariant=0):
    e = bpy.data.objects.new(nazwa, None)
    bpy.context.collection.objects.link(e)
    e.location = (x, y, z)
    # plaszczyzna portalu (+Z) patrzy w strone srodka mapy, lekko w dol
    e.rotation_euler = Vector((-x, -y, -z * 0.35)).to_track_quat('Z', 'Y').to_euler()
    wir = _kwadrat_portal(nazwa + '_wir', M_PORTAL_WIR)
    wir.parent = e
    wir.scale = (promien, promien, promien)
    wir.rotation_euler = (0.0, 0.0, 0.0)
    wir.keyframe_insert('rotation_euler', frame=f0)
    wir.rotation_euler = (0.0, 0.0, 2 * math.pi)
    wir.keyframe_insert('rotation_euler', frame=f_zam)
    try:
        for _fc in wir.animation_data.action.fcurves:
            for _kp in _fc.keyframe_points:
                _kp.interpolation = 'LINEAR'
    except Exception:
        pass
    tlo = _kwadrat_portal(nazwa + '_tlo', M_PORTAL_TLO)
    tlo.parent = e
    tlo.scale = (promien * 0.98, promien * 0.98, promien * 0.98)
    pier = _kwadrat_portal(nazwa + '_piercien', M_PORTAL_PIERC if wariant % 2 == 0 else M_PORTAL_PIERC2)
    pier.parent = e
    pier.scale = (promien * 1.2, promien * 1.2, promien * 1.2)
    pier.rotation_euler = (0.0, 0.0, 0.0)
    pier.keyframe_insert('rotation_euler', frame=f0)
    pier.rotation_euler = (0.0, 0.0, -0.7 * math.pi)
    pier.keyframe_insert('rotation_euler', frame=f_zam)
    try:
        for _fc in pier.animation_data.action.fcurves:
            for _kp in _fc.keyframe_points:
                _kp.interpolation = 'LINEAR'
    except Exception:
        pass
    # otwarcie i zamkniecie portalu (owal: 0.85 w poziomie, 1.12 w pionie)
    for _fr, _s in ((f0, 0.001), (f0 + 5, 1.0), (f_zam - 6, 1.0), (f_zam, 0.001)):
        e.scale = (_s * 0.85, _s * 1.12, _s)
        e.keyframe_insert('scale', frame=_fr)
    e.scale = (0.001, 0.001, 0.001)
    return e


def _rozmiar_sm(plik):
    mx = 0.0
    for t in wczytaj_glb(plik):
        for _a in range(3):
            _d = max(c[_a] for c in t.bound_box) - min(c[_a] for c in t.bound_box)
            mx = max(mx, _d)
    return mx or 1.0


def smiec(nazwa, plik, cel, x, y, z, f0, f_kon, vx, vy, vz, seed):
    e = bpy.data.objects.new(nazwa, None)
    bpy.context.collection.objects.link(e)
    for t in wczytaj_glb(plik):
        n = t.copy()
        bpy.context.collection.objects.link(n)
        n.parent = e
        n.hide_render = False
        try:
            n.hide_set(False)
        except Exception:
            pass
    rr = random.Random(seed)
    skala = cel / _rozmiar_sm(plik)
    r0 = (rr.uniform(0, 6.28), rr.uniform(0, 6.28), rr.uniform(0, 6.28))
    kr = (rr.uniform(-2.2, 2.2), rr.uniform(-2.2, 2.2), rr.uniform(-2.2, 2.2))
    e.scale = (0.001, 0.001, 0.001)
    e.keyframe_insert('scale', frame=f0 - 1)
    e.scale = (skala, skala, skala)
    e.keyframe_insert('scale', frame=f0)
    e.keyframe_insert('scale', frame=f_kon - 5)
    e.scale = (0.001, 0.001, 0.001)
    e.keyframe_insert('scale', frame=f_kon)
    # lot: start w porcie, szybko w strone mapy, luk z grawitacja, znika w powietrzu
    e.rotation_euler = r0
    e.keyframe_insert('rotation_euler', frame=f0)
    _fr = f0
    while _fr < f_kon:
        _fr = min(_fr + 3, f_kon)
        _tt = (_fr - f0) / 24.0
        e.location = (x + vx * _tt, y + vy * _tt, z + vz * _tt - 0.5 * 12.0 * _tt * _tt)
        e.rotation_euler = (r0[0] + kr[0] * _tt, r0[1] + kr[1] * _tt, r0[2] + kr[2] * _tt)
        e.keyframe_insert('location', frame=_fr)
        e.keyframe_insert('rotation_euler', frame=_fr)
    return e


_SMIECI = (('ph-worek-v1', 3.4), ('ph-puszka-v1', 2.2), ('ph-kanister-v1', 2.8),
           ('ph-puszka-oleju-v1', 2.4), ('ph-butla-v1', 2.8), ('ph-kosz-v1', 3.2),
           ('ph-opona-v1', 3.4), ('ph-felga-1-v1', 2.6))

for _pi, (_pn, _paz, _pr, _pz, _prom, _pf0, _pwar) in enumerate((
        ('Portal_0', 80, 125, 62, 10.5, 1, 0),
        ('Portal_1', 122, 110, 76, 8.5, 8, 1),
        ('Portal_2', 52, 140, 54, 12.0, 15, 0),
        ('Portal_3', 158, 125, 66, 9.5, 22, 1),
        ('Portal_4', 250, 135, 70, 11.0, 29, 0),
        ('Portal_5', 320, 118, 58, 9.0, 36, 1))):
    _px = _pr * math.cos(math.radians(_paz))
    _py = _pr * math.sin(math.radians(_paz))
    _fz = _pf0 + 26
    portal(_pn, _px, _py, _pz, _prom, _pf0, _fz, _pwar)
    _rrp = random.Random(800 + _pi)
    _kx, _ky = -_px / _pr, -_py / _pr   # poziomo w strone srodka mapy
    for _si in range(7):
        _plik, _cel = _SMIECI[(_pi * 3 + _si) % len(_SMIECI)]
        _fs = _pf0 + 6 + _si * 2
        _fk = _fs + _rrp.randint(16, 22)
        _vp = _rrp.uniform(14, 24)
        _vb = _rrp.uniform(-4.5, 4.5)
        smiec('Smiec_%d_%d' % (_pi, _si), _plik, _cel * _rrp.uniform(0.85, 1.2),
              _px + _rrp.uniform(-2.0, 2.0), _py + _rrp.uniform(-2.0, 2.0), _pz + _rrp.uniform(-2.0, 2.0),
              _fs, _fk,
              _kx * _vp - _ky * _vb + _rrp.uniform(-1.5, 1.5),
              _ky * _vp + _kx * _vb + _rrp.uniform(-1.5, 1.5),
              _rrp.uniform(1.0, 5.0),
              9000 + _pi * 50 + _si)


# --- CHMURY (zostaja na poczatku, potem sie rozwiewaja) ---
_m_chmura = mat('Chmura', (0.58, 0.61, 0.65), rough=1.0)
_bc = _m_chmura.node_tree.nodes.get('Principled BSDF')
_bc.inputs['Emission Color'].default_value = (0.50, 0.53, 0.57, 1.0)
_bc.inputs['Emission Strength'].default_value = 0.35
_rr_c = random.Random(4411)
for _i in range(12):
    _a = _rr_c.uniform(0, 2 * math.pi)
    _rad = _rr_c.uniform(70, 230)
    _cx, _cy, _cz = _rad * math.cos(_a), _rad * math.sin(_a), _rr_c.uniform(50, 80)
    _cv = []
    _cf = []
    for _j in range(_rr_c.randint(4, 6)):
        _kula(_cv, _cf, _rr_c.uniform(-9, 9), _rr_c.uniform(-4, 4), _rr_c.uniform(-1, 1),
              _rr_c.uniform(4, 8), _rr_c.uniform(3, 5.5), _rr_c.uniform(1.4, 2.6), seg=8, piers=4)
    _ob_c = wygladz(nowy('Chmura_%d' % _i, _cv, _cf, _m_chmura), 80.0)
    _ob_c.location = (_cx, _cy, _cz)
    _f_zan = 95 + _i * 5
    _ob_c.scale = (1.0, 1.0, 1.0)
    _ob_c.keyframe_insert('scale', frame=50 + _i * 4)
    _ob_c.keyframe_insert('location', frame=50 + _i * 4)
    _ob_c.location = (_cx + _rr_c.uniform(8, 20), _cy + _rr_c.uniform(-6, 6), _cz)
    _ob_c.keyframe_insert('location', frame=_f_zan + 25)
    _ob_c.scale = (0.01, 0.01, 0.01)
    _ob_c.keyframe_insert('scale', frame=_f_zan + 25)
    try:
        _ob_c.visible_shadow = False
    except Exception:
        pass


# --- NIEBO (kopula), SWIAT i SLONCE ---
_nv = []
_nf = []
_kula(_nv, _nf, 0.0, 0.0, 0.0, 380.0, 380.0, 380.0, seg=32, piers=16)
# Niebo: darmowe HDRI "Overcast Soil" (Poly Haven, CC0) na poczatku (pochmurno,
# deszczowo), potem plynnie przechodzi w blekit (wezel Mix: 1 = HDRI, 0 = blekit).
M_NIEBO = mat('Niebo', (0.22, 0.50, 0.92), rough=1.0)
_ntn = M_NIEBO.node_tree
_bn = _ntn.nodes.get('Principled BSDF')
_bn.inputs['Base Color'].default_value = (0.0, 0.0, 0.0, 1.0)
_bn.inputs['Roughness'].default_value = 1.0
_bn.inputs['Emission Strength'].default_value = 1.0
_tc_n = _ntn.nodes.new('ShaderNodeTexCoord'); _tc_n.location = (-900, 80)
_env_n = _ntn.nodes.new('ShaderNodeTexEnvironment'); _env_n.location = (-680, 80)
_env_n.image = tekstura_sw('niebo-pochmurne-1k.hdr')
_ntn.links.new(_tc_n.outputs['Object'], _env_n.inputs['Vector'])
_mix_n = _ntn.nodes.new('ShaderNodeMix'); _mix_n.data_type = 'RGBA'; _mix_n.location = (-380, 160)
_mix_n.inputs[6].default_value = (0.22, 0.50, 0.92, 1.0)
_ntn.links.new(_env_n.outputs['Color'], _mix_n.inputs[7])
_ntn.links.new(_mix_n.outputs[2], _bn.inputs['Emission Color'])
for _fr, _f in ((1, 1.0), (70, 1.0), (140, 0.0), (200, 0.0)):
    _mix_n.inputs[0].default_value = _f
    _mix_n.inputs[0].keyframe_insert('default_value', frame=_fr)
_niebo = nowy('Niebo', _nv, _nf, M_NIEBO)
try:
    _niebo.visible_shadow = False
except Exception:
    pass

_sw = bpy.data.worlds.new('Swiat')
bpy.context.scene.world = _sw
_sw.use_nodes = True
_ntw = _sw.node_tree
_bg = _ntw.nodes.get('Background')
if _bg is not None:
    _env_w = _ntw.nodes.new('ShaderNodeTexEnvironment'); _env_w.location = (-680, 80)
    _env_w.image = tekstura_sw('niebo-pochmurne-1k.hdr')
    _mix_w = _ntw.nodes.new('ShaderNodeMix'); _mix_w.data_type = 'RGBA'; _mix_w.location = (-380, 160)
    _mix_w.inputs[6].default_value = (0.18, 0.38, 0.68, 1.0)
    _ntw.links.new(_env_w.outputs['Color'], _mix_w.inputs[7])
    _ntw.links.new(_mix_w.outputs[2], _bg.inputs['Color'])
    for _fr, _f in ((1, 1.0), (70, 1.0), (140, 0.0), (200, 0.0)):
        _mix_w.inputs[0].default_value = _f
        _mix_w.inputs[0].keyframe_insert('default_value', frame=_fr)
    for _fr, _sil in ((1, 0.55), (55, 0.7), (120, 0.9), (200, 1.0)):
        _bg.inputs['Strength'].default_value = _sil
        _bg.inputs['Strength'].keyframe_insert('default_value', frame=_fr)

for _fr, _en, _kol in ((1, 0.7, (0.72, 0.78, 0.88)), (55, 1.1, (0.86, 0.88, 0.86)),
                       (125, 2.7, (0.98, 0.93, 0.82)), (200, 4.2, (1.0, 0.92, 0.76))):
    sun_d.energy = _en
    sun_d.keyframe_insert('energy', frame=_fr)
    sun_d.color = _kol
    sun_d.keyframe_insert('color', frame=_fr)

_m_slon = mat('Slonce_tarcza', (1.0, 0.86, 0.55), rough=0.5)
_bs = _m_slon.node_tree.nodes.get('Principled BSDF')
_bs.inputs['Emission Color'].default_value = (1.0, 0.86, 0.55, 1.0)
_bs.inputs['Emission Strength'].default_value = 0.0
_bs.inputs['Emission Strength'].keyframe_insert('default_value', frame=1)
_bs.inputs['Emission Strength'].keyframe_insert('default_value', frame=70)
_bs.inputs['Emission Strength'].default_value = 7.0
_bs.inputs['Emission Strength'].keyframe_insert('default_value', frame=140)
_sv = []
_sf = []
_kula(_sv, _sf, 0.0, 0.0, 0.0, 7.5, 7.5, 7.5, seg=20, piers=10)
_tarcza = nowy('Slonce_tarcza', _sv, _sf, _m_slon)
_tarcza.location = (-55.0, 250.0, 74.0)
_tarcza.scale = (0.01, 0.01, 0.01)
_tarcza.keyframe_insert('scale', frame=1)
_tarcza.keyframe_insert('scale', frame=70)
_tarcza.scale = (1.0, 1.0, 1.0)
_tarcza.keyframe_insert('scale', frame=140)
try:
    _tarcza.visible_shadow = False
except Exception:
    pass

# ================= WIDOK =================
for w in bpy.context.window_manager.windows:
    for a in w.screen.areas:
        if a.type == 'VIEW_3D':
            sp = a.spaces.active
            sp.region_3d.view_perspective = 'PERSP'
            sp.region_3d.view_location = (0, 0, 0)
            sp.region_3d.view_distance = 230
            sp.clip_start = 0.1
            sp.shading.show_shadows = False
            from mathutils import Euler
            sp.region_3d.view_rotation = Euler((math.radians(52), 0, math.radians(35))).to_quaternion()
            # podglad z bliska (gdy istnieje plik swiat/podglad.txt)
            import os
            if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'podglad.txt')):
                cel = next((o for o in bpy.data.objects if o.name.startswith('Opona_S1_0')), None)
                if cel is not None:
                    sp.region_3d.view_location = cel.location
                    sp.region_3d.view_distance = 3.0
                    sp.region_3d.view_rotation = Euler((math.radians(58), 0, math.radians(30))).to_quaternion()
                try:
                    _tryb = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'podglad.txt')).read().strip()
                except Exception:
                    _tryb = '1'
                if _tryb == '2':
                    bpy.data.objects['Teren'].hide_set(True)
                elif _tryb == '3':
                    for _o in bpy.data.objects:
                        if _o.name in ('Teren', 'Baza', 'Plac', 'Ulica') or _o.name.startswith('Strefa'):
                            _o.hide_set(True)
                elif _tryb == '4':
                    for _o in bpy.data.objects:
                        if not (_o.name.startswith('Opona_S1_0') or _o.name in ('Kamera', 'Slonce')):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '5':
                    for _o in bpy.data.objects:
                        if not ((_o.name in ('Teren', 'Baza', 'Strefa 1 Plytkie zlomowisko') or _o.name.startswith('Opona_S1_0')) or _o.name in ('Kamera', 'Slonce')):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '6':
                    for _o in bpy.data.objects:
                        if not (_o.name in ('Teren', 'Strefa 1 Plytkie zlomowisko', 'Kamera', 'Slonce') or _o.name.startswith(('Opona_S1_0', 'Halda', 'Krzak', 'Plot_stary', 'Blacha_S1'))):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '15':
                    sp.clip_start = 0.01
                elif _tryb == '16':
                    sp.clip_start = 1.0
                elif _tryb == '13':
                    for _o in bpy.data.objects:
                        if _o.name.startswith('Granica'):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '14':
                    for _o in bpy.data.objects:
                        if _o.name.startswith('Plot'):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '11':
                    for _o in bpy.data.objects:
                        if _o.name.startswith(('Plot', 'Granica')):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '12':
                    for _o in bpy.data.objects:
                        if _o.name.startswith(('Punkt obs', 'Wiata', 'Warsztat', 'Garaz', 'Magazyn', 'Dach', 'Rdza', 'Plama', 'Pekniecie', 'Brama_', 'Deski_', 'Slup', 'Piec', 'Komin')):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '10':
                    _zle = ('Lampa', 'Slupek', 'Bariera', 'Szpula', 'Beczka_b', 'Beczka_c',
                            'Paleta_0', 'Paleta_1', 'Paleta_2', 'Skrzynia_0', 'Skrzynia_1', 'Skrzynia_2')
                    for _o in bpy.data.objects:
                        if _o.name.startswith(_zle):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '9':
                    _zle = ('Plot', 'Granica', 'Lampa', 'Slupek', 'Bariera', 'Szpula', 'Beczka_b', 'Beczka_c',
                            'Paleta_0', 'Paleta_1', 'Paleta_2', 'Skrzynia_0', 'Skrzynia_1', 'Skrzynia_2',
                            'Punkt obs', 'Wiata', 'Warsztat', 'Garaz', 'Magazyn', 'Dach', 'Rdza', 'Plama',
                            'Pekniecie', 'Brama_', 'Deski_', 'Slup', 'Piec', 'Komin', 'Baza', 'Plac', 'Ulica')
                    for _o in bpy.data.objects:
                        if _o.name.startswith(_zle):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '8':
                    for _o in bpy.data.objects:
                        if ('_S2' in _o.name or '_S3' in _o.name or '_S4' in _o.name):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass
                elif _tryb == '7':
                    for _o in bpy.data.objects:
                        if not (_o.name in ('Teren', 'Strefa 1 Plytkie zlomowisko', 'Kamera', 'Slonce') or _o.name.startswith(('Opona_S1_0', 'Pralka_', 'Lodowka_', 'Auto_', 'Beczka_S1', 'Paleta_S1', 'Skrzynia_S1', 'TV_', 'Stos_S1'))):
                            try:
                                _o.hide_set(True)
                            except Exception:
                                pass

bpy.context.scene.frame_set(200)
_otwarte = [ob.name for ob in bpy.data.objects if ob.name.startswith('Brama_') and ob.location.z > 3.0]
_deski = [ob.name for ob in bpy.data.objects if ob.name.startswith('Deski_') and ob.location.z < -3.0]
bpy.context.scene.frame_set(1)
_duze = []
for _ob in bpy.data.objects:
    if _ob.type == 'MESH' and max(_ob.dimensions) > 20:
        if _ob.name not in ('Teren', 'Baza', 'Plac', 'Ulica', 'Granica mapy', 'Niebo') and not _ob.name.startswith(('Plot', 'Strefa', 'Chmura', 'Deszcz', 'Portal')):
            _duze.append('%s(%s)' % (_ob.name, round(max(_ob.dimensions), 1)))
_kol = []
for _i in range(len(_ZAJETE)):
    _a = _ZAJETE[_i]
    for _j in range(_i + 1, len(_ZAJETE)):
        _b = _ZAJETE[_j]
        if _a[0].startswith('Kontenery') and _b[0].startswith('Kontenery'):
            continue
        if _a[0] in ('Paleta_0', 'Paleta_1') and _b[0] in ('Paleta_0', 'Paleta_1'):
            continue
        if _a[3] < _b[5] - 0.15 and _b[3] < _a[5] - 0.15 and (_a[1] - _b[1]) ** 2 + (_a[2] - _b[2]) ** 2 < (_a[3] + _b[3] - 0.12) ** 2:
            _kol.append('%s<->%s' % (_a[0], _b[0]))
# --- POSTEP GRY (0..100%) -> KLATKA (1..200) ---
# Klatka 1 = 0% (deszcz, kaluze, szare niebo), klatka 200 = 100% (slonce, trawa,
# zielone drzewa). Tekst "postep_gry.py" (Text Editor, zarejestrowany) dodaje
# wlasciwosc sceny "postep_gry" i panel w panelu bocznym 3D (N) -> "ZLOMOWNIA".
# Przyklad: scene.postep_gry = 40 -> klatka 81; z innego skryptu: ustaw_postep(40).
_sc_postep = bpy.context.scene
_sc_postep.timeline_markers.clear()
for _mfr, _mnazwa in ((1, '0% - deszcz i kaluze'), (51, '25% - deszcz ustepuje'),
                      (101, '50% - chmury znikaja, rosnie trawa'), (151, '75% - zielen i drzewa'),
                      (200, '100% - slonce i blekit')):
    _sc_postep.timeline_markers.new(_mnazwa, frame=_mfr)
_txt_postep = bpy.data.texts.new('postep_gry.py')
_txt_postep.write('''import bpy

# ZLOMOWNIA: postep gry (0..100%) ustawia klatke animacji swiata (1..200).
# 0% = klatka 1 (deszcz, kaluze, szare niebo), 100% = klatka 200 (slonce, trawa, zielone drzewa).
# W Blenderze: panel boczny 3D (klawisz N) -> zakladka ZLOMOWNIA -> suwak.
# Z innego skryptu: import postep_gry; postep_gry.ustaw_postep(40)

def klatka_z_postepu(procent):
    p = max(0.0, min(100.0, float(procent)))
    return int(round(1 + p * 1.99))


def _postep_update(self, context):
    f = klatka_z_postepu(self.postep_gry)
    if self.frame_current != f:
        self.frame_set(f)


def ustaw_postep(procent):
    bpy.context.scene.postep_gry = float(procent)
    return bpy.context.scene.frame_current

try:
    bpy.types.Scene.postep_gry = bpy.props.FloatProperty(
        name='Postep gry (%)', min=0.0, max=100.0, default=0.0, precision=0,
        update=_postep_update,
        description='Postep w grze: 0 = deszcz i kaluze, 100 = slonce, trawa i zielone drzewa')
except Exception:
    pass


try:
    class ZLOMOWNIA_PT_postep(bpy.types.Panel):
        bl_label = 'ZLOMOWNIA - postep gry'
        bl_space_type = 'VIEW_3D'
        bl_region_type = 'UI'
        bl_category = 'ZLOMOWNIA'

        def draw(self, context):
            sc = context.scene
            col = self.layout.column()
            col.prop(sc, 'postep_gry', slider=True)
            col.label(text='Klatka: %d z 200' % sc.frame_current)
            col.label(text='0%% = deszcz, 100%% = slonce')

    bpy.utils.register_class(ZLOMOWNIA_PT_postep)
except Exception:
    pass
''')
_txt_postep.use_module = True

swiat_log = 'obiektow: %d | po animacji bramy otwarte: %d, deski w dol: %d | kolizje: %d %s | duze: %s' % (
    len(bpy.data.objects), len(_otwarte), len(_deski), len(_kol), ', '.join(_kol[:8]), ', '.join(_duze[:12]))
_op = ''
for _ww in bpy.context.window_manager.windows:
    for _aa in _ww.screen.areas:
        if _aa.type == 'VIEW_3D':
            _sh = _aa.spaces.active.shading
            _ov = _aa.spaces.active.overlay
            _op = 'cienie=%s cavity=%s xray=%s podloga=%s obrys=%s' % (_sh.show_shadows, _sh.show_cavity, _sh.show_xray, _ov.show_floor, _sh.show_object_outline)
if not os.environ.get('SWIAT_BEZ_ZAPISU'):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'swiat.blend'))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shading.txt'), 'w', encoding='utf-8').write(_op)
