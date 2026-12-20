// ZŁOMOWNIA — aplikacja Electron (okno na komputer, ta sama gra co index.html)
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1366,
    height: 768,
    minWidth: 900,
    minHeight: 600,
    title: 'ZŁOMOWNIA',
    backgroundColor: '#0b0f14',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
  if (process.env.ZLOMOWNIA_SMOKE === '1') {
    win.webContents.once('did-finish-load', () => {
      console.log('ZLOMOWNIA_ELECTRON_OK');
      setTimeout(() => app.quit(), 300);
    });
  }
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
