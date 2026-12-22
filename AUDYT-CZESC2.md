# AUDYT CZĘŚCI 2 — pełny audyt A–E wszystkich modeli 3D ZŁOMOWNI

Data: 2026-12-21. **Aktualizacja 2026-12-22:** tabela i liczby poniżej dotyczą 48 ocenionych modeli (stan 21.12.2026). Od tego czasu doszło 10 propsów z mapy świata (`opona`, `stos-opon`, `paleta`, `lampa`, `slupek`, `bariera`, `szpula`, `krzak`, `halda`, `plot-stary`) ze statusem **OCZEKUJE NA AUDYT** — manifest ma teraz 58 pozycji (46 bieżących GLB + 12 starych), zrzuty 813 plików, test laboratorium 58/58 OK. Aktualny stan: `STAN-PRAC.md`.

Podstawa: `models/biblioteka.json`, pomiary Blendera 5.3.1 (`audit/audyt-<id>.json`, `audit/glb-<id>.json`, `audit/grupy-<id>.json`; skrypty `tools/blender-audyt.py`, `tools/blender-grupy.py`, `tools/blender-check.py`) i przegląd zrzutów kontrolnych `screenshots/<id>/*.png`. Inwentaryzacja: `INWENTARYZACJA.md`. Treść zadania i statusy: `ZADANIE-AUDYT-LAB.md`.

## Metoda i zakres

- **A. Geometria:** liczba siatek/trójkątów, wymiary vs opis, otwarte krawędzie (po spawaniu wierzchołków), krawędzie >2 trójkątów, zdegenerowane trójkąty (pole ≈ 0), zdublowane trójkąty w przestrzeni świata (z-fighting), grupy elementów nieprzytwierdzonych (odstęp > 6 mm od podłoża — skrypt `blender-grupy.py`, dokładne odległości).
- **B. Normalne i widoczność:** spójność zwrotów ścianek w obrębie bryły (krawędź z 2 ściankami o tym samym kierunku = błąd), objętość ze znakiem dla brył zamkniętych (ujemna = normalne do środka), otwarte krawędzie na bryłach (brak kapsli/ścianek), ustawienia DoubleSide/BackSide w GLB. UWAGA: pełna kontrola „czy powierzchnia jest widoczna z właściwej strony” wymaga też oglądu 3D; tu opieram się na pomiarach + zrzutach.
- **C. Kolizje i przenikanie:** pary obiektów o przecinających się trójkątach (BVH, liczba par), zdublowane trójkąty (z-fighting), odległości grup.
- **D. Materiały i tekstury:** nazwy materiałów w GLB, alphaMode (BLEND/MASK), DoubleSide, unlit, obecność UV, rozciągnięcie UV (>25× mediany), tekstury osadzone w GLB vs zewnętrzne. depthWrite i side w r128 nie są zapisane w GLB — sprawdzane w laboratorium przy testach.
- **E. Wygląd:** przegląd zrzutów kontrolnych (front-45 wszystkich modeli + widoki dodatkowe: bottom beczki, front/top dronu, rear-45 auta, rear-45 pralki i komputera, details czołgu, left-45 transformatora, interior płonącej beczki).

## Podsumowanie

| Status | Liczba |
|---|---:|
| ZATWIERDZONY | 22 |
| DROBNE POPRAWKI | 14 |
| DO PRZEBUDOWY | 0 |
| STARA WERSJA (archiwum) | 12 |
| **Razem** | **48** |

Wszystkie ocenione GLB (stan 2026-12-21): 0 zdegenerowanych trójkątów, 0 krawędzi >2 trójkątów, 0 brył z ujemną objętością. Niespójne zwroty ścianek: 0 (w `auto` naprawione 2026-12-20: było 64 — kapsle `loftMesh`). Zdublowane trójkąty: tylko `czolg` (96). Otwarte krawędzie: 14 modeli (głównie płaszczyzny 2-tri + radiatory, węże, koła, gąsienice, beczka).

### Postęp prac (Część 5, 2026-12-20)

