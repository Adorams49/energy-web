/* Lo que el 3D necesita saber de la página. El 3D corre en un hilo aparte, donde no hay documento: la página le manda estas medidas
   (src/main.js) y aquí se leen. `rects`: lugar en pantalla de cada escena en miniatura. */
export const view = { w: 0, h: 0, dpr: 1, vw: 1, vh: 1, phone: false, hover: false, mx: .5, my: .5, rects: {} };
/** lienzo suelto para dibujar texturas; sirve en los dos hilos */
export const sheet = (w, h) => typeof OffscreenCanvas === 'undefined' ? Object.assign(document.createElement('canvas'), { width: w, height: h }) : new OffscreenCanvas(w, h);
/** la letra de la página, para los rótulos y el medidor */
export const font = async () => { try { if (typeof document !== 'undefined') await document.fonts.load('600 40px Saira'); else { const f = new FontFace('Saira', `url(${new URL('../fonts/saira.woff2', import.meta.url)})`, { weight: '300 800', stretch: '50% 125%' }); self.fonts.add(f); await f.load(); } } catch { /* sale con la letra del sistema */ } };
