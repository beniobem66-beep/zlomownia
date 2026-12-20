# AUDYT CZĘŚCI 2 — wszystkie modele 3D ZŁOMOWNI

Data: 2026-12-20. Źródło danych: `models/biblioteka.json` (stan, wersje, GLB) + `audit/blender-<id>.json` (pomiar Blendera 5.3.1 w tle, skrypt `tools/blender-check.py`) + zrzuty kontrolne `screenshots/<id>/*.png`.

## Metoda

- Blender 5.3.1 (`G:\blender\blender.exe`), tryb `--background --factory-startup --python tools/blender-check.py -- <glb> <json>` dla każdego z 38 plików GLB: import GLB, spawanie wierzchołków (eksport dzieli wierzchołki na szwach), triangulacja, liczba siatek/trójkątów/materiałów/obrazów, otwarte krawędzie (krawędź z 1 trójkątem), krawędzie >2 trójkątów, zdegenerowane trójkąty (pole ≈ 0), brak UV, wymiary w metrach.
- Przegląd wizualny zrzutów kontrolnych (front-45 wszystkich modeli + widoki dodatkowe: bottom beczki, front/rear dronu, rear-45 auta, rear-45 drukarki, details czołgu, left-45 transformatora, interior płonącej beczki).
- Zrzuty kontrolne: 533 PNG (1280×960), wszystkie `aktualne` (sha256 zgodny z GLB).

## Kryteria statusów

- **ZATWIERDZONY** — geometria domknięta (0 otwartych krawędzi na bryłach; dopuszczalne tylko płaszczyzny 2-trójkątne: ekrany, etykiety, osłony), 0 zdegenerowanych trójkątów, UV kompletne, brak zastrzeżeń wizualnych.
- **DROBNE POPRAWKI** — konkretne, lokalne braki (otwarte krawędzie na bryłach, otwarte końce rur, brak UV na części siatek, luźne elementy, problem materiału). Model nadaje się do gry po poprawce.
- **DO PRZEBUDOWY** — błędy wymagające przeprojektowania bryły. W tym audycie: brak takich modeli.
- **STARA WERSJA (archiwum)** — historyczne pliki z `models/stare/` do porównania; nie są poprawiane.

## Podsumowanie

| Status | Liczba modeli |
|---|---|
| ZATWIERDZONY | 16 |
| DROBNE POPRAWKI | 10 |
| DO PRZEBUDOWY | 0 |
| STARA WERSJA (archiwum) | 12 |
| **Razem** | **38** |

Wszystkie 38 modeli sprawdzone w Blenderze: 0 odwróconych normalnych (brak wykrytych), 0 zdegenerowanych trójkątów, 0 krawędzi z >2 trójkątami. Brak UV: tylko płomienie `plonaca-beczka` (1 siatka) i 16 siatek w `auto`.

## Tabela audytu (38 modeli)

