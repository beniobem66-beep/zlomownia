# Przegląd kodu linijka po linijce — przygotowanie (2026-12-22)

Cel: przeczytać cały kod gry i launchera linia po linii (od linii 1 do końca pliku), zapisać uwagi i dopiero potem poprawiać. Ten dokument to plan i arkusz — przegląd jeszcze się nie zaczął.

## Zasady przeglądu

1. Jeden plik na raz, od pierwszej do ostatniej linii, bez pomijania i bez przeskakiwania. Po każdej partii (200–300 linii) przerwa na notatki.
2. Każdą uwagę zapisać w arkuszu (plik, linie, co, waga: błąd / ryzyko / styl / pytanie). Wagę „błąd” potwierdzić testem albo logiką, zanim cokolwiek się zmieni.
3. Poprawki dopiero po przeglądzie (albo od razu, gdy to oczywisty błąd) — osobny commit na poprawkę, żeby dało się ją cofnąć.
4. Nie zmieniać działającego zachowania gry bez jasnego powodu. Zasady projektu nadal obowiązują: telewizora AV-2 nie ruszać, Części 9G nie robić, interakcji do `dron`/`ramie-kop3r` nie dodawać, `swiat/render_test.py` i `swiat/test/` nie commitować.
5. Po każdej partii: wpis w `AUDYT-WIZUALNY.md` §8 (dziennik), `bun tools/md-do-html.mjs`, sprawdzenie składni (`node --check` na skryptach wyciętych z `index.html`).

## Kolejność plików

| Kolejność | Plik | Linii | Co to jest | Stan |
|---|---|---|---|---|
| 1 | `index.html` | 2765 | cała gra (HTML, CSS, skrypt Three.js r128) | **przejrzane 22.12.2026** (poprawki: 5, arkusz niżej) |
| 2 | `electron/main.cjs` | 466 | launcher + gra: okna, ustawienia, monitor, polecenia, smoke | do przeglądu |
| 3 | `electron/preload.cjs` | 32 | `window.zlomownia` dla stron | do przeglądu |
| 4 | `electron/settings.cjs` | 67 | zapis/odczyt `ustawienia.json` | do przeglądu |
| 5 | `launcher.html` | 710 | okno startowe (żywe tło, ustawienia, monitor) | do przeglądu |
| 6 | `tools/*.mjs` (9 plików) | 1114 | narzędzia: manifest, lab, zrzuty, raporty, md-do-html, test-labu | do przeglądu |
| 7 | `swiat/zadanie.py` | 2760 | budowa świata w Blenderze | do przeglądu (osobno) |
| 8 | `swiat/eksport_swiata.py` | 96 | eksport świata do `swiat/glb` | do przeglądu (osobno) |

## Spis sekcji `index.html` (numery linii z 22.12.2026)

| Linie | Sekcja |
|---|---|
| 1–251 | HTML i CSS (HUD, ekrany start / pauza / sklep / wygrana, pasek podpowiedzi, sterowanie dotykowe) |
| 252–253 | biblioteki: `lib/three.min.js`, `lib/GLTFLoader.js` |
| 254–261 | początek skryptu gry |
| 262 | USTAWIENIA Z LAUNCHERA (`SET`) |
| 275 | POZIOMY I STREFY |
| 306 | STAN GRY (`S`, zapis?) |
| 349 | DŹWIĘK |
| 409 | TEKSTURY PROCEDURALNE |
| 501 | SCENA 3D |
| 521 | USTAWIENIA: GRAFIKA I OBRAZ |
| 595 | MATERIAŁY / POMOCNIKI |
| 637 | TYPY ZŁOMU |
| 774 | BUDOWA ŚWIATA (859 ogrodzenia, 873 hałdy za granicą, 886 drobne sterty — skany `ph-*`, 944 pył) |
| 959 | MODELE GLB Z BIBLIOTEKI |
| 1037 | ROZMIESZCZENIE ZŁOMU W STREFACH |
| 1122 | GRACZ — ZŁOMIARZ (model, animacje, kamera pierwszej osoby) |
| 1196 | HAŁDY za granicą (halda-v1 + zlom-v1 / odlamek-v1) |
| 1250 | MECH NA BUDYNKACH |
| 1325 | ŚWIAT Z BLENDERA (strefy GLTF, kolizje, zanikanie) |
| 1590 | GRACZ / STEROWANIE (`player`, skok) |
| 1635 | CZĄSTECZKI: ODPADKI I ZŁOM |
| 1671 | XP / POZIOMY |
| 1705 | INTERAKCJE (1815 interakcje E, 1904 terminal / sklep, 1969 wygrana) |
| 1993 | DRONY |
| 2006 | PĘTLA GRY (`updatePlayer`, skok/grawitacja, kamera, animacje, maszyny, świat) |
| 2338 | MINIMAPA |
| 2412 | HUD |
| 2462 | STEROWANIE WEJŚCIEM |
| 2614 | PĘTLA RENDERUJĄCA (`stepGame`, `tick`) |
| 2635 | MONITOR DEBUGOWANIA (F3) |
| 2715 | JĘZYK GRY (pl / en) |
| 2750 | API DO TESTOWANIA (`window.__game`) |

