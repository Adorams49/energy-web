"""Casas y edificios de colonia hondureña: repello pintado, lámina o teja, balcones de hierro, tinaco, aire acondicionado y muro con verja.
Frente hacia -y, suelo en z = 0. El rojo del color de vértice de cada ventana decide cuándo se enciende."""
import math, random
from lib import *
R = random.Random(11)

def pane(m, x, z, w, h, y):
    m.tint = (R.random(), R.random(), 0, 1); m.quad((x - w / 2, y, z), (x + w / 2, y, z), (x + w / 2, y, z + h), (x - w / 2, y, z + h), 'ventana', [(0, 0), (1, 0), (1, 1), (0, 1)]); m.tint = (1, 1, 1, 1)
def window(m, x, z, w=1.3, h=1.15, grille=True, sill=True, frame='blanco', leaves=2):
    """ventana sobre la cara y = 0 del plano local (frente hacia -y)"""
    pane(m, x, z, w, h, -.014); t = .055
    for s in (-1, 1): m.box((x + s * w / 2, .0, z + h / 2), (t, .12, h + t), frame, .006); m.box((x, .0, z + (h if s > 0 else 0)), (w + t, .12, t), frame, .006)
    for i in range(1, leaves): m.box((x - w / 2 + i * w / leaves, -.02, z + h / 2), (.045, .05, h), frame, .005)
    if sill: m.box((x, -.05, z - .06), (w + .26, .2, .07), 'concreto', .012)
    m.box((x, -.03, z + h + .1), (w + .26, .12, .1), 'blanco', .012)
    if grille:
        for i in range(int(w / .13) + 1): q = x - w / 2 + i * w / int(w / .13); m.bar((q, -.1, z - .02), (q, -.1, z + h + .02), .013, .013, 'negro', bevel=0)
        for q in (z + .06, z + h * .5, z + h - .06): m.bar((x - w / 2 - .02, -.1, q), (x + w / 2 + .02, -.1, q), .022, .012, 'negro', bevel=0)
def door(m, x, w=.95, h=2.1, mat='madera'):
    m.box((x, .02, h / 2), (w, .06, h), mat, .008); [m.box((x + s * w * .23, -.015, h * q), (w * .34, .02, h * .34), mat, .012) for s in (-1, 1) for q in (.27, .72)]
    for s in (-1, 1): m.box((x + s * (w / 2 + .05), -.005, h / 2), (.1, .13, h), 'blanco', .008)
    m.box((x, -.005, h + .05), (w + .2, .13, .1), 'blanco', .008); m.cyl((x + w * .38, -.03, 1.0), (x + w * .38, -.09, 1.0), .022, 'cromo', n=10); m.box((x, -.25, .06), (w + .5, .55, .12), 'concreto', .02); m.box((x + w / 2 + .3, -.05, 2.0), (.1, .1, .18), 'negro', .02); m.box((x + w / 2 + .3, -.07, 1.98), (.06, .08, .11), 'luz', .02)
def sides(m, w, d):
    """las cuatro fachadas como planos locales"""
    M = Matrix.Translation; r = lambda a: Matrix.Rotation(math.radians(a), 4, 'Z')
    return {'f': (M((0, -d / 2, 0)), w), 'b': (M((0, d / 2, 0)) @ r(180), w), 'r': (M((w / 2, 0, 0)) @ r(90), d), 'l': (M((-w / 2, 0, 0)) @ r(-90), d)}
def slab(m, a, b, c, d, t, mat, L, S):
    """agua de techo con espesor; UV en metros a lo largo de la pendiente"""
    a, b, c, d = map(V, (a, b, c, d)); n = (b - a).cross(d - a).normalized() * t; m.quad(a + n, b + n, c + n, d + n, mat, [(0, 0), (L, 0), (L, S), (0, S)] if (c - d).length > .1 else [(0, 0), (L, 0), (L / 2, S), (L / 2, S)]); m.quad(d, c, b, a, 'blanco')
    for p, q in ((a, b), (b, c), (c, d), (d, a)):
        if (p - q).length > .05: m.quad(p, q, q + n, p + n, 'blanco')
