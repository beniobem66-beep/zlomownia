// ZŁOMOWNIA — ustawienia gry zapisywane w pliku (userData/ustawienia.json)
const fs = require('fs');
const path = require('path');
const { app } = require('electron');

const DEFAULTS = Object.freeze({
  language: 'pl',        // pl | en
  fullscreen: true,      // gra startuje w trybie pełnoekranowym
  resolution: 'native',  // native | 1920x1080 | 1600x900 | 1366x768 | 1280x720 (tryb okna)
  quality: 'high',       // low | medium | high (cienie + limit rozdzielczości renderu)
  renderScale: 100,      // 50–150 (%)
  fpsLimit: 0,           // 0 = bez limitu, albo 30/60/120/144
  fov: 75,               // 60–100 (stopnie)
  brightness: 100,       // 70–130 (%)
  volume: 100,           // 0–100 (%)
  muted: false,
  sensitivity: 1,        // 0.5–2.0 (czułość myszy)
});

const RESOLUTIONS = ['native', '1920x1080', '1600x900', '1366x768', '1280x720'];
const QUALITIES = ['low', 'medium', 'high'];
const LANGS = ['pl', 'en'];

function sanitize(raw) {
  const s = Object.assign({}, DEFAULTS);
  if (!raw || typeof raw !== 'object') return s;
  if (LANGS.includes(raw.language)) s.language = raw.language;
  if (typeof raw.fullscreen === 'boolean') s.fullscreen = raw.fullscreen;
  if (RESOLUTIONS.includes(raw.resolution)) s.resolution = raw.resolution;
  if (QUALITIES.includes(raw.quality)) s.quality = raw.quality;
  if (Number.isFinite(+raw.renderScale)) s.renderScale = Math.round(Math.min(150, Math.max(50, +raw.renderScale)));
  if (Number.isFinite(+raw.fpsLimit)) {
    const f = Math.round(+raw.fpsLimit);
    s.fpsLimit = f > 0 ? Math.min(240, Math.max(10, f)) : 0;
  }
  if (Number.isFinite(+raw.fov)) s.fov = Math.round(Math.min(100, Math.max(60, +raw.fov)));
  if (Number.isFinite(+raw.brightness)) s.brightness = Math.round(Math.min(130, Math.max(70, +raw.brightness)));
  if (Number.isFinite(+raw.volume)) s.volume = Math.round(Math.min(100, Math.max(0, +raw.volume)));
  if (typeof raw.muted === 'boolean') s.muted = raw.muted;
  if (Number.isFinite(+raw.sensitivity)) s.sensitivity = Math.round(Math.min(2, Math.max(0.5, +raw.sensitivity)) * 100) / 100;
  return s;
}

function settingsFile() {
  return path.join(app.getPath('userData'), 'ustawienia.json');
}

function loadSettings() {
  try {
    return sanitize(JSON.parse(fs.readFileSync(settingsFile(), 'utf8')));
  } catch (e) {
    return Object.assign({}, DEFAULTS);
  }
}

function saveSettings(patch) {
  const s = sanitize(Object.assign({}, loadSettings(), patch || {}));
  try {
    fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
    fs.writeFileSync(settingsFile(), JSON.stringify(s, null, 2), 'utf8');
  } catch (e) {
    console.warn('Nie zapisano ustawień:', e.message);
  }
  return s;
}

module.exports = { DEFAULTS, RESOLUTIONS, QUALITIES, LANGS, sanitize, loadSettings, saveSettings, settingsFile };
