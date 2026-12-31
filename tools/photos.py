"""Prepara las fotos del sitio: endereza, recorta, reduce y guarda en WebP sin metadatos.
Uso: python tools/photos.py <carpeta con las fotos originales de energyhn.com>"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

SRC, OUT = Path(sys.argv[1]), Path(__file__).parent.parent / "assets" / "img"
# nombre final: (archivo original, recorte en fracciones izquierda-arriba-derecha-abajo)
PHOTOS = {
    "torre-antenas": ("img_Item1.JPG", (0, 0, 1, 1)),
    "tierra-pinza": ("img_Energia3.jpg", (0, 0, 1, 1)),
    "liniero": ("img_Energia.jpg", (0, 0, 1, 1)),
    "subestacion": ("img_subestacion321.jpg", (0, 0, 1, 1)),
    "tablero-dc": ("img_item2.jpg", (0, 0, 1, 1)),
    "rack-fibra": ("img_item3.jpg", (0, 0, 1, 1)),
    "patch-panel": ("img_item4.jpg", (0, 0, 1, 1)),
    "gabinetes-azotea": ("img_item5.jpg", (0, 0, 1, 1)),
    "caja-torre": ("img_obra1.JPG", (0, 0, 1, 1)),
    "gabinetes-losa": ("img_obra2.jpg", (0, 0, 1, 1)),
    "torre-noche": ("img_obra3.jpg", (0, 0, 1, 1)),
    "poste-grua": ("img_works_DSC08749.JPG", (0, 0, 1, .865)),      # sin la fecha impresa
    "cuadrilla": ("img_works_DSC09019.JPG", (0, 0, 1, .865)),
}
for name, (file, (l, t, r, b)) in PHOTOS.items():
    im = ImageOps.exif_transpose(Image.open(SRC / file)).convert("RGB")
    w, h = im.size
    im = im.crop((round(l * w), round(t * h), round(r * w), round(b * h)))
    for suffix, size in (("", 1600), ("-s", 800)):
        c = im.copy(); c.thumbnail((size, size), Image.LANCZOS)
        c.save(OUT / f"{name}{suffix}.webp", quality=80, method=6)
    print(name, im.size)
