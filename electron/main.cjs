// ZŁOMOWNIA — aplikacja Electron (launcher z ustawieniami → gra w pełnym ekranie)
const { app, BrowserWindow, ipcMain, screen, protocol, net } = require('electron');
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
function watchConsole(win, tag) {
  if (!SMOKE) return;
  win.webContents.on('console-message', (_e, level, message) => {
    if (level >= 2) console.log('ZLOMOWNIA_CONSOLE_' + tag + ' ' + message);
  });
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
  watchConsole(win, 'LAUNCHER');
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
  watchConsole(win, 'GAME');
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
              ' lang: document.getElementById("settingsList").textContent.includes("Język") })');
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
