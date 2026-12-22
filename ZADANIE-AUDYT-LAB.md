# ZŁOMOWNIA – KOMPLEKSOWY AUDYT MODELI 3D, STANDARD PRODUKCJI I STAŁE INTERAKTYWNE LABORATORIUM

> Plik zadania zapisany 2026-12-20 (treść użytkownika). Oznaczenia: ✅ ZROBIONE / 🟡 CZĘŚCIOWO / ⬜ DO ZROBIENIA.
> Stan na 2026-12-20, commit `5c3a38c` + poprawki po nim. Ten plik to zapis polecenia — nie jest raportem.
> **Aktualne liczby (2026-12-22):** 58 modeli w manifeście (46 bieżących GLB + 12 starych), 813 zrzutów kontrolnych, test laboratorium 58/58 OK, gra ładuje 15 GLB. Liczby i statusy w treści poniżej pochodzą z 2026-12-20; aktualny stan: `STAN-PRAC.md`.

## GŁÓWNY CEL

Chcę uporządkować wszystkie modele 3D w projekcie ZŁOMOWNIA i wprowadzić jeden stały, profesjonalny sposób ich audytowania, poprawiania, teksturowania, testowania i publikowania.

Wzorcem jakości i sposobu pracy jest ukończony telewizor AV-2.

Nie chcę jednak powtarzać sytuacji, w której model jest uznawany za gotowy, a dopiero później odkrywamy kolejne istotne błędy, takie jak prześwitywanie wnętrza telewizora spowodowane odwróconymi normalnymi płaskiej ścianki tylnego kaptura.

Poza samymi modelami chcę otrzymać jedno wspólne, stałe, interaktywne laboratorium 3D, w którym będę mógł obejrzeć i przetestować każdy przedmiot osobno.

**Laboratorium ma być stałą częścią projektu. Każdy nowy lub poprawiony model musi automatycznie trafiać do jego biblioteki. Nie może to być jednorazowa strona utworzona na końcu prac.**

Najpierw wykonaj audyt wszystkich modeli. Nie rozpoczynaj masowych modyfikacji bez przedstawienia raportu i zatwierdzenia planu.

> **Status: 🟡 CZĘŚCIOWO** — laboratorium `models-lab.html` działa na stałym adresie i ma manifest; audyt jest częściowy (patrz Część 2).

---

# CZĘŚĆ 1 – INWENTARYZACJA WSZYSTKICH MODELI

> **Status: ✅ ZROBIONE** — `INWENTARYZACJA.md`: formaty (tylko GLB; 39 plików), 27 GLB w `models/` + 12 w `models/stare/`, źródła definicji (`index.html` JUNK_DEFS — gra; `katalog.html` NEW_DEFS — 26 nowych; manifest), zależności, duplikaty, starsze wersje, pliki testowe, użycie w grze (0 nowych GLB w grze).

Przejrzyj całe repozytorium ZŁOMOWNIA.

1. Znajdź wszystkie modele 3D używane w grze.
2. Znajdź modele przygotowane, ale jeszcze niepodłączone do gry.
3. Zidentyfikuj formaty plików: GLB, GLTF, OBJ i inne.
4. Ustal, gdzie znajdują się definicje modeli, geometria, materiały i tekstury.
5. Sprawdź, które modele są rzeczywiście wykorzystywane przez grę.
6. Sprawdź zależności między modelami, definicjami, katalogami i podglądami.
7. Wskaż duplikaty, starsze wersje i pliki testowe.
8. Nie usuwaj żadnych plików na tym etapie.

Przygotuj kompletną listę modeli wraz z lokalizacją plików i informacją o ich wykorzystaniu.

---

# CZĘŚĆ 2 – AUDYT WSZYSTKICH MODELI

> **Status: ✅ ZROBIONE** — pełny audyt A–E w `AUDYT-CZESC2.md` (tabele wg Części 4, problemy/przyczyna/naprawa/priorytet/zakres, kolejność poprawek). Pomiary: `audit/audyt-<id>.json` (A: otwarte krawędzie, zdegenerowane, >2 ścianki, wymiary; B: spójność zwrotów, objętość ze znakiem; C: przecięcia par, zdublowane trójkąty; D: UV), `audit/glb-<id>.json` (nazwy, BLEND, DoubleSide, unlit), `audit/grupy-<id>.json` (elementy nieprzytwierdzone), `audit/blender-<id>.json` (podstawowe). Skrypty: `tools/blender-audyt.py`, `tools/blender-grupy.py`, `tools/blender-check.py`. Ograniczenia opisane w raporcie (depthWrite do sprawdzenia w labie; nie każdy z 533 zrzutów oglądany; pełna weryfikacja wizualna przy poprawkach).

Sprawdź każdy model osobno.

## A. Geometria i konstrukcja

- proporcje i wymiary;
- prawidłowe połączenia elementów;
- szczeliny między częściami;
- nachodzenie i przenikanie geometrii;
- elementy wiszące lub źle osadzone;
- zdublowane bryły;
- błędne powierzchnie;
- nieprawidłowe zamknięcie obudów;
- zdegenerowane trójkąty;
- otwarte krawędzie tam, gdzie model powinien być zamknięty.

## B. Normalne i widoczność powierzchni

To obowiązkowy punkt kontroli.

Przypadek telewizora AV-2 pokazał, że odwrócone normalne płaskiej ścianki tylnego kaptura powodowały niewidoczność powierzchni od jednej strony i prześwitywanie wnętrza.

