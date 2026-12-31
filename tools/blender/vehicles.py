"""Vehículos: camión grúa telescópica de 25 t, camión canasta, pick-up y sedán. Frente hacia +x, suelo en z = 0."""
import math, random
from lib import *

def wheel(m, x, y, r=.52, w=.29, dual=False, hub='blanco'):
    s = 1 if y > 0 else -1
    for k in ((0, 1) if dual else (0,)):
        yy = y - s * k * (w + .05); p = [(r * .56, -w / 2), (r * .8, -w * .5), (r * .95, -w * .44), (r, -w * .3), (r, -w * .06), (r * .972, -w * .05), (r * .972, w * .05), (r, w * .06), (r, w * .3), (r * .95, w * .44), (r * .8, w * .5), (r * .56, w / 2)]
        m.lathe(p, 'goma', (x, yy, r), (0, s, 0), n=36); m.lathe([(r * .57, w * .46), (r * .55, w * .3), (r * .42, w * .12), (r * .2, w * .16), (r * .19, w * .42), (0, w * .44)] if not dual else [(r * .57, w * .46), (r * .54, w * .2), (r * .4, -w * .2), (r * .2, -w * .22), (r * .19, w * .1), (0, w * .12)], hub, (x, yy, r), (0, s, 0), n=28)
        m.lathe([(r * .57, -w * .46), (0, -w * .4)], 'negro', (x, yy, r), (0, s, 0), n=20)
        if k == 0:
            q = w * (.15 if not dual else -.2); m.bolts([(x + math.cos(i / 8 * 6.283) * r * .31, yy + s * q, r + math.sin(i / 8 * 6.283) * r * .31) for i in range(8)], r * .035, .035, 'acero', (0, s, 0))

def cab(m, x0, x1, z0, z1, W, paint, belt=.52, rake=.16, stripe=None):
    """cabina: placas con ventanas recortadas de verdad, pilares, marcos, espejos y luces"""
    L, H = x1 - x0, z1 - z0; zb = z0 + H * belt; w2 = W / 2; top = x1 - rake
    prof = [(x0, z0), (x1 - .02, z0), (x1, z0 + .12), (x1, zb - .05), (x1 - .03, zb)]; m.prism(prof + [(x0, zb)], W, paint, bevel=.045, seg=3, smooth=True)
    m.prism([(x0 + .02, z1 - .13), (top + .01, z1 - .13), (top - .06, z1 - .03), (top - .2, z1), (x0 + .1, z1), (x0 + .02, z1 - .05)], W - .05, paint, bevel=.035, seg=3, smooth=True)
    m.box(((x0 + top) / 2, 0, (zb + z1) / 2 - .05), (top - x0 - .16, W - .16, z1 - zb - .1), 'vidrio', .02)                      # interior oscuro
    for s in (-1, 1):
        y = s * (w2 - .05)
        for a, b, t in (((x1 - .05, y, zb - .02), (top - .04, y, z1 - .1), .085), ((x0 + .05, y, zb - .02), (x0 + .06, y, z1 - .1), .12)): m.bar(a, b, t, .07, paint, bevel=.02)
        xm = x0 + L * .3; m.bar((xm, y, zb), (xm + .01, y, z1 - .1), .05, .06, 'negro')
        m.prism([(xm + .04, zb + .015), (x1 - .13, zb + .015), (top - .1, z1 - .15), (xm + .04, z1 - .15)], .02, 'parabrisas', Matrix.Translation((0, s * (w2 - .035), 0)), 0); m.prism([(x0 + .12, zb + .015), (xm - .03, zb + .015), (xm - .03, z1 - .15), (x0 + .12, z1 - .15)], .02, 'parabrisas', Matrix.Translation((0, s * (w2 - .035), 0)), 0)
        e = s * (w2 + .004); xd = x1 - .22
        for a, b in (((xm - .02, zb), (xm - .02, z0 + .1)), ((xm - .02, z0 + .1), (xd - .1, z0 + .1)), ((xd - .1, z0 + .1), (xd, z0 + .34)), ((xd, z0 + .34), (xd, zb))): m.bar((a[0], e, a[1]), (b[0], e, b[1]), .012, .008, 'negro', bevel=0)
        m.box((xm + .12, s * (w2 + .02), zb - .14), (.17, .03, .035), 'negro', .008); m.box((x1 - .1, s * (w2 - .12), z0 - .1), (.42, .3, .05), 'negro', .01)
        a = V((x1 - .06, s * (w2 - .02), zb + .3)); b = a + V((.16, s * .26, .16)); m.tube([a, b], .014, 'negro', 6); m.box(b + V((.0, s * .02, -.16)), (.09, .2, .4), 'negro', .03, seg=2); m.box(b + V((-.05, s * .02, -.16)), (.01, .16, .34), 'cromo', 0)
        m.box((x1 + .005, s * (w2 - .3), z0 + .2), (.06, .42, .17), 'negro', .02); m.lathe([(0, .02), (.06, .015), (.075, 0)], 'luz', (x1 + .03, s * (w2 - .38), z0 + .2), (1, 0, 0), 16); m.lathe([(0, .02), (.055, .015), (.07, 0)], 'luz', (x1 + .03, s * (w2 - .2), z0 + .2), (1, 0, 0), 16)
        m.box((x1 - .01, s * (w2 - .06), z0 + .2), (.08, .1, .14), 'naranja', .015)
    f = lambda y, z: (x1 - .018 - (z - zb) / (z1 - zb) * rake * 1.0 + .012, y, z); q = w2 - .13
    m.quad(f(-q, zb + .03), f(q, zb + .03), f(q - .03, z1 - .14), f(-q + .03, z1 - .14), 'parabrisas')
    for a, b in (((-q, zb + .02), (q, zb + .02)), ((q, zb + .02), (q - .03, z1 - .13)), ((q - .03, z1 - .13), (-q + .03, z1 - .13)), ((-q + .03, z1 - .13), (-q, zb + .02))): m.bar(f(*a), f(*b), .035, .03, 'negro')
    for y in (-.45, .25): a = V(f(y, zb + .02)) + V((.02, 0, 0)); m.tube([a, V(f(y + .42, zb + .36)) + V((.02, 0, 0))], .009, 'negro', 5)
    for i in range(5): m.box((x1 + .006, 0, z0 + .34 + i * .055), (.02, W * .56, .028), 'negro', .006)
    m.box((x1 + .06, 0, z0 - .06), (.2, W + .02, .26), 'negro' if paint != 'amarillo' else 'amarillo', .05, seg=2); m.box((x1 + .165, 0, z0 - .06), (.01, .5, .13), 'cartel', 0)
    m.box((top - .02, 0, z1 + .02), (.32, W * .82, .035), paint, .015)
    for i in range(5): m.lathe([(0, .035), (.035, .02), (.045, 0)], 'naranja', (top - .16, (i - 2) * W * .19, z1 + .005), (0, 0, 1), 10)
    if stripe:
        for s in (-1, 1): m.box((x0 + L / 2, s * (w2 + .002), z0 + H * .2), (L * .98, .006, .13), stripe, 0)

