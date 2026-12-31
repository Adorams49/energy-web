#!/usr/bin/env python3
"""
Energy: generador del sitio.

Lee data/site.json (contacto, galería, valores), data/services.json (servicios) y src/home.html,
y escribe index.html, servicios/*.html, 404.html, las redirecciones de las direcciones viejas,
sitemap.xml y robots.txt.

Uso:  python build.py      (o doble clic en build.bat, que además compila el JavaScript)
"""
import hashlib
import html
import json
import re
from datetime import date
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).parent
load = lambda n: json.loads((ROOT / "data" / n).read_text(encoding="utf-8"))
SITE, SERVICES = load("site.json"), load("services.json")
DOMAIN, PAGES_BASE = SITE["domain"], "/energy-web/"      # PAGES_BASE: carpeta en github.io mientras no haya dominio
esc = lambda s: html.escape(str(s), quote=True)
glue = lambda t: re.sub(r"(\d) (kV|V)\b", "\\1\u00a0\\2", t)      # que "138 kV" nunca se parta en dos líneas
ld = lambda d: '<script type="application/ld+json">' + json.dumps(d, ensure_ascii=False).replace("</", "<\\/") + "</script>"


def version():
    """Cambia solo cuando cambian los estilos o el JavaScript: obliga al navegador a bajar lo nuevo."""
    h = hashlib.sha1()
    for f in ("assets/css/style.css", "assets/js/main.js", "assets/js/engine.js"):
        p = ROOT / f
        if p.exists():
            h.update(p.read_bytes().replace(b"\r\n", b"\n"))
    return h.hexdigest()[:8]


V = version()
OG = f'{DOMAIN}/assets/img/og.jpg?v={hashlib.sha1((ROOT / "assets/img/og.jpg").read_bytes()).hexdigest()[:8]}'      # al cambiar la imagen cambia la dirección: WhatsApp guarda la anterior


# ---------------------------------------------------------------- fragmentos
# el hilo del 3D se pide desde el encabezado: empieza a bajar junto con los estilos
BOOT = f"""<script>if('transferControlToOffscreen'in HTMLCanvasElement.prototype)try{{window.__worker=new Worker('assets/js/engine.js?v={V}',{{type:'module'}})}}catch(e){{}}</script>
  """
P_ = json.loads((ROOT / "src/portada.json").read_text(encoding="utf-8"))
_c = lambda n: f'srcset="assets/img/{n}-s.avif {P_[n]["s"]}w, assets/img/{n}.avif {P_[n]["w"]}w" type="image/avif"'
COVER = f"""<style>.trip__pin{{background:url({P_['portada']['tiny']}) center/cover}}@media (max-aspect-ratio:95/100){{.trip__pin{{background-image:url({P_['portada-v']['tiny']})}}}}</style>
    <picture class="trip__still" aria-hidden="true"><source media="(max-aspect-ratio: 95/100)" sizes="100vw" {_c('portada-v')}><source media="(max-aspect-ratio: 95/100)" srcset="assets/img/portada-v.webp"><source sizes="100vw" {_c('portada')}><img src="assets/img/portada.webp" alt="" width="1920" height="1080" fetchpriority="high"></picture>"""


def img(p, name, alt, sizes, lazy=True, cls=""):
    from struct import unpack
    b = (ROOT / f"assets/img/{name}.webp").read_bytes()[:30]      # tamaño real, leído del encabezado WebP (VP8)
    w, h = (v & 0x3FFF for v in unpack("<HH", b[26:30]))
    small = f"{p}assets/img/{name}-s.webp 800w, " if w > 800 else ""
    return (f'<img src="{p}assets/img/{name}.webp" srcset="{small}{p}assets/img/{name}.webp {w}w" sizes="{sizes}" alt="{esc(alt)}" '
            f'width="{w}" height="{h}"{" loading=lazy" if lazy else " fetchpriority=high"}{f" class={cls}" if cls else ""} decoding="async">')


def head(p, title, desc, path, extra=""):
    url = f"{DOMAIN}/{path}"
    return f"""  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}">
  <meta name="theme-color" content="#0b1e66">
  <link rel="canonical" href="{url}">
  <meta property="og:site_name" content="{esc(SITE['name'])}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_HN">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{OG}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="{p}assets/img/favicon.svg">
  <link rel="icon" type="image/png" sizes="192x192" href="{p}assets/img/favicon.png">
  <link rel="apple-touch-icon" href="{p}assets/img/favicon.png">
  <link rel="preload" href="{p}assets/fonts/saira.woff2" as="font" type="font/woff2" crossorigin>
  <script>document.documentElement.classList.add('js')</script>
  <link rel="stylesheet" href="{p}assets/css/style.css?v={V}">
  {extra}"""


