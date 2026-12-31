/* Comportamiento de la página. El 3D vive en line.js y solo se descarga en el inicio. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- menú ---------- */
const nav = $('#nav'), burger = $('#burger');
if (nav) {
  const open = on => { nav.classList.toggle('is-open', on); root.classList.toggle('lock', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Cerrar menú' : 'Abrir menú'); };
  burger.addEventListener('click', () => open(!nav.classList.contains('is-open')));
  $('#links').addEventListener('click', e => e.target.closest('a') && open(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { open(false); burger.focus(); } });
  matchMedia('(min-width: 1000px)').addEventListener('change', () => open(false));
}

/* ---------- llamar y escribir: en celular abre el marcador o el correo; en computadora, donde eso puede no hacer nada, da a elegir ---------- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const box = document.createElement('dialog'), enc = encodeURIComponent; box.className = 'reach'; box.setAttribute('aria-labelledby', 'reachT'); document.body.append(box);
  box.addEventListener('close', () => root.classList.remove('lock'));
  box.addEventListener('click', async e => {
    const copy = e.target.closest('[data-copy]');
    if (copy) { try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = 'Copiado'; } catch { getSelection().selectAllChildren($('.reach__v', box)); copy.textContent = 'Seleccionado: usa Ctrl + C'; } }
    else if (e.target === box || e.target.closest('a, .reach__x')) box.close();
  });
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="tel:"], a[href^="mailto:"]'); if (!a || box.contains(a)) return; e.preventDefault();
    const u = new URL(a.href), isMail = u.protocol === 'mailto:', to = u.pathname, v = isMail ? to : to.replace(/^(\+504)(\d{4})(\d{4})$/, '$1 $2-$3'), s = enc(u.searchParams.get('subject') || ''), b = enc(u.searchParams.get('body') || '');
    const go = (href, text, out) => `<a class="btn${out ? '' : ' btn--line'}" href="${href.replace(/&/g, '&amp;')}"${out ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
    box.innerHTML = `<button class="reach__x" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button><h2 id="reachT">${isMail ? 'Enviar un correo' : 'Llamar a Energy'}</h2><p class="reach__v">${v}</p><div>${isMail
      ? go(`https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${s}&body=${b}`, 'Abrir en Gmail', true) + go(`https://outlook.live.com/mail/0/deeplink/compose?to=${enc(to)}&subject=${s}&body=${b}`, 'Abrir en Outlook', true) + go(a.href, 'Abrir en mi programa de correo')
      : go(a.href, 'Llamar desde esta computadora')}<button class="btn btn--line" type="button" data-copy="${v}">${isMail ? 'Copiar el correo' : 'Copiar el número'}</button></div>`;
    root.classList.add('lock'); box.showModal();
  });
}

/* ---------- recorrido: la página lleva los textos y los botones; el 3D va en un hilo aparte (src/engine.js) ---------- */
const trip = $('.trip');
if (trip) {
  const stops = $$('.stop', trip), volts = $('#volts'), num = $('b', volts), unit = $('span', volts), uni = $('#uni'), marks = $$('button', uni), pin = $('.trip__pin'), play = $('#play'), bar = $('#load'), N = stops.length - 1, minis = $$('.mini canvas');
  let on = !still, engine = null; const tell = m => engine?.postMessage(m), label = () => { play.setAttribute('aria-label', on ? 'Pausar el recorrido' : 'Reproducir el recorrido'); play.classList.toggle('is-off', !on); };
  marks.forEach(b => b.addEventListener('click', () => tell({ go: +b.dataset.go }))); play.addEventListener('click', () => { on = !on; label(); tell({ on }); }); label();
  const V = stops.map(s => +s.dataset.volts || 0), was = new Map(), put = (key, v, f) => { if (was.get(key) !== v) { was.set(key, v); f(v); } }, prop = (el, k, v) => put(k, v, () => el.style.setProperty(k, v)); let shown = -1;      // solo se toca lo que cambió
  const ui = p => {
    const round = Math.round(p), near = round % (N + 1), on = Math.abs(p - round) < .3 ? near : -1;
    if (on !== shown) { shown = on; stops.forEach((s, i) => s.classList.toggle('is-on', i === on)); marks.forEach((b, i) => { if (i + 1 === on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
    marks.forEach((b, i) => put(b, p > i + .8 && p < N + .45, v => b.classList.toggle('is-past', v)));
    prop(uni, '--run', clamp(p > N ? 1 - (p - N) * 2.2 : (p - 1) / (N - 1), .002, 1).toFixed(4));
    const dark = p > N ? 1 - clamp((p - N - .36) / .2, 0, 1) : clamp((p - 3.34) / .34, 0, 1); prop(pin, '--veil', p > N ? (1 - .75 * clamp((p - N - .08) / .15, 0, 1) * clamp((N + .82 - p) / .16, 0, 1)).toFixed(3) : '1'); prop(pin, '--dark', (dark * dark * (3 - 2 * dark)).toFixed(3)); put('night', dark > .5, v => pin.classList.toggle('is-night', v)); put('first', p < .5 || p > N + .5, v => pin.classList.toggle('is-first', v));
    // el voltaje baja por pasos reales: 138 kV, 69 kV, 13.8 kV y 240 V
    put('volts', p > .63 && p < 4.37 && Math.abs(p - 3.45) > .13, v => volts.classList.toggle('is-on', v));
    const i = clamp(Math.floor(p), 1, 3), t = clamp((p - i - .3) / .4, 0, 1), v = V[i] * Math.pow(V[i + 1] / V[i], t), kv = v >= 1000;
    put('num', String(kv ? (v >= 1e5 || Math.abs(v - 69000) < 1 ? Math.round(v / 1000) : (v / 1000).toFixed(1)) : Math.round(v / 10) * 10), v => { num.textContent = v; }); put('unit', kv ? 'kV' : 'V', v => { unit.textContent = v; });
  };
  const flat = () => { engine?.terminate?.(); engine = null; root.classList.add('no-gl'); nav.classList.remove('is-over'); };          // sin 3D el recorrido se lee como una lista normal y las escenas quedan como imágenes
  ui(0);

  /* lo que el 3D necesita saber: medidas, dónde va cada escena y el cursor. Se manda solo cuando cambia */
  const mouse = matchMedia('(hover: hover)').matches && !still, look = () => { const r = pin.getBoundingClientRect(), rects = {}; for (const c of minis) { const q = c.getBoundingClientRect(); rects[c.id] = { top: q.top, width: q.width, height: q.height }; } return { trip: r.bottom, top: r.top, view: { w: r.width, h: r.height, dpr: devicePixelRatio || 1, vw: innerWidth, vh: innerHeight, rects } }; };
  let due = 0, size = false; const tellView = () => { due = 0; const m = look(); if (root.classList.contains('no-gl')) return; nav.classList.toggle('is-over', m.trip > Math.max(120, m.view.h * .45 + 70)); prop(trip, '--sink', clamp(-m.top / (m.view.h * .28), 0, 1).toFixed(3)); if (size) m.resized = true; size = false; tell(m); }, moved = () => { due ||= requestAnimationFrame(tellView); };
  addEventListener('scroll', moved, { passive: true }); new ResizeObserver(() => { size = true; moved(); }).observe(document.body); addEventListener('resize', () => { size = true; moved(); });
  if (mouse) { let at = 0; addEventListener('pointermove', e => { const x = e.clientX / innerWidth, y = e.clientY / innerHeight; at ||= requestAnimationFrame(() => { at = 0; tell({ view: { mx: x, my: y } }); }); }, { passive: true }); }
  const hold = () => put('hold', root.classList.contains('lock') || stops.some(s => s.contains(document.activeElement) && document.activeElement.matches(':focus-visible')), v => tell({ hold: v })); ['focusin', 'focusout'].forEach(e => trip.addEventListener(e, () => setTimeout(hold))); new MutationObserver(hold).observe(root, { attributes: true, attributeFilter: ['class'] });

  const hear = m => {
    if ('p' in m) ui(m.p); if ('load' in m) bar?.style.setProperty('--v', m.load); if ('cut' in m) pin.classList.toggle('is-cut', m.cut); if (m.live) { pin.classList.add('is-live'); root.dataset.gpu = m.kind; performance.mark('3d video'); } if (m.mini) document.getElementById(m.mini)?.parentNode.classList.add('is-live'); if (m.done) performance.mark('3d completo');
  };
  const start = (gl, list) => { const m = look(); return { trip: m.trip, view: { ...m.view, phone: matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, screen.width) < 760, hover: mouse }, on, start: { still, canvas: gl, minis: Object.fromEntries(list.map(([c, q]) => [q.id, { canvas: c, span: +q.dataset.span || 0, pan: +q.dataset.pan || 0 }])) } }; };
  /* en la página: navegadores sin lienzos fuera de pantalla */
  const here = async () => { try { const { makeEngine } = await import('./engine.js'), e = makeEngine(m => m.fail ? flat() : hear(m)); engine = { postMessage: m => e.on(m) }; window.__engine = e; e.on(start($('#gl'), minis.map(c => [c, c]))); } catch (e) { console.error(e); flat(); } };
  const apart = () => {
    const w = window.__worker || new Worker(new URL('./engine.js' + new URL(import.meta.url).search, import.meta.url), { type: 'module' }), all = [$('#gl'), ...minis]; let live = false;
    const back = () => { w.terminate(); all.forEach(c => { const n = document.getElementById(c.id), q = n.cloneNode(); n.replaceWith(q); if (n !== $('#gl')) minis[minis.indexOf(n)] = q; }); here(); };      // un lienzo entregado al otro hilo ya no se puede recuperar: se pone uno nuevo
    w.onmessage = ({ data: m }) => { if (m.fail) { if (live || m.cpu) flat(); else back(); return; } live ||= m.live; hear(m); }; w.onerror = e => { console.error(e.message); if (!live) back(); };
    const off = all.map(c => c.transferControlToOffscreen()); engine = w; w.postMessage(start(off[0], minis.map((c, i) => [off[i + 1], c])), off);
  };
  if (window.__here || !('transferControlToOffscreen' in HTMLCanvasElement.prototype)) here(); else try { apart(); } catch (e) { console.error(e); here(); }
}

/* ---------- especialidades: la que se señala se abre ---------- */
const areas = $$('.area');
areas.forEach(a => ['pointerenter', 'focusin'].forEach(ev => a.addEventListener(ev, () => areas.forEach(b => b.classList.toggle('is-on', b === a)))));

/* ---------- frase que se enciende al bajar (idea de Text Reveal, de Magic UI) ---------- */
const say = $('#say');
if (say && !still) {
  const words = say.textContent.trim().split(/\s+/); say.innerHTML = words.map(w => `<i>${w}</i>`).join(' '); const it = $$('i', say);
  const lit = () => { const r = say.getBoundingClientRect(), t = clamp((innerHeight * .86 - r.top) / (innerHeight * .5 + r.height * .5), 0, 1) * (it.length + 1); it.forEach((w, i) => w.style.setProperty('--o', clamp(t - i, 0, 1).toFixed(2))); };
  addEventListener('scroll', lit, { passive: true }); addEventListener('resize', lit); lit();
}

/* ---------- luz que sigue al cursor (idea de Magic Card, de Magic UI) ---------- */
if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { const c = e.target.closest?.('.glow'); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px'); } }, { passive: true });

/* ---------- buscador ---------- */
const q = $('#q');
if (q) {
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const data = JSON.parse($('#index').textContent).map(r => ({ t: r[0], m: r[1], g: r[2], u: r[3], k: plain([r[0], ...r[1], r[2]].join(' ')) }));
  const tel = $('.nav__cta'), call = `<a href="${tel.getAttribute('href')}">${tel.textContent}</a>`, found = $('#found'), hits = $('#hits'), more = $('#more'), chips = $$('[data-q]'), few = [2, 13, 19, 25, 30, 38, 42, 47, 53]; let all = false;
  // resalta sin alterar acentos: compara letra por letra ya sin tildes
  const mark = (s, words) => {
    const k = [...s].map(plain).map(c => c || ' '), flat = k.map(c => c[0]).join(''), on = new Array(k.length).fill(false); let out = '', open = false;
    words.forEach(w => { for (let i = flat.indexOf(w); i > -1; i = flat.indexOf(w, i + 1)) for (let j = 0; j < w.length; j++) on[i + j] = true; });
    [...s].forEach((c, i) => { if (on[i] !== open) { out += on[i] ? '<mark>' : '</mark>'; open = on[i]; } out += esc(c); }); return out + (open ? '</mark>' : '');
  };
  const run = () => {
    const words = plain(q.value).split(/\s+/).filter(Boolean), list = words.length ? data.filter(d => words.every(w => d.k.includes(w))) : few.map(i => data[i]).filter(Boolean), cap = all ? list.length : 9;
    chips.forEach(c => c.setAttribute('aria-pressed', plain(c.dataset.q) === plain(q.value.trim())));
    found.innerHTML = !words.length ? 'Algunos de nuestros trabajos' : list.length ? `Sí. ${list.length} ${list.length === 1 ? 'resultado' : 'resultados'}` : 'No aparece en la lista. Llámanos y te decimos si lo hacemos: ' + call + '.';
    // con pocos resultados se completan con trabajos de la misma área
    const near = words.length && list.length && list.length < 8 ? data.filter(d => !list.includes(d) && list.some(l => l.u === d.u)).slice(0, 8 - list.length) : [];
    hits.innerHTML = [...list.slice(0, cap), ...near].map(d => `<li${near.includes(d) ? ' class="is-near"' : ''}><a class="glow" href="servicios/${d.u}"><strong>${mark(d.t, near.includes(d) ? [] : words)}</strong>${d.m.length ? `<span>${mark(d.m.join(', '), near.includes(d) ? [] : words)}</span>` : ''}<small>${esc(d.g)}</small></a></li>`).join('')
      + (words.length && list.length && list.length < 9 ? `<li class="hits__call"><p>¿Necesitas algo más específico?</p>${call}</li>` : '');
    more.hidden = list.length <= cap;
  };
  q.addEventListener('input', () => { all = false; run(); }); more.addEventListener('click', () => { all = true; run(); });
  chips.forEach(c => c.addEventListener('click', () => { q.value = plain(q.value) === plain(c.dataset.q) ? '' : c.dataset.q; all = false; run(); }));
  run();
}

/* ---------- fotos: miniaturas, flechas, teclado, arrastre o toque a cada lado ---------- */
const stage = $('#stage');
if (stage) {
  const figs = $$('figure', stage), thumbs = $$('#thumbs button'), T = $('#capT'), L = $('#capL'), n = figs.length; let now = 0, z = 1;
  const show = (i, dir) => {
    i = (i + n) % n; const f = figs[i]; if (i !== now) { dir ??= i > now ? 1 : -1; f.style.zIndex = ++z; f.classList.remove('from-l', 'from-r', 'is-on'); void f.offsetWidth; f.classList.add('is-on', dir > 0 ? 'from-r' : 'from-l'); const old = figs[now]; setTimeout(() => { if (figs[now] !== old) old.classList.remove('is-on', 'from-l', 'from-r'); }, still ? 0 : 620); }
    now = i; T.textContent = f.dataset.title; L.textContent = f.dataset.label; L.href = f.dataset.url; thumbs.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    const b = thumbs[i], box = b.parentElement; if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: b.offsetLeft - box.clientWidth / 2 + b.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
    [1, n - 1].forEach(k => { const im = $('img', figs[(i + k) % n]); im.loading = 'eager'; });
  };
  $$('[data-move]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); show(now + +b.dataset.move, +b.dataset.move); }));
  thumbs.forEach(b => b.addEventListener('click', () => show(+b.dataset.i)));
  stage.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(now + d, d); } });
  let x0 = null, dx = 0; const side = e => { const r = stage.getBoundingClientRect(); return e.clientX - r.left < r.width / 2 ? -1 : 1; };
  stage.addEventListener('pointerdown', e => { if (e.target.closest('a, button') || e.button) return; x0 = e.clientX; dx = 0; }); addEventListener('pointermove', e => { if (x0 !== null) { dx = e.clientX - x0; figs[now].style.setProperty('--drag', clamp(dx, -120, 120) * .5 + 'px'); } else if (e.pointerType === 'mouse' && stage.contains(e.target)) stage.dataset.side = side(e); }, { passive: true });
  const end = e => { if (x0 === null) return; const d = dx; x0 = null; figs[now].style.removeProperty('--drag'); if (e.type === 'pointercancel') return; if (Math.abs(d) > 45) show(now + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); else if (Math.abs(d) < 6 && e.pointerType === 'mouse') { const s = side(e); show(now + s, s); } };
  addEventListener('pointerup', end); addEventListener('pointercancel', end); stage.addEventListener('dragstart', e => e.preventDefault()); show(0);
}