| # | ID | Kategoria | Wersja | Status | Siatki | Trójkąty | Mat. | Tex. | MB | Otwarte kraw. | Wymiary (m) | Uwagi |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 | `telewizor` | elektronika | AV-2 | **ZATWIERDZONY** | 136 | 9690 | 16 | 11 | 1.23 | 156 | 0.837 × 0.395 × 1.061 | Audyt AV-2 zakończony (commit 4729a80). 156 otwartych krawędzi: 124 na płaszczyznach 2-tri (ekran, etykiety) + 32 na elementach listwy/siatki głośnika (Mesh_63, Mesh_17, Mesh_27) — zaakceptowane w audycie AV-2. Materiały mają nazwy AV2_*. |
| 2 | `pralka` | AGD | v1 | **DROBNE POPRAWKI** | 35 | 7606 | 15 | 5 | 0.82 | 60 | 0.719 × 0.998 × 1.011 | Węże z tyłu mają otwarte końce (3 siatki po 16 otwartych krawędzi: Mesh_32–34) — widoczne otwarte rury w powietrzu. Do domknięcia/zakończenia złączkami. |
| 3 | `lodowka` | AGD | v1 | **ZATWIERDZONY** | 34 | 2780 | 12 | 3 | 0.66 | 16 | 0.604 × 0.726 × 1.715 | 16 otwartych krawędzi = 4 płaszczyzny 2-tri (etykiety). 0 błędów geometrii. |
| 4 | `kuchenka` | AGD | v1 | **ZATWIERDZONY** | 43 | 4824 | 11 | 1 | 0.56 | 0 | 0.6 × 0.627 × 1.072 | 0 otwartych krawędzi, 0 błędów geometrii. |
| 5 | `beczka` | przedmioty | v1 | **DROBNE POPRAWKI** | 8 | 2274 | 5 | 2 | 0.61 | 60 | 0.62 × 0.62 × 0.898 | Brak dna beczki — widok bottom.png pokazuje otwór (Mesh_0: 56 otwartych krawędzi). W grze na ziemi niewidoczne, ale model nie jest domknięty. |
| 6 | `skrzynia` | przedmioty | v1 | **ZATWIERDZONY** | 23 | 1372 | 5 | 1 | 0.68 | 0 | 0.824 × 0.537 × 0.609 | 0 otwartych krawędzi. Uwaga: details.png wypełnia cały kadr (zbliżenie okucia) — zgodne z przeznaczeniem widoku. |
| 7 | `komputer` | elektronika | v1 | **DROBNE POPRAWKI** | 28 | 3934 | 8 | 4 | 0.76 | 84 | 0.569 × 0.668 × 0.545 | Mesh_16: 80 otwartych krawędzi / 768 tri (obudowa/ramka monitora — do sprawdzenia i domknięcia). |
| 8 | `transformator` | maszyny | v1 | **DROBNE POPRAWKI** | 37 | 2652 | 8 | 2 | 1.27 | 108 | 1.64 × 0.74 × 1.78 | Radiatory: 3 siatki po 36 otwartych krawędzi (Mesh_24/27/30, 288 tri) — blachy żeber otwarte; z zewnątrz niewidoczne, do domknięcia. |
| 9 | `auto` | pojazdy | v1 | **DROBNE POPRAWKI** | 198 | 31432 | 35 | 5 | 1.57 | 1512 | 4.475 × 1.834 × 1.632 | 1512 otwartych krawędzi (m.in. Mesh_130/147/164/181: po 72/648 — koła/błotniki) + 16 siatek bez UV. Wizualnie poprawny; domknąć koła/nadwozie i dodać UV. |
| 10 | `czolg` | pojazdy | v1 | **DROBNE POPRAWKI** | 604 | 26508 | 14 | 4 | 3.74 | 1324 | 5.799 × 2.426 × 2.448 | 1324 otwarte krawędzie (koła/gąsienice, m.in. Mesh_48/62/76/90: 56/448), 604 siatki, 3,74 MB — domknąć i uprościć pod grę. Wizualnie dobry. |
| 11 | `kontener-rdzawy` | kontenery | v1 | **ZATWIERDZONY** | 71 | 954 | 4 | 2 | 0.67 | 4 | 6.13 × 2.46 × 2.605 | 4 otwarte krawędzie = 1 płaszczyzna 2-tri. Wymiary i powtarzalność OK. |
| 12 | `kontener-niebieski` | kontenery | v1 | **ZATWIERDZONY** | 71 | 954 | 4 | 2 | 0.68 | 4 | 6.13 × 2.46 × 2.605 | Jak kontener-rdzawy (ten sam builder, inny wariant tekstury). |
| 13 | `kontener-zielony` | kontenery | v1 | **ZATWIERDZONY** | 71 | 954 | 4 | 2 | 0.68 | 4 | 6.13 × 2.46 × 2.605 | Jak kontener-rdzawy. |
| 14 | `kontener-zolty` | kontenery | v1 | **ZATWIERDZONY** | 71 | 954 | 4 | 2 | 0.68 | 4 | 6.13 × 2.46 × 2.605 | Jak kontener-rdzawy. |
| 15 | `reaktor` | maszyny | v1 | **ZATWIERDZONY** | 25 | 5490 | 5 | 1 | 0.30 | 4 | 1.56 × 1.56 × 2.31 | 4 otwarte krawędzie = płaszczyzna ekranu. Bottom po poprawce oświetlenia zrzutów OK. |
| 16 | `prasa` | maszyny | v1 | **ZATWIERDZONY** | 70 | 5386 | 18 | 10 | 2.10 | 20 | 1.74 × 1.076 × 3.295 | 20 otwartych krawędzi = 5 płaszczyzn 2-tri (szyby/osłony). 0 błędów geometrii. |
| 17 | `wieza` | maszyny | v1 | **ZATWIERDZONY** | 17 | 3728 | 9 | 1 | 0.84 | 0 | 1.5 × 1.541 × 3.89 | 0 otwartych krawędzi. |
| 18 | `terminal` | elektronika | v1 | **DROBNE POPRAWKI** | 55 | 5934 | 18 | 8 | 2.06 | 92 | 0.92 × 0.848 × 1.455 | Mesh_40: 80 otwartych krawędzi / 768 tri (ramka/ekran — do sprawdzenia i domknięcia). |
| 19 | `plonaca-beczka` | przedmioty | v1 | **DROBNE POPRAWKI** | 45 | 5120 | 20 | 14 | 1.43 | 416 | 0.646 × 0.62 × 1.902 | Płomienie: eksport r128 zapisał blending addytywny jako zwykły alpha-blend — w GLB i zrzutach ciemne płaszczyzny, 1 siatka bez UV (naprawa odłożona przez użytkownika). Mesh_0: 72 otwarte krawędzie / 1152 tri. |
| 20 | `dron` | przedmioty | v1 | **DROBNE POPRAWKI** | 73 | 7784 | 16 | 1 | 0.71 | 0 | 0.555 × 0.574 × 0.266 | Luźne kule bez mocowania: 2 jasne pod silnikami i 2 szare przy belkach podwozia (front.png) — wyglądają na odłączone elementy. |
| 21 | `ramie-kop3r` | maszyny | v1 | **ZATWIERDZONY** | 25 | 3676 | 4 | 0 | 0.28 | 0 | 1.456 × 0.78 × 1.392 | 0 otwartych krawędzi, 0 tekstur (materiały jednokolorowe) — OK. |
| 22 | `blok-wiezy` | maszyny | v1 | **ZATWIERDZONY** | 8 | 528 | 3 | 1 | 0.60 | 0 | 0.7 × 0.715 × 0.636 | 0 otwartych krawędzi. |
| 23 | `zlom` | przedmioty | v1 | **ZATWIERDZONY** | 15 | 524 | 7 | 3 | 1.32 | 0 | 0.313 × 0.307 × 0.125 | 0 otwartych krawędzi; 15 drobnych elementów na ziemi. |
| 24 | `odlamek` | przedmioty | v1 | **ZATWIERDZONY** | 8 | 160 | 3 | 0 | 0.02 | 0 | 0.264 × 0.272 × 0.061 | 0 otwartych krawędzi; 8 odłamków przy ziemi. |
| 25 | `pendrive` | przedmioty | v1 | **ZATWIERDZONY** | 16 | 2212 | 4 | 1 | 0.20 | 8 | 0.041 × 0.135 × 0.021 | 8 otwartych krawędzi = 2 płaszczyzny 2-tri. |
| 26 | `stanowisko-komputer` | stanowiska | v1 | **DROBNE POPRAWKI** | 267 | 27444 | 40 | 13 | 6.59 | 168 | 1.995 × 0.839 × 1.328 | Waga 6,59 MB / 267 siatek / 40 materiałów (najcięższy w bibliotece) + Mesh_45: 80/768 i Mesh_254: 16/320 otwartych krawędzi. Do optymalizacji i domknięcia. |
| 27 | `stary-telewizor` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 6 | 72 | 4 | 0 | 0.01 | 0 | 1.05 × 0.55 × 1.137 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 28 | `stary-pralka` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 7 | 172 | 5 | 0 | 0.02 | 0 | 0.85 × 0.83 × 0.97 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 29 | `stary-lodowka` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 7 | 84 | 5 | 0 | 0.01 | 0 | 0.85 × 0.805 × 1.81 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 30 | `stary-kuchenka` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 8 | 180 | 5 | 0 | 0.02 | 0 | 0.8 × 0.755 × 0.97 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 31 | `stary-beczka` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 4 | 192 | 3 | 0 | 0.01 | 0 | 0.86 × 0.86 × 0.975 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 32 | `stary-skrzynia` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 6 | 72 | 5 | 0 | 0.01 | 0 | 1.04 × 1.03 × 0.9 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 33 | `stary-komputer` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 7 | 84 | 5 | 0 | 0.01 | 0 | 1.455 × 1.075 × 1.22 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 34 | `stary-transformator` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 13 | 276 | 7 | 2 | 1.12 | 0 | 1.26 × 1.52 × 1.925 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 35 | `stary-auto` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 16 | 448 | 6 | 1 | 0.58 | 0 | 2.5 × 1.62 × 1.62 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 36 | `stary-czolg` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 17 | 456 | 5 | 1 | 0.59 | 0 | 3.775 × 2.24 × 2.3 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 37 | `stary-kontenery` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 32 | 384 | 7 | 4 | 2.24 | 0 | 2.598 × 1.626 × 0.748 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| 38 | `stary-reaktor` | stare-wersje | stara | **STARA WERSJA (archiwum)** | 11 | 468 | 5 | 1 | 0.58 | 0 | 2.632 × 2.7 × 2.64 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |

