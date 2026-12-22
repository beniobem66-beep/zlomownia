# MANIFEST GRY ZŁOMOWNIA — czego chce użytkownik (dla nowego czatu)

> Zapisane 2026-12-22. To jest opis gry, jakiej chce użytkownik. Nowy czat ma to przeczytać razem z `STAN-PRAC.md`.
> Strona techniczna (co już zrobione) jest w `STAN-PRAC.md`. Pełna wizja świata: `WIZJA-SWIATA.md`. Plan zmian: `PLAN.md`.

## 1. Najważniejsza decyzja (22.12.2026)

- **Gra przechodzi na Unreal Engine 5.** Stara gra w Three.js (`index.html`) jest **zamrożona**. Nie rozwijać jej. Plików starej gry nie usuwać.
- Powód: użytkownik ocenił grafikę Three.js jako zbyt prostą („widac jak by to dziecko robilo prosta grafika”, „wszystko to proste modele”, „wszędzie”).
- **Grafika ma być realistyczna i bardzo szczegółowa.** Modele mają wyglądać jak prawdziwe przedmioty. Użytkownik chce modele „realistyczne i bardzo szczegółowe”.
- To znaczy: skany fotogrametryczne i modele skanowane, nie modele z prostych kul, walców i kwadratów.
- **Assety mają być darmowe** — z bibliotek darmowych modeli i assetów.
- W Unreal Engine 5 włączyć **Nanite** (szczegółowe siatki) i **Lumen** (realistyczne światło i odbicia). To daje realizm i dobrą płynność.

## 2. Stan komputera (22.12.2026, 15:55)

- Epic Games Launcher: **zainstalowany** (`C:\Users\micha\AppData\Local\Epic Games\Launcher\EpicGamesLauncher.exe`, skrót na pulpicie).
- Unreal Engine: **NIE jest zainstalowany**. Brak manifestów w `C:\ProgramData\Epic\EpicGamesLauncher\Data\Manifests` i w `LauncherInstalled.dat`.
- Visual Studio: **nie znaleziony**. Bez Visual Studio w UE zostają Blueprinty (nie da się pisać kodu C++ w plikach). Instalacja Visual Studio jest możliwa.
- Wolne miejsce: C: 69 GB, G: 69 GB. UE 5.x potrzebuje ~40–60 GB. **Uwaga: miejsca na G: może zabraknąć** (projekt + UE + assety). Trzeba to sprawdzić i zwolnić miejsce.
- W `Downloads`: `model-3d-auto-zlom.zip` (21.12).
- Blender 5.3.1 jest (`G:\blender\blender.exe`). Node v26.15.1. Bun jest (`$FREEBUFF_BUN`).

## 3. Co użytkownik musi zrobić sam

Nowy czat nie może tego zrobić za użytkownika (wymaga logowania i klikania):

1. Otworzyć Epic Games Launcher.
2. Zalogować się na konto Epic.
3. Biblioteka → Silnik Unreal → Zainstaluj (wersja 5.x) na dysk z miejscem (G: albo C:).
4. Pobrać paczki z Fab (Quixel Megascans) i ewentualnie Sketchfab — wymagają konta Epic/Adobe.
5. Pobrać darmowe paczki z Klasy assetów, które blokują pobieranie skryptem (np. itch.io — trzeba kliknąć ręcznie).

Poly Haven, ambientCG, Kenney, Quaternius mają bezpośrednie linki — można pobierać bez logowania.

## 4. Darmowe biblioteki assetów (stan 22.12.2026)

