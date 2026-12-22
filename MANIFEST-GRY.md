# MANIFEST GRY ZŁOMOWNIA — opis gry, jakiej chce użytkownik

> Zapisane 2026-12-22. **Nowy czat czyta to na starcie.**
> Gra jest robiona **OD NOWA w Unreal Engine 5**. Stara gra w Three.js jest zamrożona — nie przenosić jej kodu i nie rozwijać jej.
> Ten plik mówi tylko, **jaka ma być gra, jakie modele i assety chce użytkownik i co ma być w grze**. To nie jest raport z prac.

---

## 1. Najważniejsze: kierunek i grafika

- **Silnik: Unreal Engine 5.** Gra od zera.
- **Grafika ma być realistyczna i bardzo szczegółowa.** Użytkownik chce modele „realistyczne i bardzo szczegółowe”.
- Użytkownik odrzucił prostą grafikę: „widac jak by to dziecko robiło prosta grafika”, „wszystko to proste modele”, „wszędzie”.
- Modele **nie mogą być zlepkiem prostych kul, walców i kwadratów**. Mają mieć:
  - prawdziwe zaokrąglenia (a nie kanciaste),
  - faktury i tekstury (zdjęciowe, PBR),
  - dużo detali (śruby, klamki, szczeliny, ślady użytkowania),
  - czytelny kształt i realne proporcje (1 jednostka = 1 m).
- **Assety mają być darmowe** — z darmowych bibliotek modeli i assetów (lista w rozdziale 4).
- **Wszystkie modele mają mieć jeden styl.** Nie mogą wyglądać jak assety z różnych gier.
- Modele mają wyglądać na **stare, porzucone, używane**: wyblakły lakier, rdza, brud, odpryski farby, zacieki, wytarte krawędzie, ślady eksploatacji. Nie „czyste i nowe”.
- W UE 5 włączyć **Nanite** (szczegółowe siatki) i **Lumen** (realistyczne światło, cienie i odbicia).
- Kamera: **z pierwszej osoby**. Gracz ma mieć ciało z rękami i nogami (widoczne, gdy patrzy w dół).

## 2. Gra — co to jest

ZŁOMOWNIA to gra pierwszoosobowa (FPP) na PC, docelowo na Steam. Gracz jest złomiarzem na wielkim złomowisku. Zbiera złom, rozbija przedmioty ciosami, przetwarza surowiec, kupuje ulepszenia i oczyszcza kolejne strefy. Świat wokół stopniowo odzyskuje życie: z szarego, ponurego złomowiska zmienia się w zielony, słoneczny i przyjazny teren.

Inspiracje:
- **Scrap Scrap** — stopniowa przemiana zniszczonego terenu w zielone, przyjazne miejsce.
- **Lost Bitcoin** — wielkie skupiska złomu, ukryte miejsca, zasypane konstrukcje, wartościowe znaleziska.

Najważniejsza idea: **gracz widzi efekty swojej pracy nie tylko w monetach i ulepszeniach, ale w wyglądzie świata, który sam pomógł odbudować.**

Gra ma być **prosta w kodzie i mechanikach, ale z realistyczną grafiką.**

## 3. Świat — układ, strefy i baza

Jeden spójny świat (nie osobne mapy). Układ: **centralna baza** i **4 pierścieniowe strefy** dookoła niej. Strefy otwierają się z postępem gracza (przepustki / ogrodzenia).

Każda strefa ma **własną tożsamość**: charakterystyczne obiekty, inne rodzaje złomu, własną architekturę, podłoże, roślinność, oświetlenie i atmosferę. Nie wystarczy zmienić koloru ziemi.

### Centralna baza — przyjazne centrum życia

Od początku przyjazna, uporządkowana, jak **mała osada przemysłowa** albo centrum odzysku surowców. Nie pusty plac z kilkoma maszynami.