- **G1** (nazwy materiałów) — odłożone przez użytkownika na sam koniec.
- `auto` — zwroty ścianek: 64 → 0 (kapsle `loftMesh`); nowy GLB; zostały koła/UV/światła.
- `beczka` — etykieta wygięta po płaszczu (przylega), wieko poszerzone 250 → 280 mm (styka się z płaszczem); grupy luźne 2 → 0; otwory płaszcza nadal 56 (zakryte dennikiem i wiekiem).
- `skrzynia` — stopy podwyższone 50 → 70 mm (szczelina 15–18 mm usunięta), grupy luźne 1 → 0.
- `transformator` — podstawa 80 → 120 mm (styka się z korpusem), śruby i izolatory osadzone w płycie, radiatory dosunięte do korpusu; grupy luźne 6 → 0.
- `dron` — 4 diody (kule) osadzone w oprawach silników; grupy luźne 7 → 3 (zostały 3 drobne).
- `zlom` — 3 odłamki osadzone na podłożu; grupy luźne 2 → 0.
- `pralka` — listwa pokrywy podniesiona na 893 mm (widoczna, dotyka korpusu), końce 3 węży zakryte kulami (rury nadal otwarte w siatce: 3 × 16 krawędzi); grupy luźne 1 → 0.
- `ramie-kop3r` — tabliczka osadzona w wieżyczce (222 → 210 mm); grupy luźne 1 → 0.
- `auto` (2) — opony domknięte w profilu (otwarte krawędzie 1512 → 1224), poświata świateł jako materiał PBR z emisją zamiast unlit/additive (8 × BLEND); zostały 16 grup dekoracyjnych (listwy/etykiety/lusterka).
- `terminal` — szczeliny wentylacyjne monitora podniesione na powierzchnię (262 → 296 mm, były ukryte wewnątrz), tabliczka waluty i plakietka dosunięte do cokołu (237 → 230,5 mm); grupy luźne 7 → 0.
- `czolg` — z-fighting: zdublowane trójkąty 96 → 0 (dwa pręty koszyka reflektora rozsunięte o 12 mm); zostały luźne elementy i 604 siatki.
- `wieza` — tabliczka z przodu podstawy osadzona w podstawie (z 785 → 752 mm); grupy luźne 1 → 0.
- `ramie-kop3r` (Etap 3) — pomarańczowa powłoka dostała teksturę (nowy materiał TEXMAT.orange: farba z rysami i rdzą); tekstury w GLB 0 → 1.
- **Etap 3–4 (wspólna biblioteka tekstur, 2026-12-20):** mapa `TXM` (stal, farba, rdza, guma, drewno, tkanina, kamuflaż) + `tmat()` — wszystkie płaskie materiały M/M2/M3/M4/M5/M6/M7/TEXMAT dostały tekstury i wspólne obrazki (mniej obrazów w GLB).
- `stanowisko-komputer` — scalono siatki wg materiału (267 → 36 siatek), blat/rama/narzędzia z teksturami, diody i ekran jako PBR, dekal waluty osadzony na obudowie huba; grupy luźne 4 → 0 (1 grupa).
- `dron` — diody i soczewka kamery jako PBR z emisją, diody osadzone w silnikach, scalenie wg materiału; grupy luźne 3 → 0, tekstury 1 → 2 obrazy (wspólne mapy).
- `czolg` — scalenie siatek wg materiału (604 → 14 siatek), tekstury farby/kamuflażu, gąsienic, plandeki, bębnów i stali; grupy luźne 38 → 0 (1 grupa), z-fighting 0.
- `auto` — tekstury grilla/listew/gumy/chromu/wnęk, scalenie wg materiału (35 siatek), tablice i poświata osadzone; 16 grup dekoracyjnych połączonych z bryłą: grupy luźne 16 → 0 (1 grupa).
- `komputer` — mysz osadzona przy klawiaturze i na podłożu; grupy luźne 1 → 0.
- `beczka` — domknięte dno, wieko i etykieta (otwarte 78 → 6: szew etykiety).
- `transformator` — domknięte izolatory ceramiczne (otwarte 108 → 0).
- `czolg` — domknięte otwory felg i obręcze opon (otwarte 1324 → 64: końce haków/koszyka reflektora i tablica).
- `plonaca-beczka` — dno beczki i podszewka domknięte; płomienie bez zmian (odłożone przez użytkownika).
- `wieza` — 4 bloki z teksturami (rdza, stal, farba, kamuflaż) zamiast płaskich kolorów.
- **G1 (2026-12-20, koniec):** nazwy materiałów w GLB — `nazwijMaterialy()` w `katalog.html`, ponowny eksport 25 modeli (telewizor nietknięty); `bez nazwy` 0 we wszystkich modelach bieżących.
- **Część 9H (interakcje w labie, 2026-12-20):** komputer (zasilanie, ZŁOM OS 3.1, zakładki, pendrive), terminal (zasilanie, ekrany MENU/SKAN/LOG), stanowisko-komputer (ZŁOM OS 4.2, pendrive/hub), prasa (start/stop, prędkość, ruchomy tłok `prasa_tlok`, ekran), skrzynia (uchylne łukowe wieko `skrzynia_wieko`, puste wnętrze), pendrive (rozpad na cząstki Ƶ). To jedyne modele interaktywne (decyzja użytkownika; dron i ramię bez interakcji). 9G pominięta (bez otwierania pralki/lodówki).
- **Część 9D/K/L (2026-12-20):** miniatury biblioteki odświeżone (`tools/mini-odswiez.mjs`, 26 modeli), test całej biblioteki `tools/test-labu.mjs`: 38/38 modeli OK, 0 błędów, brak wycieku pamięci; `audit/test-labu.json`.
- **Część 9I (2026-12-20):** gra `index.html` ładuje 15 GLB z `models/`; 65/65 obiektów złomu w 4 strefach z nowych modeli, logika `JUNK_DEFS` bez zmian, awaryjny model proceduralny; test headless: 15/15 plików, 0 błędów, rozbicie działa.
- **Płomienie `plonaca-beczka` + Część 10 (2026-12-20, koniec projektu):** płomienie jako PBR `plonaca_flame` z mapą emisji i teksturą z kanałem alfa (jedna wspólna tekstura), żar jako PBR `plonaca_emberHot`/`plonaca_emberCore`; GLB: 0 unlit (było 14), 5 obrazów (było 16), 2,09 MB (było 2,39 MB), 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych; nowy eksport, pomiar Blendera, zrzuty 15 plików odświeżone; laboratorium: animacja ognia (ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200%, kołysanie płomieni, drganie światła i iskier) — sprawdzona headless (12 płomieni, 1 światło, 1 punkty, 0 błędów). Raport końcowy: `RAPORT-KONCOWY.md` + `raport-koncowy.html`.
- **Część 5 zamknięta (2026-12-20)**: otwarte bryły domknięte tam, gdzie były wadą; pozostałe otwarte powierzchnie są celowe (ekrany, dekal 2-trójkątne, taśmy szyb/ozdób, końce węży i rur, otwarty wierzch beczki ognia). Zrzuty kontrolne: 533 pliki, 38 modeli, wszystkie aktualne.

## Tabela raportu (Część 4) — modele bieżące

Uwaga: opisy w kolumnach tabeli pochodzą z audytu Części 2 (stan przed pracami Części 5); aktualne statystyki i nazwy materiałów są w `models/biblioteka.json` i `audit/glb-*.json`. Dziennik zmian: `AUDYT-WIZUALNY.md` §8.

