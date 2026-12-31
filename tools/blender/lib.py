"""Herramientas de modelado: piezas con bisel, tubos, revoluciones y UV en metros. Las usan los demás archivos de esta carpeta.
Cada modelo es un objeto con varios materiales; el nombre del material dice qué textura le pone la página."""
import bpy, bmesh, math, random
from mathutils import Vector, Matrix

V = Vector
MATS = {  # color, rugosidad, metal: solo para la vista previa en Blender (la página pone las texturas)
    'aluminio': ((.7, .72, .74), .35, .9), 'acero': ((.55, .57, .59), .45, .9), 'pintura': ((.62, .65, .66), .45, .1), 'blanco': ((.85, .86, .86), .4, 0), 'amarillo': ((.86, .55, .03), .35, 0), 'azul': ((.02, .06, .28), .35, 0),
    'negro': ((.03, .03, .035), .5, 0), 'goma': ((.025, .025, .027), .85, 0), 'cromo': ((.8, .8, .82), .15, 1), 'vidrio': ((.05, .08, .1), .05, 0), 'ventana': ((.08, .11, .15), .08, 0),
    'ceramica': ((.32, .16, .10), .18, 0), 'polimero': ((.38, .42, .46), .5, 0), 'concreto': ((.55, .54, .51), .9, 0), 'bloque': ((.5, .49, .46), .95, 0), 'repello': ((.8, .77, .7), .9, 0), 'zinc': ((.6, .62, .64), .4, .8),
    'teja': ((.55, .24, .14), .85, 0), 'madera': ((.35, .22, .12), .8, 0), 'naranja': ((.78, .17, .03), .45, .1), 'cobre': ((.7, .35, .2), .35, 1), 'luz': ((1, .9, .7), .5, 0), 'rojo': ((.6, .02, .02), .3, 0),
    'logo': ((.02, .06, .28), .4, 0), 'rotulo': ((.9, .9, .9), .5, 0), 'corteza': ((.13, .1, .07), .9, 0), 'follaje': ((.1, .2, .05), .8, 0), 'carro': ((.45, .5, .56), .25, 0), 'parabrisas': ((.05, .07, .1), .06, 0), 'aviso': ((.9, .7, .05), .5, 0), 'placa': ((.8, .82, .85), .4, .2), 'malla': ((.6, .62, .64), .5, .5), 'varilla': ((.32, .16, .09), .7, .6), 'cartel': ((.9, .9, .9), .5, 0), 'tierra': ((.4, .2, .12), 1, 0), 'plastico': ((.12, .13, .15), .45, 0), 'cortina': ((.8, .75, .65), .9, 0), 'caratula': ((.92, .93, .95), .4, 0), 'cristal': ((.9, .95, 1), .02, 0), 'vidrio_disco': ((.45, .6, .58), .08, 0),
}

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for n, (c, r, m) in MATS.items():
        q = bpy.data.materials.new(n); q.use_nodes = True; b = q.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m
        if n == 'cristal': b.inputs['Transmission Weight'].default_value = 1; b.inputs['IOR'].default_value = 1.1
        if n == 'luz': b.inputs['Emission Color'].default_value = (1, .85, .6, 1); b.inputs['Emission Strength'].default_value = 3

