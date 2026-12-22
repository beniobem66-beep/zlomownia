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
| 1 | `index.html` | 2765 | cała gra (HTML, CSS, skrypt Three.js r128) | do przeglądu |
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
| — | — | — | — | — |
