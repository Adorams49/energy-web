"""Vegetación: fotografía cada planta desde cuatro ángulos y guarda color+silueta y relieve, para dibujarla luego como lámina iluminada.
Uso: python trees.py <carpeta ph de Poly Haven (CC0)> <carpeta de salida> [planta …]"""
import bpy, sys, os, math, random, json
import numpy as np, OpenEXR
from mathutils import Vector, Matrix
from PIL import Image, ImageFilter
SRC, OUT, ONLY = sys.argv[1], sys.argv[2], sys.argv[3:]
def fresh():
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices()
    for d in p.devices: d.use = d.type == 'OPTIX'
    c = sc.cycles; c.device = 'GPU'; c.samples = 48; c.use_denoising = False; c.transparent_max_bounces = 32; sc.render.film_transparent = True; sc.render.image_settings.media_type = 'MULTI_LAYER_IMAGE'; sc.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; sc.render.image_settings.color_depth = '16'
    v = sc.view_layers[0]; v.use_pass_normal = True; v.use_pass_diffuse_color = True; v.use_pass_ambient_occlusion = True
    w = bpy.data.worlds.new('w'); sc.world = w; w.light_settings.distance = 2.5; return sc
def palm():
    random.seed(4); leaf = bpy.data.materials.new('hoja'); leaf.use_nodes = True; b = leaf.node_tree.nodes['Principled BSDF']; at = leaf.node_tree.nodes.new('ShaderNodeVertexColor'); at.layer_name = 'c'; leaf.node_tree.links.new(at.outputs[0], b.inputs[0])
    vs, fs, cs = [], [], []
    def quad(a, b, c, d, col): i = len(vs); vs.extend([a, b, c, d]); fs.append((i, i + 1, i + 2, i + 3)); cs.extend([col] * 4)
    H = 10.5; lean = lambda t: Vector((.9 * t * t, .25 * math.sin(t * 2), H * t)); n = 60
    for i in range(n):                                              # tronco con anillos
        t0, t1 = i / n, (i + 1) / n; r0 = .23 - .09 * t0 + .16 * math.exp(-t0 * 14); ring = .018 if i % 2 else 0; col = (.30 + .05 * (i % 2), .26, .20, 1)
        for k in range(14):
            a, c = k / 14 * 2 * math.pi, (k + 1) / 14 * 2 * math.pi; f = lambda t, r, q: lean(t) + Vector((math.cos(q) * r, math.sin(q) * r, 0)); quad(f(t0, r0 + ring, a), f(t0, r0 + ring, c), f(t1, r0 - .003, c), f(t1, r0 - .003, a), col)
    top = lean(1)
    for f in range(25):
        age = f / 24; yaw = f * 2.39996 + random.uniform(-.15, .15); rise = math.radians(80 - 88 * age + random.uniform(-7, 7)); L = random.uniform(3.7, 4.5) * (.72 + .28 * math.sin(math.pi * min(1, age + .25))); dry = max(0, (age - .86) / .14)
        d = Vector((math.cos(yaw), math.sin(yaw), 0)); side = Vector((-math.sin(yaw), math.cos(yaw), 0)); pts, p, ang = [], top.copy(), rise
        for i in range(41): pts.append((p.copy(), ang)); p = p + (d * math.cos(ang) + Vector((0, 0, 1)) * math.sin(ang)) * L / 40; ang -= .03 + .012 * age
        for i in range(40):
            a, b = pts[i][0], pts[i + 1][0]; w = .05 * (1 - i / 42); quad(a - side * w, a + side * w, b + side * w * .95, b - side * w * .95, (.28, .30, .10, 1))
        for i in range(3, 40):
            for q in (0, .5):
                a, an = pts[i]; a = a.lerp(pts[min(40, i + 1)][0], q); fw = d * math.cos(an) + Vector((0, 0, 1)) * math.sin(an); up = Vector((0, 0, 1)) * math.cos(an) - d * math.sin(an); t = (i + q) / 40; l = .95 * math.sin(math.pi * min(1, .12 + t * .9)) ** .7 + .12
                for s in (-1, 1):
                    v = (side * s * .86 + fw * (.42 + .4 * t) + up * (.22 - .1 * age)).normalized(); w = fw * .032; m = a + v * l * .55; e = a + v * l * random.uniform(.92, 1.05) - Vector((0, 0, 1)) * l * random.uniform(.18, .42)
                    g = random.uniform(.75, 1.2); col = (.10 * g + .30 * dry, .22 * g + .08 * dry, .045 * g + .02 * dry, 1); quad(a - w, a + w, m + w * 1.1, m - w * 1.1, col); quad(m - w * 1.1, m + w * 1.1, e + w * .15, e - w * .15, col)
    me = bpy.data.meshes.new('palma'); me.from_pydata(vs, [], fs); ca = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', np.array(cs, 'f').ravel()); me.materials.append(leaf); o = bpy.data.objects.new('palma', me); bpy.context.scene.collection.objects.link(o)
def load(n):
    bpy.ops.import_scene.gltf(filepath=f'{SRC}/{n}/{n}.gltf')