Elementy w bazie:
- warsztaty i garaże, magazyny i hale, budynki użytkowe, punkty handlowe i miejsca obsługi;
- drogi, alejki, place, ogrodzenia, bramy, oznaczenia;
- lampy, latarnie i oświetlenie budynków (**mają naprawdę świecić**);
- drzewa, krzewy, donice, małe ogródki, dekoracje przemysłowe;
- przewody, rury, instalacje, pracujące maszyny, kominy z dymem;
- pojazdy, roboty, NPC (jeśli to nie obciąży gry), dźwięki warsztatów i maszyn.

Baza może rosnąć z postępem gracza (nowe urządzenia, dekoracje, budynki). W bazie są działające systemy: prasa, piec, rozdrabniacz, wieża, terminal, sklep.

### Strefa 1 — Stare złomowisko

Klimat: ponury, szary, zaniedbany, zniszczony, pełen starych odpadów.
Elementy: wraki samochodów, stare AGD (lodówki, pralki, telewizory), beczki, sterty opon, małe i średnie skupiska złomu, zardzewiałe ogrodzenia, stare konstrukcje, porzucone narzędzia, sucha ziemia, pojedyncze krzewy i uschnięta roślinność.
Po oczyszczeniu: więcej trawy, krzewy się zielenią, ziemia odzyskuje kolory, mniej pyłu, lepsza widoczność.

### Strefa 2 — Obszar przemysłowy

Klimat: ciężki, industrialny, zniszczony, pełen pozostałości dawnej produkcji.
Elementy: hale przemysłowe, magazyny, stare fabryki, maszyny, kontenery, rury i instalacje, zbiorniki, metalowe konstrukcje, betonowe place, przewody i kable, wielkie sterty złomu przemysłowego.
Ma sprawiać wrażenie pozostałości ogromnego zakładu przemysłowego — nie tylko większej liczby przedmiotów.

### Strefa 3 — Obszar wojskowy

Klimat: opuszczony, zniszczony, tajemniczy, niebezpieczny.
Elementy: wraki pojazdów wojskowych, czołgi i ich pozostałości, **bunkry, posterunki**, betonowe bariery, wojskowe ogrodzenia, skrzynie i sprzęt, pozostałości infrastruktury wojskowej, fragmenty konstrukcji obronnych.
Ma mieć własną architekturę i charakter — nie może wyglądać jak zwykłe złomowisko z przypadkowo postawionym czołgiem.

### Strefa 4 — Głębiny

Najbardziej zdegradowana i tajemnicza część świata.
Klimat: ciężki, ponury, niepokojący, pełen pozostałości katastrofy.
Elementy: ogromne skupiska złomu, zasypane konstrukcje, zapadliska, skały i gruz, zdegradowane maszyny, pozostałości wielkich instalacji, zniszczona infrastruktura, ukryte przejścia i miejsca, wartościowe znaleziska.
Nie wszystkie tajemnice od razu widoczne.

### Wielkie sterty złomu i ukryte znaleziska

Bardzo ważny element gry. Złom nie może leżeć tylko pojedynczo i równo.
W świecie mają być:
- duże sterty złomu, skupiska wraków, wielkie nagromadzenia odpadów;
- zasypane konstrukcje, betonowe zapadliska, zabetonowane otwory i ukryte miejsca.

Sterty składają się z wielu elementów. Gracz stopniowo rozbija i usuwa kolejne części, odsłaniając to, co głębiej.
Zasady stert:
- zawartość stert zróżnicowana (nie wszystkie takie same);
- ilości złomu różne;
- część stert ma wartościowe przedmioty;
- pod stertami mogą być ukryte obiekty;
- niektóre miejsca wymagają lepszego wyposażenia lub ulepszeń;
- odkrywanie kolejnych warstw daje poczucie eksploracji.

Zabetonowane zapadliska i zasypane otwory działają podobnie — gracz stopniowo usuwa przeszkody.
System stert ma być z pojedynczych elementów (można je usuwać etapami), ale **bez ciężkiej symulacji fizyki**.

### Krajobraz poza obszarem grywalnym