def frame(m, x0, x1, z=.95, w=.86, axles=(), dual=()):
    for s in (-1, 1): m.box(((x0 + x1) / 2, s * w / 2, z), (x1 - x0, .09, .28), 'negro', .015)
    for i in range(int((x1 - x0) / 1.1)): m.box((x0 + .4 + i * 1.1, 0, z), (.09, w, .2), 'negro', .01)
    for x in axles: m.cyl((x, -1, .52), (x, 1, .52), .075, 'negro'); m.sphere((x, 0, .52), .22, 'negro', 14, (.9, 1, 1)); [m.bar((x - .62, s * .48, .78), (x + .62, s * .48, .78), .08, .1, 'negro') for s in (-1, 1)]
    m.cyl((x0 + 1, 0, .8), (x1 - 1, 0, .85), .05, 'acero')

def mudguard(m, x, y, r=.62, w=.34, mat='negro', a0=.1, a1=3.04):
    n = 12; P = [(x + math.cos(a0 + (a1 - a0) * i / n) * r, .52 + math.sin(a0 + (a1 - a0) * i / n) * r) for i in range(n + 1)]
    for a, b in zip(P, P[1:]): m.quad((a[0], y - w / 2, a[1]), (b[0], y - w / 2, b[1]), (b[0], y + w / 2, b[1]), (a[0], y + w / 2, a[1]), mat); m.quad((a[0], y + w / 2, a[1] - .012), (b[0], y + w / 2, b[1] - .012), (b[0], y - w / 2, b[1] - .012), (a[0], y - w / 2, a[1] - .012), mat)

def hoses(m, a, b, n=4, sag=.3, r=.016, spread=.05, mat='goma'):
    a, b = V(a), V(b); d = (b - a).cross(V((0, 0, 1))).normalized() * spread
    for k in range(n): o = d * (k - (n - 1) / 2); m.tube([a.lerp(b, t / 10) + o - V((0, 0, 1)) * sag * 4 * (t / 10) * (1 - t / 10) for t in range(11)], r, mat, 6)

def crane_base():
    m = Model('grua_base'); Y = 'amarillo'; frame(m, -5.6, 5.4, .98, .92, (3.55, -2.35, -3.7)); m.box((-1.1, 0, 1.24), (8.9, 2.46, .14), Y, .02); m.box((-1.1, 0, 1.318), (8.8, 2.36, .012), 'acero', 0)
    for s in (-1, 1): m.box((-1.1, s * 1.215, 1.13), (8.9, .05, .22), Y, .012); [m.box((-5.2 + i * .34, s * 1.243, 1.13), (.17, .006, .1), 'rojo' if i % 2 else 'cartel', 0) for i in range(24)]
    for s in (-1, 1):
        wheel(m, 3.55, s * 1.08, hub=Y); wheel(m, -2.35, s * 1.1, dual=True, hub=Y); wheel(m, -3.7, s * 1.1, dual=True, hub=Y); mudguard(m, 3.55, s * 1.08, .64, .36, Y); mudguard(m, -2.35, s * .96, .62, .64, 'negro', .5, 2.7); mudguard(m, -3.7, s * .96, .62, .64, 'negro', .5, 2.7)
        m.box((1.35, s * 1.0, .82), (1.35, .42, .5), 'negro', .05, seg=2); m.box((-.2, s * 1.02, .84), (1.2, .4, .52), Y, .03); m.box((-.2, s * 1.225, .84), (1.1, .012, .42), Y, .004); m.box((-.2, s * 1.24, .9), (.12, .02, .04), 'negro', .005); m.cyl((1.85, s * 1.23, 1.02), (1.85, s * 1.26, 1.02), .07, 'acero')
        for i in range(4): m.box((2.42, s * 1.12, .42 + i * .26), (.36, .22, .035), 'acero', .008)
        for x in (2.26, 2.58): m.bar((x, s * 1.15, .36), (x, s * 1.15, 1.95), .03, .03, Y)
        # gatos estabilizadores: viga, extensión, cilindro vertical y zapata sobre tacos
        for x in (1.95, -4.95):
            m.box((x, s * .7, 1.02), (.4, 1.3, .36), Y, .02); m.box((x, s * 1.95, 1.02), (.3, 1.6, .27), Y, .018); m.box((x, s * 2.72, 1.05), (.36, .16, .48), Y, .02); m.cyl((x, s * 2.72, .45), (x, s * 2.72, 1.5), .1, Y, n=20); m.cyl((x, s * 2.72, .16), (x, s * 2.72, .5), .066, 'cromo', n=18)
            m.lathe([(.1, .2), (.12, .14), (.27, .08), (.3, .04), (.3, 0), (0, 0)], Y, (x, s * 2.72, .13)); m.box((x, s * 2.72, .065), (.85, .85, .13), 'madera', .012); [m.box((x - .283 + i * .283, s * 2.72, .066), (.268, .86, .135), 'madera', .01) for i in range(3)]; hoses(m, (x + .1, s * 1.2, 1.25), (x + .1, s * 2.7, 1.45), 2, .12)
            for i in range(5): m.box((x + .156, s * (1.35 + i * .24), 1.02), (.006, .12, .2), 'negro' if i % 2 else Y, 0)
    cab(m, 3.95, 5.75, 1.05, 2.92, 2.44, Y, .47, .2); m.box((3.8, 0, 1.75), (.3, 2.1, .9), 'negro', .03); [m.box((3.64, -.8 + i * .16, 1.8), (.02, .05, .7), 'acero', 0) for i in range(11)]
    m.tube([(3.72, .95, 1.4), (3.72, .95, 3.0), (3.6, .95, 3.12)], .065, 'cromo', 12); m.cyl((3.72, .95, 1.6), (3.72, .95, 2.4), .12, 'acero', n=18)
    m.cyl((-1.55, 0, 1.3), (-1.55, 0, 1.5), .78, 'negro', n=40); m.bolts([(-1.55 + math.cos(i / 24 * 6.283) * .72, math.sin(i / 24 * 6.283) * .72, 1.5) for i in range(24)], .02, .03)
    m.box((-5.58, 0, 1.02), (.1, 2.3, .28), 'negro', .02)
    for s in (-1, 1): m.box((-5.64, s * .9, 1.04), (.03, .34, .14), 'rojo', .01); m.box((-5.64, s * .62, 1.04), (.03, .14, .12), 'naranja', .01)
    for i in range(8): m.box((-5.64, -.45 + i * .13, .93), (.008, .065, .1), 'rojo' if i % 2 else 'cartel', 0)
    # soporte de la pluma y cajón de herramientas
    m.bar((2.9, -.5, 1.3), (2.9, -.4, 2.55), .1, .1, Y); m.bar((2.9, .5, 1.3), (2.9, .4, 2.55), .1, .1, Y); m.box((2.9, 0, 2.6), (.16, 1, .1), Y, .02); m.box((1.0, 0, 1.55), (1.1, 1.3, .42), Y, .03); return m.done()

