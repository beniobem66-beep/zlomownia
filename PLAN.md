# ZŁOMOWNIA — plan zmian (ustalenia z rozmowy)

**Nie robimy nic z tego, dopóki użytkownik nie napisze „pracuj”.**

> **Notka 2026-12-22:** wpisy poniżej są historyczne (stan 19–20.12.2026). Od tego czasu gra `index.html` ładuje 15 GLB z `models/` (Część 9I), powstało laboratorium i świat w Blenderze (`swiat/`). Aktualny stan prac: `STAN-PRAC.md`. Wpisy „index.html nadal nietknięty” dotyczą stanu sprzed 20.12.2026.

## Zmiany techniczne (ustalone)
- Ogrodzenia stref — zostają, podobają się.
- Śmieci w każdej strefie: znacznie więcej niż teraz, złom **skończony** (bez respawnu). Ilość tak dobrana, żeby przejście zajęło **20–40 h**.
- **Hałdy w każdej strefie**: złom i plastik leżą jedne na drugich, nieregularnie (nie proste rzędy). Zniszczenie przedmiotu na dole → wszystko wyżej traci podparcie i spada, może się przewrócić i oprzeć na resztkach.
- Spadające przedmioty nie robią krzywdy, ale **mogą zasypać gracza** — gracz się wykopuje ciosami.
- **Dwa surowce w plecaku (dwa liczniki)**: złom i plastik.
- Plastik to osobny surowiec (butelki, kanistry, krzesła, beczki plastikowe, obudowy).
- **Drzewko technologiczne**: drzewiaste, podzielone na sekcje; każda sekcja daje coraz lepsze i szybsze zbieranie śmieci (podobnie jak w Lost Bitcoin).
- **Bez skomplikowania w stylu Satisfactory**: żadnych taśm, logistyki, układania linii produkcyjnych. Maszyny proste: wrzucasz surowiec (E) i dostajesz wynik.

## Propozycja sekcji drzewka (do potwierdzenia)
1. **Niszczenie** — siła ciosu, szybkość ciosów, zasięg, fala uderzeniowa, krytyki.
2. **Zbieranie** — plecak, magnes, szybkość ruchu, większy zasięg zbierania.
3. **Przetwórstwo** — piec na złom (tempo, wydajność monet), rozdrabniacz plastiku (tempo, zysk).
4. **Drony i automaty** — drony zbieracze/bojowe, samo-podawanie do pieca.
5. **Strefy** — przepustki otwierające kolejne ogrodzenia.
6. **Ekonomia** — monety, XP, lepsze ceny.

- Plastik idzie **prosto do rozdrabniacza za monety** (bez produktów).
- **Prasa, bloki i wieża zostają** (obok pieca na złom i rozdrabniacza plastiku).
- **Lepszy blok jest wart więcej** — bloki mają poziomy/jakość, lepsze dają więcej monet.

## Otwarte pytania
- Kolejność odblokowań: poziomy robota (XP) + monety, czy osobne klucze do stref w drzewku?

## Zmiany graficzne (lista użytkownika — do dopisania)
- Zasada: **każdą grafikę przerabiamy po kolei**. Modele nie mogą być zlepkiem prostych kul, walców i kwadratów — mają mieć zaokrąglenia, faktury, detale i czytelny kształt (styl podobny do Lost Bitcoin).
- Projekt nowych modeli powstaje najpierw w `katalog.html` (zestaw `?set=nowe` — **interaktywny podgląd 3D**: obrót myszką/palcem, zoom kółkiem, reset, auto-obrót, sylwetka człowieka 1,75 m do porównania skali). Do gry trafia po akceptacji i po „pracuj”.
- **Skala:** wymiary przedmiotów mają być realne względem siebie i względem postaci gracza (1 jednostka = 1 m). Np. telewizor ok. 0,59 × 0,59 m (z anteną ok. 1,04 m), pralka ok. 0,60 × 0,85 m, lodówka ok. 0,60 × 1,70 m. Każdy nowy model ma podane wymiary w panelu podglądu.
- Widok 3D: przedmiot jest dokładnie na środku ekranu (cel kamery = środek modelu), człowiek stoi z boku. Przyciski „Poprzedni/Następny” przełączają zaakceptowane modele.
- **Bez kabli, węży i rurek** przy nowych przedmiotach (ustalenie: szkoda czasu).
- **Wszystkie 26 nowych modeli (v2) jest gotowych w katalogu** (`katalog.html?set=nowe`, indeksy 0–25; arkusz zbiorczy: `katalog.html?set=nowe&arkusz=1`). Użytkownik przejrzy je dopiero po zrobieniu wszystkich.
- Lista nowych modeli (kolejność w podglądzie): Telewizor, Pralka, Lodówka, Kuchenka, Beczka, Skrzynia, Stary komputer, Transformator, Wrak auta, Czołg, Kontener (rdzawy/niebieski/zielony/żółty), Rdzeń reaktora, Prasa, Wieża z blokami, Terminal ZŁOM OS, Płonąca beczka, Dron, Ramię robota KOP-3R, Blok wieży, Kawałek złomu, Odłamek, Pendrive, Komputer z pendrive'em.
- Małe przedmioty (dron, złom, odłamek, pendrive) mają w podglądzie powiększenie ×2,5–×5 (opisane w panelu); realne wymiary podane przy każdym modelu.