def nav(p, here=""):
    h = f"{p}index.html" if p else ""
    cur = lambda i: ' aria-current="page"' if i == here else ""
    return f"""<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="nav" id="nav">
  <a class="nav__logo" href="{h}#inicio" aria-label="Energy, inicio"><img class="nav__c" src="{p}assets/img/logo.svg" alt="" width="134" height="24"><img class="nav__w" src="{p}assets/img/logo-white.svg" alt="" width="134" height="24"></a>
  <nav class="nav__links" id="links" aria-label="Principal">
    {" ".join(f'<a href="{p}servicios/{s["id"]}.html"{cur(s["id"])}>{esc(s["name"])}</a>' for s in SERVICES)}
    <a href="{h}#trabajo">Trabajos</a>
    <a href="{h}#nosotros">Nosotros</a>
    <a href="{h}#contacto">Contacto</a>
  </nav>
  <a class="btn nav__cta" href="tel:{SITE['phone_intl']}">{SITE['phone']}</a>
  <button class="nav__burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="links"><i></i><i></i></button>
</header>"""


def ask(topic):
    """Mensaje empezado para el correo y WhatsApp. La persona lo completa y lo envía."""
    return f"Hola, Energy. Los encontré en su página web (energyhn.com) y me gustaría solicitar información sobre {f'sus servicios de {topic}' if topic else 'sus servicios'}."


def mail(topic=""):
    body = ask(topic) + "\r\n\r\nLo que necesito: \r\nUbicación: \r\n\r\nMi nombre: \r\nMi teléfono: "
    return esc(f"mailto:{SITE['email']}?subject={quote('Solicitud de información' + (f': {topic}' if topic else ''))}&body={quote(body)}")


def whatsapp(topic=""):
    """Sin número en data/site.json el botón no sale."""
    n = re.sub(r"\D", "", SITE["whatsapp"])
    return f'<a class="btn" href="https://wa.me/{n}?text={quote(ask(topic))}" target="_blank" rel="noopener">Escribir por WhatsApp</a>' if n else ""


def contact(topic=""):
    return f"""<section class="contact" id="contacto">
  <div class="wrap contact__in">
    <div>
      <h2>Cuéntanos qué necesitas.</h2>
      <a class="contact__tel" href="tel:{SITE['phone_intl']}">+504 {SITE['phone']}</a>
      <a class="contact__mail" href="{mail(topic)}">{SITE['email']}</a>
      <div class="row contact__go">{whatsapp(topic)}<a class="btn" href="{mail(topic)}">Enviar un correo</a><a class="btn btn--line" href="tel:{SITE['phone_intl']}">Llamar</a></div>
      <address>{"<br>".join(esc(l) for l in SITE['address'])}</address>
      <a class="link" href="{esc(SITE['map'])}" target="_blank" rel="noopener">Abrir en Google Maps</a>
    </div>
    <div class="contact__map"><iframe title="Mapa de la ubicación de Energy en San Pedro Sula" src="{esc(SITE['map'])}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>"""


def footer(p, topic=""):
    h = f"{p}index.html" if p else ""
    cols = "".join(f'''<div><h2><a href="{p}servicios/{s["id"]}.html">{esc(s["name"])}</a></h2>{"".join(f'<a href="{p}servicios/{s["id"]}.html#{g["id"]}">{esc(g["name"])}</a>' for g in s["groups"])}</div>''' for s in SERVICES)
    social = "".join(f'<a href="{esc(u)}" target="_blank" rel="noopener">{esc(n)}</a>' for n, u in SITE["social"].items())
    return f"""<footer class="foot"><div class="wrap">
  <div class="foot__in">
    <div class="foot__brand"><img src="{p}assets/img/logo-white.svg" alt="Energy" width="134" height="24"><p>{esc(SITE['slogan'])}.</p><a href="tel:{SITE['phone_intl']}">+504 {SITE['phone']}</a><a href="{mail(topic)}">{SITE['email']}</a></div>
    {cols}
    <div><h2>Empresa</h2><a href="{h}#nosotros">Nosotros</a><a href="{h}#valores">Valores corporativos</a><a href="{h}#trabajo">Trabajo en campo</a><a href="{h}#contacto">Contacto</a>{social}</div>
  </div>
  <div class="foot__end"><p>© {date.today().year} {esc(SITE['name'])} Todos los derechos reservados.</p><p>Desarrollado por <strong>{esc(SITE['author'])}</strong></p></div>
</div></footer>
<script type="module" src="{p}assets/js/main.js?v={V}"></script>"""


