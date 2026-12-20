// Lokalny serwer laboratorium z zapisem zrzutów do repozytorium.
// Uruchom: bun tools/lab-save.mjs   →  http://127.0.0.1:8138/models-lab.html
// Serwuje pliki projektu i przyjmuje zrzuty z laboratorium:
//   POST /__zrzut?id=<id>&view=<widok>&sha=<sha256>  → screenshots/<id>/<widok>.png
//   POST /__zrzuty-manifest  { id, zrzuty }            → aktualizuje models/biblioteka.json
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..') + '/';
const PORT = Number(process.env.LAB_PORT || 8138);
const MAN = ROOT + 'models/biblioteka.json';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.glb': 'model/gltf-binary' };
const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
let queue = Promise.resolve();

Bun.serve({
  hostname: '127.0.0.1', port: PORT,
  async fetch(req) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: H });
    const u = new URL(req.url);
    const p = decodeURIComponent(u.pathname);
    if (p === '/__ping') return new Response('zlomownia-lab-save', { headers: { ...H, 'Content-Type': 'text/plain' } });
    if (req.method === 'POST' && p === '/__zrzut') {
      const id = (u.searchParams.get('id') || '').replace(/[^a-z0-9_.-]/gi, '');
      const view = (u.searchParams.get('view') || '').replace(/[^a-z0-9_.-]/gi, '');
      if (!id || !view) return new Response('bad args', { status: 400, headers: H });
      const man = JSON.parse(readFileSync(MAN, 'utf8'));
      const m = man.modele.find((x) => x.id === id);
      if (!m) return new Response('unknown id', { status: 404, headers: H });
      const sha = u.searchParams.get('sha') || '';
      if (sha && m.statystyki && m.statystyki.sha256 && sha !== m.statystyki.sha256) return new Response('sha mismatch: plik GLB ma inną sumę niż zrzut', { status: 409, headers: H });
      const dir = ROOT + 'screenshots/' + id + '/';
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      const buf = new Uint8Array(await req.arrayBuffer());
      if (buf.length < 1000) return new Response('plik za mały', { status: 400, headers: H });
      writeFileSync(dir + view + '.png', buf);
      return new Response('ok ' + buf.length, { headers: H });
    }
    if (req.method === 'POST' && p === '/__zrzuty-manifest') {
      const body = await req.json();
      const id = String(body.id || '');
      queue = queue.then(async () => {
        const man = JSON.parse(readFileSync(MAN, 'utf8'));
        const m = man.modele.find((x) => x.id === id);
        if (!m || !body.zrzuty) return;
        const z = body.zrzuty;
        // uwzględnij tylko pliki, które naprawdę istnieją na dysku
        const widoki = {};
        for (const [k, v] of Object.entries(z.widoki || {})) if (existsSync(ROOT + v)) widoki[k] = v;
        z.widoki = widoki;
        if (m.statystyki && z.sha256 && z.sha256 !== m.statystyki.sha256) { z.aktualne = false; z.status = 'nieaktualne'; }
        m.zrzuty = z;
        man.aktualizacja = new Date().toISOString().slice(0, 10);
        writeFileSync(MAN, JSON.stringify(man, null, 1));
      });
      await queue;
      return new Response('ok', { headers: H });
    }
    // pliki statyczne
    let path = p === '/' ? '/index.html' : p;
    const file = Bun.file(ROOT + path);
    if (!(await file.exists())) return new Response('404 ' + path, { status: 404, headers: H });
    const ext = path.slice(path.lastIndexOf('.'));
    return new Response(file, { headers: { ...H, 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' } });
  },
});
console.log('Laboratorium + zapis zrzutów: http://127.0.0.1:' + PORT + '/models-lab.html');