## Poprawki graficzne v3 (20.12.2026) — po uwagach użytkownika
Użytkownik poprosił o bardziej realistyczne (mniej „generowane przez AI”) modele: **Wrak auta, Czołg, Prasa, Terminal ZŁOM OS, Płonąca beczka, Dron, Kawałek złomu, Odłamek, Pendrive, Komputer z pendrive'em**. Wszystkie zrobione od nowa w `katalog.html` (buildery z końcówką `R`, np. `buildAutoR`). `index.html` nadal nietknięty.
- **Wrak auta** — gładki profil nadwozia z zaokrągleniami, wyblakły zielono-niebieski lakier z rdzą, szyby w ramkach, chromowane listwy, klamki, lusterka, zderzaki, atrapa chłodnicy, reflektory, tablica rejestracyjna, felgi z pięcioma szprychami, jedno koło na flaku, wydech, dziury rdzawe. Wymiary ok. 450 × 168 cm (z lusterkami 196), wys. 149 cm.
- **Czołg** — gąsienice z ogniwami, 6 kół jezdnych na stronę, koło napędowe z zębami, koło napinające, błotniki, kadłub z pochyłym pancerzem, właz kierowcy, zapasowe ogniwa, reflektory w koszach, haki, skrzynki, beczki z paliwem, odlewana wieża z kopułką, peryskopami, dachem, lufa z wyrzutnikiem spalin i hamulcem wylotowym, numer taktyczny 317, wyrzutnie granatów, antena. Wymiary ok. 550 × 240 cm, wys. 165 cm (z anteną 240).
- **Prasa** — podstawa z kotwami, komora z otworem i sprasowaną kostką złomu, kolumny C-ramy z prowadnicami i śrubami, belka z taśmą ostrzegawczą, siłownik hydrauliczny z tłoczyskiem, płyta dociskowa z żebrami, pulpit z grzybkiem hamulcowym, przyciskami, wyświetlaczem, tabliczki ostrzegawcze, osłony wentylacyjne. Wymiary ok. 174 × 330 × 108 cm.
- **Terminal ZŁOM OS** — stopa z kotwami, cokół z rewizją, żółte wstawki, znak waluty, tabliczka, czytnik kart, drukarka pokwitowań, pochylony pulpit z klawiaturą i trackballem, monitor CRT z zakrzywionym ekranem i nową grafiką ekranu, gałki, diody, śruby. Wymiary ok. 92 × 145 × 85 cm.
- **Płonąca beczka** — beczkowata, przerdzewiała, okopcona u góry, obręcze, otwory wentylacyjne z blaskiem, popiół i żar, wygięte falujące płomienie w 3 warstwach (pomarańcz, żółć, jasny rdzeń), iskry. Wymiary: beczka 59 × 88 cm, z płomieniami ok. 170 cm.
- **Dron** — quadcopter: kadłub z osłoną i pomarańczową wstawką, akumulator z zatrzaskiem i diodą, GPS, anteny, gimbal z kamerą (pierścienie, obiektyw), 4 ramiona węglowe, silniki z dzwonami i diodami (przód jasne, tył czerwone), 2-łopatowe śmigła ze skrętem i pomarańczowymi końcówkami, płozy. Wymiary realne ok. 57 × 55 × 27 cm (podgląd ×2,5).
- **Kawałek złomu** — dwa poszarpane arkusze blachy (rdzawy + podgięty z resztkami farby), śruba z nakrętką, wygięty kątownik z wkrętami, nity, drobne odłamki. Wymiary realne ok. 31 × 30 cm (podgląd ×2,5).
- **Odłamek** — ostry odłamek zielonkawego szkła (z ekranu CRT) + drugi mniejszy, żółty i szary odłamek, okruchy. Wymiary realne ok. 25 × 22 cm (podgląd ×3).
- **Pendrive** — większy: czarny korpus, złote oprawki z przodu i z tyłu, złote paski, złoty pierścień, uszko na smycz, złote złącze USB z otworami. Wymiary realne ok. 12 × 3,7 × 1,9 cm (podgląd ×4).
- **Wymyślona waluta gry**: **kredyty złomowe**, znak **Ƶ** (Z z pionową kreską) — zielony na czarnym pendrive i na emblemacie terminala. Propozycja nazwy i znaku do akceptacji; łatwo zmienić w funkcji `drawZlot` / `currencyTex`.
- **Komputer z hubem USB** — stary komputer (ekran pokazuje odczyt 5 nośników), pendrive w przednim porcie, obok hub USB z 5 pendrivami, diodami i tabliczką.
- **Efekt znalezienia pendrive'a (do gry, przy „pracuj”)**: po znalezieniu/odczytaniu pendrive rozpada się na zielone cząstki w stylu Matrix (znaki Ƶ unoszące się i opadające, gasnące). W katalogu jest podgląd: przycisk „✦ Rozpad na cząstki” w widoku pendrive'a (`?set=nowe&i=24`).
- Zrzuty końcowe (1280×720): `katalog-auto-v3.png`, `katalog-czolg-v3.png`, `katalog-prasa-v3.png`, `katalog-terminal-v3.png`, `katalog-beczka-v3.png`, `katalog-dron-v3.png`, `katalog-zlom-v3.png`, `katalog-odlamek-v3.png`, `katalog-pendrive-v3.png`, `katalog-pendrive-rozpad-v3.png`, `katalog-komputer-v3.png`, `arkusz-nowe-v6.png`. Uwaga: dysk G: był chwilowo pełny, po sprzątaniu moich starych zrzutów roboczych zwolniło się miejsce.

## Wcześniejsza lista pomocnicza — techniczna (nadal do wyboru)
1. Skaner złomu. 2. Więcej typów śmieci i skrzynie z bonusami. 3. Zapis gry (localStorage). 4. Szybszy start.
5. Dekoracje w strefach. 6. Różne kolory stref. 7. Różnorodne góry śmieci. 8. Pomoc w pauzie. 9. Licznik postępu strefy. 10. Kroki i ambient. 11. Dalszy cel po wygranej.

---
Stan gry na 2026-12-19: `index.html` (pierwszoosobowa ZŁOMOWNIA), `lib/three.min.js`, `server.js` (podgląd 127.0.0.1:8137), `asteroid-miner.html` (stary clicker).

## Poprawki graficzne v4 (20.12.2026) — po uwagach do v3

Nowe buildery (w `katalog.html`, stare `…R` zostają nieużywane; `SETS.nowe` wskazuje na `…S`):
- **Wrak auta (`buildAutoS`)** — hatchback w stylu Poloneza: nadwozie z profilowanych przekrojów (loft, 4,50 × 1,68 × 1,43 m, antena do 164 cm), kabina ze szkła zwężająca się ku górze, malowany dach, słupki A/B/D jako pasy na bryle kabiny, zderzaki owijające narożniki, prostokątne reflektory, atrapa z listwami, tablice ZŁ 317K, lusterka, wycieraczki, antena, wydech, opony z profilu, stalowe felgi z otworami. Nowe tekstury: `carPaintSTex`.
- **Czołg (`buildCzolgS`)** — styl T-55 (5,85 × 2,40 m z działem): kadłub z płyt pancernych, 5 kół jezdnych z otworami, koło napędowe z zębami, koło napinające, gąsienice z osobnych ogniw (stadium z ogniw wzdłuż obwodu), błotniki ze skrzynkami i zapasowymi ogniwami, odlewana wieża (lathe z UV w metrach), jarzmo, lufa 100 mm z wyrzutnikiem spalin, kopułka dowódcy z DShK, właz ładowacza, reflektor IR, wyrzutnie granatów, uchwyty, brezent, antena, dwa zbiorniki paliwa z tyłu, numer 317. Nowe tekstury: `camoSTex` (ciemna kamuflaż 3-kolorowa, kafle 2,4 m).
- **Płonąca beczka (`buildPlonacaBeczkaS`)** — beczka jak v3, nowy ogień: 12 półprzezroczystych języków (tekstura `fireTex()` na czarnym tle + blending additive, bez widocznych krawędzi), animacja w `userData.tick(t)`: falowanie, kołysanie, drganie światła (PointLight), 70 iskier (Points z kolorami). Pętla widoku woła `itemGroup.userData.tick(t)`.
- **Pendrive (`buildPendriveS`)** — czarny korpus (`M7.pendriveBody`) + złote oprawki, znak Ƶ na podstawie `MeshBasicMaterial` (`M7.currencyDecal`), większe złącze USB-A (16,5 × 6,6 × 24 mm) z czarnymi otworami. Wymiary realne ok. 13,5 × 4,1 × 2,1 cm (podgląd ×4).
- **Rozpad pendrive'a** — zamiast natychmiastowego zaniku: płaszczyzny obcinające (`renderer.localClippingEnabled`) wycinają siatkę powoli z OBU końców do środka (5200 ms), a z miejsca cięcia uwalniają się cząstki (1400 punktów próbkujących powierzchnię modelu, glify Ƶ, additive, zanikają w locie). `window.__pendriveBurst(p)` (p 0..1) do ręcznych zrzutów.
- **Hub USB (`buildHubS`)** — stoi pionowo (ok. 30 × 14,5 × 10 cm): korpus z 5 gniazdami na górze, diody, tabliczka „HUB USB x5”, znak Ƶ, mata antypoślizgowa. 5 pendrive'ów wpiętych pionowo, znakami Ƶ do przodu (widoczne, gdy stoi się naprzeciw komputera).
- **Stanowisko (`buildKomputerS`)** — stalowe biurko (146 × 74 cm, blat 78 cm, rama malowana na zielono, półka, panel, tabliczka „STANOWISKO 01 • ZŁOMOWNIA”), na blacie stary komputer z pendrive'em w porcie (ekran „odczyt 5 nośników”) i hub z 5 pendrivami po prawej.