def page(p, cls, head_, main, here="", topic=""):
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
{head_}
</head>
<body class="{cls}">
{nav(p, here)}
<main id="contenido">
{glue(main)}
</main>
{footer(p, topic)}
</body>
</html>
"""


# ---------------------------------------------------------------- páginas
def group_name(u):
    sid, gid = u.split("/")
    return next(g["name"] for s in SERVICES if s["id"] == sid for g in s["groups"] if g["id"] == gid)


def mini(n, cls, span, pan):
    """Escena 3D: una imagen fija que se ve de inmediato (tools/carteles.mjs) y encima el lienzo, que aparece cuando el 3D está listo."""
    w, h = 1920, 366 if "wide" in cls else 835
    return (f'<div class="{cls}" aria-hidden="true"><picture><source media="(max-width: 900px)" srcset="assets/img/3d/{n}-m.avif"><img src="assets/img/3d/{n}.avif" alt="" width="{w}" height="{h}" loading="lazy" decoding="async"></picture>'
            f'<canvas id="mini-{n}" data-span="{span}"{f" data-pan={pan}" if pan != "0" else ""}></canvas></div>')


def home():
    areas = "\n".join(
        f"""      <article class="area{' is-on' if i == 0 else ''}">{img('', s['photo'], s['alt'], '(max-width: 800px) 92vw, 760px')}
        <div><h3><a href="servicios/{s['id']}.html">{esc(s['name'])}</a></h3><p>{esc(s['short'])}</p></div></article>""" for i, s in enumerate(SERVICES))
    index = [[it["t"], it.get("m", []), g["name"], f'{s["id"]}.html#{g["id"]}'] for s in SERVICES for g in s["groups"] for it in g["items"]]
    fill = {
        "phone": SITE["phone"], "phone_intl": SITE["phone_intl"], "areas": areas,
        "brands": "".join(f'<button type="button" data-q="{esc(b)}">{esc(b)}</button>' for b in SITE["brands"]),
        "index": json.dumps(index, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/"),
        "gallery": "\n".join(f'        <figure class="{"is-on" if i == 0 else ""}" data-title="{esc(c)}" data-url="servicios/{u.replace("/", ".html#")}" data-label="Ver {esc(group_name(u)[0].lower() + group_name(u)[1:])}">{img("", n, alt, "(max-width: 900px) 92vw, 1100px", lazy=True)}</figure>' for i, (n, c, alt, u) in enumerate(SITE["gallery"])),
        "thumbs": "".join(f'<button type="button" data-i="{i}" aria-label="{esc(c)}"{" aria-current=true" if i == 0 else ""}><img src="assets/img/{n}-s.webp" alt="" width="160" height="120" loading="lazy" decoding="async"></button>' for i, (n, c, alt, u) in enumerate(SITE["gallery"])),
        "cover": COVER, "goals": "".join(f"<li>{esc(g)}</li>" for g in SITE["goals"]),
        "values": "\n".join(f'      <div class="glow"><h4>{esc(n)}</h4><p>{esc(t)}</p></div>' for n, t in SITE["values"]),
        "contact": contact(),
    }
    main = (ROOT / "src/home.html").read_text(encoding="utf-8")
    main = re.sub(r"\{\{mini:(\w+):([^:]+):([\d.]+):(\d+)\}\}", lambda m: mini(*m.groups()), main)
    for k, v in fill.items():
        main = main.replace("{{" + k + "}}", v)
    org = ld({"@context": "https://schema.org", "@type": "LocalBusiness", "name": SITE["name"], "url": f"{DOMAIN}/", "logo": f"{DOMAIN}/assets/img/favicon.png",
              "image": OG, "slogan": SITE["slogan"], "description": SITE["description"], "telephone": SITE["phone_intl"], "email": SITE["email"],
              "address": {"@type": "PostalAddress", "streetAddress": ", ".join(SITE["address"][:2]), "addressLocality": "San Pedro Sula", "addressCountry": "HN"},
              "areaServed": {"@type": "Country", "name": "Honduras"}, "sameAs": list(SITE["social"].values())})
    return page("", "home", head("", "Energy | Energía, telecomunicaciones y obra civil en Honduras", SITE["description"], "", BOOT + org), main)


def service(s):
    p, path = "../", f'servicios/{s["id"]}.html'
    groups = ""
    for g in s["groups"]:
        items = "".join(f'<li>{esc(i["t"])}' + (f'<span class="tags">{"".join(f"<b>{esc(m)}</b>" for m in i["m"])}</span>' if i.get("m") else "") + "</li>" for i in g["items"])
        few = len(g["items"]) <= 3
        photo = img(p, g["photo"], g["alt"], "(max-width: 900px) 92vw, 60vw" if few else "(max-width: 900px) 92vw, 40vw") if g.get("photo") else ""
        kind = "few" if few and photo else "many" if photo else "wide"
        lead = f'<p>{esc(g["lead"])}</p>' if g.get("lead") else ""
        groups += f"""
  <section class="grp grp--{kind}" id="{g['id']}"><div class="wrap grp__in">{photo if few else ""}<div class="grp__head"><h2>{esc(g['name'])}</h2>{lead}{"" if few else photo}{f"<ul>{items}</ul>" if kind == "few" else ""}</div>{"" if kind == "few" else f"<ul>{items}</ul>"}</div></section>"""
    jump = "".join(f'<a href="#{g["id"]}">{esc(g["name"])}</a>' for g in s["groups"])
    others = "".join(f'<a href="{o["id"]}.html"><strong>{esc(o["name"])}</strong><span>{esc(o["short"])}</span></a>' for o in SERVICES if o is not s)
    main = f"""<section class="top"><div class="wrap top__in">
    <div><h1>{esc(s['title'])}</h1><p>{esc(s['intro'])}</p><nav class="jump" aria-label="En esta página">{jump}</nav></div>
    {img(p, s['photo'], s['alt'], '(max-width: 900px) 100vw, 50vw', lazy=False)}
  </div></section>{groups}