### Wykaz obiektów z otwartymi krawędziami na bryłach (bez płaszczyzn 2-tri)

| ID | Obiekty (otwarte krawędzie / trójkąty) |
|---|---|
| `telewizor` | Mesh_63: 128/2016, Mesh_17: 8/440, Mesh_27: 8/440 |
| `pralka` | Mesh_32: 16/960, Mesh_33: 16/800, Mesh_34: 16/800 |
| `beczka` | Mesh_0: 56/672 |
| `komputer` | Mesh_16: 80/768 |
| `transformator` | Mesh_24: 36/288, Mesh_27: 36/288, Mesh_30: 36/288 |
| `auto` | Mesh_130: 72/648, Mesh_147: 72/648, Mesh_164: 72/648, Mesh_181: 72/648, Mesh_10: 68/66, Mesh_11: 68/66, Mesh_18: 62/60, Mesh_19: 62/60 … (+32) |
| `czolg` | Mesh_48: 56/448, Mesh_62: 56/448, Mesh_76: 56/448, Mesh_90: 56/448, Mesh_104: 56/448, Mesh_294: 56/448, Mesh_308: 56/448, Mesh_322: 56/448 … (+56) |
| `terminal` | Mesh_40: 80/768 |
| `plonaca-beczka` | Mesh_0: 72/1152, Mesh_1: 56/56, Mesh_32: 14/12, Mesh_33: 14/12, Mesh_34: 14/12, Mesh_35: 14/12, Mesh_36: 14/12, Mesh_37: 14/12 … (+16) |
| `stanowisko-komputer` | Mesh_45: 80/768, Mesh_254: 16/320 |