Poza mapą mają być **prawdziwe bryły 3D** — świat ma wyglądać na znacznie większy, niż jest obszar gry.
Przykłady: ogromne opuszczone fabryki, wysokie budynki mieszkalne, magazyny, elektrownie, kominy, wiadukty, ruiny, duże konstrukcje przemysłowe, odległe wzgórza, lasy. W starym świecie za granicą stały ruiny wieżowców.
Kilka planów głębi:
1. Bliski — obiekty przy granicy mapy.
2. Średni — większe budynki, hale, konstrukcje, ruiny.
3. Daleki — sylwetki miasta, fabryk, kominów, wzgórz, lasów.
Nie jedna równa linia budynków na horyzoncie. Uproszczone modele, LOD, instancing.

## 4. Jakie assety i modele chce użytkownik

### Zasada

- **Realistyczne skany i szczegółowe modele 3D** z darmowych bibliotek (rozdział 5): skany fotogrametryczne złomu, przedmiotów, budynków, roślinności, tekstury PBR, HDRI nieba, dźwięki.
- Wszystkie w **jednym, spójnym stylu** (realizm, stare, zniszczone, używane).
- Proporcje prawdziwe: 1 jednostka = 1 m. Postać gracza ok. 1,82 m.
- Na ekwipunek i przedmioty **bez kabli, węży i rurek** (szkoda czasu — ustalenie z projektu).
- Modele, które użytkownik już zaakceptował wizualnie (wzorzec jakości): telewizor CRT AV-2 (pożółkły plastik, 16 materiałów, wybrzuszony kineskop, gałki, szczeliny, tabliczki), wrak auta (wyblakły lakier z rdzą, szyby w ramkach, felgi z otworami), czołg (gąsienice z ogniw, kamuflaż), oraz skany Poly Haven (opony, felgi, worki, puszki, kanistry, butle, kosze — wyglądają jak prawdziwe).

### Modele złomu i przedmiotów w grze (co ma być)

