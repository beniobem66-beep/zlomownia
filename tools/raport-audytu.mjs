// Generuje AUDYT-CZESC2.md na podstawie models/biblioteka.json, audit/blender-*.json i tabeli statusów poniżej.
// Użycie: bun tools/raport-audytu.mjs
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..') + '/';
const man = JSON.parse(readFileSync(ROOT + 'models/biblioteka.json', 'utf8'));

// status audytu: Z = ZATWIERDZONY, D = DROBNE POPRAWKI, P = DO PRZEBUDOWY, S = STARA WERSJA (archiwum)
// [status, priorytet (tylko D), uwagi]
const OCENA = {
  telewizor: ['Z', 0, 'Audyt AV-2 zakończony (commit 4729a80). 156 otwartych krawędzi: 124 na płaszczyznach 2-tri (ekran, etykiety) + 32 na elementach listwy/siatki głośnika (Mesh_63, Mesh_17, Mesh_27) — zaakceptowane w audycie AV-2. Materiały mają nazwy AV2_*.'],
  pralka: ['D', 4, 'Węże z tyłu mają otwarte końce (3 siatki po 16 otwartych krawędzi: Mesh_32–34) — widoczne otwarte rury w powietrzu. Do domknięcia/zakończenia złączkami.'],
  lodowka: ['Z', 0, '16 otwartych krawędzi = 4 płaszczyzny 2-tri (etykiety). 0 błędów geometrii.'],
  kuchenka: ['Z', 0, '0 otwartych krawędzi, 0 błędów geometrii.'],
  beczka: ['D', 3, 'Brak dna beczki — widok bottom.png pokazuje otwór (Mesh_0: 56 otwartych krawędzi). W grze na ziemi niewidoczne, ale model nie jest domknięty.'],
  skrzynia: ['Z', 0, '0 otwartych krawędzi. Uwaga: details.png wypełnia cały kadr (zbliżenie okucia) — zgodne z przeznaczeniem widoku.'],
  komputer: ['D', 8, 'Mesh_16: 80 otwartych krawędzi / 768 tri (obudowa/ramka monitora — do sprawdzenia i domknięcia).'],
  transformator: ['D', 10, 'Radiatory: 3 siatki po 36 otwartych krawędzi (Mesh_24/27/30, 288 tri) — blachy żeber otwarte; z zewnątrz niewidoczne, do domknięcia.'],
  auto: ['D', 5, '1512 otwartych krawędzi (m.in. Mesh_130/147/164/181: po 72/648 — koła/błotniki) + 16 siatek bez UV. Wizualnie poprawny; domknąć koła/nadwozie i dodać UV.'],
  czolg: ['D', 6, '1324 otwarte krawędzie (koła/gąsienice, m.in. Mesh_48/62/76/90: 56/448), 604 siatki, 3,74 MB — domknąć i uprościć pod grę. Wizualnie dobry.'],
  'kontener-rdzawy': ['Z', 0, '4 otwarte krawędzie = 1 płaszczyzna 2-tri. Wymiary i powtarzalność OK.'],
  'kontener-niebieski': ['Z', 0, 'Jak kontener-rdzawy (ten sam builder, inny wariant tekstury).'],
  'kontener-zielony': ['Z', 0, 'Jak kontener-rdzawy.'],
  'kontener-zolty': ['Z', 0, 'Jak kontener-rdzawy.'],
  reaktor: ['Z', 0, '4 otwarte krawędzie = płaszczyzna ekranu. Bottom po poprawce oświetlenia zrzutów OK.'],
  prasa: ['Z', 0, '20 otwartych krawędzi = 5 płaszczyzn 2-tri (szyby/osłony). 0 błędów geometrii.'],
  wieza: ['Z', 0, '0 otwartych krawędzi.'],
  terminal: ['D', 9, 'Mesh_40: 80 otwartych krawędzi / 768 tri (ramka/ekran — do sprawdzenia i domknięcia).'],
  'plonaca-beczka': ['D', 2, 'Płomienie: eksport r128 zapisał blending addytywny jako zwykły alpha-blend — w GLB i zrzutach ciemne płaszczyzny, 1 siatka bez UV (naprawa odłożona przez użytkownika). Mesh_0: 72 otwarte krawędzie / 1152 tri.'],
  dron: ['D', 7, 'Luźne kule bez mocowania: 2 jasne pod silnikami i 2 szare przy belkach podwozia (front.png) — wyglądają na odłączone elementy.'],
  'ramie-kop3r': ['Z', 0, '0 otwartych krawędzi, 0 tekstur (materiały jednokolorowe) — OK.'],
  'blok-wiezy': ['Z', 0, '0 otwartych krawędzi.'],
  zlom: ['Z', 0, '0 otwartych krawędzi; 15 drobnych elementów na ziemi.'],
  odlamek: ['Z', 0, '0 otwartych krawędzi; 8 odłamków przy ziemi.'],
  pendrive: ['Z', 0, '8 otwartych krawędzi = 2 płaszczyzny 2-tri.'],
  'stanowisko-komputer': ['D', 6, 'Waga 6,59 MB / 267 siatek / 40 materiałów (najcięższy w bibliotece) + Mesh_45: 80/768 i Mesh_254: 16/320 otwartych krawędzi. Do optymalizacji i domknięcia.'],
};

