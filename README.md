# Energy: página web

Sitio público de Energy S. de R. L., empresa hondureña de energía, telecomunicaciones y obra civil: **[energyhn.com](https://energyhn.com)**

Es un sitio estático (HTML, CSS y JavaScript) con una escena en 3D hecha con [three.js](https://threejs.org). No usa servidor ni base de datos.

## Qué tiene la página

- **Recorrido por la línea eléctrica:** una escena 3D realista que se reproduce sola (dura unos 37 segundos y enlaza el final con el inicio: sube al cielo, amanece y baja en la subestación), con botón de pausa y accesos a cada parada, de la subestación de 138 kV al medidor de 240 V, la obra civil y la torre de telecomunicaciones. Empieza de día y termina de noche.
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
| `data/site.json` | Teléfono, WhatsApp (con código de país; vacío, el botón no sale), correo, dirección, mapa, redes, fotos de campo, marcas, valores y metas. |
| `data/services.json` | Los servicios de las tres especialidades. También alimenta el buscador. |
| `src/home.html` | Textos de la página de inicio. |
| `build.py` | Menú, pie, contacto y plantilla de las páginas de servicio. |
| `assets/css/style.css` | Estilos. |
| `assets/img/` | Fotos y logos. Las fotos se preparan con `tools/photos.py`. |
| `src/main.js` | Menú, recorrido, buscador y galería. |
| `src/engine.js`, `STAY` y `GO` | Segundos de lectura en cada parada y de viaje entre paradas. |
| `src/engine.js`, `src/view.js` | El 3D corre en un hilo aparte (*Web Worker*) para que la página no se trabe. `engine.js` recibe los mensajes de `main.js` y lleva el recorrido; `view.js` guarda las medidas de la página. |
| `src/line.js` | El 3D: cámara (`SHOTS`), hora del día (`DAY`), luces y nivel de calidad según el equipo. |
| `src/world.js`, `src/land.js`, `src/people.js`, `src/cars.js` | Qué hay en la escena y dónde: equipos, pueblo, paisaje, cuadrillas y vehículos. |
| `src/minis.js` | Escenas en miniatura que salen al bajar. Las anchas unen una sección con la siguiente (`.bridge` en `style.css` tiene el degradado de cada una). Usan los modelos del recorrido, sin descargar nada más. |
| `src/sparks.js` | Partículas: chispas del liniero y la soldadura, arcos del transformador, ondas de la torre y polen. |
| `src/town.js` | Alumbrado del pueblo y de la obra: faroles, porches y focos, y a qué hora enciende cada uno. |
| `src/post.js`, `src/sky.js`, `src/materials.js`, `src/kit.js` | Rebote de luz, sombras de contacto, bloom, luz volumétrica, color, cielo, materiales PBR y piezas de acero. |
| `assets/3d/` | Modelos (`kit.bin`), obreros (`obreros.bin`) y texturas: `tex/` para tarjeta dedicada, `m/` para gráfica integrada y celular. |
| `tools/paquetes.mjs`, `tools/carteles.mjs`, `tools/portada.mjs` | Preparan lo que se descarga: paquetes de modelos y texturas, imagen fija de cada escena y portada en AVIF. |
| `tools/blender/`, `tools/textures.py`, `tools/nubes.html`, `tools/texturas.mjs`, `tools/aligerar.mjs` | Con esto se generan los modelos y texturas de `assets/3d/`. |

**No edites a mano** `index.html`, `404.html`, `servicios/`, `assets/js/`, `sitemap.xml`, `robots.txt` ni las redirecciones: los escribe `build.bat`. GitHub no compila `src/*.js`, así que después de cambiarlos hay que incluir `assets/js/` en el commit.

## Dónde está publicada

- [GitHub Pages](https://pages.github.com) publica el sitio con el flujo [`deploy.yml`](.github/workflows/deploy.yml) en cada push a `main`.
- El dominio está en GoDaddy y su DNS apunta a GitHub: cuatro registros `A` de `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`) y un `CNAME` de `www` hacia `adorams49.github.io`. Si se cambian, el sitio se cae y el certificado deja de renovarse.
- GitHub emite y renueva el HTTPS automáticamente. `http://` y `www` llevan a `https://energyhn.com`.
- El correo del dominio es de Google: **no tocar los registros `MX` ni `TXT`**.

## El 3D

- **Modelos:** transformadores, interruptores, postes, medidor, grúa, camión canasta, casas, edificios y torre se modelan en Blender con los archivos de `tools/blender/` (`python kit.py kit.glb`, con el módulo `bpy`) y se aligeran con `node tools/aligerar.mjs kit kit.glb`, que guarda tres niveles de detalle por modelo. Los obreros, con `node tools/aligerar.mjs obreros obreros.glb`.
- **Obreros:** tienen esqueleto y diez animaciones (`people.py`).
- **Vehículos:** carrocería y llantas van por separado. El pick-up de la línea de transmisión llega manejando con suspensión de resortes sobre el relieve (`src/cars.js`).
- **Agua y calle:** reflejo plano (*planar reflections*): la escena se dibuja otra vez desde debajo de la superficie. En el río incluye orillas y bosque.
- **Nubes:** se calculan una vez con luz volumétrica en `tools/nubes.html` y se guardan como imagen panorámica. Para cambiar solo las nubes: `node tools/texturas.mjs nubes <nubes.png>`.
- **Arranque:** el video empieza en cuanto está lista la primera toma; el pueblo y la noche se preparan mientras se lee la portada. `open`, en `src/line.js`, dice hasta qué parada se puede avanzar: si algo no está listo, el recorrido espera en la parada en vez de trabarse.
- **Noche:** cada farol y cada porche ilumina de verdad lo que tiene cerca. Las luces suben suave y avanzan por la calle (`townOn`, en `src/town.js`; `lampOn`, en `src/kit.js`, es la misma cuenta y deben cambiar juntas).
- **Luz tipo trazado de rayos:** en tarjeta dedicada, el color de una superficie tiñe lo que tiene al lado y un rayo corto hacia el sol da la sombra de contacto (`src/post.js`). No agrega descarga.
- **Texturas:** AVIF en dos tamaños, con `node tools/texturas.mjs <originales>`.
- **Árboles:** cerca de la cámara son mallas 3D; lejos, láminas con relieve desde cuatro ángulos (`trees.py`), para dibujar miles. De un ángulo al otro se pasa racimo por racimo, para que la copa no salte. Mango, laurel, guanacaste y ocote se generan en `especies.py`.
- **Vecinos:** usan los mismos cuerpos de los obreros, sin casco y con otra ropa (`wear`, en `src/people.js`).
- **Sombras:** la rejilla tiene tamaño fijo (`lens2`, en `src/line.js`). Si cambia de tamaño al avanzar, las sombras parpadean.
- **Tarjeta gráfica:** la página pide la tarjeta dedicada y ajusta la calidad a la que el navegador le entrega. En Windows, Chrome ignora esa petición y decide el sistema: para usar la dedicada hay que ir a **Configuración → Sistema → Pantalla → Gráficos**, elegir Chrome, marcar **Alto rendimiento** y reiniciarlo. Sin aceleración gráfica se muestra la versión en texto, sin descargar el 3D.
- **Calidad:** hay tres niveles (tarjeta dedicada, gráfica integrada y celular). Si el equipo no alcanza, baja la resolución y luego apaga reflejos y zacate.
- **Portada fija:** `assets/img/portada.webp` y `portada-v.webp` se ven mientras carga el 3D. Si cambia la primera toma, hay que capturarlas de nuevo y correr `node tools/portada.mjs`.
- **Imagen fija de cada escena:** `assets/img/3d/`. Se ve al instante y el 3D la reemplaza cuando está listo; si el equipo no puede con el 3D, se queda. Si cambia una escena en `src/minis.js`: `node tools/carteles.mjs` con `preview.bat` abierto.
- **Paquetes:** la página baja `kit-1.bin` y `tex-1.bin` (primera toma) y luego `kit-2.bin` y `tex-2.bin` (pueblo, obra y torre). Salen de `kit.bin` y de las imágenes sueltas con `node tools/paquetes.mjs`: hay que correrlo si cambia un modelo o una textura.
- **Sin tirones:** lo pesado se hace con la cámara detenida en una parada o cuando la persona deja de bajar (`calm`, en `src/engine.js`).

## Créditos

Desarrollado por **Ari Ramos**.

three.js (MIT) y la fuente Saira (OFL). Obreros y animaciones: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT). Texturas y plantas: [Poly Haven](https://polyhaven.com) (CC0). Interacciones inspiradas en [Magic UI](https://magicui.design) (MIT). Los avisos de licencia están en [LICENCIAS.md](LICENCIAS.md).
