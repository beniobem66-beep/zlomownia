// Zamienia raporty markdown na samodzielne strony HTML (do czytania w przeglądarce).
// Użycie: bun tools/md-do-html.mjs
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..') + '/';
const DOCS = [
  ['AUDYT-WIZUALNY.md', 'audyt-wizualny.html', 'Audyt wizualny i spójność stylistyczna'],
  ['AUDYT-CZESC2.md', 'audyt-czesc2.html', 'Audyt techniczny Części 2 (A–E)'],
  ['INWENTARYZACJA.md', 'inwentaryzacja.html', 'Inwentaryzacja modeli 3D'],
  ['RAPORT-KONCOWY.md', 'raport-koncowy.html', 'Końcowy raport laboratorium (Część 10)'],
  ['PRZEGLAD-KODU.md', 'przeglad-kodu.html', 'Przegląd kodu linijka po linijce — plan'],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function inline(s) {
  return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
function conv(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const L = lines[i];
    let m;
    if ((m = /^(#{1,4})\s+(.*)$/.exec(L))) { const n = m[1].length; out.push(`<h${n}>${inline(m[2])}</h${n}>`); i++; continue; }
    if (/^\|/.test(L) && i + 1 < lines.length && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
      const cells = (r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      let html = '<div class="tw"><table><thead><tr>' + cells(L).map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>';
      i += 2;
      while (i < lines.length && /^\|/.test(lines[i])) {
        html += '<tr>' + cells(lines[i]).map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>';
        i++;
      }
      out.push(html + '</tbody></table></div>');
      continue;
    }
    if (/^\s*[-*]\s+/.test(L)) {
      let html = '<ul>';
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { html += `<li>${inline(lines[i].replace(/^\s*[-*]\s+/, ''))}</li>`; i++; }
      out.push(html + '</ul>');
      continue;
    }
    if (/^\s*\d+\.\s+/.test(L)) {
      let html = '<ol>';
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { html += `<li>${inline(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`; i++; }
      out.push(html + '</ol>');
      continue;
    }
    if (L.trim() === '') { i++; continue; }
    let p = L; i++;
    while (i < lines.length && lines[i].trim() !== '' && !/^(#|\||\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) { p += ' ' + lines[i]; i++; }
    out.push(`<p>${inline(p)}</p>`);
  }
  return out.join('\n');
}
const CSS = `body{font:15px/1.55 system-ui,Segoe UI,Arial,sans-serif;max-width:1200px;margin:0 auto;padding:24px;color:#1d1d1f;background:#fafafa}
h1{font-size:26px;border-bottom:3px solid #8a3b2a;padding-bottom:8px}h2{font-size:20px;margin-top:32px;color:#5a2a1e}h3{font-size:16px;margin-top:22px}
code{background:#eee;padding:1px 5px;border-radius:4px;font-size:13px}table{border-collapse:collapse;width:100%;margin:12px 0;background:#fff}
th,td{border:1px solid #ccc;padding:6px 8px;text-align:left;vertical-align:top;font-size:13.5px}th{background:#efe7e0}
.tw{overflow-x:auto}nav{margin-bottom:18px;font-size:14px}nav a{margin-right:14px;color:#8a3b2a}li{margin:4px 0}`;

for (const [src, dst, title] of DOCS) {
  const md = readFileSync(ROOT + src, 'utf8');
  const html = `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} — ZŁOMOWNIA</title><style>${CSS}</style></head><body>
<nav><a href="audyt-wizualny.html">Audyt wizualny</a><a href="audyt-czesc2.html">Audyt techniczny</a><a href="inwentaryzacja.html">Inwentaryzacja</a><a href="raport-koncowy.html">Raport końcowy</a><a href="przeglad-kodu.html">Przegląd kodu</a><a href="models-lab.html">Laboratorium 3D</a></nav>
${conv(md)}</body></html>`;
  writeFileSync(ROOT + dst, html);
  console.log(dst, html.length, 'B');
}
