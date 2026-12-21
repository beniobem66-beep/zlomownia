// Eksport modeli z katalog.html (SETS.nowe) do models/<id>-v1.glb przez headless Edge (CDP).
// Użycie: bun tools/export-glb.mjs [id ...]   (bez argumentów = wszystkie poza telewizorem)
// Wymaga: Edge w standardowej lokalizacji, dostęp do unpkg (GLTFExporter r128).
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { tmpdir } from 'os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MODELS = ROOT + '/models';
const PORT = 8139;
const CDP = 9223;
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

// id, indeks w SETS.nowe, plik GLB
const MODELS_LIST = [
  ['pralka', 1, 'pralka-v1.glb'], ['lodowka', 2, 'lodowka-v1.glb'], ['kuchenka', 3, 'kuchenka-v1.glb'],
  ['beczka', 4, 'beczka-v1.glb'], ['skrzynia', 5, 'skrzynia-v1.glb'], ['komputer', 6, 'komputer-v1.glb'],
  ['transformator', 7, 'transformator-v1.glb'], ['auto', 8, 'auto-v1.glb'], ['czolg', 9, 'czolg-v1.glb'],
  ['kontener-rdzawy', 10, 'kontener-rdzawy-v1.glb'], ['kontener-niebieski', 11, 'kontener-niebieski-v1.glb'],
  ['kontener-zielony', 12, 'kontener-zielony-v1.glb'], ['kontener-zolty', 13, 'kontener-zolty-v1.glb'],
  ['reaktor', 14, 'reaktor-v1.glb'], ['prasa', 15, 'prasa-v1.glb'], ['wieza', 16, 'wieza-v1.glb'],
  ['terminal', 17, 'terminal-v1.glb'], ['plonaca-beczka', 18, 'plonaca-beczka-v1.glb'], ['dron', 19, 'dron-v1.glb'],
  ['ramie-kop3r', 20, 'ramie-kop3r-v1.glb'], ['blok-wiezy', 21, 'blok-wiezy-v1.glb'], ['zlom', 22, 'zlom-v1.glb'],
  ['odlamek', 23, 'odlamek-v1.glb'], ['pendrive', 24, 'pendrive-v1.glb'], ['stanowisko-komputer', 25, 'stanowisko-komputer-v1.glb'],
  ['opona-widlowa', 26, 'opona-widlowa-v1.glb'],
  ['opona-widlowa-zlom-1', 27, 'opona-widlowa-zlom-1-v1.glb'], ['opona-widlowa-zlom-2', 28, 'opona-widlowa-zlom-2-v1.glb'],
  ['opona-widlowa-zlom-3', 29, 'opona-widlowa-zlom-3-v1.glb'], ['opona-widlowa-zlom-4', 30, 'opona-widlowa-zlom-4-v1.glb'],
  ['pralka-whirlpool', 31, 'pralka-whirlpool-v1.glb'],
  ['pralka-whirlpool-zlom-1', 32, 'pralka-whirlpool-zlom-1-v1.glb'], ['pralka-whirlpool-zlom-2', 33, 'pralka-whirlpool-zlom-2-v1.glb'],
  ['pralka-whirlpool-zlom-3', 34, 'pralka-whirlpool-zlom-3-v1.glb'], ['pralka-whirlpool-zlom-4', 35, 'pralka-whirlpool-zlom-4-v1.glb'],
];

const args = process.argv.slice(2);
const wanted = args.length ? MODELS_LIST.filter(m => args.includes(m[0])) : MODELS_LIST;
if (!wanted.length) { console.error('Nieznane id:', args.join(', ')); process.exit(1); }

