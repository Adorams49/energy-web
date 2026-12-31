# Energy: página web

Sitio público de Energy S. de R. L., empresa hondureña de energía, telecomunicaciones y obra civil.

Es un sitio estático (HTML, CSS y JavaScript) con una escena en 3D hecha con [three.js](https://threejs.org). No usa servidor ni base de datos.

## Qué tiene la página

- **Recorrido por la línea eléctrica:** una maqueta en 3D que avanza con el scroll, de la subestación de 138 kV al medidor de 240 V, la obra civil y la torre de telecomunicaciones. Empieza de día y termina de noche.
- **Especialidades**, cada una con su página en `servicios/`.
- **Buscador** de equipos, marcas y trabajos.
- **Fotos de campo, nosotros, valores y contacto.**

Sin WebGL el recorrido se lee como una lista normal. Las direcciones de la página anterior (`Energia.html`, `Contacto.html`, etc.) redirigen a las nuevas.

## Ver la página en tu PC

Doble clic en **`preview.bat`**: abre `http://localhost:8090`. Necesita [Python](https://www.python.org).

## Cómo actualizar

1. Edita los archivos de la tabla.
2. Doble clic en **`build.bat`**.
3. Revisa con `preview.bat`.
4. Haz commit y `git push` a `main`: GitHub la publica en más o menos un minuto.

| Archivo | Qué contiene |
|---|---|
| `data/site.json` | Teléfono, correo, dirección, mapa, redes, fotos de campo, marcas, valores y metas. |
| `data/services.json` | Los servicios de las tres especialidades. También alimenta el buscador. |
| `src/home.html` | Textos de la página de inicio. |
| `build.py` | Menú, pie, contacto y plantilla de las páginas de servicio. |
| `assets/css/style.css` | Estilos. |
| `assets/img/` | Fotos y logos. Las fotos se preparan con `tools/photos.py`. |
| `src/main.js` | Menú, recorrido, buscador y galería. |
| `src/line.js`, `src/world.js`, `src/kit.js` | El 3D: cámara y hora del día, la maqueta, y las piezas básicas. |

**No edites a mano** `index.html`, `404.html`, `servicios/`, `assets/js/`, `sitemap.xml`, `robots.txt` ni las redirecciones: los escribe `build.bat`. GitHub no compila `src/*.js`, así que después de cambiarlos hay que incluir `assets/js/` en el commit.

## Conectar el dominio energyhn.com

1. En GitHub: **Settings → Pages → Custom domain**, escribir `energyhn.com` y guardar.
2. En el DNS del dominio: cuatro registros `A` para `@` con `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`, y un `CNAME` para `www` hacia `adorams49.github.io`. Hay que quitar los registros `A` anteriores de `@` y `www`, y **no tocar los `MX`** si el dominio tiene correo.
3. Cuando GitHub lo permita, activar **Enforce HTTPS**.

## Créditos

three.js (MIT) y la fuente Saira (OFL).
