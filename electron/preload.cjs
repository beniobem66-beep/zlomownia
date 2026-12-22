// ZŁOMOWNIA — most między stroną (launcher.html / index.html) a głównym procesem
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('zlomownia', {
  isApp: true,
  platform: process.platform,
  getSettingsSync: () => ipcRenderer.sendSync('settings:get-sync'),
  getSettings: () => ipcRenderer.invoke('settings:get'),
  saveSettings: (patch) => ipcRenderer.invoke('settings:save', patch),
  startGame: () => ipcRenderer.send('gra:start'),
  quit: () => ipcRenderer.send('aplikacja:wyjscie'),
  onSettings: (cb) => {
    const fn = (_e, s) => cb(s);
    ipcRenderer.on('settings:changed', fn);
    return () => ipcRenderer.removeListener('settings:changed', fn);
  },
  onGameClosed: (cb) => {
    const fn = () => cb();
    ipcRenderer.on('gra:closed', fn);
    return () => ipcRenderer.removeListener('gra:closed', fn);
  },
});
