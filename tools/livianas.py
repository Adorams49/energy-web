"""Dos juegos de texturas a partir de las originales: `assets/3d/tex` (tarjeta dedicada) y `assets/3d/m` (gráfica integrada y celular).
Uso: python livianas.py <carpeta con las originales: *.webp de plantas y tex/*.webp>"""
import sys, os, glob
from multiprocessing import Pool
from PIL import Image
SRC, OUT = sys.argv[1] if len(sys.argv) > 1 else '', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', '3d')

def job(a):
    src, dst, size, q = a; im = Image.open(src); s = min(size, im.width)
    if s != im.width: im = im.resize((s, s), Image.LANCZOS)
    im.save(dst, quality=q, method=5); return os.path.dirname(dst)[-3:], os.path.getsize(dst)

if __name__ == '__main__':
    for d in ('tex', 'm'): os.makedirs(f'{OUT}/{d}', exist_ok=True)
    jobs = []; unused = {'monte_n.webp', *(f'{k}_a.webp' for k in ('zacate', 'monte', 'tierra', 'grava'))}      # la página no las pide
    for f in glob.glob(f'{SRC}/tex/*.webp'):
        n = os.path.basename(f); k = n[-6]
        if n in unused: continue
        if n == 'ruido.webp': full = lite = (512, 85)
        else: full, lite = {'d': ((1024, 66), (512, 72)), 'n': ((768, 70), (512, 62)), 'a': ((512, 66), (256, 66))}[k]
        jobs += [(f, f'{OUT}/tex/{n}', *full), (f, f'{OUT}/m/{n}', *lite)]
    for f in glob.glob(f'{SRC}/*.webp'):
        n = os.path.basename(f); nor = n.endswith('_n.webp')
        if n.startswith('zacate'): continue
        jobs += [(f, f'{OUT}/tex/p_{n}', *((1024, 74) if nor else (2048, 72))), (f, f'{OUT}/m/p_{n}', *((512, 72) if nor else (1024, 74)))]
    with Pool(max(2, (os.cpu_count() or 4) // 2)) as p: r = p.map(job, jobs, 1)
    for d in ('tex', r'/m'): print(d, sum(b for k, b in r if k.endswith(d)) // 1024, 'KB')