def flatbed():
    """camión de plataforma de la obra: baranda, piso de madera y luces"""
    m = Model('camion_plataforma'); W = 'blanco'; frame(m, -4.2, 2.7, .82, .8, (2.0, -2.3)); cab(m, 1.35, 3.0, .82, 2.55, 2.06, W, .47, .16, 'azul'); r = .43
    for s in (-1, 1): wheel(m, 2.0, s * .9, r, .24); wheel(m, -2.3, s * .92, r, .23, True); mudguard(m, 2.0, s * .9, .53, .3, 'negro')
    m.box((-1.55, 0, 1.04), (5.4, 2.24, .1), 'negro', .012); [m.box((-1.55, -.99 + i * .22, 1.11), (5.36, .2, .04), 'madera', .004) for i in range(10)]
    for s in (-1, 1):
        m.box((-1.55, s * 1.12, 1.07), (5.44, .05, .16), W, .01); m.box((-1.55, s * 1.148, 1.07), (5.3, .006, .07), 'azul', 0); [m.box((-4.0 + i * .7, s * 1.15, .98), (.18, .008, .045), 'rojo' if i % 2 else 'cartel', 0) for i in range(8)]
        for x in (-4.1, -2.8, -1.5, -.2, 1.02): m.box((x, s * 1.1, 1.36), (.06, .05, .5), 'acero', .006)
        for z in (1.34, 1.54): m.box((-1.55, s * 1.1, z), (5.2, .03, .1), W, .006)
        m.box((-1.0, s * .85, .72), (.9, .4, .4), 'pintura', .02); m.box((-4.28, s * .85, .92), (.03, .26, .12), 'rojo', .01)
        A = [(x, s * 1.09 + s * .03, z) for x, z in ((-2.0, 1.25), (-.9, 1.25), (-.9, 1.44), (-2.0, 1.44))]; m.quad(*(A if s < 0 else (A[1], A[0], A[3], A[2])), 'logo', [(0, 0), (1, 0), (1, 1), (0, 1)])
    m.box((1.1, 0, 1.75), (.07, 2.1, 1.1), W, .012); [m.box((1.06, -.9 + i * .3, 1.75), (.02, .05, 1.0), 'acero', .004) for i in range(7)]; m.box((-4.27, 0, .78), (.1, 2.05, .18), 'negro', .02); m.box((2.2, 0, 2.6), (.24, 1.1, .1), 'naranja', .03, seg=2); return m.done()

