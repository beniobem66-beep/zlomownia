// Laboratorium 3D ZŁOMOWNIA — moduł zrzutów kontrolnych, galerii i linków.
// Wymaga: models-lab.html (window.__lab) + THREE r128 + GLTFLoader. Bez zależności zewnętrznych.
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var ESC = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // ── lista widoków ──
  var VIEWS = [
    { id: 'front', name: 'Przód', mode: 'ortho', dir: [0, 0, 1] },
    { id: 'rear', name: 'Tył', mode: 'ortho', dir: [0, 0, -1] },
    { id: 'left', name: 'Lewy bok', mode: 'ortho', dir: [-1, 0, 0] },
    { id: 'right', name: 'Prawy bok', mode: 'ortho', dir: [1, 0, 0] },
    { id: 'top', name: 'Góra', mode: 'ortho', dir: [0, 1, 0], up: [0, 0, -1] },
    { id: 'bottom', name: 'Dół', mode: 'ortho', dir: [0, -1, 0], up: [0, 0, 1] },
    { id: 'front-45', name: 'Przód 45°', mode: 'persp', dir: [0.66, 0.32, 0.68] },
    { id: 'rear-45', name: 'Tył 45°', mode: 'persp', dir: [-0.66, 0.32, -0.68] },
    { id: 'left-45', name: 'Lewy bok 45°', mode: 'persp', dir: [-0.86, 0.22, 0.46] },
    { id: 'right-45', name: 'Prawy bok 45°', mode: 'persp', dir: [0.86, 0.22, 0.46] },
    { id: 'details', name: 'Detale (zbliżenie)', mode: 'persp', dir: [0.42, 0.20, 0.88], zoom: 0.56 },
    { id: 'wireframe', name: 'Siatka (wireframe)', mode: 'persp', dir: [0.62, 0.34, 0.70], special: 'wireframe' },
    { id: 'normals', name: 'Normalne (FrontSide)', mode: 'persp', dir: [0.62, 0.34, 0.70], special: 'normals' },
    { id: 'materials', name: 'Materiały i tekstury', mode: 'persp', dir: [0.62, 0.34, 0.70], special: 'materials' },
    { id: 'interior', name: 'Wnętrze', mode: 'persp', dir: [0.60, 0.36, 0.72], zoom: 0.78, special: 'interior' }
  ];
  var VIEW_IDS = VIEWS.map(function (v) { return v.id; });
  var W = 1280, H = 960;
  var BG = 0x25282c;

  var S = {
    helper: false,          // lokalny serwer zapisu (tools/lab-save.mjs)
    busy: false, cancel: false,
    sessions: {},           // id -> { blobs: {view: Blob}, urls: {view: url} } (zrzuty wygenerowane w tej sesji, niezapisane)
    lb: { id: null, view: null, list: [] },
    lastGen: {}
  };
  function man() { return window.__lab && window.__lab.state.manifest; }
  function metaOf(id) { var m = man(); if (!m) return null; return m.modele.filter(function (x) { return x.id === id; })[0] || null; }

  // ── kopiowanie ──
  function toast(t) { var el = $('#copied'); el.textContent = t; el.style.display = 'block'; clearTimeout(toast._t); toast._t = setTimeout(function () { el.style.display = 'none'; }, 1600); }
  function copyText(t, label) {
    var done = function () { toast(label || 'Skopiowano'); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, function () { fallbackCopy(t); done(); }); }
    else { fallbackCopy(t); done(); }
  }
  function fallbackCopy(t) {
    var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.left = '-9999px'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
  }
  function baseUrl() { return location.origin + location.pathname; }
  function modelUrl(id) { return baseUrl() + '#id=' + encodeURIComponent(id); }
  function viewUrl(id, view) { return baseUrl() + '#id=' + encodeURIComponent(id) + '&view=' + encodeURIComponent(view); }
  function shotUrl(meta, view) { var z = meta.zrzuty; if (z && z.widoki && z.widoki[view]) return z.widoki[view]; return 'screenshots/' + meta.id + '/' + view + '.png'; }
  function absShotUrl(meta, view) { var u = shotUrl(meta, view); return /^https?:/.test(u) ? u : location.origin + (location.pathname.indexOf('/models-lab') >= 0 ? location.pathname.replace(/models-lab\.html$/, '') : '/') + u; }

  // ── stan zrzutów modelu ──
  function shotsState(meta) {
    var z = meta.zrzuty;
    if (!z || !z.widoki || !Object.keys(z.widoki).length) return { code: 'brak', text: 'Brak zrzutów — użyj „GENERUJ ZRZUTY KONTROLNE”.' };
    var sha = meta.statystyki && meta.statystyki.sha256;
    var current = z.sha256 && sha ? (z.sha256 === sha) : null;
    if (z.aktualne === false || current === false) return { code: 'stale', text: 'NIEAKTUALNE — zrzuty z wersji „' + (z.wersja || '?') + '”' + (z.data ? ' z ' + z.data : '') + ', a plik GLB ma wersję „' + meta.wersja + '”. Wygeneruj ponownie.' };
    if (current === null) return { code: 'stale', text: 'NIEAKTUALNE (brak sumy kontrolnej GLB w zrzutach).' };
    return { code: 'ok', text: 'AKTUALNE — ' + Object.keys(z.widoki).length + ' zrzutów, wersja „' + (z.wersja || meta.wersja) + '”' + (z.data ? ', wygenerowane ' + z.data : '') + (z.sha256 ? ', sha256 zgodne z GLB' : '') };
  }

  // ── siatka galerii (galeria bieżącego modelu) ──
  function renderGallery() {
    var L = window.__lab, meta = L && L.state.meta, grid = $('#gal-grid'), st = $('#gal-status');
    if (!grid) return;
    if (!meta) { grid.innerHTML = '<div class="gal-none">Wybierz model z biblioteki.</div>'; st.textContent = '—'; return; }
    var ss = shotsState(meta), z = meta.zrzuty || {};
    st.className = 'note ' + (ss.code === 'ok' ? 'st-zrz-ok' : ss.code === 'stale' ? 'st-zrz-stale' : 'st-zrz-brak');
    st.textContent = ss.text;
    grid.innerHTML = '';
    var sess = S.sessions[meta.id];
    var avail = VIEW_IDS.filter(function (v) { return (z.widoki && z.widoki[v]) || (sess && sess.blobs && sess.blobs[v]); });
    if (!avail.length) { grid.innerHTML = '<div class="gal-none">Brak wygenerowanych zrzutów dla tego modelu.</div>'; }
    var stale = ss.code !== 'ok';
    VIEWS.forEach(function (v) {
      var has = avail.indexOf(v.id) >= 0;
      if (!has) return;
      var url = (sess && sess.urls && sess.urls[v.id]) || shotUrl(meta, v.id);
      var el = document.createElement('div'); el.className = 'shot' + (stale ? ' stale' : ''); el.setAttribute('data-view', v.id);
      el.innerHTML = '<img loading="lazy" src="' + ESC(url) + (sess && sess.urls ? '' : '?v=' + encodeURIComponent(z.wersja || meta.wersja)) + '" alt="' + ESC(v.name) + '"><span>' + ESC(v.name) + ' · ' + v.id + '</span>';
      el.addEventListener('click', function () { openLightbox(meta.id, v.id); });
      grid.appendChild(el);
    });
    // widoki niedostępne (np. interior)
    var un = z.niedostepne || {};
    Object.keys(un).forEach(function (k) {
      var vv = VIEWS.filter(function (v) { return v.id === k; })[0];
      var d = document.createElement('div'); d.className = 'gal-none'; d.style.gridColumn = '1 / -1';
      d.textContent = (vv ? vv.name : k) + ': niedostępny — ' + un[k];
      grid.appendChild(d);
    });
  }

  // ── lightbox ──
  function openLightbox(id, view, updateHash) {
    var meta = metaOf(id); if (!meta) return;
    var z = meta.zrzuty || {};
    var sess = S.sessions[id];
    var avail = VIEW_IDS.filter(function (v) { return (z.widoki && z.widoki[v]) || (sess && sess.blobs && sess.blobs[v]); });
    if (!avail.length) { toast('Brak zrzutów dla tego modelu'); return; }
    var v = avail.indexOf(view) >= 0 ? view : avail[0];
    S.lb = { id: id, view: v, list: avail };
    var url = (sess && sess.urls && sess.urls[v]) || shotUrl(meta, v);
    var vv = VIEWS.filter(function (x) { return x.id === v; })[0];
    var ss = shotsState(meta);
    var img = $('#lb-img'); img.src = url + (sess && sess.urls ? '' : '?v=' + encodeURIComponent(z.wersja || meta.wersja));
    $('#lb-open').href = url;
    $('#lb-cap').innerHTML = '<b>' + ESC(vv.name) + '</b> <span class="dim">(' + v + '.png)</span> — model: <b>' + ESC(meta.nazwa) + '</b> <span class="dim">ID: ' + ESC(meta.id) + ' · wersja GLB: ' + ESC(meta.wersja) + ' · zrzuty: ' + (z.wersja && z.wersja !== meta.wersja ? 'wersja ' + ESC(z.wersja) + ', ' : '') + (z.data || 'brak daty') + '</span> · <span class="' + (ss.code === 'ok' ? 'st-zrz-ok' : 'st-zrz-stale') + '">' + (ss.code === 'ok' ? 'AKTUALNE' : 'NIEAKTUALNE') + '</span>';
    $('#lb').classList.add('open');
    if (updateHash !== false) { var h = '#id=' + encodeURIComponent(id) + '&view=' + encodeURIComponent(v); if (location.hash !== h) history.replaceState(null, '', h); }
  }
  function closeLightbox() { $('#lb').classList.remove('open'); S.lb.id = null; }
  function stepLightbox(d) {
    if (!S.lb.id || !S.lb.list.length) return;
    var i = S.lb.list.indexOf(S.lb.view); i = (i + d + S.lb.list.length) % S.lb.list.length;
    openLightbox(S.lb.id, S.lb.list[i], true);
  }

  // ── sprawdzenie widoku z adresu ──
  function handleHashView() {
    var raw = window.__lab && window.__lab.rawIdFromHash && window.__lab.rawIdFromHash();
    if (!raw || !man()) return;
    var meta = window.__lab.resolveId(raw);
    if (!meta) return; // komunikat o złym ID pokazuje models-lab.html
    var m = /[#&]view=([^&]+)/.exec(location.hash);
    if (!m) { closeLightbox(); return; }
    var v = decodeURIComponent(m[1]);
    if (v === 'galeria' || v === 'gallery') { closeLightbox(); var sec = $('#sec-zdjecia'); if (sec) { sec.classList.remove('closed'); sec.scrollIntoView({ block: 'start' }); } return; }
    var z = meta.zrzuty || {}, sess = S.sessions[meta.id];
    var has = (z.widoki && z.widoki[v]) || (sess && sess.blobs && sess.blobs[v]);
    if (!has) {
      var avail = VIEW_IDS.filter(function (x) { return (z.widoki && z.widoki[x]) || (sess && sess.blobs && sess.blobs[x]); });
      var txt = 'Widok „' + v + '” nie jest dostępny dla modelu „' + meta.nazwa + '” (ID: ' + meta.id + '). ';
      if (z.niedostepne && z.niedostepne[v]) txt += 'Powód: ' + z.niedostepne[v] + '. ';
      txt += avail.length ? 'Dostępne widoki: ' + avail.join(', ') + '.' : 'Brak wygenerowanych zrzutów — użyj przycisku GENERUJ ZRZUTY KONTROLNE.';
      toast(txt);
      if (window.__lab.setView) { /* nie zmieniamy kamery */ }
      return;
    }
    openLightbox(meta.id, v, false);
  }

  // ── silnik zrzutów (osobny renderer i scena — nie rusza bieżącego podglądu) ──
  var shot = null;
  function initShot() {
    if (shot) return shot;
    var r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    r.setPixelRatio(1); r.setSize(W, H, false);
    r.outputEncoding = THREE.sRGBEncoding;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    var sc = new THREE.Scene();
    sc.background = new THREE.Color(BG);
    var hemi = new THREE.HemisphereLight(0xffffff, 0x4a4f57, 0.85); sc.add(hemi);
    var k1 = new THREE.DirectionalLight(0xfff4e6, 1.15); k1.position.set(3, 4.2, 3.4); sc.add(k1);
    var k2 = new THREE.DirectionalLight(0xbcd4ff, 0.45); k2.position.set(-3.4, 1.8, -2.6); sc.add(k2);
    var k3 = new THREE.DirectionalLight(0xffffff, 0.4); k3.position.set(-1.2, 2.2, 3.2); sc.add(k3);
    var k4 = new THREE.DirectionalLight(0xffffff, 0.5); k4.position.set(1.2, -2.6, -1.2); sc.add(k4);
    shot = { r: r, sc: sc, camO: new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 1000), camP: new THREE.PerspectiveCamera(35, W / H, 0.01, 1000),
      wire: new THREE.MeshBasicMaterial({ color: 0x9fd2ff, wireframe: true }),
      norm: new THREE.MeshNormalMaterial({ side: THREE.FrontSide }) };
    return shot;
  }

  function disposeObj(obj) {
    if (!obj) return;
    var mats = new Set();
    obj.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      var ms = Array.isArray(o.material) ? o.material : (o.material ? [o.material] : []);
      ms.forEach(function (m) { if (m && !mats.has(m)) { mats.add(m); if (m.map && m.map.dispose) m.map.dispose(); if (m.emissiveMap && m.emissiveMap.dispose) m.emissiveMap.dispose(); m.dispose(); } });
    });
  }
  function loadFresh(meta, loader) {
    return new Promise(function (res, rej) {
      var url = meta.glb + '?v=' + encodeURIComponent(meta.wersja) + '-' + encodeURIComponent(man().aktualizacja) + '&shot=' + Date.now();
      loader.load(url, function (g) { res(g.scene); }, undefined, function (e) { rej(new Error('Nie udało się wczytać ' + meta.glb + ' (' + (e && e.message ? e.message : 'błąd') + ')')); });
    });
  }
  function cornersOf(bb) {
    var out = [];
    for (var i = 0; i < 8; i++) out.push(new THREE.Vector3(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z));
    return out;
  }
  function basisFromDir(dir, up) {
    var d = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize();
    var u = up ? new THREE.Vector3(up[0], up[1], up[2]) : new THREE.Vector3(0, 1, 0);
    var right = new THREE.Vector3().crossVectors(u, d);
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize();
    var upv = new THREE.Vector3().crossVectors(d, right).normalize();
    return { d: d, right: right, up: upv };
  }
  function fitOrtho(cam, bb, b) {
    var cs = cornersOf(bb), minR = 1e9, maxR = -1e9, minU = 1e9, maxU = -1e9;
    cs.forEach(function (c) { var x = c.dot(b.right), y = c.dot(b.up); minR = Math.min(minR, x); maxR = Math.max(maxR, x); minU = Math.min(minU, y); maxU = Math.max(maxU, y); });
    var aspect = W / H, m = 1.14;
    var halfW = (maxR - minR) / 2 * m, halfH = (maxU - minU) / 2 * m;
    var hh = Math.max(halfH, halfW / aspect), hw = hh * aspect;
    var cR = (minR + maxR) / 2, cU = (minU + maxU) / 2, radius = bb.getSize(new THREE.Vector3()).length();
    cam.left = -hw; cam.right = hw; cam.top = hh; cam.bottom = -hh;
    cam.near = 0.001; cam.far = radius * 8 + 10;
    cam.position.copy(b.d).multiplyScalar(radius * 3 + 5).addScaledVector(b.right, cR).addScaledVector(b.up, cU);
    cam.up.copy(b.up); cam.lookAt(cam.position.clone().sub(b.d.clone().multiplyScalar(radius * 3 + 5)));
    cam.updateProjectionMatrix();
  }
  function fitPersp(cam, bb, b, zoom) {
    var cs = cornersOf(bb), tanV = Math.tan(cam.fov * Math.PI / 360), tanH = tanV * (W / H), m = 1.10 * (zoom || 1);
    var c = bb.getCenter(new THREE.Vector3());
    var d = 0;
    cs.forEach(function (p) {
      var v = p.clone().sub(c);
      var x = Math.abs(v.dot(b.right)), y = Math.abs(v.dot(b.up)), z = v.dot(b.d);
      d = Math.max(d, x / tanH + z, y / tanV + z);
    });
    d *= m;
    cam.near = Math.max(0.005, d * 0.05); cam.far = d * 12 + 20;
    cam.position.copy(c).addScaledVector(b.d, d);
    cam.up.copy(b.up); cam.lookAt(c);
    cam.updateProjectionMatrix();
  }
  function snapCheck(blob, bgHex) {
    // kontrola jakości: obraz nie może być pusty ani jednolity
    return new Promise(function (res) {
      var img = new Image();
      var url = URL.createObjectURL(blob);
      img.onload = function () {
        var c = document.createElement('canvas'); c.width = 160; c.height = 120;
        var g = c.getContext('2d'); g.drawImage(img, 0, 0, 160, 120);
        var dd = g.getImageData(0, 0, 160, 120).data, bgv = (bgHex == null ? BG : bgHex), br = bgv >> 16 & 255, bgc = bgv >> 8 & 255, bb2 = bgv & 255;
        var diff = 0, n = 160 * 120, lum = 0, cut = 0;
        for (var i = 0; i < dd.length; i += 4) {
          var dr = Math.abs(dd[i] - br) + Math.abs(dd[i + 1] - bgc) + Math.abs(dd[i + 2] - bb2);
          lum += 0.299 * dd[i] + 0.587 * dd[i + 1] + 0.114 * dd[i + 2];
          if (dr > 12) diff++;
          if (dd[i] === 0 && dd[i + 1] === 0 && dd[i + 2] === 0) cut++;
        }
        URL.revokeObjectURL(url);
        res({ coverage: diff / n, lum: lum / n, black: cut / n });
      };
      img.onerror = function () { URL.revokeObjectURL(url); res({ coverage: 0, lum: 0, black: 1 }); };
      img.src = url;
    });
  }

  async function generateShotsFor(meta, opts) {
    opts = opts || {};
    var onProgress = opts.onProgress || function () {};
    var sd = initShot(), loader = new THREE.GLTFLoader();
    var out = { id: meta.id, blobs: {}, dims: {}, errors: [], unavailable: {}, skipped: [] };
    var model = await loadFresh(meta, loader);
    try {
      if (meta.skalaPodgladu && meta.skalaPodgladu !== 1) model.scale.setScalar(meta.skalaPodgladu);
      model.updateMatrixWorld(true);
      var bb = new THREE.Box3().setFromObject(model);
      // Three.js r128 liczy Box3 siatek szkieletowych (SkinnedMesh) z geometrii spoczynkowej obróconej z węzłem
      // (np. model z Blendera z obróconym rootem). Granice sylwetki liczymy wtedy z kośćmi (boneTransform).
      var maSzkielet = false;
      model.traverse(function (o) { if (o.isSkinnedMesh) maSzkielet = true; });
      if (maSzkielet) {
        bb.makeEmpty();
        var _vv = new THREE.Vector3();
        model.traverse(function (o) {
          if (o.isSkinnedMesh && o.skeleton) {
            o.skeleton.update();
            var pos = o.geometry.attributes.position;
            for (var i = 0; i < pos.count; i++) { o.boneTransform(i, _vv); _vv.applyMatrix4(o.matrixWorld); bb.expandByPoint(_vv); }
          } else if (o.isMesh) {
            bb.union(new THREE.Box3().setFromObject(o));
          }
        });
      }
      if (bb.isEmpty()) throw new Error('Pusty bounding box modelu');
      var center = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3());
      // lista dostępnych widoków
      var views = VIEWS.filter(function (v) { return v.id !== 'interior' || meta.wnetrze === true; });
      if (meta.wnetrze !== true) out.unavailable.interior = 'model nie ma zaprojektowanego wnętrza';
      // oryginalne materiały/normalne (do przywracania między widokami)
      var meshes = []; model.traverse(function (o) { if (o.isMesh) meshes.push({ o: o, m: o.material }); });
      var hideInterior = meta.wnetrze && meta.wnetrzeUkryj === 'additive';
      var total = views.length, done = 0;
      for (var vi = 0; vi < views.length; vi++) {
        var v = views[vi];
        if (S.cancel) { out.errors.push('przerwano przez użytkownika'); break; }
        onProgress(done, total, v);
        // reset stanu
        meshes.forEach(function (x) { x.o.visible = true; x.o.material = x.m; });
        var mode = v.special || 'normal';
        if (mode === 'wireframe') meshes.forEach(function (x) { x.o.material = sd.wire; });
        else if (mode === 'normals') meshes.forEach(function (x) { x.o.material = sd.norm; });
        else if (mode === 'interior') {
          meshes.forEach(function (x) {
            var ms = Array.isArray(x.m) ? x.m : [x.m];
            // w GLB przezroczystość addytywna jest zapisana jako zwykłe alpha-blend (BLEND) — ukrywamy wszystkie materiały przezroczyste (płomienie, iskry, poświaty)
            var tr = ms.some(function (mm) { return mm && (mm.transparent || mm.blending === THREE.AdditiveBlending); });
            if (hideInterior && tr) x.o.visible = false;
          });
        }
        var b = basisFromDir(v.dir, v.up);
        var cam;
        if (v.mode === 'ortho') { cam = sd.camO; fitOrtho(cam, bb, b); }
        else { cam = sd.camP; fitPersp(cam, bb, b, v.zoom || 1); }
        if (mode === 'wireframe' || mode === 'normals') sd.sc.background.setHex(0x101418); else sd.sc.background.setHex(BG);
        sd.sc.add(model);
        sd.r.render(sd.sc, cam);
        var blob = await new Promise(function (res) { sd.r.domElement.toBlob(res, 'image/png'); });
        sd.sc.remove(model);
        if (!blob || blob.size < 2000) { out.errors.push(v.id + ': nie udało się zapisać PNG'); continue; }
        var darkMode = (mode === 'wireframe' || mode === 'normals');
        var chk = await snapCheck(blob, darkMode ? 0x101418 : BG);
        if (chk.coverage < 0.01) { out.errors.push(v.id + ': obraz pusty (pokrycie ' + (chk.coverage * 100).toFixed(2) + '%)'); continue; }
        if (!darkMode && !v.zoom && chk.coverage > 0.97) { out.errors.push(v.id + ': model prawdopodobnie ucięty (pokrycie ' + (chk.coverage * 100).toFixed(1) + '%)'); }
        out.blobs[v.id] = blob; out.dims[v.id] = { w: W, h: H, bytes: blob.size, coverage: +chk.coverage.toFixed(3) };
        done++;
      }
      onProgress(done, total, null);
    } finally {
      sd.sc.remove(model); disposeObj(model);
    }
    return out;
  }

  // ── zapis (pomocnik lokalny albo pamięć sesji) ──
  async function saveBlob(meta, view, blob) {
    if (S.helper) {
      var rr = await fetch('/__zrzut?id=' + encodeURIComponent(meta.id) + '&view=' + encodeURIComponent(view) + '&sha=' + encodeURIComponent(meta.statystyki.sha256), { method: 'POST', body: blob });
      if (!rr.ok) throw new Error('zapis na dysk: HTTP ' + rr.status);
      return await rr.text();
    }
    S.sessions[meta.id] = S.sessions[meta.id] || { blobs: {}, urls: {} };
    S.sessions[meta.id].blobs[view] = blob;
    if (S.sessions[meta.id].urls[view]) URL.revokeObjectURL(S.sessions[meta.id].urls[view]);
    S.sessions[meta.id].urls[view] = URL.createObjectURL(blob);
    return 'memory';
  }
  async function saveManifestEntry(meta, entry) {
    meta.zrzuty = entry;
    if (S.helper) {
      var rr = await fetch('/__zrzuty-manifest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: meta.id, zrzuty: entry }) });
      if (!rr.ok) throw new Error('aktualizacja manifestu: HTTP ' + rr.status);
    }
  }

  function makeEntry(meta, gen) {
    var z = {
      id: meta.id, nazwa: meta.nazwa, wersja: meta.wersja, sha256: meta.statystyki.sha256,
      data: new Date().toISOString().slice(0, 16).replace('T', ' '), status: 'ok', aktualne: true,
      widoki: {}, niedostepne: gen.unavailable || {}, bledy: gen.errors || [],
      galeria: 'models-lab.html#id=' + encodeURIComponent(meta.id) + '&view=galeria'
    };
    Object.keys(gen.blobs).forEach(function (v) { z.widoki[v] = 'screenshots/' + meta.id + '/' + v + '.png'; });
    if (gen.errors && gen.errors.length) z.status = 'czesciowy';
    return z;
  }

  async function generateModel(meta, onProgress) {
    var gen = await generateShotsFor(meta, { onProgress: onProgress });
    var saved = 0, saveErr = [];
    for (var i = 0; i < Object.keys(gen.blobs).length; i++) {
      var v = Object.keys(gen.blobs)[i];
      try { await saveBlob(meta, v, gen.blobs[v]); saved++; } catch (e) { saveErr.push(v + ': ' + e.message); }
    }
    gen.errors = gen.errors.concat(saveErr);
    if (saved > 0) await saveManifestEntry(meta, makeEntry(meta, gen));
    else if (!gen.blobs || !Object.keys(gen.blobs).length) { gen.errors.push('nie wygenerowano żadnego zrzutu'); }
    return gen;
  }

  // pasek postępu
  function showBar(txt, frac) { var b = $('#genbar'); b.classList.add('on'); $('#gen-txt').textContent = txt; $('#gen-fill').style.width = Math.max(0, Math.min(1, frac)) * 100 + '%'; }
  function hideBar() { $('#genbar').classList.remove('on'); $('#gen-err').textContent = ''; }
  function setErr(t) { $('#gen-err').textContent = t || ''; }

  async function runOne(meta, force) {
    if (S.busy) { toast('Generowanie już trwa'); return null; }
    if (!force && meta.zrzuty && meta.statystyki && meta.zrzuty.sha256 === meta.statystyki.sha256 && meta.zrzuty.aktualne !== false && meta.zrzuty.widoki && Object.keys(meta.zrzuty.widoki).length) {
      toast('Zrzuty są aktualne — pominięto'); return { skipped: true, id: meta.id };
    }
    S.busy = true; S.cancel = false; setErr('');
    $('#gen-cancel').style.display = '';
    $('#g-gen1').disabled = true; $('#g-genall').disabled = true; $('#gen-cancel').disabled = false;
    try {
      showBar('Generuję zrzuty: ' + meta.nazwa + ' (' + meta.id + ') — wersja ' + meta.wersja, 0.02);
      var gen = await generateModel(meta, function (d, t, v) {
        showBar('Generuję zrzuty: ' + meta.nazwa + ' (' + meta.id + ') — widok ' + (v ? (d + 1) + '/' + t + ' (' + v.name + ')' : 'gotowe'), (d + (v ? 0.4 : 0)) / t);
      });
      S.lastGen[meta.id] = gen;
      renderGallery();
      if (window.__lab.refreshList) window.__lab.refreshList();
      if (gen.errors.length) setErr('Błędy (' + gen.errors.length + '): ' + gen.errors.join('; ') + '. Możesz ponowić: GENERUJ ZRZUTY KONTROLNE.');
      showBar('Gotowe: ' + meta.id + ' — ' + Object.keys(gen.blobs).length + ' zrzutów' + (S.helper ? ' zapisanych w repozytorium (lokalnie)' : ' w pamięci przeglądarki'), 1);
      if (!S.helper) toast('Wygenerowano w pamięci — pobierz ZIP i dodaj do repozytorium');
      setTimeout(hideBar, gen.errors.length ? 0 : 2500);
      return gen;
    } catch (e) {
      setErr('Błąd: ' + (e && e.message ? e.message : e));
      showBar('Błąd generowania: ' + meta.id, 1);
      return { id: meta.id, errors: [String(e && e.message || e)], blobs: {} };
    } finally {
      S.busy = false; S.cancel = false;
      $('#gen-cancel').style.display = 'none';
      $('#g-gen1').disabled = false; $('#g-genall').disabled = false;
    }
  }

  async function runAll() {
    if (S.busy) { toast('Generowanie już trwa'); return; }
    if (!man()) return;
    var list = man().modele.slice();
    var todo = [], skipped = 0;
    list.forEach(function (m) { if (m.zrzuty && m.statystyki && m.zrzuty.sha256 === m.statystyki.sha256 && m.zrzuty.aktualne !== false && m.zrzuty.widoki && Object.keys(m.zrzuty.widoki).length) skipped++; else todo.push(m); });
    S.busy = true; S.cancel = false; setErr('');
    var api = window.__lab; api._busyAll = true;
    var doneModels = 0, totalShots = 0, errs = [];
    try {
      showBar('Biblioteka: 0/' + todo.length + ' modeli (pominięto aktualnych: ' + skipped + ')', 0);
      for (var i = 0; i < todo.length; i++) {
        if (S.cancel) { errs.push('przerwano przez użytkownika po ' + i + ' modelach'); break; }
        var meta = todo[i];
        showBar('Biblioteka: model ' + (i + 1) + '/' + todo.length + ' — ' + meta.nazwa + ' (' + meta.id + ')', (i + 0.02) / todo.length);
        var gen = await generateModel(meta, function (d, t, v) {
          showBar('Biblioteka: model ' + (i + 1) + '/' + todo.length + ' — ' + meta.nazwa + ' — widok ' + (v ? (d + 1) + '/' + t + ' (' + v.name + ')' : 'gotowe'), (i + (d + (v ? 0.4 : 0)) / t) / todo.length);
        });
        S.lastGen[meta.id] = gen;
        totalShots += Object.keys(gen.blobs).length;
        if (gen.errors.length) errs.push(meta.id + ': ' + gen.errors.join('; '));
        doneModels++;
        if (window.__lab.state.meta && window.__lab.state.meta.id === meta.id) renderGallery();
        if (window.__lab.refreshList) window.__lab.refreshList();
      }
      if (errs.length) setErr('Błędy (' + errs.length + '): ' + errs.join(' | '));
      showBar('Biblioteka gotowa: ' + doneModels + ' modeli, ' + totalShots + ' zrzutów' + (skipped ? ', pominięto aktualnych: ' + skipped : '') + (S.helper ? ' — zapisane lokalnie w repozytorium' : ' — w pamięci przeglądarki'), 1);
      if (!S.helper) toast('Wygenerowano w pamięci — pobierz ZIP biblioteki');
      setTimeout(hideBar, errs.length ? 0 : 3000);
    } finally { S.busy = false; S.cancel = false; api._busyAll = false; }
    return { doneModels: doneModels, totalShots: totalShots, skipped: skipped, errors: errs };
  }

  // ── ZIP (bez bibliotek: metoda store + CRC32) ──
  var CRC_T = null;
  function crc32(u8) {
    if (!CRC_T) { CRC_T = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); CRC_T[n] = c >>> 0; } }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) crc = CRC_T[(crc ^ u8[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function zipStore(files) {
    // files: [{ name, data: Uint8Array }]
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    var now = new Date(), dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF, dosDate = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
    files.forEach(function (f) {
      var name = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length;
      var lh = new Uint8Array(30 + name.length), dv = new DataView(lh.buffer);
      dv.setUint32(0, 0x04034b50, true); dv.setUint16(4, 20, true); dv.setUint16(6, 0x0800, true); dv.setUint16(8, 0, true);
      dv.setUint16(10, dosTime, true); dv.setUint16(12, dosDate, true); dv.setUint32(14, crc, true); dv.setUint32(18, sz, true); dv.setUint32(22, sz, true);
      dv.setUint16(26, name.length, true); dv.setUint16(28, 0, true); lh.set(name, 30);
      parts.push(lh, f.data);
      var ch = new Uint8Array(46 + name.length), dc = new DataView(ch.buffer);
      dc.setUint32(0, 0x02014b50, true); dc.setUint16(4, 20, true); dc.setUint16(6, 20, true); dc.setUint16(8, 0x0800, true); dc.setUint16(10, 0, true);
      dc.setUint16(12, dosTime, true); dc.setUint16(14, dosDate, true); dc.setUint32(16, crc, true); dc.setUint32(20, sz, true); dc.setUint32(24, sz, true);
      dc.setUint16(28, name.length, true); dc.setUint16(30, 0, true); dc.setUint16(32, 0, true); dc.setUint16(34, 0, true); dc.setUint16(36, 0, true); dc.setUint32(38, 0, true); dc.setUint32(42, offset, true);
      ch.set(name, 46); central.push(ch);
      offset += lh.length + sz;
    });
    var cdSize = central.reduce(function (s, c) { return s + c.length; }, 0);
    var eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true); ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [eocd]), { type: 'application/zip' });
  }
  async function blobBytes(b) { return new Uint8Array(await b.arrayBuffer()); }
  function downloadBlob(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }

  async function zipModels(metas, label) {
    var files = [], manifestPart = { wersja: (man() && man().wersja) || 1, aktualizacja: new Date().toISOString().slice(0, 10), modele: [] };
    var missing = [];
    for (var i = 0; i < metas.length; i++) {
      var meta = metas[i], sess = S.sessions[meta.id], any = false;
      // 1) zrzuty z pamięci sesji
      if (sess && sess.blobs) {
        for (var v in sess.blobs) { files.push({ name: 'screenshots/' + meta.id + '/' + v + '.png', data: await blobBytes(sess.blobs[v]) }); any = true; }
        manifestPart.modele.push({ id: meta.id, nazwa: meta.nazwa, wersja: meta.wersja, sha256: meta.statystyki.sha256, zrzuty: meta.zrzuty || null });
      }
      // 2) zrzuty już w repozytorium (pobierz pliki)
      var z = meta.zrzuty;
      if (z && z.widoki && z.aktualne !== false) {
        for (var vv in z.widoki) {
          if (sess && sess.blobs && sess.blobs[vv]) continue;
          try {
            var rr = await fetch(z.widoki[vv] + '?v=' + encodeURIComponent(z.wersja || meta.wersja) + '-' + encodeURIComponent(man().aktualizacja));
            if (!rr.ok) throw new Error('HTTP ' + rr.status);
            files.push({ name: 'screenshots/' + meta.id + '/' + vv + '.png', data: new Uint8Array(await rr.arrayBuffer()) }); any = true;
          } catch (e) { missing.push(meta.id + '/' + vv + ' (' + e.message + ')'); }
        }
        if (!sess || !sess.blobs || !Object.keys(sess.blobs).length) manifestPart.modele.push({ id: meta.id, nazwa: meta.nazwa, wersja: meta.wersja, sha256: meta.statystyki.sha256, zrzuty: z });
      }
      if (!any) missing.push(meta.id + ' (brak zrzutów)');
    }
    files.push({ name: 'biblioteka-zrzuty.json', data: new TextEncoder().encode(JSON.stringify(manifestPart, null, 1)) });
    files.push({ name: 'README-ZAPIS.txt', data: new TextEncoder().encode('ZŁOMOWNIA — zrzuty kontrolne\n\n1. Rozpakuj archiwum w katalogu głównym repozytorium (powstaną pliki screenshots/<id>/<widok>.png).\n2. Wpisy zrzutów z pliku biblioteka-zrzuty.json przenieś do models/biblioteka.json (pole "zrzuty" w odpowiednich modelach) albo uruchom lokalnie: bun tools/lab-save.mjs i wygeneruj zrzuty jeszcze raz — zapiszą się same.\n3. Sprawdź: models-lab.html#id=<id>&view=galeria\n') });
    var zip = zipStore(files);
    var nm = 'zlomownia-zrzuty-' + label + '-' + new Date().toISOString().slice(0, 10) + '.zip';
    downloadBlob(zip, nm);
    toast('ZIP: ' + files.length + ' plików' + (missing.length ? ' (braki: ' + missing.length + ')' : ''));
    return { files: files.length, missing: missing, name: nm };
  }

  // ── podłączenie do UI ──
  function refreshControls() {
    var L = window.__lab, meta = L && L.state.meta;
    var en = !!meta;
    ['g-gen1', 'g-zip1', 'g-lnk-model', 'g-lnk-gal', 'g-lnk-view'].forEach(function (id) { $( '#' + id).disabled = !en; });
    $('#g-zipall').disabled = false;
    var helperTxt = S.helper ? 'Tryb lokalny: zrzuty zapisują się w repozytorium (screenshots/).' : 'Tryb przeglądarki: zrzuty trafiają do pamięci i paczki ZIP — dodaj je do repozytorium (patrz README).';
    var note = document.getElementById('gal-mode'); if (!note) { note = document.createElement('div'); note.id = 'gal-mode'; note.className = 'note'; $('#gal-grid').parentNode.insertBefore(note, $('#gal-grid')); }
    note.textContent = helperTxt;
  }

  function bind() {
    $('#g-gen1').addEventListener('click', function () { var m = window.__lab.state.meta; if (m) runOne(m, true); });
    $('#g-genall').addEventListener('click', function () { runAll(); });
    $('#gen-cancel').addEventListener('click', function () { S.cancel = true; $('#gen-cancel').disabled = true; });
    $('#g-zip1').addEventListener('click', function () { var m = window.__lab.state.meta; if (m) zipModels([m], m.id); });
    $('#g-zipall').addEventListener('click', function () { if (man()) zipModels(man().modele, 'biblioteka'); });
    $('#g-lnk-model').addEventListener('click', function () { var m = window.__lab.state.meta; if (m) copyText(modelUrl(m.id), 'Skopiowano link do modelu: ' + m.id); });
    $('#g-lnk-gal').addEventListener('click', function () { var m = window.__lab.state.meta; if (m) copyText(viewUrl(m.id, 'galeria'), 'Skopiowano link do galerii: ' + m.id); });
    $('#g-lnk-view').addEventListener('click', function () {
      var m = window.__lab.state.meta; if (!m) return;
      var v = S.lb.id === m.id ? S.lb.view : (m.zrzuty && m.zrzuty.widoki ? (m.zrzuty.widoki['front-45'] ? 'front-45' : Object.keys(m.zrzuty.widoki)[0]) : 'front');
      copyText(viewUrl(m.id, v), 'Skopiowano link do widoku: ' + m.id + ' / ' + v);
    });
    // lightbox
    $('#lb-x').addEventListener('click', closeLightbox);
    $('#lb-close2').addEventListener('click', closeLightbox);
    $('#lb-prev').addEventListener('click', function () { stepLightbox(-1); });
    $('#lb-next').addEventListener('click', function () { stepLightbox(1); });
    $('#lb').addEventListener('click', function (e) { if (e.target === $('#lb')) closeLightbox(); });
    $('#lb-copy').addEventListener('click', function () { if (!S.lb.id) return; var m = metaOf(S.lb.id); copyText(absShotUrl(m, S.lb.view), 'Skopiowano adres obrazu'); });
    $('#lb-viewlink').addEventListener('click', function () { if (!S.lb.id) return; copyText(viewUrl(S.lb.id, S.lb.view), 'Skopiowano link do widoku'); });
    document.addEventListener('keydown', function (e) {
      if (!$('#lb').classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });
    window.addEventListener('lab:modelloaded', function () { refreshControls(); renderGallery(); handleHashView(); });
    window.addEventListener('hashchange', function () { setTimeout(handleHashView, 0); });
    window.addEventListener('lab:manifest', function () { refreshControls(); renderGallery(); });
  }

  // sprawdzenie pomocnika lokalnego (zapis do repo tylko gdy strona jest serwowana przez tools/lab-save.mjs)
  async function pingHelper() {
    if (!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(location.href)) return false;
    try { var r = await fetch('/__ping', { cache: 'no-store' }); if (!r.ok) return false; var t = await r.text(); return t.indexOf('zlomownia-lab-save') >= 0; } catch (e) { return false; }
  }

  bind();
  pingHelper().then(function (ok) { S.helper = ok; refreshControls(); renderGallery(); });

  // API do testów automatycznych
  window.__zrzuty = {
    VIEWS: VIEWS, S: S,
    generateModel: generateModel, runOne: runOne, runAll: runAll, zipModels: zipModels,
    openLightbox: openLightbox, closeLightbox: closeLightbox, shotsState: shotsState, handleHashView: handleHashView,
    renderGallery: renderGallery, absShotUrl: absShotUrl
  };
})();