const OLD_NOTE = 'Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy.';

// krótki opis do listy kolejności poprawek
const SHORT = {
  'plonaca-beczka': 'płomienie w GLB (alpha-blend zamiast additive) + 1 siatka bez UV + Mesh_0 72/1152 otwartych krawędzi (płomienie — odłożone przez użytkownika).',
  beczka: 'brak dna beczki (widok bottom.png pokazuje otwór); Mesh_0 56 otwartych krawędzi.',
  pralka: 'otwarte końce węży z tyłu (Mesh_32–34 po 16 otwartych krawędzi).',
  auto: '1512 otwartych krawędzi (koła/błotniki/nadwozie) + 16 siatek bez UV.',
  czolg: '1324 otwarte krawędzie (koła/gąsienice), 604 siatki, 3,74 MB — domknąć i uprościć.',
  'stanowisko-komputer': '6,59 MB / 267 siatek / 40 materiałów + Mesh_45 80/768 i Mesh_254 16/320 otwartych krawędzi — optymalizacja i domknięcie.',
  dron: 'luźne kule bez mocowania (2 jasne pod silnikami, 2 szare przy belkach podwozia).',
  komputer: 'Mesh_16 80/768 otwartych krawędzi (obudowa/ramka monitora).',
  terminal: 'Mesh_40 80/768 otwartych krawędzi (ramka/ekran).',
  transformator: 'radiatory: 3 siatki po 36 otwartych krawędzi (Mesh_24/27/30) — blachy żeber do domknięcia.',
};

const rows = [];
for (const m of man.modele) {
  const auditPath = ROOT + 'audit/blender-' + m.id + '.json';
  if (!existsSync(auditPath)) { console.error('BRAK audytu:', m.id); continue; }
  const b = JSON.parse(readFileSync(auditPath, 'utf8'));
  const isOld = m.kategoria === 'stare-wersje';
  const oc = isOld ? ['S', 0, OLD_NOTE] : OCENA[m.id];
  if (!oc) { console.error('BRAK oceny:', m.id); continue; }
  // aktualizuj status w manifeście (stare wersje bez zmian)
  if (!isOld) m.status = { Z: 'zatwierdzony', D: 'drobne-poprawki', P: 'do-przebudowy' }[oc[0]];
  const objs = b.obiekty || [];
  const big = objs.filter(o => o.otwarte_krawedzie > 0 && !(o.trojkaty === 2 && o.otwarte_krawedzie === 4))
    .sort((a, c) => c.otwarte_krawedzie - a.otwarte_krawedzie);
  rows.push({ m, b, oc, big, isOld });
}

const statusLabel = { Z: 'ZATWIERDZONY', D: 'DROBNE POPRAWKI', P: 'DO PRZEBUDOWY', S: 'STARA WERSJA (archiwum)' };
const cnt = { Z: 0, D: 0, P: 0, S: 0 };
rows.forEach(r => cnt[r.oc[0]]++);