def octagon(w, h, c=.3): return [(-w / 2, -h / 2 + h * c), (-w / 2 + w * .22, -h / 2), (w / 2 - w * .22, -h / 2), (w / 2, -h / 2 + h * c), (w / 2, h / 2 - h * .16), (w / 2 - w * .14, h / 2), (-w / 2 + w * .14, h / 2), (-w / 2, h / 2 - h * .16)]
def crane_top(elev=55, ext=(9.6, 4.4, 4.3, 4.2)):
    """superestructura: gira sobre el origen (centro de la tornamesa). La pluma sale hacia +x."""
    m = Model('grua_torre'); Y = 'amarillo'; e = math.radians(elev); piv = V((-1.35, 0, 1.18)); d = V((math.cos(e), 0, math.sin(e))); up = V((-math.sin(e), 0, math.cos(e))); R = Matrix(((d.x, 0, up.x), (0, 1, 0), (d.z, 0, up.z))).to_4x4()
    m.box((-.35, 0, .12), (3.1, 1.75, .2), Y, .025)
    for s in (-1, 1): m.prism([(-2.1, .2), (.5, .2), (.35, .5), (-.75, .95), (-1.1, 1.42), (-1.6, 1.42), (-2.1, .8)], .07, Y, Matrix.Translation((0, s * .47, 0)), .012); m.cyl((piv.x, s * .43, piv.z), (piv.x, s * .56, piv.z), .15, 'acero', n=24)
    m.cyl((piv.x, -.55, piv.z), (piv.x, .55, piv.z), .085, 'cromo', n=20)
    m.box((-2.55, 0, .62), (.75, 2.42, .82), Y, .07, seg=3); m.box((-2.94, 0, .62), (.02, 2.2, .1), 'negro', 0)                      # contrapeso
    for i in range(12): m.box((-2.935, -1.05 + i * .19, .36), (.012, .1, .16), 'negro' if i % 2 else Y, 0, (.5, 0, 0))
    for x in (-1.75, -2.02): m.lathe([(.3, -.4), (.3, -.36), (.19, -.35), (.19, .35), (.3, .36), (.3, .4)], 'negro', (x, 0, .66 + (x < -1.9) * .3), (0, 1, 0), 28); m.lathe([(.2, -.34)] + [(.235 + .018 * (i % 2), -.34 + i * .68 / 34) for i in range(35)] + [(.2, .34)], 'acero', (x, 0, .66 + (x < -1.9) * .3), (0, 1, 0), 24)
    # cabina del operador, a la izquierda
    m.at = Matrix.Translation((.32, .98, .2)); P = [(-.75, 0), (.72, 0), (.86, .35), (.78, 1.1), (.45, 1.62), (-.72, 1.62)]; w = .86
    m.prism([(-.75, 0), (.72, 0), (.84, .3), (.82, .62), (-.75, .62)], w, Y, bevel=.03, seg=2); m.prism([(-.74, 1.54), (.5, 1.54), (.42, 1.64), (-.72, 1.64)], w, Y, bevel=.02)
    m.prism([(-.66, .6), (.76, .6), (.72, 1.08), (.42, 1.56), (-.66, 1.56)], w - .1, 'parabrisas', bevel=.01)
    for s in (-1, 1):
        for a, b in (((.8, .62), (.76, 1.1)), ((.76, 1.1), (.46, 1.56)), ((-.7, .6), (-.7, 1.56)), ((-.1, .6), (-.1, 1.56))): m.bar((a[0], s * (w / 2 - .03), a[1]), (b[0], s * (w / 2 - .03), b[1]), .06, .06, Y)
        m.tube([(.9, s * .5, .4), (.9, s * .5, 1.2)], .014, 'negro', 6)
    m.box((.45, 0, 1.68), (.1, .12, .1), 'naranja', .02); m.at = Matrix()
    # caja hidráulica y mangueras, a la derecha
    m.box((.3, -.95, .5), (1.5, .55, .6), Y, .03); [m.box((-.25 + i * .12, -1.232, .5), (.05, .012, .36), 'negro', 0) for i in range(9)]; hoses(m, (-.4, -.3, .35), piv + V((.4, -.3, .3)), 5, -.18, .018, .055)
    # pluma telescópica de sección octogonal
    M0 = Matrix.Translation(piv) @ R; dims = [(.62, .82), (.53, .7), (.45, .59), (.37, .49)]; x = -.75; Rx = Matrix.Rotation(math.pi / 2, 4, 'Z')
    for i, ((w, h), L) in enumerate(zip(dims, ext)):
        s0 = x if i == 0 else x - .3; T = M0 @ Matrix.Translation((s0 + (L + (.3 if i else 0)) / 2, 0, .3)) @ Rx; m.prism(octagon(w, h), L + (.3 if i else 0), Y, T, .012)
        for q in (x + L - .12, x + L - .34) if i < 3 else (x + L - .1,): m.prism(octagon(w + .07, h + .07), .09, Y if i < 3 else 'negro', M0 @ Matrix.Translation((q, 0, .3)) @ Rx, .01)
        for s in (-1, 1):
            m.take(_box((L * .9, .008, .045)), 'negro' if i % 2 else 'azul', M0 @ Matrix.Translation((x + L / 2, s * (w / 2 + .002), .42)))
        x += L
    tip = M0 @ V((x + .12, 0, .18)); m.take(_box((.62, .4, .62)), Y, M0 @ Matrix.Translation((x + .05, 0, .28)))
    for s in (-.13, 0, .13): m.lathe([(.05, -.03), (.2, -.03), (.17, 0), (.2, .03), (.05, .03)], 'negro', M0 @ V((x + .22, s, -.02)), (0, 1, 0), 22); m.lathe([(.05, -.03), (.17, -.03), (.145, 0), (.17, .03), (.05, .03)], 'negro', M0 @ V((x + .16, s, .66)), (0, 1, 0), 22)
    a, b = V((-1.9, 0, 1.2)), M0 @ V((x + .1, 0, .84)); m.tube([a, M0 @ V((0, 0, .86)), b], .014, 'acero', 6); m.tube([a + V((0, .08, 0)), M0 @ V((0, .08, .86)), b + V((0, .08, 0))], .014, 'acero', 6)
    # cilindro de elevación
    c0, c1 = V((.25, 0, .42)), M0 @ V((3.6, 0, -.14)); q = c0.lerp(c1, .62); m.cyl(c0, q, .15, Y, n=24, bevel=.012); m.cyl(q, q + (c1 - q).normalized() * .1, .17, 'negro', n=24); m.cyl(q, c1, .095, 'cromo', n=24)
    for p, h in ((c0, .44), (c1, .3)): m.cyl(p - V((0, h, 0)), p + V((0, h, 0)), .1, 'acero', n=18)
    for s in (-1, 1): m.take(_box((.5, .05, .4)), Y, M0 @ Matrix.Translation((3.6, s * .24, -.08)))
    # plumín de celosía guardado al costado
    for u, v in ((0, 0), (.34, 0), (0, .34), (.34, .34)): m.bar(M0 @ V((.8, -.46 - u, .1 + v)), M0 @ V((7.6, -.46 - u * .6, .16 + v * .7)), .045, .045, Y)
    for i in range(12): f, g = .8 + i * .567, .8 + (i + 1) * .567; [m.bar(M0 @ V((f, -.46 - u, .1)), M0 @ V((g, -.46 - u, .4)), .026, .026, Y) for u in (0, .3)]; m.bar(M0 @ V((f, -.46, .42)), M0 @ V((g, -.76, .42)), .026, .026, Y)
    for u, s in ((-.312, -1), (.312, 1)): # rótulo
        A = [M0 @ V((q, u * 1.012, z)) for q, z in ((2.2, .12), (5.6, .12), (5.6, .73), (2.2, .73))]; m.quad(*(A if s < 0 else (A[1], A[0], A[3], A[2])), 'logo', [(0, 0), (1, 0), (1, 1), (0, 1)])
    o = m.done(); o['tip'] = tuple(tip); print('punta de pluma', [round(v, 2) for v in tip]); return o