## Arkusz uwag (do wypełniania)

| Plik | Linie | Uwaga | Waga | Status |
|---|---|---|---|---|
| index.html | 1122–1195 | Komentarz w `wczytajPostac()`: „kamera w głowie na 1,62 m” — nieprawda, `player.eye = 1.70` | styl | poprawione (komentarz) |
| index.html | ~740 | `box(..., 1.82, 1.1, 0, g).position.x = 1.82;` — zbędne przypisanie (x już 1.82) | styl | poprawione (usunięte) |
| index.html | 595–635 | `texRust` — zdefiniowane, nigdzie nieużywane | porządek | poprawione (usunięte) |
| index.html | 1310–1322 | `zbudujWiezowce()`: lokalna zmienna `box` przesłania funkcję `box()` | styl/ryzyko | poprawione (zmieniona na `bb`) |
| index.html | 2358–2380 | `drawMinimap()`: zewnętrzna pętla `for (const z of ZONES)` nieużywana — każde ogrodzenie rysowane 4× (wygląd ten sam) | błąd (wydajność) | poprawione (usunięta pętla) |
| index.html | 1090–1100 | `losujModel()`: losuje z powtórzeniami — może nie trafić w dostępny wariant (np. kontener), choć istnieje | ryzyko (niskie) | do decyzji |
| index.html | 2005–2020 | `updateMachines()`: dym z komina tworzy nową geometrię i materiał dla każdej cząstki; brak `dispose()` | wydajność | do decyzji |
| index.html | 1899–1908 | `addTowerCube()`: nowy materiał `mat(...)` dla każdego bloku wieży | wydajność | do decyzji |
| index.html | ~2200 | `updateDrones()` → `spawnDebris(..., 0x39e0c8)`: nowy materiał dla każdego odpadka z drona | wydajność | do decyzji |
| index.html | 1519, 1526 | Świat z Blendera: wszystkie siatki `castShadow = false; receiveShadow = false` — budynki i hałdy nie rzucają ani nie odbierają cieni | wydajność/wygląd | do decyzji |
| index.html | 2565–2590 | Dotyk: brak przycisku skoku (skok tylko z klawiatury — Spacja); podpowiedź dotykowa nie wspomina skoku | brak funkcji | do decyzji |
| index.html | 1640–1650 | `spawnDebris(x, y, z, n, color)`: gdy `color` podane, każdy odpadek dostaje nowy materiał | wydajność | do decyzji |
| index.html | 1838–1870 | `usePress()/useTower()/onLevelUp()`: `sfx...` przed `AudioSys.init()` — pierwszy dźwięk może zginąć, gdy kontekst nie istnieje (w praktyce init robi `startBtn`) | styl | zaakceptowane (bez zmian) |
| index.html | 1–251 | `#errBox`, `#debugBox`, `#touchUI` — używane; na urządzeniach dotykowych `.howto` pokazuje klawisze | styl | zaakceptowane |

## Postęp przeglądu

- **2026-12-22: `index.html` linie 1–2765 — przeczytane w całości** (HTML/CSS 1–251, skrypt 254–2763). Poprawki bezpieczne: 5 (tabela wyżej). Po poprawkach: `node --check` OK, test smoke — patrz `AUDYT-WIZUALNY.md` §8. Następne pliki wg kolejności: `electron/main.cjs`.
