// ZŁOMOWNIA — aplikacja Electron (launcher z ustawieniami → gra w pełnym ekranie)
const { app, BrowserWindow, ipcMain, screen, protocol, net } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const settings = require('./settings.cjs');

const ROOT = path.resolve(__dirname, '..');
const SMOKE = process.env.ZLOMOWNIA_SMOKE === '1';
const SHOT_DIR = process.env.ZLOMOWNIA_SMOKE_SHOT || '';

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
      setTimeout(async () => {
        try {
          const info = await win.webContents.executeJavaScript(
            'JSON.stringify({ set: window.__game && window.__game.SET, state: window.__game && window.__game.state,' +
            ' junk: window.__game ? window.__game.world.junk.length : -1,' +
            ' models: window.__game ? Object.keys(window.__game.MODEL_PROTOS).length : -1,' +
            ' fov: window.__game ? Math.round(window.__game.camera.fov) : -1,' +
            ' pr: window.__game ? window.__game.renderer.getPixelRatio() : -1,' +
            ' shadows: window.__game ? window.__game.renderer.shadowMap.enabled : null,' +
            ' filter: window.__game ? window.__game.renderer.domElement.style.filter : "",' +
            ' tag: document.getElementById("startTagline").textContent.slice(0, 26),' +
            ' play: document.getElementById("startBtn").textContent,' +
            ' win: document.getElementById("winTitle").textContent,' +
            ' pause: document.getElementById("pauseTitle").textContent,' +
            ' hint: document.getElementById("hintBar").textContent.slice(0, 22) })');
          console.log('ZLOMOWNIA_SMOKE_GAME ' + info);
          await shot(win, 'game-en.png');
        } catch (e) { console.log('ZLOMOWNIA_SMOKE_GAME_ERR ' + e.message); }
        console.log('ZLOMOWNIA_ELECTRON_OK');
        try { fs.unlinkSync(settings.settingsFile()); } catch (e) {}
        setTimeout(() => app.quit(), 300);
      }, 2500);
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
          } catch (e) { console.log('ZLOMOWNIA_SMOKE_LAUNCHER_ERR ' + e.message); }
          startGame();
        }, 2500);
      });
    }
  });

  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
