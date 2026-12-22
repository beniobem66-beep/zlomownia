# ZŁOMOWNIA — końcowy raport laboratorium 3D (Część 10)

Data: 2026-12-20. 

> **Notka 2026-12-22 (raport historyczny z 20.12.2026):** od tego czasu biblioteka ma 58 modeli (doszły opony widłowe, pralki Whirlpool i 10 propsów z mapy świata), 813 zrzutów kontrolnych, test laboratorium 58/58 OK, stare pliki są w `archiwum/`, a świat powstał w Blenderze (`swiat/zadanie.py`). Aktualny stan: `STAN-PRAC.md`.

Laboratorium: **https://beniobem66-beep.github.io/zlomownia/models-lab.html** (po wdrożeniu odśwież stronę: `Ctrl+F5`).

Raport opisuje stan po zamknięciu Części 5, 9H, 9D/K/L, 9I oraz po wykonaniu płomieni `plonaca-beczka` (materiał ognia + animacja w laboratorium). Źródła danych: `models/biblioteka.json` (manifest — jedyne źródło biblioteki), `audit/audyt-<id>.json`, `audit/glb-<id>.json`, `audit/test-labu.json`, `screenshots/<id>/*.png` (533 pliki), `AUDYT-WIZUALNY.md` §8.

## 1. Co potrafi laboratorium

- **Jeden stały adres** i jedna biblioteka: manifest `models/biblioteka.json` (38 modeli: 26 bieżących + 12 archiwalnych). Wyszukiwarka, kategorie, filtr statusu, sortowanie, miniatury, czytelne statusy.
- **Podgląd 3D z tego samego pliku GLB**, który jest gotowym modelem (i który ładuje gra): obrót 360°, zoom, przesuwanie, 7 widoków kamery (przód, tył, lewy, prawy, góra, dół, 3/4) + reset, auto-obrót.
- **Pivot**: środek geometryczny z bounding box (liczony dla każdego modelu po wczytaniu, wyświetlany w „Informacjach technicznych”, znacznik po przycisku **Pivot**). Wyjątków od środka bbox nie wprowadzano — żaden model nie ma odłączonych elementów tak daleko, by środek bbox wypadał poza bryłą.
- **Oświetlenie**: panel światła — pozycja X/Y/Z, odległość, intensywność, barwa, typ (kierunkowe / reflektor / punktowe), otoczenie, drugie światło, cienie, wskaźnik światła (gizmo), 9 gotowych ustawień + suwaki ręczne. Działa dla każdego modelu.
- **Części**: lista grup wg materiału z pola wyboru (ukrywanie / pokazywanie), przycisk „Pokaż wszystko”.
- **Tryby kontroli**: siatka (wireframe), normalne, linijka pivotu, podłoga, cienie.
- **Panel interakcji / animacji**: automatycznie otwiera się i przewija po wybraniu modelu; przyciski i suwaki działają na wczytanym GLB.
- **Galeria zdjęć kontrolnych** (14 widoków na model, `plonaca-beczka` 15 z wnętrzem), informacje techniczne (siatki, trójkąty, materiały, tekstury, wymiary, pivot, wnętrze, animacje, interakcje), linki do raportów.
- **Test automatyczny** `tools/test-labu.mjs`: 38/38 modeli OK, 0 błędów strony i sieci, brak wycieku pamięci GPU (po powtórnym wczytaniu ten sam model: 144 geometrie / 12 tekstur, bez przyrostu); `audit/test-labu.json`.

## 2. Tabela końcowa (Część 10)

Legenda: **GLB** = podgląd z aktualnego pliku GLB + zrzuty kontrolne; **pivot** = środek bounding box (✅ dla wszystkich); **oświetlenie** = panel światła (✅ dla wszystkich); **demo** = tryb demonstracyjny w laboratorium (nie jest funkcją gry).

