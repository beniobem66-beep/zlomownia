// ZŁOMOWNIA — aplikacja Electron (launcher z ustawieniami → gra w pełnym ekranie)
const { app, BrowserWindow, ipcMain, screen, protocol, net, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const settings = require('./settings.cjs');

const ROOT = path.resolve(__dirname, '..');
const SMOKE = process.env.ZLOMOWNIA_SMOKE === '1';
const SHOT_DIR = process.env.ZLOMOWNIA_SMOKE_SHOT || '';
const SMOKE_DEFAULT = process.env.ZLOMOWNIA_SMOKE_DOMYSLNE === '1'; // test na domyślnych ustawieniach gry (wysoka jakość)

async function shot(win, name) {
  if (!SHOT_DIR) return;
  try {
    const img = await win.webContents.capturePage();
    fs.writeFileSync(path.join(SHOT_DIR, name), img.toPNG());
  } catch (e) { console.log('ZLOMOWNIA_SMOKE_SHOT_ERR ' + e.message); }
}
// ── MONITOR DEBUGOWANIA ──────────────────────────────────────────────────────
// Zbiera logi (błędy i ostrzeżenia JS z gry i launchera, zdarzenia okien, wpisy z gry przez
// window.zlomownia.log), zapisuje je na bieżąco do pliku userData/logi/zlomownia.log i wysyła
// do launchera oraz do gry (nakładka pod klawiszem F3).
// Polecenia dla monitora: plik userData/logi/polecenie.js — kod JS wykonywany w oknie gry
// (wynik wraca do logu jako [cmd] wynik: ...). Plik jest usuwany po wykonaniu.
const DEBUG = { wpisy: [], max: 600, plik: null, katalog: null };
function debugOtworzPlik() {
  try {
    DEBUG.katalog = path.join(app.getPath('userData'), 'logi');
    fs.mkdirSync(DEBUG.katalog, { recursive: true });
    DEBUG.plik = path.join(DEBUG.katalog, 'zlomownia.log');
    fs.writeFileSync(DEBUG.plik, '');
  } catch (e) { DEBUG.plik = null; DEBUG.katalog = null; }
}
function debugCzas(d) {
  const p = (n, w) => String(n).padStart(w || 2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) + '.' + p(d.getMilliseconds(), 3);
}
function debugLog(zrodlo, poziom, tekst) {
  const wpis = { t: debugCzas(new Date()), z: String(zrodlo), p: String(poziom || 'info'), m: String(tekst === undefined ? '' : tekst).slice(0, 1500) };
  if (wpis.z === 'stan') { for (let i = DEBUG.wpisy.length - 1; i >= 0; i--) if (DEBUG.wpisy[i].z === 'stan') DEBUG.wpisy.splice(i, 1); }
  DEBUG.wpisy.push(wpis);
  if (DEBUG.wpisy.length > DEBUG.max) DEBUG.wpisy.splice(0, DEBUG.wpisy.length - DEBUG.max);
  if (DEBUG.plik) { try { fs.appendFileSync(DEBUG.plik, wpis.t + ' [' + wpis.z + '] ' + wpis.p + ' ' + wpis.m + '\n'); } catch (e) {} }
  for (const w of [launcherWin, gameWin]) {
    if (!w || w.isDestroyed()) continue;
    if (w === gameWin && wpis.z === 'stan') continue;
    try { w.webContents.send('debug:line', wpis); } catch (e) {}
  }
}
function debugPodepnijOkno(win, tag) {
  const zr = tag === 'GAME' ? 'gra' : 'launcher';
  win.webContents.on('console-message', (_e, level, message, line, sourceId) => {
    if (level >= 2 && SMOKE) console.log('ZLOMOWNIA_CONSOLE_' + tag + ' ' + message);
    const poz = level >= 3 ? 'blad' : level === 2 ? 'ostrz' : 'info';
    const plik = String(sourceId || '').split('?')[0].split('/').pop();
    debugLog(zr, poz, message + (plik ? ' (' + plik + ':' + line + ')' : ''));
  });
  win.webContents.on('did-fail-load', (_e, kod, opis, url) => debugLog(tag, 'blad', 'nie wczytano (' + kod + ' ' + opis + '): ' + url));
  win.webContents.on('render-process-gone', (_e, d) => debugLog(tag, 'blad', 'proces okna zniknął: ' + (d && d.reason)));
  win.webContents.on('preload-error', (_e, p, err) => debugLog(tag, 'blad', 'błąd preload: ' + p + ' ' + (err && err.message)));
  win.webContents.on('unresponsive', () => debugLog(tag, 'ostrz', 'okno nie odpowiada'));
  win.webContents.on('responsive', () => debugLog(tag, 'info', 'okno znowu odpowiada'));
}
let cmdZajete = false;
function debugPolecenia() {
  if (cmdZajete || !DEBUG.katalog) return;
  const f = path.join(DEBUG.katalog, 'polecenie.js');
  if (!fs.existsSync(f)) return;
  cmdZajete = true;
  let kod = '';
  try { kod = fs.readFileSync(f, 'utf8').trim(); } catch (e) {}
  try { fs.unlinkSync(f); } catch (e) {}
  if (!kod) { cmdZajete = false; return; }
  const okno = (gameWin && !gameWin.isDestroyed()) ? gameWin : (launcherWin && !launcherWin.isDestroyed() ? launcherWin : null);
  if (!okno) { debugLog('cmd', 'blad', 'brak okna do wykonania polecenia'); cmdZajete = false; return; }
  debugLog('cmd', 'info', 'wykonuję: ' + kod.slice(0, 300).replace(/\s+/g, ' '));
  Promise.resolve().then(() => okno.webContents.executeJavaScript(kod, true)).then((wynik) => {
    let txt;
    try { txt = typeof wynik === 'string' ? wynik : JSON.stringify(wynik); } catch (e) { txt = String(wynik); }
    debugLog('cmd', 'wynik', 'wynik: ' + txt);
  }).catch((err) => debugLog('cmd', 'blad', 'błąd polecenia: ' + (err && err.message))).then(() => { cmdZajete = false; });
}

// Własny schemat app://zlomownia/... — dzięki niemu pobieranie modeli GLB i tekstur
// z plików lokalnych działa tak samo jak na stronie (fetch/XHR bez blokad file://).
protocol.registerSchemesAsPrivileged([{
  scheme: 'app',
  privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true },
}]);

