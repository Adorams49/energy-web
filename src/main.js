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

/* ---------- recorrido ---------- */
const trip = $('.trip');
if (trip) {
  const stops = $$('.stop', trip), volts = $('#volts'), num = $('b', volts), unit = $('span', volts), uni = $('#uni'), marks = $$('button', uni), pin = $('.trip__pin'), N = stops.length - 1;
  const at = () => { const r = trip.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1) * N; };
  const go = i => scrollTo({ top: trip.offsetTop + (trip.offsetHeight - innerHeight) * i / N, behavior: still ? 'auto' : 'smooth' });
  marks.forEach(b => b.addEventListener('click', () => go(+b.dataset.go)));
  const V = stops.map(s => +s.dataset.volts || 0);
  let shown = -1;
  const ui = p => {
    const near = Math.round(p), on = Math.abs(p - near) < .37 ? near : -1;
    if (on !== shown) { shown = on; stops.forEach((s, i) => s.classList.toggle('is-on', i === on)); marks.forEach((b, i) => { if (i + 1 === on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
    marks.forEach((b, i) => b.classList.toggle('is-past', p > i + .8));
    uni.style.setProperty('--run', clamp((p - 1) / (N - 1), 0, 1));
    pin.classList.toggle('is-night', p > 3.52);
    // el voltaje baja por pasos reales: 138 kV, 69 kV, 13.8 kV y 240 V
    volts.classList.toggle('is-on', p > .63 && p < 4.37);
    const i = clamp(Math.floor(p), 1, 3), t = clamp((p - i - .3) / .4, 0, 1), v = V[i] * Math.pow(V[i + 1] / V[i], t), kv = v >= 1000;
    num.textContent = kv ? (v >= 1e5 || Math.abs(v - 69000) < 1 ? Math.round(v / 1000) : (v / 1000).toFixed(1)) : Math.round(v / 10) * 10; unit.textContent = kv ? 'kV' : 'V';
  };
  const flat = () => root.classList.add('no-gl');          // sin WebGL el recorrido se lee como una lista normal
  const supported = (() => { try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; } })();
  if (!supported) flat();
  else {
    let p = at(), last = 0, line = null, tick = 0; ui(p);
    const frame = ms => {
      requestAnimationFrame(frame); const dt = Math.min(.1, (ms - last) / 1000 || .016); last = ms;
      const goal = at(); p = still ? goal : Math.abs(goal - p) < .0004 ? goal : p + (goal - p) * (1 - Math.exp(-dt * 7)); 
      const r = trip.getBoundingClientRect(), seen = r.bottom > 0; nav.classList.toggle('is-over', r.bottom > innerHeight - 40); if (!seen || !line) return;
      ui(p); line.draw(p, ms / 1000, dt); if (!document.hidden) line.pace(dt); if (p > 3.4 && p < 4.6 && (tick += dt) > 1.5) { tick = 0; line.read(); }
    };
    import('./line.js').then(async m => { line = m.startLine($('#gl'), still); await line.compile(); for (const v of [6, 4.5, p]) line.draw(v, 0, .016); pin.classList.add('is-live'); requestAnimationFrame(frame); window.__line = { jump: v => { scrollTo(0, trip.offsetTop + (trip.offsetHeight - innerHeight) * v / N); p = v; } }; })
      .catch(e => { console.error(e); flat(); });
  }
  if (root.classList.contains('no-gl')) nav.classList.remove('is-over');
}

/* ---------- especialidades: la que se señala se abre ---------- */
const areas = $$('.area');
areas.forEach(a => ['pointerenter', 'focusin'].forEach(ev => a.addEventListener(ev, () => areas.forEach(b => b.classList.toggle('is-on', b === a)))));

/* ---------- buscador ---------- */
const q = $('#q');
if (q) {
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const data = JSON.parse($('#index').textContent).map(r => ({ t: r[0], m: r[1], g: r[2], u: r[3], k: plain([r[0], ...r[1], r[2]].join(' ')) }));
  const tel = $('.nav__cta'), call = `<a href="${tel.getAttribute('href')}">${tel.textContent}</a>`;
  const found = $('#found'), hits = $('#hits'), chips = $$('[data-q]'), few = [2, 13, 19, 25, 30, 38];
  // resalta sin alterar acentos: compara letra por letra ya sin tildes
  const mark = (s, words) => {
    const k = [...s].map(plain).map(c => c || ' '), flat = k.map(c => c[0]).join(''), on = new Array(k.length).fill(false); let out = '', open = false;
    words.forEach(w => { for (let i = flat.indexOf(w); i > -1; i = flat.indexOf(w, i + 1)) for (let j = 0; j < w.length; j++) on[i + j] = true; });
    [...s].forEach((c, i) => { if (on[i] !== open) { out += on[i] ? '<mark>' : '</mark>'; open = on[i]; } out += esc(c); }); return out + (open ? '</mark>' : '');
  };
  const run = () => {
    const words = plain(q.value).split(/\s+/).filter(Boolean), list = words.length ? data.filter(d => words.every(w => d.k.includes(w))) : few.map(i => data[i]).filter(Boolean);
    chips.forEach(c => c.setAttribute('aria-pressed', plain(c.dataset.q) === plain(q.value.trim())));
    found.innerHTML = !words.length ? 'Algunos de nuestros trabajos:' : list.length ? `Sí. ${list.length} ${list.length === 1 ? 'resultado' : 'resultados'}:` : 'No aparece en la lista. Llámenos y le decimos si lo hacemos: ' + call + '.';
    hits.innerHTML = list.slice(0, 40).map(d => `<li><a href="servicios/${d.u}"><strong>${mark(d.t, words)}</strong>${d.m.length ? `<span>${mark(d.m.join(', '), words)}</span>` : ''}<small>${esc(d.g)}</small></a></li>`).join('');
    hits.scrollTop = 0;
  };
  q.addEventListener('input', run);
  chips.forEach(c => c.addEventListener('click', () => { q.value = plain(q.value) === plain(c.dataset.q) ? '' : c.dataset.q; run(); }));
  run();
}

/* ---------- fotos ---------- */
const work = $('#work');
if (work) {
  const btns = $$('[data-move]'), ends = () => { btns[0].disabled = work.scrollLeft < 8; btns[1].disabled = work.scrollLeft > work.scrollWidth - work.clientWidth - 8; };
  btns.forEach(b => b.addEventListener('click', () => work.scrollBy({ left: b.dataset.move * work.clientWidth * .7, behavior: still ? 'auto' : 'smooth' })));
  work.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
}
