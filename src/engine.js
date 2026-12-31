/* Motor del 3D. Corre en un hilo aparte (Worker) para que la página no se trabe mientras se cargan modelos o se dibuja; si el navegador
   no lo permite, el mismo código corre en la página. Recibe mensajes de main.js y contesta con otros.
   Entran: { start }, { view }, { scroll }, { hold }, { on }, { go }.  Salen: { load }, { live }, { p }, { cut }, { mini }, { fail }. */
import { startLine, makeMinis } from './line.js';
import { view } from './view.js';

const raf = f => (globalThis.requestAnimationFrame || (g => setTimeout(() => g(performance.now()), 16)))(f), idle = () => new Promise(r => raf(() => setTimeout(r)));

export function makeEngine(post) {
  let line = null, minis = null, still = false, hold = false, trip = 1, finished = false, scrolled = 0;
  /* el recorrido se reproduce solo: segundos de lectura en cada parada y de viaje entre ellas */
  const STAY = [2.6, 1.6, 2, 1.6, 2, 1.6, 1.8], GO = [2.3, 3.7, 4.3, 3.6, 3.1, 3.2, 3.5], N = STAY.length - 1, free = n => line.open >= n;      // no sale hacia una parada que todavía se está preparando
  let i = 0, t = 0, going = false, on = true, cutting = 0, sent = -1; const p = () => going ? i + Math.min(1, t) : i;
  const cut = n => { clearTimeout(cutting); post({ cut: true }); cutting = setTimeout(function wait() { if (!free(n)) { cutting = setTimeout(wait, 60); return; } cutting = 0; i = n; t = 0; going = false; setTimeout(() => post({ cut: false }), 90); }, still ? 0 : 340); };      // corte con fundido
  const step = dt => { if (!on || cutting || hold) return; if (going) { t += dt / GO[i]; if (t >= 1) { i = (i + 1) % (N + 1); t = 0; going = false; } } else if ((t += dt) > STAY[i] && free(i + 1)) { t = 0; going = true; } };      // tras la última parada sube al cielo, amanece y baja en la primera
  let last = 0, tick = 0, clock = 0;
  const loop = ms => {
    raf(loop); const dt = Math.min(.1, (ms - last) / 1000 || .016), run = on || still ? dt : 0; last = ms; minis?.draw(on ? dt : 0, trip > 0); if (trip <= 0) return;
    step(dt); clock += run; const q = p(); if (q !== sent) post({ p: sent = q }); line.draw(q, clock, run); line.pace(dt); if (q > 3.4 && q < 4.6 && (tick += run) > 1.5) { tick = 0; line.read(); }
  };
  const start = async m => {
    still = m.still; on = !still; line = await startLine(m.canvas, still, v => post({ load: v * .8 })); await line.prepare(); post({ load: 1, live: true, gpu: line.gpu, kind: line.kind }); raf(loop);
    /* lo que se está viendo va primero: con el video en pantalla se termina el recorrido; al bajar, las escenas */
    // y solo se trabaja cuando no se nota: con la cámara detenida en una parada, o cuando la persona deja de bajar
    let made = false; const calm = () => trip > 0 ? !going : performance.now() - scrolled > 160, turn = async mine => { do await idle(); while (!mine() || !calm()); };
    const ready = (async () => { minis = makeMinis(line, still, () => turn(() => finished || trip <= 0), m.minis, id => post({ mini: id })); await minis.ready; })().catch(e => { console.error(e); minis = null; }).then(() => { made = true; });
    await line.finish(() => turn(() => trip > 0 || made)); finished = true; await ready; post({ done: true });
  };
  return {
    on(m) {
      if (m.view) Object.assign(view, m.view); if ('trip' in m) { trip = m.trip; if (!m.resized) scrolled = performance.now(); } if (m.resized) minis?.resize(); if ('hold' in m) hold = m.hold; if ('on' in m) on = m.on;
      if ('go' in m && line) { const n = m.go; if (on && !going && n === i + 1 && free(n)) { t = 0; going = true; } else if (going || n !== i) cut(n); }
      if (m.start) start(m.start).catch(e => { console.error(e); post({ fail: String(e?.message || e), cpu: /aceleración/.test(e?.message) }); });
    },
    peek: () => ({ line, minis, view, p: p(), jump: v => { i = Math.min(N, Math.floor(v)); t = v - i; going = t > 0; if (!going) t = 0; } }),
  };
}
if (typeof document === 'undefined') { const e = makeEngine(m => self.postMessage(m)); self.onmessage = m => e.on(m.data); self.__engine = e; }
