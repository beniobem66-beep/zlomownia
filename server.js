// Prosty serwer statyczny dla gry (Bun). Uruchom: bun server.js
const ROOT = import.meta.dir;
const PORT = 8137;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json' };

Bun.serve({
  hostname: '127.0.0.1',
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    let path = decodeURIComponent(url.pathname);
    if (path === '/') path = '/index.html';
    const file = Bun.file(ROOT + path);
    if (!(await file.exists())) return new Response('404', { status: 404 });
    const ext = path.slice(path.lastIndexOf('.'));
    return new Response(file, { headers: { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' } });
  },
});
console.log('ZŁOMOWNIA serwer: http://127.0.0.1:' + PORT + '/');