| Biblioteka | Licencja | Uwagi |
|---|---|---|
| **Fab / Quixel Megascans** | darmowe (konto Epic) | Od 5.11.2026 cała biblioteka Megascans jest darmowa. Paczka „Junkyard” ma 96 assetów: https://www.fab.com/listings/a984aac1-d20f-4232-8ce8-212e1695aaf6 oraz https://fab.com/sellers/Quixel |
| **Poly Haven** | CC0 | 522 modele, 999 HDRI, 872 tekstury. Bez logowania. Np. https://polyhaven.com/a/metal_trash_can , https://polyhaven.com/a/rusted_wheel_rim_02 |
| **ambientCG** | CC0 | Tekstury PBR. Bez logowania. |
| **Kenney** | CC0 | GLB/FBX/OBJ, paczki efektów (np. „Particle Pack”). |
| **Quaternius** | CC0 / QAL | Modele low poly i średnie. |
| **KayKit** | CC0 | Modele. |
| **Sketchfab** | per model: CC0 / CC-BY / NC | Filtr `downloadable=true`. Np. „Urban Garbage and Debris” CC-BY: https://sketchfab.com/3d-models/urban-garbage-and-debris-game-ready-scan-109866bc583d4214989c381cc4aae3cc |
| **Poly Pizza** | CC0 / CC-BY | Ma API. |
| **OpenGameArt** | różne (często CC0) | Np. „3D Apocalyptic Building / City (CC0)” Majadroid. |
| **itch.io** | różne | Część paczek wymaga kliknięcia ręcznie. |
| **Mixamo** | konto Adobe | Animacje postaci. |
| **BlenderKit, Smithsonian, NASA** | różne | Dodatkowe źródła. |

Zasada: **licencja musi być zapisana** (w pliku źródeł, tak jak `lib/tex/SOURCES.md` i `swiat/tekstury/SOURCES.md`). Do gier ze Steam trzeba uważać na licencje NC i CC-BY (CC-BY wymaga podania autora).

## 5. Gra — co to jest

ZŁOMOWNIA to gra pierwszoosobowa (FPP) na PC, docelowo na Steam. Gracz jest złomiarzem na wielkim złomowisku. Zbiera złom, rozbija przedmioty ciosami, przetwarza surowiec, kupuje ulepszenia i oczyszcza kolejne strefy. Świat wokół stopniowo odzyskuje życie: z szarego, ponurego złomowiska zmienia się w zielony, słoneczny i przyjazny teren.

Inspiracje: **Scrap Scrap** (stopniowa przemiana zniszczonego terenu w zielone miejsce) i **Lost Bitcoin** (wielkie skupiska złomu, ukryte znaleziska, zasypane konstrukcje).

## 6. Świat — układ i strefy

- Jeden spójny świat. Układ: **centralna baza** i **4 pierścieniowe strefy** dookoła niej.
- Strefy otwierają się z postępem gracza (przepustki / ogrodzenia).
- Każda strefa ma własną tożsamość: charakterystyczne obiekty, inne rodzaje złomu, własną architekturę, podłoże, roślinność, oświetlenie i atmosferę. Nie wystarczy zmienić koloru ziemi.

**Centralna baza** (od startu przyjazna, uporządkowana, jak mała osada przemysłowa):
- warsztaty, garaże, magazyny, hale, budynki użytkowe, punkty handlowe i obsługi;
- drogi, alejki, place, ogrodzenia, bramy, oznaczenia;
- lampy i latarnie (mają naprawdę świecić), oświetlenie budynków;
- drzewa, krzewy, donice, małe ogródki, dekoracje przemysłowe, rury, przewody, instalacje;
- pracujące maszyny, kominy z dymem, pojazdy, roboty, NPC (jeśli to nie obciąży gry);
- baza może rosnąć z postępem gracza;
- istniejące funkcje (prasa, wieża, terminal) muszą zostać.
- Środek bazy był w Blenderze pustym placem 38 m — trzeba go zapełnić.

**Strefa 1 — Stare złomowisko:** ponura, szara, zaniedbana. Wraki aut, stare AGD (lodówki, pralki, telewizory), beczki, sterty opon, zardzewiałe ogrodzenia, stare konstrukcje, suche krzaki. Po oczyszczeniu wraca trawa i krzewy.

**Strefa 2 — Obszar przemysłowy:** hale, magazyny, infrastruktura przemysłowa.

**Strefa 3 — Obszar wojskowy:** czołgi, wieże, pojazdy wojskowe. W przeglądzie wyszło, że strefa jest za mało wojskowa — dodać bunkry, posterunki, bariery.

**Strefa 4 — Głębiny:** najgłębsza, najcięższy sprzęt, rdzenie reaktora, kontenery.