Uwagi techniczne:
- `loftMesh(stations, ringFn, mat, {caps, open})` — siatka z przekrojów, UV w metrach, normalne na zewnątrz; `barBox()` — pręty między punktami; `interpKeys()` — interpolacja profilu.
- Oświetlenie katalogu (hemi 0,95 + key 1,35 + ekspozycja 1,12) mocno rozjaśnia powierzchnie skierowane do góry — dlatego tekstury kamuflażu, lakieru i blatu są ciemniejsze niż „naturalne”.
- Nowe zrzuty (1280×720): `katalog-auto-v4.png`, `katalog-czolg-v4.png`, `katalog-beczka-v4.png`, `katalog-pendrive-v4.png`, `katalog-pendrive-rozpad-v4.png`, `katalog-komputer-v4.png`, `arkusz-nowe-v7.png`. Stare zrzuty v3 tych modeli usunięte.
- `index.html` nadal nie zmieniony — czeka na „pracuj”.

## Poprawki po uwagach do v4 (20.12.2026)

- **Samochód**: dach i słupki z tą samą teksturą lakieru co nadwozie (`M7.paintDS` = kopia `M7.carPaint` z `DoubleSide`, wspólna mapa — wcześniej osobny losowy wzór). Słupki A/D to teraz wąskie listwy przy krawędzi szyb (`IDX_R=[5,6,7]`, `IDX_L=[17,18,19]`) — wcześniej zasłaniały pół przedniej szyby i klapy. Dach przycięty symetrycznie (`slice(6,19)`). Mniej i ciemniejsze rdzawe plamy (7 zamiast 12, kolory 82/64/90). Zderzaki i opony mniej metaliczne i ciemniejsze, lusterka czarne i bliżej karoserii, listwy/drzwi/handles bliżej blachy (z s*0.838–0.839), luki w nadkolach mniejsze (RA 0.385).
- **Czołg**: koła końcowe nie przechodzą przez gąsienice — obręcz gąsienicy wokół koła napędowego r=0.26 (środek y=0.40), wokół koła napinającego r=0.225 (środek y=0.42); dyski kół mniejsze (0.185 / 0.165, zęby 0.195+0.0225). Błotniki podniesione na y=0.70, skrzynki i zapasowe ogniwa wyżej.
- **Beczka**: materiał płaszcza `DoubleSide` (kopia `M6.fireBarrel`) + ciemna wewnętrzna tuleja pod kołnierzem — środek nie jest już prześwitujący.
- **Pendrive (rozpad)**: klonowane materiały w trybie rozpadu mają `side = DoubleSide` — środek nie prześwituje w trakcie zanikania.
- **Hub**: naprawione wywołania `slabRR` z nadmiarowym argumentem (płyta podstawy i mata antypoślizgowa wcześniej nie były dodawane do grupy).
- **Stanowisko**: blat `slabRR` miał nadmiarowy argument `0` (blat i rama pod blatem nie trafiały do grupy — brakowało blatu!). Teraz blat 146 × 74 × 5 cm jest, ciemniejszy orzech (`deskTopSTex` tło `#1f150d`) z ciemną okuciną krawędzi (przód i boki).
- Zrzuty odświeżone: `katalog-auto-v4.png`, `katalog-czolg-v4.png`, `katalog-beczka-v4.png`, `katalog-pendrive-v4.png`, `katalog-pendrive-rozpad-v4.png`, `katalog-komputer-v4.png`, `arkusz-nowe-v8.png` (v7 usunięty).
- Pomysł na dalszą poprawę tekstur: pobrać zdjęciowe tekstury CC0 (ambientCG / Poly Haven, API działa) do `lib/tex/` zamiast rysowanych proceduralnie — do ustalenia z użytkownikiem.

## Tekstury zdjęciowe CC0 + przebudowa auta (20.12.2026)

- **Tekstury z bibliotek CC0 (Poly Haven)** w `lib/tex/`: `car-paint.jpg` (container_side), `tank-camo.jpg` (green_metal_rust), `barrel-steel.jpg` (rusty_metal_02), `desk-wood.jpg` (wood_table_001). Ładowane przez `photoTex(url, opts)` (rysuje zdjęcie na płótnie, opcjonalny filtr/obrót/`after`; `encoding = sRGBEncoding`, repeat).
  - `carPaintSTex` = zdjęcie zielonej blachy obrócone 90°, przyciemnione, + drobne rdzawe plamy (14 małych, alpha 0.30).
  - `camoSTex` = zdjęcie malowanej blachy + kamuflażowe plamy przez `multiply`; repeat 0.42.
  - `fireBarrelTex` = zdjęcie pordzewiałej blachy × `#9a6444` + okopcenie u góry i smugi sadzy.
  - `deskTopSTex` = zdjęcie drewna obrócone 90° (słoje wzdłuż blatu), przyciemnione.