def gable(m, w, d, z, rise, mat, o=.55, t=.07):
    W, D = w / 2 + o, d / 2 + o; h = rise * (D / (d / 2)); z0 = z - (h - rise); S = math.hypot(D, h); slab(m, (-W, -D, z0), (W, -D, z0), (W, 0, z0 + h), (-W, 0, z0 + h), t, mat, 2 * W, S); slab(m, (W, D, z0), (-W, D, z0), (-W, 0, z0 + h), (W, 0, z0 + h), t, mat, 2 * W, S)
    for s in (-1, 1):
        x = s * w / 2; bm = bmesh.new(); vs = [bm.verts.new(p) for p in ((x, -d / 2, z - .02), (x, d / 2, z - .02), (x, 0, z + rise))]; bm.faces.new(vs if s > 0 else vs[::-1]); m.take(bm, 'repello'); [m.bar((s * W, q * D, z0 + .03), (s * W, 0, z0 + h + .03), .05, .16, 'blanco', math.pi / 2 if 0 else 0) for q in (-1, 1)]
        m.lathe([(.0, 0), (.24, 0), (.24, .03), (.2, .04), (0, .04)], 'blanco', (x + s * .0, 0, z + rise * .5), (s, 0, 0), 20)
    m.cyl((-W, 0, z0 + h + t), (W, 0, z0 + h + t), .085, mat, n=10)
    for s in (-1, 1): m.box((0, s * (D + .055), z0 + .02), (2 * W, .11, .11), 'blanco', .02); m.cyl((W - .7, s * (D + .05), z0), (W - .7, s * (d / 2 + .06), z0 - .5), .035, 'blanco', n=8); m.cyl((W - .7, s * (d / 2 + .06), z0 - .5), (W - .7, s * (d / 2 + .06), .1), .035, 'blanco', n=8)
def hip(m, w, d, z, rise, mat, o=.6, t=.07):
    W, D = w / 2 + o, d / 2 + o; k = max(0, W - D); h = rise; S = math.hypot(D, h); slab(m, (-W, -D, z), (W, -D, z), (k, 0, z + h), (-k, 0, z + h), t, mat, 2 * W, S); slab(m, (W, D, z), (-W, D, z), (-k, 0, z + h), (k, 0, z + h), t, mat, 2 * W, S)
    for s in (-1, 1): slab(m, (s * W, -s * D, z), (s * W, s * D, z), (s * k, 0.0005, z + h), (s * k, -.0005, z + h), t, mat, 2 * D, S); [m.cyl((s * W, q * D, z + t), (s * k, 0, z + h + t), .075, mat, n=8) for q in (-1, 1)]
    if k > .1: m.cyl((-k, 0, z + h + t), (k, 0, z + h + t), .085, mat, n=8)
    for s in (-1, 1): m.box((0, s * D, z + .0), (2 * W + .1, .1, .14), 'blanco', .02); m.box((s * W, 0, z), (.1, 2 * D, .14), 'blanco', .02)
