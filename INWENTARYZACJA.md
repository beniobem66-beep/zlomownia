# CZĘŚĆ 1 — INWENTARYZACJA MODELI 3D ZŁOMOWNI

Data: 2026-12-20. Stan: commit `17dda71` (po nim zmiany z tego etapu). Plików nie usuwano.

> **Notka 2026-12-22 (dokument historyczny — część liczb jest nieaktualna):** od 20.12.2026 gra `index.html` ładuje 15 GLB z `models/` (Część 9I), stare modele są w `archiwum/modele/` (katalog `models/stare/` już nie istnieje), a manifest `models/biblioteka.json` ma **58 pozycji** (46 bieżących GLB + 12 starych), 813 zrzutów kontrolnych i test 58/58 OK. Aktualny stan prac: `STAN-PRAC.md`.

## 1. Formaty plików 3D

| Format | Gdzie | Liczba |
|---|---|---:|
| GLB (binarny glTF, tekstury osadzone w środku) | `models/*.glb`, `models/stare/junk-*.glb` | 27 + 12 |
| GLTF / OBJ / FBX / BLEND | brak w repozytorium | 0 |
| Miniatury (PNG) | `models/mini/*.png` | 38 |
| Zrzuty kontrolne (PNG 1280×960) | `screenshots/<id>/*.png` | 533 |
| Tekstury źródłowe (JPG, CC0) | `lib/tex/*.jpg` + `SOURCES.md` | 10 |
| Stare zrzuty testowe (PNG) | katalog główny: `katalog-*.png`, `tv-v4-*.png`, `tv-v5-*.png`, `arkusz-nowe-v10.png` | 46 |

Wszystkie definicje modeli są w kodzie JavaScript: geometria i materiały powstają proceduralnie (canvas + `lib/tex`), a GLB to gotowy eksport z `GLTFExporter` r128.

## 2. Gdzie są definicje, geometria, materiały, tekstury

| Plik | Rola | Modele |
|---|---|---|
| `index.html` | GRA (v2 grafiki). Modeli NIE ładuje z GLB — buduje je z `JUNK_DEFS` (funkcje `build(g)` w JS) | 12 starych typów (tv, pralka, lodowka, kuchenka, beczka, skrzynia, komputer, transformator, auto, czolg, kontenery, reaktor) |
| `katalog.html` | Katalog i eksport: `NEW_DEFS` (26 nowych modeli, 25 × `build…` + telewizor AV-2) + zestawy `SETS` (nowe / junk / maszyny), `GLTFExporter` | 26 nowych modeli (źródło geometrii i materiałów) |
| `models/biblioteka.json` | Centralny manifest (38 pozycji): id, nazwa, kategoria, opis, glb, wersja, zapasowy, mini, skalaPodgladu, status, wPracach, wnetrze, interakcje, animacje, statystyki (z sha256), zrzuty, alias | 38 |
| `models-lab.html` + `lib/lab-zrzuty.js` | Laboratorium 3D (czyta tylko manifest; GLB z manifestu; zrzuty, linki `#id=&view=`) | wszystkie z manifestu |
| `tv-3d.html` | Osobny podgląd telewizora AV-2 (ładuje `models/telewizor-av2.glb`) | 1 |
| `tv-zrzuty.html` | Katalog starych zrzutów TV (`tv-v5-*.png`) + linki do `telewizor-av1.glb` i `av2.glb` | 1 |
| `lib/three.min.js`, `lib/GLTFLoader.js`, `lib/OrbitControls.js` | Three.js r128 i dodatki | — |
| `server.js` | Lokalny serwer statyczny (Bun, port 8137) | — |
| `tools/lab-save.mjs` | Lokalny serwer zapisu zrzutów do repo (port 8138) | — |
| `asteroid-miner.html` | Niezwiązany projekt (clicker) — brak odwołań do modeli | 0 |

## 3. Modele w `models/` (27 plików GLB)