let launcherWin = null;
let gameWin = null;

function preloadPath() { return path.join(__dirname, 'preload.cjs'); }

function resolutionSize(res) {
  if (typeof res === 'string' && /^\d+x\d+$/.test(res)) {
    const [w, h] = res.split('x').map(Number);
    return { width: Math.max(800, w), height: Math.max(600, h) };
  }
  const d = screen.getPrimaryDisplay().workAreaSize;
  return { width: Math.max(1024, d.width), height: Math.max(640, d.height) };
}

function createLauncher() {
  const win = new BrowserWindow({
    width: 1366,
    height: 800,
    minWidth: 1000,
    minHeight: 640,
    title: 'ZŁOMOWNIA',
    backgroundColor: '#0b0f14',
    autoHideMenuBar: true,
    show: false,
    webPreferences: { preload: preloadPath(), contextIsolation: true, nodeIntegration: false },
  });
  launcherWin = win;
  debugPodepnijOkno(win, 'LAUNCHER');
  win.loadURL('app://zlomownia/launcher.html');
  win.once('ready-to-show', () => win.show());
  win.on('closed', () => {
    launcherWin = null;
    if (gameWin && !gameWin.isDestroyed()) gameWin.close();
    if (process.platform !== 'darwin') app.quit();
  });
  return win;
}