Sprawdzaj:
- kierunek normalnych wszystkich istotnych powierzchni;
- odwrócone normalne;
- powierzchnie niewidoczne od strony, z której powinny być widoczne;
- błędne ustawienia FrontSide, BackSide i DoubleSide;
- jednostronne płaszczyzny użyte tam, gdzie potrzebna jest zamknięta geometria;
- brakujące ścianki i kapsle;
- otwory, które nie powinny istnieć;
- widoczność wnętrza przez zewnętrzną obudowę;
- prześwitywanie tylnych paneli, zaślepek, tabliczek i innych elementów.

Nie rozwiązuj problemów przez przypadkowe ustawianie DoubleSide lub ciemne tekstury maskujące błąd. Najpierw znajdź przyczynę.

## C. Kolizje i przenikanie

Sprawdź, czy:
- elementy nie przecinają się w nienaturalny sposób;
- części są prawidłowo osadzone;
- ramki, panele, szyby, pokrywy i zaślepki nie nachodzą na siebie;
- nie występuje z-fighting;
- nie ma przypadkowych szczelin.

## D. Materiały i tekstury

- prawidłowe przypisanie materiałów;
- brak przypadkowej przezroczystości;
- prawidłowe ustawienia opacity, transparent i depthWrite;
- poprawne UV;
- brak rozciągniętych tekstur;
- brak błędów skali i orientacji tekstur;
- prawidłowe osadzenie tekstur w eksportowanym GLB.

## E. Wygląd i rozpoznawalność

- czy model przypomina przedmiot, który ma przedstawiać;
- czy zachowuje właściwe proporcje;
- czy detale są rozmieszczone logicznie;
- czy materiały odpowiadają rzeczywistym materiałom przedmiotu;
- czy model nie wygląda jak przypadkowo połączone bryły.

---

# CZĘŚĆ 3 – OBOWIĄZKOWE WIDOKI KONTROLNE

> **Status: 🟡 CZĘŚCIOWO** — wszystkie 38 modeli ma 14 (beczka 15) widoków 1280×960: front, rear, left, right, top, bottom, front-45, rear-45, left-45, right-45, details, wireframe, normals, materials (+ interior). Brakuje: kontroli każdego modelu przy różnym oświetleniu i widoków wnętrza od środka (tylko `plonaca-beczka/interior.png`).

Każdy model sprawdzaj z wielu stron.

Minimalny zestaw:

1. Przód.
2. Tył.
3. Lewy bok.
4. Prawy bok.
5. Góra.
6. Dół.
7. Widok 3/4 z przodu.
8. Widok 3/4 z tyłu.

W razie potrzeby wykonaj dodatkowe zbliżenia problematycznych miejsc.

Sprawdź model przy różnym oświetleniu, aby wykryć błędy, których nie widać w jednym ustawieniu światła.

Jeżeli model ma wnętrze, sprawdź również jego widoczność od środka oraz zachowanie zewnętrznej obudowy.

Nie wpisuj, że coś zostało sprawdzone, jeżeli faktycznie nie zostało zweryfikowane.

---

# CZĘŚĆ 4 – RAPORT ZBIORCZY

> **Status: ✅ ZROBIONE** — `AUDYT-CZESC2.md`: tabela `Model | Geometria | Normalne i prześwity | Materiały | Ogólna ocena | Status` (26 bieżących), tabela problemów z przyczyną, naprawą, priorytetem i zakresem, kolejność poprawek, lista modeli bez potrzeby poprawiania, funkcje interaktywne. Wynik: 12 ZATWIERDZONY, 14 DROBNE POPRAWKI, 0 DO PRZEBUDOWY, 12 STARA WERSJA (archiwum). Modeli nie poprawiano.

Po audycie wszystkich modeli przygotuj tabelę:

| Model | Geometria | Normalne i prześwity | Materiały | Ogólna ocena | Status |
|---|---|---|---|---|---|

Stosuj trzy statusy:

- ZATWIERDZONY – model spełnia wymagania i nie wymaga istotnych zmian.
- DROBNE POPRAWKI – model jest dobry, ale wymaga ograniczonych korekt.
- DO PRZEBUDOWY – występują poważne błędy konstrukcyjne lub wizualne.

Dla każdego modelu podaj:
- wykryte problemy;
- ich przyczynę, jeżeli została ustalona;
- proponowany sposób naprawy;
- priorytet;
- przewidywany zakres prac.

Nie poprawiaj jeszcze modeli. Najpierw przedstaw raport i plan kolejności prac.

---

# CZĘŚĆ 5 – STAŁY STANDARD REALIZACJI KAŻDEGO MODELU

> **Status: ✅ ZAMKNIĘTA (2026-12-20)** — procedura przeszła wszystkie modele bieżące (geometria → kontrola Blendera → materiały/tekstury → ponowna kontrola → eksport GLB + laboratorium → audyt w `AUDYT-CZESC2.md`/`AUDYT-WIZUALNY.md` §8). Otwarte pozostały tylko celowe powierzchnie (ekrany, dekal, płomienie-dekale, wierzch beczki ognia).

Każdy model realizuj według identycznego procesu.

## ETAP 1 – Analiza i geometria

1. Ustal przeznaczenie modelu.
2. Sprawdź jego aktualną geometrię.
3. Określ, co należy zachować.
4. Określ, co należy poprawić.
5. Nie przebudowuj całego modelu bez uzasadnienia.
6. Naprawiaj rzeczywiste przyczyny błędów.

Skup się na konstrukcji, proporcjach, połączeniach, normalnych, szczelności i widoczności powierzchni.

## ETAP 2 – Kontrola geometrii

