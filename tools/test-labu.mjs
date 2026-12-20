// Test całej biblioteki w laboratorium (headless Edge/CDP): ładowanie każdego modelu,
// widoki, tryby, interakcje, błędy strony i zwalnianie pamięci GPU.
// Wymaga uruchomionego serwera: bun tools/lab-save.mjs (port 8138).
// Użycie: bun tools/test-labu.mjs   → wynik w audit/test-labu.json + podsumowanie w konsoli.
import { mkdirSync, writeFileSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { tmpdir } from 'os';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.LAB_PORT || 8138);
const CDP = Number(process.env.CDP_PORT || 9233);
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const INTERAKTYWNE = ['komputer', 'terminal', 'stanowisko-komputer', 'prasa', 'skrzynia', 'pendrive'];
const profile = join(tmpdir(), 'zlomownia-testlab-' + Date.now());
mkdirSync(profile, { recursive: true });
const edge = Bun.spawn([EDGE, '--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--window-size=1400,1000', '--remote-debugging-port=' + CDP, '--user-data-dir=' + profile, 'about:blank'], { stdout: 'ignore', stderr: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map(); let pageErrors = [], netErrors = [];
async function getWs() {
  for (let i = 0; i < 80; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${CDP}/json/list`)).json(); const p = l.find(x => x.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch (e) {}
    await sleep(250);
  }
  throw new Error('Brak CDP');
}
function send(method, params) {
  return new Promise((res, rej) => { const i = ++msgId; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
}
async function ev(expression, awaitPromise = true) {
  const r = await send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true });
  if (r.exceptionDetails) throw new Error('JS: ' + JSON.stringify(r.exceptionDetails.exception || r.exceptionDetails));
  return r.result.value;
}

const out = { data: new Date().toISOString().slice(0, 16).replace('T', ' '), serwer: 'http://127.0.0.1:' + PORT + '/models-lab.html', modele: [], bledy: [], podsumowanie: {} };
try {
  const ping = await (await fetch(`http://127.0.0.1:${PORT}/__ping`)).text().catch(() => '');
  if (!ping.includes('zlomownia-lab-save')) throw new Error('Uruchom najpierw: bun tools/lab-save.mjs');
  ws = new WebSocket(await getWs());
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') pageErrors.push(m.params.exceptionDetails.text + ' ' + (m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description || ''));
    else if (m.method === 'Network.loadingFailed') netErrors.push(m.params.errorText || 'loadingFailed');
  };
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/models-lab.html?test=${Date.now()}` });
  for (let i = 0; i < 250; i++) {
    if (await ev(`!!(window.__lab && window.__lab.state && window.__lab.state.manifest && window.__zrzuty)`).catch(() => false)) break;
    await sleep(250);
  }
  await sleep(800);
  const ids = await ev(`window.__lab.state.manifest.modele.map(m => m.id)`);
  for (const id of ids) {
    pageErrors = []; netErrors = [];
    const t0 = Date.now();
    await ev(`(async () => { const z = window.__zrzuty; const s = window.__lab.state; window.__lab.load(${JSON.stringify(id)}); await new Promise(r => { let n = 0; const t = setInterval(() => { const st = window.__lab.state; if ((st.meta && st.meta.id === ${JSON.stringify(id)} && st.model && st.model.children.length) || ++n > 800) { clearInterval(t); r(); } }, 25); }); })(); true`);
    let ok = false;
    for (let i = 0; i < 100; i++) {
      ok = await ev(`(() => { const s = window.__lab && window.__lab.state; return !!(s && s.meta && s.meta.id === ${JSON.stringify(id)} && s.model); })()`).catch(() => false);
      if (ok) break; await sleep(120);
    }
    if (!ok) { out.modele.push({ id, ok: false, blad: 'nie wczytano modelu' }); continue; }
    await sleep(450);
    let rec;
    try {
      rec = await ev(`(() => {
        const L = window.__lab, s = L.state, m = s.model;
        let meshes = 0; m.traverse(o => { if (o.isMesh) meshes++; });
        const b = s.bbox, sz = [b.size.x, b.size.y, b.size.z].map(v => +v.toFixed(3));
        L.setView('front'); L.setView('top'); L.setView('iso');
        const btns = [...document.querySelectorAll('#inter-body button')].map(x => x.textContent);
        return { meshes, size: sz, R: +b.R.toFixed(3), btns, mem: L.memory, infoRows: document.querySelectorAll('#info-body tr').length };
      })()`);
    } catch (e) { rec = { blad: String(e && e.message || e) }; }
    const inter = INTERAKTYWNE.includes(id);
    const pass = !rec.blad && rec.meshes > 0 && rec.size && rec.size.every(v => v > 0) && (!inter || (rec.btns && rec.btns.length > 0)) && pageErrors.length === 0 && netErrors.length === 0;
    out.modele.push({ id, ok: pass, interaktywne: inter, czas_ms: Date.now() - t0, ...rec, bledy_strony: pageErrors.slice(0, 3), bledy_sieci: netErrors.slice(0, 3) });
    if (!pass) out.bledy.push(id + ': ' + JSON.stringify({ rec, pageErrors: pageErrors.slice(0, 2), netErrors: netErrors.slice(0, 2) }));
    console.log((pass ? 'OK ' : 'BŁĄD ') + id, rec.meshes + ' siatek', 'btn=' + (rec.btns ? rec.btns.length : 0), 'mem=' + (rec.mem ? rec.mem.geometries + '/' + rec.mem.textures : '?'));
  }
  // kontrola pamięci: dwukrotne wczytanie tego samego modelu po pełnej pętli (po pierwszym wczytaniu stara wersja jest zwolniona)
  const first = ids.find(x => !String(x).startsWith('stary')) || ids[0];
  async function loadWait(id) {
    await ev(`window.__lab.load(${JSON.stringify(id)}); true`);
    for (let i = 0; i < 100; i++) {
      const ok = await ev(`(() => { const s = window.__lab.state; return !!(s && s.meta && s.meta.id === ${JSON.stringify(id)} && s.model); })()`).catch(() => false);
      if (ok) break; await sleep(120);
    }
    await sleep(500);
  }
  await loadWait(first);
  const memA = JSON.parse(await ev(`JSON.stringify(window.__lab.memory)`));
  await loadWait(first);
  const memB = JSON.parse(await ev(`JSON.stringify(window.__lab.memory)`));
  out.podsumowanie = {
    modeli: out.modele.length,
    ok: out.modele.filter(m => m.ok).length,
    bledy: out.modele.filter(m => !m.ok).length,
    interaktywne: out.modele.filter(m => m.interaktywne).map(m => m.id),
    pamiec_test: { model: first, przed_powtorka: memA, po_powtorce: memB, wyciek: memB.geometries > memA.geometries || memB.textures > memA.textures },
  };
  console.log('PODSUMOWANIE', JSON.stringify(out.podsumowanie));
} catch (e) {
  out.bledy.push('BŁĄD TESTU: ' + String(e && e.message || e));
  console.error(out.bledy[out.bledy.length - 1]);
  process.exitCode = 1;
} finally {
  try { ws && ws.close(); } catch (e) {}
  try { edge.kill(); } catch (e) {}
}
delete out._pierwszyMem;
mkdirSync(ROOT + '/audit', { recursive: true });
writeFileSync(ROOT + '/audit/test-labu.json', JSON.stringify(out, null, 1));
console.log('Zapisano audit/test-labu.json');