// ── serwer statyczny + zapis GLB ──
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.glb': 'model/gltf-binary' };
const server = Bun.serve({
  hostname: '127.0.0.1', port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    if (req.method === 'POST' && url.pathname.startsWith('/__glb/')) {
      const name = url.pathname.slice(7).replace(/[^a-z0-9._-]/gi, '');
      if (!name.endsWith('.glb')) return new Response('bad', { status: 400 });
      mkdirSync(MODELS, { recursive: true });
      const buf = await req.arrayBuffer();
      writeFileSync(join(MODELS, name), Buffer.from(buf));
      return new Response('ok ' + buf.byteLength);
    }
    let p = decodeURIComponent(url.pathname);
    if (p === '/') p = '/index.html';
    const f = Bun.file(ROOT + p);
    if (!(await f.exists())) return new Response('404', { status: 404 });
    const ext = p.slice(p.lastIndexOf('.'));
    return new Response(f, { headers: { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' } });
  },
});

// ── headless Edge + CDP ──
const profile = join(tmpdir(), 'zlomownia-export-' + Date.now());
mkdirSync(profile, { recursive: true });
const edge = Bun.spawn([
  EDGE, '--headless=new', '--disable-gpu', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--window-size=1280,800',
  '--remote-debugging-port=' + CDP, '--user-data-dir=' + profile, 'about:blank',
], { stdout: 'ignore', stderr: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${CDP}/json/list`);
      const list = await r.json();
      const page = list.find(x => x.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch (e) {}
    await sleep(250);
  }
  throw new Error('Brak CDP');
}
let ws, msgId = 0;
const pending = new Map();
const events = [];
function send(method, params) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
}
let loaded = false;
async function connect(url) {
  ws = new WebSocket(url);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); }
    else if (m.method === 'Page.loadEventFired') loaded = true;
  };
  await send('Page.enable');
  await send('Runtime.enable');
}

try {
  const wurl = await getWs();
  await connect(wurl);
  loaded = false;
  await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/katalog.html?set=nowe` });
  for (let i = 0; i < 120 && !loaded; i++) await sleep(100);
  if (!loaded) throw new Error('katalog nie wczytal sie');
  await sleep(500);

  const r0 = await send('Runtime.evaluate', {
    expression: `new Promise((res) => { const s = document.createElement('script'); s.src = 'https://unpkg.com/three@0.128.0/examples/js/exporters/GLTFExporter.js'; s.onload = () => res(!!(window.THREE && THREE.GLTFExporter)); s.onerror = () => res('load-error'); document.head.appendChild(s); })`,
    awaitPromise: true, returnByValue: true,
  });
  if (r0.result.value !== true) throw new Error('GLTFExporter: ' + JSON.stringify(r0.result.value));
  console.log('GLTFExporter gotowy');

  for (const [id, idx, file] of wanted) {
    const expr = `(async () => {
      try {
        await Promise.all(window.__texLoads || []);
        await new Promise(r => setTimeout(r, 120));
        const item = SETS.nowe[${idx}];
        const g = new THREE.Group();
        const b = item.build(g);
        if (b && b !== g) g.add(b);
        g.updateMatrixWorld(true);
        if (typeof nazwijMaterialy === 'function') nazwijMaterialy(g, ${JSON.stringify(id)});
        const ex = new THREE.GLTFExporter();
        const buf = await new Promise((res, rej) => { try { ex.parse(g, res, { binary: true, onlyVisible: false }); } catch (e) { rej(e); } });
        const r = await fetch('/__glb/${file}', { method: 'POST', body: new Uint8Array(buf) });
        let meshes = 0, mats = new Set();
        g.traverse(o => { if (o.isMesh) { meshes++; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m && mats.add(m.name || '?')); } });
        return JSON.stringify({ ok: r.ok, bytes: buf.byteLength, meshes, mats: mats.size, names: [...mats].slice(0, 3) });
      } catch (e) { return 'ERR: ' + (e && e.stack ? e.stack : e); }
    })()`;
    const rr = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    const val = rr.result && rr.result.value;
    console.log(id, '→', file, val);
    if (typeof val !== 'string' || val.startsWith('ERR')) throw new Error('Eksport ' + id + ' nieudany: ' + JSON.stringify(rr));
    await sleep(100);
  }
} finally {
  try { ws && ws.close(); } catch (e) {}
  try { edge.kill(); } catch (e) {}
  try { server.stop(true); } catch (e) {}
  await sleep(400);
  try { rmSync(profile, { recursive: true, force: true }); } catch (e) {}
}
console.log('Gotowe.');
process.exit(0);