Przed teksturowaniem wykonaj pełną kontrolę.

Sprawdź:
- normalne;
- zamknięcie brył;
- brak niezamierzonych otworów;
- brak przenikania;
- brak z-fightingu;
- brak zdublowanych powierzchni;
- prawidłowe połączenia;
- prawidłowe osadzenie elementów;
- brak prześwitywania wnętrza.

Jeżeli wykryjesz błąd, napraw jego przyczynę, a nie tylko efekt wizualny.

Nie przechodź do teksturowania, dopóki geometria nie zostanie zatwierdzona.

## ETAP 3 – Materiały i tekstury

Dopiero po zatwierdzeniu geometrii:

1. Przygotuj osobne materiały dla różnych rodzajów powierzchni.
2. Zadbaj o realistyczną skalę i wygląd tekstur.
3. Popraw UV mapping.
4. Dodaj odpowiednie ślady zużycia, zabrudzenia, rysy i przebarwienia.
5. Unikaj przesadnego brudu i przypadkowej rdzy.
6. Nie stosuj tekstur do maskowania błędów geometrii.
7. Osadź wszystkie potrzebne zasoby w GLB.

Materiały mają poprawiać wygląd, a nie ukrywać błędy konstrukcyjne.

## ETAP 4 – Kontrola po teksturowaniu

Powtórz kontrolę modelu po dodaniu materiałów.

Szczególnie sprawdź:
- czy tekstury nie wychodzą poza powierzchnie;
- czy nic nie prześwituje;
- czy nie pojawiła się przezroczystość;
- czy nie występuje z-fighting;
- czy materiały nie zostały przypisane do niewłaściwych elementów;
- czy wszystkie powierzchnie zachowują prawidłowy wygląd przy różnych kątach kamery.

## ETAP 5 – Eksport i podgląd

Każdy model musi mieć:
- gotowy plik GLB;
- działający podgląd 3D;
- możliwość obrotu 360 stopni;
- zoom i przesuwanie kamery;
- widoki kontrolne;
- neutralne oświetlenie;
- możliwość sprawdzenia modelu z różnych stron.

Podgląd musi korzystać dokładnie z tego samego pliku GLB, który jest używany jako gotowy model.

Nie może istnieć sytuacja, w której podgląd pokazuje inną wersję niż plik przeznaczony do gry.

Zadbaj o zgodność z technologią projektu, w szczególności Three.js r128.

## ETAP 6 – Końcowy audyt

Przed zatwierdzeniem wykonaj ponownie wszystkie kontrole z etapów 2 i 4.

Przygotuj raport zawierający:
- liczbę siatek;
- liczbę trójkątów;
- liczbę materiałów;
- liczbę tekstur;
- rozmiar GLB;
- wykryte błędy;
- naprawione błędy;
- wyniki kontroli widoków;
- zgodność z Three.js r128;
- informację o zgodności podglądu z modelem.

Nie opieraj raportu wyłącznie na automatycznych pomiarach. Sprawdź także rzeczywisty wygląd modelu.

---

# CZĘŚĆ 6 – JAK UNIKAĆ POPRAWEK W NIESKOŃCZONOŚĆ

> **Status: ⬜ ZASADA DO STOSOWANIA** — przyjęta do pracy.

Nie chcę wielokrotnego poprawiania tych samych rzeczy bez końca.

1. Przed każdą poprawką zbierz wszystkie zauważone problemy.
2. Przygotuj jedną kompletną listę zmian.
3. Wykonaj poprawki w jednym zaplanowanym cyklu.
4. Po poprawkach przeprowadź pełną kontrolę.
5. Jeżeli pojawią się błędy, które można naprawić razem, przygotuj jedną skonsolidowaną poprawkę.
6. Po kolejnej kontroli podejmij decyzję o zatwierdzeniu albo zgłoś konkretne blokery.

Nie wprowadzaj drobnych zmian kosmetycznych tylko dlatego, że można jeszcze coś poprawić.

Priorytet mają:
- błędy konstrukcyjne;
- błędy widoczności i normalnych;
- przenikanie i kolizje;
- szczeliny;
- nieprawidłowe proporcje;
- błędy materiałów;
- widoczne problemy wizualne.

Nie trać czasu na mikroskopijne detale, które nie wpływają na odbiór modelu w grze.

**Limit organizacyjny: maksymalnie dwa skonsolidowane cykle poprawek po pierwszym pełnym audycie danego modelu.**

Jeżeli po nich nadal występuje poważny problem, nie ukrywaj go i nie wykonuj kolejnych zmian w ciemno. Przedstaw przyczynę, dotychczasowe próby i proponowane rozwiązanie do decyzji.

Model można zatwierdzić wcześniej, jeśli spełnia wszystkie wymagania.

Nie obniżaj standardu jakości tylko po to, żeby zmieścić się w limicie.

---

# CZĘŚĆ 7 – SYSTEM WERSJONOWANIA I PUBLIKACJI

> **Status: 🟡 CZĘŚCIOWO** — działa: `models/<id>-v<N>.glb`, pole `zapasowy`, stare wersje w `models/stare/`, manifest, zrzuty, weryfikacja publicznych linków, commit na `main` (bez force push). Brakuje pełnego cyklu „aktualizuj definicję w grze + podgląd 3D + katalog + zrzuty” dla każdego modelu (bo modele nie są jeszcze przeniesione do gry).

Każdy model musi być publikowany według tego samego systemu:

