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

/* ---------- recorrido ---------- */
const trip = $('.trip');
if (trip) {
  const stops = $$('.stop', trip), volts = $('#volts'), num = $('b', volts), unit = $('span', volts), uni = $('#uni'), marks = $$('button', uni), pin = $('.trip__pin'), play = $('#play'), N = stops.length - 1;
  /* el recorrido se reproduce solo: segundos de lectura en cada parada y de viaje entre ellas */
  const STAY = [2.6, 1.6, 2, 1.6, 2, 1.6, 1.8], GO = [2.3, 3.7, 4.3, 3.6, 3.1, 3.2, 3.5]; let line = null; const free = n => !line || line.open >= n;      // no sale hacia una parada que todavía se está preparando
   let i = 0, t = 0, going = false, on = !still, cutting = 0;
  const p = () => going ? i + Math.min(1, t) : i, label = () => { play.setAttribute('aria-label', on ? 'Pausar el recorrido' : 'Reproducir el recorrido'); play.classList.toggle('is-off', !on); };
  const cut = n => { clearTimeout(cutting); pin.classList.add('is-cut'); cutting = setTimeout(function wait() { if (!free(n)) { cutting = setTimeout(wait, 60); return; } cutting = 0; i = n; t = 0; going = false; setTimeout(() => pin.classList.remove('is-cut'), 90); }, still ? 0 : 340); };      // corte con fundido
  const step = dt => { if (!on || cutting || root.classList.contains('lock') || stops.some(s => s.contains(document.activeElement) && document.activeElement.matches(':focus-visible'))) return; if (going) { t += dt / GO[i]; if (t >= 1) { i = (i + 1) % (N + 1); t = 0; going = false; } } else if ((t += dt) > STAY[i] && free(i + 1)) { t = 0; going = true; }      // tras la última parada sube al cielo, amanece y baja en la primera
    };
  marks.forEach(b => b.addEventListener('click', () => { const n = +b.dataset.go; if (on && !going && n === i + 1 && free(n)) { t = 0; going = true; } else if (going || n !== i) cut(n); }));
  play.addEventListener('click', () => { on = !on; label(); }); label();
  const V = stops.map(s => +s.dataset.volts || 0); let shown = -1;
  const ui = p => {
    const round = Math.round(p), near = round % (N + 1), on = Math.abs(p - round) < .3 ? near : -1;
    if (on !== shown) { shown = on; stops.forEach((s, i) => s.classList.toggle('is-on', i === on)); marks.forEach((b, i) => { if (i + 1 === on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
    marks.forEach((b, i) => b.classList.toggle('is-past', p > i + .8 && p < N + .45));
    uni.style.setProperty('--run', clamp(p > N ? 1 - (p - N) * 2.2 : (p - 1) / (N - 1), .002, 1));
    const dark = p > N ? 1 - clamp((p - N - .36) / .2, 0, 1) : clamp((p - 3.34) / .34, 0, 1); pin.style.setProperty('--veil', p > N ? (1 - .75 * clamp((p - N - .08) / .15, 0, 1) * clamp((N + .82 - p) / .16, 0, 1)).toFixed(3) : 1); pin.style.setProperty('--dark', (dark * dark * (3 - 2 * dark)).toFixed(3)); pin.classList.toggle('is-night', dark > .5); pin.classList.toggle('is-first', p < .5 || p > N + .5);
    // el voltaje baja por pasos reales: 138 kV, 69 kV, 13.8 kV y 240 V
    volts.classList.toggle('is-on', p > .63 && p < 4.37 && Math.abs(p - 3.45) > .13);
    const i = clamp(Math.floor(p), 1, 3), t = clamp((p - i - .3) / .4, 0, 1), v = V[i] * Math.pow(V[i + 1] / V[i], t), kv = v >= 1000;
    num.textContent = kv ? (v >= 1e5 || Math.abs(v - 69000) < 1 ? Math.round(v / 1000) : (v / 1000).toFixed(1)) : Math.round(v / 10) * 10; unit.textContent = kv ? 'kV' : 'V';
  };
  const flat = () => root.classList.add('no-gl');          // sin WebGL el recorrido se lee como una lista normal
  const supported = (() => { try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; } })();
  if (!supported) flat();
  else {
    let last = 0, tick = 0, clock = 0, minis = null; ui(p());
    const frame = ms => {
      requestAnimationFrame(frame); const dt = Math.min(.1, (ms - last) / 1000 || .016), r = trip.getBoundingClientRect(); last = ms; nav.classList.toggle('is-over', r.bottom > 120); minis?.draw(on ? dt : 0, r.bottom > 0); if (r.bottom <= 0) return;
      const run = on || still ? dt : 0; step(dt); clock += run; const q = p(); ui(q); line.draw(window.__shot ?? q, clock, run); if (!document.hidden) line.pace(dt); if (q > 3.4 && q < 4.6 && (tick += run) > 1.5) { tick = 0; line.read(); }
    };
    const bar = $('#load'); for (const f of ['kit.bin', 'obreros.bin']) { const l = document.createElement('link'); l.rel = 'preload'; l.as = 'fetch'; l.crossOrigin = 'anonymous'; l.href = 'assets/3d/' + f; document.head.append(l); }      // lo más pesado empieza a bajar junto con el programa
    import('./line.js').then(async m => {
      const l = await m.startLine($('#gl'), still, v => bar?.style.setProperty('--v', v * .8)); await l.prepare(); bar?.style.setProperty('--v', 1); line = l;
      pin.classList.add('is-live'); requestAnimationFrame(frame); window.__line = { line, state: () => ({ p: p(), on, i, t, going }), jump: v => { i = Math.min(N, Math.floor(v)); t = v - i; going = t > 0; if (!going) t = 0; } }; 
      minis = window.__minis = m.makeMinis(line, still, () => new Promise(r => requestAnimationFrame(() => setTimeout(r)))); minis.ready.catch(e => { console.error(e); minis = null; root.classList.add('no-minis'); });      // la página después del recorrido se prepara a la par
      await line.finish();
    })
      .catch(e => { console.error(e); flat(); });
  }
  if (root.classList.contains('no-gl')) nav.classList.remove('is-over');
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