def _box(d):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=d, verts=bm.verts); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(.012, min(d) * .25), segments=1, affect='EDGES'); return bm

def hook():
    m = Model('grua_gancho')
    for y in (-.12, .12): m.prism([(-.24, -.5), (.24, -.5), (.3, -.1), (.2, .16), (-.2, .16), (-.3, -.1)], .04, 'amarillo', Matrix.Translation((0, y, 0)), .012); [m.box((-.16 + i * .11, y * 1.18, -.3), (.055, .006, .3), 'negro', 0, (0, .5, 0)) for i in range(4)]
    for y in (-.05, .05): m.lathe([(.05, -.03), (.22, -.03), (.19, 0), (.22, .03), (.05, .03)], 'negro', (0, y, -.08), (0, 1, 0), 24)
    m.cyl((0, -.17, -.08), (0, .17, -.08), .05, 'cromo'); m.cyl((0, 0, -.5), (0, 0, -.72), .06, 'acero'); P = [(0, 0, -.7), (0, 0, -.8)] + [(math.cos(a) * .17 + .0, 0, -.97 + math.sin(a) * .17) for a in [1.5 - i * .32 for i in range(15)]]; m.tube(P, .045, 'acero', 10); return m.done()

def bucket_truck(name='camion_canasta', h=10.5):
    """camión de canasta aislada para línea viva"""
    m = Model(name); W = 'blanco'; frame(m, -3.7, 2.7, .82, .8, (2.0, -1.9)); cab(m, 1.35, 3.0, .82, 2.55, 2.06, W, .47, .16, 'azul'); r = .43
    for s in (-1, 1): wheel(m, 2.0, s * .9, r, .24); wheel(m, -1.9, s * .92, r, .23, True); mudguard(m, 2.0, s * .9, .53, .3, 'negro')
    m.box((-1.25, 0, 1.0), (4.9, 2.1, .1), 'negro', .015)
    for s in (-1, 1):                                               # gabinetes de herramientas
        for x, w, h0 in ((.62, 1.05, 1.05), (-.48, 1.05, .62), (-1.9, 1.7, .48), (-3.2, .85, .62)):
            z0 = 1.05 if x == -1.9 else (.95 if x < 0 else .7); H = 1.02 + .62 - z0; m.box((x, s * .85, z0 + H / 2), (w, .42, H), W, .02); m.box((x, s * 1.064, z0 + H / 2), (w - .07, .012, H - .08), W, .004); m.box((x + w * .3, s * 1.075, z0 + H * .55), (.12, .02, .05), 'cromo', .006)
        m.box((-1.25, s * 1.075, 1.12), (4.7, .006, .1), 'azul', 0); [m.box((-3.4 + i * .5, s * 1.066, .97), (.22, .008, .05), 'rojo' if i % 2 else 'cartel', 0) for i in range(9)]
        q = [(-1.4, 1.2), (-.05 - .02, 1.2), (-.05 - .02, 1.52), (-1.4, 1.52)]
        A = [(x, s * 1.082, z) for x, z in ((-1.02, 1.21), (.1, 1.21), (.1, 1.5), (-1.02, 1.5))]; m.quad(*(A if s < 0 else (A[1], A[0], A[3], A[2])), 'logo', [(0, 0), (1, 0), (1, 1), (0, 1)])
        m.box((-2.9, s * 1.35, .5), (.16, .7, .16), W, .015); m.cyl((-2.9, s * 1.62, .12), (-2.9, s * 1.62, .78), .06, 'cromo'); m.box((-2.9, s * 1.62, .06), (.42, .42, .06), 'acero', .012); m.box((-3.72, s * .82, .98), (.03, .24, .12), 'rojo', .01)
    m.box((-3.74, 0, .8), (.1, 2.05, .2), 'negro', .02); m.box((2.2, 0, 2.6), (.24, 1.1, .1), 'naranja', .03, seg=2)
    # pedestal, brazo inferior, brazo superior aislado y canasta
    m.done(); m = Model('canasta_brazo'); b = V((0, 0, 0)); m.cyl(b, b + V((0, 0, .75)), .3, W, n=28, bevel=.02); m.cyl(b + V((0, 0, .75)), b + V((0, 0, .9)), .38, 'negro', n=28); p = b + V((0, 0, 1.15)); m.box(p - V((0, 0, .06)), (.6, .5, .42), W, .04)
    k = p + V((-1.3, 0, 4.1)); m.bar(p, k, .3, .34, W, bevel=.03); m.sphere(k, .24, 'negro', 18); m.cyl(k - V((0, .28, 0)), k + V((0, .28, 0)), .15, 'acero', n=20); e = V((4.3, 0, h - 1.4)); g = k.lerp(e, .42)
    m.bar(k, g, .24, .28, W, bevel=.025); m.bar(k.lerp(e, .36), e, .19, .22, 'amarillo', bevel=.02); m.cyl(p + V((.28, 0, .1)), p.lerp(k, .5) + V((.1, 0, 0)), .075, W); m.cyl(p.lerp(k, .3) + V((.18, 0, 0)), p.lerp(k, .55) + V((.05, 0, 0)), .045, 'cromo'); hoses(m, p + V((0, .2, .2)), k + V((0, .2, 0)), 3, .1); hoses(m, k + V((0, .16, .1)), g + V((0, .16, 0)), 3, .12)
    c = e + V((.5, 0, -.5)); m.box(e + V((.16, 0, -.1)), (.4, .22, .34), 'negro', .03); w, dd, H = .72, .66, 1.06
    for s in (-1, 1): m.box((c.x, s * dd / 2, c.z), (w, .035, H), W, .012); m.box((c.x + s * w / 2, 0, c.z), (.035, dd, H), W, .012); m.box((c.x, s * (dd / 2 + .01), c.z + H / 2), (w + .08, .07, .06), W, .02); m.box((c.x + s * (w / 2 + .01), 0, c.z + H / 2), (.07, dd + .08, .06), W, .02); m.box((c.x, s * (dd / 2 + .02), c.z + .1), (w * .96, .008, .12), 'azul', 0)
    m.box((c.x, 0, c.z - H / 2), (w, dd, .05), W, .01); m.box((c.x - w / 2 - .1, .16, c.z + H / 2 - .1), (.12, .18, .16), 'negro', .02); o = m.done(); print('canasta', [round(v, 2) for v in (c.x, c.y, c.z - H / 2 + .03)]); return o

