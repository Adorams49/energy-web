"""Árboles propios: mango, guanacaste, laurel y ocote. Las ramas crecen buscando la luz (colonización del espacio) y
el follaje son racimos de hojas. De cada especie sale un modelo liviano para ver de cerca (`build`, entra en kit.glb)
y uno con todas sus hojas (`full`) que trees.py fotografía para los que están lejos."""
import math
import numpy as np
from lib import *

#            semilla, alto del tronco, radio del tronco, racimos, tamaño, tipo de racimo, color del tronco
SPEC = {'mango': (5, 2.3, .30, 620, 1.35, 0), 'laurel': (8, 3.6, .24, 430, 1.25, 1), 'guanacaste': (13, 3.4, .42, 680, 1.55, 2), 'ocote': (21, 16.2, .25, 430, 1.35, 3)}

def crown(name, r):
    """puntos de luz que definen la forma de la copa"""
    n = 1500; d = r.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); k = r.random((n, 1)) ** .28
    if name == 'mango': p = d * k * (4.7, 4.5, 3.9) + (0, 0, 6.0)
    elif name == 'laurel': p = d * k * (2.7, 2.5, 5.2) + (.2, 0, 8.9)
    elif name == 'guanacaste': d[:, 2] = np.abs(d[:, 2]) * 1.0 - .12; p = d * k * (8.4, 7.8, 3.6) + (.4, 0, 7.4)
    else:
        c = np.array([(math.cos(a) * q, math.sin(a) * q, z) for a, q, z in ((i * 2.4 + r.random(), (3.3 * (1 - max(0, (z0 - 6) / 13) ** 1.7) + .4) * r.uniform(.55, 1), z0) for i, z0 in enumerate(np.linspace(5.4, 17.8, 46)))]); p = c[r.integers(0, len(c), n)] + d * k * (.95, .95, .55)
    lump = np.sin(p[:, 0] * 1.5 + r.random() * 6) * np.sin(p[:, 1] * 1.4 + 1) * np.sin(p[:, 2] * 1.7); return p[lump > (-.42 if name != 'ocote' else -2)]

def grow(name):
    seed, top, girth, K, size, kind = SPEC[name]; r = np.random.default_rng(seed); A = crown(name, r); step, kill = .4, .8
    pos = [np.array([.12 * math.sin(i * .5) * i * step / 6, .1 * math.sin(i * .37 + 1) * i * step / 6, i * step]) for i in range(int(top / step) + 1)]; par = [-1] + list(range(len(pos) - 1))
    for _ in range(90):
        N = np.array(pos); d2 = ((A[:, None] - N[None]) ** 2).sum(-1); near = d2.argmin(1); dist = np.sqrt(d2.min(1)); A, near = A[dist > kill], near[dist > kill]
        if len(A) < 8: break
        made = 0
        for k in np.unique(near):
            v = A[near == k] - N[k]; v = (v / np.linalg.norm(v, axis=1, keepdims=True)).mean(0) + r.normal(size=3) * .12 + (0, 0, .05); q = N[k] + v / max(np.linalg.norm(v), 1e-6) * step
            if ((N - q) ** 2).sum(-1).min() > (step * .45) ** 2: pos.append(q); par.append(int(k)); made += 1
        if not made: break
    N, n = np.array(pos), len(pos); kids = [[] for _ in range(n)]; [kids[p].append(i) for i, p in enumerate(par) if p >= 0]; tips = np.zeros(n)
    for i in range(n - 1, -1, -1): tips[i] += not kids[i]; tips[par[i]] += tips[i] if par[i] >= 0 else 0
    rad = .011 * tips ** (math.log(girth / .011) / math.log(tips[0])); rad[:4] *= (1.5, 1.22, 1.08, 1.02)
    thin = [i for i in range(n) if rad[i] < .045 and N[i][2] > top * (.9 if name != 'ocote' else .3)]; thin.sort(key=lambda i: (len(kids[i]) > 0) + r.random() * .9); pick = []
    for gap in (.62, .48, .36, .22, 0):                               # reparte los racimos parejo por toda la copa
        for i in thin:
            if len(pick) >= K: break
            if i not in pick and (not pick or ((N[pick] - N[i]) ** 2).sum(-1).min() >= gap ** 2): pick.append(i)
    C = N[pick] + r.normal(size=(len(pick), 3)) * .16; c = np.array([C[:, 0].mean(), C[:, 1].mean(), C[:, 2].min() * .55 + C[:, 2].mean() * .45]); ext = np.abs(C - c).max(0); out = (C - c) / ext; far = np.linalg.norm(out, axis=1)
    if name == 'ocote': out[:, 2] = .35; far = np.hypot(C[:, 0], C[:, 1]) / (3.2 * np.clip(1.25 - (C[:, 2] - 5) / 14, .2, 1))
    ao = np.clip(.30 + .78 * np.clip(far, 0, 1) ** 1.6 * (.62 + .38 * (C[:, 2] - C[:, 2].min()) / np.ptp(C[:, 2])), .28, 1); out /= np.linalg.norm(out, axis=1, keepdims=True)
    return N, par, kids, rad, C, out, ao, size, kind, r