Duże przedmioty (wartościowe, rozbijane na złom):
- **telewizor CRT** (stary, pożółkły plastik, kineskop, gałki) — kilka wariantów;
- **pralka** (bęben, drzwi, panel) — i wersje zniszczone: brudna, wgnieciona, zmiażdżona, rozbita (bez drzwi);
- **lodówka** (stara, biała, rdza) — warianty zniszczone;
- **kuchenka** (stara, z palnikami i piekarnikiem);
- **beczka metalowa** (rdzawa) i **płonąca beczka** (ogień, żar, iskry, światło);
- **skrzynia** (drewniana, z wiekiem);
- **stary komputer** (CRT, klawiatura, mysz) i **stanowisko komputerowe** (biurko, komputer, pendrive, hub USB z 5 pendrive'ami);
- **transformator** (z izolatorami ceramicznymi);
- **wrak auta** (stary hatchback, wyblakły lakier, rdza, brak części — np. brak lusterka, pęknięta szyba, flak);
- **czołg** (styl T-55: gąsienice, koła, wieża, lufa 100 mm, kamuflaż, numer taktyczny);
- **kontenery** (4 kolory: rdzawy, niebieski, zielony, żółty), ustawiane jeden na drugim;
- **rdzeń reaktora** (ciężki, przemysłowy);
- **prasa do złomu** (hydrauliczna, komora, tłok, pulpit, bloki złomu);
- **wieża z blokami** (wieża z bryłek złomu);
- **terminal ZŁOM OS** (automat z monitorem CRT, klawiaturą, czytnikiem kart, drukarką pokwitowań);
- **dron** (quadcopter: ramiona, śmigła, gimbal z kamerą, diody);
- **ramię robota KOP-3R** (przemysłowe ramię);
- **blok wieży** (sprasowany blok złomu, różne poziomy/jakość);
- **kawałek złomu** (poszarpane arkusze blachy, śruby, kątownik, nity);
- **odłamek** (ostry odłamek szkła z ekranu CRT);
- **pendrive** (czarny korpus, złote opcje, znak Ƶ) — mały, wartościowy;
- **opona widłowa** (200/50-10, ciężka, z bieżnikiem) i wersje ze złomu: przebita, pęknięta, starta, zardzewiała;
- **pralka Whirlpool** (współczesna, biała, z panelem i drzwiami) i wersje ze złomu.

Małe elementy świata (dekoracje i otoczenie):
- opona, stos opon, paleta, lampa uliczna, słupek, bariera betonowa, szpula kablowa, krzak, hałda złomu, stary płot;
- **ruiny wieżowców** (7 wysokich budynków, 40–68 m, sylwetki na horyzoncie);
- **gracz złomiarz** — realistyczny człowiek (koszulka, dżinsy, buty), animacje: stać, chód, bieg, cios, skok, praca, śmierć.

Elementy środowiska, które mają być (skany / darmowe assety):
- **skany złomu**: opony, felgi, worki na śmieci, puszki, kanistry, puszki oleju, butle gazowe, kosze na śmieci, bariery betonowe, przykryte plandeką auto;
- **śmieci i gruz**: gruz betonowy, cegły, blachy, rury, kable, przewody, drewno, palety;
- **budynki**: hale przemysłowe, magazyny, warsztaty, garaże, stodoły, wiaty, kominy, zbiorniki, silosy, bunkry, posterunki, wieże;
- **środowisko**: trawa (kępy), krzewy, drzewa (różne gatunki, w tym uschnięte), mech, pnącza, skały, kamyki, błoto, kałuże;
- **pojazdy i maszyny**: wraki aut, ciężarówki, autobusy, maszyny budowlane, czołgi, pojazdy wojskowe, generatory, agregaty, suwnice;
- **drobne**: narzędzia, koła zapasowe, beczki, skrzynie, drabiny, znaki, tablice, liny, łańcuchy, płoty, siatki, śmieci papierowe i plastikowe butelki;
- **tekstury PBR** (1K–2K): rdza, stal malowana, blacha falowana, beton, cegła, tynk, drewno, guma, tworzywo, tkanina, kamuflaż, ziemia, błoto, asfalt, szkło, mokre powierzchnie;
- **niebo**: HDRI (zachmurzone, deszczowe, błękitne, zachód słońca, noc);
- **efekty**: deszcz (krople, mokre powierzchnie, kałuże), mgła, dym z komina, iskry, ogień, kurz;
- **dźwięki**: kroki po żwirze/betonie, uderzenia w metal/szkło/plastik, deszcz, wiatr, maszyny, warsztat, ptaki, otoczenie.

## 5. Darmowe biblioteki assetów (stan 22.12.2026)

| Biblioteka | Licencja | Uwagi |
|---|---|---|
| **Fab / Quixel Megascans** | darmowe (konto Epic) | Od 5.11.2026 cała biblioteka Megascans jest darmowa. Paczka „Junkyard” ma 96 assetów: https://www.fab.com/listings/a984aac1-d20f-4232-8ce8-212e1695aaf6 oraz https://fab.com/sellers/Quixel |
| **Poly Haven** | CC0 | 522 modele, 999 HDRI, 872 tekstury. Bez logowania. Np. https://polyhaven.com/a/metal_trash_can , https://polyhaven.com/a/rusted_wheel_rim_02 |
| **ambientCG** | CC0 | Tekstury PBR, bez logowania. |
| **Kenney** | CC0 | GLB/FBX/OBJ, paczki efektów („Particle Pack”). |
| **Quaternius** | CC0 / QAL | Modele. |
| **KayKit** | CC0 | Modele. |
| **Sketchfab** | per model: CC0 / CC-BY / NC | Filtr `downloadable=true`. Np. „Urban Garbage and Debris” CC-BY: https://sketchfab.com/3d-models/urban-garbage-and-debris-game-ready-scan-109866bc583d4214989c381cc4aae3cc |
| **Poly Pizza** | CC0 / CC-BY | Ma API. |
| **OpenGameArt** | różne (często CC0) | Np. „3D Apocalyptic Building / City (CC0)” Majadroid. |
| **itch.io** | różne | Część paczek blokuje pobieranie skryptem — trzeba kliknąć ręcznie. |
| **Mixamo** | konto Adobe | Animacje postaci. |
| **BlenderKit, Smithsonian, NASA** | różne | Dodatkowe źródła. |

Zasady assetów:
- **licencja każdego assetu musi być zapisana** (w pliku źródeł, tak jak `SOURCES.md`); do Steam trzeba uważać na licencje NC i CC-BY (CC-BY wymaga podania autora);
- Fab i Sketchfab wymagają **konta użytkownika** (Epic/Adobe) — logowanie robi użytkownik;
- Poly Haven, ambientCG, Kenney, Quaternius mają bezpośrednie linki — można pobierać samemu;
- kraje/format: do UE najlepszy **FBX**; GLB można przekonwertować w Blenderze (Blender 5.3.1 jest na komputerze: `G:\blender\blender.exe`).

## 6. Mechaniki gry

- **Złom skończony** (bez respawnu). Ilość tak dobrana, żeby przejście zajęło **20–40 h**.
- **Dwa surowce w plecaku:** złom i **plastik** (osobno liczone: butelki, kanistry, krzesła, beczki plastikowe, obudowy).
- **Rozbijanie ciosami** (punch) — przedmioty pękają, dają złom/plastik/monety.
- **Hałdy warstwowe:** złom i plastik leżą jedne na drugich, nieregularnie. Zniszczenie przedmiotu na dole → wszystko wyżej traci podparcie i spada, może się przewrócić i oprzeć na resztkach. Spadające przedmioty nie robią krzywdy, ale **mogą zasypać gracza** — gracz się wykopuje ciosami.
- **Chodzenie, bieg, skok.** Kolizje z budynkami i hałdami.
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
- **Terminal ZŁOM OS** — obsługa pendrive'ów, ekrany, sklep/ulepszenia.
- **Waluta gry**: kredyty złomowe, znak **Ƶ** (Z z pionową kreską).
- Otwarte pytanie: kolejność odblokowań — poziomy robota (XP) + monety, czy osobne klucze do stref w drzewku.
- Gra ma być prosta jak **Lost Bitcoin**: prosty świat i mechaniki, tylko grafika realistyczna.

## 7. Oczyszczanie świata i powrót przyrody

To jeden z najważniejszych systemów gry.
- Każda strefa ma **własny, niezależny poziom oczyszczenia 0–100%**.
- Oczyszczenie małego fragmentu jednej strefy **nie może** nagle zazielenić całego świata.
- Postęp jest **zapisywany** — po ponownym uruchomieniu stan świata zostaje.
- W miarę oczyszczania: trawa, krzewy, drzewa, mech, pnącza, naturalna roślinność, naturalne kolory ziemi, lepsza widoczność, mniej pyłu, więcej światła, przyjemniejsza atmosfera.
- Zmiany obejmują nie tylko podłoże, ale też otoczenie, roślinność, dekoracje, krajobraz, atmosferę i dźwięki przyrody (ptaki itp.).
- Przykładowe etapy: 0–25% teren mocno zniszczony, 25–50% pierwsze oznaki odradzania, 50–75% wyraźny powrót zieleni, 75–100% teren w dużej mierze naturalny. Może być więcej płynnych etapów.
- Budynki zostają i zachodzą mchem; reszta świata (złom) znika razem z postępem.
- Centralna baza od początku jest przyjazna i rozwija się niezależnie od oczyszczania złomowisk.

## 8. Wizja świata — szczegóły

### Cykl dnia i nocy

Płynny: poranek, południe, popołudnie, zachód słońca, noc. Zmiany nie mogą być skokowe. Zmienia się: położenie słońca, kierunek i długość cieni, intensywność światła, kolor nieba, światło otoczenia, mgła, atmosfera.
Noc to nie tylko przyciemnienie ekranu. Nocą widać: światła bazy, oświetlenie budynków, lampy przemysłowe, światła urządzeń, odległe światła miasta. Świat ma wyglądać dobrze o każdej porze.

### Pogoda

Słoneczna, zachmurzenie, lekki deszcz, mocny deszcz, mgła, ewentualnie burza.
Deszcz to nie kilka kresek przed kamerą. Ma wpływać na otoczenie: krople, mokre powierzchnie, ciemniejsze materiały, kałuże, odbicia, błoto, ślady na ziemi, odpowiednie dźwięki.
Mgła ma wpływać na widoczność i głębię krajobrazu. Pogoda współpracuje z cyklem dnia i nocy. **Bez ciężkiego postprocessingu** i setek tysięcy cząsteczek, jeśli można taniej.

### Teren i pogoda w czasie (pomysł użytkownika)

Na początku pada deszcz, szare niebo, kałuże, ciemna mokra ziemia, nagie krzaki. Z czasem deszcz znika, chmury się rozwiewają, kałuże wysychają, ziemia zielenieje, wyrasta trawa, krzaki dostają liście, rosną drzewa, niebo robi się błękitne, słońce świeci mocniej i cieplej.
Dodatkowo: **portale na niebie** — na początku (przy deszczu) otwierają się w różnych miejscach nieba i wyrzucają śmieci. To tylko scena (śmieci lecą łukiem i znikają w powietrzu). Portale znikają z postępem.

### Spójność modeli

Wszystkie modele pasują do świata. Wspólny styl: realizm, czytelne bryły, wyraźne detale, dobre tekstury, wiarygodne materiały, naturalne zabrudzenia, ślady użytkowania, właściwe proporcje. Każdy model ma swój charakter.

## 9. Pomysły (do decyzji, nic nie ustalone)

- **10 mln złomu w grze** — ok. 10 mln sztuk widocznych stale na mapie. Drobny złom w tle generowany z ziarna i rysowany jako instancje; duże modele tylko blisko gracza. Wartości: odłamek 1, kawałek złomu 2, komputer 3, dron 3, skrzynia 3, beczka 4, telewizor 4–5, kuchenka 4–5, pralka 5–6, lodówka 5–6, ramię KOP-3R 5, transformator 7, terminal 8, rdzeń reaktora 10, kontener 15, stanowisko-komputer 15, prasa 20, wieża z blokami 25, auto 40, czołg 50.
- **System pendrive'ów** — ok. 3000 na całą grę. Wszystkie wyglądają tak samo. Zawartość: śmieć (większość), cenny (monety/złom/ulepszenie/historia), prawdziwy portfel (jeden na całą grę — kończy główny cel). Sprawdzanie na terminalu (ZŁOM OS): skan pojedynczy (2–3 s), skan hurtowy (np. 50 sztuk), autoskan (ulepszenie). Poszlaki (notatki, e-maile, wpisy w ZŁOM OS) zawężają szukanie. Liczniki na HUD: znalezione / sprawdzone / pasujące. Archiwum z wyszukiwaniem.
- **Menu, ustawienia, zapis** — standard gry PC na Steam. Zasada: każde ustawienie musi działać w grze; czego nie ma w grze, tego nie ma w menu.
  - **Menu główne** na tle żywej scenki 3D: Kontynuuj, Nowa gra, Wczytaj grę, Ustawienia, Jak grać, Autorzy/Podziękowania, Wyjście.
  - **Pauza (Esc)**: Wracam, Zapisz, Wczytaj, Ustawienia, Menu główne, Wyjście.
  - **Grafika**: jakość (niska/średnia/wysoka/ultra), tryb okna (okno/pełny ekran/borderless, rozdzielczość, odświeżanie), limit klatek (30/60/120/bez limitu), VSync, jasność, FOV 60–100°, skala renderowania 50–100%.
  - **Dźwięk**: głośność główna, muzyka, efekty, otoczenie — osobno.
  - **Sterowanie**: czułość myszy, odwrócenie osi Y, przypisanie klawiszy; pad później.
  - **Rozgrywka**: podpowiedzi wł./wył., autozapis wł./wył., trudność (jeśli wejdzie).
  - **HUD**: znacznik FPS wł./wył., rozmiar interfejsu 80–120%.
  - **Język**: gra po polsku (bez wyboru języka; angielski ewentualnie przed Steam).
  - **Zapis gry**: autozapis + 3 sloty ręczne + kopia zapasowa, w folderze użytkownika (Dokumenty/ZŁOMOWNIA albo AppData).

## 10. Wydajność

- Stabilna liczba FPS na zwykłym sprzęcie.
- Ograniczać liczbę renderowanych obiektów, używać instancing, LOD, zarządzania widocznością.
- Rozsądna liczba świateł i cieni, rozsądna rozdzielczość tekstur.
- Brak niepotrzebnych obliczeń w każdej klatce.
- Nie budować świata, który wygląda świetnie na jednym komputerze, a na zwykłym działa fatalnie.

## 11. Komputer i narzędzia (stan 22.12.2026)

- Epic Games Launcher: **zainstalowany** (`C:\Users\micha\AppData\Local\Epic Games\Launcher\EpicGamesLauncher.exe`).
- Unreal Engine: **nie jest zainstalowany** (brak manifestów w `C:\ProgramData\Epic\EpicGamesLauncher\Data\Manifests` i `LauncherInstalled.dat`).
- Visual Studio: **nie znaleziony**. Bez Visual Studio w UE zostają Blueprinty (nie da się pisać C++ w plikach). Instalacja Visual Studio jest możliwa.
- Wolne miejsce: C: 69 GB, G: 69 GB. UE 5.x potrzebuje ~40–60 GB. Sprawdzić i zwolnić miejsce.
- Blender 5.3.1: `G:\blender\blender.exe` (tryb `--background` do skryptów).
- Node v26.15.1, Bun (`$FREEBUFF_BUN`).

**Co użytkownik musi zrobić sam:** otworzyć Epic Games Launcher, zalogować się, Biblioteka → Silnik Unreal → Zainstaluj. Pobrać paczki z Fab (konto Epic) i Sketchfab (konto), kliknąć ręcznie paczki z itch.io. Poly Haven, ambientCG, Kenney, Quaternius można pobierać bez logowania.

## 12. Plan przejścia na Unreal Engine 5 (propozycja)

1. Użytkownik instaluje UE 5.x (dysk z miejscem).
2. Nowy projekt UE — katalog poza starym repo (np. `G:\Zlomownia-UE`). Szablon First Person. Włączyć Nanite i Lumen.
3. Import assetów: skany z Fab/Megascans, Poly Haven, ambientCG i inne (FBX/GLB). Skala: 1 m = 100 cm (w UE 1 unit = 1 cm).
4. Budowa świata: baza i 4 strefy, budynki, hałdy, sterty, roślinność, krajobraz za mapą.
5. Mechaniki: gracz FPP (chodzenie, skok, cios), złom i rozbijanie, hałdy warstwowe i spadanie, plecak (złom/plastik), prasa/piec/rozdrabniacz, terminal, drzewko, strefy i ogrodzenia, oczyszczanie 0–100%.
6. Cykl dnia i nocy, pogoda, mgła.
7. Menu, ustawienia, zapis, HUD.
8. Optymalizacja pod stałe FPS.

Uwaga: nowy czat nie wie, czy użytkownik chce Blueprinty czy C++ — zapytać. Blueprinty tworzy się tylko w edytorze UE (klikanie), nie w plikach.

**Pierwszy krok po instalacji UE:** pusty projekt z Nanite + Lumen i import jednej części świata (np. bazy), żeby sprawdzić wygląd i FPS.

## 13. Zasady dla nowego czatu

- Odpowiadać po polsku, krótko i prosto. Nie twierdzić niczego, czego się nie sprawdziło.
- Gra jest robiona od nowa w UE 5. **Nie przenosić kodu starej gry Three.js** i nie rozwijać jej.
- **Nie dodawać nic, czego użytkownik nie poprosił.**
- Nie ruszać plików starej gry w repo `G:\Lokalne Ai` bez potrzeby (archiwum).
- Wszystkie assety darmowe, licencje zapisane.
- Pliki tymczasowe w temp i usuwać.
- Zapytać użytkownika tylko wtedy, gdy nie da się kontynuować bez informacji.

## 14. Co nowy czat powinien zrobić na starcie

1. Przeczytać ten plik (`MANIFEST-GRY.md`).
2. Sprawdzić, czy Unreal Engine jest już zainstalowany i ile jest wolnego miejsca.
3. Zapytać użytkownika, co robimy: instalacja UE / pobieranie assetów / projekt w UE / plan.
4. Nie zaczynać wielkiej budowy świata bez uzgodnienia kolejności prac.