<section class="others"><div class="wrap"><h2>También hacemos</h2><div>{others}</div></div></section>
{contact(s["name"].lower())}"""
    data = ld({"@context": "https://schema.org", "@type": "Service", "name": s["name"], "description": s["intro"], "url": f"{DOMAIN}/{path}",
               "areaServed": {"@type": "Country", "name": "Honduras"}, "provider": {"@type": "Organization", "name": SITE["name"], "url": f"{DOMAIN}/"}})
    return page(p, "inner", head(p, f'{s["name"]} | Energy, Honduras', s["intro"], path, data), main, s["id"], s["name"].lower())


def not_found():
    """Se sirve desde cualquier dirección: calcula sola si está en github.io o en el dominio propio."""
    return f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Página no encontrada | Energy</title>
<script>document.write('<base href="' + (location.hostname.endsWith('github.io') ? '{PAGES_BASE}' : '/') + '">')</script>
<link rel="icon" href="assets/img/favicon.svg"><link rel="stylesheet" href="assets/css/style.css?v={V}"></head>
<body class="lost"><main class="wrap"><img src="assets/img/logo-white.svg" alt="Energy" width="134" height="24"><h1>Aquí no llega la línea.</h1><p>Esta página no existe o cambió de dirección.</p><div class="row"><a class="btn" href="index.html">Ir al inicio</a><a class="btn btn--line" href="index.html#contacto">Contacto</a></div></main></body></html>
"""


OLD = {"Energia.html": "servicios/energia.html", "Telecomunicaciones.html": "servicios/telecomunicaciones.html", "Obracivil.html": "servicios/obra-civil.html",
       "ValoresCo.html": "index.html#valores", "Contacto.html": "index.html#contacto"}


def redirect(to):
    return f'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Energy</title><link rel="canonical" href="{DOMAIN}/{to.replace("index.html", "")}"><meta http-equiv="refresh" content="0; url={to}"></head><body><a href="{to}">Esta página cambió de dirección</a></body></html>\n'


def write(path, content):
    f = ROOT / path
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(content, encoding="utf-8", newline="\n")
    print("  ", path)


if __name__ == "__main__":
    write("index.html", home())
    for s in SERVICES:
        write(f'servicios/{s["id"]}.html', service(s))
    write("404.html", not_found())
    for old, new in OLD.items():
        write(old, redirect(new))
    urls = [""] + [f'servicios/{s["id"]}.html' for s in SERVICES]
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{DOMAIN}/{u}</loc></url>\n" for u in urls) + "</urlset>\n")
    write("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n")
