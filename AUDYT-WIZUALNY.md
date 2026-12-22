# AUDYT WIZUALNY I SPÓJNOŚĆ STYLISTYCZNA BIBLIOTEKI ZŁOMOWNIA (Część 3 — uzupełnienie)

Data: 2026-12-20. Podstawa: `AUDYT-CZESC2.md`, `audit/audyt-*.json`, `audit/glb-*.json`, `models/biblioteka.json`, zrzuty kontrolne `screenshots/<id>/*.png`. **W tym etapie niczego nie naprawiano** — nie zmieniano geometrii, tekstur, materiałów, GLB, laboratorium, zrzutów ani `index.html`.

## 1. Zasada: dwa niezależne statusy

- **Status techniczny** — z Części 2 (bez zmian): ZATWIERDZONY / DROBNE POPRAWKI / DO PRZEBUDOWY.
- **Status wizualny** — nowy: ZATWIERDZONY / DROBNE POPRAWKI / DO POPRAWY.
- Poprawność techniczna nie oznacza dobrego wyglądu. Model może przejść kontrolę Blendera i wyglądać słabo lub generycznie.

**Wzorzec: Telewizor AV-2** — wizualnie ZATWIERDZONY, punkt odniesienia jakości wykonania (materiały z własną charakterystyką: ABS, szkło, metal szczotkowany, guma, bakelit; tekstury 1024 px z warstwami zużycia; czytelne detale). Nie planujemy jego zmian. Wzorcowy jest **poziom wykonania**, nie wygląd każdego przedmiotu — czołg nie ma wyglądać jak telewizor, ale każdy model ma wyglądać jak element tej samej gry.

**Kierunek artystyczny: stylizowany realizm.** Spójna paleta (wyblakłe farby, rdza, brud eksploatacyjny, ciemne metalowe detale), tekstury 512–1024 px rysowane lub z CC0 (`lib/tex/`), z warstwami: baza → brud w narożnikach → rdza i zacieki przy krawędziach i spoinach → odpryski i rysy → matowość/połysk. Nie: płaskie kolory, rozmyte plamy, jednolite materiały.

## 2. Podsumowanie statusów (26 modeli bieżących)

| Status wizualny | Liczba | Modele |
|---|---:|---|
| ZATWIERDZONY | 1 | `telewizor` |
| DROBNE POPRAWKI | 11 | `lodowka`, `kuchenka`, `kontener-rdzawy`, `kontener-niebieski`, `kontener-zielony`, `kontener-zolty`, `reaktor`, `prasa`, `blok-wiezy`, `odlamek`, `pendrive` |
| DO POPRAWY | 14 | `pralka`, `beczka`, `skrzynia`, `komputer`, `transformator`, `auto`, `czolg`, `wieza`, `terminal`, `plonaca-beczka`, `dron`, `ramie-kop3r`, `zlom`, `stanowisko-komputer` |
| Razem | 26 | |

Status techniczny bez zmian: 12 ZATWIERDZONY, 14 DROBNE POPRAWKI, 0 DO PRZEBUDOWY (12 starych wersji = archiwum, nie oceniamy wizualnie).

### Zestawienie końcowe

| Model | Techniczny | Wizualny | Najważniejsze problemy (tech. + wiz.) | Zalecany zakres | Prio |
|---|---|---|---|---|---:|
| `telewizor` | ZATWIERDZONY | ZATWIERDZONY | — wzorzec | brak | — |
| `lodowka` | ZATWIERDZONY | DROBNE POPRAWKI | emalia bez zabrudzeń i rdzy; 9/12 materiałów bez tekstury; uchwyty/chrom płaskie | tekstury + materiały | 2 |
| `kuchenka` | ZATWIERDZONY | DROBNE POPRAWKI | 10/11 materiałów bez tekstury; blacha emaliowana i palniki jednolite | tekstury + materiały | 2 |
| `kontener-*` (×4) | ZATWIERDZONY | DROBNE POPRAWKI | trapes rdzy/farb płaski, brak numerów i zacieków; mało detali drzwi | tekstury + drobna geometria | 3 |
| `reaktor` | ZATWIERDZONY | DROBNE POPRAWKI | rdzeń bez emisji/poświaty; 4/5 materiałów bez tekstury | tekstury + emisja | 2 |
| `prasa` | ZATWIERDZONY | DROBNE POPRAWKI | farba maszyny bez przetarć, wycieki oleju, tabliczki; 8/18 bez tekstury | tekstury + materiały | 2 |
| `blok-wiezy` | ZATWIERDZONY | DROBNE POPRAWKI | 528 tri, bryła-kostka; tylko 1 tekstura; słabe krawędzie | tekstury + drobna geometria | 3 |
| `odlamek` | ZATWIERDZONY | DROBNE POPRAWKI | 160 tri, 0 tekstur, 3 materiały płaskie, BLEND alpha 0,8 | materiały + tekstury | 3 |
| `pendrive` | ZATWIERDZONY | DROBNE POPRAWKI | 3/4 materiały bez tekstury; plastik i złoto płaskie, brak nadruku | tekstury + materiały | 3 |
| `pralka` | DROBNE POPRAWKI | DO POPRAWY | węże otwarte (3×16), 10/15 materiałów bez tekstury, emalia bez brudu | tekstury + geometria (węże) | 2 |
| `beczka` | DROBNE POPRAWKI | DO POPRAWY | płaszcz otwarty (56), etykieta; 3/5 bez tekstury, brak wgłębień i zacieków | tekstury + geometria | 2 |
| `skrzynia` | DROBNE POPRAWKI | DO POPRAWY | tylko 1 tekstura (drewno), okucia płaskie, brak gwoździ i szczelin | tekstury + materiały | 2 |
| `komputer` | DROBNE POPRAWKI | DO POPRAWY | beżowy plastik bez pożółknięcia; 4/8 bez tekstury; ekran i mysz płaskie | tekstury + materiały | 2 |
| `transformator` | DROBNE POPRAWKI | DO POPRAWY | izolatory i uzwojenia płaskie; 6/8 bez tekstury; brak wycieków oleju | tekstury + materiały | 2 |
| `auto` | DROBNE POPRAWKI | POPRAWIONY (21.12.2026, §8) | było: 22/35 bez tekstury, 8 świateł BLEND, 16 grup dekor., płaskie szyby/koła/zderzaki; teraz: 34 materiały z teksturami (0 unlit), szyby w uszczelkach, koła z bieżnikiem i felgą z otworami, światła, zderzaki, drzwi ze szczelinami, podwozie | tekstury + geometria | 1 |
| `czolg` | DROBNE POPRAWKI | DO POPRAWY | 604 siatki, gąsienice luźne, 10/14 bez tekstury, farba i błoto płaskie | tekstury + geometria + scalanie | 1 |
| `wieza` | DROBNE POPRAWKI | DO POPRAWY | bloki jako jednolite kolory (mat), 8/9 bez tekstury, luźna tabliczka | tekstury + materiały + geometria | 2 |
| `terminal` | DROBNE POPRAWKI | DO POPRAWY | 10/18 bez tekstury; obudowa i cokół czyste, brak zużycia i brudu | tekstury + materiały | 2 |
| `plonaca-beczka` | DROBNE POPRAWKI | DO POPRAWY | płomienie 13 BLEND / 14 unlit, otwarty Mesh_0, 6/20 bez tekstury | materiały (ogień) + tekstury + geometria | 2 |
| `dron` | DROBNE POPRAWKI | DO POPRAWY | 15/16 bez tekstury (karbon, obudowa, pomarańczowe akcenty), diody unlit | tekstury + materiały + geometria | 1 |
| `ramie-kop3r` | DROBNE POPRAWKI | DO POPRAWY | 0 tekstur, 4 materiały (pomarańczowy, chrom, guma) jednolite | tekstury + materiały | 1 |
| `zlom` | DROBNE POPRAWKI | DO POPRAWY | 524 tri, ścinki płaskie, 4/7 bez tekstury; brak zgięć i ostrej rdzy | tekstury + geometria | 3 |
| `stanowisko-komputer` | DROBNE POPRAWKI | DO POPRAWY | 260 siatek, 27/40 bez tekstury, 6 unlit, biurko bez tekstury, 6,59 MB | tekstury + materiały + optymalizacja | 1 |

> **Uzupełnienie 22.12.2026:** tabela powyżej dotyczy 26 modeli z 20.12.2026. Od 21.12.2026 w bibliotece jest 58 pozycji (46 bieżących GLB + 12 starych): doszły 4 opony widłowe i 5 prawek Whirlpool (status ZATWIERDZONY, opis w §8) oraz 10 propsów z mapy świata (`opona`, `stos-opon`, `paleta`, `lampa`, `slupek`, `bariera`, `szpula`, `krzak`, `halda`, `plot-stary`) ze statusem **OCZEKUJE NA AUDYT** (brak oceny wizualnej). `auto` ma status POPRAWIONY (przebudowa 21.12.2026). Stan na 22.12.2026: 22 ZATWIERDZONY, 14 DROBNE POPRAWKI, 10 OCZEKUJE NA AUDYT, 12 STARA WERSJA; zrzuty 813 plików, wszystkie aktualne.