**Poza mapą:** krajobraz w 3 planach głębi. W starej grze za granicą stoją ruiny wieżowców (7 modeli `wiezowiec-01..07`).

**Strefy w Blenderze są za rzadkie:** dużo pustej ziemi, obiekty leżą pojedynczo i równo. Trzeba zagęścić strefy 2–3 i układać przedmioty w skupiska.

## 7. Mechaniki gry (ustalone)

- **Złom skończony** (bez respawnu). Ilość tak dobrana, żeby przejście zajęło **20–40 h**.
- **Dwa surowce w plecaku:** złom i **plastik** (osobno liczone: butelki, kanistry, krzesła, beczki plastikowe, obudowy).
- **Hałdy warstwowe:** złom i plastik leżą jedne na drugich, nieregularnie (nie proste rzędy). Zniszczenie przedmiotu na dole → wszystko wyżej traci podparcie i spada, może się przewrócić i oprzeć na resztkach.
- Spadające przedmioty nie robią krzywdy, ale **mogą zasypać gracza**. Gracz się wykopuje ciosami.
- **Drzewko technologiczne** — drzewiaste, podzielone na sekcje. Każda sekcja daje lepsze i szybsze zbieranie. Sekcje:
  1. **Niszczenie** — siła ciosu, szybkość ciosów, zasięg, fala uderzeniowa, krytyki.
  2. **Zbieranie** — plecak, magnes, szybkość ruchu, większy zasięg zbierania.
  3. **Przetwórstwo** — piec na złom (tempo, wydajność monet), rozdrabniacz plastiku (tempo, zysk).
  4. **Drony i automaty** — drony zbieracze/bojowe, samo-podawanie do pieca.
  5. **Strefy** — przepustki otwierające kolejne ogrodzenia.
  6. **Ekonomia** — monety, XP, lepsze ceny.
- **Bez skomplikowania w stylu Satisfactory** — żadnych taśm, logistyki, linii produkcyjnych. Maszyny są proste: wrzucasz surowiec (E) i dostajesz wynik.
- Plastik idzie prosto do rozdrabniacza za monety (bez produktów).
- **Prasa, bloki i wieża zostają** (obok pieca na złom i rozdrabniacza plastiku). **Lepszy blok jest wart więcej** — bloki mają poziomy/jakość.
- Otwarte pytanie: kolejność odblokowań — poziomy robota (XP) + monety, czy osobne klucze do stref w drzewku.
- Gra ma być prosta jak **Lost Bitcoin** — prosty kod, prosty świat, tylko grafika realistyczna.

## 8. Pomysły (do decyzji, nic nie zrobione)

- **10 mln złomu w grze** — ok. 10 mln sztuk widocznych stale na mapie. Drobny złom w tle generowany z ziarna jako instancje; duże modele tylko blisko gracza. Wartości: odłamek 1, kawałek złomu 2, komputer 3, dron 3, skrzynia 3, beczka 4, telewizor 4–5, kuchenka 4–5, pralka 5–6, lodówka 5–6, ramię KOP-3R 5, transformator 7, terminal 8, rdzeń reaktora 10, kontener 15, stanowisko-komputer 15, prasa 20, wieża z blokami 25, auto 40, czołg 50.
- **System pendrive'ów** — ok. 3000 na całą grę. Wszystkie wyglądają tak samo. Zawartość: śmieć (większość), cenny (monety/złom/historia), prawdziwy portfel (jeden na całą grę, kończy główny cel). Sprawdzanie na terminalu (ZŁOM OS): skan pojedynczy, skan hurtowy, autoskan. Poszlaki i archiwum na terminalu.
- **Darmowa waluta gry**: kredyty złomowe, znak **Ƶ** (Z z pionową kreską).
- **Menu, ustawienia, zapis** — standard gry PC: menu główne, pauza (Esc), grafika (jakość, tryb okna, limit klatek, VSync, jasność, FOV, skala renderowania), dźwięk (osobno główna, muzyka, efekty, otoczenie), sterowanie (czułość, odwrócenie osi Y, przypisanie klawiszy, pad później), rozgrywka (podpowiedzi, autozapis, trudność), HUD (FPS, rozmiar). Zapis: autozapis + 3 sloty ręczne + kopia zapasowa, w folderze użytkownika. **Gra po polsku** (bez wyboru języka).

