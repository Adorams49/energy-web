"""Vegetación: fotografía cada planta desde cuatro ángulos y guarda color+silueta y relieve, para dibujarla luego como lámina iluminada.
Uso: python trees.py <carpeta ph de Poly Haven (CC0)> <carpeta de salida> [planta …]"""
import bpy, sys, os, math, random, json
import numpy as np, OpenEXR; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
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
def own(n):
    import especies, lib
    for k, (c, r, m) in lib.MATS.items(): q = bpy.data.materials.new(k); q.use_nodes = True; q.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (*c, 1)
    especies.full(n) if n else especies.tiles()
def load(n):
    bpy.ops.import_scene.gltf(filepath=f'{SRC}/{n}/{n}.gltf')
PLANTS = {'jacaranda': (lambda: load('jacaranda_tree'), 1024, 4), 'arbol': (lambda: load('island_tree_02'), 1024, 4), 'mango': (lambda: own('mango'), 768, 4), 'laurel': (lambda: own('laurel'), 768, 4), 'guanacaste': (lambda: own('guanacaste'), 768, 4), 'ocote': (lambda: own('ocote'), 768, 4), 'follaje': (lambda: own(None), 768, 4), 'arbusto': (lambda: load('shrub_02'), 512, 4), 'zacate': (lambda: load('grass_medium_01'), 512, 1)}
meta = {}
for name, (make, res, views) in PLANTS.items():
    if ONLY and name not in ONLY: continue
    sc = fresh(); make(); ms = [o for o in bpy.data.objects if o.type == 'MESH']; print(name, [(o.name, len(o.data.polygons), tuple(round(v, 1) for v in o.dimensions)) for o in ms][:12])
    if name in ('arbusto', 'zacate'):                               # paquetes con varias piezas en fila: se queda la más grande
        ms.sort(key=lambda o: -len(o.data.polygons) if name == 'zacate' else -o.dimensions.z * max(o.dimensions.x, o.dimensions.y)); [bpy.data.objects.remove(o) for o in ms[1:]]; ms = ms[:1]
    tile = name == 'follaje'; bpy.context.view_layer.update(); P = np.concatenate([np.array([tuple(o.matrix_world @ Vector(c)) for c in o.bound_box]) for o in ms]); lo, hi = P.min(0), P.max(0); c = (lo + hi) / 2; rad = max(np.hypot(hi[0] - lo[0], hi[1] - lo[1]) * .5 * (.8 if views > 1 else .72), .01); h = hi[2] - lo[2]
    W, H = 2 * rad, h * 1.02; S = max(W, H); cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = S; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; sc.render.resolution_x = sc.render.resolution_y = res; tiles = []
    if tile: rad, h, c, lo = .5, .98, np.zeros(3), np.array([-.5, -.5, -.5]); S = cam.ortho_scale = 1.0
    for k in range(views):
        if tile: [setattr(o, 'hide_render', i != k) for i, o in enumerate(ms)]
        yaw, el = (0, math.radians(89.9)) if tile else (k * math.pi / 2, math.radians(7)); f = Vector((math.cos(yaw) * math.cos(el), math.sin(yaw) * math.cos(el), math.sin(el))); cam.clip_end = 500; co.location = Vector((c[0], c[1], 0 if tile else lo[2] + S / 2 * .995)) + f * 120; co.rotation_euler = (-f).to_track_quat('-Z', 'Y').to_euler(); bpy.context.view_layer.update()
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