### Grupy

1. **Zatwierdzone technicznie i wizualnie:** `telewizor`.
2. **Poprawne technicznie, wymagające poprawy wizualnej (11):** `lodowka`, `kuchenka`, `kontener-rdzawy`, `kontener-niebieski`, `kontener-zielony`, `kontener-zolty`, `reaktor`, `prasa`, `blok-wiezy`, `odlamek`, `pendrive`.
3. **Wymagające i napraw technicznych, i wizualnych (14):** `pralka`, `beczka`, `skrzynia`, `komputer`, `transformator`, `auto`, `czolg`, `wieza`, `terminal`, `plonaca-beczka`, `dron`, `ramie-kop3r`, `zlom`, `stanowisko-komputer`.

## 3. Zalecenia szczegółowe — modele DO POPRAWY (14)

### `ramie-kop3r` (P1)
- **Źle:** wszystkie materiały to jednolite kolory (0 tekstur w GLB: 4 materiały). Pomarańczowa powłoka, chrom siłowników i czarne elementy są płaskie; na tle TV wygląda jak makieta z klocków.
- **Materiały/tekstury:** pomarańczowa farba z odparzeniami i przetarciami na krawędziach (rdza pod spodem), ciemny metal ze smugami smaru, chrom tłoczysk (rough 0.25, metal 0.9), czarna guma (rough 0.95), tabliczka z ostrzeżeniem.
- **Detale/geometria:** dodać przewody wzdłuż ramienia, obejmy, śruby przy przegubach; bryła jest sensowna, bez przebudowy.
- **Zakres:** tekstury + materiały (geometria: drobne dodatki).
- **Efekt:** maszyna warsztatowa wyglądająca jak zużyty robot z jednej rodziny z prasą i terminalem.

### `dron` (P1)
- **Źle:** 15 z 16 materiałów bez tekstury — karbon, obudowa i pomarańczowe akcenty to jednolite kolory; diody (5 unlit) i kamera płaskie.
- **Materiały/tekstury:** karbon z widocznym splotem (normalna), matowy plastik obudowy z odciskami, pomarańczowe akcenty z rysami, śmigła półprzezroczyste z brudnym obrysem, szkło kamery z odbłyskiem.
- **Detale/geometria:** osadzić 3 pozostałe luźne skupiska; dodać ślady śrub i mocowania śmigieł.
- **Zakres:** tekstury + materiały + domknięcie luźnych grup.
- **Efekt:** mały dron-inspekcyjny z wyraźnym karbonem i świecącymi diodami, jak sprzęt z tego samego świata.

### `auto` (P1)
> **Zrobione 21.12.2026** — pełna przebudowa `buildAutoS` i nowe tekstury (opis w §8, stan w `swiat/POPRAWKI.md`). Poniższy opis dotyczy stanu sprzed przebudowy.
- **Źle:** wygląd lakieru jest dobry (tekstura wrakowa), ale 22 z 35 materiałów nie ma tekstury: chrom atrapy, listwy, uszczelki, lusterka, tłumik i podwozie są płaskie; światła (8 BLEND/unlit) po eksporcie świecą słabiej; 16 elementów dekoracyjnych (listwy, klamki, blachy) wisi jako osobne płaszczyzny.
- **Materiały/tekstury:** guma (matowa, z szarzeniem), chrom (smugi, przyciemnienia), czarny plastik z przetarciami, szkło z kurzem i zaciekami, wnęki kół zabłocone, tablice rejestracyjne z brudem.
- **Detale/geometria:** osadzić/połączyć drobne elementy w jedną bryłę z blachą, dodać zagięcia i wgniecenia;
- **Zakres:** tekstury + materiały + drobna geometria.
- **Efekt:** wrak czytelny jak bohater sceny, spójny z lodówką i pralką w stylu brudu.

### `czolg` (P1)
- **Źle:** 10 z 14 materiałów bez tekstury; zielona farba, metal gąsienic i błoto są jednolite; 604 siatki obciążają scenę; ogniwa gąsienic luźne (38 grup).
- **Materiały/tekstury:** zielona farba wojskowa z odpryskami i błotem, stal gąsienic z rdzą i polerowaniem, osłony i lufa z przetarciami, plandeka z tkaniną (widoczny tarp jest gładki).
- **Detale/geometria:** ogniwa osadzić w kołach, domknąć koła; scalić powtarzalne elementy (ogniwa, kołki) w mniejszą liczbę siatek.
- **Zakres:** tekstury + geometria + scalanie siatek.
- **Efekt:** czołg z ciężarem i zużyciem, jak pojazd po wielu latach na złomowisku.

### `pralka` (P2)
- **Źle:** biała emalia jednolita (10 z 15 materiałów bez tekstury), panel i przyciski płaskie; węże są gładkimi rurami bez złączek; brak brudu przy nóżkach i uszczelce.
- **Materiały/tekstury:** emalia z pożółknięciem i otarciami, rdza przy nóżkach i krawędzi drzwi, guma uszczelki szara, szkło drzwi lekko mętne, plastik węży z żeberkami.
- **Detale/geometria:** końce węży z złączkami (korek + nakrętka) zamiast samych kul; drobne elementy panelu.
- **Zakres:** tekstury + materiały + drobna geometria.
- **Efekt:** pralka z podwórka, która stoi obok telewizora na tym samym złomowisku.

### `beczka` (P2)
- **Źle:** 3 z 5 materiałów bez tekstury: obręcze, etykieta i denka są płaskie; płaszcz ma tylko teksturę rdzy bez wgnieceń i zacieków; otwarty płaszcz (56 krawędzi).
- **Materiały/tekstury:** rdza z ciemnymi smugami pod obręczami, blacha obręczy z rdzawymi krawędziami, etykieta z przetarciem i papierem, denka z zabrudzeniem.
- **Detale/geometria:** płaszcz z wgnieceniami (kilka wierszy w profilu obrotu) i domknięcie;
- **Zakres:** tekstury + materiały + drobna geometria.
- **Efekt:** stara beczka z widocznymi śladami ognia i deszczu.

### `skrzynia` (P2)
- **Źle:** tylko 1 tekstura (drewno) — okucia, zawiasy, klamra i uchwyty są jednolitym czarnym/chromem; wieko gładkie bez desek.
- **Materiały/tekstury:** drewno z wyraźnymi deskami i szczelinami (normalna), okucia z rdzą i otarciami, klamra z połyskiem, gwoździe z ciemnymi główkami.
- **Detale/geometria:** dodać gwoździe i szczeliny między deskami, fazować krawędzie;
- **Zakres:** tekstury + materiały + drobna geometria.
- **Efekt:** skrzynia z magazynu ze starym drewnem, jak pozostałe przedmioty.

### `komputer` (P2)
- **Źle:** 4 z 8 materiałów bez tekstury: obudowa, monitor i mysz to beżowy plastik bez pożółknięcia; obudowa czysta, brak naklejek i szczelin kurzu.
- **Materiały/tekstury:** beżowy ABS z pożółknięciem i otarciami na krawędziach, ciemniejsze wnęki stacji dyskietek, szkło ekranu z lekkim odbiciem, klawiatura z ciemnymi klawiszami (tekstura jest).
- **Detale/geometria:** geometrycznie poprawny; klawiatura i mysz to osobne przedmioty — zostawić.
- **Zakres:** tylko tekstury + materiały.
- **Efekt:** komputer retro z tej samej rodziny co telewizor AV-2 (pożółkły plastik, kurz w zakamarkach).

### `transformator` (P2)
- **Źle:** 6 z 8 materiałów bez tekstury: izolatory, przewody i śruby płaskie; korpus ma tylko teksturę rdzy/szarości, brak wycieków oleju i tabliczki ostrzegawczej.
- **Materiały/tekstury:** szara blacha z zaciekami rdzy i oleju, ceramika izolatorów z połyskiem, miedź uzwojeń, żółta tabliczka z nadrukiem, radiatory z ciemnymi szczelinami.
- **Detale/geometria:** poprawiona wcześniej (podstawa, śruby, izolatory, radiatory) — bez większych zmian; dodać przewody między izolatorami.
- **Zakres:** tekstury + materiały.
- **Efekt:** stacja trafo z ciężką, zużytą metalurgią.

### `wieza` (P2)
- **Źle:** bloki są zbudowane z jednolitych kolorów (`mat(cols[i])`) — 8 z 9 materiałów bez tekstury; podstawa gładka; tabliczka luźna.
- **Materiały/tekstury:** każdy blok z własną teksturą (rdzawa stal, szary beton, pomarańczowa farba z odpryskami, zielony wojskowy), zabrudzenia na krawędziach, ślady dźwigania.
- **Detale/geometria:** fazować krawędzie bloków, osadzić tabliczkę w podstawie, dodać druciane pętle do podnoszenia.
- **Zakres:** tekstury + materiały + drobna geometria.
- **Efekt:** wieża z bloków do złomowania, wyglądająca jak stos prawdziwych bloków, nie kolorowych sześcianów.