def limbs(N, kids, rad, rmin):
    """cadenas de nodos de la misma rama"""
    S = [(None, 0)]
    while S:
        a, i = S.pop(); ch = ([a] if a is not None else []) + [i]
        while kids[i]:
            k = sorted(kids[i], key=lambda q: -rad[q]); S += [(i, q) for q in k[1:] if rad[q] >= rmin]; i = k[0]
            if rad[i] < rmin: break
            ch.append(i)
        if len(ch) > 1: yield ch
def tube(m, P, R, n, mat='corteza'):
    bm = bmesh.new(); uv = bm.loops.layers.uv.new('uv'); rings, up, L = [], None, [0]
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); up = d.orthogonal().normalized() if up is None else (up - d * up.dot(d)).normalized(); s = d.cross(up); L.append(L[-1] + (P[i + 1] - p).length if i + 1 < len(P) else L[-1]); rings.append([bm.verts.new(p + (up * math.cos(a / n * 6.28318) + s * math.sin(a / n * 6.28318)) * R[i]) for a in range(n)])
    for i, (A, B) in enumerate(zip(rings, rings[1:])):
        w = max(1, round(R[i] * 6.28 / .7))
        for a in range(n):
            f = bm.faces.new((A[a], A[(a + 1) % n], B[(a + 1) % n], B[a])); f.smooth = True
            for l, u in zip(f.loops, ((a, i), (a + 1, i), (a + 1, i + 1), (a, i + 1))): l[uv].uv = (u[0] / n * w, L[u[1]] / 1.1)
    m.take(bm, mat, keepuv=True)
def wood(m, T, rmin, fine):
    N, par, kids, rad = T[:4]
    for ch in limbs(N, kids, rad, rmin):
        r0 = rad[ch[1]]; k = 1 if fine else (2 if r0 > .06 else 3); ids = ch[:-1:k] + [ch[-1]]; R = [min(rad[i], r0 * 1.25) if j == 0 and ch[0] else rad[i] for j, i in enumerate(ids)]; tube(m, [V(N[i]) for i in ids], R, (12 if fine else 8) if r0 > .14 else 6 if r0 > .06 else 4 if r0 > .03 or fine else 3)
def frame(n, spin):
    n = V(n).normalized(); a = n.cross(V((0, 0, 1))); a = a.normalized() if a.length > .05 else V((1, 0, 0)); b = n.cross(a); return (a * math.cos(spin) + b * math.sin(spin)), (b * math.cos(spin) - a * math.sin(spin)), n