| Model | Podgląd 3D | Prawidłowy pivot | Oświetlenie | Wnętrze | Interakcje | Status |
|---|---|---|---|---|---|---|
| `telewizor` | ✅ GLB AV-2, 14 zrzutów | ✅ środek bbox | ✅ panel | — brak wnętrza | ✅ demo: zasilanie WŁ/WY, 3 kanały (pasy, plansza, śnieg), jasność 10–160% | **ZATWIERDZONY** |
| `pralka` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak (otwieranie drzwi pominięte decyzją) | brak — konstrukcja nie wymaga | **DROBNE POPRAWKI** |
| `lodowka` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak (otwieranie drzwi pominięte decyzją) | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `kuchenka` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `beczka` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **DROBNE POPRAWKI** |
| `skrzynia` | ✅ GLB, 14 zrzutów | ✅ | ✅ | ✅ puste wnętrze widoczne po otwarciu wieka | ✅ demo: otwieranie / zamykanie łukowego wieka (`skrzynia_wieko`, do 100°), suwak uchylenia 0–100% | **DROBNE POPRAWKI** |
| `komputer` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | ✅ demo: zasilanie, ZŁOM OS 3.1 (6 zakładek), pendrive (komunikat + odczyt) | **DROBNE POPRAWKI** |
| `transformator` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **DROBNE POPRAWKI** |
| `auto` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **DROBNE POPRAWKI** |
| `czolg` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **DROBNE POPRAWKI** |
| `kontener-rdzawy` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `kontener-niebieski` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `kontener-zielony` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `kontener-zolty` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `reaktor` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `prasa` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | ✅ demo: cykl pracy START/STOP, ruchomy tłok `prasa_tlok` (skok 0,45 m), prędkość 30–150%, ekran prasy (status, licznik, nacisk) | **ZATWIERDZONY** |
| `wieza` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **DROBNE POPRAWKI** |
| `terminal` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | ✅ demo: zasilanie, ekrany ZŁOM OS: MENU / SKAN NOŚNIKA / LOG | **DROBNE POPRAWKI** |
| `plonaca-beczka` | ✅ GLB, 14 zrzutów + wnętrze | ✅ | ✅ | ✅ zrzut `interior.png` (popiół, żar, węgliki; płomienie i iskry ukrywane) | ✅ animacja demo: ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200% (12 płomieni, iskry, drgające światło) | **DROBNE POPRAWKI** |
| `dron` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | zaplanowane: śmigła — **niezrealizowane** (decyzja użytkownika: bez interakcji) | **DROBNE POPRAWKI** |
| `ramie-kop3r` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | zaplanowane: ruch ramienia — **niezrealizowane** (decyzja użytkownika: bez interakcji) | **DROBNE POPRAWKI** |
| `blok-wiezy` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `zlom` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **DROBNE POPRAWKI** |
| `odlamek` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | brak — konstrukcja nie wymaga | **ZATWIERDZONY** |
| `pendrive` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | ✅ demo: rozpad na cząstki Ƶ (płaszczyzny obcinające + 1400 punktów, ~5,2 s), powrót do stanu wyjściowego | **ZATWIERDZONY** |
| `stanowisko-komputer` | ✅ GLB, 14 zrzutów | ✅ | ✅ | — brak | ✅ demo: zasilanie, ZŁOM OS 4.2 (6 zakładek), pendrive / hub USB ×5 | **DROBNE POPRAWKI** |

Statusy: 12 × ZATWIERDZONY, 14 × DROBNE POPRAWKI (stan z audytu Części 2/4 i dziennika `AUDYT-WIZUALNY.md` §8; „DROBNE POPRAWKI” nie blokuje używania modelu — oznacza zalecenia wizualne z audytu).

## 3. Modele z funkcjami interaktywnymi — co można sprawdzić

Wszystkie panele w laboratorium są **demonstracją laboratoryjną** (oznaczone w panelu: „Tryb demonstracyjny w laboratorium”). Plik GLB jest ten sam, którego używa gra (dla 15 typów złomu — Część 9I), ale gra ma własną, prostszą logikę prasy/terminala i nie odtwarza tych animacji.