## 9. Wizja świata (szczegóły w `WIZJA-SWIATA.md`)

- Styl: **stylizowany realizm** był dla Three.js. Teraz użytkownik chce **realizmu** — skany fotogrametryczne i szczegółowe modele.
- Cykl dnia i nocy z prawdziwymi światłami (lampy świecą).
- Pogoda: tania, bez ciężkiego postprocessingu.
- **Oczyszczanie każdej strefy 0–100%** i zapis postępu. Wraz z postępem: trawa, krzewy, liście, rosnące drzewa, jaśniejsze niebo, cieplejsze słońce, mech na budynkach. Budynki zostają i zachodzą mchem; reszta świata znika.
- **Teren, pogoda i roślinność w czasie** — w Blenderze zrobione na klatkach 1–200: deszcz, kałuże, szare niebo → trawa, zielone krzaki, drzewa, błękitne niebo, słońce. Suwak `postep_gry` 0–100% ustawia klatkę 1–200.
- **Portale na niebie** (klatki 1–76): otwierają się i wyrzucają śmieci. To tylko scena — śmieci lecą łukiem i znikają w powietrzu.
- Ma być **widoczne, że świat żyje** — a nie tylko zmiana koloru podłoża.

## 10. Co już zrobione w Blenderze i do przeniesienia do UE

Świat (`swiat/zadanie.py` → `swiat/swiat.blend`, 98,7 MB):
- mapa r 150 m, baza r 45 m, strefy 45–70 / 70–95 / 95–120 / 120–150, ogrodzenia r 45/70/95/120/150;
- 15 272 obiektów, 14 907 siatek, 5,18 mln trójkątów, 291 materiałów, 183 obrazy;
- budynki bazy: Punkt obsługi, wiata pieca, Warsztat/Garaż/Magazyn (zamknięte deskami, animacja bram na klatkach 40/100/160);
- 10 modeli propsów (opona, stos-opon, paleta, lampa, słupek, bariera, szpula, krzak, hałda, płot-stary);
- teren i pogoda w czasie (klatki 1–200), portale i śmieci na niebie, trawa, drzewa;
- skany Poly Haven (11 `ph-*`, CC0) i tekstury PBR 1K ambientCG (CC0) na budynkach i hałdach.

Modele z biblioteki (`models/`, 79 pozycji w `models/biblioteka.json`):
- złom: telewizor-av2, pralka, lodowka, kuchenka, beczka, skrzynia, komputer, transformator, auto, czolg, 4 kontenery, reaktor, prasa, wieża, terminal, plonaca-beczka, dron, ramie-kop3r, bloki, złom, odłamek, pendrive, stanowisko-komputer;
- gracz: `models/zlomiarz.glb` — realistyczny człowiek „Man in T-Shirt and Jeans” (Grab3D, CC0), 300 000 trójkątów, 7 animacji (Idle, Walk, Run, Punch, Jump, Working, Death);
- 7 ruin wieżowców `wiezowiec-01..07.glb` (Majadroid, CC0);
- 11 skanów Poly Haven `ph-*`;
- laboratorium `models-lab.html` z zrzutami kontrolnymi (1107 PNG) i testem 79/79.

Świat w Blenderze ma listę zmian od użytkownika, **nie zrobionych**:
1. Lampy mają dawać światło (teraz tylko wyglądają).
2. Więcej szczegółów we wszystkich budynkach.
3. Ubytki w domach/budynkach (uszkodzone ściany, brakujące fragmenty).
4. Więcej poligonów w blokach — prawdziwe zaokrąglenia.
5. Hałdy złomu mają wyglądać jak złom, a nie jak piach ze śmieciami.
6. Zapełnić środek bazy, zagęścić strefy 2–3, układać w skupiska, dodać strefie 3 bunkry/posterunki/bariery, zmniejszyć lub obniżyć ogrodzenia między strefami.

Do decyzji: czy te zmiany robić jeszcze w Blenderze, czy od razu w UE (lepiej od razu w UE, skoro gra przechodzi na Unreal).

## 11. Plan przejścia na Unreal Engine 5 (propozycja)