| Model | Geometria | Normalne i prześwity | Materiały | Ogólna ocena | Status |
|---|---|---|---|---|---|
| `telewizor` | OK (9690 tri; 0 zdegenerowanych, 0 >2 ścianek). Otwarte 156: płaszczyzny 2-tri (ekran, etykiety) + Mesh_63/17/27 — listwa głośnika; zaakceptowane w audycie AV-2. Brak szczelin — 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; kapsel kaptura naprawiony w AV-2 (normalne na zewnątrz, brak prześwitu). | OK — 16 materiałów z nazwami AV2_*, 11 tekstur w GLB, 0 zewnętrznych; 1 BLEND (AV2_emissive_glow — poświata ekranu); bez DoubleSide. UV kompletne; 7 siatek z rozciągnięciem >25× mediany (płaskie płytki — do sprawdzenia przy okazji). | Wygląda jak telewizor CRT AV-2, proporcje zgodne z opisem (64×48, z anteną ~105 cm), materiały jak w rzeczywistości, detale logiczne. | **ZATWIERDZONY** |
| `pralka` | Otwarte 60 (3 siatki węży po 16 — otwarte końce rur) + 1 grupa luźna; 0 zdegenerowanych, 0 >2. Wymiary 0,719×0,998×1,011 (opis 60×85 + węże). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 37 materiałów w GLB bez nazw (G1); 5 tekstur w GLB, 0 zewn.; 0 BLEND; UV kompletne; 3 siatki z rozciągnięciem UV. | Rozpoznawalna pralka automatyczna z panelem, szufladą i wężami; proporcje i materiały poprawne. | **DROBNE POPRAWKI** |
| `lodowka` | OK (2780 tri; otwarte 16 = 4 płaszczyzny 2-tri etykiet); 1 grupa, brak szczelin. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 12 materiałów bez nazw (G1); 3 tekstury w GLB; 0 BLEND; UV kompletne; 7 siatek z rozciągnięciem UV. | Rozpoznawalna lodówka, proporcje zgodne z opisem (60×170), materiały poprawne. | **ZATWIERDZONY** |
| `kuchenka` | OK (4824 tri; 0 otwartych krawędzi, 0 zdegenerowanych); 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 11 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; UV kompletne. | Rozpoznawalna kuchenka z płytą i pokrętłami; proporcje i materiały poprawne. | **ZATWIERDZONY** |
| `beczka` | Otwarte 60: Mesh_0 56/672 — brak dna (widać otwór od spodu) + etykieta 2-tri. 0 zdegenerowanych. | OK — 0 niespójnych zwrotów, dodatnie objętości. Prześwit od spodu wynika z braku dna, nie z normalnych. | 5 materiałów bez nazw (G1); 2 tekstury w GLB; 0 BLEND; UV kompletne. | Rozpoznawalna beczka metalowa; od spodu otwarta; obręcze (Mesh_3/4, z 862–898 mm) i etykieta Mesh_7 w odstępie 11–18 mm od płaszcza. | **DROBNE POPRAWKI** |
| `skrzynia` | 0 otwartych krawędzi, 0 zdegenerowanych. Elementy luźne: korpus (21 obiektów, 1348 tri) stoi na wys. 65–609 mm, a stopy (Mesh_0/1) na 0–50 mm — szczelina ok. 15 mm (dystans 18 mm). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 5 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; UV kompletne. | Rozpoznawalna skrzynia z okuciami; proporcje zgodne z opisem (82×63×54). | **DROBNE POPRAWKI** |
| `komputer` | Otwarte 84: Mesh_16 80/768 (obudowa/ramka monitora — do sprawdzenia i domknięcia) + płaszczyzna; 1 grupa luźna: Mesh_21+22 (334 tri, z 6–41 mm) 26 mm od bryły (mysz/podkładka?). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 8 materiałów bez nazw (G1); 4 tekstury w GLB; 0 BLEND; UV kompletne. | Rozpoznawalny stary komputer CRT z klawiaturą; proporcje poprawne, powierzchnie czytelne. | **DROBNE POPRAWKI** |
| `transformator` | Otwarte 108: 3 radiatory Mesh_24/27/30 po 36/288 (blachy żeber) + płaszczyzny. Grupy luźne: korpus (13 obiektów, 1896 tri, z 100–1660 mm) 20 mm nad podstawą; 2×8 śrub (96 tri, z 250–1250 mm) 192 mm od podstawy; 3 pary izolatorów (180 tri, z 1665–1780 mm) 5 mm nad korpusem (nie połączone w grupie). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 8 materiałów bez nazw (G1); 2 tekstury w GLB; 0 BLEND; 12 siatek z rozciągnięciem UV (płytki/etykiety). | Rozpoznawalny transformator z radiatorami i izolatorami; proporcje zgodne z opisem (160×178×80). | **DROBNE POPRAWKI** |
| `auto` | Otwarte 1512 (m.in. koła/błotniki Mesh_130/147/164/181 po 72/648); 0 zdegenerowanych; 16 grup nieprzytwierdzonych ≥ 9,5 mm (m.in. Mesh_122/123/124/81… po 216 tri — koła/światła?, płaszczyzny 2-tri). | ✅ naprawione 2026-12-20: 64 → 0 niespójnych zwrotów (błąd kapsli w `loftMesh`: tylny kapsel nadwozia i kabiny miał odwrócone ścianki; oba kapsle spójne z powierzchnią boczną; audyt nowego GLB: 0). | 35 materiałów bez nazw (G1); 5 tekstur w GLB; 8 BLEND unlit (światła: reflektory/pozycyjne — additive zapisany jako alpha-blend), 7 DoubleSide (szyby, czarne elementy); 16 siatek bez UV; 7 z rozciągnięciem UV. | Wygląda dobrze: wrak auta z szybami, kołami, lusterkami, tablicą; proporcje zgodne z opisem (450×168, z lusterkami 199, wys. 143/164). | **DROBNE POPRAWKI** |
| `czolg` | Otwarte 1324 (koła/gąsienice, Mesh_48/62/76/90 po 56/448), 604 siatki, 3,74 MB; 38 grup nieprzytwierdzonych ≥ 21 mm (gąsienice: 2×26 obiektów, 2×87 obiektów, pojedyncze 12-tri). 96 zdublowanych trójkątów między Mesh_36 i Mesh_37 (z-fighting). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 14 materiałów bez nazw (G1); 4 tekstury w GLB; 1 BLEND (alpha=1, 2 siatki — szyba/peryskop), 1 DoubleSide (50 siatek — czarne elementy); UV kompletne. | Wygląda dobrze: czołg z wieżą, działem, gąsienicami, kamuflażem, numerem 317; proporcje zgodne z opisem (585×240, wys. 243). | **DROBNE POPRAWKI** |
| `kontener-rdzawy` | OK — 954 tri; otwarte 4 = 1 płaszczyzna 2-tri; 1 grupa; wymiary 6,13×2,46×2,605 (opis 606×259×244). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 4 materiały bez nazw (G1); 2 tekstury w GLB; 0 BLEND; UV kompletne; 9 siatek z rozciągnięciem UV (panele). | Rozpoznawalny kontener 20 stóp, wariant rdzawy; dobrzy kandydaci — ten sam kod co pozostałe 3 warianty. | **ZATWIERDZONY** |
| `kontener-niebieski` | OK — jak kontener-rdzawy (954 tri, otwarte 4 = płaszczyzna). | OK. | 4 mat. bez nazw (G1); 2 tekstury; 0 BLEND; UV OK. | Kontener 20 stóp, wariant niebieski — poprawny. | **ZATWIERDZONY** |
| `kontener-zielony` | OK — jak kontener-rdzawy (954 tri, otwarte 4 = płaszczyzna). | OK. | 4 mat. bez nazw (G1); 2 tekstury; 0 BLEND; UV OK. | Kontener 20 stóp, wariant zielony — poprawny. | **ZATWIERDZONY** |
| `kontener-zolty` | OK — jak kontener-rdzawy (954 tri, otwarte 4 = płaszczyzna). | OK. | 4 mat. bez nazw (G1); 2 tekstury; 0 BLEND; UV OK. | Kontener 20 stóp, wariant żółty — poprawny. | **ZATWIERDZONY** |
| `reaktor` | OK — 5490 tri; otwarte 4 = płaszczyzna ekranu; 0 zdegenerowanych; 1 grupa; wymiary 1,56×1,56×2,31. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 5 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; 1 unlit (ekran); UV OK. | Rozpoznawalny rdzeń reaktora (podstawa, zbiornik, pierścienie, kopuła, izotop); proporcje zgodne z opisem. | **ZATWIERDZONY** |
| `prasa` | OK — 5386 tri; otwarte 20 = 5 płaszczyzn 2-tri (szyby/osłony); 0 zdegenerowanych; 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 18 materiałów bez nazw (G1); 10 tekstur w GLB; 0 BLEND; 1 unlit; UV OK; 6 siatek z rozciągnięciem UV. | Rozpoznawalna prasa z siłownikiem i prowadnicami; proporcje zgodne z opisem (174×330×108). | **ZATWIERDZONY** |
| `wieza` | 0 otwartych krawędzi, 0 zdegenerowanych; 17 siatek; 1 grupa luźna: Mesh_16 (12 tri, z 25–165 mm) 29 mm od bryły. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 9 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; 1 unlit; UV OK. | Rozpoznawalna wieża z bloków; proporcje zgodne z opisem (160×390×160). | **DROBNE POPRAWKI** |
| `terminal` | Otwarte 92: Mesh_40 80/768 (ramka/ekran) + płaszczyzny; 7 grup luźnych: Mesh_45–50 (6 pierścieni po 12 tri, z 1373–1407 mm — antena/LED) 27 mm od bryły, Mesh_25 2-tri (etykieta) 7 mm. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 18 materiałów bez nazw (G1); 8 tekstur w GLB; 1 BLEND (alpha=1), 2 unlit (zielone ekrany); UV kompletne. | Rozpoznawalny terminal ZŁOM OS z klawiaturą, ekranem i żółtą klapką; proporcje zgodne z opisem (92×145×85). | **DROBNE POPRAWKI** |
| `plonaca-beczka` | Otwarte 324: Mesh_0 36/1188 (otwarty wierzch beczki — celowy, zakryty kołnierzem i podszewką), płomienie-dekale 12 × 14 (celowe), żar 12 (celowe); 1 siatka bez UV (iskry — punkty). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 20 materiałów, 0 bez nazwy (G1); 5 obrazów w GLB (było 16); 0 unlit (było 14); 13 BLEND (12 × `plonaca_flame` — PBR z emisją i teksturą alfa + punkty iskier); żar `plonaca_emberHot`/`plonaca_emberCore` jako PBR z emisją; UV płomieni OK. | Rozpoznawalna płonąca beczka (beczka + języki ognia z teksturą alfa i emisją); w laboratorium animacja ognia z drgającym światłem i iskrami. | **DROBNE POPRAWKI** |
| `dron` | 0 otwartych krawędzi, 0 zdegenerowanych; 4 grupy luźne: Mesh_20/32/44/56 (po 80 tri, z 124–146 mm) — 4 mm od ramion/podwozia (białe kule pod silnikami + szare przy belkach). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 16 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; 5 unlit; UV kompletne; 16 siatek z rozciągnięciem UV. | Rozpoznawalny dron z 4 śmigłami i kamerą; proporcje zgodne z opisem (57×55×27); luźne kule psują odbiór. | **DROBNE POPRAWKI** |
| `ramie-kop3r` | 0 otwartych krawędzi, 0 zdegenerowanych; 1 grupa luźna: Mesh_9 (12 tri, z 318–383 mm) 23,5 mm od bryły. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 4 materiały bez nazw (G1); 0 tekstur (kolory stałe); 0 BLEND; UV kompletne. | Rozpoznawalne ramię robota KOP-3R ze szczypcami; proporcje zgodne z opisem (~135 cm, zasięg 110). | **DROBNE POPRAWKI** |
| `blok-wiezy` | OK — 528 tri; 0 otwartych krawędzi; 1 grupa; wymiary 0,70×0,715×0,636. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 3 materiały bez nazw (G1); 1 tekstura w GLB; 0 BLEND; UV OK. | Rozpoznawalny blok wieży z okuciami; proporcje i materiały poprawne. | **ZATWIERDZONY** |
| `zlom` | 0 otwartych krawędzi; 15 drobnych elementów; 2 grupy luźne: Mesh_13/14 (po 4 tri) 12–18 mm od podłoża. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 7 materiałów bez nazw (G1); 3 tekstury w GLB; 0 BLEND; UV OK. | Rozpoznawalny kawałek złomu — stos blach/śrub; proporcje zgodne z opisem (31×30 cm). | **DROBNE POPRAWKI** |
| `odlamek` | OK — 160 tri; 0 otwartych krawędzi; odłamki leżą luźno przy ziemi (3 grupy w odstępach 10–29 mm — naturalny rozrzut). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 3 materiały bez nazw (G1); 0 tekstur; 1 BLEND (alpha 0,8, 4 siatki — odłamki jak szkło/przezroczysty materiał); 0 DoubleSide; UV kompletne. | Rozpoznawalne odłamki (kawałki rozbitej płyty); proporcje zgodne z opisem (25×22 cm). | **ZATWIERDZONY** |
| `pendrive` | OK — 2212 tri; otwarte 8 = 2 płaszczyzny 2-tri; 1 grupa; wymiary 0,041×0,135×0,021 (opis 13,5×4,1×2,1 cm). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 4 materiały bez nazw (G1); 1 tekstura w GLB; 1 BLEND + 1 DoubleSide unlit (hologram/etykieta), UV OK. | Rozpoznawalny pendrive jako waluta Ƶ; proporcje zgodne z opisem. | **ZATWIERDZONY** |
| `stanowisko-komputer` | Otwarte 168: Mesh_45 80/768, Mesh_254 16/320 + płaszczyzny; 5 grup luźnych: m.in. Mesh_256 (240 tri, z 268–400 mm) 12 mm, 115 obiektów (13848 tri, z 794–1147 mm) 1 mm, Mesh_98 (35 mm), etykiety 2-tri (87–95 mm); 6,59 MB, 267 siatek, 40 materiałów (najcięższy). | OK — 0 niespójnych zwrotów, dodatnie objętości. | 40 materiałów bez nazw (G1); 13 tekstur w GLB; 1 BLEND + 1 DoubleSide unlit (8 siatek — ekrany), 6 unlit; UV kompletne; 41 siatek z rozciągnięciem UV. | Rozpoznawalne stanowisko warsztatowe (biurko, komputer, klawiatura, mysz, hub, narzędzia); proporcje zgodne z opisem (biurko 146×74, wys. 78). | **DROBNE POPRAWKI** |
| `opona-widlowa` | OK — 16 084 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,461 × 0,206 × 0,461 m (opis: średnica 454 mm, szerokość 200 mm); stoi na podłożu (min_z 0,2 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; profil opony i felgi zamknięty. | 4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_stal, ow_zawor_guma); 3 obrazy w GLB (tekstura boku z napisami, guma, stal), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV (723 trójkąty Mesh_2 z rozciągnięciem UV — płaskie powierzchnie tarczy/piasty). | Rozpoznawalna opona widłowa pełna 200/50-10 na czarnej feldze: bieżnik klockowy (2 rzędy po 20 ukośnych klocków), napisy ACHIEVER PLUS / 200/50-10 / QUICK na bokach, tarcza z 5 otworami, piasta i zawór. Model z referencji zdjęciowej (21.12.2026). | **ZATWIERDZONY** |
| `opona-widlowa-zlom-1` | OK — 16 164 tri, 5 siatek (dodatkowo gwóźdź); 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,462 × 0,246 × 0,365 m (opona spłaszczona k=0,17 — bez powietrza, wys. ok. 36,5 cm); stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone. | 5 materiałów z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_stal, ow_zawor_guma, ow_gwodz_stal); 3 obrazy w GLB (tekstura boku z błotem, guma, stal), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV. | Opona widłowa 200/50-10 ze złomu: spłaszczona (bez powietrza), wybrzuszone boki na dole, gwóźdź wbity w klocek bieżnika, błoto i pył na bokach, ciemna stalowa felga. | **ZATWIERDZONY** |
| `opona-widlowa-zlom-2` | OK — 15 716 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,462 × 0,256 × 0,346 m (spłaszczona k=0,21 — bez powietrza); stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone. | 4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_stal, ow_zawor_guma); 3 obrazy w GLB (tekstura boku z pęknięciem i błotem, guma, stal), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV. | Opona widłowa ze złomu: spłaszczona, nacięty i pęknięty bok (nacięcie z odgałęzieniem), brak 4 klocków bieżnika, błoto i pył, ciemna stalowa felga. | **ZATWIERDZONY** |
| `opona-widlowa-zlom-3` | OK — 16 084 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,439 × 0,232 × 0,378 m (lekko spłaszczona k=0,11, starte klocki — mniejsza średnica); stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone. | 4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_rdza, ow_zawor_guma); 3 obrazy w GLB (tekstura boku wyblakła z pyłem, guma, rdza), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV. | Opona widłowa ze złomu: starty bieżnik (niskie klocki), wyblakły bok, pordzewiała felga, pył i błoto. | **ZATWIERDZONY** |
| `opona-widlowa-zlom-4` | OK — 15 532 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,461 × 0,263 × 0,333 m (mocno spłaszczona k=0,24 — bez powietrza); stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone. | 4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_rdza, ow_zawor_guma); 3 obrazy w GLB (tekstura boku z pęknięciem i błotem, guma, rdza), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV. | Opona widłowa ze złomu: mocno spłaszczona, mocno zardzewiała felga, podarty bieżnik (brak 6 klocków), pęknięcie boku, błoto i pył. | **ZATWIERDZONY** |
| `pralka-whirlpool` | OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,593 × 0,869 m (opis 60 × 59 × 87 cm); stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; korpus z zaokrąglonymi krawędziami na gęstej siatce (normalne wygładzone), szyba drzwi zamknięta od tyłu. | 7 materiałów z nazwami (pw_korpus_emalia, pw_panel_sterowania, pw_czarny_plastik, pw_wyswietlacz, pw_ramka_chrom, pw_pokretlo_metal, pw_szyba_beben); 5 obrazów w GLB (emalia, panel z nadrukiem, wyświetlacz, szyba z bębnem, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło — jednolity kolor), 0 siatek bez UV; 4 siatki z rozciągnięciem UV (pierścień drzwi, uchwyt). | Rozpoznawalna pralka Whirlpool FreshCare 8 kg z referencji: biały korpus, górny pas sterowania (logo Whirlpool, wnęka dozownika, etykiety programów wokół srebrnego pokrętła, czarny wyświetlacz 1:20, plakietki FreshCare+ i 6, napis „PRALKA PAROWA SILNIK INDUKCYJNY 8 kg”), okrągłe drzwi z jasnym pierścieniem, czarną oprawą, wybrzuszoną szybą z widocznym bębnem i uchwytem, linia cokołu. Model z referencji zdjęciowej (21.12.2026). | **ZATWIERDZONY** |
| `pralka-whirlpool-zlom-1` | OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,593 × 0,869 m; stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości. | 7 materiałów z nazwami; 5 obrazów w GLB (emalia pożółkła z błotem, zaciekami rdzy i rysami, przybrudzony panel i szyba, wyświetlacz, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (przybrudzony chrom, pokrętło), 0 siatek bez UV. | Pralka Whirlpool ze złomu — brudna: pożółkła emalia, błoto, zacieki rdzy i rysy, przybrudzony panel i szyba drzwi, matowiony chrom. | **ZATWIERDZONY** |
| `pralka-whirlpool-zlom-2` | OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,593 × 0,869 m (wgniecenia nie zmieniają obrysu); stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po odkształceniu przeliczone (wgniecenia Gaussa na gęstej siatce korpusu i wieka). | 7 materiałów z nazwami; 5 obrazów w GLB (emalia pożółkła z błotem, rdzą i rysami, przybrudzony panel i szyba, wyświetlacz, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło), 0 siatek bez UV. | Pralka Whirlpool ze złomu — wgnieciona: wgnieciona góra, lewy i prawy bok oraz przód, pożółkły, brudny korpus z zaciekami rdzy i rysami. | **ZATWIERDZONY** |
| `pralka-whirlpool-zlom-3` | OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,656 × 0,671 × 0,539 m (zgnieciona góra: wysokość 54 cm, wybrzuszony korpus); stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po zgnieceniu i wgnieceniach przeliczone. | 7 materiałów z nazwami; 5 obrazów w GLB (emalia z błotem i rdzą, panel z pęknięciem, zbity wyświetlacz, szyba z pęknięciem, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło), 0 siatek bez UV. | Pralka Whirlpool ze złomu — zmiażdżona: zgnieciona i przesunięta góra korpusu, wybrzuszony korpus, wgniecenia boków i góry, pęknięty panel, zbity (wyłączony) wyświetlacz, pęknięta szyba, brud i rdza. | **ZATWIERDZONY** |
| `pralka-whirlpool-zlom-4` | OK — 10 120 tri, 8 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,588 × 0,869 m; stoi na podłożu (min_z 0,0 mm). 1 grupa. | OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po odkształceniu przeliczone. | 8 materiałów z nazwami (dodatkowo pw_uszczelka_guma, pw_wnetrze_bebna); 6 obrazów w GLB (emalia, panel, wyświetlacz, plastik, guma, wnętrze bębna), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło), 0 siatek bez UV. | Pralka Whirlpool ze złomu — rozbita: wyrwane drzwi (otwarty bęben z uszczelką), wgnieciona góra, prawy bok i przód, pożółkła emalia z błotem, rdzą i rysami. | **ZATWIERDZONY** |

