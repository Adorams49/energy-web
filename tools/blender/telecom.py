"""Sitio de telecomunicaciones y obra civil. Frente hacia -y, suelo en z = 0."""
import math
from lib import *

def build():
    m = Model('antena')                                             # panel sectorial con radomo, soportes, RRU y puentes
    m.cyl((0, 0, -1.55), (0, 0, 1.55), .045, 'acero', n=16); O = [(-.15, -.06), (-.15, .02), (-.12, .055), (.12, .055), (.15, .02), (.15, -.06), (.11, -.1), (-.11, -.1)]
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y - .28, -1.2)) for x, y in O]); g = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, 2.4), verts=[v for v in g['geom'] if isinstance(v, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.014, segments=2, affect='EDGES'); m.take(bm, 'blanco', smooth=True)
    for z in (-1.205, 1.205): m.box((0, -.3, z), (.27, .13, .03), 'plastico', .008)
    for z in (-.85, .85): m.box((0, -.12, z), (.1, .22, .05), 'acero', .008); m.box((0, 0, z), (.16, .14, .07), 'acero', .01); m.bolts([(s * .06, .07, z) for s in (-1, 1)], .012, .02, 'acero', (0, 1, 0))
    m.box((0, .2, .25), (.32, .16, .5), 'blanco', .02, seg=2); [m.box((-.13 + i * .037, .3, .25), (.01, .05, .46), 'blanco', .003) for i in range(8)]; m.box((0, .1, .25), (.12, .06, .3), 'acero', .008)
    for i in range(4): x = -.09 + i * .06; m.tube([(x, .2, 0), (x, .17, -.35), (x * .7, -.05, -.95), (x, -.22, -1.38), (x, -.28, -1.22)], .011, 'negro', 6); m.cyl((x, -.28, -1.24), (x, -.28, -1.2), .016, 'cromo', n=10)
    m.done()
    m = Model('parabola')                                           # antena de microondas con radomo y unidad exterior
    m.lathe([(0, 0), (.2, .02), (.45, .1), (.6, .2), (.62, .24), (.62, .62), (.6, .64)], 'blanco', (0, -.35, 0), (0, -1, 0), 48); m.lathe([(.6, .64), (.58, .655), (.3, .69), (0, .7)], 'cartel', (0, -.35, 0), (0, -1, 0), 48); m.lathe([(.625, .6), (.64, .61), (.64, .645), (.625, .655)], 'acero', (0, -.35, 0), (0, -1, 0), 48)
    m.cyl((0, 0, -.8), (0, 0, .8), .055, 'acero', n=18); m.box((0, -.18, 0), (.2, .36, .24), 'acero', .02); m.box((0, -.22, 0), (.44, .06, .44), 'acero', .015); m.box((.0, -.12, -.34), (.26, .2, .28), 'blanco', .03, seg=2); [m.box((-.1 + i * .04, .0, -.34), (.012, .05, .25), 'blanco', 0) for i in range(6)]; [m.bar((s * .3, -.5, .3), (0, .0, .55), .022, .022, 'acero') for s in (-1, 1)]; m.tube([(0, -.1, -.5), (0, .05, -.7), (0, .1, -1.1)], .014, 'negro', 7); m.done()
    m = Model('gabinete')                                           # gabinete de radiobase como el de las fotos
    m.on(0, 0, 0, 1.0, .95, .12, 'negro', .01); m.on(0, 0, .12, .92, .86, 1.5, 'blanco', .02, seg=2); m.on(0, -.01, 1.62, 1.0, .96, .07, 'blanco', .02, seg=2); m.box((0, -.435, .86), (.85, .03, 1.42), 'blanco', .012, seg=2)
    for i in range(11): m.box((-.02, -.455, 1.1 + i * .035), (.52 - max(0, i - 6) * .05, .012, .014), 'negro', 0)
    m.box((.35, -.462, .85), (.05, .03, .2), 'negro', .012); [m.cyl((-.425, -.43, z), (-.425, -.43, z + .12), .016, 'acero', n=8) for z in (.3, .8, 1.3)]; m.box((-.2, -.453, .55), (.22, .006, .16), 'cartel', 0); m.box((.12, -.453, .5), (.1, .006, .09), 'amarillo', 0); [m.box((s * .465, 0, 1.0 + i * .05), (.012, .5, .016), 'negro', 0) for i in range(8) for s in (-1, 1)]; [m.tube([(-.25 + i * .12, .3, .1), (-.25 + i * .12, .3, -.05)], .03, 'plastico', 8) for i in range(4)]; m.done()
    m = Model('planta')                                             # generador insonorizado
    m.on(0, 0, 0, 2.7, 1.15, .34, 'negro', .02); m.on(0, 0, .34, 2.6, 1.08, 1.25, 'blanco', .06, seg=3); m.on(0, 0, .5, 2.61, 1.09, .14, 'azul', 0)
    for x in (-.75, .1): m.box((x, -.545, .98), (.78, .02, .95), 'blanco', .012); m.box((x + .28, -.56, 1.0), (.05, .025, .13), 'negro', .01)
    [m.box((.92, -.55, .66 + i * .06), (.55, .015, .03), 'negro', 0) for i in range(12)]; [m.box((1.305, 0, .66 + i * .06), (.012, .8, .03), 'negro', 0) for i in range(12)]; m.tube([(-.9, .2, 1.58), (-.9, .2, 1.95), (-1.05, .2, 2.05)], .05, 'cromo', 12); m.done()
    m = Model('bastidor')                                           # escalerilla horizontal de cables con techo de rejilla
    for x in (0, 3): m.cyl((x, 0, 0), (x, 0, 2.6), .05, 'acero', n=14); m.box((x, 0, .03), (.24, .24, .04), 'acero', .006)
    for y in (-.25, .25): m.bar((-.3, y, 2.5), (3.4, y, 2.5), .05, .05, 'acero')
    [m.bar((-.25 + i * .3, -.25, 2.5), (-.25 + i * .3, .25, 2.5), .03, .03, 'acero') for i in range(13)]; [m.cyl((-.3, -.18 + i * .07, 2.55), (3.4, -.18 + i * .07, 2.55), .022, 'negro', n=8) for i in range(6)]; m.box((1.55, 0, 2.75), (3.7, .62, .02), 'acero', 0); [m.bar((x, s * .28, 2.5), (x, s * .28, 2.75), .02, .02, 'acero') for x in (0, 1.5, 3) for s in (-1, 1)]; m.done()
    m = Model('cerca')                                              # tramo de malla ciclón de 3 m con alambre de púas
    m.cyl((0, 0, -.1), (0, 0, 2.3), .032, 'acero', n=10); m.lathe([(.034, 0), (.034, .02), (0, .05)], 'acero', (0, 0, 2.3), n=10); [m.cyl((0, 0, z), (3, 0, z), .017, 'acero', n=8) for z in (.08, 2.12)]; m.bar((0, 0, 2.3), (0, -.3, 2.62), .025, .025, 'acero'); m.quad((0, 0, .05), (3, 0, .05), (3, 0, 2.12), (0, 0, 2.12), 'malla', [(0, 0), (30, 0), (30, 20.7), (0, 20.7)])
    for i in range(3): y, z = -.08 - i * .1, 2.39 + i * .1; m.cyl((0, y, z), (3, y, z), .004, 'acero', n=4); [m.box((k * .15, y, z), (.004, .03, .03), 'acero', 0, (.8, .3, .4)) for k in range(20)]
    m.on(0, 0, -.2, .3, .3, .22, 'concreto', .02); m.done()
    m = Model('cimiento')                                           # zapata, pedestales con pernos y encofrado abierto
    m.on(0, 0, -.35, 13, 13, .3, 'tierra', 0); m.on(0, 0, -.1, 10.4, 10.4, .42, 'concreto', .04)
    for a in (-1, 1):
        for b in (-1, 1): x, y = a * 3, b * 3; m.on(x, y, .3, 1.35, 1.35, 1.05, 'concreto', .05); m.on(x, y, 1.35, .85, .85, .05, 'acero', .008); m.on(x, y, 1.4, .6, .6, .035, 'acero', .006); [m.cyl((x + c * .32, y + d * .32, 1.3), (x + c * .32, y + d * .32, 1.62), .025, 'acero', n=8) for c in (-1, 1) for d in (-1, 1)]; [m.cyl((x + c * .32, y + d * .32, 1.4), (x + c * .32, y + d * .32, 1.445), .05, 'acero', n=6) for c in (-1, 1) for d in (-1, 1)]
    [m.box((i * 2.6, s * 5.2, .1), (.008, .012, .42), 'negro', 0) for i in (-1, 0, 1) for s in (-1, 1)]; m.done()
    m = Model('armado')                                             # parrilla de varilla con encofrado, columnas y separadores
    n = 22; [m.cyl((-3.3 + i * .3, -3.4, .16), (-3.3 + i * .3, 3.4, .16), .011, 'varilla', n=5) for i in range(n + 1)]; [m.cyl((-3.4, -3.3 + i * .3, .182), (3.4, -3.3 + i * .3, .182), .011, 'varilla', n=5) for i in range(n + 1)]; [m.cyl((-3.3 + i * .3, -3.4, .42), (-3.3 + i * .3, 3.4, .42), .011, 'varilla', n=5) for i in range(n + 1)]; [m.cyl((-3.4, -3.3 + i * .3, .442), (3.4, -3.3 + i * .3, .442), .011, 'varilla', n=5) for i in range(n + 1)]
    for a in (-1, 1):
        for b in (-1, 1):
            x, y = a * 2, b * 2; [m.cyl((x + c * .32, y + d * .32, .1), (x + c * .32, y + d * .32, 2.1), .013, 'varilla', n=6) for c in (-1, 0, 1) for d in (-1, 0, 1) if c or d]
            for k in range(9): z = .55 + k * .17; [m.cyl((x + p[0] * .34, y + p[1] * .34, z), (x + q[0] * .34, y + q[1] * .34, z), .007, 'varilla', n=5) for p, q in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1)))]
    for s in (-1, 1): m.box((0, s * 3.62, .3), (7.4, .035, .62), 'madera', .004); m.box((s * 3.62, 0, .3), (.035, 7.4, .62), 'madera', .004); [m.box((-3.2 + i * 1.6, s * 3.68, .25), (.08, .08, .75), 'madera', .006) for i in range(5)]; [m.bar((-3.2 + i * 1.6, s * 3.7, .5), (-3.2 + i * 1.6, s * 4.25, 0), .06, .04, 'madera') for i in range(5)]; [m.box((s * 3.68, -3.2 + i * 1.6, .25), (.08, .08, .75), 'madera', .006) for i in range(5)]
    m.on(0, 0, -.05, 7.3, 7.3, .1, 'concreto', 0); m.done()
    m = Model('reflector')                                          # torre de luz de obra
    [m.bar((math.cos(a) * .7, math.sin(a) * .7, 0), (0, 0, 1.1), .035, .035, 'amarillo') for a in (.5, 2.6, 4.7)]; m.cyl((0, 0, .5), (0, 0, 2.5), .032, 'amarillo', n=12); m.cyl((0, 0, 2.3), (0, 0, 3.5), .024, 'cromo', n=12); m.box((0, 0, 3.5), (1.1, .05, .05), 'amarillo', .008)
    for s in (-1, 1): m.box((s * .36, -.06, 3.6), (.42, .12, .32), 'negro', .02, (-.35, 0, 0)); m.box((s * .36, -.128, 3.575), (.36, .012, .26), 'luz', 0, (-.35, 0, 0)); [m.box((s * .36 - .15 + i * .06, .02, 3.62), (.012, .06, .26), 'negro', 0, (-.35, 0, 0)) for i in range(6)]
    m.done()
    m = Model('materiales')                                         # bloques, sacos, tablones y caja de herramientas
    m.on(0, 0, 0, 1.25, 1.1, .13, 'madera', .01); [m.on(-.4 + i * .41, -.38 + j * .19 * 1.02 * 2, .13 + k * .205, .4, .36, .2, 'bloque', .008) for i in range(3) for j in range(3) for k in range(4) if not (k == 3 and (i + j) % 2)]
    m.on(1.7, 0, 0, 1.2, 1.0, .12, 'madera', .01); [m.box((1.45 + (i % 2) * .52 + (k % 2) * .03, -.25 + (i // 2) * .5, .2 + k * .14), (.5, .44, .14), 'cartel', .05, (0, 0, .04 * ((i + k) % 3 - 1)), 3) for i in range(4) for k in range(4)]
    [m.on(3.4, -.4 + i * .23, .0 + 0 * i, 3.0, .21, .045, 'madera', .004) for i in range(4)]; [m.on(3.4, -.3 + i * .23, .05, 3.0, .21, .045, 'madera', .004, .02) for i in range(3)]; m.on(1.0, -1.1, 0, .62, .3, .26, 'azul', .02, .3, 2); m.box((1.0, -1.1, .3), (.2, .03, .05), 'negro', .01, (0, 0, .3)); m.done()
    # tarimas cargadas: bloques con flejes, sacos de cemento y cajas de equipo; carrete de cable
    def tarima(m): [m.on(0, y, 0, 1.2, .09, .1, 'madera', .006) for y in (-.45, 0, .45)]; [m.on(-.54 + i * .18, 0, .1, .13, 1.0, .022, 'madera', .003) for i in range(7)]
    m = Model('tarima_bloque'); tarima(m); [m.on(-.4 + i * .4, -.4 + j * .2, .122 + k * .2, .392, .194, .196, 'bloque', .006) for i in range(3) for j in range(5) for k in range(5)]
    for x in (-.4, .4): m.box((x, 0, 1.126), (.03, 1.0, .004), 'negro', 0); [m.box((x, a * .5, .62), (.03, .004, 1.0), 'negro', 0) for a in (-1, 1)]
    m.done(); m = Model('tarima_sacos'); tarima(m)
    [m.box((-.29 + i * .58 + (k % 2) * .02, -.33 + j * .33, .19 + k * .135), (.56, .32, .138), 'cartel', .045, (0, 0, .03 * ((i * 2 + j + k) % 3 - 1)), 3) for i in range(2) for j in range(3) for k in range(6)]; [m.box((-.29 + i * .58, -.33 + j * .33, .19 + 5 * .135 + .07), (.24, .14, .004), 'azul', 0) for i in range(2) for j in range(3)]; m.done()
    m = Model('tarima_cajas'); tarima(m); m.on(-.02, 0, .122, 1.06, .9, .72, 'madera', .01); [m.on(x, 0, .122, .07, .93, .75, 'madera', .006) for x in (-.5, 0, .46)]; m.on(-.2, -.05, .872, .56, .6, .34, 'azul', .015); m.box((-.2, -.353, 1.04), (.3, .006, .12), 'cartel', 0); m.on(.32, .1, .872, .34, .5, .26, 'pintura', .015); m.done()
    m = Model('carrete'); r, w = .78, .86
    for a in (-1, 1): m.lathe([(.05, 0), (r, 0), (r, .06), (.05, .06)], 'madera', (0, a * w / 2 - .03, r), (0, 1, 0), 40, smooth=False); m.lathe([(r * .6, 0), (r * .63, .008), (r * .6, .016)], 'acero', (0, a * (w / 2 + .03) - .008, r), (0, 1, 0), 30); m.bolts([(math.cos(q) * r * .3, a * (w / 2 + .03), r + math.sin(q) * r * .3) for q in (0, 1.57, 3.14, 4.71)], .03, .03, 'acero', (0, a, 0))
    m.lathe([(.56 + (.016 if i % 2 else 0), -w / 2 + .03 + i * (w - .06) / 34) for i in range(35)], 'negro', (0, 0, r), (0, 1, 0), 32); m.done()
    m = Model('tablilla')                                           # tablilla con plano para quien supervisa
    m.box((0, 0, 0), (.235, .32, .006), 'madera', .002); m.box((0, -.005, .0045), (.21, .29, .002), 'cartel', 0); m.box((0, .145, .009), (.09, .03, .012), 'cromo', .003); m.done()
    m = Model('cono'); m.on(0, 0, 0, .36, .36, .03, 'negro', .008); m.lathe([(.14, .03), (.1, .24), (.075, .38), (.03, .68), (.022, .7), (0, .7)], 'naranja', n=22); m.lathe([(.1045, .22), (.083, .345)], 'cartel', n=22); m.lathe([(.066, .44), (.049, .56)], 'cartel', n=22); m.done()