1. **Użytkownik instaluje UE 5.x** (Epic Games Launcher, Biblioteka → Silnik Unreal → Zainstaluj).
2. **Nowy projekt UE** — katalog obok `Lokalne Ai` (np. `G:\Zlomownia-UE`), **nie ruszać starych plików**. Szablon: First Person (C++ lub Blueprinty — bez Visual Studio zostają Blueprinty). Włączyć Nanite i Lumen.
3. **Import świata**: eksport z Blendera (`swiat/eksport_swiata.py` robi GLTF; do UE lepszy FBX) → import do UE. Skala: 1 jednostka = 1 m — w UE 1 unit = 1 cm (skala ×100).
4. **Import modeli** z `models/` (GLB → FBX w Blenderze albo import GLB w UE). Skany z Fab/Megascans i Poly Haven.
5. **Mechaniki**: gracz FPP (chodzenie, skok, kolizje), złom i rozbijanie ciosami, hałdy warstwowe i spadanie, plecak (złom/plastik), prasa/piec/rozdrabniacz, terminal, drzewko, strefy i ogrodzenia, postęp świata 0–100%.
6. **Ustawienia, menu, zapis** — standard PC.
7. **Grafika**: Nanite + Lumen, cykl dnia i nocy, pogoda, mgła, cienie.

Uwaga: na razie **nie wiadomo, czy użytkownik chce Blueprinty czy C++**. Bez Visual Studio nie da się pisać C++. Blueprinty można tworzyć tylko w edytorze UE (klikanie), nie w plikach z czatu.

## 12. Stan starej gry (Three.js) — zamrożonej

- `index.html` — 2762 linie, FPS 47–62 w zależności od ustawień, 34 modele w grze, świat z Blendera (5 części GLTF), 12 661 obiektów.
- `launcher.html` + `electron/main.cjs` — okno startowe z ustawieniami i żywym tłem, monitor debugowania (F3).
- `dist/ZŁOMOWNIA 0.1.0.exe` — portable exe (231 MB), bez podpisu i z domyślną ikoną Electrona.
- Wszystko to **zostaje, ale nie jest rozwijane**. Nie usuwać.

## 13. Zasady dla nowego czatu

- Odpowiadać po polsku, krótko i prosto. Nie twierdzić niczego, czego się nie sprawdziło.
- **Nie ruszać** telewizora AV-2 (wzorzec), nie robić Części 9G, nie dodawać interakcji do `dron`/`ramie-kop3r`.
- Nie commitować `swiat/render_test.py` ani `swiat/test/`.
- Nie zmieniać świata w Blenderze bez polecenia (decimate wyłączony, tekstury nie zmniejszane).
- Po zmianach: `STAN-PRAC.md`, `AUDYT-WIZUALNY.md` §8 (dziennik), `"$FREEBUFF_BUN" tools/md-do-html.mjs`, commit + `git push origin main`.
- Stopka commita: `🤖 Generated with Freebuff` + `Co-Authored-By: Freebuff <noreply@freebuff.com>`.
- Pliki tymczasowe w temp i usuwać. Przy komputerze działać tylko przez narzędzia `computer`.
- „pracuj” to hasło zgody z `PLAN.md`/`STAN-PRAC.md` — nowy czat może zacząć pracę dopiero po nim.
- Nie robić nic, czego użytkownik nie poprosił. Zapytaj tylko wtedy, gdy nie da się kontynuować bez informacji.

## 14. Co nowy czat powinien zrobić na starcie

1. Przeczytać `MANIFEST-GRY.md` (ten plik) i `STAN-PRAC.md`.
2. Sprawdzić, czy Unreal Engine jest już zainstalowany (manifesty Epic, `LauncherInstalled.dat`) i ile jest wolnego miejsca.
3. Zapytać użytkownika, co robimy: instalacja UE / pobieranie assetów / projekt w UE / plan.
4. Nie ruszać zamrożonej gry w Three.js.

Gdy UE będzie zainstalowany, pierwszy krok to pusty projekt w UE 5 (Nanite + Lumen) i import jednej części świata z Blendera, żeby sprawdzić, jak wygląda i ile ma FPS.
