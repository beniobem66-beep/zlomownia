# ZŁOMOWNIA

Gra first-person o pracy na złomowisku. Chodzisz po hałdach, rozbijasz złom,
zbierasz surowce, skanujesz pendrive'y (waluta: **kredyty złomowe Ƶ**) i rozwijasz
kolejne strefy. Silnik: **Three.js r128** (WebGL), bez etapu budowania — gra to
zwykła strona HTML uruchamiana lokalnym serwerem.

## Uruchomienie

Wymagania: [Bun](https://bun.sh) (zalecane) albo dowolny serwer statyczny (np. Python).

```bash
bun server.js
```

Serwer startuje na `http://127.0.0.1:8137/`:

- gra: <http://127.0.0.1:8137/>
- katalog modeli (podgląd 3D, 26 modeli): <http://127.0.0.1:8137/katalog.html?set=nowe>
- arkusz zbiorczy modeli: <http://127.0.0.1:8137/katalog.html?set=nowe&arkusz=1>

Zamiast Buna można użyć np. `python -m http.server 8137` w katalogu projektu.
Gra nie wymaga internetu ani żadnych zależności — Three.js i tekstury są w repozytorium.

## Sterowanie

| Klawisz / przycisk | Działanie |
|---|---|
| `W A S D` | ruch |
| mysz | rozglądanie |
| `LPM` | cios pięścią w złom |
| `E` | użycie / interakcja (złom, piec, prasa, komputer) |
| `Shift` | bieg |
| przyciski ekranowe | dotyk (telefony / tablety) |

W katalogu modeli: przeciągnij myszką/palcem, aby obrócić, kółko — przybliżenie,
dwuklik — reset, przyciski na dole: Reset, Auto-obrót, Człowiek 1,75 m,
◀ Poprzedni / Następny ▶.

## Zawartość repozytorium

```
index.html            gra (Three.js, jeden plik)
katalog.html          katalog i podgląd 3D wszystkich modeli (te same buildery co w grze)
asteroid-miner.html   osobny plik: prototyp clickera „Asteroid Miner”
server.js             prosty serwer statyczny (Bun, 127.0.0.1:8137)
PLAN.md               plan zmian i notatki z prac (ustalenia, co zrobione)
lib/three.min.js      Three.js r128 (MIT)
lib/GLTFLoader.js     loader GLB (Three.js r128, MIT)
lib/OrbitControls.js  sterowanie kamerą (Three.js r128, MIT)
lib/tex/              tekstury zdjęciowe CC0 (Poly Haven) + SOURCES.md (źródła, autorzy, licencje)
tv-3d.html            interaktywny podgląd 3D telewizora CRT „AV-2” (model z models/telewizor-av2.glb)
tv-zrzuty.html        katalog zrzutów kontrolnych telewizora AV-2 (widoki, siatka, światło)
models/telewizor-av2.glb  telewizor CRT AV-2 wyeksportowany z katalogu (GLB 2.0, tekstury w środku)
models/telewizor-av1.glb  poprzednia wersja telewizora (zachowana)
*.png                 zrzuty modeli i arkusze zbiorcze (dokumentacja graficzna)
```

## Telewizor CRT „AV-2” — podgląd 3D i zrzuty

- podgląd 3D (online, GitHub Pages): <https://beniobem66-beep.github.io/zlomownia/tv-3d.html>
- plik GLB (AV-2): <https://beniobem66-beep.github.io/zlomownia/models/telewizor-av2.glb>
- poprzednia wersja (AV-1): <https://beniobem66-beep.github.io/zlomownia/models/telewizor-av1.glb>
- zrzuty kontrolne: <https://beniobem66-beep.github.io/zlomownia/tv-zrzuty.html>
- źródło modelu: `katalog.html`, `NEW_DEFS.tv` (ten sam builder tworzy telewizor w katalogu i plik GLB)

Podgląd 3D: obrót (LPM), zoom (kółko), przesuwanie (PPM / Shift+LPM), widoki
przód/tył/boki/góra/dół, wyłączanie oświetlenia i materiałów (tryb geometrii) oraz siatka.

## Zasoby i licencje

- **Three.js r128** — licencja MIT (plik `lib/three.min.js`).
- **Tekstury w `lib/tex/*.jpg`** — Poly Haven, licencja **CC0 1.0** (domena publiczna,
  użycie komercyjne dozwolone). Autorzy, linki i miejsce użycia: `lib/tex/SOURCES.md`.
- Pozostała grafika (modele 3D generowane kodem, ekrany systemów w grze, dźwięki
  generowane w Web Audio) — własna, tworzona na potrzeby projektu.
- Nazwa waluty w grze („kredyty złomowe”, Ƶ) jest fikcyjna.

## Stan projektu

- `index.html` to działająca gra (v2 grafik). Nowe, realistyczne modele (v4/v5)
  powstają i są sprawdzane w `katalog.html?set=nowe`; przeniesienie ich do gry
  i dalsze zmiany są opisane w `PLAN.md` (czekają na hasło „pracuj”).
- Planowane wydanie na Steam: opakowanie w Electron/Tauri + Steamworks SDK
  (szczegóły w `PLAN.md`).

## Laboratorium 3D (stałe, wszystkie modele)

- **Publiczny adres:** <https://beniobem66-beep.github.io/zlomownia/models-lab.html>
- lokalnie: <http://127.0.0.1:8137/models-lab.html>
- **Centralny manifest:** `models/biblioteka.json` — jedyne miejsce rejestracji modeli (id, nazwa, kategoria, opis, ścieżka GLB, wersja, plik zapasowy, miniatura, statystyki, interakcje, wnętrze, status, w pracach).
- **Pliki modeli:** `models/<id>-v<N>.glb` (aktualny), `models/mini/<id>.png` (miniatury), `models/stare/` (stare wersje JUNK_DEFS do porównania).
- Laboratorium: biblioteka z wyszukiwarką, kategoriami, statusami, miniaturami i sortowaniem; scena 3D z obrotem 360°, zoomem i przesuwaniem wokół środka bryły (bounding box); widoki przód/tył/boki/góra/dół/3-4; światło: pozycja X/Y/Z, odległość, intensywność, barwa, rodzaj (kierunkowe/reflektor/punktowe), otoczenie, drugie światło, cienie, wskaźnik światła, 9 gotowych ustawień; części: ukrywanie grup po materiale, siatka, podgląd normalnych, podłoga, pivot; interakcje: TV AV-2 (zasilanie, 3 kanały, jasność); informacje techniczne.
- **Zrzuty kontrolne (stałe):** `screenshots/<id>/<widok>.png` (1280×960) dla 15 widoków (front, rear, left, right, top, bottom, *-45, details, wireframe, normals, materials, interior gdy model ma wnętrze); opis w polu `zrzuty` w `models/biblioteka.json` (wersja, sha256, data, status, widoki, aktualne); „Zdjęcia kontrolne” w laboratorium + linki `models-lab.html#id=<id>` i `#id=<id>&view=<widok|galeria>`; generowanie: lokalnie `bun tools/lab-save.mjs` (zapis do repo) albo w przeglądarce z eksportem ZIP; po zmianie GLB: `bun tools/update-manifest.mjs` oznacza stare zrzuty jako nieaktualne; kontrola Blendera: `tools/blender-check.py`.

### Dodanie / aktualizacja modelu (stała zasada)

1. Wyeksportuj model z `katalog.html` (`NEW_DEFS`) do `models/<id>-v<N>.glb` i miniaturę do `models/mini/`.
2. Zmień wpis w `models/biblioteka.json` (ścieżka GLB, wersja, zapasowy, statystyki, status, interakcje).
3. Sprawdź model w `models-lab.html` i publiczny link; dopiero potem commit.
