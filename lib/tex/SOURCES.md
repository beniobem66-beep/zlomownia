# Tekstury w `lib/tex/` — źródła i licencje

Wszystkie pliki `.jpg` w tym katalogu pochodzą z biblioteki **Poly Haven** (https://polyhaven.com)
i są udostępnione na licencji **CC0 1.0 Universal (domena publiczna / „no rights reserved”)**.

Potwierdzenie licencji: https://polyhaven.com/license
> „Our assets are all licensed as CC0, which is effectively Public Domain (…) You can use our assets for any purpose, including commercial work.”

CC0 nie wymaga podawania autora, ale źródła są tu spisane dla porządku.
Pobrano 20.12.2026 — pliki Diffuse, 1K, JPG. Pliki nie były modyfikowane na dysku;
przyciemnienie, zabarwienie, obrót i drobne detale (rdza, rysy, okopcenie) są nakładane
dopiero w kodzie (`photoTex(...)` w `katalog.html`, funkcje `*Tex`).
W razie błędu wczytywania zdjęcia `photoTex` rysuje zapas: kolor + ziarno + smugi
(`fallbackSurface`), a nie płaskie szare tło.

| Plik | Zasób Poly Haven | Autorzy | Strona źródła | Licencja | Gdzie użyty |
|---|---|---|---|---|---|
| `tank-camo.jpg` | Green Metal Rust (`green_metal_rust`) | Rob Tuytel | https://polyhaven.com/a/green_metal_rust | CC0 | kamuflaż czołgu (`camoSTex`, `camoTex`) |
| `barrel-steel.jpg` | Rusty Metal 02 (`rusty_metal_02`) | Rob Tuytel | https://polyhaven.com/a/rusty_metal_02 | CC0 | płonąca beczka (`fireBarrelTex`) |
| `desk-wood.jpg` | Wood Table 001 (`wood_table_001`) | Dimitrios Savva, Rico Cilliers | https://polyhaven.com/a/wood_table_001 | CC0 | blat stanowiska (`deskTopSTex`) |
| `painted-metal.jpg` | Painted Metal Shutter (`painted_metal_shutter`) | Dario Barresi, Rico Cilliers, Charlotte Baglioni | https://polyhaven.com/a/painted_metal_shutter | CC0 | żółto-czarne pasy (`hazardTex`) |
| `metal-plate.jpg` | Metal Plate 02 (`metal_plate_02`) | Rob Tuytel | https://polyhaven.com/a/metal_plate_02 | CC0 | stal (`steelTex`), kratka głośnika (`grilleTex`), panele stanowiska |
| `rust-metal.jpg` | Rusty Metal 04 (`rusty_metal_04`) | Amal Kumar | https://polyhaven.com/a/rusty_metal_04 | CC0 | rdza (`rustTex` — kontenery, transformator, terminal), `carRustTex`, bloki złomu (`baleTex`) |
| `plastic-worn.jpg` | Weathered PVC Tank (`weathered_pvc_tank`) | Amal Kumar | https://polyhaven.com/a/weathered_pvc_tank | CC0 | lakier auta (`carPaintSTex`, rozmyty), żółty lakier maszyn (`machineYellowTex`), skrzynka z narzędziami (`M7.toolRed`), obudowy plastikowe komputerów, pralek, lodówek itd. (`plasticTex`) |
| `wood-planks.jpg` | Brown Planks 09 (`brown_planks_09`) | Rob Tuytel | https://polyhaven.com/a/brown_planks_09 | CC0 | drewno (`woodTex`, `plankTex`) |
| `fabric-canvas.jpg` | Hessian 230 (`hessian_230`) | colormass, Rico Cilliers | https://polyhaven.com/a/hessian_230 | CC0 | szmata pod hubem (`M7.fabric`) |
| `rubber.jpg` | Rubberized Track (`rubberized_track`) | Charlotte Baglioni | https://polyhaven.com/a/rubberized_track | CC0 | opony (`tireTex`) |

## Tekstury rysowane w kodzie (bez plików)

Zostają tylko tekstury, które nie są powierzchniami fotograficznymi:
ekrany systemów (ZŁOM OS, prasa, terminal, ZŁOM-DOS), tablice rejestracyjne, znak waluty Ƶ,
numer taktyczny czołgu, tabliczki, etykiety, klawiatura, cyfry pralki, bęben pralki
(szyba), ogień i iskry, ziarna/znaki. Nie zależą od plików zewnętrznych.

## Tekstury świata `swiat-*.jpg` (21.12.2026)

Przetworzone pochodne plików Poly Haven (CC0, tabela wyżej) dla 10 modeli z mapy świata
(`swiat/zadanie.py`): zmniejszone do 512 × 512 px, przyciemnione/zabarwione/nasączone
(filtr jasność/kontrast/nasycenie + mnożnik koloru). Oryginały w tym katalogu bez zmian.

| Plik | Źródło | Przetworzenie | Gdzie użyty |
|---|---|---|---|
| `swiat-drewno-jasne.jpg` | `wood-planks.jpg` | jasność 0,92, kontrast 1,05, nasycenie 0,85, ciepły odcień | paleta, tarcze i rdzeń szpuli |
| `swiat-drewno-ciemne.jpg` | `desk-wood.jpg` | jasność 1,15 | rdzeń szpuli |
| `swiat-drewno-stare.jpg` | `desk-wood.jpg` | nasycenie 0,35, kontrast 1,15, szary odcień | stare ogrodzenie |
| `swiat-kora.jpg` | `desk-wood.jpg` | jasność 1,45, nasycenie 0,7, ciepły odcień | krzak |
| `swiat-guma.jpg` | `rubber.jpg` | szarość, jasność 0,42, kontrast 1,2 | opony, kabel szpuli, opona w hałdzie |
| `swiat-rdza.jpg` | `rust-metal.jpg` | jasność 0,82, kontrast 1,08 | blachy w hałdzie |
| `swiat-rdza-ciemna.jpg` | `rust-metal.jpg` | jasność 0,55, nasycenie 0,65 | hałda (wariant rdzawy) |
| `swiat-stal.jpg` | `metal-plate.jpg` | jasność 1,45, nasycenie 0,45 | stal: felgi, śruby, maszt, uchwyty, gwoździe |
| `swiat-plama.jpg` | `metal-plate.jpg` | jasność 1,5, nasycenie 0,25, kontrast 0,9 | blachy w hałdzie |
| `swiat-beton.jpg` | `barrel-steel.jpg` | szarość 0,12, jasność 0,85 | bariera, stopa masztu |
| `swiat-ziemia.jpg` | `barrel-steel.jpg` | nasycenie 0,10, jasność 0,62, brązowy odcień | hałda (ziemia/żwir) |
| `swiat-farba-zolta.jpg` | `plastic-worn.jpg` | szarość 0,15, żółty odcień | słupek |
| `swiat-lampa.jpg` | `plastic-worn.jpg` | jasność 0,95, kontrast 0,85, ciepły odcień | panel światła lampy (z emisją) |
| `swiat-ciemny.jpg` | `painted-metal.jpg` | szarość 0,2, jasność 0,38 | oprawa i skrzynka lampy, czarny pas słupka |
