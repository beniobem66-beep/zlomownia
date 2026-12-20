# ZŁOMOWNIA – WIZJA ŚWIATA I ŚRODOWISKA GRY

> **Status:** pomysł użytkownika (wklejony 20.12.2026, zapisany za jego zgodą 20.12.2026 jako punkt wyjścia do rozmów). **Nic z tego nie jest realizowane.** Bez polecenia użytkownika nie ruszać `index.html` ani modeli.
> **Ustalenia z rozmowy:**
> - Licznik 10 mln złomu — do osobnej rozmowy, jeszcze nie ustalono.
> - Wydajność (FPS) trzeba sprawdzić na zwykłym komputerze przed decyzją o liczbie obiektów.
> - Docelowo aplikacja na komputer (Electron — zrobione: `electron/main.cjs`, `package.json`), nie tylko przeglądarka.
> - Pytanie otwarte: czy styl „stylizowany realizm” zostaje przy obecnych teksturach zdjęciowych CC0.
> - Kolejność prac: do ustalenia. Proponowana w rozmowie: analiza `index.html` → krajobraz za mapą + cykl dnia i nocy → oczyszczanie stref (z zapisem) → tożsamość stref i baza → sterty warstwowe → pogoda.
> - Nie przebudowywać od zera; nie zmieniać bez uzasadnienia czterech stref, centralnej bazy, mechanik zbierania i przetwarzania złomu, systemu postępu gracza.

---

## 1. GŁÓWNA WIZJA

Chcę, żeby ZŁOMOWNIA była pełnoprawnym, żyjącym światem 3D, a nie pustą mapą z porozrzucanymi przedmiotami do zbierania.

Inspiracje:
- Scrap Scrap – szczególnie stopniowa przemiana zniszczonego, ponurego terenu w zielone, przyjazne miejsce.
- Lost Bitcoin – szczególnie wielkie skupiska złomu, ukryte miejsca, zasypane konstrukcje i odkrywanie wartościowych znalezisk.

Docelowy styl graficzny: **stylizowany realizm**. Świat ma być atrakcyjny wizualnie, czytelny, szczegółowy i wiarygodny. Nie chcę ani przesadnie realistycznej symulacji, ani prostej, klockowatej grafiki.

Najważniejsza idea gry:

Gracz przybywa do zniszczonego, zaniedbanego świata pełnego złomu, odpadów i pozostałości dawnej cywilizacji. W miarę zbierania złomu i oczyszczania kolejnych obszarów świat stopniowo odzyskuje życie. Z czasem ponure, szare złomowisko zaczyna zmieniać się w zielony, słoneczny i przyjazny teren.

Ta przemiana ma być widoczna i odczuwalna, a nie ograniczona do zmiany koloru podłoża.

## 2. UKŁAD ŚWIATA

Obecna gra wykorzystuje cztery pierścieniowe strefy rozmieszczone wokół centralnej bazy.

Chcę zachować tę architekturę, jeżeli nie ma poważnych powodów technicznych, żeby ją zmieniać.

Nie chcę teraz tworzyć czterech niezależnych map. To ma być jeden spójny świat, w którym kolejne obszary są dostępne wraz z postępem gracza.

Każda strefa musi mieć własną tożsamość:
- charakterystyczne obiekty;
- inne rodzaje złomu;
- własną architekturę;
- odmienne podłoże i roślinność;
- charakterystyczne oświetlenie i atmosferę;
- własne elementy otoczenia i dekoracje.

Nie wystarczy zmienić koloru ziemi, żeby stworzyć nową strefę.

## 3. CENTRALNA BAZA – PRZYJAZNE CENTRUM ŻYCIA

Centralna baza ma być zupełnie inna niż otaczające ją złomowiska.

Od początku powinna być przyjazna, uporządkowana i sprawiać wrażenie miejsca, w którym toczy się życie.

Nie chcę pustego placu z kilkoma maszynami.

Baza powinna przypominać małą osadę przemysłową lub centrum odzysku surowców.

Elementy, które chciałbym w niej zobaczyć:
- warsztaty i garaże;
- magazyny i hale;
- budynki użytkowe;
- punkty handlowe i miejsca obsługi;
- drogi, alejki i place;
- ogrodzenia, bramy i oznaczenia;
- lampy, latarnie i oświetlenie budynków;
- drzewa, krzewy, donice i niewielkie ogródki;
- dekoracje przemysłowe;
- przewody, rury i instalacje;
- pracujące maszyny i urządzenia;
- kominy z dymem;
- pojazdy i roboty, jeżeli pozwala na to architektura gry.

