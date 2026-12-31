"""Texturas del recorrido: convierte a WebP las de Poly Haven (CC0) y genera las que faltan. Uso: python textures.py <carpeta tex> <salida>"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
S, O = sys.argv[1], sys.argv[2]; os.makedirs(O, exist_ok=True)
T = {'zacate': ('leafy_grass', 1024), 'monte': ('aerial_grass_rock', 1024), 'tierra': ('red_laterite_soil_stones', 1024), 'grava': ('gravel_floor_02', 1024), 'asfalto': ('asphalt_02', 1024), 'concreto': ('concrete_floor_worn_001', 1024),
     'repello': ('painted_plaster_wall', 1024), 'zinc': ('corrugated_iron_03', 512), 'teja': ('clay_roof_tiles_02', 1024), 'bloque': ('concrete_block_wall', 512), 'madera': ('rough_wood', 512), 'acera': ('concrete_pavement_02', 512)}
for k, (n, z) in T.items():
    for s, q in (('d', 80), ('n', 82), ('a', 72)):
        f = f'{S}/{n}_{s}.jpg'
        if os.path.exists(f): Image.open(f).convert('RGB').resize((z, z), Image.LANCZOS).save(f'{O}/{k}_{s}.webp', quality=q, method=6)
        else: print('falta', f)
def fbm(n, seed, base=4, oct=6, gain=.55):
    r = np.random.default_rng(seed); out = np.zeros((n, n)); a = 1
    for o in range(oct):
        c = min(base * 2 ** o, n); g = r.random((c, c)); g = np.pad(g, ((0, 1), (0, 1)), 'wrap'); y = np.linspace(0, c, n, endpoint=False); i = y.astype(int); f = y - i; f = f * f * (3 - 2 * f); A = g[i][:, i] * (1 - f) + g[i][:, i + 1] * f; B = g[i + 1][:, i] * (1 - f) + g[i + 1][:, i + 1] * f; out += a * (A * (1 - f[:, None]) + B * f[:, None]); a *= gain
    return (out - out.min()) / (out.max() - out.min())
def normal(h, k): gy, gx = np.roll(h, -1, 0) - np.roll(h, 1, 0), np.roll(h, -1, 1) - np.roll(h, 1, 1); v = np.dstack([-gx * k, gy * k, np.ones_like(h)]); return (v / np.linalg.norm(v, axis=2, keepdims=True) * .5 + .5)
sv = lambda a, n, q=82: Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1')).save(f'{O}/{n}.webp', quality=q, method=6)
n = 512; g, fine = fbm(n, 1), fbm(n, 2, 32, 4); rough = .5 + .5 * (g * .7 + fine * .3 - .5)                      # pintura: suciedad suave y cáscara de naranja
sv(np.dstack([np.full((n, n), 1.), np.clip(rough + .12, 0, 1), np.full((n, n), 1.)]), 'pintura_a'); sv(normal(fine, .9), 'pintura_n')
r = np.random.default_rng(3); P = r.random((260, 2)) * n; yy, xx = np.mgrid[:n, :n]; best = np.full((n, n), 1e9); ids = np.zeros((n, n), int)   # galvanizado: cristales de zinc
for i, (a, b) in enumerate(P):
    d = np.minimum(abs(xx - a), n - abs(xx - a)) ** 2 + np.minimum(abs(yy - b), n - abs(yy - b)) ** 2 * (1 + .8 * (i % 3)); m = d < best; best[m] = d[m]; ids[m] = i
sp = r.random(260)[ids]; sv(np.dstack([.86 + .06 * sp - .06 * g] * 3), 'acero_d'); sv(np.dstack([np.full((n, n), 1.), .42 + .1 * sp + .2 * g, np.full((n, n), 1.)]), 'acero_a')
c = np.dstack([fbm(n, s, 4, 7) for s in (5, 6, 7)]); sv(c, 'ruido', 90)
print(sum(os.path.getsize(f'{O}/{f}') for f in os.listdir(O)) // 1024, 'KB')
