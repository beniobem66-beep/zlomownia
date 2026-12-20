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
asteroid-miner.html   osobnym plikiem: prototyp clickera „Asteroid Miner”
server.js             prosty serwer statyczny (Bun, 127.0.0.1:8137)
PLAN.md               plan zmian i notatki z prac (ustalenia, co zrobione)
lib/three.min.js      Three.js r128 (MIT)
lib/tex/              tekstury zdjęciowe CC0 (Poly Haven) + SOURCES.md (źródła, autorzy, licencje)
*.png                 zrzuty modeli i arkusze zbiorcze (dokumentacja graficzna)
```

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