Baza nie może wyglądać jak dekoracja postawiona na pustym terenie. Poszczególne obiekty muszą tworzyć logiczną całość.

Chcę, żeby było widać, że ludzie lub maszyny rzeczywiście korzystają z tego miejsca.

Jeżeli będzie to możliwe bez nadmiernego obciążenia gry, można dodać:
- NPC wykonujących proste czynności;
- poruszające się roboty;
- animowane urządzenia;
- dym, iskry i efekty pracy;
- dźwięki warsztatów, maszyn i życia osady.

Baza może rozwijać się wraz z postępami gracza. Z czasem mogą pojawiać się kolejne urządzenia, dekoracje, budynki i aktywności.

Nie wolno przy tym usuwać ani psuć obecnych funkcji gry, takich jak prasa, wieża, terminal czy inne działające systemy.

## 4. STREFA 1 – STARE ZŁOMOWISKO

To pierwszy obszar, w którym gracz rozpoczyna przygodę.

Klimat:
- ponury;
- szary;
- zaniedbany;
- zniszczony;
- pełen starych odpadów.

Elementy otoczenia:
- stare samochody i wraki;
- lodówki, pralki, telewizory i inne AGD;
- beczki i sterty opon;
- małe i średnie skupiska złomu;
- zardzewiałe ogrodzenia;
- stare konstrukcje;
- porzucone narzędzia;
- wyschnięta ziemia;
- pojedyncze krzewy i uschnięta roślinność.

Teren powinien wyglądać na długo zaniedbywany.

W miarę oczyszczania obszaru:
- pojawia się więcej trawy;
- odradzają się krzewy;
- ziemia odzyskuje naturalne kolory;
- zmniejsza się ilość pyłu;
- poprawia się widoczność i atmosfera;
- zaczynają pojawiać się oznaki powrotu przyrody.

## 5. STREFA 2 – OBSZAR PRZEMYSŁOWY

To teren dawnej infrastruktury przemysłowej.

Klimat:
- ciężki;
- industrialny;
- zniszczony;
- pełen pozostałości dawnej produkcji.

Elementy otoczenia:
- hale przemysłowe;
- magazyny;
- stare fabryki;
- maszyny i urządzenia;
- kontenery;
- rury i instalacje;
- zbiorniki;
- metalowe konstrukcje;
- betonowe place;
- przewody i kable;
- wielkie sterty złomu przemysłowego.

Ta strefa powinna być wyraźnie inna niż pierwsze złomowisko.

Nie chcę tylko większej liczby przedmiotów. Chcę, żeby gracz miał wrażenie, że eksploruje pozostałości ogromnego zakładu przemysłowego.

Oczyszczanie powinno stopniowo przywracać naturalne otoczenie, zieleń i lepszą atmosferę.

## 6. STREFA 3 – OBSZAR WOJSKOWY

To pozostałości dawnego terenu wojskowego.

Klimat:
- opuszczony;
- zniszczony;
- tajemniczy;
- niebezpieczny.

Elementy otoczenia:
- wraki pojazdów wojskowych;
- czołgi i ich pozostałości;
- bunkry;
- posterunki;
- betonowe bariery;
- wojskowe ogrodzenia;
- skrzynie i sprzęt;
- pozostałości infrastruktury wojskowej;
- fragmenty instalacji i konstrukcji obronnych.

Ta strefa powinna mieć własną architekturę, inne rodzaje złomu i charakterystyczne elementy otoczenia.

Nie może wyglądać jak zwykłe złomowisko, na którym przypadkowo postawiono czołg.

## 7. STREFA 4 – GŁĘBINY

Najbardziej zdegradowana i tajemnicza część świata.

Klimat:
- ciężki;
- ponury;
- niepokojący;
- pełen pozostałości katastrofy.

Elementy otoczenia:
- ogromne skupiska złomu;
- zasypane konstrukcje;
- zapadliska;
- skały i gruz;
- zdegradowane maszyny;
- pozostałości wielkich instalacji;
- zniszczona infrastruktura;
- ukryte przejścia i miejsca;
- wartościowe znaleziska.

Chcę, żeby ta strefa sprawiała wrażenie miejsca, w którym przez lata gromadziły się ogromne ilości odpadów i pozostałości dawnego świata.

Nie wszystkie tajemnice muszą być od razu widoczne.

## 8. WIELKIE STERTY ZŁOMU I UKRYTE ZNALEZISKA

Bardzo ważny element rozgrywki.

Nie chcę, żeby złom występował wyłącznie jako pojedyncze, porozrzucane przedmioty.

