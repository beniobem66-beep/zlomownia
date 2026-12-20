// Odświeża miniatury biblioteki (models/mini/*.png) z aktualnych zrzutów kontrolnych
// (screenshots/<id>/front-45.png → 480×360 PNG). Wymaga: bun tools/lab-save.mjs (port 8138).
// Użycie: bun tools/mini-odswiez.mjs [id ...]   (bez argumentów = wszystkie modele bieżące)
import { writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { tmpdir } from 'os';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.LAB_PORT || 8138);
const CDP = Number(process.env.CDP_PORT || 9234);
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const wanted = process.argv.slice(2);
const profile = join(tmpdir(), 'zlomownia-mini-' + Date.now());
mkdirSync(profile, { recursive: true });
const edge = Bun.spawn([EDGE, '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--remote-debugging-port=' + CDP, '--user-data-dir=' + profile, 'about:blank'], { stdout: 'ignore', stderr: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map();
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
try {
  const ping = await (await fetch(`http://127.0.0.1:${PORT}/__ping`)).text().catch(() => '');
  if (!ping.includes('zlomownia-lab-save')) throw new Error('Uruchom najpierw: bun tools/lab-save.mjs');
  ws = new WebSocket(await getWs());
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
  };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/models-lab.html` });
  const man = await (await fetch(`http://127.0.0.1:${PORT}/models/biblioteka.json`)).json();
  let ok = 0, skip = 0;
  for (const m of man.modele) {
    if (wanted.length && !wanted.includes(m.id)) continue;
    if (!wanted.length && String(m.id).startsWith('stary')) continue;
    if (!m.mini) { skip++; continue; }
    const src = 'screenshots/' + m.id + '/front-45.png';
    if (!existsSync(ROOT + '/' + src)) { console.log('brak zrzutu', src); skip++; continue; }
    const dataUrl = await ev(`new Promise((res, rej) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 480; c.height = 360; const g = c.getContext('2d'); g.fillStyle = '#25282c'; g.fillRect(0, 0, 480, 360); g.drawImage(im, 0, 0, 480, 360); res(c.toDataURL('image/png')); }; im.onerror = () => rej(new Error('nie wczytano obrazu')); im.src = '${src}?t=${Date.now()}'; })`);
    const b64 = String(dataUrl).split(',')[1];
    writeFileSync(ROOT + '/' + m.mini, Buffer.from(b64, 'base64'));
    ok++;
    console.log('mini', m.id, '→', m.mini);
  }
  console.log('Gotowe: zaktualizowane', ok, 'pominięte', skip);
} catch (e) {
  console.error('BŁĄD:', e && e.message || e);
  process.exitCode = 1;
} finally {
  try { ws && ws.close(); } catch (e) {}
  try { edge.kill(); } catch (e) {}
}