### `terminal` (P2)
- **Źle:** 10 z 18 materiałów bez tekstury; cokół i obudowa czyste, brak zużycia, plakatów i brudu w zagłębieniach; klawiatura i ekran są dobre.
- **Materiały/tekstury:** stal malowana z otarciami i rdzą przy stopach, kurz w szczelinach, żółte wstawki z odpryskami, tabliczka zacieki, moneta/znak waluty z cieniem.
- **Detale/geometria:** poprawione wcześniej (szczeliny monitora, tabliczki); bez przebudowy.
- **Zakres:** tekstury + materiały.
- **Efekt:** terminal ZŁOM OS jak maszyna używana latami na skupie.

### `plonaca-beczka` (P2)
- **Źle:** płomienie w GLB to 13 materiałów BLEND / 14 unlit — tracą blending addytywny i wyglądają płasko; beczka ma otwarty płaszcz i 6 z 20 materiałów bez tekstury; żar wewnątrz matowy.
- **Materiały/tekstury:** płomienie jako materiały PBR z emisją (3 warstwy: pomarańcz, żółć, jasny rdzeń), żar z mapą emisji, okopcony płaszcz z sadzą i łuszczącą farbą, obręcze z rdzą.
- **Detale/geometria:** domknąć płaszcz, osadzić węgliki w żarze.
- **Zakres:** materiały (ogień) + tekstury + geometria.
- **Efekt:** płonąca beczka jako źródło światła sceny, czytelna z każdej strony.

### `zlom` (P3)
- **Źle:** 524 trójkąty, ścinki i śruby są płaskie; 4 z 7 materiałów bez tekstury; rdza to jedna tekstura z auta bez zróżnicowania.
- **Materiały/tekstury:** rdza z łuszczącymi płatami, farba z resztkami, metal z połyskiem na krawędziach, ziemia i brud pod spodem.
- **Detale/geometria:** ścinki z zawiniętymi krawędziami (dodatkowe zagięcia), więcej małych odłamków.
- **Zakres:** tekstury + drobna geometria.
- **Efekt:** kupa złomu, w której każdy kawałek ma własną historię.

### `stanowisko-komputer` (P1)
- **Źle:** 260 siatek, 27 z 40 materiałów bez tekstury, 6 unlit; komputer z tego zestawu dziedziczy problemy `komputer`, a biurko i drobnica są płaskie; 6,59 MB obciąża scenę.
- **Materiały/tekstury:** biurko z drewnem i otarciami, stalowa rama z rdzą, komputer jak w `komputer`, drobnica (narzędzia, kubek) z własnymi teksturami.
- **Detale/geometria:** usunąć luźne grupy, scalić drobnicę i powtarzalne elementy (mniej siatek), zmniejszyć liczbę tekstur.
- **Zakres:** tekstury + materiały + optymalizacja geometrii.
- **Efekt:** kompletne stanowisko warsztatowe, spójne z `komputer` i `terminal`.

## 4. Zalecenia szczegółowe — modele DROBNE POPRAWKI wizualnie (11, bez napraw technicznych)

- `lodowka` — 9 z 12 materiałów bez tekstury; biała emalia bez pożółknięcia, rdzy przy krawędziach drzwi i nóżkach; uszczelka i uchwyty płaskie. Dodać teksturę emalii, brud na uszczelce, chrom z odbiciem. Zakres: tekstury + materiały. Efekt: stara lodówka obok TV (ta sama rodzina ABS/emalia).
- `kuchenka` — 10 z 11 materiałów bez tekstury; emalia czarna i biała jednolite, palniki i pokrętła płaskie. Dodać emalię z przypaleniami i otarciami, stalowe palniki, szybę piekarnika z tłustym nalotem, pokrętła z nadrukami. Zakres: tekstury + materiały.
- `kontener-*` (×4) — po 4 materiały (2 z teksturą); trapes w 4 kolorach bez rdzy, zacieków, numerów i zabrudzeń; drzwi z płaskimi zamknięciami. Dodać teksturę trapesu z korozją i napisami (numer, logo), zacieki pod dachem, rdza na narożnikach, uszczelki drzwi. Zakres: tekstury + drobna geometria (zawiasy, zasuwy). Efekt: 4 równie wiarygodne kontenery, różniące się kolorem i zużyciem.
- `reaktor` — 1 tekstura na 5 materiałów; rdzeń bez emisji, chłodzenie i obudowa płaskie. Dodać emisję rdzenia (pulsująca poświata w labie), teksturę metalu z utlenieniem, tabliczki ostrzegawcze, przewody. Zakres: tekstury + materiały (emisja).
- `prasa` — 8 z 18 materiałów bez tekstury; farba maszyny bez przetarć, brak wycieków oleju i tabliczek BHP. Dodać farbę z odpryskami, olej i smar przy siłowniku, stalowe prowadnice z połyskiem, naklejki ostrzegawcze. Zakres: tekstury + materiały.
- `blok-wiezy` — 528 tri, 1 tekstura (rdza) na 3 materiały; bryła to prosta kostka. Dodać fazowanie krawędzi i przekrzywienie, teksturę stali z odpryskami, ślady podnoszenia. Zakres: tekstury + drobna geometria.
- `odlamek` — 160 tri, 0 tekstur, 3 materiały płaskie, 1 BLEND alpha 0,8. Dodać teksturę/odblask i wyraźną krawędź (jak na szkle lub tworzywie), ściemnienie przy podstawie. Zakres: materiały + tekstury.
- `pendrive` — 3 z 4 materiałów bez tekstury; plastik i złoto płaskie, brak nadruku. Dodać plastik z otarciami, metal ze śladami palców, złote piny z wyraźnym podziałem, nadruk Ƶ na obudowie. Zakres: tekstury + materiały.

## 5. Wspólne zasady poprawy wizualnej

1. **Tekstury:** 512–1024 px, rysowane w kodzie (canvas) lub z `lib/tex/` (CC0), z warstwami: baza → brud w narożnikach → rdza/zacieki przy krawędziach → odpryski i rysy → chropowatość. Bez płaskich kolorów na dużych powierzchniach.
2. **Materiały:** każdy materiał ma nazwę (G1 — na sam koniec), swoją chropowatość i metaliczność: emalia 0,35–0,5; stal malowana 0,5–0,7; chrom 0,25–0,35; guma 0,9–0,95; szkło 0,05–0,12; drewno 0,7–0,85.
3. **Brud i rdza:** zawsze od dołu, w narożnikach i pod obręczami/okuciami — nie losowe plamy.
4. **Poświata i emisja:** zamiast unlit/additive (r128 ich nie odtworzy w GLB) — PBR z mapą emisji (wzór: światła `auto`, TV AV-2).
5. **Detale:** drobne elementy (śruby, tabliczki, przewody, złącza) osadzone w bryle, nie wiszące.
6. **Wydajność:** scalić powtarzalne drobne siatki w modelach z dużą liczbą siatek (`czolg`, `stanowisko-komputer`).
7. **Jeden warsztat:** te same tekstury bazowe (rdza, szara stal, drewno, guma, emalia) w całej bibliotece — spójność z TV AV-2.

## 6. Proponowana kolejność przebudowy wizualnej (do zatwierdzenia)

1. **P1 (najsłabsze wizualnie / flat):** `ramie-kop3r`, `dron`, `auto`, `czolg`, `stanowisko-komputer`.
2. **P2 (dobre bryły, brak tekstur na częściach):** `pralka`, `beczka`, `skrzynia`, `komputer`, `transformator`, `wieza`, `terminal`, `plonaca-beczka`, `lodowka`, `kuchenka`, `reaktor`, `prasa`.
3. **P3 (drobne):** `kontener-*` (×4), `blok-wiezy`, `odlamek`, `pendrive`, `zlom`.
4. **Na koniec:** G1 (nazwy materiałów w 37 modelach) + zrzuty kontrolne po zmianach.

## 7. Ograniczenia oceny

- Ocena wizualna opiera się na zrzutach kontrolnych z Części 2 (front-45 wszystkich modeli + wybrane widoki dodatkowe) i danych pomiarowych (`audit/glb-*.json`). Nie oglądałem wszystkich 533 zrzutów i nie robiłem nowych renderów (zakaz ingerencji w laboratorium i zrzuty).
- Nie zmieniano żadnych modeli, GLB, tekstur ani materiałów — to jest wyłącznie raport.
- Proponowane poprawki wizualne wchodzą w Etap 3–4 Części 5 (materiały i tekstury) i nie oznaczają przebudowy brył.

## 8. Stan realizacji (dziennik zmian)

