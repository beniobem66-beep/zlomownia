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
- katalog modeli (podgląd 3D, 36 modeli): <http://127.0.0.1:8137/katalog.html?set=nowe>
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
models-lab.html       laboratorium 3D (podgląd, zrzuty kontrolne, interakcje, raporty)
server.js             prosty serwer statyczny (Bun, 127.0.0.1:8137)
PLAN.md               plan zmian i notatki z prac (ustalenia, co zrobione)
lib/three.min.js      Three.js r128 (MIT)
lib/GLTFLoader.js     loader GLB (Three.js r128, MIT)
lib/OrbitControls.js  sterowanie kamerą (Three.js r128, MIT)
lib/tex/              tekstury zdjęciowe CC0 (Poly Haven) + SOURCES.md (źródła, autorzy, licencje)
models/*.glb          bieżące modele gry, katalogu i laboratorium (GLB 2.0, tekstury w środku; 46 plików)
models/mini/          miniatury biblioteki
models/biblioteka.json  centralny manifest modeli
screenshots/          bieżące zrzuty kontrolne modeli (screenshots/<id>/*.png)
audit/                pomiary modeli (Blender, GLB) i wyniki testów
archiwum/             stare wersje i pliki spoza gry (patrz archiwum/README.md)
swiat/                świat w Blenderze: zadanie.py (mapa), swiat.blend, sterowanie.py
tools/                narzędzia (eksport GLB, pomiary, raporty, testy)
*.md, *.html          dokumentacja i strony raportów
```

## Archiwum — stare pliki poza grą

Stare wersje grafik, stare modele, strony starego podglądu telewizora i prototyp „Asteroid Miner”
są w katalogu `archiwum/` (opis: `archiwum/README.md`). Gra i laboratorium ich nie używają.

## Telewizor CRT „AV-2” — podgląd 3D i zrzuty

- źródło modelu: `katalog.html`, `NEW_DEFS.tv` (ten sam builder tworzy telewizor w katalogu i plik GLB)
- model w laboratorium: `models-lab.html#id=telewizor`
- plik GLB (AV-2): `models/telewizor-av2.glb`
- archiwum (stary podgląd i zrzuty): `archiwum/tv/tv-3d.html`, `archiwum/tv/tv-zrzuty.html`
- poprzednia wersja (AV-1): `archiwum/modele/telewizor-av1.glb`
- podgląd 3D (archiwum, online): <https://beniobem66-beep.github.io/zlomownia/archiwum/tv/tv-3d.html>
- zrzuty kontrolne (archiwum, online): <https://beniobem66-beep.github.io/zlomownia/archiwum/tv/tv-zrzuty.html>

## Zasoby i licencje

- **Three.js r128** — licencja MIT (plik `lib/three.min.js`).
- **Tekstury w `lib/tex/*.jpg`** — Poly Haven, licencja **CC0 1.0** (domena publiczna,
  użycie komercyjne dozwolone). Autorzy, linki i miejsce użycia: `lib/tex/SOURCES.md`.
- Pozostała grafika (modele 3D generowane kodem, ekrany systemów w grze, dźwięki
  generowane w Web Audio) — własna, tworzona na potrzeby projektu.
- Nazwa waluty w grze („kredyty złomowe”, Ƶ) jest fikcyjna.

## Stan projektu

- `index.html` to działająca gra. Od 2026-12-20 (Część 9I) ładuje 15 modeli GLB
  z `models/` jako wygląd złomu; logika i awaryjne modele zostają w `JUNK_DEFS`.
- Biblioteka: **69 modeli** w `models/biblioteka.json` (46 bieżących GLB w `models/`
  + 11 testowych `ph-*` z prawdziwymi teksturami (Poly Haven, CC0) + 12 starych w `archiwum/modele/`),
  **967 zrzutów kontrolnych** w `screenshots/` (69 modeli, wszystkie aktualne). Laboratorium: `models-lab.html`.
  Kategorie w labie: typy modeli, „poprawione tekstury (test)” oraz osobno „stare wersje”.
- `katalog.html?set=nowe` ma 36 modeli (26 pierwotnych + opony, pralki Whirlpool).
  10 propsów z mapy świata ma źródło w `swiat/zadanie.py` (status: OCZEKUJE NA AUDYT).
- Świat w Blenderze: `swiat/zadanie.py` (mapa, system unikania kolizji z 22.12.2026),
  wynik `swiat/swiat.blend` (przebudowa bez okna: 15 272 obiekty, 0 kolizji).
- Pełny stan prac, zasady i następne kroki: `STAN-PRAC.md`.
- Planowane wydanie na Steam: opakowanie w Electron/Tauri + Steamworks SDK
  (szczegóły w `PLAN.md`).

## Laboratorium 3D (stałe, wszystkie modele)

- **Publiczny adres:** <https://beniobem66-beep.github.io/zlomownia/models-lab.html>
- lokalnie: <http://127.0.0.1:8137/models-lab.html>
- **Centralny manifest:** `models/biblioteka.json` — jedyne miejsce rejestracji modeli (id, nazwa, kategoria, opis, ścieżka GLB, wersja, plik zapasowy, miniatura, statystyki, interakcje, wnętrze, status, w pracach).
- **Pliki modeli:** `models/<id>-v<N>.glb` (aktualny), `models/mini/<id>.png` (miniatury), `archiwum/modele/` (stare wersje JUNK_DEFS i kopie zapasowe do porównania).
- Laboratorium: biblioteka z wyszukiwarką, kategoriami, statusami, miniaturami i sortowaniem; scena 3D z obrotem 360°, zoomem i przesuwaniem wokół środka bryły (bounding box); widoki przód/tył/boki/góra/dół/3-4; światło: pozycja X/Y/Z, odległość, intensywność, barwa, rodzaj (kierunkowe/reflektor/punktowe), otoczenie, drugie światło, cienie, wskaźnik światła, 9 gotowych ustawień; części: ukrywanie grup po materiale, siatka, podgląd normalnych, podłoga, pivot; interakcje: TV AV-2 (zasilanie, 3 kanały, jasność); informacje techniczne.
- **Zrzuty kontrolne (stałe):** `screenshots/<id>/<widok>.png` (1280×960) dla 15 widoków (front, rear, left, right, top, bottom, *-45, details, wireframe, normals, materials, interior gdy model ma wnętrze); opis w polu `zrzuty` w `models/biblioteka.json` (wersja, sha256, data, status, widoki, aktualne); „Zdjęcia kontrolne” w laboratorium + linki `models-lab.html#id=<id>` i `#id=<id>&view=<widok|galeria>`; generowanie: lokalnie `bun tools/lab-save.mjs` (zapis do repo) albo w przeglądarce z eksportem ZIP; po zmianie GLB: `bun tools/update-manifest.mjs` oznacza stare zrzuty jako nieaktualne; kontrola Blendera: `tools/blender-check.py`.

### Dodanie / aktualizacja modelu (stała zasada)

1. Wyeksportuj model z `katalog.html` (`NEW_DEFS`) do `models/<id>-v<N>.glb` i miniaturę do `models/mini/`.
2. Zmień wpis w `models/biblioteka.json` (ścieżka GLB, wersja, zapasowy, statystyki, status, interakcje).
3. Sprawdź model w `models-lab.html` i publiczny link; dopiero potem commit.