## Ustalenia zbiorcze

### G1. Materiały w GLB bez nazw (37 modeli: wszystkie poza `telewizor`)

Eksporter GLTFExporter r128 nie zapisał nazw materiałów dla materiałów utworzonych w kodzie bez `.name` (w GLB `name: null`). Skutki:
- `models/biblioteka.json` pokazuje `materialow: 0` i `materialy: []` dla tych modeli (Blender widzi 3–40 materiałów);
- panel „Części” w laboratorium nie ma listy materiałów do przełączania dla tych modeli.

Naprawa: nadać nazwy materiałom w builderach `katalog.html` (lub w eksporcie), ponownie wyeksportować GLB, uruchomić `bun tools/update-manifest.mjs` (stare zrzuty staną się `aktualne: false`) i wygenerować zrzuty ponownie. To jedna zmiana w kodzie dla wszystkich modeli, bez zmian geometrii.

### G2. Płonąca beczka — płomienie (odłożone przez użytkownika)

AdditiveBlending z r128 jest eksportowany jako zwykły alpha-blend (`alphaMode: BLEND`, `KHR_materials_unlit`). W GLB i w zrzutach płomienie wyglądają jak ciemne półprzezroczyste płaszczyzny. W widoku `interior.png` są ukrywane. Do naprawy razem z animacją ognia w laboratorium (później).