class Model:
    """Acumula piezas en una sola malla. Las coordenadas son de Blender: z arriba, frente hacia -y."""
    def __init__(s, name): s.name, s.bm, s.mats, s.at = name, bmesh.new(), [], Matrix(); s.col = s.bm.loops.layers.color.new('c'); s.uv = s.bm.loops.layers.uv.new('uv'); s.tint = (1, 1, 1, 1)
    def mi(s, m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def take(s, bm, mat, M=None, smooth=None, keepuv=False):
        """agrega un bmesh suelto"""
        M = s.at @ (M or Matrix()); i = s.mi(mat); vm = {}; uv0 = bm.loops.layers.uv.active if keepuv else None
        for v in bm.verts: vm[v] = s.bm.verts.new(M @ v.co)
        flip = M.determinant() < 0
        for f in bm.faces:
            vs = [vm[v] for v in f.verts]
            try: n = s.bm.faces.new(vs[::-1] if flip else vs)
            except ValueError: continue
            n.material_index = i; n.smooth = f.smooth if smooth is None else smooth
            for l in n.loops: l[s.col] = s.tint
            if uv0:
                for l, k in zip(n.loops, (list(f.loops)[::-1] if flip else f.loops)): l[s.uv].uv = k[uv0].uv
            n.tag = bool(uv0)
        bm.free(); return s
    # ---------- piezas
    def box(s, c, d, mat, bevel=.01, rot=(0, 0, 0), seg=1):
        """caja centrada en c con medidas d y aristas biseladas"""
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=d, verts=bm.verts); b = min(bevel, min(d) * .3)
        if b > .0015: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=seg, profile=.5, affect='EDGES')
        return s.take(bm, mat, Matrix.Translation(c) @ euler(rot), smooth=seg > 1)
    def on(s, x, y, z, w, d, h, mat, bevel=.01, rz=0, seg=1): return s.box((x, y, z + h / 2), (w, d, h), mat, bevel, (0, 0, rz), seg)
    def cyl(s, a, b, r, mat, r2=None, n=14, caps=True, bevel=0):
        a, b = V(a), V(b); bm = bmesh.new(); L = (b - a).length
        if L < 1e-5: bm.free(); return s
        bmesh.ops.create_cone(bm, cap_ends=caps, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=L)
        for f in bm.faces: f.smooth = len(f.verts) == 4 and n > 6
        if bevel: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if any(len(f.verts) > 4 for f in e.link_faces)], offset=bevel, segments=1, affect='EDGES')
        return s.take(bm, mat, Matrix.Translation((a + b) / 2) @ (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4())
    def bar(s, a, b, w, h, mat, roll=0, bevel=.006):
        a, b = V(a), V(b); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); L = (b - a).length; bmesh.ops.scale(bm, vec=(w, h, L), verts=bm.verts)
        if bevel and min(w, h) > .02: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(w, h) * .25), segments=1, affect='EDGES')
        return s.take(bm, mat, Matrix.Translation((a + b) / 2) @ (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(roll, 4, 'Z'), smooth=False)
    def lathe(s, prof, mat, at=(0, 0, 0), axis=(0, 0, 1), n=24, smooth=True):
        """revolución: prof = [(radio, altura), …]"""
        bm = bmesh.new(); rings = []
        for r, z in prof: rings.append([bm.verts.new((math.cos(i / n * 2 * math.pi) * r, math.sin(i / n * 2 * math.pi) * r, z)) for i in range(n)] if r > 1e-5 else [bm.verts.new((0, 0, z))])
        for A, B in zip(rings, rings[1:]):
            for i in range(n):
                j = (i + 1) % n; q = [A[i % len(A)], A[j % len(A)], B[j % len(B)], B[i % len(B)]]; q = list(dict.fromkeys(q))
                if len(q) > 2: bm.faces.new(q)
        return s.take(bm, mat, Matrix.Translation(at) @ V(axis).to_track_quat('Z', 'Y').to_matrix().to_4x4(), smooth=smooth)
    def tube(s, pts, r, mat, n=8, close=False):
        """tubo que sigue una lista de puntos"""
        pts = [V(p) for p in pts]; bm = bmesh.new(); rings = []; up = None
        for i, p in enumerate(pts):
            d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            if up is None: up = d.orthogonal().normalized()
            up = (up - d * up.dot(d)).normalized(); sd = d.cross(up); rings.append([bm.verts.new(p + (up * math.cos(a / n * 2 * math.pi) + sd * math.sin(a / n * 2 * math.pi)) * r) for a in range(n)])
        for A, B in zip(rings, rings[1:]):
            for i in range(n): bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i]))
        for f in bm.faces: f.smooth = n > 5
        bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return s.take(bm, mat)
    def prism(s, outline, depth, mat, M=None, bevel=.01, seg=1, smooth=False):
        """contorno 2D (x, z) extruido en y, centrado"""
        bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, -depth / 2, z)) for x, z in outline]); g = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, depth, 0), verts=[v for v in g['geom'] if isinstance(v, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=seg, affect='EDGES', clamp_overlap=True)
        return s.take(bm, mat, M, smooth=smooth)
    def quad(s, a, b, c, d, mat, uv=None):
        bm = bmesh.new(); vs = [bm.verts.new(V(p)) for p in (a, b, c, d)]; f = bm.faces.new(vs)
        if uv:
            l = bm.loops.layers.uv.new('uv')
            for k, u in zip(f.loops, uv): k[l].uv = u
        return s.take(bm, mat, keepuv=bool(uv))
    def sphere(s, c, r, mat, n=16, sc=(1, 1, 1)):
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(6, n // 2), radius=r); return s.take(bm, mat, Matrix.Translation(c) @ Matrix.Diagonal((*sc, 1)), smooth=True)
    def bolts(s, pts, r=.018, h=.015, mat='acero', axis=(0, 0, 1)):
        for p in pts: s.cyl(p, V(p) + V(axis).normalized() * h, r, mat, n=6)
        return s
    def insulator(s, a, b, r=.13, n=9, mat='ceramica', core=.42):
        """aislador: campanas alternadas sobre un núcleo"""
        a, b = V(a), V(b); L = (b - a).length; p = [(0, 0), (r * core * 1.25, 0), (r * core * 1.25, L * .03)]
        for i in range(n):
            z, dz = L * (.04 + .92 * i / n), L * .92 / n; R = r * (1 if i % 2 == 0 else .82); p += [(r * core, z), (R * .96, z + dz * .28), (R, z + dz * .36), (R * .9, z + dz * .46), (r * core, z + dz * .72)]
        p += [(r * core * 1.25, L * .97), (r * core * 1.25, L), (0, L)]; return s.lathe(p, mat, a, b - a, n=16)
    # ---------- salida
    def done(s, weld=False):
        """UV en metros por proyección de caja; triangula y crea el objeto"""
        bm = s.bm; bm.normal_update()
        for f in bm.faces:
            if f.tag: continue
            n = f.normal; a = [abs(n.x), abs(n.y), abs(n.z)]; k = a.index(max(a))
            for l in f.loops: c = l.vert.co; l[s.uv].uv = (c.y, c.z) if k == 0 else (c.x, c.z) if k == 1 else (c.x, c.y)
        bmesh.ops.triangulate(bm, faces=bm.faces); me = bpy.data.meshes.new(s.name); bm.to_mesh(me); bm.free()
        for m in s.mats: me.materials.append(bpy.data.materials[m])
        o = bpy.data.objects.new(s.name, me); bpy.context.scene.collection.objects.link(o); print(f'{s.name}: {len(me.polygons)} triángulos, {s.mats}'); return o

def euler(r): return Matrix.Rotation(r[2], 4, 'Z') @ Matrix.Rotation(r[1], 4, 'Y') @ Matrix.Rotation(r[0], 4, 'X')

def export(path):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_animations=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='EXPORT', export_image_format='NONE', export_apply=True)