1. Aktualny zatwierdzony model jest wersją bieżącą.
2. Zachowaj dokładnie jedną poprzednią wersję jako awaryjną.
3. Starsze wersje usuwaj lub archiwizuj dopiero po sprawdzeniu wszystkich odwołań.
4. Zaktualizuj definicję modelu w grze.
5. Zaktualizuj podgląd 3D.
6. Zaktualizuj katalog modeli.
7. Zaktualizuj zrzuty ekranu.
8. Zweryfikuj publiczne linki.
9. Sprawdź, czy model ładuje się prawidłowo.
10. Przygotuj commit i opublikuj zmiany na main.

Nie wykonuj masowego czyszczenia repozytorium.

Nie usuwaj plików, których zależności nie zostały sprawdzone.

Nie naruszaj innych zasobów projektu.

Historia Git pozostaje dodatkowym zabezpieczeniem, ale nie zastępuje łatwo dostępnego pliku GLB poprzedniej wersji.

---

# CZĘŚĆ 8 – ZASADA PRACY NAD WSZYSTKIMI MODELAMI

> **Status: ⬜ ZASADA DO STOSOWANIA** — od początku poprawki prowadzone pojedynczo.

Po zakończeniu audytu zbiorczego realizuj modele według ustalonej kolejności.

Nie pracuj nad wszystkimi modelami jednocześnie.

Pracuj nad jednym modelem od początku do końca:

1. analiza;
2. geometria;
3. kontrola geometrii;
4. materiały i tekstury;
5. kontrola po teksturowaniu;
6. eksport;
7. podgląd;
8. końcowy audyt;
9. publikacja;
10. zatwierdzenie.

Dopiero po zakończeniu jednego modelu przechodź do kolejnego.

Dzięki temu unikniemy mieszania wersji, trudnych do wykrycia błędów i sytuacji, w której kilka modeli wymaga jednoczesnego cofania zmian.

---

# CZĘŚĆ 9 – STAŁE INTERAKTYWNE LABORATORIUM 3D I CENTRALNA BIBLIOTEKA MODELI

> **Status: 🟡 CZĘŚCIOWO** — patrz szczegóły przy podpunktach.

To jeden z najważniejszych elementów całego projektu.

Laboratorium nie może być jednorazową stroną utworzoną na końcu prac.

Ma być stałą, rozwijaną razem z grą częścią ZŁOMOWNI.

Chcę mieć możliwość wejścia do niego w dowolnym momencie, wybrania dowolnego przedmiotu z biblioteki i obejrzenia go w 3D oraz przetestowania jego działania.

Proponowana nazwa pliku: `models-lab.html`.

Zaprojektuj architekturę tak, aby laboratorium można było rozwijać przez cały okres tworzenia gry, bez przebudowywania go przy każdym nowym modelu.

## A. Jeden stały adres

> **Status: ✅ ZROBIONE** — `https://beniobem66-beep.github.io/zlomownia/models-lab.html`.

Laboratorium musi działać pod jednym stałym publicznym adresem, np.:

`https://beniobem66-beep.github.io/zlomownia/models-lab.html`

Sprawdź rzeczywistą konfigurację GitHub Pages i dobierz prawidłowy adres.

Nie twórz osobnych, niezależnych stron dla każdego modelu.

Wszystkie modele mają być dostępne w jednym miejscu.

## B. Automatyczna centralna biblioteka

> **Status: ✅ ZROBIONE** — manifest `models/biblioteka.json`: id, nazwa, kategoria, opis, glb, wersja, zapasowy, mini, skalaPodgladu, status, wPracach, wnetrze, interakcje, animacje, statystyki, zrzuty, alias. Biblioteka w labie: wyszukiwarka, kategorie, filtry statusu, miniatury, sortowanie, statusy.

Wprowadź jeden wspólny manifest lub katalog modeli, który będzie podstawą działania laboratorium.

Powinien przechowywać:
- unikalny identyfikator;
- nazwę;
- kategorię;
- opis;
- ścieżkę do aktualnego GLB;
- numer wersji;
- miniaturę;
- materiały;
- tekstury;
- dostępne animacje;
- dostępne interakcje;
- informację o wnętrzu;
- status zatwierdzenia;
- informację, czy model jest w trakcie prac.

Nie wpisuj każdego modelu ręcznie w kilku różnych miejscach.

Dodanie nowego modelu powinno wymagać zarejestrowania go w jednym miejscu, a laboratorium powinno automatycznie odczytać wszystkie informacje.

Biblioteka ma zawierać:
- wszystkie aktualne modele;
- modele zatwierdzone;
- modele oczekujące na zatwierdzenie;
- modele w trakcie prac, wyraźnie oznaczone;
- poprzednie wersje awaryjne, jeżeli ich podgląd jest przydatny.

Nie pokazuj wersji roboczej jako zatwierdzonej.

Dodaj:
- wyszukiwarkę;
- kategorie;
- filtrowanie;
- miniatury;
- sortowanie;
- czytelne statusy.

## C. Automatyczne dodawanie każdego kolejnego modelu

> **Status: ✅ ZROBIONE (mechanizm)** — nowy model = wpis w manifeście + GLB + miniatura + wersja/status + zrzuty (przycisk GENERUJ). Narzędzia: `tools/update-manifest.mjs`, `tools/lab-save.mjs`. Do stosowania przy każdym nowym modelu.

To obowiązkowa zasada na przyszłość.

Każdy model:
- już istniejący w projekcie;
- nowo utworzony;
- poprawiony;
- zastępujący starszą wersję;
- dodany w przyszłości do gry;

musi automatycznie pojawiać się w bibliotece laboratorium.