def tank(m, x, y, z, s=1): m.lathe([(0, 0), (.5, 0)] + [(.5 + .02 * (i % 2), .05 + i * .1) for i in range(10)] + [(.46, 1.06), (.3, 1.2), (.22, 1.22), (.22, 1.3), (0, 1.32)], 'plastico', (x, y, z), n=22); [m.on(x + a * .32, y + b * .32, z - .5 * s, .09, .09, .5 * s, 'concreto') for a in (-1, 1) for b in (-1, 1)]; m.tube([(x + .5, y, z + .1), (x + .7, y, z + .1), (x + .7, y, z - .5)], .02, 'blanco', 6)
def ac(m, x, z): m.box((x, -.24, z), (.82, .32, .56), 'blanco', .02); m.lathe([(.21, 0), (.23, .012), (.21, .024), (.19, .012), (.21, 0)], 'negro', (x - .12, -.41, z), (0, -1, 0), 20); [m.box((x - .12, -.41, z - .16 + i * .08), (.38, .01, .012), 'negro', 0) for i in range(5)]; [m.box((x + s * .3, -.2, z - .31), (.04, .4, .05), 'acero', .004) for s in (-1, 1)]; m.tube([(x + .41, -.2, z), (x + .52, -.1, z - .1), (x + .52, -.03, z + .7)], .022, 'blanco', 6)
def fence(m, w, d, y0, gate=None, h=1.05, bars=True):
    """muro bajo con verja y portón"""
    y = -d / 2 - y0; W = w / 2 + 1.1; gx, gw = gate or (99, 0)
    def run(a, b, along='x', c=0):
        L = b - a; n = max(1, round(L / 2.6)); f = lambda p, q: (p, c + q) if along == 'x' else (c + q, p); dim = lambda l, t: (l, t) if along == 'x' else (t, l)
        X, Yy = f((a + b) / 2, 0); m.on(X, Yy, -.1, *dim(L, .15), h * .62 + .1, 'repello', .01); m.on(X, Yy, h * .62, *dim(L, .2), .05, 'blanco', .01)
        for i in range(n + 1): X, Yy = f(a + i * L / n, 0); m.on(X, Yy, -.1, .24, .24, h * 1.75 + .1, 'repello', .012); m.on(X, Yy, h * 1.75, .32, .32, .07, 'blanco', .015)
        if bars:
            for i in range(int(L / .15)): X, Yy = f(a + .1 + i * .15, 0); m.bar((X, Yy, h * .66), (X, Yy, h * 1.62), .016, .016, 'negro', bevel=0); m.cyl((X, Yy, h * 1.62), (X, Yy, h * 1.72), .016, 'negro', 0, 5)
            for q in (.75, 1.52): p, r = f(a, 0), f(b, 0); m.bar((*p, h * q), (*r, h * q), .035, .016, 'negro', bevel=0)
    if gate:
        run(-W, gx - gw / 2, c=y); run(gx + gw / 2, W, c=y)
        for i in range(int(gw / .13) + 1): X = gx - gw / 2 + .1 + i * (gw - .2) / int(gw / .13); m.bar((X, y, .1), (X, y, 1.75), .018, .018, 'negro', bevel=0)
        for q in (.12, .9, 1.7): m.bar((gx - gw / 2, y, q), (gx + gw / 2, y, q), .045, .03, 'negro', bevel=0)
        m.box((gx, y, .5), (gw - .1, .012, .75), 'negro', 0)
    else: run(-W, W, c=y)
    run(y, d / 2 + 1, 'y', -W); run(y, d / 2 + 1, 'y', W); m.on(gx if gate else 0, (y - d / 2) / 2, -.06, gw or 1.2, y0, .1, 'concreto', .01)

def house_a():
    m = Model('casa_a'); w, d, h = 9.4, 7.6, 3.0; m.on(0, 0, -.2, w + .3, d + .3, .32, 'concreto', .02); m.on(0, 0, .1, w, d, h, 'repello', .015); m.on(0, 0, .1, w + .03, d + .03, .45, 'blanco', .01); S = sides(m, w, d); gable(m, w, d, h + .1, 1.75, 'zinc')
    m.at = S['f'][0]; window(m, -3.1, 1.05, 1.6, 1.25); door(m, -.9); window(m, 1.7, 1.05, 1.5, 1.25)
    m.on(-.9, -1.2, 0, 3.0, 2.3, .14, 'concreto', .02); [m.on(-.9 + s * 1.3, -2.1, .1, .22, .22, 2.4, 'blanco', .02) for s in (-1, 1)]; [m.on(-.9 + s * 1.3, -2.1, .1, .34, .34, .22, 'blanco', .02) for s in (-1, 1)]; slab(m, (-2.6, -2.55, 2.5), (.8, -2.55, 2.5), (.8, .1, 2.95), (-2.6, .1, 2.95), .06, 'zinc', 3.4, 2.7)
    m.box((3.75, .0, 1.25), (1.5, .08, 2.4), 'acero', .01); m.at = S['b'][0]; window(m, -2, 1.05, 1.4, 1.1); window(m, 2, 1.05, 1.4, 1.1); ac(m, 0, 1.9); m.at = S['r'][0]; window(m, -1.6, 1.05, 1.3, 1.1); window(m, 1.7, 1.5, .7, .6, leaves=1); ac(m, .4, 2.0); m.at = S['l'][0]; window(m, 0, 1.05, 1.3, 1.1); m.at = Matrix()
    fence(m, w, d, 3.6, (3.4, 3.1)); tank(m, -3.6, 5.0, 1.9, 3.6); m.lathe([(0, 0), (.16, .02), (.3, .08), (.32, .1), (.3, .09), (0, .02)], 'blanco', (3.2, -2.2, 4.35), (.3, -.6, .5), 22); m.cyl((3.2, -2.2, 3.7), (3.2, -2.15, 4.35), .02, 'acero', n=6); return m.done()