W świecie powinny pojawiać się:
- duże sterty złomu;
- skupiska wraków;
- wielkie nagromadzenia różnych odpadów;
- zasypane konstrukcje;
- betonowe zapadliska;
- zabetonowane otwory i ukryte miejsca.

Sterty powinny składać się z wielu elementów. Gracz może stopniowo rozbijać i usuwać kolejne części, odsłaniając to, co znajduje się głębiej.

Chciałbym, żeby:
- zawartość stert była zróżnicowana;
- ilości złomu mogły się różnić;
- część stert zawierała wartościowe przedmioty;
- pod stertami mogły znajdować się ukryte obiekty;
- niektóre miejsca wymagały lepszego wyposażenia lub ulepszeń;
- odkrywanie kolejnych warstw dawało poczucie eksploracji.

Podobnie powinny działać zabetonowane zapadliska i zasypane otwory. Gracz musi stopniowo usuwać przeszkody, aby odkryć, co znajduje się pod nimi.

Nie chcę, żeby wszystkie sterty były identycznymi obiektami z tą samą zawartością.

Warto zaprojektować system składania stert z pojedynczych elementów, tak aby można było je usuwać etapami. Nie należy jednak tworzyć niepotrzebnie ciężkiej symulacji fizyki.

## 9. KRAJOBRAZ POZA GRYWALNYM OBSZAREM

To bardzo ważne dla poczucia skali świata.

Nie chcę, żeby mapa kończyła się nagle na pustej przestrzeni albo kilku chmurach.

Poza obszarem grywalnym powinny znajdować się rzeczywiste bryły 3D tworzące daleki krajobraz.

Przykłady:
- ogromne opuszczone fabryki;
- wysokie budynki mieszkalne;
- magazyny;
- elektrownie;
- kominy;
- wiadukty;
- ruiny;
- duże konstrukcje przemysłowe;
- odległe wzgórza;
- lasy.

Nie wszystko musi być dostępne dla gracza.

Najważniejsze, żeby świat sprawiał wrażenie znacznie większego niż faktyczny obszar rozgrywki.

Krajobraz powinien mieć kilka planów głębi:
1. Bliski – widoczne obiekty przy granicy mapy.
2. Średni – większe budynki, hale, konstrukcje i ruiny.
3. Daleki – sylwetki miasta, fabryk, kominów, wzgórz i lasów.

Nie chcę jednej równej linii budynków na horyzoncie.

Należy zastosować uproszczone modele, LOD, instancing i odpowiednie zarządzanie widocznością, żeby zachować wydajność.

## 10. CYKL DNIA I NOCY

Świat powinien mieć płynny cykl dobowy.

Chcę zobaczyć:
- poranek;
- południe;
- popołudnie;
- zachód słońca;
- noc.

Zmiany nie mogą odbywać się skokowo.

Powinny płynnie zmieniać się:
- położenie słońca;
- kierunek i długość cieni;
- intensywność światła;
- kolor nieba;
- światło otoczenia;
- mgła;
- atmosfera świata.

Noc nie może oznaczać tylko przyciemnienia ekranu.

W nocy powinny być widoczne:
- światła centralnej bazy;
- oświetlenie budynków;
- lampy przemysłowe;
- światła urządzeń;
- odległe światła miasta.

Świat powinien wyglądać atrakcyjnie o każdej porze.

## 11. POGODA

Chciałbym wprowadzić zmienną pogodę.

Docelowo:
- słoneczna pogoda;
- zachmurzenie;
- lekki deszcz;
- mocny deszcz;
- mgła;
- ewentualnie burza.

Deszcz nie powinien być tylko kilkoma kreskami spadającymi przed kamerą.

Powinien wpływać na wygląd otoczenia:
- krople deszczu;
- mokre powierzchnie;
- ciemniejsze materiały;
- kałuże;
- odbicia w miarę możliwości;
- błoto;
- ślady na ziemi;
- odpowiednie dźwięki.

Mgła powinna wpływać na widoczność i głębię krajobrazu.

Pogoda powinna współpracować z cyklem dnia i nocy.

Należy zachować rozsądny koszt wydajnościowy. Nie chcę ciężkiego postprocessingu i setek tysięcy cząsteczek, jeżeli podobny efekt można osiągnąć taniej.

## 12. OCZYSZCZANIE ŚWIATA I POWRÓT PRZYRODY

To jeden z najważniejszych systemów całej gry.

Każda strefa powinna mieć własny, niezależny poziom oczyszczenia.

Nie chcę, żeby po oczyszczeniu małego fragmentu jednej strefy cały świat nagle stał się zielony.