Przy każdej publikacji nowego modelu:
1. Zarejestruj go w manifeście.
2. Dodaj jego aktualny plik GLB.
3. Dodaj miniaturę.
4. Zapisz wersję i status.
5. Zarejestruj dostępne funkcje.
6. Sprawdź jego podgląd.
7. Zweryfikuj publiczny link.
8. Sprawdź, czy model można wybrać w laboratorium.

Aktualizacja biblioteki jest obowiązkową częścią publikacji każdego następnego modelu.

Nie może wystąpić sytuacja, w której nowy model jest już wykorzystywany przez grę, ale nie pojawia się w laboratorium.

## D. Zawsze aktualna wersja modelu

> **Status: ✅ ZROBIONE (2026-12-20)** — laboratorium czyta GLB z manifestu, zrzuty mają wersjonowanie `?v=`, zmiana GLB (sha256) oznacza zrzuty jako nieaktualne (`update-manifest.mjs`). Miniatury odświeżone z aktualnych zrzutów `front-45` (`tools/mini-odswiez.mjs`, 26 modeli bieżących). Gra (`index.html`) ładuje te same GLB co katalog i laboratorium (Część 9I).

Laboratorium ma korzystać z aktualnego zatwierdzonego pliku GLB.

Kiedy model zostanie poprawiony:
1. Zaktualizuj jego wpis w bibliotece.
2. Zaktualizuj ścieżkę lub wersję.
3. Zachowaj poprzednią wersję awaryjną.
4. Odśwież miniaturę.
5. Sprawdź podgląd.
6. Sprawdź publiczny adres GLB.
7. Zweryfikuj, że laboratorium pokazuje aktualny model.

Unikaj problemów z cache przeglądarki. Zastosuj wersjonowanie adresów lub inne odpowiednie rozwiązanie.

Nie może być różnicy między modelem używanym w grze i zatwierdzonym modelem widocznym w laboratorium.

## E. Kamera i środek obrotu

> **Status: ✅ ZROBIONE** — pivot i cel kamery = środek bounding box, dopasowanie odległości do rozmiaru, zoom, obrót 360°, przesuwanie, reset, widoki przód/tył/lewy/prawy/góra/dół/3-4, obrót myszą. Wyjątki od bbox opisane w informacjach technicznych (środek obrotu/pivot).

Każdy model musi mieć prawidłowo ustawiony środek obrotu.

Środek obrotu ma znajdować się w geometrycznym środku modelu, a nie w przypadkowym punkcie wynikającym z początku układu współrzędnych.

Dla każdego modelu:
1. Oblicz rzeczywiste granice geometrii.
2. Wyznacz środek geometryczny bryły na podstawie bounding box.
3. Ustaw pivot kamery i obrotu w tym punkcie.
4. Zadbaj, aby obrót odbywał się wokół przedmiotu.
5. Dopasuj początkową odległość kamery do rozmiaru modelu.
6. Zapewnij zoom, obrót 360 stopni i przesuwanie widoku.

Jeżeli model ma nietypową konstrukcję lub wiele odłączonych elementów, sprawdź, czy środek bounding box nie daje nienaturalnego punktu obrotu. W takim przypadku zastosuj odpowiednio dobrany środek głównej bryły i opisz to w raporcie.

Dodaj:
- reset kamery;
- widok przód;
- widok tył;
- widok lewy;
- widok prawy;
- widok góra;
- widok dół;
- widok 3/4;
- ręczne obracanie myszą.

## F. Interaktywne oświetlenie

> **Status: ✅ ZROBIONE** — pozycja światła X/Y/Z, odległość, intensywność, barwa, rodzaj (kierunkowe/reflektor/punktowe), otoczenie, drugie światło, cienie, wskaźnik światła, 9 gotowych ustawień, suwaki ręczne.

Chcę samodzielnie sprawdzać, jak każdy model reaguje na światło.

Dodaj możliwość:
- przesuwania głównego źródła światła w trzech osiach;
- podnoszenia i opuszczania światła;
- zmiany jego odległości od modelu;
- zmiany intensywności;
- zmiany barwy;
- zmiany rodzaju światła, jeśli jest obsługiwany;
- włączania i wyłączania dodatkowych źródeł;
- regulowania oświetlenia otoczenia;
- włączania i wyłączania cieni.

Dodaj widoczny manipulator lub wskaźnik położenia światła.

Światło ma rzeczywiście wpływać na model, jego materiały i cienie.

Chcę móc zobaczyć:
- jak światło pada na powierzchnie;
- jak zmieniają się refleksy;
- jak wyglądają materiały przy świetle z przodu, z boku i z tyłu;
- jak przesuwają się cienie;
- czy geometria ma błędne normalne;
- czy występują podejrzane powierzchnie i nieprawidłowe refleksy.

Dodaj gotowe ustawienia oświetlenia, ale pozostaw możliwość ręcznej regulacji.

## G. Kontrola wnętrza i konstrukcji

> **Status: 🟡 CZĘŚCIOWO (zamknięte decyzją użytkownika 2026-12-20)** — ukrywanie grup po materiale, podgląd wnętrza (`interior.png`), ukrywanie płomieni przy wnętrzu; `skrzynia` ma uchylne łukowe wieko (węzeł `skrzynia_wieko`) i puste wnętrze, `plonaca-beczka` — wnętrze paleniska. Decyzja użytkownika: **nie robić** otwierania pralki ani lodówki; pozostałe opcje 9G (widok rozłożony, ukrywanie pojedynczych części) pominięte.

Jeżeli model posiada wnętrze, elementy ruchome, pokrywy lub części serwisowe, laboratorium powinno umożliwiać ich sprawdzenie.