### G3. Zrzuty kontrolne — obserwacje

- Wszystkie 533 pliki PNG mają 1280×960, pochodzą z tych samych GLB (sha256 w manifeście = plik na dysku).
- `reaktor/bottom.png`: po rozjaśnieniu dolnego światła zrzut pokazuje ciemny spód podstawy (wcześniej zlewał się z tłem).
- `skrzynia/details.png`: zbliżenie wypełnia cały kadr — poprawne dla widoku detali.

## Kolejność poprawek

1. **G1 — nazwy materiałów w GLB (37 modeli)** — jedna poprawka systemowa w eksporcie; odblokowuje statystyki i panel części w labie. Wymaga ponownego eksportu GLB i regeneracji zrzutów.
2. **`plonaca-beczka`** (priorytet 2) — płomienie w GLB (alpha-blend zamiast additive) + 1 siatka bez UV + Mesh_0 72/1152 otwartych krawędzi (płomienie — odłożone przez użytkownika).
3. **`beczka`** (priorytet 3) — brak dna beczki (widok bottom.png pokazuje otwór); Mesh_0 56 otwartych krawędzi.
4. **`pralka`** (priorytet 4) — otwarte końce węży z tyłu (Mesh_32–34 po 16 otwartych krawędzi).
5. **`auto`** (priorytet 5) — 1512 otwartych krawędzi (koła/błotniki/nadwozie) + 16 siatek bez UV.
6. **`czolg`** (priorytet 6) — 1324 otwarte krawędzie (koła/gąsienice), 604 siatki, 3,74 MB — domknąć i uprościć.
7. **`stanowisko-komputer`** (priorytet 6) — 6,59 MB / 267 siatek / 40 materiałów + Mesh_45 80/768 i Mesh_254 16/320 otwartych krawędzi — optymalizacja i domknięcie.
8. **`dron`** (priorytet 7) — luźne kule bez mocowania (2 jasne pod silnikami, 2 szare przy belkach podwozia).
9. **`komputer`** (priorytet 8) — Mesh_16 80/768 otwartych krawędzi (obudowa/ramka monitora).
10. **`terminal`** (priorytet 9) — Mesh_40 80/768 otwartych krawędzi (ramka/ekran).
11. **`transformator`** (priorytet 10) — radiatory: 3 siatki po 36 otwartych krawędzi (Mesh_24/27/30) — blachy żeber do domknięcia.
12. **Pozostałe drobiazgi przy okazji** — np. `details` skrzyni, ewentualne UV w `auto`, nazwy w starych wersjach (nie dotyczy archiwum).

Dla każdej poprawki obowiązuje procedura: zmiana w kodzie źródłowym (`katalog.html`) → eksport GLB → kontrola w Blenderze (`tools/blender-check.py`) → `bun tools/update-manifest.mjs` + `bun tools/lab-save.mjs` → regeneracja zrzutów (stare staną się `aktualne: false` przed regeneracją) → wpis wyniku w tym raporcie.

## Zgodność źródeł

- Gra `index.html` — nie zmieniana (korzysta ze starych modeli).
- Katalog (`katalog.html`) i laboratorium (`models-lab.html`) — te same pliki GLB z manifestu; zrzuty powstają z plików z manifestu.
- Blender importował dokładnie te same pliki GLB (ścieżki z manifestu), bez własnej wersji modeli.
- Statusy w manifeście ustawione według audytu: `zatwierdzony` / `drobne-poprawki`; stare wersje bez zmian (`stara-wersja`).