def house_b():
    m = Model('casa_b'); w, d, h = 10.4, 8.2, 3.1; m.on(0, 0, -.2, w + .3, d + .3, .32, 'concreto', .02); m.on(0, 0, .1, w, d, h, 'repello', .015); m.on(-3.2, -d / 2 - .8, .1, 3.6, 1.8, h, 'repello', .015); m.on(0, 0, .1, w + .03, d + .03, .4, 'concreto', .01); hip(m, w, d, h + .1, 2.0, 'teja')
    m.at = Matrix.Translation((-3.2, -d / 2 - .55, 0)); hip(m, 3.6, 2.3, h + .08, 1.1, 'teja', .45); m.at = Matrix.Translation((-3.2, -d / 2 - 1.7, 0)); window(m, 0, .95, 2.1, 1.45, leaves=3); S = sides(m, w, d); m.at = S['f'][0]; door(m, .1, 1.05, 2.15); window(m, 2.9, .95, 2.0, 1.4, leaves=3)
    for i in range(4): x = -1.2 + i * 2.05; m.at = Matrix.Translation((x, -d / 2 - 1.75, 0)); m.lathe([(.17, .1), (.17, .25), (.12, .3), (.11, 2.7), (.16, 2.78), (.17, 2.95), (0, 2.95)], 'blanco', n=18)
    m.at = Matrix(); m.box((2.0, -d / 2 - 1.75, 3.05), (6.7, .24, .26), 'blanco', .02); m.on(1.9, -d / 2 - .95, 0, 6.8, 2.0, .14, 'concreto', .02); slab(m, (-1.4, -d / 2 - 2.3, 3.1), (5.5, -d / 2 - 2.3, 3.1), (5.5, -d / 2 + .3, 3.7), (-1.4, -d / 2 + .3, 3.7), .06, 'teja', 6.9, 2.7)
    m.at = S['r'][0]; window(m, -1.9, 1, 1.4, 1.2); window(m, 1.8, 1, 1.4, 1.2); ac(m, 0, 2.2); m.at = S['l'][0]; window(m, 0, 1, 1.5, 1.2); m.at = S['b'][0]; window(m, -2.4, 1, 1.4, 1.2); window(m, 2.4, 1, 1.4, 1.2); m.at = Matrix(); fence(m, w, d, 4.4, (3.6, 3.2)); return m.done()