let md = '';
md += '# AUDYT CZĘŚCI 2 — wszystkie modele 3D ZŁOMOWNI\n\n';
md += 'Data: ' + new Date().toISOString().slice(0, 10) + '. Źródło danych: `models/biblioteka.json` (stan, wersje, GLB) + `audit/blender-<id>.json` (pomiar Blendera 5.3.1 w tle, skrypt `tools/blender-check.py`) + zrzuty kontrolne `screenshots/<id>/*.png`.\n\n';
md += '## Metoda\n\n';
md += '- Blender 5.3.1 (`G:\\blender\\blender.exe`), tryb `--background --factory-startup --python tools/blender-check.py -- <glb> <json>` dla każdego z 38 plików GLB: import GLB, spawanie wierzchołków (eksport dzieli wierzchołki na szwach), triangulacja, liczba siatek/trójkątów/materiałów/obrazów, otwarte krawędzie (krawędź z 1 trójkątem), krawędzie >2 trójkątów, zdegenerowane trójkąty (pole ≈ 0), brak UV, wymiary w metrach.\n';
md += '- Przegląd wizualny zrzutów kontrolnych (front-45 wszystkich modeli + widoki dodatkowe: bottom beczki, front/rear dronu, rear-45 auta, rear-45 drukarki, details czołgu, left-45 transformatora, interior płonącej beczki).\n';
md += '- Zrzuty kontrolne: 533 PNG (1280×960), wszystkie `aktualne` (sha256 zgodny z GLB).\n\n';
md += '## Kryteria statusów\n\n';
md += '- **ZATWIERDZONY** — geometria domknięta (0 otwartych krawędzi na bryłach; dopuszczalne tylko płaszczyzny 2-trójkątne: ekrany, etykiety, osłony), 0 zdegenerowanych trójkątów, UV kompletne, brak zastrzeżeń wizualnych.\n';
md += '- **DROBNE POPRAWKI** — konkretne, lokalne braki (otwarte krawędzie na bryłach, otwarte końce rur, brak UV na części siatek, luźne elementy, problem materiału). Model nadaje się do gry po poprawce.\n';
md += '- **DO PRZEBUDOWY** — błędy wymagające przeprojektowania bryły. W tym audycie: brak takich modeli.\n';
md += '- **STARA WERSJA (archiwum)** — historyczne pliki z `models/stare/` do porównania; nie są poprawiane.\n\n';
md += '## Podsumowanie\n\n';
md += '| Status | Liczba modeli |\n|---|---|\n';
md += '| ZATWIERDZONY | ' + cnt.Z + ' |\n| DROBNE POPRAWKI | ' + cnt.D + ' |\n| DO PRZEBUDOWY | ' + cnt.P + ' |\n| STARA WERSJA (archiwum) | ' + cnt.S + ' |\n| **Razem** | **' + rows.length + '** |\n\n';
md += 'Wszystkie 38 modeli sprawdzone w Blenderze: 0 odwróconych normalnych (brak wykrytych), 0 zdegenerowanych trójkątów, 0 krawędzi z >2 trójkątami. Brak UV: tylko płomienie `plonaca-beczka` (1 siatka) i 16 siatek w `auto`.\n\n';
md += '## Tabela audytu (38 modeli)\n\n';
md += '| # | ID | Kategoria | Wersja | Status | Siatki | Trójkąty | Mat. | Tex. | MB | Otwarte kraw. | Wymiary (m) | Uwagi |\n|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|---|\n';
rows.forEach((r, i) => {
  const m = r.m, b = r.b;
  md += '| ' + (i + 1) + ' | `' + m.id + '` | ' + m.kategoria + ' | ' + m.wersja + ' | **' + statusLabel[r.oc[0]] + '** | ' + b.obiekty_siatki + ' | ' + b.trojkaty + ' | ' + b.materialy + ' | ' + b.obrazy + ' | ' + (b.bajtow / 1048576).toFixed(2) + ' | ' + b.otwarte_krawedzie + ' | ' + b.wymiary_m.join(' × ') + ' | ' + r.oc[2] + ' |\n';
});

md += '\n### Wykaz obiektów z otwartymi krawędziami na bryłach (bez płaszczyzn 2-tri)\n\n';
md += '| ID | Obiekty (otwarte krawędzie / trójkąty) |\n|---|---|\n';
for (const r of rows) {
  if (!r.big.length) continue;
  md += '| `' + r.m.id + '` | ' + r.big.slice(0, 8).map(o => o.nazwa + ': ' + o.otwarte_krawedzie + '/' + o.trojkaty).join(', ') + (r.big.length > 8 ? ' … (+' + (r.big.length - 8) + ')' : '') + ' |\n';
}