- **`buildAutoS` przebudowany**:
  - przekrój nadwozia superelipsa n=6,5 (płaskie boki, równe „ramiona”), obsługa `NN=6.5`;
  - `bodyZ(x,y)` i `surfTopY(x,z)` — funkcje powierzchni nadwozia;
  - kabina (szyby) osadzona na linii pasa: `yB = TOP-0.03`, `wB = bodyZ(x,yB)-0.002` (wcześniej szyby wystawały poza obrys nadwozia o ~20 cm u dołu);
  - detale boczne jako wstęgi `ribbon()` na powierzchni: szwy drzwi (0.50, -0.18, -0.86), gumowa listwa boczna, klamki — nic nie wisi w powietrzu; usunięta pływająca listwa przy szybie;
  - zderzaki generowane po obrysie nadwozia na wysokości 0.475 (`bodyZ`), z zaokrągleniem narożników, przód od x=1.70, tył od x=-1.70; tablica przednia na x=2.228, tylna -2.162;
  - wydech: tłumik pod podłogą (-1.72, 0.29, -0.40), rura `pipe()` do wylotu (-2.245, 0.335, -0.445), uchwyt do podłogi;
  - lusterka na trójkącie drzwi (0.62, 0.94/0.965), obudowy czarne (`M7.mirrorHousing`), antena na błotniku wg `surfTopY(1.62, 0.735)`;
  - materiały ciemniejsze (przy nadświetlonym katalogu): `M7.bumper` 0x030405, `M7.seam` 0x020202, `M7.trim` 0x050505, `M7.exhaust` 0x0f0907, `M6.rustDark` 0x1c110b.
- Zrzuty: `katalog-auto-v4.png`, `katalog-czolg-v4.png`, `katalog-beczka-v4.png`, `katalog-komputer-v4.png`, `arkusz-nowe-v9.png` (v8 usunięty).

## Poprawki po uwagach do v4 — tekstury, licencje, auto, hub, stanowisko, systemy (20.12.2026)