- `auto` — zwroty ścianek 64 → 0; opony domknięte (otwarte 1512 → 1224); poświata świateł jako PBR emisyjny.
- `beczka` — etykieta wygięta po płaszczu, wieko 280 mm (styka z płaszczem); grupy luźne 2 → 0.
- `skrzynia` — stopy 70 mm (szczelina usunięta); grupy luźne 1 → 0.
- `transformator` — podstawa 120 mm, śruby/izolatory/radiatory osadzone; grupy luźne 6 → 0.
- `dron` — 4 diody osadzone w oprawach silników; grupy luźne 7 → 3 (zostały 3 skupiska).
- `zlom` — 3 odłamki osadzone na podłożu; grupy luźne 2 → 0.
- `pralka` — listwa pokrywy widoczna i stykająca się z korpusem, końce węży zakryte kulami; grupy luźne 1 → 0.
- `ramie-kop3r` — tabliczka osadzona (grupy 1 → 0); **Etap 3:** pomarańczowa powłoka z teksturą (TEXMAT.orange), tekstury 0 → 1.
- `terminal` — szczeliny monitora na powierzchni, tabliczki przy cokole; grupy luźne 7 → 0.
- `czolg` — zdublowane trójkąty koszyka reflektora 96 → 0 (z-fighting); zostały luźne elementy i 604 siatki.
- `wieza` — tabliczka osadzona w podstawie (z 774 → 752 mm); grupy luźne 1 → 0.
- `dron` (Etap 3) — karbon, śmigła i pomarańczowe akcenty dostały tekstury (plasticTex); tekstury w GLB 1 → 4.
- `stanowisko-komputer` (Etap 1–2, częściowo) — elementy na półce obniżone do blatu półki (wygięta rura, sprężyna, felga, tabliczka, blaszka, bryłka); grupy luźne 5 → 4. Do zrobienia: tekstury (27/40 materiałów bez tekstury), scalenie drobnicy (267 siatek, 6,92 MB), reszta grup.
- **Etap 3–4 (wspólna biblioteka tekstur)** — dodano `TXM` (stal, farba, rdza, guma, drewno, tkanina, kamuflaż) i `tmat()` w `katalog.html`; płaskie materiały M/M2/M3/M4/M5/M6/M7/TEXMAT dostały tekstury (jeden obraz na rodzinę → mniej obrazów w GLB). Materiały ekranów/diód zamienione z unlit na PBR z emisją.
- `stanowisko-komputer` (dokończenie) — scalenie siatek wg materiału (`mergeByMaterial`): 267 → 36 siatek; tekstury blatu, ramy, narzędzi i drobnicy; diody huba i dekal PBR; dekal waluty osadzony na obudowie huba (był 8 mm w głębi); grupy luźne 4 → 0 (1 grupa).
- `dron` (dokończenie) — diody i soczewka kamery jako PBR z emisją, diody osadzone w oprawach silników, scalenie wg materiału (14 siatek); grupy luźne 3 → 0 (1 grupa), 0 otwartych krawędzi.
- `czolg` (Etap 3–4) — scalenie siatek wg materiału (604 → 14 siatek), tekstury kamuflażu/gąsienic/plandeki/bębnów/stali; grupy luźne 38 → 0 (1 grupa), z-fighting 0.
- `auto` (dokończenie) — tekstury chromu/listew/gumy/wnęk/zawieszenia; scalenie wg materiału (35 siatek), tablice rejestracyjne jako płyty osadzone w zderzaku/tylnej ściance, tylna poświata osadzona; 16 grup dekoracyjnych (listwy, klamki, etykiety, lusterka) połączonych z bryłą: grupy luźne 16 → 0 (1 grupa).
- `komputer` — mysz osadzona przy klawiaturze i na podłożu; grupy luźne 1 → 0.
- `plonaca-beczka` — dno beczki i podszewka domknięte; płomienie bez zmian (odłożone przez użytkownika); wspólne materiały biblioteki (M5/M6) i G1.
- `beczka` — domknięte dno, wieko i etykieta (otwarte 78 → 6: szew etykiety).
- `transformator` — domknięte izolatory ceramiczne (otwarte 108 → 0).
- `czolg` (domknięcie) — otwory w felgach jako zamknięte krążki, obręcze opon domknięte (otwarte 1324 → 64: końce haków/koszyka reflektora i tablica).
- **Zrzuty kontrolne** — wygenerowano od nowa całą bibliotekę (38 modeli, wszystkie widoki) przez `tools/lab-zrzuty.mjs` + `tools/lab-save.mjs`; zrzuty zgodne z sumą sha256 GLB.
- `wieza` — 4 bloki z teksturami (rdza, stal, farba, kamuflaż) zamiast płaskich kolorów.
- `pralka`, `lodowka`, `kuchenka`, `beczka`, `skrzynia`, `transformator`, `kontener-*` (×4), `reaktor`, `prasa`, `terminal`, `ramie-kop3r`, `blok-wiezy`, `zlom`, `odlamek`, `pendrive` — tekstury materiałów pokryw, ram, okuć, ekranów i gum (wspólna biblioteka); bez zmian geometrii.
- **G1 (koniec)** — nazwy materiałów w GLB (`nazwijMaterialy()`, ponowny eksport 25 modeli; telewizor nietknięty): `bez nazwy` 0 dla wszystkich modeli bieżących.
- Pozostałe otwarte krawędzie (akceptowane): ekrany i dekal 2-trójkątne, taśmy szyb/ozdób `auto` i `seam`, łuki wnęk kół, końce węży `pralka` (zakryte kulami), końce rur haków/koszyka `czolg` i `stanowisko-komputer`, otwarty wierzch beczki ognia, płomienie-dekale.
- **Część 9H — interakcje urządzeń w laboratorium (2026-12-20):**
  - `komputer` — zasilanie, ZŁOM OS 3.1 na ekranie (zakładki PRZEGLĄD/ZŁOM/OSIĄGNIĘCIA/NOŚNIKI/MAPA/FINANSE), podłączanie/odłączanie pendrive (komunikat, odczyt w NOŚNIKI); ekran `M5_screenOld`.
  - `terminal` — zasilanie, ekrany ZŁOM OS: MENU / SKAN NOŚNIKA / LOG; ekran `M6_termScreen`.
  - `stanowisko-komputer` — ZŁOM OS 4.2 (jak komputer + hub USB x5), pendrive zmienia odczyt w NOŚNIKI; ekran `M7_zlomScreen`.
  - `prasa` — tłok w osobnym węźle `prasa_tlok` (śruba dłuższa 1,32 → 1,80 m, schowana w siłowniku; skok 0,45 m), start/stop, prędkość 30–150%, ekran `prasa_screen` (status GOTOWA/CYKL PRACY, licznik cykli).
  - `skrzynia` — korpus z desek z pustym wnętrzem, **łukowe** wieko (wycinek walca na całą szerokość, nie owalne) w węźle `skrzynia_wieko` (zawiasy z tyłu, otwarcie do 100°), przycisk i suwak uchylenia; klamra przeniesiona na wieko (przytwierdzona, grupy 1, luzy 0, otwarte 0, 1332 trójkąty).
  - `pendrive` — rozpad na cząstki Ƶ (płaszczyzny obcinające + 1400 punktów, ~5,2 s), powrót do stanu wyjściowego.
  - Manifest: `interakcje`/`animacje` dla `skrzynia`, `pendrive`, `stanowisko-komputer`; zrzuty `prasa` i `skrzynia` odświeżone (aktualne).
- **Płomienie `plonaca-beczka` (2026-12-20, koniec projektu):**
  - materiał płomieni: `MeshBasicMaterial` z blendingiem addytywnym → PBR **`plonaca_flame`** (mapa = emisja = wspólna tekstura z kanałem alfa; przezroczystość 0,24–0,46; `emissiveIntensity` 1,1; wspólna tekstura `fireTex()` dla wszystkich 12 języków → 1 obraz zamiast 12);
  - żar: `M5.glowOrange/glowYellow` (unlit) → PBR **`plonaca_emberHot` / `plonaca_emberCore`** z emisją; nazwy materiałów nadane jawnie; izolator `M5.glow*` w innych modelach nietknięty;
  - eksport: `models/plonaca-beczka-v1.glb` 2,09 MB (było 2,39 MB), 45 obiektów, 5248 trójkątów, 20 materiałów (0 bez nazwy), **5 obrazów w GLB** (było 16), **0 unlit** (było 14), 13 BLEND (12 płomieni + punkty iskier), 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych; otwarte 324: Mesh_0 36/1188 (wierzch beczki — celowy, zakryty kołnierzem i podszewką), płomienie-dekale 12 × 14 (celowe), żar 12 (celowe); 1 siatka bez UV (iskry — punkty);
  - laboratorium: animacja ognia `setupFire` — ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200% (kołysanie języków: skala, obrót, przezroczystość; drganie światła punktowego z GLB i iskier); sprawdzone headless: 12 płomieni, 1 światło, 1 obiekt punktów, ruch transformacji i przezroczystości, wyłączanie/włączanie, 0 błędów strony, sprzątanie po zmianie modelu;
  - zrzuty kontrolne: `plonaca-beczka` 15 plików odświeżone (front-45 i detale: płomienie czytelne, bez ciemnych płaszczyzn; `interior.png` bez płomieni) — zgodne z nowym sha256.