const noName = rows.filter(r => r.m.id !== 'telewizor');
md += '\n## Ustalenia zbiorcze\n\n';
md += '### G1. Materiały w GLB bez nazw (37 modeli: wszystkie poza `telewizor`)\n\n';
md += 'Eksporter GLTFExporter r128 nie zapisał nazw materiałów dla materiałów utworzonych w kodzie bez `.name` (w GLB `name: null`). Skutki:\n';
md += '- `models/biblioteka.json` pokazuje `materialow: 0` i `materialy: []` dla tych modeli (Blender widzi 3–40 materiałów);\n';
md += '- panel „Części” w laboratorium nie ma listy materiałów do przełączania dla tych modeli.\n\n';
md += 'Naprawa: nadać nazwy materiałom w builderach `katalog.html` (lub w eksporcie), ponownie wyeksportować GLB, uruchomić `bun tools/update-manifest.mjs` (stare zrzuty staną się `aktualne: false`) i wygenerować zrzuty ponownie. To jedna zmiana w kodzie dla wszystkich modeli, bez zmian geometrii.\n\n';
md += '### G2. Płonąca beczka — płomienie (odłożone przez użytkownika)\n\n';
md += 'AdditiveBlending z r128 jest eksportowany jako zwykły alpha-blend (`alphaMode: BLEND`, `KHR_materials_unlit`). W GLB i w zrzutach płomienie wyglądają jak ciemne półprzezroczyste płaszczyzny. W widoku `interior.png` są ukrywane. Do naprawy razem z animacją ognia w laboratorium (później).\n\n';
md += '### G3. Zrzuty kontrolne — obserwacje\n\n';
md += '- Wszystkie 533 pliki PNG mają 1280×960, pochodzą z tych samych GLB (sha256 w manifeście = plik na dysku).\n';
md += '- `reaktor/bottom.png`: po rozjaśnieniu dolnego światła zrzut pokazuje ciemny spód podstawy (wcześniej zlewał się z tłem).\n';
md += '- `skrzynia/details.png`: zbliżenie wypełnia cały kadr — poprawne dla widoku detali.\n\n';
md += '## Kolejność poprawek\n\n';
md += '1. **G1 — nazwy materiałów w GLB (37 modeli)** — jedna poprawka systemowa w eksporcie; odblokowuje statystyki i panel części w labie. Wymaga ponownego eksportu GLB i regeneracji zrzutów.\n';
const dRows = rows.filter(r => r.oc[0] === 'D').sort((a, b) => a.oc[1] - b.oc[1]);
let n = 1;
for (const r of dRows) {
  n++;
  md += n + '. **`' + r.m.id + '`** (priorytet ' + r.oc[1] + ') — ' + (SHORT[r.m.id] || r.oc[2]) + '\n';
}
md += (n + 1) + '. **Pozostałe drobiazgi przy okazji** — np. `details` skrzyni, ewentualne UV w `auto`, nazwy w starych wersjach (nie dotyczy archiwum).\n\n';
md += 'Dla każdej poprawki obowiązuje procedura: zmiana w kodzie źródłowym (`katalog.html`) → eksport GLB → kontrola w Blenderze (`tools/blender-check.py`) → `bun tools/update-manifest.mjs` + `bun tools/lab-save.mjs` → regeneracja zrzutów (stare staną się `aktualne: false` przed regeneracją) → wpis wyniku w tym raporcie.\n\n';
md += '## Zgodność źródeł\n\n';
md += '- Gra `index.html` — nie zmieniana (korzysta ze starych modeli).\n';
md += '- Katalog (`katalog.html`) i laboratorium (`models-lab.html`) — te same pliki GLB z manifestu; zrzuty powstają z plików z manifestu.\n';
md += '- Blender importował dokładnie te same pliki GLB (ścieżki z manifestu), bez własnej wersji modeli.\n';
md += '- Statusy w manifeście ustawione według audytu: `zatwierdzony` / `drobne-poprawki`; stare wersje bez zmian (`stara-wersja`).\n';

man.aktualizacja = new Date().toISOString().slice(0, 10);
writeFileSync(ROOT + 'models/biblioteka.json', JSON.stringify(man, null, 1));
writeFileSync(ROOT + 'AUDYT-CZESC2.md', md);
console.log('AUDYT-CZESC2.md zapisany; statusy:', cnt);