### `telewizor` (AV-2)
- Obejrzeć: obudowa CRT, ekran, kratka głośnika, antena; wszystkie 14 widoków.
- Testować: zasilanie WŁ/WY (ekran ciemnieje, poświata gaśnie), kanały 1–3 (pasy testowe, plansza, śnieg), jasność 10–160% (mapa emisyjna + poświata `AV2_emissive_glow`).
- Rzeczywiste / demo: funkcje ekranu to demo; sam model jest wzorcem jakości (ZATWIERDZONY).

### `komputer`, `stanowisko-komputer`
- Obejrzeć: monitor, obudowa, klawiatura, mysz; przy stanowisku także blat, narzędzia, hub USB ×5 z pendrive’ami, skrzynka i złom na półce, opona.
- Testować: zasilanie WŁ/WY; 6 zakładek ZŁOM OS (PRZEGLĄD, ZŁOM, OSIĄGNIĘCIA, NOŚNIKI, MAPA, FINANSE); podłączenie / odłączenie pendrive (komunikat i odczyt w NOŚNIKI); przy stanowisku wersja ZŁOM OS 4.2.
- Brakuje: otwierania obudowy komputera (wnętrze nie jest zaprojektowane w modelu).

### `terminal`
- Obejrzeć: monitor z cokołem, klawiatura, tabliczki.
- Testować: zasilanie, ekrany MENU / SKAN NOŚNIKA / LOG.

### `prasa`
- Obejrzeć: rama, siłownik, prowadnice, stół, ekran.
- Testować: START/STOP cyklu, pełny cykl (docisk – przytrzymanie – powrót), prędkość 30–150%, ekran (GOTOWA / CYKL PRACY, licznik, położenie tłoka, nacisk). Tłok jest osobnym węzłem `prasa_tlok` w GLB.
- Brakuje: testowania zgniatania przedmiotu (prasa nie ma modelu wkładanego złomu).

### `skrzynia`
- Obejrzeć: deski, okucia, zawiasy, łukowe wieko (wycinek walca na całą szerokość — poprawione, nie owalne).
- Testować: otwórz / zamknij wieko (węzeł `skrzynia_wieko`, obrót wokół zawiasów z tyłu do 100°), suwak uchylenia 0–100%. Puste wnętrze widać po otwarciu.

### `pendrive`
- Obejrzeć: obudowa, złącze USB, nadruk Ƶ.
- Testować: rozpad na cząstki Ƶ (cięcie siatki od obu końców do środka ~5,2 s + cząstki), automatyczny powrót do stanu wyjściowego.
- Brakuje: podpięcia w modelu `komputer`/`stanowisko-komputer` (tam jest tylko przełącznik „pendrive podłączony”).

### `plonaca-beczka` (nowe — koniec projektu)
- Obejrzeć: beczkowata, przerdzewiała, okopcona beczka z obręczami, otworami wentylacyjnymi, żarem i węglikami; 12 języków płomieni; iskry; wnętrze (zrzut `interior.png`, w trybie wnętrza płomienie i iskry są ukrywane).
- Testować: ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200%. Animacja kołysze językami (skala, obrót, przesunięcie, przezroczystość), drga światłem punktowym z GLB i iskrami.
- Co zmieniono w modelu: płomienie były `MeshBasicMaterial` z blendingiem addytywnym (w GLB: 14 unlit, ciemne płaszczyzny, brak UV, 16 obrazów). Teraz: materiał PBR **`plonaca_flame`** z mapą emisji i teksturą z kanałem alfa (jedna wspólna tekstura dla wszystkich języków), żar jako PBR **`plonaca_emberHot` / `plonaca_emberCore`** z emisją; nazwy materiałów nadane jawnie.
- Wynik pomiarów (po eksporcie, `audit/audyt-plonaca-beczka.json`, `audit/glb-plonaca-beczka.json`): 45 obiektów, 5248 trójkątów, 20 materiałów (0 bez nazwy), **5 obrazów w GLB** (było 16), **0 unlit** (było 14), 13 BLEND (12 płomieni z teksturą alfa + punkty iskier), 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych, 2,09 MB (było 2,39 MB). Otwarte krawędzie: 324 — wierzch beczki (Mesh_0 36/1188, celowy — zakryty kołnierzem i podszewką), płomienie-dekale (12 × 14) i żar (12) — celowe; 1 siatka bez UV (iskry — punkty).
- Zrzuty kontrolne: 15 plików odświeżone (aktualne, zgodne z nowym sha256).
- Brakuje: iskry nie zmieniają położenia (tylko drganie jasności) — w grze ogień ma własną logikę.