## Modele wymagające poprawek — problemy, przyczyna, naprawa, priorytet, zakres

| Prio | Model | Wykryte problemy | Przyczyna | Proponowana naprawa | Przewidywany zakres prac |
|---:|---|---|---|---|---|
| 1 | `plonaca-beczka` | płomienie w GLB (alpha-blend zamiast additive, brak UV, 16 obrazów) — ZROBIONE (2026-12-20: PBR `plonaca_flame` + emisja + tekstura alfa, wspólna tekstura); Mesh_0 36/1188 otwartych krawędzi (wierzch beczki — celowy) | eksport r128 traci AdditiveBlending; siatka beczki jest otwarta u góry (zakryte kołnierzem i podszewką) | ✅ płomienie, żar i animacja ognia w laboratorium (2026-12-20); wierzch beczki celowo otwarty (Część 5) | mały (tylko wierzch beczki — celowy) |
| 2 | `auto` | 1512 otwartych krawędzi w kołach/nadwoziu; 16 siatek bez UV; 16 grup nieprzytwierdzonych; 8 BLEND unlit (światła ciemniejsze niż w oryginale); [zrobione: zwroty ścianek 64 → 0] | eksport r128 traci blending addytywny (światła); część siatek otwarta lub z odwróconymi ściankami; szyby bez UV | ✅ zwroty (2026-12-20); do zrobienia: domknąć koła/nadwozie, UV szybom, osadzić luźne elementy, światła (materiał/tekstura) | średni (kilka miejsc w `buildAuto` + eksport) |
| 3 | `czolg` | z-fighting: Mesh_36/Mesh_37 (96 identycznych trójkątów); 1324 otwartych krawędzi (gąsienice/koła); 38 grup luźnych (gąsienice w odstępach ≥ 21 mm); 604 siatki = duża liczba wywołań (wydajność) | zdublowany element gąsienicy; luźne ogniwa gąsienic; płaszczyzny/otwarte siatki w kołach | usunąć zdublowane trójkąty Mesh_37, domknąć koła, połączyć ogniwa gąsienic z kołami, uprościć siatki (scalanie) przed grą | średni–duży (gąsienice + scalanie; bez przebudowy całości) |
| 4 | `beczka` | brak dna beczki (otwór od spodu, Mesh_0); obręcze 11 mm i etykieta 18 mm od płaszcza | walec bez dolnej podstawy; obręcze o większym promieniu niż płaszcz | dodać dno (kołnierz) w Mesh_0; dosunąć obręcze i etykietę do płaszcza | mały (3 miejsca w kodzie) |
| 5 | `pralka` | węże z tyłu mają otwarte końce (Mesh_32–34); pokrętło/panel Mesh_25 (12 tri, z 873–879 mm) nieprzytwierdzone — 16 mm od bryły | węże zbudowane z rur otwartych na końcach; element panelu zbudowany w odstępie od obudowy | domknąć końce węży (korki/złączki) i osadzić Mesh_25 na panelu | mały (2 miejsca w kodzie budowania pralki + eksport + zrzuty) |
| 6 | `skrzynia` | korpus nie łączy się ze stopami — szczelina 15–18 mm | stopy zbudowane do wys. 50 mm, korpus zaczyna się od 65 mm | wydłużyć stopy lub obniżyć korpus o 15 mm; przy okazji sprawdzić zbliżenie details (wypełnia kadr) | mały |
| 7 | `transformator` | korpus 20 mm nad podstawą; śruby 192 mm i izolatory w odstępie od korpusu; otwarte blachy radiatorów (niewidoczne z zewnątrz) | wymiary elementów w kodzie: korpus od 100 mm, podstawa do 100 mm; śruby/izolatory w odstępach | połączyć korpus z podstawą, osadzić śruby i izolatory w korpusie, domknąć blachy radiatorów | średni (kilka miejsc w kodzie) |
| 8 | `stanowisko-komputer` | Mesh_45 80/768 i Mesh_254 16/320 otwarte; 5 grup luźnych (m.in. Mesh_256 12 mm, etykiety); waga 6,59 MB i 267 siatek (wydajność) | otwarte siatki elementów; drobne przedmioty na biurku 1–95 mm od podłoża; duplikacja drobnych elementów | domknąć Mesh_45/254, osadzić drobne elementy (Mesh_256, etykiety), uprościć/scalić drobnicę (mniej siatek), zmniejszyć liczbę tekstur | średni (optymalizacja + kilka poprawek geometrii) |
| 9 | `dron` | 4 kule (po 80 tri) nieprzytwierdzone — 4 mm od ramion | kule zbudowane w odstępie od silników/belkę podwozia | osadzić kule w silnikach/belkach lub usunąć | mały |
| 10 | `komputer` | Mesh_16: 80 otwartych krawędzi; Mesh_21/22 nieprzytwierdzone (26 mm) | do ustalenia w kodzie budowania komputera (otwarta ramka; osobny element przy podłożu) | domknąć Mesh_16, osadzić lub usunąć luźny element | mały |
| 11 | `terminal` | Mesh_40 80/768 otwartych krawędzi; 6 pierścieni nad terminalem 27 mm od obudowy; luźna etykieta | do ustalenia w kodzie; pierścienie zbudowane nad obudową w odstępie | domknąć Mesh_40, osadzić pierścienie/antenę i etykietę | mały |
| 12 | `ramie-kop3r` | Mesh_9 (12 tri) nieprzytwierdzone — 23,5 mm od bryły | element zbudowany poza ramieniem | osadzić lub usunąć Mesh_9 | mały |
| 13 | `zlom` | 2 ścinki 4-tri wiszą 7–9 mm nad podłożem (Mesh_13/14) | elementy zbudowane nad poziomem 0 | opuścić ścinki na podłoże | mały |
| 14 | `wieza` | Mesh_16 (12 tri) nieprzytwierdzone — 29 mm od bryły (blaszka/etykieta?) | element zbudowany poza obudową bloku | osadzić lub usunąć Mesh_16 | mały |