- **Bieżące (26):** `auto`, `beczka`, `blok-wiezy`, `czolg`, `dron`, `komputer`, `kontener-niebieski`, `kontener-rdzawy`, `kontener-zielony`, `kontener-zolty`, `kuchenka`, `lodowka`, `odlamek`, `pendrive`, `plonaca-beczka`, `pralka`, `prasa`, `ramie-kop3r`, `reaktor`, `skrzynia`, `stanowisko-komputer`, `terminal`, `transformator`, `wieza`, `zlom` (wszystkie `*-v1.glb`) + `telewizor-av2.glb`.
- **Wersja awaryjna (1):** `telewizor-av1.glb` (poprzednia wersja telewizora).
- **Stare wersje (12):** `models/stare/junk-*.glb` (auto, beczka, czolg, komputer, kontenery, kuchenka, lodowka, pralka, reaktor, skrzynia, transformator, tv) — archiwum do porównania.

## 4. Które modele są rzeczywiście wykorzystywane przez grę

- **Gra `index.html` używa wyłącznie starych modeli proceduralnych z `JUNK_DEFS`** (12 typów; brak `GLTFLoader` i brak odwołań do `models/` w `index.html`).
- **Żaden z 26 nowych modeli GLB nie jest jeszcze podłączony do gry.** Nowe modele żyją w: `katalog.html` (definicje + eksport), `models/*.glb`, manifeście i laboratorium `models-lab.html`.
- `tv-3d.html` i `tv-zrzuty.html` to starsze, osobne podglądy telewizora (AV-2); nie są podłączone do gry.

## 5. Zależności

- `models-lab.html` → `lib/lab-zrzuty.js` → `models/biblioteka.json` → `models/<id>-<wersja>.glb`, `models/mini/<plik>`, `screenshots/<id>/*.png`.
- `katalog.html` — samodzielny (buduje modele w JS, korzysta z `lib/tex`, `three.min.js`); GLB powstają z niego przez eksport w przeglądarce (`NEW_DEFS`), ale katalog nie czyta gotowych GLB.
- `index.html` — samodzielny (JUNK_DEFS w kodzie); nie zależy od `models/` ani od manifestu.
- `tv-3d.html` → `models/telewizor-av2.glb`; `tv-zrzuty.html` → `tv-v5-*.png` + linki do `models/telewizor-av1.glb`/`av2.glb`.
- `screenshots/`, `models/mini/` — powiązane z manifestem (pole `zrzuty`, `mini`).
- `audit/` — dane audytu (Blender), `tools/` — narzędzia (bez wpływu na grę).

## 6. Duplikaty, starsze wersje, pliki testowe (nic nie usunięto)

| Rodzaj | Co | Uwaga |
|---|---|---|
| Duplikaty funkcjonalne | 4 kontenery (`kontener-rdzawy/niebieski/zielony/zolty`) — ta sama geometria (71 siatek, 954 tri), różnią się teksturą | Świadome warianty |
| Starsze wersje | `models/stare/junk-*.glb` (12) — odpowiedniki obecnych typów z `JUNK_DEFS` | Archiwum; zostają |
| Wersja awaryjna | `models/telewizor-av1.glb` (obok zatwierdzonego `telewizor-av2.glb`) | Zgodne z zasadą 1 wersji awaryjnej |
| Pliki testowe / stare zrzuty | 46 PNG w katalogu głównym (`katalog-*.png`, `tv-v4-*.png`, `tv-v5-*.png`, `arkusz-nowe-v10.png`), strony `tv-3d.html`, `tv-zrzuty.html` | Nie są odwoływane przez laboratorium ani grę |
| Powiązane strony | `asteroid-miner.html` (niezwiązany clicker), `server.js` (serwer lokalny) | Nie ruszać |
| Duplikaty siatek w modelach | `czolg`: 96 zdublowanych trójkątów między `Mesh_36` i `Mesh_37` | Zgłoszone w audycie (C) |

## 7. Podsumowanie liczbowe

- Modeli w manifeście: **38** (26 bieżących + 12 starych).
- Pliki GLB: **39** (27 w `models/` + 12 w `models/stare/`).
- Miniatur: **38**. Zrzutów kontrolnych: **533** (1280×960).
- W grze: **0** nowych modeli GLB (gra nadal na `JUNK_DEFS`).