## 4. Modele bez funkcji interaktywnych

Konstrukcja nie wymaga interakcji (brak ruchomych części, pokryw, ekranów, mechanizmów): `pralka`, `lodowka`, `kuchenka`, `beczka`, `transformator`, `auto`, `czolg`, `kontener-rdzawy`, `kontener-niebieski`, `kontener-zielony`, `kontener-zolty`, `reaktor`, `wieza`, `blok-wiezy`, `zlom`, `odlamek`.

Modele z listą zaplanowaną w manifeście, ale **bez interakcji w labie** (decyzja użytkownika: modele interaktywne to tylko `komputer`, `terminal`, `stanowisko-komputer`, `prasa`, `skrzynia`, `pendrive`, a od końca projektu także animacja ognia `plonaca-beczka`): `dron` (śmigła), `ramie-kop3r` (ruch ramienia). Laboratorium pokazuje je jako „Zaplanowane funkcje (jeszcze nie zaimplementowane)” — bez atrap.

Pominięte decyzją użytkownika: otwieranie pralki i lodówki (Część 9G), widok rozłożony, ukrywanie pojedynczych części poza panelem Części.

## 5. Modele archiwalne (12)

`stary-telewizor`, `stary-pralka`, `stary-lodowka`, `stary-kuchenka`, `stary-beczka`, `stary-skrzynia`, `stary-komputer`, `stary-transformator`, `stary-auto`, `stary-czolg`, `stary-kontenery`, `stary-reaktor` — podgląd 3D i zrzuty w laboratorium dostępne, status **STARA WERSJA**; bez interakcji (archiwum `models/stare/`).

## 6. Czego jeszcze brakuje (ograniczenia)

- **Weryfikacja wizualna**: nie każdy z 533 zrzutów został obejrzany; przy pracach oglądano `front-45` modeli i wybrane widoki. Modele po zmianach Części 5 nie zostały wizualnie zatwierdzone przez użytkownika (statusy „DROBNE POPRAWKI” pochodzą z audytu).
- **Różne oświetlenia w zrzutach**: zrzuty kontrolne są w jednym, neutralnym oświetleniu; warianty światła można sprawdzić ręcznie w panelu oświetlenia (nie ma osobnych zrzutów na każdy model).
- **Widok wnętrza od środka**: tylko `plonaca-beczka` ma zrzut `interior.png`; skrzynia pokazuje wnętrze po otwarciu wieka (z zewnątrz).
- **Gra**: bazowe modele prasy i terminala w grze są nadal proceduralne (lab ma nowe `prasa` i `terminal`); po podłączeniu 15 GLB (Część 9I) scena startowa ma 2821 siatek (~750 wywołań rysowania, ~205 tys. trójkątów) — ewentualna optymalizacja (głównie telewizor: 141 siatek) jest opcjonalna.
- **Interakcje w grze**: panele w labie są demonstracją; gra nie odtwarza ZŁOM OS, animacji tłoka, ognia ani rozpadu pendrive’a.
- **Eksport GLB a blending**: Three.js r128 zapisuje blending addytywny jako zwykły alpha-blend — dlatego poświaty i płomienie są robione jako materiały PBR z emisją i teksturą alfa (dotyczy `auto`, `plonaca-beczka`, ekranów).

## 7. Publiczny link

**Laboratorium 3D: https://beniobem66-beep.github.io/zlomownia/models-lab.html**

Skróty: `models-lab.html#id=plonaca-beczka`, `#id=telewizor-av2`, `#id=prasa` itd. Strony raportów: `audyt-wizualny.html`, `audyt-czesc2.html`, `inwentaryzacja.html`, `raport-koncowy.html`.