Zmiany muszą być stopniowe i zależne od rzeczywistego postępu.

W miarę oczyszczania powinny pojawiać się:
- trawa;
- krzewy;
- drzewa;
- mech;
- pnącza;
- naturalna roślinność;
- bardziej naturalne kolory ziemi;
- lepsza widoczność;
- mniej pyłu;
- więcej światła i przyjemniejsza atmosfera.

Zmiany powinny obejmować nie tylko podłoże, ale również:
- otoczenie;
- roślinność;
- dekoracje;
- elementy krajobrazu;
- atmosferę;
- dźwięki przyrody.

Przykładowe etapy:
- 0–25% – teren mocno zniszczony;
- 25–50% – pierwsze oznaki odradzania;
- 50–75% – wyraźny powrót zieleni;
- 75–100% – teren w dużej mierze odzyskuje naturalny wygląd.

To tylko przykład. System może mieć więcej płynnych etapów.

Ważne:
- każda strefa ma niezależny postęp;
- postęp musi być zapisywany;
- po ponownym uruchomieniu gry stan świata musi zostać zachowany;
- oczyszczenie jednej strefy nie może automatycznie oczyszczać pozostałych;
- globalne zmiany krajobrazu powinny wynikać z globalnego postępu lub odpowiednich poziomów oczyszczenia stref.

Centralna baza od początku jest przyjazna i rozwija się niezależnie od oczyszczania złomowisk.

## 13. SPÓJNOŚĆ MODELI ZE ŚWIATEM

Modele 3D, które powstają w laboratorium, muszą pasować do świata gry.

Nie chcę, żeby pojedyncze przedmioty wyglądały jak assety z różnych gier.

Wszystkie powinny trzymać wspólny kierunek stylistyczny:
- stylizowany realizm;
- czytelne bryły;
- wyraźne detale;
- dobre tekstury;
- wiarygodne materiały;
- naturalne zabrudzenia;
- ślady użytkowania;
- odpowiednie proporcje.

Jednocześnie każdy model ma zachować swój własny charakter.

Telewizor AV-2 jest wzorcem jakości wykonania, ale nie oznacza, że wszystkie przedmioty mają wyglądać tak samo.

## 14. WYDAJNOŚĆ I TECHNOLOGIA

Obecna gra działa w Three.js r128.

Wszystkie rozwiązania muszą uwzględniać tę wersję i istniejącą architekturę projektu.

Priorytetem jest:
- stabilna liczba FPS;
- ograniczanie liczby renderowanych obiektów;
- instancing powtarzalnych elementów;
- LOD;
- zarządzanie widocznością;
- rozsądna liczba świateł i cieni;
- optymalizacja cząsteczek;
- rozsądna rozdzielczość tekstur;
- brak niepotrzebnych obliczeń w każdej klatce.

Nie chcę budować świata, który wygląda świetnie na jednym komputerze, ale na zwykłym sprzęcie działa fatalnie.

## 15. ZASADY REALIZACJI

To jest docelowa wizja świata, a nie polecenie wykonania wszystkich systemów jednocześnie.

Najpierw przeanalizuj obecną architekturę gry i oceń, jak można osiągnąć opisany efekt bez niszczenia istniejących mechanik.

Nie przebudowuj wszystkiego od zera, jeżeli można rozwinąć obecne rozwiązania.

Nie zmieniaj bez uzasadnienia:
- układu czterech stref;
- centralnej bazy i działających urządzeń;
- obecnych mechanik zbierania i przetwarzania złomu;
- systemu postępu gracza;
- działających elementów gry.

Nie twórz drugiej, niezależnej mapy.

Nie wprowadzaj wszystkich systemów naraz. Pracuj etapami, testuj i sprawdzaj wydajność.

Na tym etapie zależy mi przede wszystkim na zrozumieniu i zaplanowaniu całej wizji. Nie rozpoczynaj samodzielnie wielkiej przebudowy świata bez uzgodnienia kolejności prac.

**CEL KOŃCOWY:**

ZŁOMOWNIA ma być żywym, rozbudowanym światem, który gracz stopniowo zmienia własnymi działaniami. Na początku widzi ponure, zniszczone złomowisko, a z czasem obserwuje, jak kolejne obszary odzyskują życie, przyroda wraca, baza się rozwija, a cały świat staje się coraz bardziej przyjazny.

Chcę, żeby gracz widział efekty swojej pracy nie tylko w liczbie zdobytych monet i ulepszeń, ale przede wszystkim w wyglądzie świata, który sam pomógł odbudować.