function startGame() {
  if (gameWin && !gameWin.isDestroyed()) { gameWin.focus(); return; }
  const s = settings.loadSettings();
  const size = resolutionSize(s.resolution);
  const win = new BrowserWindow({
    width: size.width,
    height: size.height,
    minWidth: 800,
    minHeight: 600,
    title: 'ZŁOMOWNIA',
    backgroundColor: '#14100c',
    autoHideMenuBar: true,
    show: false,
    fullscreen: !!s.fullscreen,
    webPreferences: { preload: preloadPath(), contextIsolation: true, nodeIntegration: false },
  });
  gameWin = win;
  debugPodepnijOkno(win, 'GAME');
  debugLog('app', 'info', 'gra startuje (pełny ekran: ' + !!s.fullscreen + ', jakość: ' + s.quality + ', okno ' + size.width + '×' + size.height + ')');
  win.loadURL('app://zlomownia/index.html');
  win.once('ready-to-show', () => {
    win.show();
    if (s.fullscreen) win.setFullScreen(true);
    if (launcherWin && !launcherWin.isDestroyed()) launcherWin.hide();
    if (SMOKE) {
      const waitLoad = async () => {
        const t0 = Date.now();
        while (Date.now() - t0 < 90000) {
          try {
            const ready = await win.webContents.executeJavaScript(
              '!!(window.__game && !document.getElementById("startBtn").disabled)');
            if (ready) return true;
          } catch (e) {}
          await new Promise(r => setTimeout(r, 400));
        }
        return false;
      };
      waitLoad().then(async (ok) => {
        try {
          console.log('ZLOMOWNIA_SMOKE_LOADED ' + ok);
          const dbgMost = await win.webContents.executeJavaScript('typeof window.zlomownia.log + "/" + typeof window.zlomownia.onDebug');
          console.log('ZLOMOWNIA_SMOKE_DEBUG ' + JSON.stringify({ plik: !!DEBUG.plik, wpisy: DEBUG.wpisy.length, gra: dbgMost, katalog: DEBUG.katalog }));
          const info = await win.webContents.executeJavaScript(
            'JSON.stringify({ set: window.__game && window.__game.SET, state: window.__game && window.__game.state,' +
            ' junk: window.__game ? window.__game.world.junk.length : -1,' +
            ' models: window.__game ? Object.keys(window.__game.MODEL_PROTOS).length : -1,' +
            ' swiatWczytane: window.__game ? window.__game.SWIAT.wczytane : -1,' +
            ' swiatBrak: window.__game ? window.__game.SWIAT.brak : null,' +
            ' swiatInstancje: window.__game ? window.__game.SWIAT.instancje : -1,' +
            ' swiatSiatki: window.__game ? window.__game.SWIAT.siatki : -1,' +
            ' swiatObiekty: window.__game ? window.__game.SWIAT.obiekty : -1,' +
            ' swiatScalone: window.__game ? window.__game.SWIAT.scalone : -1,' +
            ' swiatCzas: window.__game ? window.__game.SWIAT.czas : -1,' +
            ' swiatKolizje: window.__game ? window.__game.SWIAT_KOL.ile : -1,' +
            ' junkSiatkiPrzed: window.__game ? window.__game.junkModelInfo.siatkiPrzed : -1,' +
            ' junkSiatkiPo: window.__game ? window.__game.junkModelInfo.siatkiPo : -1,' +
            ' haldy: window.__game ? window.__game.world.haldyInfo : null,' +
            ' wiezowce: window.__game ? window.__game.WIEZOWCE.obiekty.length : -1,' +
            ' mechPostep: window.__game ? +window.__game.MECH.u.value.toFixed(2) : -1,' +
            ' mechTex: window.__game ? window.__game.MECH.teksturaZaladowana : null,' +
            ' gracz: window.__game ? { wczytany: window.__game.GRACZ.wczytany, klipy: Object.keys(window.__game.GRACZ.akcje), aktualna: window.__game.GRACZ.aktualna } : null,' +
            ' swiat: window.__game ? window.__game.SWIAT.grupy.map(g => g.cz.id + ":" + g.grupa.visible) : null,' +
            ' calls: window.__game ? window.__game.renderer.info.render.calls : -1,' +
            ' tris: window.__game ? window.__game.renderer.info.render.triangles : -1,' +
            ' fov: window.__game ? Math.round(window.__game.camera.fov) : -1,' +
            ' pr: window.__game ? window.__game.renderer.getPixelRatio() : -1,' +
            ' shadows: window.__game ? window.__game.renderer.shadowMap.enabled : null,' +
            ' filter: window.__game ? window.__game.renderer.domElement.style.filter : "",' +
            ' tag: document.getElementById("startTagline").textContent.slice(0, 26),' +
            ' play: document.getElementById("startBtn").textContent })');
          console.log('ZLOMOWNIA_SMOKE_GAME ' + info);
          const fps = await win.webContents.executeJavaScript(
            'new Promise(res => { let n = 0; const t0 = performance.now();' +
            ' function f() { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res(Math.round(n / 2)); }' +
            ' requestAnimationFrame(f); })');
          console.log('ZLOMOWNIA_SMOKE_FPS ' + fps);
          // test kolizji: wstaw gracza w środek pierwszego kolidora i sprawdź, czy krok go wypycha
          const kol = await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; const pr = d => { const s = g.SWIAT_KOL; for (const a of s.komorki.values()) for (const c of a) { if (c.zona.widoczna && c.minY < 1 && c.maxY > 1.4 && c.maxX - c.minX < 8 && c.maxZ - c.minZ < 8) return c; } return null; };' +
            ' const c = pr(); if (!c) return "brak"; g.state = "play"; g.player.pos.set((c.minX + c.maxX) / 2, 0, (c.minZ + c.maxZ) / 2); g.step(0.016);' +
            ' const inBox = g.player.pos.x > c.minX && g.player.pos.x < c.maxX && g.player.pos.z > c.minZ && g.player.pos.z < c.maxZ;' +
            ' return JSON.stringify({ wypchniety: !inBox, x: +g.player.pos.x.toFixed(1), z: +g.player.pos.z.toFixed(1) }); })()');
          console.log('ZLOMOWNIA_SMOKE_KOLIZJA ' + kol);
          // widok gry bez nakładki startowej (obrót w różne strony, żeby zobaczyć świat)
          await win.webContents.executeJavaScript(
            '(() => { window.__game.state = "play"; window.__game.player.yaw = 0; window.__game.player.pitch = 0.05; window.__game.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-swiat-przod.png');
          await win.webContents.executeJavaScript(
            '(() => { window.__game.player.yaw = Math.PI; window.__game.player.pitch = 0.02; window.__game.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-swiat-tyl.png');
          await win.webContents.executeJavaScript(
            '(() => { window.__game.player.pos.set(50, 0, 0); window.__game.player.yaw = Math.PI / 2; window.__game.player.pitch = 0.02; window.__game.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-swiat-strefa1.png');
          // widok na hałdę Halda_S1_0 (strefa 1): skany Poly Haven (CC0) na hałdzie — 22.12.2026
          const haldaWynik = await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; const hx = 49.11, hz = -15.0; let ok = false, px = 46, pz = 4;' +
            ' for (let d = 4.6; d >= 3.4 && !ok; d -= 0.4) for (let k = 0; k < 24 && !ok; k++) {' +
            '   const a = k * Math.PI / 12; const x = hx + Math.cos(a) * d, z = hz + Math.sin(a) * d;' +
            '   if (Math.hypot(x, z) < 46.5 || !g.czyWolneOdSwiatu(x, z, 0.5)) continue; px = x; pz = z; ok = true; }' +
            ' g.player.pos.set(px, 0, pz); g.player.yaw = Math.atan2(-(hx - px), -(hz - pz));' +
            ' g.player.pitch = -0.2; g.step(0.016);' +
            ' return JSON.stringify({ ok, cel: [+px.toFixed(2), +pz.toFixed(2)], po: [+g.player.pos.x.toFixed(2), +g.player.pos.z.toFixed(2)], yaw: +g.player.yaw.toFixed(2) }); })()');
          console.log('ZLOMOWNIA_SMOKE_HALDA ' + haldaWynik);
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-halda-s1.png');
          // widok z bliska na stertę śmieci ze skanami Poly Haven (kosz/opony/worki — najbliższa bazie)
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; if (!g.world.dekor || !g.world.dekor.length) return false;' +
            ' const lista = g.world.dekor.filter(d => d.szt.some(s => s.plik === "ph-kosz-v1" || s.plik.indexOf("ph-opona") === 0));' +
            ' if (!lista.length) return false;' +
            ' const d = lista.reduce((a, b) => Math.hypot(b.x, b.z) < Math.hypot(a.x, a.z) ? b : a);' +
            ' const a = Math.atan2(d.z, d.x); const px = d.x - Math.cos(a) * 2.0, pz = d.z - Math.sin(a) * 2.0;' +
            ' g.player.pos.set(px, 0, pz); g.player.yaw = Math.atan2(-(d.x - px), -(d.z - pz));' +
            ' g.player.pitch = -0.45; g.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-dekor.png');
          // test zanikania świata z postępem: 13/65 = 20% → strefa 4 znika, strefa 3 zaczyna znikać
          const fade = await win.webContents.executeJavaScript(
            '(() => { window.__game.S.broken = 13; window.__game.aktualizujSwiat();' +
            ' return JSON.stringify(window.__game.SWIAT.grupy.map(g => g.cz.id + ":" + g.grupa.visible + ":" + g.ostatnia.toFixed(2))); })()');
          console.log('ZLOMOWNIA_SMOKE_FADE ' + fade);
          // mech na budynkach: po 100% postępu mech pełny, budynki (materiały z mchem) zostają widoczne, reszta świata schowana
          const mech = await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; g.S.broken = 65; g.aktualizujSwiat();' +
            ' let widoczneBudynki = 0, widoczneInne = 0, mechMat = 0, mechMatOp1 = 0;' +
            ' for (const z of g.SWIAT.grupy) { for (const o of z.grupa.children) {' +
            '   const m = o.material && o.material.userData && o.material.userData.mech;' +
            '   if (m) { mechMat++; if (o.visible && o.material.opacity === 1) mechMatOp1++; }' +
            '   if (o.visible) { if (m) widoczneBudynki++; else widoczneInne++; } } }' +
            ' return JSON.stringify({ postep: +g.postepSprzatania().toFixed(2), uMech: +g.MECH.u.value.toFixed(2), mechMat, mechMatOp1, widoczneBudynki, widoczneInne, wiezowce: g.WIEZOWCE.obiekty.length }); })()');
          console.log('ZLOMOWNIA_SMOKE_MECH ' + mech);
          // test złomiarza (model gracza) i kamery z pierwszej osoby: animacje, pozycja ciała, kamera w głowie
          const gracz = await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; const out = {};' +
            ' g.state = "play"; g.player.pos.set(0, 0, 2.2); g.player.yaw = 0; g.player.pitch = 0;' +
            ' g.keys["KeyW"] = true; g.step(0.016); out.walking = g.GRACZ.aktualna; g.keys["ShiftLeft"] = true; g.step(0.016); out.running = g.GRACZ.aktualna;' +
            ' g.keys["KeyW"] = false; g.keys["ShiftLeft"] = false; g.player.pos.set(0, 0, 2.2); g.step(0.016); out.idle = g.GRACZ.aktualna;' +
            ' g.doPunch(); out.punch = g.GRACZ.aktualna; g.step(0.016);' +
            ' out.klipy = Object.keys(g.GRACZ.akcje);' +
            ' out.holder = [+g.GRACZ.holder.position.x.toFixed(2), +g.GRACZ.holder.position.z.toFixed(2)];' +
            ' out.gracz = [+g.player.pos.x.toFixed(2), +g.player.pos.z.toFixed(2)];' +
            ' out.kamera = [+g.camera.position.x.toFixed(2), +g.camera.position.y.toFixed(2), +g.camera.position.z.toFixed(2)];' +
            ' out.kameraObr = [+g.camera.rotation.x.toFixed(2), +g.camera.rotation.y.toFixed(2)];' +
            ' out.odlegloscKamery = +Math.hypot(g.camera.position.x - g.player.pos.x, g.camera.position.z - g.player.pos.z).toFixed(2);' +
            ' out.pierwszaOsoba = Math.abs(g.camera.position.y - g.player.eye) < 0.1 && out.odlegloscKamery < 0.3;' +
            ' const bb = new THREE.Box3().setFromObject(g.GRACZ.holder); out.bb = [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z].map(v => +v.toFixed(2));' +
            ' out.widoczny = g.GRACZ.model.visible; out.skala = +g.GRACZ.model.scale.x.toFixed(3);' +
            ' let il = 0, wid = 0, maty = []; g.GRACZ.model.traverse(o => { if (o.isMesh || o.isSkinnedMesh) { il++; if (o.visible) wid++; if (maty.length < 4) maty.push((o.material.type || "-") + ":" + (o.material.color ? o.material.color.getHexString() : "-") + ":k" + o.material.opacity + ":t" + o.material.transparent); } });' +
            ' out.meshe = il; out.mesheWidoczne = wid; out.maty = maty;' +
            ' g.GRACZ.mixer.update(0); g.GRACZ.holder.updateMatrixWorld(true);' +
            ' g.GRACZ.model.traverse(o => { if (o.isSkinnedMesh) { o.skeleton.update(); const p = o.geometry.attributes.position; const v = new THREE.Vector3(); const bb = new THREE.Box3(); for (let i = 0; i < p.count; i++) { o.boneTransform(i, v); v.applyMatrix4(o.matrixWorld); bb.expandByPoint(v); } out.skin = { y: [+bb.min.y.toFixed(2), +bb.max.y.toFixed(2)], z: [+bb.min.z.toFixed(2), +bb.max.z.toFixed(2)] }; } });' +
            ' out.modelPos = g.GRACZ.model.position.toArray().map(x => +x.toFixed(2));' +
            ' return JSON.stringify(out); })()');
          console.log('ZLOMOWNIA_SMOKE_GRACZ ' + gracz);
          // zrzuty: widok z pierwszej osoby (przód), spojrzenie w dół na ciało (ręce i nogi), uderzenie
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; g.state = "play"; g.player.pos.set(0, 0, 2.2); g.player.yaw = 0; g.player.pitch = 0.02; g.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-pierwsza-osoba.png');
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; g.player.pitch = -1.15; g.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-gracz-dol.png');
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; g.player.pitch = -0.55; g.doPunch(); return true; })()');
          await new Promise(r => setTimeout(r, 120));
          await shot(win, 'game-gracz-punch.png');
          await new Promise(r => setTimeout(r, 400));
          // widok na zarośnięte mchem wieżowce za granicą mapy (100% postępu)
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; const h = g.WIEZOWCE.obiekty[0]; const a = Math.atan2(h.position.z, h.position.x);' +
            ' g.player.pos.set(0, 0, 2.2); g.player.eye = 6;' +
            ' g.player.yaw = Math.atan2(-Math.cos(a), -Math.sin(a)); g.player.pitch = 0.03; g.step(0.016);' +
            ' g.player.eye = 1.7; return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-mech-wiezowce.png');
          // widok budynku bazy z mchem (100% postępu, patrzymy z placu)
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; g.player.pos.set(0, 0, 2.2); g.player.yaw = 0; g.player.pitch = 0.03; g.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-mech-baza.png');
          // widok na hałdę złomu za granicą mapy (gracz przy granicy, patrzy na zewnątrz)
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; const h = g.world.haldy.slice().sort((a,b) => Math.abs(a.z) - Math.abs(b.z))[0];' +
            ' const a = Math.atan2(h.z, h.x); let ok = false;' +
            ' for (let r = 146; r >= 90 && !ok; r -= 1.5) { const x = Math.cos(a) * r, z = Math.sin(a) * r;' +
            '   if (g.czyWolneOdSwiatu(x, z, 1.0) && Math.abs(r % 0) === 0) { g.player.pos.set(x, 0, z); ok = true; } }' +
            ' g.player.eye = 9; g.player.yaw = Math.atan2(-Math.cos(a), -Math.sin(a)); g.player.pitch = 0.02; g.step(0.016);' +
            ' const out = { r: +Math.hypot(g.player.pos.x, g.player.pos.z).toFixed(0), ok }; g.player.eye = 1.7; return JSON.stringify(out); })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-haldy.png');
          // te same hałdy z placu bazy (środek mapy)
          await win.webContents.executeJavaScript(
            '(() => { const g = window.__game; const h = g.world.haldy.slice().sort((a,b) => Math.abs(a.z) - Math.abs(b.z))[0];' +
            ' const a = Math.atan2(h.z, h.x); g.player.pos.set(0, 0, 2.2);' +
            ' g.player.yaw = Math.atan2(-Math.cos(a), -Math.sin(a)); g.player.pitch = 0.05; g.step(0.016); return true; })()');
          await new Promise(r => setTimeout(r, 300));
          await shot(win, 'game-haldy-baza.png');
          await new Promise(r => setTimeout(r, 400));
          await shot(win, 'game-swiat-20.png');
          // monitor debugowania: polecenie z pliku (userData/logi/polecenie.js) wykonane w grze,
          // potem nakładka F3 ze stanem gry i logami (zrzut game-debug.png)
          try {
            const plikCmd = path.join(DEBUG.katalog, 'polecenie.js');
            fs.writeFileSync(plikCmd, '(() => { const g = window.__game; return "stan=" + g.state + " klipy=" + Object.keys(g.GRACZ.akcje).length + " wszyscy=" + (g.GRACZ.wczytany ? "tak" : "nie"); })()');
            await new Promise(r => setTimeout(r, 1200));
            const cmdWynik = DEBUG.wpisy.filter(w => w.z === 'cmd').map(w => w.p + ' ' + w.m).pop() || 'brak';
            console.log('ZLOMOWNIA_SMOKE_CMD ' + JSON.stringify({ wynik: cmdWynik, plikUsuniety: !fs.existsSync(plikCmd) }));
          } catch (e) { console.log('ZLOMOWNIA_SMOKE_CMD_ERR ' + e.message); }
          await win.webContents.executeJavaScript('(() => { window.__game.przelaczDebug(); return true; })()');
          await new Promise(r => setTimeout(r, 1300));
          await shot(win, 'game-debug.png');
        } catch (e) { console.log('ZLOMOWNIA_SMOKE_GAME_ERR ' + e.message); }
        console.log('ZLOMOWNIA_ELECTRON_OK');
        try { fs.unlinkSync(settings.settingsFile()); } catch (e) {}
        setTimeout(() => app.quit(), 300);
      });
    }
  });
  win.on('closed', () => {
    gameWin = null;
    if (SMOKE) return;
    debugLog('app', 'info', 'gra zamknięta — powrót do launchera');
    if (launcherWin && !launcherWin.isDestroyed()) {
      const s2 = settings.loadSettings();
      launcherWin.show();
      launcherWin.focus();
      launcherWin.webContents.send('settings:changed', s2);
      launcherWin.webContents.send('gra:closed');
    }
  });
}