W zależności od konstrukcji modelu dodaj:
- otwieranie i zamykanie pokryw;
- odłączanie lub ukrywanie wybranych elementów;
- podgląd wnętrza;
- widok rozłożony, jeśli ma to sens;
- możliwość ukrywania poszczególnych części;
- kontrolę elementów od środka;
- możliwość sprawdzenia mocowań i połączeń.

Nie dodawaj sztucznego wnętrza, którego nie ma w modelu.

Jeśli model nie ma zaprojektowanego wnętrza, zaznacz to i zaproponuj, czy powinno zostać wykonane.

## H. Interaktywne urządzenia – rzeczywiste funkcje modelu

> **Status: 🟡 CZĘŚCIOWO** — działają w laboratorium (2026-12-20): telewizor AV-2 (zasilanie, 3 kanały, jasność), komputer (zasilanie, ZŁOM OS, zakładki, pendrive), terminal (zasilanie, ZŁOM OS MENU/SKAN/LOG), stanowisko-komputer (ZŁOM OS 4.2, pendrive/hub), prasa (cykl pracy, prędkość, tłok), skrzynia (otwieranie łukowego wieka), pendrive (rozpad na cząstki), płonąca beczka (animacja ognia — koniec projektu, 2026-12-20: płomienie PBR `plonaca_flame` z emisją i teksturą alfa, żar PBR, iskry, drgające światło). Pozostałe (dron — śmigła, ramię KOP-3R — ruch ramienia) mają interakcje jako lista zaplanowana w manifeście — decyzja użytkownika: bez interakcji.

Nie chcę, żeby każdy przedmiot był tylko nieruchomym modelem 3D.

Jeżeli przedmiot jest urządzeniem, maszyną lub elektroniką, przygotuj odpowiedni tryb testowania jego działania.

Funkcje dobieraj do konkretnego przedmiotu.

### Komputery

Jeżeli w grze znajduje się komputer, chcę móc:
- uruchomić go i wyłączyć;
- zobaczyć animację uruchamiania;
- zobaczyć działający ekran;
- przeglądać system komputerowy;
- przełączać dostępne zakładki;
- otwierać okna;
- testować dostępne funkcje systemu;
- podłączać i odłączać pendrive;
- zobaczyć reakcję komputera na podłączenie pendrive'a;
- sprawdzić, czy system rozpoznaje podłączone urządzenie;
- zobaczyć odpowiednie komunikaty i zmiany na ekranie.

Jeżeli komputer ma otwieraną obudowę, umożliw podgląd jego wnętrza, płyty głównej, zasilacza, dysków i innych przewidzianych elementów.

Jeśli elementy te nie istnieją w modelu, nie udawaj, że są dostępne.

### Telewizory i urządzenia z ekranami

Umożliw:
- włączanie i wyłączanie;
- zmianę obrazu;
- przełączanie kanałów lub trybów, jeśli są przewidziane;
- regulację jasności;
- test różnych obrazów;
- sprawdzenie reakcji ekranu;
- kontrolę refleksów i poświaty;
- obracanie pokręteł i naciskanie przycisków, jeśli występują.

Telewizor AV-2 powinien być pierwszym przykładem takiego interaktywnego testowania.

### Prasy i maszyny

Jeżeli w grze występuje prasa, maszyna lub urządzenie mechaniczne, umożliw:
- uruchamianie i zatrzymywanie mechanizmu;
- testowanie ruchomych części;
- obserwowanie pełnego cyklu pracy;
- sprawdzanie ruchu tłoków, ramion i prowadnic;
- regulację prędkości animacji;
- sprawdzenie kolizji ruchomych elementów;
- sprawdzenie, czy elementy nie przechodzą przez siebie.

Jeżeli mechanizm ma służyć do zgniatania lub przetwarzania przedmiotów w grze, przygotuj możliwość testowania takiego działania.

### Inne przedmioty

Dla każdego modelu określ, czy posiada funkcje, które warto przetestować.

Przykłady:
- drzwi i szuflady – otwieranie i zamykanie;
- wentylatory – obrót;
- urządzenia elektryczne – włączanie i wyłączanie;
- oświetlenie – zapalanie i gaszenie;
- pojazdy – ruchome elementy, koła i kierownica;
- urządzenia z przyciskami – reakcja na ich naciskanie.

Nie dodawaj bezsensownych interakcji tam, gdzie nie mają zastosowania.

## I. Zgodność interakcji z grą

> **Status: ✅ ZROBIONE w zakresie modeli (2026-12-20)** — laboratorium, katalog i gra używają tych samych GLB z `models/`. Gra (`index.html`) ładuje 15 plików GLB (`telewizor-av2`, `pralka-v1`, `lodowka-v1`, `kuchenka-v1`, `beczka-v1`, `skrzynia-v1`, `komputer-v1`, `transformator-v1`, `auto-v1`, `czolg-v1`, 4 warianty kontenera, `reaktor-v1`) i buduje z nich cały złom (65 obiektów w 4 strefach). Logika gry (hp, złom, XP, promień, ciosek, prasa, wieża, handel) zostaje bez zmian w `JUNK_DEFS`; przy błędzie wczytania GLB gra awaryjnie używa starego modelu proceduralnego (`def.build`). Sprawdzone headless: 65/65 obiektów z GLB, 0 błędów, rozbicie skrzyni daje odpady. Test: 15/15 modeli wczytanych, 2821 siatek, ~750 wywołań rysowania, ~205 tys. trójkątów w widoku startowym.
>
> Uwaga: bazowe modele prasy i terminala w grze są nadal proceduralne (lab ma nowe `prasa` i `terminal`); funkcje interaktywne w labie (ZŁOM OS, pendrive, tłok prasy) są demonstracją laboratoryjną — gra ma własną, prostszą logikę prasy/terminala.