**G1 (globalny, priorytet 0) — ✅ ZROBIONE 2026-12-20:** nazwy materiałów w GLB dla wszystkich modeli bieżących poza `telewizor` (AV2 ma własne nazwy). Nazwy nadaje `nazwijMaterialy()` w `katalog.html` (słowniki M/TEXMAT/M2–M7 + nazwy zastępcze dla materiałów tworzonych w builderach); modele wyeksportowane ponownie (`tools/export-glb.mjs`). `audit/glb-*.json`: `bez_nazwy: 0`.

## Kolejność poprawek (proponowana — do zatwierdzenia)

0. **G1** — nazwy materiałów w GLB (37 modeli).
1. **`plonaca-beczka`** — ✅ płomienie, żar i animacja ognia w laboratorium (2026-12-20); wierzch beczki celowo otwarty (Część 5).
2. **`auto`** — ✅ zwroty (2026-12-20); do zrobienia: domknąć koła/nadwozie, UV szybom, osadzić luźne elementy, światła (materiał/tekstura).
3. **`czolg`** — usunąć zdublowane trójkąty Mesh_37, domknąć koła, połączyć ogniwa gąsienic z kołami, uprościć siatki (scalanie) przed grą.
4. **`beczka`** — dodać dno (kołnierz) w Mesh_0; dosunąć obręcze i etykietę do płaszcza.
5. **`pralka`** — domknąć końce węży (korki/złączki) i osadzić Mesh_25 na panelu.
6. **`skrzynia`** — wydłużyć stopy lub obniżyć korpus o 15 mm; przy okazji sprawdzić zbliżenie details (wypełnia kadr).
7. **`transformator`** — połączyć korpus z podstawą, osadzić śruby i izolatory w korpusie, domknąć blachy radiatorów.
8. **`stanowisko-komputer`** — domknąć Mesh_45/254, osadzić drobne elementy (Mesh_256, etykiety), uprościć/scalić drobnicę (mniej siatek), zmniejszyć liczbę tekstur.
9. **`dron`** — osadzić kule w silnikach/belkach lub usunąć.
10. **`komputer`** — domknąć Mesh_16, osadzić lub usunąć luźny element.
11. **`terminal`** — domknąć Mesh_40, osadzić pierścienie/antenę i etykietę.
12. **`ramie-kop3r`** — osadzić lub usunąć Mesh_9.
13. **`zlom`** — opuścić ścinki na podłoże.
14. **`wieza`** — osadzić lub usunąć Mesh_16.