PLANTS = {'jacaranda': (lambda: load('jacaranda_tree'), 1024, 4), 'arbol': (lambda: load('island_tree_02'), 1024, 4), 'palma': (palm, 1024, 4), 'arbusto': (lambda: load('shrub_02'), 512, 4), 'zacate': (lambda: load('grass_medium_01'), 512, 1)}
meta = {}
for name, (make, res, views) in PLANTS.items():
    if ONLY and name not in ONLY: continue
    sc = fresh(); make(); ms = [o for o in bpy.data.objects if o.type == 'MESH']; print(name, [(o.name, len(o.data.polygons), tuple(round(v, 1) for v in o.dimensions)) for o in ms][:12])
    if name in ('arbusto', 'zacate'):                               # paquetes con varias piezas en fila: se queda la más grande
        ms.sort(key=lambda o: -len(o.data.polygons) if name == 'zacate' else -o.dimensions.z * max(o.dimensions.x, o.dimensions.y)); [bpy.data.objects.remove(o) for o in ms[1:]]; ms = ms[:1]
    bpy.context.view_layer.update(); P = np.concatenate([np.array([tuple(o.matrix_world @ Vector(c)) for c in o.bound_box]) for o in ms]); lo, hi = P.min(0), P.max(0); c = (lo + hi) / 2; rad = max(np.hypot(hi[0] - lo[0], hi[1] - lo[1]) * .5 * (.8 if views > 1 else .72), .01); h = hi[2] - lo[2]
    W, H = 2 * rad, h * 1.02; S = max(W, H); cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = S; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; sc.render.resolution_x = sc.render.resolution_y = res; tiles = []
    for k in range(views):
        yaw, el = k * math.pi / 2, math.radians(7); f = Vector((math.cos(yaw) * math.cos(el), math.sin(yaw) * math.cos(el), math.sin(el))); cam.clip_end = 500; co.location = Vector((c[0], c[1], lo[2] + S / 2 * .995)) + f * 120; co.rotation_euler = (-f).to_track_quat('-Z', 'Y').to_euler(); bpy.context.view_layer.update()
        sc.render.filepath = os.path.abspath(f'_{name}{k}.exr'); bpy.ops.render.render(write_still=True); parts = OpenEXR.File(sc.render.filepath).parts; ch = {}
        for q in parts: ch.update({f'{q.header.get("name", "")}|{a}': b.pixels for a, b in q.channels.items()})
        get = lambda key: next((v for kk, v in ch.items() if key in kk), None); col, nor, ao, comb = get('Diffuse Color'), get('Normal'), get('Ambient Occlusion'), get('Combined')
        if nor is None or nor.ndim == 2: nor = np.stack([next(v for kk, v in ch.items() if kk.endswith('Normal.' + a)) for a in 'XYZ'], -1)
        if col is None: raise SystemExit(str({a: b.shape for a, b in ch.items()}))
        al = comb[..., 3:4] if comb.shape[-1] == 4 else ch[[a for a in ch if a.endswith('.A')][0]][..., None]; R = np.array(co.matrix_world.to_3x3()); a = np.clip(al, 1e-3, 1); C = np.clip(col[..., :3] / a, 0, 1); N = nor[..., :3] @ R; N = N / np.maximum(np.linalg.norm(N, axis=-1, keepdims=True), 1e-3); N[..., 2] = np.abs(N[..., 2])
        A = np.clip(ao[..., :1] / a, 0, 1); C = C * (.35 + .65 * A); srgb = np.where(C <= .0031308, C * 12.92, 1.055 * np.maximum(C, 1e-6) ** (1 / 2.4) - .055); tiles.append((srgb, N * .5 + .5, al)); os.remove(sc.render.filepath)
    g = 2 if views > 1 else 1; T = np.zeros((g * res, g * res, 4), 'f'); M = np.full((g * res, g * res, 3), .5, 'f'); M[..., 2] = 1
    for k, (C, N, al) in enumerate(tiles):
        y, x = (k // g) * res, (k % g) * res; m = Image.fromarray((np.concatenate([C, np.clip(al, 0, 1)], -1) * 255).astype('u1')); base = np.asarray(m).astype('f') / 255; acc = base[..., :3] * base[..., 3:]; wt = base[..., 3:].copy(); rgb = np.where(wt > .5, base[..., :3], 0)
        for r in (2, 5, 12, 30):                                      # extiende el color bajo el borde transparente: sin halos
            pre = Image.fromarray((np.concatenate([acc, wt], -1) * 255).astype('u1')).filter(ImageFilter.GaussianBlur(r)); q = np.asarray(pre).astype('f'); fill = q[..., :3] / np.maximum(q[..., 3:], 1); rgb = np.where(rgb.sum(-1, keepdims=True) > 0, rgb, np.where(q[..., 3:] > 1, np.clip(fill, 0, 1), 0))
        T[y:y + res, x:x + res] = np.concatenate([rgb, np.clip(al, 0, 1)], -1); M[y:y + res, x:x + res] = np.where(al > .05, N, M[y:y + res, x:x + res])
    Image.fromarray((T * 255).astype('u1')).save(f'{OUT}/{name}.webp', quality=84, method=6, exact=True); Image.fromarray((M * 255).astype('u1')).save(f'{OUT}/{name}_n.webp', quality=80, method=6)
    meta[name] = {'size': round(float(S), 2), 'views': views}; print(name, meta[name], [os.path.getsize(f'{OUT}/{name}{s}.webp') // 1024 for s in ('', '_n')], 'KB')
f = f'{OUT}/plantas.json'; old = json.load(open(f)) if os.path.exists(f) else {}; old.update(meta); json.dump(old, open(f, 'w'))