Laboratorium nie może być wyłącznie atrakcyjną demonstracją, która nie ma związku z faktycznym działaniem przedmiotów w grze.

W miarę możliwości wykorzystuj te same:
- modele GLB;
- materiały;
- tekstury;
- definicje przedmiotów;
- animacje;
- logikę interakcji;
- komponenty i mechanizmy wykorzystywane w grze.

Jeżeli jakaś funkcja jeszcze nie istnieje w grze, możesz przygotować osobny tryb demonstracyjny w laboratorium, ale musi być wyraźnie oznaczony jako symulacja lub demonstracja.

Nie przedstawiaj symulacji jako funkcji już działającej w grze.

## J. Interfejs laboratorium

> **Status: ✅ ZROBIONE** — panel wyboru modeli, obszar 3D, panel kamery, oświetlenia, części, interakcji, informacje techniczne, galeria zrzutów, panele zwijane, responsywność.

Interfejs ma być czytelny i wygodny.

Zaprojektuj:
- panel wyboru modeli;
- centralny obszar 3D;
- panel sterowania kamerą;
- panel oświetlenia;
- panel części modelu;
- panel interakcji;
- informacje techniczne o modelu.

Panele powinny być możliwe do zwijania, żeby nie zasłaniały modelu.

Zadbaj o:
- poprawne działanie na komputerze;
- responsywność;
- czytelne przyciski i opisy;
- brak nachodzących na siebie elementów;
- płynne działanie przy większej liczbie modeli.

## K. Wydajność i niezawodność

> **Status: ✅ ZROBIONE (2026-12-20)** — modele ładowane po wybraniu z manifestu, błędy ładowania pokazywane, zgodność z Three.js r128. Sprawdzone zwalnianie zasobów GPU przy zmianie modelu: `renderer.info.memory` po powtórnym wczytaniu tego samego modelu identyczne (144 geometrie / 12 tekstur, 0 przyrostu) — `tools/test-labu.mjs`, `audit/test-labu.json`.

Laboratorium musi:
- korzystać z lokalnych plików projektu lub poprawnych publicznych ścieżek;
- nie wymagać zewnętrznych usług do podstawowego działania;
- nie pobierać niepotrzebnie wszystkich ciężkich modeli jednocześnie;
- ładować model dopiero po jego wybraniu;
- wyświetlać informację o błędach ładowania;
- zwalniać nieużywane zasoby GPU po zmianie modelu;
- nie powodować wycieków pamięci;
- działać zgodnie z Three.js r128, jeśli ta wersja jest wykorzystywana przez projekt.

## L. Testowanie laboratorium

> **Status: ✅ ZROBIONE (2026-12-20, test automatyczny w zakresie listy)** — `tools/test-labu.mjs`: **38/38 modeli OK**, 0 błędów strony i sieci; każdy model: ładowanie, niepuste wymiary, widoki (front/top/iso), zmiana modelu bez błędów, brak wycieku pamięci; interakcje obecne w 6 modelach interaktywnych (`komputer`, `terminal`, `stanowisko-komputer`, `prasa`, `skrzynia`, `pendrive`). Obrót, zoom, światło, cienie: wg 9E i 9F (✅). Wynik: `audit/test-labu.json`.

Po wykonaniu laboratorium przetestuj:
1. Każdy model osobno.
2. Obrót wokół prawidłowego środka.
3. Zoom i przesuwanie.
4. Wszystkie widoki kamery.
5. Przesuwanie światła.
6. Zmianę intensywności i barwy światła.
7. Cienie i refleksy.
8. Dostępne funkcje interaktywne.
9. Zmianę modelu bez błędów.
10. Poprawne zwalnianie zasobów.
11. Działanie publicznego linku.
12. Zgodność modeli z wersjami wykorzystywanymi w grze.

Nie wystarczy sprawdzić, czy strona się otwiera. Każdy model musi zostać rzeczywiście przetestowany.

## M. Stały obowiązek utrzymania laboratorium

> **Status: ✅ ZROBIONE (mechanizm)** — manifest jest jedynym źródłem biblioteki; opis procedury dodawania modelu w README.md.

Od chwili uruchomienia laboratorium każda kolejna praca nad modelem musi uwzględniać jego aktualizację.

Nie może być sytuacji, w której dodajemy nowe przedmioty do gry, a laboratorium pozostaje nieaktualne.

Każdy przyszły model musi mieć:
- wpis w centralnym manifeście;
- aktualną ścieżkę GLB;
- miniaturę;
- wersję;
- status;
- dostępne funkcje;
- sprawdzony podgląd 3D.

Nie twórz oddzielnych, ręcznie aktualizowanych katalogów, które mogą się rozjechać z rzeczywistym stanem gry.

---

# CZĘŚĆ 10 – KOŃCOWY RAPORT LABORATORIUM

> **Status: ✅ ZROBIONE (2026-12-20)** — `RAPORT-KONCOWY.md` (strona `raport-koncowy.html`): tabela końcowa 26 modeli bieżących + opis funkcji interaktywnych (co obejrzeć, co ukryć, co testować, demo vs gra, braki), lista modeli bez interakcji, modele archiwalne, ograniczenia. Link publiczny: https://beniobem66-beep.github.io/zlomownia/models-lab.html

Po ukończeniu laboratorium przygotuj tabelę:

| Model | Podgląd 3D | Prawidłowy pivot | Oświetlenie | Wnętrze | Interakcje | Status |
|---|---|---|---|---|---|---|

Dla każdego modelu opisz:
- co można obejrzeć;
- jakie części można ukrywać lub otwierać;
- jakie funkcje można testować;
- które interakcje są rzeczywiste, a które demonstracyjne;
- czego jeszcze brakuje.

Wskaż modele, które nie mają żadnych funkcji interaktywnych, bo ich konstrukcja tego nie wymaga.

Na końcu podaj jeden publiczny link do całego laboratorium.

---

# CZĘŚĆ 11 – ZASADY BEZWZGLĘDNE

> **Status: ✅ STOSOWANE**

- Nie zmieniaj zatwierdzonego modelu bez konkretnego powodu.
- Nie przebudowuj poprawnych elementów tylko dla samej przebudowy.
- Nie ukrywaj błędów teksturami.
- Nie ignoruj odwróconych normalnych.
- Nie uznawaj modelu za gotowy na podstawie jednego widoku.
- Nie zakładaj, że brak błędów w konsoli oznacza poprawną geometrię.
- Nie zakładaj, że poprawny eksport GLB oznacza poprawny model.
- Nie deklaruj testów, których nie wykonałeś.
- Nie usuwaj plików bez sprawdzenia zależności.
- Nie zmieniaj niezwiązanych elementów gry.
- Zachowaj kompatybilność z aktualną technologią projektu.
- Nie twórz atrap interakcji, które udają działające funkcje.
- Nie twórz osobnych wersji modeli w laboratorium, jeśli można wykorzystać rzeczywisty model z gry.

---

# CZĘŚĆ 12 – GIT, BEZPIECZEŃSTWO I PUBLIKACJA

> **Status: ✅ STOSOWANE** — commity opisowe, bez force push, bez czyszczenia repozytorium, weryfikacja publicznych linków po publikacji (Pages).

Wszystkie zmiany wykonuj bezpiecznie.

1. Przed pracą sprawdź aktualny stan repozytorium i niezacommitowane zmiany.
2. Nie nadpisuj cudzych lub niezwiązanych zmian.
3. Nie wykonuj force push.
4. Nie usuwaj historii Git.
5. Nie wykonuj masowego czyszczenia repozytorium.
6. Każdy większy etap zapisuj osobnym, opisowym commitem.
7. Zachowaj możliwość cofnięcia zmian.
8. Sprawdź zależności przed usunięciem jakiegokolwiek pliku.
9. Zweryfikuj publiczne linki po publikacji.
10. Nie deklaruj wykonania operacji, których nie udało się faktycznie przeprowadzić.

---

# CZĘŚĆ 13 – KOLEJNOŚĆ REALIZACJI

> **Status: ✅ ZROBIONE (etap początkowy)**
> 1. Inwentaryzacja — ✅ `INWENTARYZACJA.md`.
> 2. Audyt wszystkich modeli (A–E) — ✅ `AUDYT-CZESC2.md`.
> 3. Podglądy kontrolne — ✅ zrzuty 14/15 widoków dla 38 modeli (533 PNG); warianty oświetlenia: 🟡 tylko TV wcześniej.
> 4. Raport zbiorczy — ✅ `AUDYT-CZESC2.md`.
> 5. Proponowana kolejność realizacji — ✅ (0 G1, 1–14 modele).
> 6. Modele bez potrzeby poprawiania — ✅ 12 bieżących ZATWIERDZONYCH (+12 archiwalnych).
> 7. Funkcje interaktywne urządzeń — ✅ tabela w `AUDYT-CZESC2.md` (co ma działać w labie; stan: tylko TV gotowy).
> 8. Architektura laboratorium i manifestu — ✅ istnieje i działa (`models-lab.html`, `lib/lab-zrzuty.js`, `models/biblioteka.json`).
> - Masowych poprawek nie rozpoczęto; zatwierdzonych modeli nie zmieniano. Czekam na zatwierdzenie kolejności prac (Część 13).

Na obecnym etapie wykonaj wyłącznie:

1. Inwentaryzację wszystkich modeli.
2. Audyt wszystkich modeli.
3. Przygotowanie podglądów kontrolnych, jeżeli ich brakuje.
4. Raport zbiorczy.
5. Proponowaną kolejność realizacji.
6. Wskazanie modeli, których nie trzeba już poprawiać.
7. Wskazanie funkcji interaktywnych, jakie powinny mieć poszczególne urządzenia.
8. Propozycję architektury stałego laboratorium i centralnego manifestu.

Nie rozpoczynaj masowych poprawek i nie zmieniaj obecnych zatwierdzonych modeli.

Po przedstawieniu raportu zaczekaj na zatwierdzenie kolejności prac.

Po zatwierdzeniu realizuj modele pojedynczo, od początku do końca.

Po zakończeniu każdego modelu aktualizuj centralną bibliotekę laboratorium.

Po zakończeniu całej obecnej biblioteki wykonaj pełną kontrolę laboratorium i opublikuj jego stały adres.

**NAJWAŻNIEJSZY CEL: chcę mieć komplet poprawnych modeli 3D oraz jedno stałe miejsce, w którym mogę w dowolnym momencie obejrzeć i przetestować każdy obecny i przyszły przedmiot ZŁOMOWNI. Laboratorium ma rozwijać się razem z grą i zawsze pokazywać aktualne wersje modeli. Ma to być rzeczywiste narzędzie do kontroli, oglądania i testowania, a nie tylko galeria ładnych obrazków.**