Kolejność wg priorytetów z Części 6: najpierw widoczność/normalne (`auto` — zwroty naprawione, zostają koła/UV/światła; `plonaca-beczka` — płomienie), potem z-fighting (`czolg`), potem otwarte bryły i szczeliny (`beczka`, `pralka`, `skrzynia`, `transformator`), potem wydajność (`stanowisko-komputer`, `czolg`), na końcu drobne osadzenia elementów.

## Modele, których nie trzeba poprawiać (22)

`telewizor`, `lodowka`, `kuchenka`, `kontener-rdzawy`, `kontener-niebieski`, `kontener-zielony`, `kontener-zolty`, `reaktor`, `prasa`, `blok-wiezy`, `odlamek`, `pendrive`, `opona-widlowa`, `opona-widlowa-zlom-1`, `opona-widlowa-zlom-2`, `opona-widlowa-zlom-3`, `opona-widlowa-zlom-4`, `pralka-whirlpool`, `pralka-whirlpool-zlom-1`, `pralka-whirlpool-zlom-2`, `pralka-whirlpool-zlom-3`, `pralka-whirlpool-zlom-4`.
Pozostałe 12 modeli to archiwalne `stare-wersje` (nie poprawiamy).

## Modele archiwalne (12) — nie poprawiamy