def loft(st, ring):
    """carrocería cerrada: une secciones transversales de atrás hacia adelante, sin caras torcidas"""
    bm = bmesh.new(); R = [[bm.verts.new((q[0], y, z)) for y, z in ring(*q)] for q in st]; n = len(R[0])
    for A, B in zip(R, R[1:]):
        for i in range(n): bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i]))
    bm.faces.new(R[0][::-1]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm
def carve(bm, cutters, mats):
    """resta volúmenes de verdad (pasos de rueda, palangana); lo cortado queda con el material del cortador"""
    def obj(b, k):
        me = bpy.data.meshes.new('t'); b.to_mesh(me); b.free(); [me.materials.append(bpy.data.materials[q]) for q in mats]; me.polygons.foreach_set('material_index', [k] * len(me.polygons)); o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o); return o
    a = obj(bm, 0); cs = [obj(b, k) for b, k in cutters]
    for c in cs: q = a.modifiers.new('c', 'BOOLEAN'); q.operation = 'DIFFERENCE'; q.solver = 'EXACT'; q.object = c
    e = a.evaluated_get(bpy.context.evaluated_depsgraph_get()); out = []
    for k in range(len(mats)):
        b = bmesh.new(); b.from_mesh(e.to_mesh()); bmesh.ops.delete(b, geom=[f for f in b.faces if f.material_index != k], context='FACES'); e.to_mesh_clear(); out.append(b)
    for o in [a] + cs: bpy.data.objects.remove(o)
    return out
def cylinder(x, y0, y1, z, r, n=40):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r, depth=abs(y1 - y0)); bmesh.ops.transform(bm, matrix=Matrix.Translation((x, (y0 + y1) / 2, z)) @ Matrix.Rotation(math.pi / 2, 4, 'X'), verts=bm.verts); return bm
def block(x0, x1, y0, y1, z0, z1):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.transform(bm, matrix=Matrix.Translation(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)) @ Matrix.Diagonal((x1 - x0, y1 - y0, z1 - z0, 1)), verts=bm.verts); return bm

def ring(x, z0, z1, w):
    h = z1 - z0; half = [(0, z0), (.8 * w, z0), (.94 * w, z0 + .05), (.985 * w, z0 + .13), (w, z0 + h * .5), (.992 * w, z0 + h * .72), (.968 * w, z1 - .07), (.93 * w, z1 - .018), (.86 * w, z1 + .002), (.42 * w, z1 + .016), (0, z1 + .02)]
    return half + [(-y, z) for y, z in half[-2:0:-1]]
def car_wheel():
    """llanta de 38 cm de radio con aro de aluminio de seis brazos; el sedán usa la misma a escala. La cara mira hacia -y"""
    m = Model('rueda'); r, w = .38, .25; ax = (0, -1, 0)
    m.lathe([(r * .64, -w / 2), (r * .84, -w * .5), (r * .95, -w * .45), (r, -w * .32), (r, -w * .09), (r * .975, -w * .07), (r * .975, w * .07), (r, w * .09), (r, w * .32), (r * .95, w * .45), (r * .84, w * .5), (r * .66, w * .46), (r * .64, w * .4)], 'goma', (0, 0, 0), ax, 36)
    m.lathe([(r * .665, w * .455), (r * .63, w * .47), (r * .605, w * .4), (r * .585, w * .05), (r * .585, -w * .45)], 'cromo', (0, 0, 0), ax, 36); m.lathe([(r * .6, w * .02), (r * .5, w * .02), (0, w * .02)], 'negro', (0, 0, 0), ax, 24); m.lathe([(r * .4, w * .08), (r * .4, w * .12), (r * .16, w * .12)], 'acero', (0, 0, 0), ax, 24)
    for i in range(6):
        a = i * math.pi / 3; d = V((math.cos(a), 0, math.sin(a))); o = V((0, -w * .33, 0))
        for k in (-.16, .16): e = V((math.cos(a + k * .55), 0, math.sin(a + k * .55))); m.bar(d * r * .13 + o, e * r * .61 + V((0, -w * .37, 0)), .034, .03, 'cromo', math.atan2(d.x, d.z), .005)
    m.lathe([(r * .19, w * .3), (r * .18, w * .4), (r * .12, w * .43), (0, w * .44)], 'cromo', (0, 0, 0), ax, 18); m.lathe([(r * .1, w * .43), (r * .08, w * .455), (0, w * .46)], 'negro', (0, 0, 0), ax, 14); return m.done()

