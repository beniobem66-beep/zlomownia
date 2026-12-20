// Generowanie zrzutów kontrolnych całej biblioteki przez headless Edge (CDP).
// Wymaga uruchomionego serwera: bun tools/lab-save.mjs (port 8138).
// Użycie: bun tools/lab-zrzuty.mjs [id ...]   (bez argumentów = cała biblioteka, tylko nieaktualne)
import { mkdirSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';

const PORT = 8138;
const CDP = Number(process.env.CDP_PORT || 9224);
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const wanted = process.argv.slice(2);
const profile = join(tmpdir(), 'zlomownia-zrzuty-' + Date.now());
mkdirSync(profile, { recursive: true });
const edge = Bun.spawn([
  EDGE, '--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--window-size=1400,1000',
  '--remote-debugging-port=' + CDP, '--user-data-dir=' + profile, 'about:blank',
], { stdout: 'ignore', stderr: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getWs() {
  for (let i = 0; i < 80; i++) {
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
function send(method, params) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
}
async function ev(expression, awaitPromise = false) {
  const r = await send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true });
  if (r.exceptionDetails) throw new Error('JS: ' + JSON.stringify(r.exceptionDetails));
  return r.result.value;
}

try {
  const ping = await fetch(`http://127.0.0.1:${PORT}/__ping`);
  if (!(await ping.text()).includes('zlomownia-lab-save')) throw new Error('Uruchom najpierw: bun tools/lab-save.mjs');
  ws = new WebSocket(await getWs());
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); }
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/models-lab.html` });
  for (let i = 0; i < 200; i++) {
    const ok = await ev(`!!(window.__zrzuty && window.__lab && window.__lab.state && window.__lab.state.manifest)`).catch(() => false);
    if (ok) break;
    await sleep(250);
  }
  const helper = await ev(`!!(window.__zrzuty && window.__zrzuty.S && window.__zrzuty.S.helper)`);
  console.log('lab gotowy, zapis lokalny:', helper);
  if (!wanted.length) {
    await ev(`window.__res = null; window.__zrzuty.runAll().then(r => { window.__res = r || { ok: true }; }).catch(e => { window.__res = { blad: String(e && e.message || e) }; }); true`);
  } else {
    await ev(`window.__res = null; (async () => { const z = window.__zrzuty; const out = []; for (const id of ${JSON.stringify(wanted)}) { const m = window.__lab.state.manifest.modele.find(x => x.id === id); if (!m) { out.push(id + ': brak w manifeście'); continue; } try { const g = await z.runOne(m, true); out.push(id + ': ' + Object.keys((g && g.blobs) || {}).length + ' zrzutów' + ((g && g.errors && g.errors.length) ? ' BŁĘDY: ' + g.errors.join('; ') : '')); } catch (e) { out.push(id + ': ' + String(e && e.message || e)); } } return out; })().then(r => { window.__res = r; }).catch(e => { window.__res = { blad: String(e && e.message || e) }; }); true`);
  }
  let last = '';
  for (let i = 0; i < 1200; i++) {
    await sleep(5000);
    const res = await ev(`JSON.stringify(window.__res)`);
    const txt = await ev(`(document.querySelector('#gen-txt') && document.querySelector('#gen-txt').textContent) || ''`);
    if (txt && txt !== last) { last = txt; console.log('[postęp]', txt); }
    if (res && res !== 'null') { console.log('WYNIK:', res); break; }
  }
} catch (e) {
  console.error('BŁĄD:', e && e.message || e);
  process.exitCode = 1;
} finally {
  try { ws && ws.close(); } catch (e) {}
  try { edge.kill(); } catch (e) {}
}