def house_c():
    m = Model('casa_c'); w, d = 8.6, 8.4; m.on(0, 0, -.2, w + .3, d + .3, .32, 'concreto', .02); m.on(0, 0, .1, w, d, 3.0, 'repello', .015); m.on(.0, 0, 3.1, w + .3, d + .3, .24, 'blanco', .02); m.on(.7, .5, 3.34, w - 1.4, d - 1.0, 2.8, 'repello', .015); m.on(.7, .3, 6.14, w - .7, d + .1, .26, 'blanco', .02); m.on(.7, .3, 6.4, w - 1.1, d - .3, .03, 'concreto', 0)
    for s in (-1, 1): m.on(.7, .3 + s * (d + .0) / 2, 6.4, w - .7, .14, .5, 'repello', .01); m.on(.7 + s * (w - .8) / 2, .3, 6.4, .14, d, .5, 'repello', .01)
    S = sides(m, w, d); m.at = S['f'][0]; m.box((-2.2, .0, 1.35), (3.0, .1, 2.5), 'acero', .01); [m.box((-2.2, -.055, .28 + i * .235), (2.9, .025, .2), 'blanco', .008) for i in range(10)]; door(m, .9, 1.0, 2.15); window(m, 2.9, .9, 1.7, 1.5, leaves=2)
    m.at = Matrix.Translation((0, -d / 2 + 1.0, 3.34)); pane(m, -1.0, .1, 2.4, 2.2, -.012); [m.box((-1.0 + q, -.02, 1.2), (.06, .06, 2.25), 'negro', .005) for q in (-1.2, 0, 1.2)]; m.box((-1.0, -.02, 2.32), (2.46, .06, .06), 'negro', .005); window(m, 2.4, .9, 1.7, 1.3, False)
    m.at = Matrix.Translation((0, -d / 2 - .02, 3.34)); [m.bar((-w / 2 + .05 + i * .125, 0, 0), (-w / 2 + .05 + i * .125, 0, 1.0), .016, .016, 'negro', bevel=0) for i in range(69)]; m.box((0, 0, 1.02), (w + .1, .07, .05), 'negro', .01); m.box((0, 0, .08), (w, .03, .03), 'negro', 0); [m.box((s * w / 2, .5, 1.02), (.06, 1.0, .05), 'negro', .01) for s in (-1, 1)]; [m.bar((s * w / 2, .1 + i * .13, 0), (s * w / 2, .1 + i * .13, 1), .016, .016, 'negro', bevel=0) for i in range(7) for s in (-1, 1)]
    m.at = Matrix(); [m.lathe([(0, 0), (.17, 0), (.22, .34), (.19, .34), (.17, .28), (0, .28)], 'teja', (x, -d / 2 + .35, 3.34), n=16) for x in (1.0, 3.6)]
    for k, z in (('r', 1.0), ('l', 1.0), ('b', 1.0)): m.at = S[k][0]; window(m, -1.8, z, 1.3, 1.15); window(m, 1.8, z, 1.3, 1.15)
    m.at = Matrix.Translation((.7, .5, 0)) @ Matrix.Translation(((w - 1.4) / 2, 0, 3.34)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'); window(m, -1.5, .9, 1.3, 1.15, False); window(m, 1.6, .9, 1.3, 1.15, False); ac(m, .1, 1.6); m.at = Matrix.Translation((.7 - (w - 1.4) / 2, .5, 3.34)) @ Matrix.Rotation(-math.pi / 2, 4, 'Z'); window(m, 0, .9, 1.3, 1.15, False); m.at = Matrix.Translation((.7, .5 + (d - 1) / 2, 3.34)) @ Matrix.Rotation(math.pi, 4, 'Z'); window(m, -1.6, .9, 1.3, 1.15, False); window(m, 1.6, .9, 1.3, 1.15, False); m.at = Matrix()
    tank(m, 2.6, 2.6, 6.95); fence(m, w, d, 3.4, (-2.3, 3.2)); return m.done()
def house_d():
    m = Model('casa_d'); w, d, h = 7.6, 9.2, 2.9; m.on(0, 0, -.2, w + .3, d + .3, .32, 'concreto', .02); m.on(0, 0, .1, w, d, h, 'repello', .015); m.on(0, 0, .1, w + .03, d + .03, .42, 'azul', .01); m.at = Matrix.Rotation(math.pi / 2, 4, 'Z'); gable(m, d, w, h + .1, 1.7, 'teja'); m.at = Matrix(); S = sides(m, w, d)
    m.at = S['f'][0]; window(m, -2.1, 1.0, 1.5, 1.25); door(m, .3); window(m, 2.3, 1.0, 1.3, 1.25); slab(m, (-1.0, -1.5, 2.35), (1.6, -1.5, 2.35), (1.6, .05, 2.75), (-1.0, .05, 2.75), .05, 'zinc', 2.6, 1.6); [m.bar((s, -1.4, .1), (s, -1.4, 2.35), .07, .07, 'negro') for s in (-.9, 1.5)]
    for k in 'rlb': m.at = S[k][0]; window(m, -2.0, 1, 1.3, 1.15); window(m, 2.0, 1, 1.3, 1.15); (ac(m, .1, 2.0) if k != 'b' else None)
    m.at = Matrix(); fence(m, w, d, 3.2, (2.2, 2.8)); return m.done()
def block(name, w, d, floors, glass=False):
    """edificio con local comercial abajo, balcones y azotea con tinacos"""
    m = Model(name); fh = 3.15; H = 3.9 + floors * fh; m.on(0, 0, -.2, w + 1.2, d + 1.8, .32, 'concreto', .03); m.on(0, .4, .1, w - .6, d - 1.2, 3.8, 'repello', .02); m.on(0, 0, 3.9, w, d, H - 3.9, 'repello', .02)
    [m.on(-w / 2 + .3 + i * (w - .6) / 4, -d / 2 + .3, .1, .42, .42, 3.8, 'concreto', .02) for i in range(5)]; [m.on(0, 0, 3.9 + i * fh - .16, w + .12, d + .12, .3, 'blanco', .02) for i in range(floors + 1)]; S = sides(m, w, d); bay = (w - .8) / 4
    m.at = Matrix.Translation((0, -d / 2 + 1.0, 0))
    for i in range(4):
        x = -w / 2 + .4 + bay * (i + .5); pane(m, x, .55, bay - .7, 2.3, -.012); [m.box((x + s * (bay - .7) / 2, -.02, 1.55), (.07, .1, 2.9), 'negro', .006) for s in (-1, 0, 1)]; m.box((x, -.02, 2.9), (bay - .6, .1, .08), 'negro', .006); m.box((x, -.02, .5), (bay - .6, .1, .1), 'negro', .006); m.box((x, -.16, 3.35), (bay - .5, .2, .6), 'azul' if i % 2 else 'blanco', .02); m.box((x, -.27, 3.35), (bay - 1.4, .012, .24), 'cartel' if i % 2 else 'azul', 0); m.box((x, -.55, 3.02), (bay - .5, 1.1, .03), 'azul' if i % 2 == 0 else 'blanco', 0, (.28, 0, 0))
    for f in range(floors):
        z = 3.9 + f * fh; m.at = S['f'][0] @ Matrix.Translation((0, 0, z))
        for i in range(4):
            x = -w / 2 + .4 + bay * (i + .5)
            if glass: pane(m, x, .7, bay - .25, 1.75, -.012); [m.box((x - (bay - .25) / 2 + q * (bay - .25) / 3, -.03, 1.58), (.05, .08, 1.8), 'negro', .005) for q in range(4)]; [m.box((x, -.03, q), (bay - .2, .08, .05), 'negro', .005) for q in (.7, 2.45)]
            elif (i + f) % 2 == 0:
                pane(m, x, .2, 1.7, 2.15, -.012); [m.box((x + q, -.03, 1.27), (.06, .08, 2.2), 'blanco', .006) for q in (-.85, 0, .85)]; m.box((x, -.03, 2.38), (1.8, .08, .07), 'blanco', .006); m.box((x, -.62, .06), (bay - .5, 1.25, .16), 'blanco', .02); [m.bar((x - (bay - .6) / 2 + k * (bay - .6) / 20, -1.18, .14), (x - (bay - .6) / 2 + k * (bay - .6) / 20, -1.18, 1.1), .016, .016, 'negro', bevel=0) for k in range(21)]; m.box((x, -1.18, 1.12), (bay - .5, .06, .05), 'negro', .01); [m.box((x + s * (bay - .55) / 2, -.6, 1.12), (.05, 1.2, .05), 'negro', .01) for s in (-1, 1)]; [m.bar((x + s * (bay - .55) / 2, -.1 - k * .15, .14), (x + s * (bay - .55) / 2, -.1 - k * .15, 1.1), .014, .014, 'negro', bevel=0) for k in range(7) for s in (-1, 1)]
            else: window(m, x, .85, 1.6, 1.35, False); ac(m, x + .1, .35)
        for k in 'rlb':
            m.at = S[k][0] @ Matrix.Translation((0, 0, z)); L = S[k][1]; n = max(2, int(L / 3.4))
            for i in range(n): x = -L / 2 + L / n * (i + .5); window(m, x, .9, 1.4, 1.25, False); (ac(m, x + .1, .4) if R.random() > .55 else None)
    m.at = Matrix(); m.on(0, 0, H, w - .3, d - .3, .04, 'concreto', 0)
    for s in (-1, 1): m.on(0, s * (d / 2 - .06), H, w + .05, .16, .85, 'repello', .015); m.on(s * (w / 2 - .06), 0, H, .16, d, .85, 'repello', .015); m.on(0, s * (d / 2 - .06), H + .85, w + .16, .26, .07, 'blanco', .01); m.on(s * (w / 2 - .06), 0, H + .85, .26, d + .1, .07, 'blanco', .01)
    m.on(w * .26, d * .2, H, 3, 3.2, 2.5, 'repello', .02); m.on(w * .26, d * .2, H + 2.5, 3.4, 3.6, .16, 'blanco', .02); [tank(m, -w * .3 + i * 1.3, d * .22, H + .55) for i in range(3)]; [(m.on(-w * .2 + i * 1.5, -d * .2, H + .1, 1.1, .8, .8, 'blanco', .03), m.cyl((-w * .2 + i * 1.5, -d * .2, H + .9), (-w * .2 + i * 1.5, -d * .2, H + .93), .32, 'negro', n=18)) for i in range(3)]
    m.cyl((w * .26, d * .2, H + 2.6), (w * .26, d * .2, H + 5.4), .025, 'acero', n=6); return m.done()

def store():
    """pulpería: caseta de esquina con ventanilla, estantes, toldo y rótulo"""
    m = Model('pulperia'); w, d, h = 4.2, 3.0, 2.7; m.on(0, 0, -.1, w + .3, d + .3, .2, 'concreto', .02); m.on(0, d / 2 - .07, .1, w, .14, h, 'repello', .01); f = -d / 2 + .07
    for s in (-1, 1): m.on(s * (w / 2 - .07), 0, .1, .14, d, h, 'repello', .01); m.on(s * (w / 2 - .35), f, .1, .7, .14, h, 'repello', .01)
    m.on(0, f, .1, w, .14, .95, 'repello', .01); m.on(0, f, 2.35, w, .14, .45, 'repello', .01); m.box((0, f - .16, 1.09), (w - 1.2, .5, .06), 'madera', .012); slab(m, (-w / 2 - .5, -d / 2 - 1.5, 2.62), (w / 2 + .5, -d / 2 - 1.5, 2.62), (w / 2 + .5, d / 2 + .3, 3.15), (-w / 2 - .5, d / 2 + .3, 3.15), .05, 'zinc', w + 1, d + 1.9)
    for s in (-1, 1): m.cyl((s * (w / 2 + .3), -d / 2 - 1.35, 0), (s * (w / 2 + .3), -d / 2 - 1.35, 2.66), .035, 'acero', n=10)
    q = f - .075; m.box((0, q, 2.6), (2.9, .03, .42), 'azul', .006); m.quad((-1.4, q - .017, 2.42), (1.4, q - .017, 2.42), (1.4, q - .017, 2.78), (-1.4, q - .017, 2.78), 'rotulo', [(0, 0), (1, 0), (1, 1), (0, 1)])
    for k in range(4):                                              # estantes con mercadería
        z = .75 + k * .45; m.box((0, d / 2 - .32, z), (w - .5, .36, .03), 'madera', .004)
        x = -w / 2 + .4
        while x < w / 2 - .4:
            t = R.uniform(.07, .16); H = R.uniform(.12, .32); c = R.choice(('rojo', 'amarillo', 'azul', 'cartel', 'naranja', 'blanco'))
            (m.cyl((x, d / 2 - .36, z + .015), (x, d / 2 - .36, z + .015 + H), t * .45, c, n=10) if R.random() > .5 else m.box((x, d / 2 - .36, z + .015 + H / 2), (t * .9, .18, H), c, .006)); x += t + .03
    m.box((-1.1, f - .16, 1.24), (.3, .24, .24), 'cristal', .01); m.box((0, 0, 2.62), (1.1, .1, .07), 'luz', .01); m.box((-1.75, -d / 2 - .35, .45), (.55, .5, .9), 'rojo', .03, seg=2); m.box((-1.75, -d / 2 - .605, .5), (.4, .01, .3), 'cartel', 0)
    m.on(1.7, -d / 2 - .75, .42, 1.5, .34, .05, 'madera', .01); [m.on(1.7 + s * .6, -d / 2 - .75, 0, .07, .3, .42, 'madera', .006) for s in (-1, 1)]; return m.done()

def build():
    store(); house_a(); house_b(); house_c(); house_d(); block('edificio_a', 15, 11, 3); block('edificio_b', 17, 12, 4, True)