def car(name, paint, pick):
    m = Model(name); r = .38 if pick else .32
    if pick:
        W, zb, zr, fx, rx = .93, 1.17, 1.8, 1.66, -1.62; st = [(-2.62, .66, 1.1, .86), (-2.585, .5, 1.155, .905), (-2.4, .43, 1.17, .925), (-1.62, .4, 1.17, .93), (-1.02, .4, 1.17, .93), (0, .4, 1.17, .93), (1.2, .4, 1.17, .93), (1.42, .4, 1.15, .93), (1.9, .4, 1.11, .926), (2.25, .42, 1.095, .908), (2.45, .45, 1.07, .876), (2.55, .5, 1.03, .85), (2.58, .58, .97, .83)]
        gb, gt = (1.36, -1.0), (.62, -.86); cab = [.18, -.88]
    else:
        W, zb, zr, fx, rx = .88, .94, 1.44, 1.36, -1.34; st = [(-2.24, .58, .88, .79), (-2.2, .44, .945, .84), (-2.02, .36, .985, .866), (-1.34, .33, .975, .88), (-.6, .33, .95, .88), (.3, .33, .94, .88), (1.0, .33, .935, .88), (1.36, .33, .905, .878), (1.8, .34, .87, .862), (2.05, .36, .83, .83), (2.18, .4, .78, .8), (2.22, .47, .72, .775)]
        gb, gt = (1.12, -1.66), (.28, -.98); cab = [-.04, -.98]
    cut = [(cylinder(x, s * (W - .33), s * (W + .4), r, r * 1.19), 1) for x in (fx, rx) for s in (-1, 1)]
    if pick: cut.append((block(-2.5, -1.12, -W + .13, W - .13, .74, 1.6), 1))
    a, b = carve(loft(st, ring), cut, [paint, 'negro']); m.take(a, paint, smooth=True); m.take(b, 'negro', smooth=False)
    def side(z, x=0):                                                # medio ancho de la carrocería a la altura z
        q = min(st, key=lambda k: abs(k[0] - x)); P = ring(*q)[1:9]
        for (y0, a0), (y1, a1) in zip(P, P[1:]):
            if a0 <= z <= a1 and a1 > a0: return y0 + (y1 - y0) * (z - a0) / (a1 - a0)
        return P[-1][0]
    # cabina: un volumen de vidrio completo, con techo, pilares y marcos encima; así el vidrio nunca queda tapado
    w0, w1, z0 = W * .925, W * .755, zb - .03; k = (zr - z0); G = [V((x, s * y, z)) for (xs, y, z) in ((gb, w0, z0), (gt, w1, zr - .03)) for x in xs for s in (-1, 1)]; bm = bmesh.new(); v = [bm.verts.new(q) for q in G]
    for f in ((0, 1, 5, 4), (3, 2, 6, 7), (2, 0, 4, 6), (1, 3, 7, 5), (4, 5, 7, 6)): bm.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, 'parabrisas', smooth=False)
    bm = loft([(gt[1] - .1, zr - .045, zr - .03, w1 * .9), (gt[1] - .04, zr - .05, zr + .0, w1 * 1.02), (gt[1] + .2, zr - .05, zr + .02, w1 * 1.045), ((gt[0] + gt[1]) / 2, zr - .05, zr + .032, w1 * 1.05), (gt[0] - .2, zr - .05, zr + .02, w1 * 1.045), (gt[0] + .03, zr - .05, zr - .005, w1 * 1.02), (gt[0] + .09, zr - .055, zr - .035, w1 * .93)], lambda x, a, b, w: [(-w, a), (-w, a + (b - a) * .4), (-w * .93, b - .004), (-w * .5, b + .008), (0, b + .012), (w * .5, b + .008), (w * .93, b - .004), (w, a + (b - a) * .4), (w, a)]); m.take(bm, paint, smooth=True)
    P = lambda x, z, s, o=.006: V((x, s * (w0 + (w1 - w0) * (z - z0) / (zr - .03 - z0) + o), z)); at = lambda xs, xt, z: xs + (xt - xs) * (z - z0) / (zr - .03 - z0)
    for s in (-1, 1):
        m.bar(P(gb[0], z0, s, -.012), P(gt[0], zr - .03, s, -.012), .06, .055, paint, bevel=.015); m.bar(P(gb[1], z0, s, -.02), P(gt[1], zr - .03, s, -.02), .11 if pick else .09, .06, paint, bevel=.015)
        for i, x in enumerate(cab[:1] if pick else cab): m.bar(P(x, z0, s, -.004), P(x - .015, zr - .04, s, -.004), .075 if not i else .05, .022, 'negro', bevel=.004)
        m.bar(P(gb[0] - .03, zb + .012, s, .003), P(gb[1] + .02, zb + .012, s, .003), .016, .03, 'negro', bevel=.003)
        f0 = P(at(gb[0], gt[0], zb + .16) - .1, zb + .1, s, .1); m.box(f0 + V((.0, s * .05, .03)), (.13, .2, .15), paint, .04, seg=2); m.box(f0 + V((-.066, s * .05, .03)), (.008, .165, .115), 'cromo', 0); m.box(f0 + V((.0, -s * .07, -.02)), (.05, .1, .04), 'negro', .01)
        # juntas de puertas, manijas y estribo
        for x in ((gb[0] - .22, cab[0], -.93) if pick else (gb[0] - .22, cab[0], -.92)):
            pts = [V((x, s * (side(z, x) + .001), z)) for z in ([.52, .66, .8, .95, 1.08, zb - .03] if pick else [.45, .56, .68, .78, .87, zb - .025])]
            if not (x < -.9 and not pick): [m.bar(p, q, .009, .006, 'negro', bevel=0) for p, q in zip(pts, pts[1:])]
        for x in ((cab[0] + .16, -.72) if pick else (cab[0] + .15, -.76)): m.box((x, s * (side(zb - .13) + .014), zb - .13), (.16, .028, .032), 'cromo' if pick else paint, .01)
        if pick: m.box((.02, s * (W - .02), .39), (1.95, .16, .05), 'negro', .02, seg=2)
        else: m.box((.0, s * (W - .03), .35), (1.8, .08, .07), 'negro', .02)
        for x in (fx, rx):                                            # borde del paso de rueda
            q = [V((x + math.cos(t) * r * 1.2, s * (min(side(max(.42, r + math.sin(t) * r * 1.2), x), W) + .004), r + math.sin(t) * r * 1.2)) for t in [-.1 + i * (math.pi + .2) / 16 for i in range(17)] if r + math.sin(t) * r * 1.2 > .36]; m.tube(q, .024 if pick else .014, 'negro' if pick else paint, 6)
    # frente: faros, parrilla y defensa embutidos en la carrocería, apenas un centímetro afuera
    X, hw = st[-1][0], st[-1][3]; zl = .83 if pick else .635
    for s in (-1, 1):
        m.box((X - .1, s * (hw - .16), zl), (.225, .36, .15 if pick else .11), 'negro', .03, (0, 0, -s * .16), 2); m.box((X - .098, s * (hw - .165), zl), (.235, .315, .11 if pick else .075), 'cromo', .025, (0, 0, -s * .16), 2)
        for k in (-.075, .075): m.lathe([(.046, 0), (.046, .012), (.03, .02), (0, .022)], 'luz', (X + .016 - (.075 + k) * .16, s * (hw - .165 + k), zl), (1, s * .16, 0), 16)
        m.box((X - .06, s * (hw - .13), .53 if pick else .45), (.17, .16, .07), 'negro', .02); m.box((X + .026, s * (hw - .13), .53 if pick else .45), (.012, .1, .04), 'luz', .004)
    m.box((X - .03, 0, zl - .005), (.1, hw * 1.05, .19 if pick else .1), 'negro', .02)
    for i in range(3 if pick else 2): m.box((X + .022, 0, zl - (.06 if pick else .02) + i * (.055 if pick else .04)), (.014, hw * 1.0, .018), 'cromo', .004)
    if pick: m.box((X - .05, 0, .57), (.24, hw * 2.06, .17), 'negro', .05, seg=3); m.box((X - .02, 0, .44), (.16, hw * 1.5, .08), 'acero', .02)
    else: m.box((X - .07, 0, .44), (.19, hw * 1.96, .13), paint, .05, seg=3); m.box((X + .02, 0, .43), (.02, hw * 1.0, .06), 'negro', .008)
    m.box((X + (.075 if pick else .03), 0, .57 if pick else .5), (.008, .32, .13), 'cartel', 0)
    # parte de atrás
    B, bw = st[0][0], st[0][3]
    for s in (-1, 1):
        if pick: m.box((B + .06, s * (bw - .045), .92), (.16, .13, .3), 'rojo', .025, seg=2); m.box((B - .022, s * (bw - .045), .85), (.012, .09, .06), 'cartel', .003)
        else: m.box((B + .05, s * (bw - .17), .77), (.15, .36, .13), 'rojo', .025, (0, 0, s * .1), 2); m.box((B - .024, s * (bw - .25), .75), (.012, .1, .05), 'cartel', .003)
    if pick:
        m.box((B - .004, 0, .93), (.014, 1.38, .36), paint, .006); m.box((B - .016, 0, 1.03), (.02, .22, .05), 'negro', .008); m.box((B - .04, 0, .56), (.17, bw * 2.05, .15), 'cromo', .04, seg=2); m.box((B - .13, 0, .56), (.008, .32, .12), 'cartel', 0)
        for s in (-1, 1): m.box((-1.81, s * (W - .075), 1.182), (1.5, .1, .03), 'negro', .012)
        # arco, portaescaleras, escalera y caja de herramientas del trabajo
        for x in (-1.16, -2.36): [m.bar((x, s * .8, 1.16), (x, s * .74, 1.9), .05, .05, 'negro') for s in (-1, 1)]; m.bar((x, -.76, 1.9), (x, .76, 1.9), .05, .05, 'negro')
        for y in (.32, .68): m.bar((-2.55, y, 1.955), (.75, y, 1.955), .03, .06, 'acero')
        for i in range(11): m.cyl((-2.4 + i * .3, .32, 1.955), (-2.4 + i * .3, .68, 1.955), .014, 'acero', n=6)
        m.box((-1.33, 0, .96), (.36, 1.4, .4), 'acero', .02); m.box((-1.33, 0, 1.175), (.4, 1.44, .035), 'acero', .01); m.box((.1, 0, zr + .062), (.2, .9, .07), 'naranja', .025, seg=2); m.box((.1, 0, zr + .03), (.24, .96, .03), 'negro', .01)
        for s in (-1, 1): A = [(x, s * (side(.86) + .006), z) for x, z in ((-.7, .72), (.02, .72), (.02, .85), (-.7, .85))]; m.quad(*(A if s < 0 else (A[1], A[0], A[3], A[2])), 'logo', [(0, 0), (1, 0), (1, 1), (0, 1)])
    else: m.box((B + .06, 0, .5), (.18, bw * 2.0, .16), paint, .05, seg=3); m.box((B - .008, 0, .78), (.012, .34, .12), 'cartel', 0); m.box((B - .01, 0, .87), (.02, .5, .02), 'cromo', .005)
    m.box((0, 0, .36 if pick else .3), (3.9 if pick else 3.4, 1.2, .16), 'negro', .03); m.cyl((B + .03, .5, .33), (B + .4, .5, .33), .03, 'cromo', n=10); return m.done()

def build():
    crane_base(); crane_top(); hook(); bucket_truck(); flatbed(); car('pickup', 'blanco', True); car('sedan', 'carro', False); car_wheel()
