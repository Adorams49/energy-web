"""Equipo eléctrico: patio de 138 kV, poste de distribución y murete de medición. Frente hacia -y, suelo en z = 0."""
import math, random
from lib import *

def tx():
    """transformador de potencia: cuba con refuerzos, radiadores con ventiladores, conservador con Buchholz, boquillas y gabinete"""
    m = Model('trafo'); P = 'pintura'; L, W, H = 5.2, 2.5, 3.1; z = .55
    m.on(0, 0, 0, 8.4, 6.6, .3, 'concreto', .04); m.on(0, 0, .3, 7.4, 5.6, .04, 'tierra', 0); [m.box((0, y, .42), (6.4, .22, .24), 'acero', .02) for y in (-.8, .8)]
    m.box((0, 0, z + H / 2), (L, W, H), P, .05, seg=2); m.box((0, 0, z + H + .05), (L + .24, W + .24, .1), P, .015); m.box((0, 0, z + H - .06), (L + .24, W + .24, .06), P, .01)
    m.bolts([(-L / 2 - .06 + i * (L + .12) / 26, s * (W / 2 + .07), z + H + .1) for i in range(27) for s in (-1, 1)] + [(s * (L / 2 + .07), -W / 2 + i * W / 10, z + H + .1) for i in range(11) for s in (-1, 1)], .022, .03)
    for i in range(7): [m.box((-L / 2 + .35 + i * (L - .7) / 6, s * (W / 2 + .05), z + H / 2 - .05), (.09, .1, H - .3), P, .01) for s in (-1, 1)]
    for s in (-1, 1): m.box((0, s * (W / 2 + .04), z + .75), (L - .3, .09, .1), P, .01)
    # radiadores: paneles prensados entre dos colectores, con ventiladores
    for s in (-1, 1):
        for cx in (-1.35, 1.35):
            y0 = s * (W / 2 + .3); y1 = s * (W / 2 + 1.45)
            for zc in (z + .55, z + H - .4): m.cyl((cx - .95, y0, zc), (cx + .95, y0, zc), .075, P, n=16); [m.cyl((cx + q, s * W / 2, zc), (cx + q, y0, zc), .06, P, n=12) for q in (-.6, .6)]; [m.cyl((cx + q, s * (W / 2 + .1), zc), (cx + q, s * (W / 2 + .13), zc), .1, 'acero', n=14) for q in (-.6, .6)]
            for i in range(17):
                x = cx - .92 + i * .115; m.box((x, (y0 + y1) / 2 + s * .03, z + H / 2 + .07), (.026, 1.12, H - .85), P, .008)
                for k in range(4): m.box((x, y0 + s * (.2 + k * .28), z + H / 2 + .07), (.05, .1, H - .95), P, .02)
            for q in (-.46, .46): c = V((cx + q, y1 + s * .16, z + 1.0)); m.lathe([(.41, -.09), (.43, -.09), (.43, .09), (.41, .09)], 'acero', c, (0, s, 0), 26); [m.lathe([(r, .1), (r + .012, .1), (r + .012, .112), (r, .112)], 'acero', c, (0, s, 0), 24) for r in (.1, .18, .26, .34)]; m.cyl(c - V((0, .08, 0)), c + V((0, .08, 0)), .085, 'negro', n=16); [m.box(c + V((math.cos(a) * .21, 0, math.sin(a) * .21)), (.3, .015, .13), 'negro', .004, (.5, -a, 0)) for a in (0, 1.257, 2.513, 3.77, 5.027)]
    # conservador, relé Buchholz, respiradero de sílice
    cz = z + H + 1.28; m.cyl((-3.0, .55, cz), (.7, .55, cz), .47, P, n=36, bevel=.05); [m.lathe([(.44, 0), (.5, 0), (.5, .05), (.44, .05)], P, (x, .55, cz), (1, 0, 0), 36) for x in (-3.02, .67)]; m.bolts([(.72, .55 + math.cos(i / 16 * 6.283) * .47, cz + math.sin(i / 16 * 6.283) * .47) for i in range(16)], .018, .03, 'acero', (1, 0, 0))
    for x in (-2.35, .1): m.box((x, .55, (z + H + cz) / 2 - .3), (.1, .6, cz - z - H - .5), P, .01); m.box((x, .55, cz - .44), (.14, .84, .14), P, .02)
    m.cyl((.72, .55, cz), (.76, .55, cz), .16, 'cartel', n=24); m.tube([(-.9, .55, cz - .4), (-.9, .55, z + H + .55), (-.8, .5, z + H + .42), (-.2, .2, z + H + .36), (.1, .05, z + H + .1)], .05, P, 12); m.box((-.55, .38, z + H + .4), (.3, .2, .24), 'azul', .03); m.cyl((-.55, .27, z + H + .4), (-.55, .24, z + H + .4), .07, 'vidrio', n=16)
    m.tube([(-2.9, .1, cz), (-2.95, -.2, cz - .1), (-2.95, -.35, z + 2.2), (-2.95, -.35, z + 1.5)], .024, P, 8); m.cyl((-2.95, -.35, z + 1.05), (-2.95, -.35, z + 1.5), .09, 'vidrio', n=18); m.cyl((-2.95, -.35, z + 1.0), (-2.95, -.35, z + 1.06), .105, 'acero', n=18)
    # boquillas de alta y de baja, con pararrayos
    for i, x in enumerate((-1.75, 0, 1.75)):
        a = V((x, -.55, z + H + .08)); b = V((x * 1.22, -1.05, z + H + 2.35)); d = (b - a).normalized(); m.cyl(a, a + d * .5, .21, P, n=24, bevel=.02); m.cyl(a + d * .5, a + d * .56, .26, 'acero', n=24); m.insulator(a + d * .56, b, .22, 15, 'ceramica', .5); m.cyl(b, b + d * .2, .11, 'acero', n=20, bevel=.02); m.lathe([(.27, -.025), (.295, 0), (.27, .025), (.245, 0), (.27, -.025)], 'acero', b + d * .02, d, 24); m.cyl(b + d * .2, b + d * .42, .03, 'cobre', n=10)
        u = V((x * .62, .85 + .1, z + H + .08)); m.cyl(u, u + V((0, .06, .2)), .1, P, n=18); m.insulator(u + V((0, .06, .2)), u + V((0, .2, .82)), .12, 6, 'ceramica', .5); m.cyl(u + V((0, .2, .82)), u + V((0, .22, .98)), .025, 'cobre', n=8)
    # gabinete de control, placa, válvulas, escalera y ruedas
    m.box((L / 2 + .3, -.35, z + 1.25), (.46, 1.05, 1.5), P, .03, seg=2); m.box((L / 2 + .535, -.35, z + 1.25), (.02, .96, 1.4), P, .008); m.box((L / 2 + .56, -.02, z + 1.25), (.03, .05, .2), 'negro', .01); m.box((L / 2 + .55, -.35, z + 1.68), (.008, .34, .24), 'cartel', 0); [m.tube([(L / 2 + .3, -.7 + i * .14, z + .5), (L / 2 + .3, -.7 + i * .14, .33)], .03, 'negro', 8) for i in range(5)]
    m.box((L / 2 + .015, .75, z + 1.7), (.02, .55, .4), 'cartel', 0)
    for y in (.45, .95): m.tube([(L / 2 + .12, y, .7), (L / 2 + .12, y, z + H + .35)], .018, 'acero', 8)
    for i in range(10): m.cyl((L / 2 + .12, .45, .85 + i * .3), (L / 2 + .12, .95, .85 + i * .3), .012, 'acero', n=6)
    for x in (-2.2, 2.2): m.cyl((x, -W / 2 - .02, z + .3), (x, -W / 2 - .22, z + .3), .06, 'acero'); m.lathe([(.12, 0), (.14, .01), (.12, .02), (.1, .01), (.12, 0)], 'rojo', (x, -W / 2 - .3, z + .3), (0, 1, 0), 18); m.cyl((x, -W / 2 - .2, z + .3), (x, -W / 2 - .31, z + .3), .014, 'acero')
    for x in (-2.3, 2.3): [m.prism([(-.12, 0), (.12, 0), (.12, .2), (0, .3), (-.12, .2)], .04, P, Matrix.Translation((x, s * (W / 2 + .02), z + H - .5)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .01) for s in (-1, 1)]
    m.tube([(-2.4, -1.3, z + .2), (-2.6, -1.6, .4), (-2.7, -1.9, .33)], .012, 'cobre', 6); return m.done()

def legs(m, w, h, y=0, x=0, t=.09):
    for sx in (-1, 1):
        for sy in (-1, 1): m.bar((x + sx * w, y + sy * w, .12), (x + sx * w * .8, y + sy * w * .8, h), t, t, 'acero'); m.box((x + sx * w, y + sy * w, .13), (.24, .24, .025), 'acero', .005)
        n = max(1, int(h / .9)); [m.bar((x + sx * w * .95, y - w * .95, .2 + i * (h - .2) / n), (x + sx * w * .85, y + w * .85, .2 + (i + 1) * (h - .2) / n), .045, .045, 'acero') for i in range(n)]; [m.bar((x - w * .95, y + sx * w * .95, .2 + (i + 1) * (h - .2) / n), (x + w * .9, y + sx * w * .9, .2 + i * (h - .2) / n), .045, .045, 'acero') for i in range(n)]
    m.box((x, y, .06), (w * 2 + .6, w * 2 + .6, .24), 'concreto', .03)

def yard():
    m = Model('interruptor')                                        # interruptor SF6 de tanque vivo, tres polos
    for x in (-2.4, 2.4): legs(m, .26, 2.4, 0, x)
    m.box((0, 0, 2.5), (5.6, .42, .24), 'acero', .02); m.box((0, -.42, 1.5), (.9, .5, 1.3), 'pintura', .03, seg=2); m.box((0, -.68, 1.5), (.8, .012, 1.2), 'pintura', .004); m.box((.28, -.7, 1.5), (.04, .03, .18), 'negro', .01); m.box((-.1, -.69, 1.85), (.3, .006, .2), 'cartel', 0); m.cyl((0, -.3, 2.1), (0, -.1, 2.45), .06, 'acero')
    for x in (-2.4, 0, 2.4):
        m.cyl((x, 0, 2.6), (x, 0, 2.95), .16, 'acero', n=22, bevel=.02); m.insulator((x, 0, 2.95), (x, 0, 4.35), .17, 11, 'polimero'); m.cyl((x, 0, 4.35), (x, 0, 4.55), .15, 'acero', n=22, bevel=.02); m.insulator((x, 0, 4.55), (x, 0, 5.75), .21, 10, 'polimero', .55); m.cyl((x, 0, 5.75), (x, 0, 5.9), .17, 'acero', n=22, bevel=.02); m.box((x, .22, 5.84), (.1, .34, .02), 'acero', .004); m.box((x, -.22, 4.46), (.1, .34, .02), 'acero', .004)
    m.done()
    m = Model('seccionador')                                        # seccionador de doble apertura central, un polo
    legs(m, .26, 2.5); m.box((0, 0, 2.6), (.34, 2.5, .2), 'acero', .02)
    for y in (-1.05, 1.05): m.cyl((0, y, 2.7), (0, y, 2.86), .13, 'acero', n=20); m.insulator((0, y, 2.86), (0, y, 4.25), .15, 11); m.cyl((0, y, 4.25), (0, y, 4.36), .11, 'acero', n=18); m.box((0, y, 4.42), (.14, .22, .12), 'acero', .015)
    m.bar((0, -1.0, 4.44), (0, -.03, 4.44), .07, .035, 'cobre'); m.bar((0, 1.0, 4.44), (0, .03, 4.44), .07, .035, 'cobre'); m.box((0, 0, 4.44), (.1, .2, .1), 'acero', .02); m.cyl((.2, -.9, .8), (.2, -.9, 2.6), .022, 'acero', n=8); m.box((.24, -.9, 1.1), (.18, .22, .3), 'pintura', .02); m.done()
    m = Model('tc')                                                 # transformador de corriente
    legs(m, .24, 2.4); m.box((0, 0, 2.62), (.52, .52, .42), 'pintura', .03, seg=2); m.insulator((0, 0, 2.83), (0, 0, 4.35), .19, 12, 'ceramica', .55); m.lathe([(0, 0), (.2, 0), (.27, .1), (.27, .38), (.2, .48), (0, .5)], 'pintura', (0, 0, 4.35), n=26); m.cyl((0, -.48, 4.62), (0, .48, 4.62), .035, 'cobre', n=10); m.done()
    m = Model('pararrayos')
    legs(m, .2, 2.4); m.cyl((0, 0, 2.4), (0, 0, 2.55), .13, 'acero', n=18); m.insulator((0, 0, 2.55), (0, 0, 4.2), .13, 14, 'polimero'); m.lathe([(.3, -.02), (.32, 0), (.3, .02), (.28, 0), (.3, -.02)], 'acero', (0, 0, 4.02), n=26); [m.bar((0, 0, 4.2), (math.cos(a) * .3, math.sin(a) * .3, 4.02), .014, .014, 'acero', bevel=0) for a in (0, 2.09, 4.19)]; m.cyl((0, 0, 4.2), (0, 0, 4.36), .03, 'cobre', n=8); m.box((.1, 0, 1.4), (.12, .1, .16), 'pintura', .01); m.done()
    m = Model('apoyo_barra')
    legs(m, .24, 3.4); m.box((0, 0, 3.44), (.4, .4, .06), 'acero', .008); m.insulator((0, 0, 3.47), (0, 0, 5.1), .15, 12); m.box((0, 0, 5.16), (.2, .24, .1), 'acero', .015); m.done()
    m = Model('caseta')                                             # cuarto de control de bloque repellado
    w, d, h = 8.6, 5, 3.2; m.on(0, 0, 0, w + 1.2, d + 1.6, .2, 'concreto', .03); m.on(0, 0, .2, w, d, h, 'repello', .02); m.on(0, 0, .2, w + .03, d + .03, .5, 'azul', .01); m.on(0, -.1, h + .2, w + .9, d + 1.3, .22, 'concreto', .03); m.on(0, -.1, h + .42, w + .5, d + .9, .03, 'negro', 0)
    m.box((2.6, -d / 2 - .02, 1.35), (1.7, .06, 2.3), 'acero', .01); [m.box((2.6 + s * .41, -d / 2 - .06, 1.32), (.78, .04, 2.16), 'azul', .01) for s in (-1, 1)]; [m.box((2.6 + s * .41, -d / 2 - .085, .8 + i * .07), (.5, .01, .03), 'negro', 0) for i in range(6) for s in (-1, 1)]; m.box((2.5, -d / 2 - .1, 1.35), (.04, .05, .2), 'cromo', .01)
    for x in (-2.7, -.3): m.box((x, -d / 2 - .02, 2.1), (1.5, .08, 1), 'acero', .01); m.box((x, -d / 2 - .05, 2.1), (1.38, .04, .88), 'ventana', 0); m.box((x, -d / 2 - .08, 2.1), (.05, .03, .88), 'acero', .005); m.box((x, -d / 2 - .1, 1.57), (1.7, .24, .07), 'concreto', .012); [m.cyl((x - .62 + i * .155, -d / 2 - .16, 1.62), (x - .62 + i * .155, -d / 2 - .16, 2.6), .008, 'negro', n=5) for i in range(9)]
    m.box((2.6, -d / 2 - .1, 2.78), (.36, .14, .12), 'negro', .02); m.box((2.6, -d / 2 - .13, 2.71), (.28, .08, .03), 'luz', 0); m.box((-3.6, -d / 2 - .04, 2.4), (.5, .012, .36), 'cartel', 0); m.box((w / 2 + .22, .8, 1.1), (.4, .95, .75), 'blanco', .03, seg=2); m.lathe([(.28, 0), (.3, .02), (.28, .04), (.26, .02), (.28, 0)], 'negro', (w / 2 + .42, .65, 1.1), (1, 0, 0), 22); m.box((w / 2 + .1, 1.7, 1.5), (.2, .5, .7), 'pintura', .02)
    A = [(-2.2, -.9), (.6, -.9)]; q = [(-1.9, -d / 2 - .012, 2.72), (-.1 - .0, -d / 2 - .012, 2.72), (-.1, -d / 2 - .012, 3.08), (-1.9, -d / 2 - .012, 3.08)]; m.quad(*[(x - .5, y, z) for x, y, z in q], 'logo', [(0, 0), (1, 0), (1, 1), (0, 1)]); m.done()

def pole():
    """poste de concreto con cruceta de madera, aisladores de espiga, cortacircuitos, pararrayos y transformador de 50 kVA"""
    def base(m, H=11.2):
        m.cyl((0, 0, -.3), (0, 0, H), .2, 'concreto', .12, n=20); [m.cyl((-.21 + z * .007, 0, z), (.21 - z * .007, 0, z), .014, 'negro', n=6) for z in [1.2 + i * .5 for i in range(19)]]; m.box((0, -.19, 2.1), (.16, .012, .22), 'cartel', 0)
        for zc, L in ((H - .45, 2.5),):
            for s in (-1, 1): m.box((s * .17, 0, zc), (.1, L, .13), 'madera', .012)
            for y in (-1.12, -.45, .45, 1.12): m.cyl((-.24, y, zc), (.24, y, zc), .012, 'acero', n=6)
            for s in (-1, 1): m.bar((.24, s * .82, zc - .02), (.17, s * .03, zc - .72), .045, .012, 'acero', bevel=0); m.box((0, s * .02, zc), (.5, .06, .06), 'acero', .008)
        for y in (-1.12, .42, 1.12): z = H - .385; m.cyl((.17, y, z), (.17, y, z + .16), .016, 'acero', n=8); m.lathe([(0, .3), (.045, .295), (.055, .27), (.042, .25), (.06, .225), (.1, .2), (.105, .15), (.075, .165), (.07, .12), (.085, .06), (.05, .08), (.03, 0), (0, 0)], 'ceramica', (.17, y, z + .08), n=20)
        z = 7.7                                                      # secundario en percha
        for k in range(3): c = V((.19 - .0, 0, z - k * .22)); m.lathe([(.02, -.045), (.045, -.045), (.03, -.012), (.03, .012), (.045, .045), (.02, .045)], 'ceramica', c + V((.05, 0, 0)), n=14)
        m.box((.17, 0, z - .22), (.03, .06, .72), 'acero', .005); m.cyl((.24, 0, z - .6), (.24, 0, z + .16), .009, 'acero', n=6); [m.lathe([(r, -.02), (r + .012, -.02), (r + .012, .02), (r, .02)], 'acero', (0, 0, q), n=18) for q, r in ((z + .1, .148), (z - .5, .155), (6.4, .165))]
        m.box((.2, 0, 6.38), (.08, .1, .1), 'negro', .01); m.cyl((.03, .19, .1), (.03, .15, 9), .012, 'cobre', n=5); return m
    base(Model('poste')).done(); m = base(Model('poste_trafo')); c = V((.02, .62, 8.15))
    m.box((0, .24, 8.62), (.1, .3, .08), 'acero', .01); m.box((0, .24, 7.95), (.1, .3, .08), 'acero', .01); m.lathe([(0, -.55), (.27, -.55), (.3, -.52), (.3, .42), (.315, .43), (.315, .47), (.3, .48), (.24, .56), (0, .6)], 'pintura', c, n=32); [m.box(c + V((math.cos(a) * .325, math.sin(a) * .325, -.05)), (.09, .012, .8), 'pintura', .003, (0, 0, a)) for a in [2.0 + i * .28 for i in range(9)]]
    for s in (-1, 1): p = c + V((s * .13, .02, .55)); m.insulator(p, p + V((s * .05, 0, .34)), .075, 5, 'ceramica'); m.cyl(p + V((s * .05, 0, .34)), p + V((s * .055, 0, .42)), .014, 'cobre', n=6)
    for k in range(3): p = c + V((.3, -.12 + k * .12, .2)); m.cyl(p, p + V((.08, 0, 0)), .03, 'ceramica'); m.cyl(p + V((.08, 0, 0)), p + V((.13, 0, 0)), .015, 'cobre', n=6)
    m.box(c + V((.31, 0, -.25)), (.012, .2, .1), 'cartel', 0); m.box(c + V((.0, .325, -.1)), (.26, .012, .16), 'cartel', 0)
    for y in (-.75, .78):                                             # cortacircuito fusible y pararrayos
        a = V((-.26, y, 10.45)); m.box(a + V((.06, 0, 0)), (.1, .05, .05), 'acero', .006); m.insulator(a + V((-.05, 0, -.2)), a + V((-.12, 0, .2)), .06, 6, 'ceramica'); m.cyl(a + V((-.2, 0, -.19)), a + V((-.24, 0, .17)), .014, 'madera', n=8); m.box(a + V((-.14, 0, .2)), (.16, .04, .03), 'cobre', .004); m.box(a + V((-.12, 0, -.21)), (.16, .04, .03), 'cobre', .004)
    m.insulator((-.24, .35, 9.75), (-.24, .35, 10.15), .055, 6, 'polimero'); m.box((-.13, .3, 9.78), (.24, .05, .04), 'acero', .004)
    for a, b in (((-.46, .78, 10.24), c + V((.18, .02, .97))), ((-.2, .35, 10.15), c + V((-.18, .02, .97)))): a, b = V(a), V(b); m.tube([a.lerp(b, t / 10) - V((0, 0, .35 * 4 * (t / 10) * (1 - t / 10))) for t in range(11)], .008, 'negro', 5)
    m.tube([c + V((.43, 0, .2)), c + V((.5, -.2, .0)), V((.3, -.05, 7.75))], .014, 'negro', 6); m.done()
    m = Model('luminaria')                                           # brazo y luminaria LED
    m.tube([(0, 0, 0), (0, -.5, .28), (0, -1.1, .46), (0, -1.75, .5)], .03, 'acero', 10); m.box((0, 0, 0), (.1, .06, .3), 'acero', .01); m.prism([(-.33, -.03), (.33, -.03), (.33, .02), (.2, .075), (-.25, .075), (-.33, .03)], .27, 'pintura', Matrix.Translation((0, -2.02, .5)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .012); m.box((0, -2.05, .465), (.2, .46, .012), 'luz', 0); [m.box((0, -1.86 - i * .06, .585), (.2, .015, .03), 'pintura', 0) for i in range(5)]; m.cyl((0, -1.8, .57), (0, -1.8, .65), .04, 'azul', n=14); m.done()

def meter():
    """murete de medición: bajante recta a la base del medidor, tablero aparte y varilla de tierra. Ninguna pieza comparte sitio con otra"""
    m = Model('murete'); R = 'repello'; T = 'aluminio'; m.on(0, .02, -.1, 2.9, .75, .2, 'concreto', .02); m.on(0, 0, .1, 2.3, .4, 2.05, R, .02, seg=2); m.on(0, 0, .1, 2.33, .43, .32, 'concreto', .012); m.on(0, 0, 2.15, 2.62, .72, .1, 'concreto', .02, seg=2); m.prism([(-1.31, 0), (1.31, 0), (1.31, .02), (0, .05), (-1.31, .02)], .7, 'concreto', Matrix.Translation((0, 0, 2.25)), .008)
    f = -.2; cx, cz = .02, 1.55; front = lambda pts, r, h, mat=T: [m.lathe([(r, 0), (r, h * .6), (r * .75, h), (0, h)], mat, q, (0, -1, 0), 14) for q in pts]
    # base: caja, tapa de abajo con sus cuatro tornillos, aro y precinto
    m.box((cx, f - .075, cz - .08), (.42, .15, .74), 'pintura', .012, seg=2); m.box((cx, f - .156, cz - .33), (.39, .014, .2), 'pintura', .004); m.box((cx, f - .158, cz - .215), (.42, .02, .016), 'pintura', .004); front([(cx + a * .17, f - .163, cz + b) for a in (-1, 1) for b in (-.265, -.395)], .0095, .006)
    m.lathe([(.146, 0), (.186, 0), (.191, .01), (.191, .03), (.183, .039), (.15, .041), (.146, .038)], T, (cx, f - .15, cz), (0, -1, 0), 72); m.box((cx, f - .17, cz - .192), (.05, .028, .03), T, .006); m.tube([(cx + .012, f - .186, cz - .198), (cx + .02, f - .19, cz - .225), (cx + .012, f - .186, cz - .25)], .0022, 'cobre', 5); m.box((cx + .012, f - .186, cz - .262), (.02, .008, .026), 'rojo', .003)
    m.lathe([(.146, .035), (.146, .05), (.0, .05)], 'negro', (cx, f - .15, cz), (0, -1, 0), 40); m.quad((cx - .12, f - .1642, cz - .395), (cx + .02, f - .1642, cz - .395), (cx + .02, f - .1642, cz - .313), (cx - .12, f - .1642, cz - .313), 'placa', [(0, 0), (1, 0), (1, 1), (0, 1)]); front([(cx + a * .185, f - .15, cz + .255) for a in (-1, 1)], .008, .006)
    # bajante: del capacete entra recta a la caja; donde cruza la losa lleva collarín arriba y abajo
    X, y = cx, f - .085; m.cyl((X, y, 1.8), (X, y, 5.2), .038, T, n=28); m.lathe([(.04, 0), (.062, 0), (.062, .035), (.05, .05), (.04, .05)], T, (X, y, 1.838), n=32)
    for z, h in ((2.128, .022), (2.3, .03)): m.lathe([(.039, 0), (.07, 0), (.07, h * .6), (.05, h), (.039, h)], T, (X, y, z), n=32)
    m.lathe([(.039, 0), (.05, .004), (.05, .126), (.039, .13)], T, (X, y, 3.2), n=28); m.lathe([(.0385, -.013), (.046, -.013), (.046, .013), (.0385, .013)], T, (X, y, 2.0), n=28); m.box((X, f - .02, 2.0), (.15, .044, .026), T, .003)
    m.lathe([(.04, 0), (.055, .02), (.062, .08), (.05, .15), (0, .19)], T, (X, y, 5.2), n=24); m.box((X, y - .08, 5.27), (.1, .12, .1), T, .025, seg=2)
    for i in (-1, 0, 1): m.tube([(X + i * .025, y - .11, 5.24), (X + i * .05, y - .23, 5.2), (X + i * .08, y - .27, 5.32), (X + i * .1, y - .21, 5.55)], .009, 'negro', 6)
    # tablero de interruptores, a un lado: queda libre el espacio donde trabaja el técnico
    tx, tz = .86, 1.4; m.box((tx, f - .05, tz), (.38, .1, .58), 'pintura', .01, seg=2); m.box((tx, f - .104, tz), (.3, .008, .5), 'pintura', .003); m.box((tx, f - .11, tz + .03), (.236, .006, .36), 'plastico', .002)
    [m.box((tx + a * .055, f - .121, tz + .15 - i * .055), (.094, .018, .044), 'negro', .004) for i in range(6) for a in (-1, 1)]; [m.box((tx + a * (.028 if (i + (a > 0)) % 5 else .048), f - .136, tz + .15 - i * .055), (.028, .014, .016), 'cartel', .003) for i in range(6) for a in (-1, 1)]; m.box((tx, f - .118, tz + .222), (.12, .022, .036), 'negro', .005)
    m.at = Matrix.Translation((tx + .194, f - .1, tz)) @ Matrix.Rotation(math.radians(-112), 4, 'Z') @ Matrix.Translation((-.19, 0, 0)); m.box((0, 0, 0), (.37, .014, .57), 'pintura', .005); m.box((0, .0105, .04), (.22, .003, .32), 'cartel', 0); m.box((-.15, -.013, 0), (.03, .018, .06), 'negro', .005); m.at = Matrix()
    zt = 1.135; m.cyl((cx + .205, f - .06, zt), (tx - .185, f - .06, zt), .02, T, n=20); [m.lathe([(.021, 0), (.032, 0), (.032, .02), (.021, .02)], T, (q, f - .06, zt), (1, 0, 0), 24) for q in (cx + .21, tx - .21)]
    m.cyl((tx + .06, f - .05, .12), (tx + .06, f - .05, 1.115), .021, T, n=20); [(m.lathe([(.0215, -.011), (.028, -.011), (.028, .011), (.0215, .011)], T, (tx + .06, f - .05, z), n=20), m.box((tx + .06, f - .014, z), (.1, .03, .022), T, .003)) for z in (.55, .9)]
    # tierra física: baja recta, sujeta a la pared, hasta la varilla
    gx = cx - .14; m.tube([(gx, f - .05, 1.115), (gx, f - .03, 1.06), (gx, f - .024, .98), (gx, f - .024, .5), (gx, f - .05, .36), (gx, f - .12, .2), (gx, f - .15, .13)], .0055, 'cobre', 8); [m.box((gx, f - .012, z), (.045, .026, .014), T, .002) for z in (.6, .92)]; m.cyl((gx, f - .16, -.1), (gx, f - .16, .17), .009, 'cobre', n=10); m.box((gx, f - .155, .12), (.032, .034, .03), 'cobre', .004)
    m.quad((.3, f - .006, .6), (.58, f - .006, .6), (.58, f - .006, .805), (.3, f - .006, .805), 'aviso', [(0, 0), (1, 0), (1, 1), (0, 1)])
    m.box((.5, f - .012, 1.96), (.36, .02, .13), 'azul', .004); m.quad((.36, f - .0245, 1.933), (.64, f - .0245, 1.933), (.64, f - .0245, 1.987), (.36, f - .0245, 1.987), 'logo', [(0, 0), (1, 0), (1, 1), (0, 1)]); m.done()
    m = Model('medidor_cara'); y = f - .235; m.lathe([(.128, 0), (.128, .02), (.125, .024)], 'plastico', (cx, y + .024, cz), (0, -1, 0), 64); m.lathe([(.134, .0), (.134, .05), (.13, .055), (.12, .0)], 'plastico', (cx, y + .07, cz), (0, -1, 0), 64)
    n = 64; bm = bmesh.new(); u = bm.loops.layers.uv.new('uv'); fc = bm.faces.new([bm.verts.new((cx + math.cos(i / n * 6.283185) * .124, y - .001, cz + math.sin(i / n * 6.283185) * .124)) for i in range(n)])
    for i, l in enumerate(fc.loops): l[u].uv = (.5 + math.cos(i / n * 6.283185) * .5, .5 + math.sin(i / n * 6.283185) * .5)
    m.take(bm, 'caratula', keepuv=True); m.done()
    # el vidrio cabe dentro del aro: ya no lo atraviesa
    m = Model('medidor_vidrio'); m.lathe([(.14, 0), (.14, .068), (.137, .086), (.128, .1), (.112, .108), (.06, .113), (0, .114)], 'cristal', (cx, f - .185, cz), (0, -1, 0), 64); m.done()

def build(): tx(); yard(); pole(); meter()