ipcMain.on('settings:get-sync', (e) => { e.returnValue = settings.loadSettings(); });
ipcMain.handle('settings:get', () => settings.loadSettings());
ipcMain.handle('settings:save', (e, patch) => {
  const s = settings.saveSettings(patch);
  // launcher nie dostaje z powrotem własnego zapisu (żeby nie przerwać przesuwania suwaka)
  if (launcherWin && !launcherWin.isDestroyed() && e.sender !== launcherWin.webContents) {
    launcherWin.webContents.send('settings:changed', s);
  }
  return s;
});
ipcMain.on('debug:log', (e, poziom, tekst) => {
  const poz = String(poziom || 'info');
  let zr = 'app';
  if (gameWin && !gameWin.isDestroyed() && e.sender === gameWin.webContents) zr = poz === 'stan' ? 'stan' : 'gra';
  else if (launcherWin && !launcherWin.isDestroyed() && e.sender === launcherWin.webContents) zr = 'launcher';
  debugLog(zr, poz === 'stan' ? 'info' : poz, tekst);
});
ipcMain.handle('debug:get', () => ({ plik: DEBUG.plik, katalog: DEBUG.katalog, wpisy: DEBUG.wpisy.slice() }));
ipcMain.on('debug:open', () => { if (DEBUG.plik) shell.showItemInFolder(DEBUG.plik); });
ipcMain.on('debug:clear', () => {
  DEBUG.wpisy.length = 0;
  if (DEBUG.plik) { try { fs.writeFileSync(DEBUG.plik, ''); } catch (e) {} }
  const wpis = { t: debugCzas(new Date()), z: 'app', p: 'info', m: '— log wyczyszczony —' };
  DEBUG.wpisy.push(wpis);
  for (const w of [launcherWin, gameWin]) if (w && !w.isDestroyed()) { try { w.webContents.send('debug:line', wpis); } catch (e) {} }
});
ipcMain.on('gra:start', () => startGame());
ipcMain.on('aplikacja:wyjscie', () => {
  if (gameWin && !gameWin.isDestroyed()) gameWin.destroy();
  app.quit();
});

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const win = (gameWin && !gameWin.isDestroyed()) ? gameWin : launcherWin;
    if (win && !win.isDestroyed()) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
  });

  app.whenReady().then(() => {
    protocol.handle('app', (request) => {
      try {
        const url = new URL(request.url);
        const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
        const full = path.resolve(ROOT, rel);
        if (full !== ROOT && !full.startsWith(ROOT + path.sep)) {
          return new Response('Forbidden', { status: 403 });
        }
        return net.fetch(pathToFileURL(full).toString());
      } catch (e) {
        return new Response('Not found', { status: 404 });
      }
    });
    debugOtworzPlik();
    debugLog('app', 'info', 'start aplikacji — log: ' + (DEBUG.plik || 'brak pliku'));
    setInterval(debugPolecenia, 250);
    const win = createLauncher();
    if (SMOKE) {
      const fail = setTimeout(() => { console.log('ZLOMOWNIA_ELECTRON_FAIL'); app.exit(1); }, 25000);
      fail.unref && fail.unref();
      win.webContents.once('did-finish-load', () => {
        setTimeout(async () => {
          try {
            const info = await win.webContents.executeJavaScript(
              'JSON.stringify({ info: window.__launcherInfo ? window.__launcherInfo() : null,' +
              ' rows: document.querySelectorAll("#settingsList .row").length,' +
              ' play: document.getElementById("playBtn").textContent,' +
              ' lang: document.getElementById("settingsList").textContent.includes("Język"),' +
              ' monitor: !!document.getElementById("debugCard"),' +
              ' monitorWpisow: document.querySelectorAll("#dbgLog .ln").length,' +
              ' monitorPlik: (document.getElementById("dbgFile") || {}).textContent || "" })');
            console.log('ZLOMOWNIA_SMOKE_LAUNCHER ' + info);
            await shot(win, 'launcher-pl.png');
            if (!SMOKE_DEFAULT) {
              // klik w przycisk języka (prawdziwa ścieżka UI), potem reszta ustawień
              await win.webContents.executeJavaScript(
                '(() => { const b = [...document.querySelectorAll(".seg")].find(x => x.textContent === "English"); b.click(); return true; })()');
              await new Promise(r => setTimeout(r, 500));
              const en = await win.webContents.executeJavaScript(
                'JSON.stringify({ play: document.getElementById("playBtn").textContent,' +
                ' seg: (document.querySelector(".seg.on") || {}).textContent,' +
                ' file: window.__launcherState ? window.__launcherState().settings.language : null })');
              console.log('ZLOMOWNIA_SMOKE_LAUNCHER_EN ' + en);
              await shot(win, 'launcher-en.png');
              const saved = await win.webContents.executeJavaScript(
                'window.zlomownia.saveSettings({ fullscreen:false, quality:"low", renderScale:75,' +
                ' fpsLimit:60, fov:90, brightness:110, volume:50, muted:true, sensitivity:1.5 })' +
                '.then(s => JSON.stringify(s))');
              console.log('ZLOMOWNIA_SMOKE_SAVE ' + saved);
            }
          } catch (e) { console.log('ZLOMOWNIA_SMOKE_LAUNCHER_ERR ' + e.message); }
          startGame();
        }, 2500);
      });
    }
  });

  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
