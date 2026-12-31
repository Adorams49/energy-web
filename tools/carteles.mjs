/* Imagen fija de cada escena en miniatura (assets/img/3d/): se ve mientras carga el 3D y se queda si el equipo no puede dibujarlo.
   Hay que volver a sacarlas si cambia una escena de src/minis.js. Uso, con la página abierta en preview.bat:
     node tools/carteles.mjs [http://localhost:8090/]      (necesita Chrome) */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import sharp from 'sharp';

const url = process.argv[2] || 'http://localhost:8090/', port = 9871, profile = path.join(os.tmpdir(), 'energy-carteles'), out = fileURLToPath(new URL('../assets/img/3d/', import.meta.url)), sleep = t => new Promise(r => setTimeout(r, t));
fs.mkdirSync(out, { recursive: true });
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ch = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--disable-http-cache', '--enable-gpu', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
let list; for (let i = 0; i < 60; i++) { try { list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (list.some(t => t.type === 'page')) break; } catch { /* todavía abre */ } await sleep(200); }
const ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); wait.get(d.id)?.(d.result); };
const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description); return r.result.value; };

await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__here = true;' });      // el 3D corre en la página, para poder pedirle cuadros
await send('Page.navigate', { url }); await sleep(1500); await ev('scrollTo(0, document.querySelector(".areas").offsetTop + 300)');
const ids = await ev('[...document.querySelectorAll(".mini canvas")].map(c => [c.id, c.parentNode.className])');
for (let i = 0; i < 150; i++) { if (await ev('document.querySelectorAll(".mini.is-live").length') === ids.length) break; await sleep(300); }
for (const [name, cls] of ids) for (const [suf, w, h] of [['', 1920, /wide/.test(cls) ? 366 : 835], ['-m', 900, /wide/.test(cls) ? 540 : /low/.test(cls) ? 372 : 470]]) {
  const png = await ev(`(async () => {
    const e = window.__engine.peek(), s = e.minis.list.find(q => q.id === '${name}'), v = e.view;
    window.__engine.on({ view: { dpr: 1, rects: Object.fromEntries(Object.keys(v.rects).map(k => [k, { top: -9999, width: 10, height: 10 }])) } }); await new Promise(r => setTimeout(r, 60));
    e.minis.still(s, { top: (v.vh - ${h}) / 2, width: ${w}, height: ${h} });
    return new Promise(r => { s.canvas.toBlob(b => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(b); }); });
  })()`);
  const f = name.replace('mini-', '') + suf + '.avif', i = await sharp(Buffer.from(png, 'base64')).avif({ quality: 46, effort: 6 }).toFile(out + f); console.log(f, `${i.width}x${i.height}`, (i.size / 1000).toFixed(0) + ' kB');
}
ws.close(); ch.kill(); process.exit(0);