- **Część 10 — końcowy raport laboratorium (2026-12-20):** `RAPORT-KONCOWY.md` + strona `raport-koncowy.html` (tabela końcowa 26 modeli: podgląd 3D, pivot, oświetlenie, wnętrze, interakcje, status; opis funkcji interaktywnych — demo vs gra, braki; modele bez interakcji; archiwum; ograniczenia; publiczny link).
- **Część 9H — zamknięta decyzją użytkownika (2026-12-20):** modele interaktywne to tylko `komputer`, `terminal`, `stanowisko-komputer`, `prasa`, `skrzynia`, `pendrive`; dron i ramię KOP-3R bez interakcji.
- **Część 9G — pominięta decyzją użytkownika (2026-12-20):** bez otwierania pralki ani lodówki; skrzynia ma uchylne wieko i wnętrze.
- **Część 9D/K/L (2026-12-20):** miniatury odświeżone z aktualnych zrzutów `front-45` (`tools/mini-odswiez.mjs`, 26 modeli bieżących); `window.__lab.memory`; `tools/test-labu.mjs` — 38/38 modeli OK, 0 błędów strony/sieci, brak wycieku pamięci (po powtórce 144 geometrie / 12 tekstur, bez przyrostu); `audit/test-labu.json`.
- **Część 9I (2026-12-20):** gra `index.html` ładuje 15 GLB z `models/` (telewizor AV-2, pralka, lodówka, kuchenka, beczka, skrzynia, komputer, transformator, auto, czołg, 4 kontenery, reaktor); 65/65 obiektów złomu w 4 strefach z nowych modeli (sprawdzone zrzutem headless — widoczne nowe telewizory CRT z antenami, lodówka, skrzynia itd.), 0 błędów; logika gry bez zmian, awaryjny model proceduralny przy błędzie wczytania.
- **Modele z mapy świata — Blender → laboratorium (2026-12-21):** 10 nowych modeli wyeksportowanych z `swiat/zadanie.py` (Blender 5.3.1) do `models/` i dodanych do manifestu (`models/biblioteka.json`, status „OCZEKUJE NA AUDYT”): `opona-v1` (Opona złomowa — bieżnik, felga, piasta, 5 otworów), `stos-opon-v1` (stos 4 opon), `paleta-v1` (paleta 1,2 × 0,8 m), `lampa-v1` (maszt 6 m), `slupek-v1` (słupek 0,9 m), `bariera-v1` (bariera betonowa 1,8 m), `szpula-v1` (szpula kablowa), `krzak-v1` (uschnięty krzak), `halda-v1` (hałda złomu), `plot-stary-v1` (odcinek ogrodzenia 4 m). Pomiary: `audit/audyt-<id>.json`, `audit/grupy-<id>.json`, `audit/glb-<id>.json` (0 materiałów bez nazwy, 0 unlit, 0 blend; materiały bez tekstur — płaskie kolory, 100%). Zrzuty kontrolne: 137 PNG (14 widoków na model; `halda` 13 — wireframe zgłoszony jako pusty, `plot-stary` 12 — top/bottom puste, cienkie krawędzie), miniatury odświeżone (`tools/mini-odswiez.mjs`), raporty i strony HTML wygenerowane. Do zrobienia: ocena wizualna i statusy dla nowych modeli (obecnie OCZEKUJE NA AUDYT); docelowo tekstury zamiast płaskich kolorów.
- **Propsy z mapy — tekstury (2026-12-21):** 10 modeli z mapy dostało tekstury zamiast płaskich kolorów. Źródła: zdjęcia CC0 Poly Haven z `lib/tex/`, przetworzone do 512 × 512 px (`lib/tex/swiat-*.jpg`, 14 plików, opis w `lib/tex/SOURCES.md`): drewno jasne/ciemne/stare, kora, guma, rdza i rdza ciemna, stal, plama, beton, ziemia, żółta farba, panel lampy (z emisją), ciemny metal. W `swiat/zadanie.py`: `mat_tex` (obraz spakowany w GLB), nowe materiały `MT_*` dla przedmiotów wspólnych z mapą (stal, felga, ciemny, drewno, beton, rdza, plama, dach, drewno stare) — budynki i tła mapy bez zmian; UV nadawane automatycznie (`nadaj_uv` — rzut pudełkowy, `uv_walcowa` — walcowy dla opon, szpuli, słupka, masztu, słupków ogrodzenia). Eksport 10 GLB: 0 materiałów bez tekstury, 1–5 obrazów w modelu, 0,17–0,87 MB; audyty: 0 otwartych krawędzi, 0 złych normalnych, 0 siatek bez UV, po 1 grupie; zrzuty 14/14 (`plot-stary` 12 — top/bottom puste jak wcześniej), miniatury, raporty, `test-labu` 48/48 OK; świat w Blenderze przebudowany (log OK, 15 282 obiekty).
- **Propsy z mapy — rundka 2: zaokrąglenie i gładkie cieniowanie (2026-12-21):** użytkownik zgłosił, że modele są kanciaste i generyczne, a krzak ma gałęzie wiszące w powietrzu. Poprawione w `swiat/zadanie.py` (wszystkie 10 modeli z mapy): gładkie cieniowanie z ostrymi krawędziami wg kąta (`wygladz`), zaokrąglanie krawędzi (`zaokraglij`, bevel), obroty profili (`obrot`) i wygięte rury (`rurka`). `krzak`: wygięty pień i 9 gałęzi głównych + gałęzie boczne i witki, każda zaczyna się w środku pnia albo gałęzi (dotyka ich), całość w jednej siatce (2 obiekty: korzeń + siatka); wcześniej 8 osobnych prostych walców unoszących się nad pniem. `opona`: gładka guma, skośne rowki bieżnika zanikające na barkach, felga z otworami i śrubami po obu stronach. `paleta`: deski i klocki z zaokrąglonymi krawędziami, 15 gwoździ w jednej siatce. `szpula`: tarcze i rdzeń z zaokrąglonymi krawędziami, owinięty kabel, 6 śrub. `bariera`: profil jersey z zaokrąglonymi krawędziami, 2 uchwyty. `slupek`: cały z obrotu profilu (zaokrąglona głowica, stalowa stopa i nasadka, czarny pas). `lampa`: zaokrąglona stopa, stożkowy maszt, wygięte ramię i wzmocnienie, zaokrąglona oprawa z panelem, skrzynka elektryczna dotykająca masztu. `halda`: zaokrąglona, garbata bryła zamiast stożka z 7–11 boków, 8–12 kawałków złomu na zboczu (blachy, rury, bryłki, opony). `plot-stary`: okrągłe słupki z zaokrągloną głowicą, szczeble z zaokrąglonymi krawędziami, 6 gwoździ. Standard: eksport 10 GLB, manifest, `audit/audyt-*`/`grupy-*`/`glb-*` (0 otwartych krawędzi, 0 niespójnych zwrotów, 0 zdegenerowanych, 1 grupa każde — lampa po poprawce skrzynki 2 → 1), zrzuty 14/14 każde (`plot-stary` dostał brakujące top/bottom), miniatury, raporty, `test-labu` 48/48 OK; świat w Blenderze przebudowany: 15 282 obiekty.
- **Propsy z mapy dopracowane (2026-12-21, wieczór):** `paleta` + gwoździe (18 → 33 obiekty), `szpula` + stalowa oś, kabel na rdzeniu, 6 śrub na tarczy (4 → 12), `bariera` + 2 stalowe uchwyty do podnoszenia (2 → 4), `slupek` + stalowa stopa (4 → 5), `lampa` + skrzynka elektryczna i wzmocnienie ramienia (6 → 8), `krzak` 8 gałęzi zamiast 5 (7 → 10), `halda` + 4–7 kawałków złomu na zboczu (1 → 8, korzeń + siatka). Zmienione modele ponownie wyeksportowane i przeszły standard: manifest, `audit/audyt-*`/`grupy-*`/`glb-*` (0 bez nazwy, 0 unlit, 0 blend), zrzuty 14/14 każde (`halda` teraz też 14 — wireframe przestał być pusty), miniatury, raporty, `test-labu` 48/48 OK.
- **Opona widłowa 200/50-10 — model z referencji zdjęciowej (21.12.2026, test):** użytkownik przesłał zdjęcie opony widłowej QUICK 200/50-10 ACHIEVER PLUS; nowy model `opona-widlowa` w `katalog.html` (`buildOponaWidlowaS`, `SETS.nowe[26]`, `tools/export-glb.mjs`): opona pełna na czarnej feldze 10" — profil gumy obrócony (LatheGeometry) z teksturą boków (ACHIEVER PLUS, 200/50-10, QUICK, linie barku, przetarcia), 2 rzędy po 20 ukośnych klocków bieżnika (przesunięte o pół podziałki), felga z pierścieniem i kołnierzami, tarcza z 5 otworami na śruby, piasta i zawór; 4 materiały z nazwami (`ow_guma_opona`, `ow_bieznik_guma`, `ow_felga_stal`, `ow_zawor_guma`), 3 obrazy w GLB (0 zewnętrznych), 0 BLEND/unlit. GLB 2,46 MB, 4 siatki, 16 084 tri; `audit/audyt-opona-widlowa.json`: 0 otwartych krawędzi, 0 zdegenerowanych, 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych, wymiary 0,461 × 0,206 × 0,461 m, min_z 0,2 mm; `audit/glb-opona-widlowa.json`: bez nazwy 0, bez tekstury 0. Zrzuty 14/14 (`screenshots/opona-widlowa`), miniatura, manifest (`opona-widlowa`), `AUDYT-CZESC2.md` (ocena ZATWIERDZONY). Ograniczenie: to model proceduralny z referencji (kształt, proporcje, kolory, napisy), nie skan ze zdjęcia — faktura gumy i drobne detale są uproszczone.
- **Opony widłowe — 4 wersje „ze złomu” (21.12.2026):** ten sam builder `buildOponaZ(g, opt)` w `katalog.html` dostał opcje zużycia: `plask` (spłaszczenie — pusty balon, wybrzuszenie boków na dole, osadzenie na podłożu), `brud`/`pyl` (błoto i pył na bokach: pas przy stopce, pryśnięcia, zacieki), `wyblak` (wyblakły bok), `pekniecie` (nacięcie z odgałęzieniem), `wys` (grubość klocków — starty bieżnik), `brak` (brakujące klocki), `gwodz` (gwóźdź w klocku), `rdzaFelgi` (pordzewiała felga), kolory. Nowe modele (`SETS.nowe[27..30]`, `OW_ZLOM`): `opona-widlowa-zlom-1` (przebita: k=0,17, gwóźdź, błoto), `opona-widlowa-zlom-2` (pęknięta: k=0,21, pęknięcie, brak 4 klocków), `opona-widlowa-zlom-3` (starta: k=0,11, klocki 5,5 mm, wyblakła, rdzawa felga), `opona-widlowa-zlom-4` (zardzewiała: k=0,24, rdza, brak 6 klocków, pęknięcie). GLB: 2,50–2,96 MB, 4–5 siatek, 15 532–16 164 tri, 3 obrazy, 0 BLEND/unlit, 0 bez nazwy; audyty: 0 otwartych krawędzi, 0 zdegenerowanych, 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych, min_z 0,0 mm (wszystkie stoją na podłodze); wymiary: 46,2×24,6×36,5 / 46,2×25,6×34,6 / 43,9×23,2×37,8 / 46,1×26,3×33,3 cm. Zrzuty 14/14 każde, miniatury, manifest (53 modele), `AUDYT-CZESC2` (wszystkie ZATWIERDZONY).
- **Pralka Whirlpool FreshCare 8 kg — model z referencji zdjęciowej (21.12.2026):** użytkownik przesłał zdjęcie pralki Whirlpool FFB 8258 BSV PL FreshCare 8 kg (czystej i ze złomu); nowy model `pralka-whirlpool` w `katalog.html` (`buildPralkaZ` / `buildPralkaWhirlpoolS`, `SETS.nowe[31]`, `tools/export-glb.mjs`; istniejący model `pralka` bez zmian): biały korpus 60 × 59 × 87 cm (szer. × gł. z drzwiami × wys.) z zaokrąglonymi krawędziami i gęstą siatką, górny pas sterowania (canvas: logo Whirlpool, wnęka dozownika, etykiety programów wokół srebrnego pokrętła, czarny wyświetlacz 1:20 z ikonami, plakietki FreshCare+ i 6, napis „PRALKA PAROWA SILNIK INDUKCYJNY 8 kg”), okrągłe drzwi z jasnym pierścieniem, czarną oprawą, wybrzuszoną szybą z teksturą bębna (biała plamka światła) i uchwytem, linia cokołu; 7 materiałów z nazwami (`pw_*`), 5 obrazów w GLB (0 zewnętrznych), 0 BLEND/unlit. GLB 2,00 MB, 7 siatek, 14 220 tri; `audit/audyt-pralka-whirlpool.json`: 0 otwartych krawędzi, 0 zdegenerowanych, 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych, wymiary 0,600 × 0,593 × 0,869 m, min_z 0,0 mm; `audit/glb-pralka-whirlpool.json`: bez nazwy 0, 2 materiały bez tekstury (chrom, pokrętło — jednolity kolor), 0 unlit. Zrzuty 14/14 (`screenshots/pralka-whirlpool`), miniatura, manifest, `AUDYT-CZESC2.md` (ZATWIERDZONY). Ograniczenia: model proceduralny z referencji (nie skan); szyba drzwi nieprzezroczysta — bęben namalowany na teksturze, brak prawdziwego wnętrza.
- **Pralka Whirlpool — 4 wersje „ze złomu” (21.12.2026):** ten sam builder `buildPralkaZ(g, opt)` dostał opcje zużycia: `brud`/`zolty`/`rdza`/`rysy` (canvas emalii i panelu: pożółknięcie, błoto, zacieki rdzy, rysy), `pekniecie` (pęknięty panel), `dispZepsuty` (zbity wyświetlacz z pajęczyną), `bezDrzwi` (wyrwane drzwi: uszczelka i zamknięty bęben z teksturą), `wgniecenia` (stożki Gaussa na gęstej siatce korpusu i wieka), `zgniot` (zgnieciona góra + przesunięcie + wybrzuszenie); chrom i pokrętło matowieją z rdzą/brudem. Modele (`SETS.nowe[32..35]`, `PW_ZLOM`): `pralka-whirlpool-zlom-1` (brudna: pożółkła emalia, błoto, rdza, rysy), `-2` (wgnieciona: wgniecenia góry, boków i przodu), `-3` (zmiażdżona: zgnieciona góra — 54 cm wys., wybrzuszony korpus, pęknięty panel, zbity wyświetlacz, 66 × 67 × 54 cm), `-4` (rozbita: wyrwane drzwi, otwarty bęben, wgniecenia góry, boku i przodu). GLB: 1,98–2,34 MB, 7–8 siatek, 10 120–14 220 tri, 5–6 obrazów, 0 BLEND/unlit, 0 bez nazwy; audyty: 0 otwartych krawędzi, 0 zdegenerowanych, 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych, min_z 0,0 mm (wszystkie stoją na podłodze); wymiary: 60,0×59,3×86,9 / 60,0×59,3×86,9 / 65,6×67,1×53,9 / 60,0×58,8×86,9 cm. Zrzuty 14/14 każde, miniatury, manifest (58 modeli), `AUDYT-CZESC2` (wszystkie ZATWIERDZONY).
- **Auto — przebudowa wizualna (21.12.2026):** użytkownik zgłosił, że wrak auta nadal wygląda tragicznie; stary GLB zabezpieczono jako `models/auto-v1-zapasowy.glb` (manifest: `zapasowy`). Przepisano `buildAutoS` w `katalog.html` (ID `auto` bez zmian) i dodano proceduralne tekstury canvas: `autoBodyTex`, `autoCabinTex`, `autoPanelTex`, `autoHoodTex`, `autoRustTex`, `autoSteelTex`, `autoChromeTex`, `autoBumperTex`, `autoTireTex`, `autoRimTex`, `autoGlassTex(kind)` (side/rear/front/crack), `autoLampTex(kind)` (clear/red/amber/white), `autoPlateTex` → materiały `M7_*` (m.in. `M7_undercoat`, `M7_trim`, `M7_seam`). Lakier wyblakły z mottlingiem, zaciekami, odpryskami do rdzy i przetarciami; maska z odbarwieniem i wgnieceniem; dach z pasami kurzu i odpryskami. Kabina: skorupa z prawdziwymi otworami, szyby wpuszczone w otwory (lift −5 mm), ramki gumowe, chromowane listwy i rynny, ciemne wnętrze widoczne przez szkło, lewa tylna szyba pęknięta (pajęczyna), tabliczka rejestracyjna i naklejka za szybą. Drzwi: osobne panele z realną szczeliną ~1 cm i ciemnym tłem `M7_seam`, klamki, wkładki zamka, listwy, wgniecenia (prawy przód, lewy tył), zarysowanie prawego przedniego. Koła: opona z własną siatką 96×21 i geometrycznym bieżnikiem, felga z 10 prawdziwymi otworami, piasta i 4 śruby; prawe przednie koło lekko spłaszczone. Zderzaki: grubszy profil z fazą, gumowe odbojniki, wsporniki, deflektor, tablice `ZŁ 317K` przód/tył. Światła: reflektory podwójne w chromowanej ramce z wnęką i dzielnikiem, kierunkowskazy; tylne klastry 3-sekcyjne w ramce; 0 unlit. Podwozie: ciemna płyta podłogowa z teksturą, progi, podłużnice, sanki, wahacze, belka tylna, zbiornik, wydech (tłumik + okrągłe rury + wieszaki), kolumny MacPhersona, tarcze i zaciski. Rdzawe nadkola (4), rdzawe listwy na prawej stronie, brak prawego lusterka (stopa + śruby), brak jednej wycieraczki, zgięta antena. Asymetria: prawa strona zarysowana i bez lusterka, lewa z pękniętą szybą i pełnym lusterkiem. Eksport: `models/auto-v1.glb` 19,86 MB, 34 siatki, 87 803 trójkąty, 34 materiały z nazwami, 29 obrazów w GLB, 0 unlit, 4 BLEND; `audit/audyt-auto.json`: 0 zdegenerowanych, 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 brył z ujemną objętością, otwarte 4701 (taśmy szyb, uszczelek, listew, rynny, płyty szklane — celowo otwarte wstęgi), 2 grupy luźne (nadwozie+zawieszenie; osobna płaszczyzna lusterka), 69 par przenikań (szyby w uszczelkach, listwy w blasze), UV poza medianą w 12 siatkach (powtarzane tekstury). Wymiary 4,556 × 1,855 × 1,555 m, min_z 0; zrzuty 14/14 odświeżone (aktualne, zgodne z sha256 GLB), miniatura, manifest (`zapasowy` + opis), `swiat/POPRAWKI.md`. Strona `index.html` i inne modele nietknięte.
- **Auto w świecie (21.12.2026):** po podmianie modelu `auto-v1` przebudowano mapę w Blenderze (watcher `swiat/sterowanie.py`, `swiat/log.txt`: OK, 15 272 obiekty, `swiat/swiat.blend`); w pliku sprawdzono 9 obiektów `Auto_*` z nowymi materiałami `M7_*` (commit `19def4c`).
- **Świat — unikanie kolizji przy rozmieszczaniu (22.12.2026):** w `swiat/zadanie.py` system zajmowania miejsca (`_ZAJETE`, `_wymiary`, `_styk` — okręgi z marginesem 0,22 m i przedziały Z, `zajmij` — spiralne przesuwanie kandydata) używany przez `wstaw_model`, `paleta`, `stos_opon`, `szpula`, `stos_kontenerow`; miejsca stosów `Kontenery_A`/`Kontenery_B` rezerwowane przed losowaniem strefy 1 (`pomij`). W logu licznik `kolizje`. Przebudowa bez okna: `OK`, 15 272 obiekty, `kolizje: 0`; niezależne sprawdzenie bbox w `swiat/swiat.blend`: 0 kolizji (wcześniej m.in. pralka w kontenerze, auto w beczce i lodówce). Commit `142930d`.
- **Porządek w plikach — `archiwum/` (22.12.2026):** wszystkie pliki spoza gry przeniesione do jednego katalogu `archiwum/`: `asteroid-miner.html`, `KOMUNIKAT-DO-DRUGIEGO-CZATU.md`, `modele/` (12 `junk-*.glb`, `telewizor-av1.glb`, `auto-v1-zapasowy.glb`), `tv/` (`tv-3d.html`, `tv-zrzuty.html`, zrzuty `tv-v4-*.png`, `tv-v5-*.png`), `katalog-zrzuty/` (`katalog-*.png`, `arkusz-nowe-v10.png`), opis `archiwum/README.md`. Usunięto `models/stare/`; ścieżki w `models/biblioteka.json` (`glb`, `zapasowy`) poprawione (0 brakujących plików). `.gitignore`: dodano wyniki budowy świata (`swiat/swiat.blend`, `.blend1`, `log.txt`, `shading.txt`); usunięto starą kopię `swiat/swiat.blend1` (62 MB). `README.md` i `STAN-PRAC.md` zaktualizowane. Test laboratorium po zmianie: 58/58 OK, 0 błędów. Commit `03b6e27`.
- **Świat w Blenderze — przegląd i lista zmian od użytkownika (22.12.2026):** otwarto `swiat/swiat.blend` w Blenderze 5.3.1 (bez okna), zrobiono 12 tymczasowych zrzutów podglądowych (cała mapa z boku i z góry, baza ×2, strefy 1–4 ×2) i obejrzano je. Wnioski: układ i porządek dobre (baza w środku, 4 pierścienie, 0 kolizji); środek bazy to pusty plac 38 m, budynki tylko na obrzeżu; strefy rzadkie, obiekty rozrzucone pojedynczo (S1 585, S2 865, S3 673, S4 945 obiektów); strefy mało się różnią; ogrodzenia stref to wysokie jasne pasy. Polecenia użytkownika do świata (do zrobienia w `swiat/zadanie.py`, nie zrobione): lampy mają dawać światło (teraz tylko wyglądają); więcej szczegółów we wszystkich budynkach; ubytki w domach/budynkach (uszkodzenia ścian); więcej poligonów w większości bloków, żeby zaokrąglenia były prawdziwe; hałdy złomu mają wyglądać jak kupki złomu, a nie piach ze śmieciami. Do decyzji: zapełnić środek bazy, zagęścić strefy 2–3, układać w skupiska, dodać strefie 3 bunkry/posterunki, zmniejszyć lub obniżyć ogrodzenia stref. Zapamiętane w `STAN-PRAC.md` (sekcja „Świat w Blenderze — przegląd i zmiany do zrobienia”).
- **Próba na kopii świata z darmowymi paczkami (22.12.2026, niezacommitowane):** pobrano bez logowania rzeczy CC0: 11 modeli Poly Haven (opona, 2 felgi, worek, puszka, przykryte auto, bariera betonowa, kosz, kanister, puszka oleju, butla) i 5 tekstur PBR ambientCG (CorrugatedSteel009, Concrete034, Plaster001, PaintedPlaster017, Rust004). Na kopii `swiat/test/swiat-test.blend` (oryginał nietknięty) podmieniono materiały `Cegla`, `Blacha`, `Beton`, `Halda`, `Halda_rdza` na nowe tekstury (rzut pudełkowy ze współrzędnych obiektu — świat nie ma UV) i ułożono 28 modeli złomu na hałdzie `Halda_S1_0`. Obejrzane zrzuty: modele Poly Haven wyglądają realistycznie (opony, felgi, worki, kanistry, butle), hałda z teksturą rdzy wygląda lepiej niż piach; budynki wymagają UV w `zadanie.py`. itch.io blokuje pobieranie skryptem, Fab wymaga konta Epic. Test niezacommitowany (`swiat/test/`, ok. 130 MB), stan prac: sekcja „Świat w Blenderze — przegląd i zmiany do zrobienia”.
- **Laboratorium — modele testowe Poly Haven i kategorie (22.12.2026):** 11 modeli Poly Haven (CC0, 1k PBR: opona, 2 felgi, worek, puszka, przykryte auto, bariera betonowa, kosz, kanister, puszka oleju, butla) wyeksportowano do `models/ph-*-v1.glb`, dodano miniatury, 154 zrzuty kontrolne (14 na model) i wpisy w manifeście (69 modeli: 46 bieżących + 11 testowych `ph-*` + 12 starych). Nowa kategoria `poprawione-tekstury` („poprawione tekstury (test)”); `models/biblioteka.json` ma `kategorieNazwy` (czytelne nazwy kategorii, m.in. „stare wersje”), a `models-lab.html` pokazuje je na liście i w filtrze. Kolejność kategorii: typy → poprawione tekstury (test) → stare wersje. Statusy: 22 ZATWIERDZONY, 14 DROBNE POPRAWKI, 21 OCZEKUJE NA AUDYT (10 z mapy + 11 `ph-*`), 12 STARA WERSJA. Test labu: 69/69 OK, 0 błędów, 0 wycieku pamięci; strona sprawdzona zrzutem (`#id=ph-bariera-betonowa`, „Modeli: 69 z 69”, galeria 14 zrzutów). Modele `ph-*` nie są podłączone do gry.
- **Teren, pogoda i roślinność w świecie Blender (22.12.2026, `swiat/zadanie.py`)**: dodano animowany wygląd terenu w klatkach 1–200. Klatka 1: szare niebo (`Niebo` — kopula), 12 chmur (`Chmura_*`), deszcz (`Deszcz`, 650 kresek, opada i znika do ~klatki 46), 16 błyszczących kałuż (`Kaluza_*`), ciemna mokra ziemia (kluczowane kolory `Ziemia`, `Baza`, `Strefa 1–4`), słabe zimne słońce. Z czasem: chmury się rozwiewają, kałuże wysychają, słońce jaśnieje i ciepleje, niebo błękitnieje i pojawia się tarcza słońca (`Slonce_tarcza`), ziemia zielenieje, wyrasta trawa (`Trawa_*`: 38 grup, ~3700 kępek, falami od bazy na zewnątrz), krzaki dostają zielone liście (`Krzak_liscie`, 82 sztuki), 52 drzewa rosną (`Drzewo_*`: pień + korona z 26 klombów; baza 7, S1 10, S2 12, S3 11, S4 12). Przebudowa `swiat/zadanie.py` bez okna: `OK`, kolizje 0. Obejrzane zrzuty EEVEE (klatki 1, 110, 200 — baza, strefa 1, mapa): klatka 1 ma szare niebo, deszcz i ciemną ziemię bez trawy; klatka 200 ma błękitne niebo, słońce, trawę i zielone drzewa. Zrzuty zapisane w `swiat/podglady-terenu/` (7 plików PNG). Uwaga: animowane kolory węzłów widać w renderze; podgląd „Solid” pokazuje kolory końcowe. Nie ruszone: `swiat/render_test.py` (zmiana drugiego czatu), `swiat/test/`, `index.html`.
- **Świat — darmowe assety CC0 i reakcja na postęp gry (22.12.2026, `swiat/zadanie.py`)**: pobrano i dodano do `swiat/tekstury/` (źródła i licencje w `swiat/tekstury/SOURCES.md`): nakładkę deszczu `deszcz-nalozka.png` (OpenGameArt „rain”, CC0, 1480×960, białe kreski na przezroczystym tle), materiał kałuż „Wet Mud Puddles” (CC0 Materials, 1K JPG: `kaluza-dyfuzja.jpg`, `kaluza-chropowatosc.jpg`, `kaluza-normalna.jpg`) i HDRI „Overcast Soil” (Poly Haven, CC0, `niebo-pochmurne-1k.hdr` 1024×512). W `swiat/zadanie.py`: nowa funkcja `tekstura_sw()` (ładuje z `swiat/tekstury/` i pakuje do `.blend`); `Deszcz` to teraz 8 przezroczystych płaszczyzn dookoła mapy (promień 52 m) z teksturą nakładki (tryb BLENDED), mapowanie tekstury przewijane w dół klatki 1–44; `Kaluza_*` mają UV i materiał PBR (kolor×chłodny mnożnik, chropowatość, normalna, emisja 0,16); kopuła `Niebo` i świat `Swiat` używają HDRI (węzeł Environment + Mix: 1 = HDRI do klatki 70, 0 = błękit od klatki 140). Postęp gry: tekst `postep_gry.py` (zarejestrowany) dodaje właściwość sceny `postep_gry` (0–100%) i panel „ZLOMOWNIA — postęp gry” w panelu bocznym 3D (N); zmiana wartości ustawia klatkę `1 + postęp·1,99`; na osi czasu 5 znaczników (0/25/50/75/100%). Przebudowa bez okna: `OK`; sprawdzone bez okna: 5 obrazów spakowanych, `Deszcz` BLENDED z UV, `Kaluza_0` z UV, tekst zarejestrowany, `postep_gry` 100 → klatka 200, 40 → klatka 81, 0 → klatka 1 (wartość zapisuje się w pliku). Obejrzane zrzuty EEVEE (960×540, `swiat/podglady-terenu/assety_*`, 8 plików): klatka 1 — deszcz widoczny jako białe smugi, szare niebo z HDRI (chmury i linia drzew na horyzoncie), kałuża to szary mokry plac z teksturą; klatka 45 — deszcz zniknął, niebo nadal HDRI; klatka 110 — niebo przechodzi w błękit (widać jeszcze rozmytą linię drzew z HDRI); klatka 200 — czysty błękit, trawa, zielone krzaki i drzewa. Gra `index.html` nie wczytuje `swiat/swiat.blend` — postęp z gry nie jest jeszcze podłączony do tego suwaka.
- **Świat — portale na niebie i wylatujące śmieci (22.12.2026, `swiat/zadanie.py`)**: na początku (klatki 1–78, deszcz i szare niebo) co chwilę w innym miejscu nieba otwiera się portal i wylatują z niego śmieci — tylko scena, śmieci lecą łukiem w stronę mapy i znikają w powietrzu (nie spadają na ziemię, nie trafiają do `_ZAJETE`). 6 portali `Portal_0–5` (starty klatek 1, 10, 20, 30, 41, 52; każdy otwarty 26 klatek: rozwiście 5 klatek, otwarty, zamknięcie 6 klatek) w różnych miejscach nieba dookoła mapy (azymut 52–320°, odległość 110–140 m, wysokość 54–76 m, promień 8,5–12 m), owalne (skala 0,85 × 1,12), zwrócone w stronę środka mapy. Każdy portal to 3 przezroczyste płaszczyzny (tryb BLENDED, emisja): ciemny wir `Portal_tlo`, jasny wir `Portal_*_wir` (obraca się o 360° — tekstura `portal-wir.png`), pierścień `Portal_*_piercien` (obraca się w drugą stronę — `portal-piercien.png` albo `portal-piercien2.png`). Śmieci: 42 obiekty `Smiec_*` (7 na portal, startują od klatki +6 co 2 klatki) — modele Poly Haven (CC0) `ph-worek`, `ph-puszka`, `ph-kanister`, `ph-puszka-oleju`, `ph-butla`, `ph-kosz`, `ph-opona`, `ph-felga-1`, skala dobrana do rozmiaru 2,2–3,4 m (×0,85–1,2), lot w stronę mapy 14–24 m/s z odchyleniem bocznym ±4,5 m/s i grawitacją 12 m/s², obrót w locie, skalowanie do 0 w powietrzu po 16–22 klatkach. Nowe tekstury CC0 z paczki „Particle Pack” (Kenney): `swiat/tekstury/portal-piercien.png`, `portal-piercien2.png`, `portal-wir.png` (512×512 z kanałem alfa; opis w `swiat/tekstury/SOURCES.md`). Przebudowa bez okna: `OK`, `Saved as "swiat.blend"`; sprawdzone bez okna: 6 portali, 42 śmieci, 3 obrazy portali spakowane, klatka 1 i 100 — brak portali i śmieci w powietrzu, klatki 12–70 — portale widoczne (1–2 naraz) i 12–14 śmieci w powietrzu na wysokości 50–78 m. Obejrzane zrzuty EEVEE (960×540, `swiat/podglady-terenu/portale_*`, 13 plików): stan świata f01 (deszcz, ciemne mokre podłoże, szare niebo) i f200 (zieleń, drzewa, trawa — bez portali); niebo f01–f70 — w klatce 1 brak portalu, w klatkach 13–35 widać pomarańczowe owalne portale z pierścieniem run i ciemnym wirem, z portali wylatują ciemne śmieci (opona, kanister, worek, puszki — rozpoznawalne z bliska w `portale_detal_f14.png`), fragment portalu za chmurą; od klatki 45 portale znikają; strona południowa f46 — osobny portal na innym krańcu nieba. Ograniczenie: domyślna kamera mapy patrzy w dół, więc portali nie widać w widoku z domyślnej kamery — widać je z ziemi (Walk Navigation) albo z kamery skierowanej w niebo.
- **Świat — portale znikają z postępem (22.12.2026, `swiat/zadanie.py`)**: użytkownik: „te portale muszą znikać z postępem”. Portale i śmieci są już sterowane postępem przez klatkę (`postep_gry` 0–100% → klatka 1–200), ale po zamknięciu portali śmieci ostatniego portalu leciały jeszcze do ~klatki 92 (≈46% postępu). Poprawka: starty portali przyspieszone z 1, 10, 20, 30, 41, 52 na 1, 8, 15, 22, 29, 36 (każdy otwarty 26 klatek jak wcześniej); lot śmieci bez zmian (16–22 klatki). Sprawdzone bez okna w `swiat.blend` po przebudowie (`OK`): 15 743 obiekty, 291 materiałów, 183 obrazy; klatka 1 — 0 portali i 0 śmieci, klatki 5–60 — 1–4 portale i do 20 śmieci w powietrzu, klatka 62 — 0 portali i 8 śmieci, klatka 70 — 2 śmieci, klatka 76 (≈38% postępu) i dalej (78, 90, 100, 150, 200) — 0 portali i 0 śmieci; ostatni portal widoczny w klatce 61 (≈30%), ostatni śmieć w klatce 72 (≈36%). Zrzutów nie robiono (zmiana tylko czasu trwania). Pomiar pod przeniesienie świata do gry: 14 907 siatek, 5,18 mln trójkątów, `swiat.blend` 89,4 MB; eksport testowy bazy (promień 45 m, 1930 obiektów) do GLB — 10,0 MB w 2,4 s (plik tymczasowy, nie w repo). Nie ruszone: `index.html`, `swiat/render_test.py`, `swiat/test/`.