- **Licencje i ładowanie tekstur (`lib/tex/`)**: potwierdzone CC0 1.0 (Poly Haven, https://polyhaven.com/license). Źródła, autorzy i użycie każdego pliku spisane w `lib/tex/SOURCES.md`. Nowe pliki: `painted-metal.jpg`, `metal-plate.jpg`, `rust-metal.jpg`, `plastic-worn.jpg`, `wood-planks.jpg`, `fabric-canvas.jpg`, `rubber.jpg` (usunięte nieużywane: `car-paint.jpg`, `leather-worn.jpg`).
  - `photoTex(url, opts)` ma teraz zapas `fallbackSurface()`: kolor + ziarno + smugi rysowane od razu na płótnie, podmieniane przez zdjęcie po wczytaniu; przy błędzie (`img.onerror`) zapas zostaje i jest ostrzeżenie w konsoli. Sprawdzone: brakujący plik → zapas (flagi `userData.fallback=true`, `loaded=false`, wiele barw w płótnie), poprawny plik → `loaded=true`.
- **Tekstury wszystkich modeli na zdjęcia CC0**: `rustTex` (kontenery, transformator, terminal, panele) = rusty_metal_04 + kolor; `plasticTex` = weathered_pvc_tank (rozmyty); `woodTex`/`plankTex` = brown_planks_09; `steelTex`/`grilleTex` = metal_plate_02; `machineYellowTex`/`M7.toolRed` = weathered_pvc_tank × kolor; `tireTex`/`M7.tire` = rubberized_track; `baleTex`/`carRustTex` = rusty_metal_04; `camoTex` = green_metal_rust; `hazardTex` = painted_metal_shutter + pasy; `M7.fabric` = hessian_230. Rysowane zostają tylko ekrany systemów, tablice, znak Ƶ, numery, tabliczki, klawiatura, cyfry, ogień/iskry.
- **Wrak auta (`buildAutoS`)**:
  - lakier: `carPaintSTex` = weathered_pvc_tank (blur 5 px) × wyblakły bordowy + rdzawe wykwity i rysy;
  - kabina przebudowana: malowana skorupa (dach + słupki A/B/D + ramki) z `paintDS`, a szyby to osobne, cienkie panele na skorupie (`cabinBand`, odsunięcie 4,5 mm) — koniec z przenikaniem i prześwitami od środka; podstawa kabiny 7 cm w nadwoziu (brak ciemnej linii między szybą a drzwiami); czarny słupek B i czarne listwy rynien dachu;
  - nadkola: gęstsze przekroje przy kołach (krok 2,5 cm), rant błotnika (`archFlare`), półokrągłe nadkole z ciemną ścianką, zawieszenie: amortyzator ze sprężyną śrubową, tarcza hamulca z zaciskiem, półoś (zamiast czarnych skrzynek za kołami);
  - światła: `lamp`/`tailLamp`/`amberLamp`/`reverseLamp` z emisją + delikatna poświata (plaszczyzny additive z `glowTex`);
  - felgi: otwory jako ciemne walce (widoczne), opony z teksturą gumy.
- **Hub (`buildHubS`)**: większy (mata 48 × 25 cm, korpus 41 cm, gniazda co 7,4 cm, pendrive'y ×1,25) — dobrze widoczny na biurku.
- **Stanowisko (`buildKomputerS`)**: obiekty stoją na skutej wysokości blatu (`surf = 77,8 cm`) — hub nie wchodzi już w blat; pod hubem szmata warsztatowa (`M7.fabric`); komputer z ekranem **ZŁOM OS 4.2** (`zlomOsScreenTex`: zakładki PRZEGLĄD/ZŁOM/OSIĄGNIĘCIA/NOŚNIKI/MAPA/FINANSE, złom przerobiony 1240 kg dziś, pasek poziomu, bloczki 86 szt., pendrive'y 23/60, rewiry 3/9 — następny Huta, osiągnięcia 7/24, zarobione Ƶ 14 820, komunikat); lepsza mysz obok klawiatury (`buildMouse`: korpus, szczelina przycisków, kółko); narzędzia na blacie (klucze płaskie, śrubokręty, puszka z wkrętami, zapasowy pendrive); pod blatem skrzynka z narzędziami (czerwona) i złom na półce (felga, wygięta rura, blacha, sprężyna, drobnica); stara opona na podłodze.
- **Prasa (`buildPrasaR`)**: konsola ma własny system **PRASA P-200** (`pressScreenTex`): nacisk 160 t, stan PRASOWANIE, pasek, cykl 1248, bloki dziś 86 szt., wydajność 412 kg/h, blok nr 86. `screenTex` (stare maszyny) pokazuje skrócony panel złomowiska.
- Zrzuty: `katalog-auto-v5.png`, `katalog-komputer-v5.png`, `katalog-prasa-v4.png`, `katalog-czolg-v5.png`, `katalog-beczka-v5.png`, `katalog-terminal-v4.png`, `arkusz-nowe-v10.png` (starsze wersje usunięte). `index.html` nadal nietknięty — czeka na „pracuj”.

## Przygotowanie pod Steam (do ustalenia po „pracuj”)

- Gra to obecnie czysty HTML + Three.js + Bun (`server.js`). Na Steam może działać jako aplikacja desktopowa: opakowanie w **Electron** albo **Tauri** (albo NW.js), w środku ten sam `index.html`, pliki `lib/` i tekstury.
- Integracja ze Steam: Steamworks SDK przez dodatek (np. `steamworks.js` dla Electrona) — osiągnięcia, Steam Cloud na zapis gry, warsztat (modowanie), statystyki. Wymaga konta Steamworks (opłata Steam Direct 100 USD) i zgody na build.
- Wymagane zmiany w kodzie (po „pracuj”): oddzielić logikę gry od HTML (moduły), zapis gry do pliku/`localStorage` z wersjonowaniem, ustawienia (rozdzielczość, pełny ekran), obsługa padów, bundling i ikona. Kod jest już w większości „webowy” — nie trzeba go przepisywać od zera, tylko przenieść i opakować.
- Możliwe też: najpierw wydać przez przeglądarkę (itch.io/Web), a na Steam przenieść to samo później.

## Telewizor CRT v3 — wzorzec jakości (katalog, tylko model testowy)
- Przebudowany wyłącznie `NEW_DEFS.tv` w `katalog.html` (gra `JUNK_DEFS.tv` w `index.html` bez zmian).
- Realne wymiary 1:1 (bez skalowania w `SETS.nowe`): obudowa 64 × 48 cm, głębokość ok. 37 cm, z anteną ok. 105 cm; usunięto `scale: 0.52` i drewniany cokół.
- Obudowa: pożółkły, używany plastik (`tvShellTex`: zdjęcie `plastic-worn.jpg` CC0 × kolor + plamy, przetarcia, zarysowania), ciemna ramka kineskopu, ciemniejszy panel sterowania, osobne materiały dla szkła (ekran), chromu, metalu szczotkowanego, przycisków, gumy.
- Kineskop 4:3 (ok. 44 × 32 cm): wybrzuszony `curvedPanel(0.467, 0.35, 0.030)`, krawędzie schowane pod ramką (bez szczelin). Ekran: `tvScreenTex()` 640×480 rysowany lokalnie na canvas (pasy testowe SMPTE, siatka, okrąg, OSD „AV-1 KANAŁ 03 / ZŁOMOWNIA TV 14:32”, śnieg analogowy, pasmo zakłóceń, scanlines, winieta, odbicie szkła) + `emissiveMap` (emissiveIntensity 0.62) + miękka poświata additive `tvGlowTex()` (opacity 0.42). Zero pobierania z internetu.
- Detale: 11 szczelin wentylacyjnych na górze, 5 na każdym boku, żebro na bokach, kratka głośnika (foto `metal-plate.jpg` + szczeliny, `tvGrilleTex`), 2 radełkowane gałki z chromowanym pierścieniem i białym wskaźnikiem, rząd 3 przycisków, tabliczka „AV-1” (`signTex`), dioda LED, gniazdo słuchawkowe, dolna listwa metalowa ze śrubami, 4 stożkowe nóżki z gumą.
- Tył: zwężający się kaptur kineskopu (`loftMesh` z zaokrąglonych przekrojów) z matowym, przykurzonym plastikiem (`tvRearTex`, UV z ustalonym obwodem bazowym — bez smug), tabliczka znamionowa (`tvLabelTex`) i 2 śruby. **Przewód zasilający całkowicie usunięty** (geometria, wtyczka, materiały; telewizor „bezprzewodowy”).
- Sprawdzone: przód, tył, oba boki, góra, zbliżenie ekranu i panelu sterowania; brak błędów konsoli; brak przenikania widocznego w kadrach.
- Zrzuty: `katalog-tv-v3.png` (3/4), `katalog-tv-v3-przod.png`, `katalog-tv-v3-ekran.png`, `katalog-tv-v3-tyl.png`, `katalog-tv-v3-bok.png`, `katalog-tv-v3-sterowanie.png`. Stary `katalog-tv-v2f.png` usunięty (jest w historii git i w kopii zip).

## Telewizor CRT v4 — audyt, poprawki, GLB i podgląd 3D
- Tylna obudowa: usunięto wpuszczoną ramkę (powodowała „wklśnięcie”); kaptur kineskopu (`loftMesh`, 10 przekrojów, 32 punkty obwodu) startuje teraz z tylnej ściany obudowy (wąski szew na obwodzie) i łagodnie zwęża się do płaskiej ścianki 23,6 × 16,4 cm z tabliczką (9 × 5,2 cm) i 2 śrubami. UV z ustalonym obwodem bazowym, kapsel próbkuje środek faktury.
- Rama i panel: rama ekranu 53 × 40 cm (x −0,330..0,220, y 0,112..0,532), panel sterowania x 0,228..0,326 — 8 mm odstępu, brak przenikania i szczelin; elementy panelu przeliczone względem osi `PX = 0,277`; ramka nie wychodzi ponad obudowę (0,532 < 0,538).
- Boki: zamiast doklejonej ciemnej płytki — pokrywa serwisowa z tego samego tworzywa co obudowa (4 mm wypukłości, zaokrąglone krawędzie) z 2 śrubami; nad nią 4 szczeliny wentylacyjne.
- Nogi: 4 szt. (bez duplikatów) w punktach (±0,245; 0,040) i (±0,245; −0,090), z kołnierzem montażowym wpuszczonym w spód obudowy, chromowanym pierścieniem, stożkiem i gumową stopką; L=0.
- Wymiary: 64 × 48 cm, z anteną ok. 105 cm, głębokość ok. 38 cm.
- GLB: `models/telewizor-av1.glb` (1,26 MB, 120 siatek, 9488 trójkątów, 16 materiałów, 10 tekstur osadzonych, bez zewnętrznych URI) — wyeksportowany z `NEW_DEFS.tv` przez `GLTFExporter` r128 (bezpośrednio z przeglądarki, ten sam kod co katalog).
- Podgląd: `tv-3d.html` (Three.js r128 + `lib/GLTFLoader.js` + `lib/OrbitControls.js`): obrót 360°, zoom, przesuwanie, widoki Przód/Tył/Lewy bok/Prawy bok/Góra/Dół, oświetlenie WŁ/WYŁ, materiały WŁ/WYŁ (tryb geometrii `MeshNormalMaterial`), siatka WŁ/WYŁ, auto-obrót, reset. Wczytuje dokładnie `models/telewizor-av1.glb`.
- Zrzuty: `tv-v4-*.png` (+ `tv-zrzuty.html` — katalog zrzutów). Stare `katalog-tv-v3*.png` usunięte (są w historii git).
- Kontrola: przód, tył, lewy/prawy bok, góra, dół (nogi), zbliżenie sterowania, zbliżenie tyłu, przejście przód–tył, siatka 3/4 i tył; brak błędów konsoli; liczba siatek i trójkątów w podglądzie = eksport (120 / 9488).

## Telewizor CRT AV-2 — etap 2: audyt geometrii, materiały, GLB AV-2
- Audyt geometrii (pomiary w przeglądarce na zbudowanym modelu): 0 zduplikowanych brył (brak z-fighting), 0 zdegenerowanych trójkątów, kaptur kineskopu 0 otwartych krawędzi, tylko 1 materiał przezroczysty (poświata ekranu additive, depthWrite=false); wszystkie pozostałe materiały opaque, depthWrite=true, side=FrontSide.
- Poprawki geometrii: panel sterowania zwężony do 92 mm i przesunięty na PX=0,280 → odstęp od ramy 8 mm (x 0,228..0,332, rama do 0,220); elementy panelu przeliczone (gałki ±0,0205, przyciski ±0,0285, kratka 80 mm, plakietka 64 mm); ekran wybrzuszony 0,026 (środek z=0,102 < przód ramy 0,104 — nie wystaje); tabliczka znamionowa to teraz lita płytka 94 × 56 × 3 mm (BoxGeometry, 5 boków ciemny plastik + przód `AV2_label_rear`) wpuszczona 0,8 mm w tylną ściankę kaptura (z −0,2762..−0,2732, kaptur −0,274), w pełni nieprzezroczysta; pokrywy boczne cofnięte do x ±0,332 (6 mm wypukłości), śruby ±0,341; kratki wentylacyjne z realną głębią: góra 11 szczelin + 10 żeber z tworzywa (6 mm głębokości), boki 4 szczeliny + 3 żebra; dioda LED ma własny materiał `AV2_led_red` (koniec współdzielenia z M2.led).
- Materiały AV-2 (16, wszystkie nazwane, trafiają do GLB): `AV2_ABS_shell` (pożółkły ABS, foto plastic-worn CC0 × #b0a58e, żółknięcie, przetarcia, drobne rysy, rough 0.56), `AV2_ABS_rear` (matowy tył #8a8172, rough 0.66), `AV2_ABS_bezel` (#45413a, rough 0.50), `AV2_ABS_panel` (#4d4942, rough 0.52), `AV2_ABS_button` (#d2c9b2, rough 0.38), `AV2_bakelite_knob` (nowa tekstura `tvKnobTex`, rough 0.36, metal 0.12), `AV2_glass_screen` (szkło kineskopu: rough 0.09, metal 0.06, emissiveMap + emissiveIntensity 0.55, opaque), `AV2_emissive_glow` (poświata additive 0.42), `AV2_grille_metal` (foto metal-plate CC0 + szczeliny), `AV2_metal_chrome` (rough 0.28, metal 0.90), `AV2_metal_brushed` (rough 0.40, metal 0.80), `AV2_plastic_dark`, `AV2_rubber` (rough 0.95), `AV2_label_rear`, `AV2_label_brand`, `AV2_led_red`.
- Tekstury: lokalne (canvas rysowany w kodzie + zdjęcia CC0 z `lib/tex/`), zero pobierania z internetu; w GLB 11 tekstur osadzonych (brak zewnętrznych URI). Napisy na ekranie, tabliczce i plakietce zmienione na „AV-2”.
- GLB: `models/telewizor-av2.glb` (1,28 MB, 136 siatek, 9690 trójkątów, 16 materiałów, 11 obrazów w środku) — eksport z `NEW_DEFS.tv` przez `GLTFExporter` r128; `models/telewizor-av1.glb` zachowany.
- Podgląd `tv-3d.html` wczytuje `models/telewizor-av2.glb` (wczytane: 141 siatek po podziale płytki tabliczki na 6 prymitywów, 9690 trójkątów, 16 materiałów, konsola bez błędów). Galeria `tv-zrzuty.html` → 16 zrzutów `tv-v5-*.png` (przód, tył, lewy/prawy bok, góra, dół, 45° przód, 45° tył, zbliżenie sterowania, zbliżenie ekranu, zbliżenie tabliczki, 3 warianty światła, 2 siatki). Stare `tv-v4-*.png` zachowane.

## Poprawka AV-2: prześwit tyłu pod tabliczką (zgłoszenie użytkownika)
- Przyczyna: w `loftMesh` kapsel końcowy kaptura (płaska ścianka tylna) miał odwrócone normalne (średnie nx ≈ −0,002 zamiast +x). Przy `side=FrontSide` od tyłu był niewidoczny — widać było wnętrze i teksturę ekranu pod płytką.
- Poprawka w `NEW_DEFS.tv` (nie w współdzielonym `loftMesh`): po zbudowaniu kaptura ścianki trójkątów kapsla tylnego są odwracane, potem `computeVertexNormals()`. Powierzchnia boczna kaptura bez zmian (648/648 trójkątów na zewnątrz). Kapsel tylny: nx = +0,0021 (na zewnątrz, do tyłu).
- Ponowny eksport `models/telewizor-av2.glb` (1 293 736 B, 136 siatek, 9690 trójkątów) i nowe zrzuty: `tv-v5-tyl.png`, `tv-v5-tyl45.png`, `tv-v5-tyl-tabliczka.png`, `tv-v5-siatka-tyl.png` oraz dwa nowe widoki od dołu: `tv-v5-tyl-spod.png`, `tv-v5-tyl-spod2.png` (dodane do `tv-zrzuty.html`).

## Laboratorium 3D (etap: audyt wszystkich modeli)
- Powstało stałe laboratorium `models-lab.html` + manifest `models/biblioteka.json` (38 pozycji: 26 modeli nowych + 12 starych wersji). Wyeksportowano GLB i miniatury wszystkich modeli z katalogu (polecenia przez przeglądarkę, `GLTFExporter` r128).
- TV AV-2: pierwszy model z panelem interakcji (zasilanie, kanały 1-3, jasność) działającym na materiale ekranu w GLB. Pozostałe modele: status „OCZEKUJE NA AUDYT”, interakcje tylko jako lista zaplanowana (bez atrap).
- Następnie: inwentaryzacja, audyt po kolei (8 widoków, światło, normalne, siatka), poprawki i aktualizacja biblioteki po każdym modelu.

## ZADANIE ZAPISANE (do realizacji): automatyczny system zrzutów kontrolnych, galerii i weryfikacji modeli 3D
- Cel: stała funkcjonalność laboratorium `models-lab.html` — automatyczne generowanie, przechowywanie, udostępnianie i przeglądanie zrzutów kontrolnych wszystkich modeli (istniejących, nowych i poprawionych wersji).
- Widoki obowiązkowe każdego modelu (PNG): front, rear, left, right, top, bottom, front-45, rear-45, left-45, right-45, details, wireframe, normals, materials, interior (interior tylko gdy model ma wnętrze/elementy ukryte; brak -> oznaczyć jako niedostępny, bez fikcyjnych obrazów).
- Kamera: rzeczywisty bounding box, środek bryły, proporcje obrazu, cały model w kadrze z marginesem; widoki ortograficzne: front/rear/left/right/top/bottom; perspektywiczne: 45° i details; neutralne tło i równomierne światło; bez lustrzanego odbicia.
- Pliki: `screenshots/ID_MODELU/{front,rear,left,right,top,bottom,front-45,rear-45,left-45,right-45,details,wireframe,normals,materials,interior}.png` (ID z manifestu). Rozdzielczość min. 1280×960.
- Laboratorium: przycisk `GENERUJ ZRZUTY KONTROLNE` (pojedynczy model) + generowanie całej biblioteki kolejno; pasek postępu, licznik, błędy, ponawianie, pomijanie aktualnych; sekcja `ZDJĘCIA KONTROLNE` z galerią, powiększaniem, nazwą widoku, ID, wersją GLB, datą, oznaczeniem nieaktualnych.
- Manifest `models/biblioteka.json`: informacje o zrzutach (ID, nazwa, wersja GLB, data, lista widoków, status, wersja modelu, publiczne adresy PNG, adres galerii modelu). Wykrywanie nowej wersji GLB (suma kontrolna/numer wersji) -> stare zrzuty nieaktualne, nie pokazywać jako dokumentacji nowej wersji.
- Linki: `models-lab.html#id=ID` oraz `models-lab.html#id=ID&view=WIDOK`; po otwarciu: ID -> manifest -> załaduj model -> wybierz widok/galerię -> pokaż nazwę, ID, wersję, czy zrzuty aktualne; złe ID -> komunikat; zły widok -> lista dostępnych. Przyciski `KOPIUJ LINK DO MODELU`, `KOPIUJ LINK DO GALERII`, `KOPIUJ LINK DO WIDOKU`. Bezpośrednie publiczne URL PNG (działające przez GitHub Pages, bez interakcji).
- Publikacja: zrzuty generuje przeglądarka, zapisuje się je w repozytorium; mechanizm: pobranie paczki ZIP lokalnie + eksport plików do katalogu do repo + aktualizacja manifestu po publikacji; bez tokenów w HTML/JS. Nie udawać publikacji, jeśli tylko lokalnie.
- Testy: telewizor AV-2, stary transformator, model z dużą liczbą elementów, model z wnętrzem; otwieranie po ID, widok z URL, kopiowanie linków, bezpośredni PNG, odświeżenie, galeria z linku zewnętrznego; potem pozostałe modele. Raport: liczba modeli/zrzutów, komplet, widoki niedostępne, wykrywanie nieaktualnych, galeria, ZIP, linki, publiczne adresy, błędy.
- Zasady: nie przebudowywać laboratorium od zera, nie zmieniać geometrii przy zrzutach, nie podłączać modeli do `index.html`, nie usuwać modeli/starych wersji, nie zmieniać statusów zatwierdzenia, nie tworzyć drugiej listy modeli; zgodność z Three.js r128.
- Blender (5.3.1, `G:\blender\blender.exe`, tryb `--background`): niezależna kontrola geometrii/normalnych/materiałów/UV/wnętrza i dodatkowe zrzuty; naprawy tylko w kodzie źródłowym (`katalog.html`, `NEW_DEFS`), jedno źródło prawdy: gra/katalog/laboratorium = ten sam GLB.
- Status: ZREALIZOWANE (commit `574342e`): zrzuty 533 PNG dla 38 modeli, galeria, linki, ZIP, manifest, publiczne adresy sprawdzone; helper lokalny `tools/lab-save.mjs`, wykrywanie zmian `tools/update-manifest.mjs`, kontrola `tools/blender-check.py`.

## Pełne zadanie (Części 1–13) — ZAPISANE, statusy częściowe

- **Pełna treść polecenia użytkownika (Części 1–13) z oznaczeniami ✅ ZROBIONE / 🟡 CZĘŚCIOWO / ⬜ DO ZROBIENIA: `ZADANIE-AUDYT-LAB.md`.**
- Audyt wg punktów Części 2 (A geometria, B normalne i prześwity, C kolizje, D materiały, E wygląd) jest zrobiony tylko częściowo: A/D/E wstępnie w `AUDYT-CZESC2.md`, brak pełnego B, C i pełnej oceny E. Nowe pomiary: `audit/audyt-<id>.json`, `audit/glb-<id>.json`, skrypt `tools/blender-audyt.py`.
- Do zrobienia m.in.: dokończenie inwentaryzacji (użycie w grze), pełny audyt A–E i raport wg Części 4, poprawki modeli wg kolejności, interakcje urządzeń w laboratorium (Część 9 H), raport końcowy laboratorium (Część 10).

## Część 2 — audyt wszystkich 38 modeli (ZREALIZOWANE CZĘŚCIOWO)

- Raport: `AUDYT-CZESC2.md` (tabela 38 modeli, statusy ZATWIERDZONY / DROBNE POPRAWKI / DO PRZEBUDOWY / STARA WERSJA, ustalenia zbiorcze, kolejność poprawek).
- Dane Blendera: `audit/blender-<id>.json` (38 plików, skrypt `tools/blender-check.py`, generator raportu `tools/raport-audytu.mjs`).
- Wynik: 16 ZATWIERDZONY, 10 DROBNE POPRAWKI, 0 DO PRZEBUDOWY, 12 STARA WERSJA (archiwum); statusy zapisane w `models/biblioteka.json`.
- Następny krok: poprawki wg kolejności z raportu (G1 nazwy materiałów w GLB → plonaca-beczka → beczka → pralka → auto → czolg/stanowisko-komputer → dron → komputer → terminal → transformator), po każdej: kod → GLB → Blender → manifest → zrzuty → wpis w raporcie.
- Odłożone przez użytkownika: płomienie `plonaca-beczka` i animacja ognia, rozpadanie `pendrive` — do zrobienia później w laboratorium (włączanie w podglądzie).

## POMYSŁ (rozmowa 20.12.2026, do decyzji) — 10 mln złomu w grze

Status: **pomysł, nic nie realizowane**. Gra ma wyjść na PC / Steam.

- **Cel:** w grze ma być około 10 mln sztuk złomu, widocznych stale na mapie.
- **Wartość wg wielkości modelu:** odłamek 1, kawałek złomu 2, komputer 3, dron 3, skrzynia 3, beczka 4, telewizor 4–5, kuchenka 4–5, pralka 5–6, lodówka 5–6, ramię KOP-3R 5, transformator 7, terminal 8, rdzeń reaktora 10, kontener 15, stanowisko-komputer 15, prasa 20, wieża z blokami 25, auto 40, czołg 50.
- **Drobny złom w tle (10 mln sztuk):** generowany z ziarna, rysowany jako instancje prostych kształtów (1 kształt × tysiące pozycji = jedno polecenie dla karty), cały czas widoczny; licznik zbiera go, ale bez szczegółów. Gra waży mało, bo pozycje liczy kod, a nie plik.
- **Duże modele (26 naszych GLB):** tylko blisko gracza, jako prawdziwe modele (komputer, pralka, auto, czołg); rozbite dają punkty wg wielkości.
- **Licznik:** suma sztuk × wartość, bez mnożników stref (do ustalenia, czy bez).
- **Do decyzji:** czy świat jest strumieniowany kawałkami, czy wszystko widoczne stale; wartości progowe; kiedy robić (teraz idzie Część 9H w labie, potem modele do gry czekają na „pracuj”).
- Dotyczy `index.html` — bez „pracuj” nie ruszać.

## POMYSŁ (rozmowa 20.12.2026, do ustalenia w odpowiednim momencie) — menu, ustawienia, zapis

Status: **początkowy zamysł, nic nie realizowane**. Standard gry PC na Steam. Zasada: każde ustawienie musi działać w grze; czego nie ma w grze, tego nie ma w menu.

- **Menu główne** (na tle żywej scenki 3D, kamera obraca się powoli): Kontynuuj (poziom i strefa zapisu) · Nowa gra (potwierdzenie, jeśli jest zapis) · Wczytaj grę · Ustawienia · Jak grać · Autorzy / Podziękowania · Wyjście.
- **Pauza (Esc):** Wracam · Zapisz · Wczytaj · Ustawienia · Menu główne · Wyjście. Teraz Esc tylko zwalnia kursor — na PC ma otwierać pauzę.
- **Ustawienia — Grafika:** jakość (niska / średnia / wysoka / ultra → cienie, mgła, liczba złomu w tle, jakość tekstur) · tryb okna (okno / pełny ekran / borderless, osobno rozdzielczość i odświeżanie) · limit klatek (30 / 60 / 120 / bez limitu) · VSync · jasność · pole widzenia (60–100°) · skala renderowania (50–100%).
- **Ustawienia — Dźwięk:** głośność główna, muzyka, efekty, otoczenie — każda osobno.
- **Ustawienia — Sterowanie:** czułość myszy, odwrócenie osi Y, przypisanie klawiszy (każda akcja); pad — później.
- **Ustawienia — Rozgrywka:** podpowiedzi na ekranie wł./wył. · autozapis wł./wył. · trudność / obrażenia (jeśli taka mechanika wejdzie).
- **Ustawienia — Ekran:** znacznik FPS wł./wył. · rozmiar interfejsu HUD (80–120%).
- **Język:** odrzucone — bez wyboru języka, gra po polsku; angielski ewentualnie przed wydaniem na Steam, bez zmiany menu.
- **Zapis gry:** autozapis co jakiś czas i po ważnych wydarzeniach + 3 sloty ręczne + kopia zapasowa; w folderze użytkownika (Windows: Dokumenty/ZŁOMOWNIA lub AppData), nie w localStorage. Teraz zapisu w grze nie ma.
- **Do ustalenia:** nazwy jakości, dokładne wartości suwaków, czy trudność wchodzi, kiedy robić (teraz idzie Część 9H w labie, potem modele do gry czekają na „pracuj”).

## POMYSŁ (rozmowa 20.12.2026, do ustalenia) — WIZJA ŚWIATA I ŚRODOWISKA GRY

Pełny tekst użytkownika: **`WIZJA-SWIATA.md`** (15 rozdziałów: wizja, układ świata, centralna baza, 4 strefy, sterty i ukryte znaleziska, krajobraz za mapą, cykl dnia i nocy, pogoda, oczyszczanie i powrót przyrody, spójność modeli, wydajność, zasady realizacji).

- Status: **pomysł, nic nie realizowane**. Nie ruszać `index.html` bez „pracuj”.
- Główne zasady: stylizowany realizm; inspiracje Scrap Scrap i Lost Bitcoin; 4 pierścieniowe strefy z własną tożsamością (nie tylko kolor ziemi); centralna baza = przyjazna osada przemysłowa od początku; oczyszczanie każdej strefy osobno 0–100% i zapisywane; noc z prawdziwymi światłami; pogoda tania (bez ciężkiego postprocessingu); krajobraz za mapą w 3 planach głębi; Three.js r128, instancing, LOD, mało świateł; praca etapami, bez przebudowy od zera.
- **Pytania otwarte:** licznik 10 mln złomu (osobna rozmowa); FPS zmierzyć na zwykłym komputerze; czy styl zostaje przy teksturach zdjęciowych CC0; kolejność prac do ustalenia (propozycja: analiza `index.html` → krajobraz + cykl dnia → oczyszczanie z zapisem → strefy i baza → sterty → pogoda).
- Docelowo aplikacja na komputer (Electron już jest: `electron/main.cjs`, `package.json`, `npm start` / `dist/win-unpacked/ZŁOMOWNIA.exe`), nie tylko przeglądarka.
- Dotyczy `index.html` — bez „pracuj” nie ruszać.

## POMYSŁ (rozmowa 20.12.2026, do ustalenia) — system pendrive'ów

Status: **początkowy zamysł, nic nie realizowane**. Teraz w grze jest jeden pendrive (z komputera ze złotym słupem w Strefie wojskowej, Lv 5), zanoszony do terminala → ekran wygranej. Docelowo: system w skali 10 mln złomu.

- **Liczba:** przy 10 mln złomu kilka tysięcy pendrive'ów, np. ok. 3000 na całą grę (~1 na 3300 sztuk złomu). Większość w Głębinach i Strefie przemysłowej (stare komputery, serwery, biura), mniej w Strefie 1.
- **Wygląd:** wszystkie wyglądają tak samo — nie wiadomo, który jest który, dopóki nie sprawdzi się na terminalu.
- **Skąd wypadają:** z komputerów, terminali, serwerów, skrzyń i sejfów; część luźno w gruzie, część pod warstwami stert.
- **Zawartość (3 rodzaje):** śmieć (większość — stare zdjęcia, CV, projekty, memy, backupy); cenny, ale nie ten (nagroda: monety, złom, ulepszenie albo fragment historii/poszlaka); prawdziwy portfel — jeden na całą grę, tylko on kończy główny cel.
- **Sprawdzanie na terminalu (ZŁOM OS):** skan jednego (2–3 s, pełna zawartość, na początku gry) · **skan hurtowy** (garść np. 50 sztuk naraz, lista: ile śmieci, ile ciekawych, ile do sprawdzenia) · **autoskan** (ulepszenie terminala — sam sprawdza wszystko, co przyniesiesz).
- **Poszlaki:** prawdziwy portfel jeden, gdzieś wśród tysięcy. Każdy pendrive ma metadane (rok, etykieta, właściciel), a w świecie są poszlaki (notatki, e-maile, wpisy w ZŁOM OS), np. „portfel zgubiony w 2013, pendrive z naklejką BACKUP” — zawężają szukanie z tysięcy do kilkunastu pasujących.
- **Liczniki na HUD:** znalezione / sprawdzone / pasujące do poszlak. Archiwum na terminalu z wyszukiwaniem (żeby nie sprawdzać drugi raz).
- **Prawdziwy portfel:** może być wszędzie, nie musi być w ostatniej strefie (do ustalenia: poszlaki czy czysta loteria). Komputer ze złotym słupem to wskazówka, nie gwarancja.
- **Zapis:** które pendrive'y sprawdzone i który był prawdziwy — do zapisu gry (zapisu jeszcze nie ma).
- **Do ustalenia:** dokładna liczba; poszlaki czy loteria; czy śmieci można sprzedawać hurtem (np. 1–5 monet za sztukę); autoskan jako ulepszenie za monety; kiedy robić.
- Dotyczy `index.html` — bez „pracuj” nie ruszać.
