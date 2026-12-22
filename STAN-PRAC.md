# STAN PRAC — ZŁOMOWNIA — przekaźnik dla nowego czatu (aktualizacja 2026-12-22)

Repo: `G:\Lokalne Ai` (GitHub Pages: https://beniobem66-beep.github.io/zlomownia/).

## NAJPIERW PRZECZYTAJ — stan na 22.12.2026 (nie rób drugi raz tego, co zrobione)
- **Biblioteka: 69 modeli w `models/biblioteka.json`** = 46 bieżących GLB w `models/` + **11 testowych modeli Poly Haven (`ph-*`, kategoria „poprawione tekstury (test)”)** + 12 starych (`stary-*`, `archiwum/modele/junk-*.glb`). Statusy: **22 ZATWIERDZONY, 14 DROBNE POPRAWKI, 21 OCZEKUJE NA AUDYT** (10 propsów z mapy: `opona`, `stos-opon`, `paleta`, `lampa`, `slupek`, `bariera`, `szpula`, `krzak`, `halda`, `plot-stary` + 11 testowych `ph-*`), 12 STARA WERSJA. Brakujących plików w manifeście: 0.
- **Kategorie w labie (22.12.2026)**: `elektronika`, `AGD`, `pojazdy`, `kontenery`, `maszyny`, `przedmioty`, `stanowiska`, **`poprawione-tekstury` → „poprawione tekstury (test)”**, na końcu **`stare-wersje` → „stare wersje”**; czytelne nazwy w `models/biblioteka.json` (`kategorieNazwy`), lab pokazuje je na liście i w filtrze.
- **Zrzuty kontrolne: 967 PNG w `screenshots/` (69 katalogów), wszystkie aktualne** (zgodne z sha256 GLB). Miniatury: 69 (`models/mini/`).
- **Test laboratorium `tools/test-labu.mjs`: 69/69 OK, 0 błędów, 0 wycieku pamięci** (`audit/test-labu.json`, 2026-12-22 07:39).
- **Gra `index.html`** ładuje 15 GLB (`GAME_MODELS`: telewizor-av2, pralka, lodowka, kuchenka, beczka, skrzynia, komputer, transformator, auto, czolg, 4 kontenery, reaktor) — Część 9I zrobiona. Logika `JUNK_DEFS` bez zmian, awaryjny powrót do modelu proceduralnego.
- **`katalog.html`**: 36 modeli w `SETS.nowe` (26 pierwotnych + `opona-widlowa`, 4 `opona-widlowa-zlom-*`, `pralka-whirlpool`, 4 `pralka-whirlpool-zlom-*`). 10 propsów z mapy ma źródło w `swiat/zadanie.py` (nie w `katalog.html`).
- **Teren, pogoda i roślinność w świecie (22.12.2026, nowe)**: w `swiat/zadanie.py` dodano zmieniający się z czasem (klatki 1–200) teren: klatka 1 — deszcz (650 kresek), 16 kałuż, szare niebo, ciemna mokra ziemia, nagie krzaki, małe drzewka; potem deszcz znika (do ~klatki 46), chmury się rozwiewają, kałuże wysychają, ziemia zielenieje, wyrasta trawa (38 grup, ~3700 kępek, falami od bazy na zewnątrz), krzaki dostają zielone liście (`Krzak_liscie`), 52 drzewa rosną (`Drzewo_*`), niebo zmienia się na błękitne, słońce świeci mocniej i cieplej, pojawia się tarcza słońca. Przebudowa bez okna: `OK`, kolizje 0. Zrzuty podglądowe: `swiat/podglady-terenu/` (klatki 1, 110, 200 — baza, strefa 1, mapa).
- **Świat w Blenderze (`swiat/zadanie.py`)**: system unikania kolizji zrobiony (22.12.2026); ostatnia przebudowa bez okna: `OK`, `kolizje: 0`.
- **Porządek w plikach**: stare pliki (asteroid-miner, TV, stare zrzuty, stare modele, komunikat) są w `archiwum/` (commit `03b6e27`). `models/` ma tylko modele bieżące; `models/stare/` już nie istnieje.
- **Czego NIE robić**: nie ruszać telewizora AV-2 (wzorzec), nie robić Części 9G (otwieranie pralki/lodówki — pominięte), nie dodawać interakcji do `dron`/`ramie-kop3r`, nie podłączać nic do `index.html` bez „pracuj”, nie używać starych ścieżek (`models/stare/`, `asteroid-miner.html` w katalogu głównym, `tv-3d.html` w katalogu głównym), **nie commitować `swiat/render_test.py`** (zmieniony przez drugi czat, niezacommitowany).
- **Otwarte / do decyzji**: ocena wizualna i statusy 10 propsów z mapy (obecnie OCZEKUJE NA AUDYT), 14 modeli ze statusem DROBNE POPRAWKI (zalecenia w `AUDYT-WIZUALNY.md`), `PLAN.md` i `WIZJA-SWIATA.md` to pomysły (bez „pracuj” nie realizować). **Świat w Blenderze ma listę zmian od użytkownika (22.12.2026) — patrz „Świat w Blenderze — przegląd i zmiany do zrobienia” poniżej; nie zrobione.**

Historia zamkniętych części: **Część 5 — ZAMKNIĘTA (2026-12-20)**. **Część 9H — ZAMKNIĘTA (2026-12-20)**: modele interaktywne to tylko `komputer`, `terminal`, `stanowisko-komputer`, `prasa`, `skrzynia`, `pendrive` — żadnych więcej (dron i ramię bez interakcji). **Część 9G — pominięta decyzją użytkownika** (bez otwierania pralki ani lodówki). Zrobione 9D (miniatury), 9K (pamięć GPU), 9L (test 38/38), 9I (modele w grze). **Projekt zamknięty (2026-12-20)**: płomienie `plonaca-beczka` (materiał PBR + animacja w labie) i **Część 10 — raport końcowy** (`RAPORT-KONCOWY.md`, `raport-koncowy.html`).
Zasady: **telewizora nie ruszać**, **G1 (nazwy materiałów) na sam koniec**, po każdej zmianie uzupełniać `AUDYT-WIZUALNY.md` (sekcja 8 — dziennik), potem generować strony HTML i dopiero na końcu zrzuty kontrolne.

## Porządek w plikach (22.12.2026)
- Powstał katalog `archiwum/` na pliki spoza gry (opis: `archiwum/README.md`): `asteroid-miner.html` (prototyp, osobny od gry), `modele/` (stare `junk-*.glb`, `telewizor-av1.glb`, `auto-v1-zapasowy.glb`), `tv/` (`tv-3d.html`, `tv-zrzuty.html`, zrzuty `tv-v4-*.png`, `tv-v5-*.png`), `katalog-zrzuty/` (`katalog-*.png`, `arkusz-nowe-v10.png`), `KOMUNIKAT-DO-DRUGIEGO-CZATU.md`. Ścieżki w `models/biblioteka.json` (`glb`, `zapasowy`) zaktualizowane; test laboratorium 58/58 OK. W `models/` zostały tylko modele bieżące i ich kopie zapasowe w archiwum; bieżące zrzuty są w `screenshots/`, miniatury w `models/mini/`.
- `swiat/swiat.blend`, `swiat/swiat.blend1`, `swiat/log.txt`, `swiat/shading.txt` są w `.gitignore` (wyniki budowy, odtwarzalne z `swiat/zadanie.py`); usunięto starą kopię `swiat/swiat.blend1`. `dist/` (build Electrona, 269 MB) i `node_modules/` zostają lokalnie, są w `.gitignore`.

## Gdzie patrzeć
- `AUDYT-WIZUALNY.md` — audyt wizualny (dwa statusy, zalecenia, sekcja 8 = dziennik zmian).
- `AUDYT-CZESC2.md` — audyt techniczny A–E; `INWENTARYZACJA.md` — inwentaryzacja (dokumenty historyczne z 20–21.12.2026, na górze mają notkę o aktualnym stanie).
- `models/biblioteka.json` — manifest 58 modeli (statystyki, sha256, zrzuty).
- `swiat/zadanie.py` — mapa świata w Blenderze; `swiat/POPRAWKI.md` — notatki do modeli świata (auto zrobione).
- `audit/audyt-<id>.json`, `audit/glb-<id>.json`, `audit/grupy-<id>.json` — pomiary.

## Narzędzia
- Eksport GLB: otwórz `http://127.0.0.1:8139/katalog.html?set=nowe` (serwer: prosty Bun serwer statyczny z POST `/__glb/<nazwa>` zapisującym do `models/`), w konsoli: wczytaj `lib/GLTFExporter.js` r128 (unpkg), zbuduj `new THREE.Group()`, wywołaj builder (np. `buildKomputerS(g)`, `buildDronR(g)`, `buildCzolgS(g)`), `ex.parse(g, cb, {binary:true,onlyVisible:false})`, wyślij `fetch('/__glb/plik.glb',{method:'POST',body:buf})`. Uwaga: `ex.parse(input, onDone, options)` — tylko 3 argumenty.
- Pomiar: `"/g/blender/blender.exe" --background --factory-startup --python tools/blender-audyt.py -- models/<plik>.glb audit/audyt-<id>.json`.
- Eksport hurtowy (zalecany): `bun tools/export-glb.mjs [id ...]` — headless Edge + CDP, wszystkie modele w jednej sesji; nazwy materiałów nadaje `nazwijMaterialy()` w `katalog.html`, scalanie — `mergeByMaterial()`.
- Po eksporcie: `bun tools/update-manifest.mjs`, `bun tools/raport-audytu.mjs`, `bun tools/md-do-html.mjs`; `bun tools/glb-audyt.mjs [id ...]` odświeża `audit/glb-<id>.json`.
- Zrzuty kontrolne: `bun tools/lab-save.mjs` (8138, w tle) + `bun tools/lab-zrzuty.mjs [id ...]` (headless Edge; bez argumentów = tylko nieaktualne). Stan: 813 plików, 58 modeli, wszystkie aktualne.
- Budżet: `"$FREEBUFF_BUN"` to Bun.

## Zrobione (historia 20.12.2026 — szczegóły w `AUDYT-WIZUALNY.md` §8)
- `stanowisko-komputer`: tekstury (TXM), scalenie siatek wg materiału (267 → 36), grupy luźne 4 → 0 (1 grupa), 5,93 MB.
- `dron`: tekstury, diody/soczewka PBR, scalenie (14 siatek), grupy luźne 3 → 0 (1 grupa), 0 otwartych krawędzi.
- `czolg`: tekstury, scalenie (604 → 14 siatek), grupy luźne 38 → 0 (1 grupa), z-fighting 0.
- `komputer`: mysz osadzona (grupy luźne 1 → 0).
- Wspólna biblioteka tekstur `TXM` + `tmat()` (stal, farba, rdza, guma, drewno, tkanina, kamuflaż) dla M/M2/M3/M4/M5/M6/M7/TEXMAT — tekstury w pozostałych modelach (P2–P3) i mniej obrazów w GLB.
- `wieza`: 4 bloki z teksturami zamiast płaskich kolorów.
- **G1 zrobione**: `nazwijMaterialy()` + ponowny eksport 25 modeli (telewizor nietknięty); `bez nazwy` 0.
- `auto`: scalenie wg materiału (35 siatek), tablice i poświata osadzone, **16 grup dekoracyjnych połączonych z bryłą** (decyzja: łączyć) → 1 grupa, 0 luźnych.
- `beczka`: dno, wieko i etykieta domknięte (otwarte 78 → 6).
- `transformator`: izolatory ceramiczne domknięte (otwarte 108 → 0).
- `czolg`: otwory felg i obręcze opon domknięte (otwarte 1324 → 64: końce haków/koszyka reflektora i tablica).
- `plonaca-beczka`: dno beczki i podszewka domknięte; płomienie **nie ruszane** (odłożone); wspólne materiały biblioteki, G1.
- **Zrzuty kontrolne**: wygenerowano od nowa całą bibliotekę (wtedy 533 pliki, 38 modeli) przez `tools/lab-zrzuty.mjs` + `tools/lab-save.mjs`; wszystkie zgodne z GLB (sha256). Teraz 813 plików, 58 modeli.
- **Część 9H (interakcje w labie, 2026-12-20)**: `komputer` (ZŁOM OS 3.1, zakładki, pendrive), `terminal` (ZŁOM OS MENU/SKAN/LOG), `stanowisko-komputer` (ZŁOM OS 4.2, pendrive/hub), `prasa` (tłok `prasa_tlok`, start/stop, prędkość, ekran), `skrzynia` (uchylne **łukowe** wieko `skrzynia_wieko`, puste wnętrze), `pendrive` (rozpad na cząstki Ƶ). Sekcja Interakcje automatycznie się otwiera i przewija po wyborze modelu.
- **Część 9D/K/L (2026-12-20)**: miniatury biblioteki odświeżone z aktualnych zrzutów (`tools/mini-odswiez.mjs`, 26 modeli); `window.__lab.memory`; `tools/test-labu.mjs` — 38/38 modeli OK (teraz 58/58), 0 błędów, brak wycieku pamięci (po powtórce 144/12); wynik `audit/test-labu.json`.
- **Część 9I (modele w grze, 2026-12-20)**: `index.html` ładuje `lib/GLTFLoader.js` i 15 GLB z `models/` (12 typów złomu + 4 warianty kontenera); wszystkie 65 obiektów złomu w 4 strefach zbudowane z nowych modeli, logika `JUNK_DEFS` bez zmian, awaryjny powrót do modelu proceduralnego przy błędzie wczytania. Test headless: 65/65 obiektów z GLB, 15/15 plików wczytanych, 0 błędów, rozbicie skrzyni daje odpady; 2821 siatek, ~750 wywołań rysowania, ~205 tys. trójkątów w widoku startowym.
- **Płomienie `plonaca-beczka` (2026-12-20, koniec projektu)**: płomienie jako PBR `plonaca_flame` (emisja + tekstura z kanałem alfa, jedna wspólna tekstura), żar jako PBR `plonaca_emberHot`/`plonaca_emberCore`; GLB 0 unlit (było 14), 5 obrazów (było 16), 2,09 MB (było 2,39 MB), 0 niespójnych zwrotów, 0 grup luźnych; laboratorium: animacja ognia (ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200%; 12 płomieni, iskry, drgające światło) — sprawdzona headless, 0 błędów; zrzuty `plonaca-beczka` (15) odświeżone.
- **Część 10 — końcowy raport laboratorium (2026-12-20)**: `RAPORT-KONCOWY.md` + `raport-koncowy.html` (tabela końcowa 26 modeli, opis interakcji demo vs gra, modele bez interakcji, archiwum, ograniczenia, publiczny link); linki w labie („📄 Raporty”) i w nawigacji stron.

## Świat w Blenderze (21.12.2026 — nowy kierunek)
- `swiat/zadanie.py` buduje mapę w otwartym Blenderze (watcher `swiat/sterowanie.py` wykonuje plik po zmianie), wynik zapisany w `swiat/swiat.blend`. Można chodzić: Shift+` (Walk Navigation).
- Mapa: baza r 45 (Punkt obsługi + wiata pieca od startu; Warsztat/Garaż/Magazyn zamknięte deskami, animacja otwierania bram na klatkach 40/100/160), pierścienie stref 45–70 / 70–95 / 95–120 / 120–150, ogrodzenia z odcinków (nie pierścieni — pierścienie dawały pręgi w podglądzie), dekoracje bazy (5 lamp, 4 słupki, 2 bariery, palety, skrzynie, szpule, beczki z naszych GLB, stosy opon).
- Strefa 1 (Płytkie złomowisko): nasze modele GLB — 4 auto-v1, 9 pralka-v1, 6 lodowka-v1, 10 telewizor-av2, 4 kuchenka-v1, 4 komputer-v1, 1 transformator-v1, skrzynia-v1, 4 plonaca-beczka-v1 + 10 beczka-v1, 2 stosy kontenerów (na sobie), do tego hałdy, opony, palety, blachy, krzaki, stare ogrodzenia (część leży, część na hałdach). Mapa ma 6048 obiektów.
- `swiat/POPRAWKI.md` — lista poprawek auta (do zrobienia w `katalog.html`, `buildAutoS`).
- Nowe modele z mapy dodane do laboratorium (21.12.2026): opona, stos-opon, paleta, lampa, slupek, bariera, szpula, krzak, halda, plot-stary (status OCZEKUJE NA AUDYT; zrzuty, pomiary, manifest, raporty).
- Propsy z mapy — rundka 2 (21.12.2026): wszystkie 10 zaokrąglone i wygładzone (gładkie cieniowanie, bevel, obroty profili, wygięte gałęzie); krzak przerobiony — 9 gałęzi z pnia + gałęzie boczne, wszystko w jednej siatce. Świat po przebudowie: 15 282 obiekty (`swiat/log.txt`); standard laboratorium przeszło 48/48 modeli (test-labu 0 błędów).
- **Opony widłowe — 4 wersje „ze złomu” (21.12.2026)**: builder `buildOponaZ(g, opt)` z opcjami zużycia (spłaszczenie/pusty balon, błoto, pył, wyblaknięcie, pęknięcie, starte klocki, brak klocków, gwóźdź, rdzawa felga); modele `opona-widlowa-zlom-1` (przebita — gwóźdź, płaska), `-2` (pęknięta — nacięty bok, brak 4 klocków), `-3` (starta — niskie klocki, wyblakła, rdzawa felga), `-4` (zardzewiała — mocno płaska, brak 6 klocków, rdza); `SETS.nowe[27..30]`, wpisy w `tools/export-glb.mjs` i manifeście (53 modele). Audyty: 0 otwartych krawędzi, 0 złych normalnych, 0 grup luźnych, min_z 0,0 mm; zrzuty 14/14 każde, miniatury, raporty (statusy ZATWIERDZONY).
- **Opona widłowa 200/50-10 — model z referencji zdjęciowej (21.12.2026, test)**: nowy model `opona-widlowa` w `katalog.html` (`buildOponaWidlowaS`, `SETS.nowe[26]`, wpis w `tools/export-glb.mjs`): opona pełna 200/50-10 na czarnej feldze 10" (profil gumy + tekstura boków z napisami ACHIEVER PLUS / 200/50-10 / QUICK, 40 klocków bieżnika, felga z tarczą i 5 otworami, piasta, zawór). GLB 2,46 MB, 4 siatki, 16 084 tri, 4 materiały z nazwami, 3 obrazy, 0 unlit/BLEND; audyt: 0 otwartych krawędzi, 0 złych normalnych, 0 zdublowanych trójkątów, 0 grup luźnych, min_z 0,2 mm; zrzuty 14/14, miniatura, manifest, raporty (status ZATWIERDZONY).
- **Pralka Whirlpool FreshCare 8 kg — model z referencji zdjęciowej (21.12.2026)**: nowy model `pralka-whirlpool` w `katalog.html` (`buildPralkaZ` / `buildPralkaWhirlpoolS`, `SETS.nowe[31]`, wpis w `tools/export-glb.mjs`; stary model `pralka` bez zmian): biały korpus 60 × 59 × 87 cm z zaokrąglonymi krawędziami i gęstą siatką, górny pas sterowania (logo Whirlpool, wnęka dozownika, etykiety programów wokół srebrnego pokrętła, czarny wyświetlacz 1:20, plakietki FreshCare+ i 6, napis „PRALKA PAROWA SILNIK INDUKCYJNY 8 kg”), okrągłe drzwi z jasnym pierścieniem, czarną oprawą, wybrzuszoną szybą z teksturą bębna i uchwytem, linia cokołu. GLB 2,00 MB, 7 siatek, 14 220 tri, 7 materiałów z nazwami, 5 obrazów, 0 unlit/BLEND; audyt: 0 otwartych krawędzi, 0 złych normalnych, 0 zdublowanych trójkątów, 0 grup luźnych, min_z 0,0 mm; zrzuty 14/14, miniatura, manifest, raporty (status ZATWIERDZONY).
- **Pralki Whirlpool — 4 wersje „ze złomu” (21.12.2026)**: ten sam builder `buildPralkaZ(g, opt)` z opcjami zużycia (brud/pożółknięcie/rdza/rysy, pęknięty panel, zbity wyświetlacz, wyrwane drzwi z otwartym bębnem, wgniecenia Gaussa na gęstej siatce, zgniecenie góry z przesunięciem i wybrzuszeniem); modele `pralka-whirlpool-zlom-1` (brudna), `-2` (wgnieciona), `-3` (zmiażdżona — 66 × 67 × 54 cm), `-4` (rozbita — bez drzwi); `SETS.nowe[32..35]`, manifest (58 modeli). Audyty: 0 otwartych krawędzi, 0 złych normalnych, 0 grup luźnych, min_z 0,0 mm; zrzuty 14/14 każde, miniatury, raporty (statusy ZATWIERDZONY).
- Propsy z mapy — tekstury (21.12.2026): 10 modeli ma tekstury 512 px z `lib/tex/swiat-*.jpg` (pochodne zdjęć CC0 Poly Haven, `lib/tex/SOURCES.md`): drewno, guma, rdza, stal, beton, żółta farba, kora, ziemia, ciemny metal; emisja na panelu lampy. UV automatyczne (pudełkowe i walcowe), 0 materiałów bez tekstury w GLB, 0 siatek bez UV; zrzuty, miniatury, raporty i test-labu 48/48 OK; świat przebudowany (15 282 obiekty).
- **Auto — przebudowa wizualna (21.12.2026)**: `katalog.html` → `buildAutoS` i nowe tekstury proceduralne `auto*Tex` + materiały `M7_*` (wyblakły lakier z mottlingiem/rdzą/odpryskami, szyby w uszczelkach z ramkami i chromowanymi listwami, pęknięta lewa tylna szyba, drzwi z realnymi szczelinami, koła z geometrycznym bieżnikiem i felgą z 10 otworami, światła w ramkach, zderzaki z odbojnikami, tablice, podwozie z wydechem i zawieszeniem, rdzawe nadkola, brak prawego lusterka i jednej wycieraczki, zgięta antena). Stary model: `models/auto-v1-zapasowy.glb` (`zapasowy` w manifeście). GLB 19,86 MB, 34 siatki, 87 803 tri, 34 materiały (0 bez nazwy), 29 obrazów, 0 unlit; audyt: 0 zdegenerowanych, 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 2 grupy luźne, otwarte 4701 (otwarte wstęgi szyb/uszczelek/listew), UV poza medianą w 12 siatkach (powtarzane tekstury); zrzuty 14/14, miniatura, manifest, `swiat/POPRAWKI.md`, `AUDYT-WIZUALNY.md` §8; bez zmian w `index.html`.
- **Auto w świecie (2026-12-21, wieczór)**: po podmianie modelu `auto-v1` przebudowano mapę w otwartym Blenderze (watcher `swiat/sterowanie.py`, `swiat/log.txt`: OK, 15 272 obiekty, `swiat/swiat.blend` 62,2 MB). Sprawdzone w pliku: 9 obiektów `Auto_*` (Auto_0–3, Auto_S2_0–2, Auto_S3_0–1), każdy z 34 siatkami i nowymi materiałami `M7_*` (`M7_undercoat`, `M7_tire`, `M7_carPaint`).
- **Świat — unikanie kolizji przy rozmieszczaniu (22.12.2026)**: w `swiat/zadanie.py` system zajmowania miejsca (`_ZAJETE`, `_wymiary` — promienie i wysokości modeli, `_styk` — sprawdzanie okręgów z marginesem 0,22 m i przedziałów Z, `zajmij` — spiralne przesuwanie kandydata). Korzystają z niego `wstaw_model`, `paleta`, `stos_opon`, `szpula`, `stos_kontenerow`; miejsca stosów `Kontenery_A`/`Kontenery_B` w strefie 1 są rezerwowane przed losowaniem strefy (`stos_kontenerow` pomija własną rezerwację przez `pomij`). W logu świata jest licznik `kolizje`. Wynik przebudowy (Blender bez okna): `OK`, 15 272 obiekty, `kolizje: 0`; niezależne sprawdzenie bbox w `swiat/swiat.blend`: 0 kolizji (wcześniej m.in. pralka w kontenerze, auto w beczce i lodówce).

## Świat w Blenderze — przegląd i zmiany do zrobienia (22.12.2026)
- **Przegląd (22.12.2026)**: otwarto `swiat/swiat.blend` w Blenderze 5.3.1 (bez okna) i obejrzano 12 zrzutów podglądowych: cała mapa (z boku, z góry), baza (2 widoki), strefy 1–4 (po 2 widoki). Zrzuty były tylko tymczasowe (katalog tymczasowy systemu), nie ma ich w repo. Uwagi z oględzin: układ i porządek dobre (baza w środku, 4 pierścienie, ogrodzenia między strefami, 0 kolizji); **środek bazy to pusty płaski plac 38 m** (budynki tylko na obrzeżu: magazyn, warsztat, garaż, wiata pieca, punkt obsługi); **strefy rzadkie** — dużo pustej ziemi, przedmioty leżą pojedynczo i równo rozrzucone (obiekty z nazwami: S1 585, S2 865, S3 673, S4 945); **strefy mało się różnią** (S1 i S2 podobne; S3 wojskowa ma czołgi i wieże, ale z dalsza prawie ich nie widać, brak bunkrów/posterunków); **ogrodzenia stref** to wysokie, jasne pasy dookoła pierścieni (z góry jak grube białe ściany).
- **Polecenia użytkownika (22.12.2026, do zrobienia w `swiat/zadanie.py` — NIE zrobione)**:
  1. **Lampy muszą dawać światło** — teraz lampy tylko wyglądają (brak świateł w scenie).
  2. **Więcej szczegółów do wszystkich bloków (budynków)** — mają być bardziej realistyczne.
  3. **Domy/budynki: ubytki** — uszkodzenia ścian, brakujące fragmenty, ślady zniszczenia.
  4. **Więcej poligonów w większości bloków** — zaokrąglenia mają być naprawdę zaokrąglone (teraz kanciaste).
  5. **Hałdy złomu wyglądają jak piach ze śmieciami, a nie jak kupki złomu** — przerobić na bardziej złomowe (widoczne elementy złomu, nie gładkie bryły).
  6. Z przeglądu (do decyzji): zapełnić środek bazy, zagęścić strefy 2–3, układać przedmioty w skupiska, dodać strefie 3 bunkry/posterunki/bariery, zmniejszyć lub obniżyć ogrodzenia między strefami.
- **Próba na kopii świata z darmowymi paczkami (22.12.2026, niezacommitowane)**: katalog `swiat/test/` — kopia `swiat-test.blend` (oryginał `swiat/swiat.blend` i `swiat/zadanie.py` nietknięte), skrypt `scena_test.py`, pobrane modele i tekstury (`pobrane/`) oraz zrzuty (`podglady/`). Pobrano bez logowania rzeczy CC0: 11 modeli Poly Haven (opona, 2 felgi, worek na śmieci, puszka, przykryte auto, bariera betonowa, kosz na śmieci, kanister, puszka oleju, butla) i 5 tekstur PBR ambientCG (blacha fałdowana, beton, tynk, tynk malowany, rdza). W kopii podmieniono materiały budynków i hałd (`Cegla`, `Blacha`, `Beton`, `Halda`, `Halda_rdza`) na nowe tekstury PBR (świat nie ma UV — zastosowano rzut pudełkowy ze współrzędnych obiektu) i ułożono 28 modeli złomu na hałdzie `Halda_S1_0` (strefa 1). Wynik: modele Poly Haven wyglądają realistycznie i od razu robią z hałdy kupkę złomu (opony, felgi, worki, kanistry, butle); hałda z teksturą rdzy wygląda lepiej niż piach; budynki bez UV wymagają nadania UV w `zadanie.py`, żeby tekstury działały poprawnie (na razie rzut pudełkowy). Paczka z itch.io („Abandoned Junkyard”, CC0, 20 modeli) blokuje pobieranie skryptem (trzeba kliknąć ręcznie); paczki z Fab wymagają konta Epic i logowania. Zrzuty: `test_before_baza.png`, `test_after_baza.png`, `test_before_halda.png`, `test_after_halda.png`, `test_after_halda_blisko.png`, `test_after_warsztat.png`. Katalog `swiat/test/` (ok. 238 MB) nie jest w repo — można go usunąć albo dopisać do `.gitignore`.
- **Teren, pogoda i roślinność — zmiana w czasie (22.12.2026, `swiat/zadanie.py`, klatki 1–200)**: dodano animowany wygląd terenu (w `swiat/zadanie.py` przed sekcją „WIDOK”; przebudowa bez okna: `OK`, kolizje 0; zrzuty `swiat/podglady-terenu/`):
  1. **Klatka 1 (deszcz)**: niebo szare (`Niebo` — kopula z kluczowanymi kolorami), 12 chmur, `Deszcz` (650 kresek, opada klatki 1–44 i znika), 16 kałuż (`Kaluza_*`, błyszczące, ciemne), ziemia ciemna i mokra (kluczowane kolory materiałów `Ziemia`, `Baza`, `Strefa 1–4`), słońce słabe i zimne, tarcza słońca ukryta, krzaki bez liści, drzewka małe (skala 0,14).
  2. **Klatki 40–160 (przejście)**: chmury znikają (95–155), kałuże wysychają (60–155), słońce jaśnieje i ciepleje, niebo błękitnieje, tarcza słońca rośnie (70–140).
  3. **Trawa**: 38 obiektów `Trawa_*` (~3700 kępek po 4–7 źdźbeł, 2 materiały zieleni), skala Z rośnie z czasem falami: baza 20–100, S1 30–115, S2 48–133, S3 65–150, S4 85–170; miejsce wolne od zajętych obiektów, budynków bazy i ogrodzeń.
  4. **Krzaki**: każdy krzak ma drugą siatkę `Krzak_liscie` (zielone listki na końcach gałęzi) — skala rośnie: S1 28–105, S2 45–122, S3 62–138, S4 80–155.
  5. **Drzewa**: 52 drzewa `Drzewo_*` (pień z konarami + korona z 26 klombów liści; 7 w bazie, 10 S1, 12 S2, 11 S3, 12 S4): rosną od skali 0,14 do 1 (klatki 25–126 start, +75–95), korona rośnie później; zajmują miejsce w `_ZAJETE` (trawa ich omija).
  6. **Świat i słońce**: nowy świat `Swiat` (tło kluczowane), `sun_d` (energia 0,7 → 4,2; kolor zimny → ciepły).
  Uwaga: kolory animowane węzłów widać w renderze (EEVEE/Cycles); podgląd „Solid” pokazuje kolory końcowe.
- **Laboratorium — 11 modeli testowych Poly Haven i porządek w kategoriach (22.12.2026)**: 11 pobranych modeli Poly Haven (CC0, 1k PBR) wyeksportowano do `models/ph-*-v1.glb` (2,4–5,0 MB), dodano mini atury (`models/mini/ph-*`), zrzuty kontrolne (14 na model, razem 154 nowe PNG) i wpisy w manifeście (`modele`: 69, `status`: `oczekuje`, kategoria `poprawione-tekstury`). Nowa kategoria „poprawione tekstury (test)” w labie; `kategorieNazwy` w manifeście daje czytelne nazwy (m.in. „stare wersje”), kategorie uporządkowane: typy → poprawione tekstury (test) → stare wersje. `models-lab.html`: lista i filtr kategorii używają `kategorieNazwy`. Test labu: 69/69 OK (0 błędów, 0 wycieku pamięci); sprawdzone zrzutem: `models-lab.html#id=ph-bariera-betonowa` ładuje model, pokazuje 14 zrzutów i licznik „Modeli: 69 z 69”. Modele `ph-*` to test z prawdziwymi teksturami — do decyzji, czy zostają w bibliotece; NIE są podłączone do gry.

## Pomysły (rozmowy 20.12.2026 — do ustalenia, NIE realizować bez polecenia)
- **`WIZJA-SWIATA.md`** — pełna wizja świata użytkownika (15 rozdziałów): stylizowany realizm, 4 strefy z własną tożsamością, baza jako osada przemysłowa, sterty z warstwami, krajobraz za mapą w 3 planach, cykl dnia i nocy, pogoda, oczyszczanie stref 0–100% z zapisem, spójność modeli, wydajność r128, etapami bez przebudowy od zera. Status: pomysł; nic nie realizowane; bez „pracuj” nie ruszać `index.html`.
- **`PLAN.md`** — „10 mln złomu” (osobna rozmowa, do decyzji) oraz „menu, ustawienia, zapis” (standard gry PC, każde ustawienie musi działać; bez wyboru języka — gra po polsku).
- Aplikacja na komputer: Electron zrobiony (`package.json`, `electron/main.cjs`, skrót na pulpicie `ZLOMOWNIA.lnk`, `tools/skrot-pulpit.ps1`). Uruchomienie: `npm start` albo `dist/win-unpacked/ZŁOMOWNIA.exe` (`npm run build` — portable exe wymaga uprawnień administratora).
- FPS do zmierzenia na zwykłym sprzęcie przed decyzją o liczbie obiektów w tle.

## Następne kroki (kolejność, stan 22.12.2026)
- **Świat w Blenderze — zmiany od użytkownika (22.12.2026)**: ZROBIONE: wygląd terenu i pogody w czasie (deszcz, kałuże, trawa, zielone krzaki, rosnące drzewa, niebo od szarego do błękitnego — klatki 1–200). CZEKAJĄ: lampy mają dawać światło; więcej szczegółów we wszystkich budynkach; ubytki w domach/budynkach; więcej poligonów w większości bloków (prawdziwe zaokrąglenia); hałdy złomu mają wyglądać jak złom, a nie piach ze śmieciami. Do decyzji: ujednolicenie stylu modeli (użytkownik: „wszystkie miały jeden styl” — nie ustalono, czy w stronę realistyczną Poly Haven, czy stylizowaną).
- **Brak innych otwartych zadań obowiązkowych** — wszystkie części zadania zrobione (5, 9A–9M z wyjątkiem pominiętej 9G, 10). Porządek w plikach i świat w Blenderze z 21–22.12.2026 też zrobione.
- Do decyzji: ocena wizualna 10 propsów z mapy świata (status OCZEKUJE NA AUDYT) i 14 modeli z DROBNE POPRAWKI — zgłoś uwagi do konkretnych widoków/modeli (zrzuty są aktualne: 813 plików, 58 modeli, miniatury odświeżone).
- `swiat/render_test.py` ma niezacommitowane zmiany drugiego czatu — nie commituj ich.
- Opcjonalnie (do decyzji): zamiana bazowej prasy i terminala w grze na nowe modele `prasa`/`terminal` oraz zmniejszenie liczby siatek złomu (obecnie 2821 — głównie telewizor 141 siatek); gra działa bez błędów.
- 9H zamknięta (tylko 6 modeli interaktywnych), 9G pominięta (bez pralki/lodówki), 9D/K/L i 9I zrobione.
- Część 5 zamknięta: celowe otwarte powierzchnie (ekrany, dekal 2-trójkątne, taśmy szyb/ozdób, końce węży `pralka`, końce rur haków/koszyka `czolg` i `stanowisko-komputer`, otwarty wierzch beczki ognia) są opisane w `AUDYT-WIZUALNY.md` §8 i `AUDYT-CZESC2.md`.

## Laboratorium i zrzuty kontrolne (jak obsługiwać)
- Pliki: `models-lab.html` (lab), `lib/lab-zrzuty.js`, `lib/GLTFLoader.js`, `lib/three.min.js`, `models/biblioteka.json` (manifest), `screenshots/<id>/<widok>.png`.
- Lokalnie: `bun tools/lab-save.mjs` → http://127.0.0.1:8138/models-lab.html. Serwer przyjmuje zrzuty: `POST /__zrzut?id=<id>&view=<widok>&sha=<sha256>` (zapis do `screenshots/<id>/<widok>.png`) i `POST /__zrzuty-manifest` (aktualizuje `zrzuty` w manifeście).
- Generowanie: w labie przycisk **GENERUJ ZRZUTY KONTROLNE** (pojedynczy model) albo generowanie całej biblioteki; pasek postępu, błędy, ponawianie, pomijanie aktualnych; galeria „ZDJĘCIA KONTROLNE”. Po nowym eksporcie GLB stare zrzuty są oznaczone `nieaktualne` (sha się nie zgadza).
- Kolejność po zmianie modelu: eksport GLB → `bun tools/update-manifest.mjs` (sha256/statystyki) → zrzuty w labie (zrzuty dostają nowy sha) → `bun tools/raport-audytu.mjs` → `bun tools/md-do-html.mjs` → commit + push.
- Publikacja: GitHub Pages potrzebuje ~60–120 s po `git push`, potem sprawdzić `curl -s -o /dev/null -w "%{http_code}" https://beniobem66-beep.github.io/zlomownia/<plik>`. Strony raportów: `audyt-wizualny.html`, `audyt-czesc2.html`, `inwentaryzacja.html`; w labie przycisk „📄 Raporty”.
- Linki z labu: `models-lab.html#id=<id>&view=<widok>` (albo skrót: `#id=telewizor-av2&view=front-45`); odświeżenie utrzymuje widok.
- Zrzuty rób po zmianach wizualnych (polecenie użytkownika), nie po każdym drobnym commicie.

## Pełny przewodnik — co robimy i jak (wszystko ustalone)

### 1. Zadanie i twarde zasady
- Cel: doprowadzić bibliotekę ZŁOMOWNIA (stan 20.12.2026: 26 modeli bieżących + 12 archiwalnych; teraz 58 w manifeście) do standardu **Części 5** (`ZADANIE-AUDYT-LAB.md`): dla każdego modelu Etap 1 analiza+geometria → 2 kontrola geometrii (Blender) → 3 materiały/tekstury → 4 kontrola → 5 eksport GLB+podgląd → 6 audyt końcowy. Pełna specyfikacja Części 1–13 jest w `ZADANIE-AUDYT-LAB.md`.
- **Telewizora AV-2 nie ruszamy** (wzorzec jakości, wizualnie ZATWIERDZONY). **G1** (nadanie nazw materiałom w GLB, 37 modeli) — **na sam koniec**. Jeden model naraz, po każdej zmianie: eksport GLB → pomiar Blendera → manifest → wpis w `AUDYT-WIZUALNY.md` (§8) → `raport-audytu.mjs` → `md-do-html.mjs` → commit + push. Bez force push, bez usuwania plików, bez ruszania `index.html` (gra używa tylko JUNK_DEFS). Three.js r128.
- Ocena musi być oparta na pomiarze (nie deklarować bez sprawdzenia). Naprawy tylko w kodzie źródłowym `katalog.html`. Nie oglądać/nie deklarować wyglądu, jeśli nie było zrzutu.

### 2. Gdzie co jest (mapa)
- `katalog.html` — źródło geometrii modeli z katalogu (`SETS.nowe`; stan 20.12.2026: 26 nowych, teraz 36). 10 propsów z mapy ma źródło w `swiat/zadanie.py`. Buildery: telewizor `NEW_DEFS.tv.build`, pralka `NEW_DEFS.pralka.build`, lodowka `NEW_DEFS.lodowka.build`, kuchenka `buildKuchenka`, beczka `buildBeczka`, skrzynia `buildSkrzynia`, komputer `buildKomputer(g,false)`, transformator `buildTransformator`, auto `buildAutoS`, czolg `buildCzolgS`, kontenery `makeContainerBuilder(kolor)`, reaktor `buildReaktor`, prasa `buildPrasaR`, wieza `buildWieza`, terminal `buildTerminalR`, plonaca-beczka `buildPlonacaBeczkaS`, dron `buildDronR`, ramie-kop3r `buildArm`, blok-wiezy `buildBlok`, zlom `buildZlomR`, odlamek `buildOdlamekR`, pendrive `buildPendriveS`, stanowisko `buildKomputerS` (+`buildHubS`). Inne zestawy: `junk` (stare), `maszyny` — nie ruszamy.
- `models/<id>-v1.glb` — eksporty; `models/stare/` już nie istnieje (stare pliki są w `archiwum/modele/`).
- Materiały: `TEXMAT` (rust/blue/green/gray/yellow/orange — `rustTex`), `M5`, `M6` (auto/czolg/dron), `M7` (auto, biurko), `photoTex` z `lib/tex/` (CC0), `plasticTex`, `signTex`, `keyboardTex`, itd.
- Pomiary: `audit/audyt-<id>.json` (A–E, m.in. `A_otwarte_krawedzie`, `B_niespojne_zwroty`, `C_duplikaty_trojkatow`, `grupy_wiszace`, `wiszace`, `D_bez_uv`, `obrazy`, `trojkaty`, `wymiary`), `audit/glb-<id>.json` (materiały: `blend`, `unlit`, `doubleSided`, `braki_tekstur_materialow`).
- Raporty: `AUDYT-WIZUALNY.md` (statusy techniczne+wizualne, zalecenia, §8 dziennik), `AUDYT-CZESC2.md`, `INWENTARYZACJA.md` + ich strony HTML. Lab: `models-lab.html`, `lib/lab-zrzuty.js`, `lib/lab-save.mjs` (serwer 8138 z zapisem zrzutów).

### 3. Procedura krok po kroku
1. Edycja w `katalog.html` (najlepiej mała, jeden cel).
2. Eksport: prosty serwer Bun na 8139 (statyka z repo + `POST /__glb/<nazwa>` → zapis do `models/`), w przeglądarce otwarte `http://127.0.0.1:8139/katalog.html?set=nowe`, w evaluate: wczytaj `lib/GLTFExporter.js` z unpkg (wersja r128), `const g=new THREE.Group(); builder(g); g.updateMatrixWorld(true); ex.parse(g, cb, {binary:true,onlyVisible:false}); fetch('/__glb/'+plik,{method:'POST',body:buf})`. Uwaga: `ex.parse(input, cb, options)` — tylko 3 argumenty (4. jako onError daje śmieci). Karty w preview szybko się zamykają — otwórz i od razu oceniaj.
3. Pomiar: `"/g/blender/blender.exe" --background --factory-startup --python tools/blender-audyt.py -- models/<id>-v1.glb audit/audyt-<id>.json`; porównaj z `git show HEAD:audit/audyt-<id>.json` (funkcja `A_otwarte_krawedzie`, `B_niespojne_zwroty`, `C_duplikaty_trojkatow`, `grupy_wiszace`, `wiszace`, `obrazy`).
4. `bun tools/update-manifest.mjs` → `bun tools/raport-audytu.mjs` → `bun tools/md-do-html.mjs`.
5. Wpis w `AUDYT-WIZUALNY.md` §8 (dziennik) + ewentualnie `STAN-PRAC.md`.
6. `git add` tylko zmienionych plików, commit opisowy, `git push origin HEAD`; Pages widzi zmianę po ~60–120 s.
- Przykłady: `auto` — `loftMesh` kapsle (błąd zwrotów na końcowym kapslu bryły); guziki/śruby osadzone w bryle; `pralka` — rury zakryte kulami; `terminal` — szczeliny monitora na powierzchni; `czolg` — zduplikowane trójkąty koszyka reflektora (rozsunięcie o 12 mm).

### 4. Interpretacja pomiarów (co jest wadą, a co nie)
- Cienkie panele 2-tri (etykiety, listwy, szwy, klamki), ekrany `curvedPanel` (768 tri, 80 otwartych krawędzi), szyby (wygięte pasy) to **powierzchnie celowo otwarte** — nie wada, jeśli przylegają ≤ 6 mm lub są osadzone.
- `grupy_wiszace` = elementy dalej niż ~6 mm od reszty; próg 6 mm; „wiszace” w JSON to lista elementów w luźnych grupach z `min_z_mm` (wysokość nad podłożem). Rura otwarta z końcami zakrytymi kulami: otwarte krawędzie zostają w siatce — do notować.
- `B_niespojne_zwroty` > 0 = błąd; zduplikowane trójkąty = z-fighting (błąd); `unlit`/BLEND w GLB = po eksporcie r128 traci additive → stosować PBR emissive zamiast `MeshBasicMaterial` (wzór: światła `auto`, TV).
- Płaskie kolory `mat(0x...)` na dużych powierzchniach = słaba ocena wizualna — zamieniać na materiały z teksturą (`rustTex`, `plasticTex`, `photoTex`).

### 5. Styl artystyczny i cele wizualne (z `AUDYT-WIZUALNY.md`)
- Stylizowany realizm: tekstury 512–1024 px z warstwami: baza → brud w narożnikach → rdza i zacieki przy krawędziach → odpryski i rysy → chropowatość. Emalia 0.35–0.5, stal malowana 0.5–0.7, chrom 0.25–0.35, guma 0.9–0.95, szkło 0.05–0.12, drewno 0.7–0.85. Brud zawsze od dołu i w narożnikach. Detale osadzone, nie wiszące. Wspólne bazowe tekstury w całej bibliotece.
- Wzorzec: TV AV-2. Wizualnie: 1 ZATWIERDZONY, 11 DROBNE POPRAWKI (technicznie Z), 14 DO POPRAWY. Lista per model w `AUDYT-WIZUALNY.md` §3–4 (co poprawić w teksturach, detalach, geometrii, efekt).
- Kolejność: P1 `ramie-kop3r` (zrobione), `dron` (tekstury zrobione; 3 grupy), `auto`, `czolg`, `stanowisko-komputer`; P2 `pralka`, `beczka`, `skrzynia`, `komputer`, `transformator`, `wieza`, `terminal`, `plonaca-beczka`, `lodowka`, `kuchenka`, `reaktor`, `prasa`; P3 kontenery ×4, `blok-wiezy`, `odlamek`, `pendrive`, `zlom`.

### 6. Otwarte kwestie / pułapki
- `auto`: 16 grup dekoracyjnych — decyzja: łączyć; zrobione (1 grupa).
- `plonaca-beczka`: płomienie — na sam koniec projektu (decyzja użytkownika: animacja ognia w labie) — nie ruszać do tego czasu.
- Raport końcowy (Część 10) — na koniec projektu (decyzja użytkownika).
- Zrzuty kontrolne robić po zmianach wizualnych (`bun tools/lab-save.mjs` + `bun tools/lab-zrzuty.mjs`); obecnie wszystkie 813 (58 modeli) są aktualne.
- Nie oglądać wyglądu, jeśli nie było zrzutu; nie pisać „wygląda dobrze” bez zrzutu. Modeli wizualnie nie zatwierdzono po zmianach Części 5 (obejrzano 1 zrzut).
- `index.html` gry: wygląd złomu z 15 GLB (`GAME_MODELS`), logika i awaryjne modele z `JUNK_DEFS` — nie zmieniać bez polecenia.
- `files w repo`: `STAN-PRAC.md` (ten plik), `AUDYT-WIZUALNY.md`, `AUDYT-CZESC2.md`, `PLAN.md`, `ZADANIE-AUDYT-LAB.md`.

## Zasady dwóch czatów
- `swiat/render_test.py` — plik drugiego czatu, zmiany niezacommitowane (stan 22.12.2026); nie commitować i nie nadpisywać.
- **Nowy czat** = wykonanie (długie tury): kod, eksporty, pomiary, raporty. **Ten stary czat** = plan, decyzje, przegląd — bez edycji modeli.
- Jedna zmiana = jeden czat naraz. Nie edytujcie równolegle tych samych plików (`katalog.html`, `models/`, `AUDYT-WIZUALNY.md`).
- Na starcie: przeczytaj `STAN-PRAC.md` i `AUDYT-WIZUALNY.md` §8. Po zmianie: dopisz do dziennika, zaktualizuj ten plik, `git commit` + `git push`.
- Decyzje użytkownika zapisuj tutaj (krótko), żeby oba czaty widziały to samo.

## Plan małych partii (żeby zmieścić się w kilku czatach)
1. ✅ 4 modele: `stanowisko-komputer` (tekstury, scalenie, 0 luźnych), `dron` (0 luźnych), `czolg` (scalanie, 0 luźnych), `komputer` (mysz); `auto` — tylko tekstury, 16 grup czeka na decyzję.
2. ✅ Partia materiałów: wspólna biblioteka `TXM` + `tmat()` w `katalog.html`, płaskie materiały zamienione hurtem (M/M2/M3/M4/M5/M6/M7/TEXMAT) we wszystkich modelach P2–P3.
3. ✅ Partia eksportu i pomiaru: `tools/export-glb.mjs` (headless Edge, wiele modeli w jednej sesji) + `tools/glb-audyt.mjs` + pętla `blender-audyt.py`/`blender-grupy.py` + `update-manifest` + `raport-audytu` + `md-do-html`.
4. ✅ Zrzuty kontrolne w laboratorium (533 pliki, 38 modeli, wszystkie aktualne). ✅ **G1** zrobione (nazwy materiałów w 25 modelach).
5. ✅ Domknięcie otwartych brył (izolatory, beczka, koła czołgu, dno beczki ognia) i `auto` (scalenie + 16 grup).

## Protokół przekazania (gdy kończy się miejsce w czacie)
- Nie trzeba niczego zaczynać od nowa: postęp jest w repo (commity, `models/`, `audit/`, dziennik), nie w pamięci czatu.
- Zanim skończy się miejsce: (1) dokończ bieżący krok do spójnego stanu (GLB + pomiar + manifest + raporty + commit + push), (2) dopisz wpis do `AUDYT-WIZUALNY.md` §8, (3) zaktualizuj w tym pliku „Następne kroki” i „Ostatnie commity”.
- Nowy czat zaczyna od: „Kontynuuj Część 5 w repo G:\Lokalne Ai — przeczytaj STAN-PRAC.md” i od razu wie, co robić.

## Otwarte decyzje / ustalenia użytkownika (2026-12-20)
- Modele interaktywne w labie: **tylko** `komputer`, `terminal`, `stanowisko-komputer`, `prasa`, `skrzynia`, `pendrive`. Dron i ramię KOP-3R — bez interakcji.
- Część 9G pominięta; **nie robić** otwierania pralki ani lodówki.
- `plonaca-beczka`: płomienie **na sam koniec projektu** (decyzja użytkownika: animacja ognia w labie) — nie ruszane poza wspólnymi materiałami i G1.
- Część 10 (raport końcowy) — na koniec projektu.

## Ostatnie commity (stan 22.12.2026)
- `Świat: przegląd w Blenderze + lista zmian od użytkownika (STAN-PRAC, dziennik)` — dokumentacja
- `03b6e27` — porządek w plikach: `archiwum/` na stare grafiki, stare modele, strony TV i asteroid-minera; manifest, README, `.gitignore`
- `142930d` — świat: unikanie kolizji przy rozmieszczaniu obiektów (`zajmij`/`_styk`, rezerwacja stosów kontenerów)
- `593ce0c` — Pralka Whirlpool FreshCare 8 kg + 4 wersje ze złomu (manifest 58 modeli)
- `19def4c` — świat: przebudowa mapy z nowym modelem auta (9 × `Auto_*` z `M7_*`)
- `3e228b3` — lab: wersja w adresie GLB i miniatur z hashem SHA-256
- `eb64752` — auto: przebudowa wizualna wraku
- `109a21c`/`22b6f7a` — opony widłowe ze złomu (4 wersje) i opona widłowa 200/50-10
- `353cb78`/`6fea9ce`/`1916a93` — propsy z mapy: tekstury, zaokrąglenie, dopracowanie
- `74d1ead` — świat: strefa 4 (Głębiny)
- Pralka Whirlpool FreshCare 8 kg + 4 wersje ze złomu (brudna, wgnieciona, zmiażdżona, rozbita): model z referencji, 5 GLB, audyty, zrzuty, manifest (58 modeli)
- płomienie `plonaca-beczka` + Część 10 (raport końcowy)
- `3ab0576` — Część 9I/9D: gra ładuje 15 GLB (65 obiektów złomu), miniatury, test labu 38/38, pamięć GPU (`da7a11d`)
- `805339b` / `0c62474` — Część 9H: interakcje w labie (komputer, terminal, stanowisko-komputer, prasa, skrzynia, pendrive); tłok `prasa_tlok` i wieko `skrzynia_wieko` w GLB; zrzuty prasa/skrzynia odświeżone
- `18e122e` — Część 5 zamknięta (dokumentacja)
- `9197f50` — Część 5 domknięcie: `auto` scalone (1 grupa), domknięte otwarte bryły (transformator, beczka, czolg, plonaca-beczka), zrzuty kontrolne 533 plików, `tools/lab-zrzuty.mjs`
- `1a88c7f` — Część 5: stanowisko-komputer + dron + czolg + komputer (tekstury, scalenie, 0 luźnych), partia materiałów TXM, G1 (nazwy materiałów), narzędzia export-glb/glb-audyt
- `8cdb46c` (STAN-PRAC: plan małych partii), `208ada9` (KOMUNIKAT), `648a4c8`, `6efb88c` (protokół przekazania), `1060d16` (pełny przewodnik), `9d89c78` (instrukcja labu), `dfe1695` (dwa czaty + decyzja), `167bcd3` (STAN-PRAC), `51dd1d4` (stanowisko E1-2), `f4a696a` (dron tekstury), `5bcbbc2` (wieża + dziennik), `9913825` (ramię tekstura), `8a0f7d6` (przycisk Raporty w labie).

Po każdej zmianie modelu aktualizowane są automatycznie: `audit/audyt-<id>.json`, `models/biblioteka.json`, `AUDYT-CZESC2.md`, strony HTML. Ręcznie: `AUDYT-WIZUALNY.md` §8 i — na końcu każdej tury — ten plik („Następne kroki”, „Ostatnie commity”).