def low(name):
    T = grow(name); m = Model('arbol_' + name); wood(m, T, .024, False); m.tint = (1, 1, 0, 1); wn = sum(len(f.verts) for f in m.bm.faces); C, out, ao, size, kind, r = T[4:]; nor = {}
    bm = bmesh.new(); uv = bm.loops.layers.uv.new('uv'); u0, v0 = kind % 2 * .5, .5 - kind // 2 * .5; first = len(m.bm.faces)
    for c, o, a in zip(C, out, ao):
        x, y, n = frame(o * .7 + r.normal(size=3) * .55 + (0, 0, .25), r.uniform(-.5, .5) + math.pi); s = size * r.uniform(.82, 1.18) / 2; t = r.uniform(1.05, 1.5); y2 = (y * math.cos(t) + n * math.sin(t)); m.tint = (float(a), float(r.random()), 0, 1)
        for p, q in ((x, y), (x, y2)):
            b = bmesh.new(); w = b.loops.layers.uv.new('uv'); f = b.faces.new([b.verts.new(V(c) + p * i * s + q * j * s) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
            for l, (i, j) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): l[w].uv = (u0 + .005 + i * .49, v0 + .005 + j * .49)
            m.take(b, 'follaje', keepuv=True)
    bm.free(); m.tint = (1, 1, 1, 1); ob = m.done(); me = ob.data; k = m.mats.index('follaje'); ctr = V(C.mean(0)); ctr.z = float(C[:, 2].min() * .4 + C[:, 2].mean() * .6); N = [l.normal.copy() for l in me.loops]
    for p in me.polygons:                                             # las hojas se iluminan como una copa redonda, no como tarjetas
        if p.material_index == k:
            for i in p.loop_indices: d = me.vertices[me.loops[i].vertex_index].co - ctr; d.z *= 1.25 if name != 'ocote' else .15; N[i] = (d.normalized() * .8 + V((0, 0, .35))).normalized()
    me.normals_split_custom_set(N); return ob

def cluster(kind, r):
    """racimo con hojas de verdad, en un cuadro de lado 1, mirando hacia +z"""
    vs, fs, cs = [], [], []
    def leaf(p, d, up, L, w, c):
        s = d.cross(up).normalized(); i = len(vs); f = up * L * .10
        for a, b in ((0, 0), (.22, .72), (.5, 1), (.8, .62), (1, 0), (.8, -.62), (.5, -1), (.22, -.72)): vs.append(p + d * L * a + s * w * b + f * abs(b) - up * L * .16 * a * a)
        k = len(vs); vs.extend((p + d * L * .5 - up * L * .04,)); [fs.append((k, i + j, i + (j + 1) % 8)) for j in range(8)]; g = r.uniform(.72, 1.25); cs.extend([(c[0] * g, c[1] * g, c[2] * g, 1)] * 9)
    def stick(a, b, w):
        s = (b - a).cross(V((0, 0, 1))).normalized() * w; i = len(vs); vs.extend((a - s, a + s, b + s * .5, b - s * .5)); fs.append((i, i + 1, i + 2, i + 3)); cs.extend([(.13, .09, .05, 1)] * 4)
    if kind < 2:
        col = ((.050, .115, .022), (.085, .165, .030))[kind]
        for b in range(7):
            a = b * 6.283 / 7 + r.uniform(-.3, .3); d = V((math.cos(a), math.sin(a), r.uniform(-.2, .35))).normalized(); L = r.uniform(.24, .37); stick(V((0, 0, 0)), d * L, .006)
            for j in range(13 if kind == 0 else 15): t = .22 + .78 * j / 13; e = (d * .5 + V(r.normal(size=3)) * .55 + V((0, 0, .15))).normalized(); leaf(d * L * min(t, 1), e, V((r.normal() * .35, r.normal() * .35, 1)).normalized(), r.uniform(.12, .19) if kind == 0 else r.uniform(.09, .15), .024 if kind == 0 else .03, col if r.random() > .12 else (.13, .16, .03))
    elif kind == 2:
        for b in range(12):
            a = b * 6.283 / 12 + r.uniform(-.25, .25); d = V((math.cos(a), math.sin(a), r.uniform(-.1, .5))).normalized(); L = r.uniform(.3, .46); s = d.cross(V((0, 0, 1))).normalized(); stick(V((0, 0, 0)), d * L, .004)
            for j in range(15):
                for q in (-1, 1): leaf(d * L * (.18 + .82 * j / 15), (s * q + d * .55 + V((0, 0, r.uniform(-.15, .2)))).normalized(), V((0, 0, 1)), .085 * math.sin(math.pi * (.22 + .7 * j / 15)) + .015, .013, (.075, .150, .030))
    else:
        for b in range(9):
            a = b * 2.4; q = 0 if b == 0 else r.uniform(.14, .3); c = V((math.cos(a) * q, math.sin(a) * q, r.uniform(-.1, .1))); stick(V((0, 0, -.1)), c, .008)
            for j in range(95): e = V(r.normal(size=3)) + V((math.cos(a) * .5 * (b > 0), math.sin(a) * .5 * (b > 0), .7)); e.normalize(); leaf(c, e, e.orthogonal(), r.uniform(.15, .22), .0032, (.060, .115, .038))
    return vs, fs, cs

def leafmat():
    m = bpy.data.materials.new('hojas'); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; c = t.nodes.new('ShaderNodeVertexColor'); c.layer_name = 'c'; t.links.new(c.outputs[0], b.inputs[0]); return m
def mesh(name, vs, fs, cs, mat):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in vs], [], fs); ca = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', np.array(cs, 'f').ravel()); me.materials.append(mat); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
def full(name):
    T = grow(name); C, out, ao, size, kind, r = T[4:]; mat = leafmat(); bark = bpy.data.materials.new('corteza'); bark.use_nodes = True; bark.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.13, .095, .065, 1) if name != 'ocote' else (.17, .085, .05, 1)
    m = Model(name); wood(m, T, .012, True); m.done(); vs, fs, cs = [], [], []; pool = [cluster(kind, r) for _ in range(6)]
    for c, o, a in zip(C, out, ao):
        x, y, n = frame(o * .7 + r.normal(size=3) * .45 + (0, 0, .25), r.uniform(0, 6.28)); s = size * r.uniform(.85, 1.2) * 1.05; v, f, q = pool[r.integers(0, 6)]; k = len(vs); g = r.uniform(.85, 1.15); vs += [V(c) + (x * p.x + y * p.y + n * p.z) * s for p in v]; fs += [tuple(k + i for i in t) for t in f]; cs += [(p[0] * g, p[1] * g, p[2] * g, 1) for p in q]
    mesh('copa', vs, fs, cs, mat)
def tiles():
    """los cuatro racimos, para la textura del follaje de cerca"""
    mat = leafmat(); r = np.random.default_rng(3); return [mesh(f'racimo{k}', *cluster(k, r), mat) for k in range(4)]
def build(): [low(n) for n in SPEC]