| Model | Siatki | Trójkąty | Otwarte kraw. | Uwaga |
|---|---:|---:|---:|---|
| `stary-telewizor` | 6 | 72 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-pralka` | 7 | 172 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-lodowka` | 7 | 84 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-kuchenka` | 8 | 180 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-beczka` | 4 | 192 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-skrzynia` | 6 | 72 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-komputer` | 7 | 84 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-transformator` | 13 | 276 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-auto` | 16 | 448 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-czolg` | 17 | 456 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-kontenery` | 32 | 384 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |
| `stary-reaktor` | 11 | 468 | 0 | Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy. |

## Funkcje interaktywne urządzeń (Część 13 pkt 7 — do zatwierdzenia)

| Model | Stan w grze | Funkcje do testowania w laboratorium | Stan w labie |
|---|---|---|---|
| `telewizor` | — (gra v2 nie ma TV AV-2) | zasilanie, 3 kanały, jasność, reakcja ekranu, poświata | ✅ działa |
| `pralka` | — | otwieranie drzwi/szuflady (opcjonalnie — do decyzji) | ⬜ propozycja |
| `lodowka` | — | otwieranie drzwi (opcjonalnie — do decyzji) | ⬜ propozycja |
| `kuchenka` | — | otwieranie drzwiczek piekarnika (opcjonalnie — do decyzji) | ⬜ propozycja |
| `beczka` | — | brak (przedmiot nie wymaga interakcji) | — |
| `skrzynia` | — | otwieranie wieka, podgląd wnętrza | ✅ działa (lab: wieko skrzynia_wieko, wnętrze) |
| `komputer` | zaplanowane (interakcje: zasilanie, złom-os, pendrive) | zasilanie, ZŁOM OS (ekran, okna, zakładki), podłączanie/odłączanie pendrive, komunikaty | ✅ działa (lab: ZŁOM OS 3.1, zakładki, pendrive) |
| `transformator` | — | brak (przedmiot nie wymaga interakcji) | — |
| `auto` | — | koła/kierownica (opcjonalnie) | ⬜ propozycja |
| `czolg` | — | obrót wieży/koła (opcjonalnie) | ⬜ propozycja |
| `kontener-rdzawy` | — | brak (przedmiot nie wymaga interakcji) | — |
| `kontener-niebieski` | — | brak (przedmiot nie wymaga interakcji) | — |
| `kontener-zielony` | — | brak (przedmiot nie wymaga interakcji) | — |
| `kontener-zolty` | — | brak (przedmiot nie wymaga interakcji) | — |
| `reaktor` | — | brak (przedmiot nie wymaga interakcji) | — |
| `prasa` | zaplanowane (cykl-pracy, predkosc) | start/stop, pełny cykl, prędkość, ruch tłoka/prowadnic, kolizje ruchomych części | ✅ działa (lab: start/stop, prędkość, tłok prasa_tlok, ekran) |
| `wieza` | — | brak (przedmiot nie wymaga interakcji) | — |
| `terminal` | zaplanowane (zasilanie, złom-os) | zasilanie, ZŁOM OS, reakcja ekranu | ✅ działa (lab: zasilanie, ekrany MENU/SKAN/LOG) |
| `plonaca-beczka` | animacje (lab: ogien) | języki ognia, iskry, drgające światło, prędkość | ✅ działa (lab: ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200%; animacja demonstracyjna) |
| `dron` | zaplanowane (smigla) | obrót śmigieł | ⬜ planowane |
| `ramie-kop3r` | zaplanowane (ruch-ramienia) | ruch ramienia i szczypiec | ⬜ planowane |
| `blok-wiezy` | — | brak (przedmiot nie wymaga interakcji) | — |
| `zlom` | — | brak (przedmiot nie wymaga interakcji) | — |
| `odlamek` | — | brak (przedmiot nie wymaga interakcji) | — |
| `pendrive` | — (waluta) | rozpadanie się na cząstki; podpięcie w komputerze | ✅ działa (lab: rozpad na cząstki Ƶ; podpięcie w komputerze) |
| `stanowisko-komputer` | — (nie podłączone) | jak komputer + hub USB | ✅ działa (lab: ZŁOM OS 4.2, zakładki, pendrive/hub) |
| `opona-widlowa` | — | brak (przedmiot nie wymaga interakcji) | — |
| `opona-widlowa-zlom-1` | — | brak (przedmiot nie wymaga interakcji) | — |
| `opona-widlowa-zlom-2` | — | brak (przedmiot nie wymaga interakcji) | — |
| `opona-widlowa-zlom-3` | — | brak (przedmiot nie wymaga interakcji) | — |
| `opona-widlowa-zlom-4` | — | brak (przedmiot nie wymaga interakcji) | — |
| `pralka-whirlpool` | — | brak (przedmiot nie wymaga interakcji) | — |
| `pralka-whirlpool-zlom-1` | — | brak (przedmiot nie wymaga interakcji) | — |
| `pralka-whirlpool-zlom-2` | — | brak (przedmiot nie wymaga interakcji) | — |
| `pralka-whirlpool-zlom-3` | — | brak (przedmiot nie wymaga interakcji) | — |
| `pralka-whirlpool-zlom-4` | — | brak (przedmiot nie wymaga interakcji) | — |

Modeli bez żadnych interakcji (bo konstrukcja nie wymaga): kontenery ×4, reaktor, wieża, blok-wiezy, beczka, złom, odłamek, transformator.


## Uwagi końcowe do audytu (ograniczenia)

- Przecięcia parzyste (C) występują w każdym modelu złożonym z wielu stykających się brył (od 1 do 548 par) — to normalne dla modeli składanych; jako błąd zgłaszam tylko zdublowane trójkąty (z-fighting: `czolg`).
- „Grupy luźne” to elementy w odległości > 6 mm od grupy dotykającej podłoża (dokładny pomiar wierzchołek–siatka). Mogą to być świadome odstępy (etykiety 2-tri, płomienie) lub błędy (kule drona, korpus skrzyni). W tabelach wymieniam je z opisem.
- depthWrite/transparent w Three.js r128: GLB nie przechowuje depthWrite; do sprawdzenia w laboratorium przy testach L.
- Pełna weryfikacja wizualna „każdy widok każdego modelu” nie została wykonana dla wszystkich 533 zrzutów — przejrzane zostały `front-45` wszystkich modeli i wybrane widoki dodatkowe. Pozostałe widoki są dostępne w galeriach; przy poprawkach każdy model będzie oglądany w pełnym zestawie.
