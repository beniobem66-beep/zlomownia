// Generuje AUDYT-CZESC2.md (pełny audyt A–E wg Części 2 i tabela wg Części 4) oraz ustawia statusy w models/biblioteka.json.
// Dane: models/biblioteka.json, audit/audyt-<id>.json, audit/glb-<id>.json, audit/grupy-<id>.json.
// Użycie: bun tools/raport-audytu.mjs
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..') + '/';
const man = JSON.parse(readFileSync(ROOT + 'models/biblioteka.json', 'utf8'));
const J = (p) => existsSync(ROOT + p) ? JSON.parse(readFileSync(ROOT + p, 'utf8')) : null;

// ── ocena i opis każdego modelu bieżącego ────────────────────────────────────
// st: Z = ZATWIERDZONY, D = DROBNE POPRAWKI; prio = kolejność poprawek (1 = pierwszy), scope = przewidywany zakres prac
const OCENA = {
  telewizor: {
    st: 'Z', prio: 0,
    geo: 'OK (9690 tri; 0 zdegenerowanych, 0 >2 ścianek). Otwarte 156: płaszczyzny 2-tri (ekran, etykiety) + Mesh_63/17/27 — listwa głośnika; zaakceptowane w audycie AV-2. Brak szczelin — 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; kapsel kaptura naprawiony w AV-2 (normalne na zewnątrz, brak prześwitu).',
    mat: 'OK — 16 materiałów z nazwami AV2_*, 11 tekstur w GLB, 0 zewnętrznych; 1 BLEND (AV2_emissive_glow — poświata ekranu); bez DoubleSide. UV kompletne; 7 siatek z rozciągnięciem >25× mediany (płaskie płytki — do sprawdzenia przy okazji).',
    e: 'Wygląda jak telewizor CRT AV-2, proporcje zgodne z opisem (64×48, z anteną ~105 cm), materiały jak w rzeczywistości, detale logiczne.',
    prob: 'brak (uwaga: Mesh_64 — płaszczyzna 26 mm od bryły; to dekoracyjny element/dioda — sprawdzić przy okazji)',
    przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  pralka: {
    st: 'D', prio: 5,
    geo: 'Otwarte 60 (3 siatki węży po 16 — otwarte końce rur) + 1 grupa luźna; 0 zdegenerowanych, 0 >2. Wymiary 0,719×0,998×1,011 (opis 60×85 + węże).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '37 materiałów w GLB bez nazw (G1); 5 tekstur w GLB, 0 zewn.; 0 BLEND; UV kompletne; 3 siatki z rozciągnięciem UV.',
    e: 'Rozpoznawalna pralka automatyczna z panelem, szufladą i wężami; proporcje i materiały poprawne.',
    prob: 'węże z tyłu mają otwarte końce (Mesh_32–34); pokrętło/panel Mesh_25 (12 tri, z 873–879 mm) nieprzytwierdzone — 16 mm od bryły',
    przyczyna: 'węże zbudowane z rur otwartych na końcach; element panelu zbudowany w odstępie od obudowy',
    naprawa: 'domknąć końce węży (korki/złączki) i osadzić Mesh_25 na panelu',
    zakres: 'mały (2 miejsca w kodzie budowania pralki + eksport + zrzuty)'
  },
  lodowka: {
    st: 'Z', prio: 0,
    geo: 'OK (2780 tri; otwarte 16 = 4 płaszczyzny 2-tri etykiet); 1 grupa, brak szczelin.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '12 materiałów bez nazw (G1); 3 tekstury w GLB; 0 BLEND; UV kompletne; 7 siatek z rozciągnięciem UV.',
    e: 'Rozpoznawalna lodówka, proporcje zgodne z opisem (60×170), materiały poprawne.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  kuchenka: {
    st: 'Z', prio: 0,
    geo: 'OK (4824 tri; 0 otwartych krawędzi, 0 zdegenerowanych); 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '11 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; UV kompletne.',
    e: 'Rozpoznawalna kuchenka z płytą i pokrętłami; proporcje i materiały poprawne.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  beczka: {
    st: 'D', prio: 4,
    geo: 'Otwarte 60: Mesh_0 56/672 — brak dna (widać otwór od spodu) + etykieta 2-tri. 0 zdegenerowanych.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości. Prześwit od spodu wynika z braku dna, nie z normalnych.',
    mat: '5 materiałów bez nazw (G1); 2 tekstury w GLB; 0 BLEND; UV kompletne.',
    e: 'Rozpoznawalna beczka metalowa; od spodu otwarta; obręcze (Mesh_3/4, z 862–898 mm) i etykieta Mesh_7 w odstępie 11–18 mm od płaszcza.',
    prob: 'brak dna beczki (otwór od spodu, Mesh_0); obręcze 11 mm i etykieta 18 mm od płaszcza',
    przyczyna: 'walec bez dolnej podstawy; obręcze o większym promieniu niż płaszcz',
    naprawa: 'dodać dno (kołnierz) w Mesh_0; dosunąć obręcze i etykietę do płaszcza',
    zakres: 'mały (3 miejsca w kodzie)'
  },
  skrzynia: {
    st: 'D', prio: 6,
    geo: '0 otwartych krawędzi, 0 zdegenerowanych. Elementy luźne: korpus (21 obiektów, 1348 tri) stoi na wys. 65–609 mm, a stopy (Mesh_0/1) na 0–50 mm — szczelina ok. 15 mm (dystans 18 mm).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '5 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; UV kompletne.',
    e: 'Rozpoznawalna skrzynia z okuciami; proporcje zgodne z opisem (82×63×54).',
    prob: 'korpus nie łączy się ze stopami — szczelina 15–18 mm',
    przyczyna: 'stopy zbudowane do wys. 50 mm, korpus zaczyna się od 65 mm',
    naprawa: 'wydłużyć stopy lub obniżyć korpus o 15 mm; przy okazji sprawdzić zbliżenie details (wypełnia kadr)',
    zakres: 'mały'
  },
  komputer: {
    st: 'D', prio: 10,
    geo: 'Otwarte 84: Mesh_16 80/768 (obudowa/ramka monitora — do sprawdzenia i domknięcia) + płaszczyzna; 1 grupa luźna: Mesh_21+22 (334 tri, z 6–41 mm) 26 mm od bryły (mysz/podkładka?).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '8 materiałów bez nazw (G1); 4 tekstury w GLB; 0 BLEND; UV kompletne.',
    e: 'Rozpoznawalny stary komputer CRT z klawiaturą; proporcje poprawne, powierzchnie czytelne.',
    prob: 'Mesh_16: 80 otwartych krawędzi; Mesh_21/22 nieprzytwierdzone (26 mm)',
    przyczyna: 'do ustalenia w kodzie budowania komputera (otwarta ramka; osobny element przy podłożu)',
    naprawa: 'domknąć Mesh_16, osadzić lub usunąć luźny element',
    zakres: 'mały'
  },
  transformator: {
    st: 'D', prio: 7,
    geo: 'Otwarte 108: 3 radiatory Mesh_24/27/30 po 36/288 (blachy żeber) + płaszczyzny. Grupy luźne: korpus (13 obiektów, 1896 tri, z 100–1660 mm) 20 mm nad podstawą; 2×8 śrub (96 tri, z 250–1250 mm) 192 mm od podstawy; 3 pary izolatorów (180 tri, z 1665–1780 mm) 5 mm nad korpusem (nie połączone w grupie).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '8 materiałów bez nazw (G1); 2 tekstury w GLB; 0 BLEND; 12 siatek z rozciągnięciem UV (płytki/etykiety).',
    e: 'Rozpoznawalny transformator z radiatorami i izolatorami; proporcje zgodne z opisem (160×178×80).',
    prob: 'korpus 20 mm nad podstawą; śruby 192 mm i izolatory w odstępie od korpusu; otwarte blachy radiatorów (niewidoczne z zewnątrz)',
    przyczyna: 'wymiary elementów w kodzie: korpus od 100 mm, podstawa do 100 mm; śruby/izolatory w odstępach',
    naprawa: 'połączyć korpus z podstawą, osadzić śruby i izolatory w korpusie, domknąć blachy radiatorów',
    zakres: 'średni (kilka miejsc w kodzie)'
  },
  auto: {
    st: 'D', prio: 2,
    geo: 'Otwarte 1512 (m.in. koła/błotniki Mesh_130/147/164/181 po 72/648); 0 zdegenerowanych; 16 grup nieprzytwierdzonych ≥ 9,5 mm (m.in. Mesh_122/123/124/81… po 216 tri — koła/światła?, płaszczyzny 2-tri).',
    norm: '✅ naprawione 2026-12-20: 64 → 0 niespójnych zwrotów (błąd kapsli w `loftMesh`: tylny kapsel nadwozia i kabiny miał odwrócone ścianki; oba kapsle spójne z powierzchnią boczną; audyt nowego GLB: 0).',
    mat: '35 materiałów bez nazw (G1); 5 tekstur w GLB; 8 BLEND unlit (światła: reflektory/pozycyjne — additive zapisany jako alpha-blend), 7 DoubleSide (szyby, czarne elementy); 16 siatek bez UV; 7 z rozciągnięciem UV.',
    e: 'Wygląda dobrze: wrak auta z szybami, kołami, lusterkami, tablicą; proporcje zgodne z opisem (450×168, z lusterkami 199, wys. 143/164).',
    prob: '1512 otwartych krawędzi w kołach/nadwoziu; 16 siatek bez UV; 16 grup nieprzytwierdzonych; 8 BLEND unlit (światła ciemniejsze niż w oryginale); [zrobione: zwroty ścianek 64 → 0]',
    przyczyna: 'eksport r128 traci blending addytywny (światła); część siatek otwarta lub z odwróconymi ściankami; szyby bez UV',
    naprawa: '✅ zwroty (2026-12-20); do zrobienia: domknąć koła/nadwozie, UV szybom, osadzić luźne elementy, światła (materiał/tekstura)',
    zakres: 'średni (kilka miejsc w `buildAuto` + eksport)'
  },
  czolg: {
    st: 'D', prio: 3,
    geo: 'Otwarte 1324 (koła/gąsienice, Mesh_48/62/76/90 po 56/448), 604 siatki, 3,74 MB; 38 grup nieprzytwierdzonych ≥ 21 mm (gąsienice: 2×26 obiektów, 2×87 obiektów, pojedyncze 12-tri). 96 zdublowanych trójkątów między Mesh_36 i Mesh_37 (z-fighting).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '14 materiałów bez nazw (G1); 4 tekstury w GLB; 1 BLEND (alpha=1, 2 siatki — szyba/peryskop), 1 DoubleSide (50 siatek — czarne elementy); UV kompletne.',
    e: 'Wygląda dobrze: czołg z wieżą, działem, gąsienicami, kamuflażem, numerem 317; proporcje zgodne z opisem (585×240, wys. 243).',
    prob: 'z-fighting: Mesh_36/Mesh_37 (96 identycznych trójkątów); 1324 otwartych krawędzi (gąsienice/koła); 38 grup luźnych (gąsienice w odstępach ≥ 21 mm); 604 siatki = duża liczba wywołań (wydajność)',
    przyczyna: 'zdublowany element gąsienicy; luźne ogniwa gąsienic; płaszczyzny/otwarte siatki w kołach',
    naprawa: 'usunąć zdublowane trójkąty Mesh_37, domknąć koła, połączyć ogniwa gąsienic z kołami, uprościć siatki (scalanie) przed grą',
    zakres: 'średni–duży (gąsienice + scalanie; bez przebudowy całości)'
  },
  'kontener-rdzawy': {
    st: 'Z', prio: 0,
    geo: 'OK — 954 tri; otwarte 4 = 1 płaszczyzna 2-tri; 1 grupa; wymiary 6,13×2,46×2,605 (opis 606×259×244).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '4 materiały bez nazw (G1); 2 tekstury w GLB; 0 BLEND; UV kompletne; 9 siatek z rozciągnięciem UV (panele).',
    e: 'Rozpoznawalny kontener 20 stóp, wariant rdzawy; dobrzy kandydaci — ten sam kod co pozostałe 3 warianty.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'kontener-niebieski': { st: 'Z', prio: 0, geo: 'OK — jak kontener-rdzawy (954 tri, otwarte 4 = płaszczyzna).', norm: 'OK.', mat: '4 mat. bez nazw (G1); 2 tekstury; 0 BLEND; UV OK.', e: 'Kontener 20 stóp, wariant niebieski — poprawny.', prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak' },
  'kontener-zielony': { st: 'Z', prio: 0, geo: 'OK — jak kontener-rdzawy (954 tri, otwarte 4 = płaszczyzna).', norm: 'OK.', mat: '4 mat. bez nazw (G1); 2 tekstury; 0 BLEND; UV OK.', e: 'Kontener 20 stóp, wariant zielony — poprawny.', prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak' },
  'kontener-zolty': { st: 'Z', prio: 0, geo: 'OK — jak kontener-rdzawy (954 tri, otwarte 4 = płaszczyzna).', norm: 'OK.', mat: '4 mat. bez nazw (G1); 2 tekstury; 0 BLEND; UV OK.', e: 'Kontener 20 stóp, wariant żółty — poprawny.', prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak' },
  reaktor: {
    st: 'Z', prio: 0,
    geo: 'OK — 5490 tri; otwarte 4 = płaszczyzna ekranu; 0 zdegenerowanych; 1 grupa; wymiary 1,56×1,56×2,31.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '5 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; 1 unlit (ekran); UV OK.',
    e: 'Rozpoznawalny rdzeń reaktora (podstawa, zbiornik, pierścienie, kopuła, izotop); proporcje zgodne z opisem.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  prasa: {
    st: 'Z', prio: 0,
    geo: 'OK — 5386 tri; otwarte 20 = 5 płaszczyzn 2-tri (szyby/osłony); 0 zdegenerowanych; 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '18 materiałów bez nazw (G1); 10 tekstur w GLB; 0 BLEND; 1 unlit; UV OK; 6 siatek z rozciągnięciem UV.',
    e: 'Rozpoznawalna prasa z siłownikiem i prowadnicami; proporcje zgodne z opisem (174×330×108).',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  wieza: {
    st: 'D', prio: 14,
    geo: '0 otwartych krawędzi, 0 zdegenerowanych; 17 siatek; 1 grupa luźna: Mesh_16 (12 tri, z 25–165 mm) 29 mm od bryły.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '9 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; 1 unlit; UV OK.',
    e: 'Rozpoznawalna wieża z bloków; proporcje zgodne z opisem (160×390×160).',
    prob: 'Mesh_16 (12 tri) nieprzytwierdzone — 29 mm od bryły (blaszka/etykieta?)',
    przyczyna: 'element zbudowany poza obudową bloku',
    naprawa: 'osadzić lub usunąć Mesh_16',
    zakres: 'mały'
  },
  terminal: {
    st: 'D', prio: 11,
    geo: 'Otwarte 92: Mesh_40 80/768 (ramka/ekran) + płaszczyzny; 7 grup luźnych: Mesh_45–50 (6 pierścieni po 12 tri, z 1373–1407 mm — antena/LED) 27 mm od bryły, Mesh_25 2-tri (etykieta) 7 mm.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '18 materiałów bez nazw (G1); 8 tekstur w GLB; 1 BLEND (alpha=1), 2 unlit (zielone ekrany); UV kompletne.',
    e: 'Rozpoznawalny terminal ZŁOM OS z klawiaturą, ekranem i żółtą klapką; proporcje zgodne z opisem (92×145×85).',
    prob: 'Mesh_40 80/768 otwartych krawędzi; 6 pierścieni nad terminalem 27 mm od obudowy; luźna etykieta',
    przyczyna: 'do ustalenia w kodzie; pierścienie zbudowane nad obudową w odstępie',
    naprawa: 'domknąć Mesh_40, osadzić pierścienie/antenę i etykietę',
    zakres: 'mały'
  },
  'plonaca-beczka': {
    st: 'D', prio: 1,
    geo: 'Otwarte 324: Mesh_0 36/1188 (otwarty wierzch beczki — celowy, zakryty kołnierzem i podszewką), płomienie-dekale 12 × 14 (celowe), żar 12 (celowe); 1 siatka bez UV (iskry — punkty). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '20 materiałów, 0 bez nazwy (G1); 5 obrazów w GLB (było 16); 0 unlit (było 14); 13 BLEND (12 × `plonaca_flame` — PBR z emisją i teksturą alfa + punkty iskier); żar `plonaca_emberHot`/`plonaca_emberCore` jako PBR z emisją; UV płomieni OK.',
    e: 'Rozpoznawalna płonąca beczka (beczka + języki ognia z teksturą alfa i emisją); w laboratorium animacja ognia z drgającym światłem i iskrami.',
    prob: 'płomienie w GLB (alpha-blend zamiast additive, brak UV, 16 obrazów) — ZROBIONE (2026-12-20: PBR `plonaca_flame` + emisja + tekstura alfa, wspólna tekstura); Mesh_0 36/1188 otwartych krawędzi (wierzch beczki — celowy)',
    przyczyna: 'eksport r128 traci AdditiveBlending; siatka beczki jest otwarta u góry (zakryte kołnierzem i podszewką)',
    naprawa: '✅ płomienie, żar i animacja ognia w laboratorium (2026-12-20); wierzch beczki celowo otwarty (Część 5)',
    zakres: 'mały (tylko wierzch beczki — celowy)'
  },
  dron: {
    st: 'D', prio: 9,
    geo: '0 otwartych krawędzi, 0 zdegenerowanych; 4 grupy luźne: Mesh_20/32/44/56 (po 80 tri, z 124–146 mm) — 4 mm od ramion/podwozia (białe kule pod silnikami + szare przy belkach).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '16 materiałów bez nazw (G1); 1 tekstura w GLB; 0 BLEND; 5 unlit; UV kompletne; 16 siatek z rozciągnięciem UV.',
    e: 'Rozpoznawalny dron z 4 śmigłami i kamerą; proporcje zgodne z opisem (57×55×27); luźne kule psują odbiór.',
    prob: '4 kule (po 80 tri) nieprzytwierdzone — 4 mm od ramion',
    przyczyna: 'kule zbudowane w odstępie od silników/belkę podwozia',
    naprawa: 'osadzić kule w silnikach/belkach lub usunąć',
    zakres: 'mały'
  },
  'ramie-kop3r': {
    st: 'D', prio: 12,
    geo: '0 otwartych krawędzi, 0 zdegenerowanych; 1 grupa luźna: Mesh_9 (12 tri, z 318–383 mm) 23,5 mm od bryły.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '4 materiały bez nazw (G1); 0 tekstur (kolory stałe); 0 BLEND; UV kompletne.',
    e: 'Rozpoznawalne ramię robota KOP-3R ze szczypcami; proporcje zgodne z opisem (~135 cm, zasięg 110).',
    prob: 'Mesh_9 (12 tri) nieprzytwierdzone — 23,5 mm od bryły',
    przyczyna: 'element zbudowany poza ramieniem',
    naprawa: 'osadzić lub usunąć Mesh_9',
    zakres: 'mały'
  },
  'blok-wiezy': {
    st: 'Z', prio: 0,
    geo: 'OK — 528 tri; 0 otwartych krawędzi; 1 grupa; wymiary 0,70×0,715×0,636.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '3 materiały bez nazw (G1); 1 tekstura w GLB; 0 BLEND; UV OK.',
    e: 'Rozpoznawalny blok wieży z okuciami; proporcje i materiały poprawne.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  zlom: {
    st: 'D', prio: 13,
    geo: '0 otwartych krawędzi; 15 drobnych elementów; 2 grupy luźne: Mesh_13/14 (po 4 tri) 12–18 mm od podłoża.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '7 materiałów bez nazw (G1); 3 tekstury w GLB; 0 BLEND; UV OK.',
    e: 'Rozpoznawalny kawałek złomu — stos blach/śrub; proporcje zgodne z opisem (31×30 cm).',
    prob: '2 ścinki 4-tri wiszą 7–9 mm nad podłożem (Mesh_13/14)',
    przyczyna: 'elementy zbudowane nad poziomem 0',
    naprawa: 'opuścić ścinki na podłoże',
    zakres: 'mały'
  },
  odlamek: {
    st: 'Z', prio: 0,
    geo: 'OK — 160 tri; 0 otwartych krawędzi; odłamki leżą luźno przy ziemi (3 grupy w odstępach 10–29 mm — naturalny rozrzut).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '3 materiały bez nazw (G1); 0 tekstur; 1 BLEND (alpha 0,8, 4 siatki — odłamki jak szkło/przezroczysty materiał); 0 DoubleSide; UV kompletne.',
    e: 'Rozpoznawalne odłamki (kawałki rozbitej płyty); proporcje zgodne z opisem (25×22 cm).',
    prob: 'materiał BLEND alpha 0,8 na 4 odłamkach — sprawdzić, czy przezroczystość jest celowa (szkło); w labie może powodować kolejność rysowania',
    przyczyna: 'materiał z przezroczystością w kodzie modelu',
    naprawa: 'potwierdzić celowość; jeśli nie — ustawić opaque; jeśli tak — opisać jako szkło',
    zakres: 'bardzo mały'
  },
  pendrive: {
    st: 'Z', prio: 0,
    geo: 'OK — 2212 tri; otwarte 8 = 2 płaszczyzny 2-tri; 1 grupa; wymiary 0,041×0,135×0,021 (opis 13,5×4,1×2,1 cm).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '4 materiały bez nazw (G1); 1 tekstura w GLB; 1 BLEND + 1 DoubleSide unlit (hologram/etykieta), UV OK.',
    e: 'Rozpoznawalny pendrive jako waluta Ƶ; proporcje zgodne z opisem.',
    prob: 'brak (BLEND/DoubleSide = element świecący/etykieta — zaakceptowane)', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'stanowisko-komputer': {
    st: 'D', prio: 8,
    geo: 'Otwarte 168: Mesh_45 80/768, Mesh_254 16/320 + płaszczyzny; 5 grup luźnych: m.in. Mesh_256 (240 tri, z 268–400 mm) 12 mm, 115 obiektów (13848 tri, z 794–1147 mm) 1 mm, Mesh_98 (35 mm), etykiety 2-tri (87–95 mm); 6,59 MB, 267 siatek, 40 materiałów (najcięższy).',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '40 materiałów bez nazw (G1); 13 tekstur w GLB; 1 BLEND + 1 DoubleSide unlit (8 siatek — ekrany), 6 unlit; UV kompletne; 41 siatek z rozciągnięciem UV.',
    e: 'Rozpoznawalne stanowisko warsztatowe (biurko, komputer, klawiatura, mysz, hub, narzędzia); proporcje zgodne z opisem (biurko 146×74, wys. 78).',
    prob: 'Mesh_45 80/768 i Mesh_254 16/320 otwarte; 5 grup luźnych (m.in. Mesh_256 12 mm, etykiety); waga 6,59 MB i 267 siatek (wydajność)',
    przyczyna: 'otwarte siatki elementów; drobne przedmioty na biurku 1–95 mm od podłoża; duplikacja drobnych elementów',
    naprawa: 'domknąć Mesh_45/254, osadzić drobne elementy (Mesh_256, etykiety), uprościć/scalić drobnicę (mniej siatek), zmniejszyć liczbę tekstur',
    zakres: 'średni (optymalizacja + kilka poprawek geometrii)'
  },
  'opona-widlowa': {
    st: 'Z', prio: 0,
    geo: 'OK — 16 084 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,461 × 0,206 × 0,461 m (opis: średnica 454 mm, szerokość 200 mm); stoi na podłożu (min_z 0,2 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; profil opony i felgi zamknięty.',
    mat: '4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_stal, ow_zawor_guma); 3 obrazy w GLB (tekstura boku z napisami, guma, stal), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV (723 trójkąty Mesh_2 z rozciągnięciem UV — płaskie powierzchnie tarczy/piasty).',
    e: 'Rozpoznawalna opona widłowa pełna 200/50-10 na czarnej feldze: bieżnik klockowy (2 rzędy po 20 ukośnych klocków), napisy ACHIEVER PLUS / 200/50-10 / QUICK na bokach, tarcza z 5 otworami, piasta i zawór. Model z referencji zdjęciowej (21.12.2026).',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'opona-widlowa-zlom-1': {
    st: 'Z', prio: 0,
    geo: 'OK — 16 164 tri, 5 siatek (dodatkowo gwóźdź); 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,462 × 0,246 × 0,365 m (opona spłaszczona k=0,17 — bez powietrza, wys. ok. 36,5 cm); stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone.',
    mat: '5 materiałów z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_stal, ow_zawor_guma, ow_gwodz_stal); 3 obrazy w GLB (tekstura boku z błotem, guma, stal), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV.',
    e: 'Opona widłowa 200/50-10 ze złomu: spłaszczona (bez powietrza), wybrzuszone boki na dole, gwóźdź wbity w klocek bieżnika, błoto i pył na bokach, ciemna stalowa felga.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'opona-widlowa-zlom-2': {
    st: 'Z', prio: 0,
    geo: 'OK — 15 716 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,462 × 0,256 × 0,346 m (spłaszczona k=0,21 — bez powietrza); stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone.',
    mat: '4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_stal, ow_zawor_guma); 3 obrazy w GLB (tekstura boku z pęknięciem i błotem, guma, stal), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV.',
    e: 'Opona widłowa ze złomu: spłaszczona, nacięty i pęknięty bok (nacięcie z odgałęzieniem), brak 4 klocków bieżnika, błoto i pył, ciemna stalowa felga.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'opona-widlowa-zlom-3': {
    st: 'Z', prio: 0,
    geo: 'OK — 16 084 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,439 × 0,232 × 0,378 m (lekko spłaszczona k=0,11, starte klocki — mniejsza średnica); stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone.',
    mat: '4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_rdza, ow_zawor_guma); 3 obrazy w GLB (tekstura boku wyblakła z pyłem, guma, rdza), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV.',
    e: 'Opona widłowa ze złomu: starty bieżnik (niskie klocki), wyblakły bok, pordzewiała felga, pył i błoto.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'opona-widlowa-zlom-4': {
    st: 'Z', prio: 0,
    geo: 'OK — 15 532 tri, 4 siatki; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,461 × 0,263 × 0,333 m (mocno spłaszczona k=0,24 — bez powietrza); stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po spłaszczeniu przeliczone.',
    mat: '4 materiały z nazwami (ow_guma_opona, ow_bieznik_guma, ow_felga_rdza, ow_zawor_guma); 3 obrazy w GLB (tekstura boku z pęknięciem i błotem, guma, rdza), 0 zewnętrznych; 0 BLEND, 0 unlit; 0 siatek bez UV.',
    e: 'Opona widłowa ze złomu: mocno spłaszczona, mocno zardzewiała felga, podarty bieżnik (brak 6 klocków), pęknięcie boku, błoto i pył.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'pralka-whirlpool': {
    st: 'Z', prio: 0,
    geo: 'OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,593 × 0,869 m (opis 60 × 59 × 87 cm); stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; korpus z zaokrąglonymi krawędziami na gęstej siatce (normalne wygładzone), szyba drzwi zamknięta od tyłu.',
    mat: '7 materiałów z nazwami (pw_korpus_emalia, pw_panel_sterowania, pw_czarny_plastik, pw_wyswietlacz, pw_ramka_chrom, pw_pokretlo_metal, pw_szyba_beben); 5 obrazów w GLB (emalia, panel z nadrukiem, wyświetlacz, szyba z bębnem, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło — jednolity kolor), 0 siatek bez UV; 4 siatki z rozciągnięciem UV (pierścień drzwi, uchwyt).',
    e: 'Rozpoznawalna pralka Whirlpool FreshCare 8 kg z referencji: biały korpus, górny pas sterowania (logo Whirlpool, wnęka dozownika, etykiety programów wokół srebrnego pokrętła, czarny wyświetlacz 1:20, plakietki FreshCare+ i 6, napis „PRALKA PAROWA SILNIK INDUKCYJNY 8 kg”), okrągłe drzwi z jasnym pierścieniem, czarną oprawą, wybrzuszoną szybą z widocznym bębnem i uchwytem, linia cokołu. Model z referencji zdjęciowej (21.12.2026).',
    prob: 'brak (ograniczenie: szyba nieprzezroczysta — bęben namalowany na teksturze, brak prawdziwego wnętrza)',
    przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'pralka-whirlpool-zlom-1': {
    st: 'Z', prio: 0,
    geo: 'OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,593 × 0,869 m; stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości.',
    mat: '7 materiałów z nazwami; 5 obrazów w GLB (emalia pożółkła z błotem, zaciekami rdzy i rysami, przybrudzony panel i szyba, wyświetlacz, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (przybrudzony chrom, pokrętło), 0 siatek bez UV.',
    e: 'Pralka Whirlpool ze złomu — brudna: pożółkła emalia, błoto, zacieki rdzy i rysy, przybrudzony panel i szyba drzwi, matowiony chrom.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'pralka-whirlpool-zlom-2': {
    st: 'Z', prio: 0,
    geo: 'OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,593 × 0,869 m (wgniecenia nie zmieniają obrysu); stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po odkształceniu przeliczone (wgniecenia Gaussa na gęstej siatce korpusu i wieka).',
    mat: '7 materiałów z nazwami; 5 obrazów w GLB (emalia pożółkła z błotem, rdzą i rysami, przybrudzony panel i szyba, wyświetlacz, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło), 0 siatek bez UV.',
    e: 'Pralka Whirlpool ze złomu — wgnieciona: wgnieciona góra, lewy i prawy bok oraz przód, pożółkły, brudny korpus z zaciekami rdzy i rysami.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'pralka-whirlpool-zlom-3': {
    st: 'Z', prio: 0,
    geo: 'OK — 14 220 tri, 7 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,656 × 0,671 × 0,539 m (zgnieciona góra: wysokość 54 cm, wybrzuszony korpus); stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po zgnieceniu i wgnieceniach przeliczone.',
    mat: '7 materiałów z nazwami; 5 obrazów w GLB (emalia z błotem i rdzą, panel z pęknięciem, zbity wyświetlacz, szyba z pęknięciem, plastik), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło), 0 siatek bez UV.',
    e: 'Pralka Whirlpool ze złomu — zmiażdżona: zgnieciona i przesunięta góra korpusu, wybrzuszony korpus, wgniecenia boków i góry, pęknięty panel, zbity (wyłączony) wyświetlacz, pęknięta szyba, brud i rdza.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  },
  'pralka-whirlpool-zlom-4': {
    st: 'Z', prio: 0,
    geo: 'OK — 10 120 tri, 8 siatek; 0 otwartych krawędzi, 0 zdegenerowanych, 0 krawędzi >2. Wymiary 0,600 × 0,588 × 0,869 m; stoi na podłożu (min_z 0,0 mm). 1 grupa.',
    norm: 'OK — 0 niespójnych zwrotów, dodatnie objętości; normalne po odkształceniu przeliczone.',
    mat: '8 materiałów z nazwami (dodatkowo pw_uszczelka_guma, pw_wnetrze_bebna); 6 obrazów w GLB (emalia, panel, wyświetlacz, plastik, guma, wnętrze bębna), 0 zewnętrznych; 0 BLEND, 0 unlit; 2 materiały bez tekstury (chrom, pokrętło), 0 siatek bez UV.',
    e: 'Pralka Whirlpool ze złomu — rozbita: wyrwane drzwi (otwarty bęben z uszczelką), wgnieciona góra, prawy bok i przód, pożółkła emalia z błotem, rdzą i rysami.',
    prob: 'brak', przyczyna: '—', naprawa: '—', zakres: 'brak'
  }
};

const OLD_NOTE = 'Historyczna wersja z JUNK_DEFS — archiwum do porównania, nie poprawiamy.';

const rows = [];
for (const m of man.modele) {
  const audit = J('audit/audyt-' + m.id + '.json');
  const glb = J('audit/glb-' + m.id + '.json');
  const grupy = J('audit/grupy-' + m.id + '.json');
  const isOld = m.kategoria === 'stare-wersje';
  const oc = isOld ? { st: 'S', prio: 0, geo: OLD_NOTE, norm: '—', mat: '—', e: '—', prob: '—', przyczyna: '—', naprawa: '—', zakres: '—' } : OCENA[m.id];
  if (!oc) { console.error('BRAK oceny:', m.id); continue; }
  if (!isOld) m.status = { Z: 'zatwierdzony', D: 'drobne-poprawki', P: 'do-przebudowy' }[oc.st];
  rows.push({ m, audit, glb, grupy, oc, isOld });
}

const SL = { Z: 'ZATWIERDZONY', D: 'DROBNE POPRAWKI', P: 'DO PRZEBUDOWY', S: 'STARA WERSJA (archiwum)' };
const cnt = { Z: 0, D: 0, P: 0, S: 0 };
rows.forEach(r => cnt[r.oc.st]++);

// dane liczbowe dla tabeli
function num(r) {
  const a = r.audit || {}, g = r.glb || {}, gr = r.grupy || {};
  return {
    tri: a.trojkaty, mesh: a.obiekty, mat: a.materialy, img: a.obrazy, mb: a.bajtow ? (a.bajtow / 1048576).toFixed(2) : '?',
    open: a.A_otwarte_krawedzie, deg: a.A_zdegenerowane, gt2: a.A_krawedzie_ponad_2, ns: a.B_niespojne_zwroty,
    dupl: a.C_duplikaty_trojkatow, przec: a.C_przeciecia_par, uvOut: (a.D_uv_outliers || []).length, noUV: a.D_bez_uv,
    blend: g.blend, ds: g.doubleSided, unlit: g.unlit, noUV2: g.brakNazwy,
    luzy: (gr.grupy_nie_przytwierdzone || []).length, dims: (a.wymiary || []).join('×')
  };
}

let md = '';
md += '# AUDYT CZĘŚCI 2 — pełny audyt A–E wszystkich modeli 3D ZŁOMOWNI\n\n';
md += 'Data: ' + new Date().toISOString().slice(0, 10) + '. Podstawa: `models/biblioteka.json`, pomiary Blendera 5.3.1 (`audit/audyt-<id>.json`, `audit/glb-<id>.json`, `audit/grupy-<id>.json`; skrypty `tools/blender-audyt.py`, `tools/blender-grupy.py`, `tools/blender-check.py`) i przegląd zrzutów kontrolnych `screenshots/<id>/*.png`. Inwentaryzacja: `INWENTARYZACJA.md`. Treść zadania i statusy: `ZADANIE-AUDYT-LAB.md`.\n\n';
md += '## Metoda i zakres\n\n';
md += '- **A. Geometria:** liczba siatek/trójkątów, wymiary vs opis, otwarte krawędzie (po spawaniu wierzchołków), krawędzie >2 trójkątów, zdegenerowane trójkąty (pole ≈ 0), zdublowane trójkąty w przestrzeni świata (z-fighting), grupy elementów nieprzytwierdzonych (odstęp > 6 mm od podłoża — skrypt `blender-grupy.py`, dokładne odległości).\n';
md += '- **B. Normalne i widoczność:** spójność zwrotów ścianek w obrębie bryły (krawędź z 2 ściankami o tym samym kierunku = błąd), objętość ze znakiem dla brył zamkniętych (ujemna = normalne do środka), otwarte krawędzie na bryłach (brak kapsli/ścianek), ustawienia DoubleSide/BackSide w GLB. UWAGA: pełna kontrola „czy powierzchnia jest widoczna z właściwej strony” wymaga też oglądu 3D; tu opieram się na pomiarach + zrzutach.\n';
md += '- **C. Kolizje i przenikanie:** pary obiektów o przecinających się trójkątach (BVH, liczba par), zdublowane trójkąty (z-fighting), odległości grup.\n';
md += '- **D. Materiały i tekstury:** nazwy materiałów w GLB, alphaMode (BLEND/MASK), DoubleSide, unlit, obecność UV, rozciągnięcie UV (>25× mediany), tekstury osadzone w GLB vs zewnętrzne. depthWrite i side w r128 nie są zapisane w GLB — sprawdzane w laboratorium przy testach.\n';
md += '- **E. Wygląd:** przegląd zrzutów kontrolnych (front-45 wszystkich modeli + widoki dodatkowe: bottom beczki, front/top dronu, rear-45 auta, rear-45 pralki i komputera, details czołgu, left-45 transformatora, interior płonącej beczki).\n\n';
md += '## Podsumowanie\n\n| Status | Liczba |\n|---|---:|\n| ZATWIERDZONY | ' + cnt.Z + ' |\n| DROBNE POPRAWKI | ' + cnt.D + ' |\n| DO PRZEBUDOWY | ' + cnt.P + ' |\n| STARA WERSJA (archiwum) | ' + cnt.S + ' |\n| **Razem** | **' + rows.length + '** |\n\n';
md += 'Wszystkie 38 GLB: 0 zdegenerowanych trójkątów, 0 krawędzi >2 trójkątów, 0 brył z ujemną objętością. Niespójne zwroty ścianek: 0 (w `auto` naprawione 2026-12-20: było 64 — kapsle `loftMesh`). Zdublowane trójkąty: tylko `czolg` (96). Otwarte krawędzie: 14 modeli (głównie płaszczyzny 2-tri + radiatory, węże, koła, gąsienice, beczka).\n\n';
md += '### Postęp prac (Część 5, 2026-12-20)\n\n';
md += '- **G1** (nazwy materiałów) — odłożone przez użytkownika na sam koniec.\n';
md += '- `auto` — zwroty ścianek: 64 → 0 (kapsle `loftMesh`); nowy GLB; zostały koła/UV/światła.\n';
md += '- `beczka` — etykieta wygięta po płaszczu (przylega), wieko poszerzone 250 → 280 mm (styka się z płaszczem); grupy luźne 2 → 0; otwory płaszcza nadal 56 (zakryte dennikiem i wiekiem).\n';
md += '- `skrzynia` — stopy podwyższone 50 → 70 mm (szczelina 15–18 mm usunięta), grupy luźne 1 → 0.\n';
md += '- `transformator` — podstawa 80 → 120 mm (styka się z korpusem), śruby i izolatory osadzone w płycie, radiatory dosunięte do korpusu; grupy luźne 6 → 0.\n';
md += '- `dron` — 4 diody (kule) osadzone w oprawach silników; grupy luźne 7 → 3 (zostały 3 drobne).\n';
md += '- `zlom` — 3 odłamki osadzone na podłożu; grupy luźne 2 → 0.\n';
md += '- `pralka` — listwa pokrywy podniesiona na 893 mm (widoczna, dotyka korpusu), końce 3 węży zakryte kulami (rury nadal otwarte w siatce: 3 × 16 krawędzi); grupy luźne 1 → 0.\n';
md += '- `ramie-kop3r` — tabliczka osadzona w wieżyczce (222 → 210 mm); grupy luźne 1 → 0.\n';
md += '- `auto` (2) — opony domknięte w profilu (otwarte krawędzie 1512 → 1224), poświata świateł jako materiał PBR z emisją zamiast unlit/additive (8 × BLEND); zostały 16 grup dekoracyjnych (listwy/etykiety/lusterka).\n';
md += '- `terminal` — szczeliny wentylacyjne monitora podniesione na powierzchnię (262 → 296 mm, były ukryte wewnątrz), tabliczka waluty i plakietka dosunięte do cokołu (237 → 230,5 mm); grupy luźne 7 → 0.\n';
md += '- `czolg` — z-fighting: zdublowane trójkąty 96 → 0 (dwa pręty koszyka reflektora rozsunięte o 12 mm); zostały luźne elementy i 604 siatki.\n';
md += '- `wieza` — tabliczka z przodu podstawy osadzona w podstawie (z 785 → 752 mm); grupy luźne 1 → 0.\n';
md += '- `ramie-kop3r` (Etap 3) — pomarańczowa powłoka dostała teksturę (nowy materiał TEXMAT.orange: farba z rysami i rdzą); tekstury w GLB 0 → 1.\n';
md += '- **Etap 3–4 (wspólna biblioteka tekstur, 2026-12-20):** mapa `TXM` (stal, farba, rdza, guma, drewno, tkanina, kamuflaż) + `tmat()` — wszystkie płaskie materiały M/M2/M3/M4/M5/M6/M7/TEXMAT dostały tekstury i wspólne obrazki (mniej obrazów w GLB).\n';
md += '- `stanowisko-komputer` — scalono siatki wg materiału (267 → 36 siatek), blat/rama/narzędzia z teksturami, diody i ekran jako PBR, dekal waluty osadzony na obudowie huba; grupy luźne 4 → 0 (1 grupa).\n';
md += '- `dron` — diody i soczewka kamery jako PBR z emisją, diody osadzone w silnikach, scalenie wg materiału; grupy luźne 3 → 0, tekstury 1 → 2 obrazy (wspólne mapy).\n';
md += '- `czolg` — scalenie siatek wg materiału (604 → 14 siatek), tekstury farby/kamuflażu, gąsienic, plandeki, bębnów i stali; grupy luźne 38 → 0 (1 grupa), z-fighting 0.\n';
md += '- `auto` — tekstury grilla/listew/gumy/chromu/wnęk, scalenie wg materiału (35 siatek), tablice i poświata osadzone; 16 grup dekoracyjnych połączonych z bryłą: grupy luźne 16 → 0 (1 grupa).\n';
md += '- `komputer` — mysz osadzona przy klawiaturze i na podłożu; grupy luźne 1 → 0.\n';
md += '- `beczka` — domknięte dno, wieko i etykieta (otwarte 78 → 6: szew etykiety).\n';
md += '- `transformator` — domknięte izolatory ceramiczne (otwarte 108 → 0).\n';
md += '- `czolg` — domknięte otwory felg i obręcze opon (otwarte 1324 → 64: końce haków/koszyka reflektora i tablica).\n';
md += '- `plonaca-beczka` — dno beczki i podszewka domknięte; płomienie bez zmian (odłożone przez użytkownika).\n';
md += '- `wieza` — 4 bloki z teksturami (rdza, stal, farba, kamuflaż) zamiast płaskich kolorów.\n';
md += '- **G1 (2026-12-20, koniec):** nazwy materiałów w GLB — `nazwijMaterialy()` w `katalog.html`, ponowny eksport 25 modeli (telewizor nietknięty); `bez nazwy` 0 we wszystkich modelach bieżących.\n';
md += '- **Część 9H (interakcje w labie, 2026-12-20):** komputer (zasilanie, ZŁOM OS 3.1, zakładki, pendrive), terminal (zasilanie, ekrany MENU/SKAN/LOG), stanowisko-komputer (ZŁOM OS 4.2, pendrive/hub), prasa (start/stop, prędkość, ruchomy tłok `prasa_tlok`, ekran), skrzynia (uchylne łukowe wieko `skrzynia_wieko`, puste wnętrze), pendrive (rozpad na cząstki Ƶ). To jedyne modele interaktywne (decyzja użytkownika; dron i ramię bez interakcji). 9G pominięta (bez otwierania pralki/lodówki).\n';
md += '- **Część 9D/K/L (2026-12-20):** miniatury biblioteki odświeżone (`tools/mini-odswiez.mjs`, 26 modeli), test całej biblioteki `tools/test-labu.mjs`: 38/38 modeli OK, 0 błędów, brak wycieku pamięci; `audit/test-labu.json`.\n';
md += '- **Część 9I (2026-12-20):** gra `index.html` ładuje 15 GLB z `models/`; 65/65 obiektów złomu w 4 strefach z nowych modeli, logika `JUNK_DEFS` bez zmian, awaryjny model proceduralny; test headless: 15/15 plików, 0 błędów, rozbicie działa.\n';
md += '- **Płomienie `plonaca-beczka` + Część 10 (2026-12-20, koniec projektu):** płomienie jako PBR `plonaca_flame` z mapą emisji i teksturą z kanałem alfa (jedna wspólna tekstura), żar jako PBR `plonaca_emberHot`/`plonaca_emberCore`; GLB: 0 unlit (było 14), 5 obrazów (było 16), 2,09 MB (było 2,39 MB), 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 grup luźnych; nowy eksport, pomiar Blendera, zrzuty 15 plików odświeżone; laboratorium: animacja ognia (ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200%, kołysanie płomieni, drganie światła i iskier) — sprawdzona headless (12 płomieni, 1 światło, 1 punkty, 0 błędów). Raport końcowy: `RAPORT-KONCOWY.md` + `raport-koncowy.html`.\n';
md += '- **Część 5 zamknięta (2026-12-20)**: otwarte bryły domknięte tam, gdzie były wadą; pozostałe otwarte powierzchnie są celowe (ekrany, dekal 2-trójkątne, taśmy szyb/ozdób, końce węży i rur, otwarty wierzch beczki ognia). Zrzuty kontrolne: 533 pliki, 38 modeli, wszystkie aktualne.\n\n';
md += '## Tabela raportu (Część 4) — modele bieżące\n\nUwaga: opisy w kolumnach tabeli pochodzą z audytu Części 2 (stan przed pracami Części 5); aktualne statystyki i nazwy materiałów są w `models/biblioteka.json` i `audit/glb-*.json`. Dziennik zmian: `AUDYT-WIZUALNY.md` §8.\n\n';
md += '| Model | Geometria | Normalne i prześwity | Materiały | Ogólna ocena | Status |\n|---|---|---|---|---|---|\n';
for (const r of rows.filter(x => !x.isOld)) {
  const o = r.oc;
  md += '| `' + r.m.id + '` | ' + o.geo.replace(/\|/g, '/') + ' | ' + o.norm + ' | ' + o.mat + ' | ' + o.e + ' | **' + SL[o.st] + '** |\n';
}
md += '\n## Modele wymagające poprawek — problemy, przyczyna, naprawa, priorytet, zakres\n\n';
const dRows = rows.filter(r => r.oc.st === 'D').sort((a, b) => a.oc.prio - b.oc.prio);
md += '| Prio | Model | Wykryte problemy | Przyczyna | Proponowana naprawa | Przewidywany zakres prac |\n|---:|---|---|---|---|---|\n';
for (const r of dRows) {
  const o = r.oc;
  md += '| ' + o.prio + ' | `' + r.m.id + '` | ' + o.prob + ' | ' + o.przyczyna + ' | ' + o.naprawa + ' | ' + o.zakres + ' |\n';
}
md += '\n**G1 (globalny, priorytet 0) — ✅ ZROBIONE 2026-12-20:** nazwy materiałów w GLB dla wszystkich modeli bieżących poza `telewizor` (AV2 ma własne nazwy). Nazwy nadaje `nazwijMaterialy()` w `katalog.html` (słowniki M/TEXMAT/M2–M7 + nazwy zastępcze dla materiałów tworzonych w builderach); modele wyeksportowane ponownie (`tools/export-glb.mjs`). `audit/glb-*.json`: `bez_nazwy: 0`.\n\n';
md += '## Kolejność poprawek (proponowana — do zatwierdzenia)\n\n';
md += '0. **G1** — nazwy materiałów w GLB (37 modeli).\n';
for (const r of dRows) md += r.oc.prio + '. **`' + r.m.id + '`** — ' + r.oc.naprawa + '.\n';
md += '\nKolejność wg priorytetów z Części 6: najpierw widoczność/normalne (`auto` — zwroty naprawione, zostają koła/UV/światła; `plonaca-beczka` — płomienie), potem z-fighting (`czolg`), potem otwarte bryły i szczeliny (`beczka`, `pralka`, `skrzynia`, `transformator`), potem wydajność (`stanowisko-komputer`, `czolg`), na końcu drobne osadzenia elementów.\n';
md += '\n## Modele, których nie trzeba poprawiać (' + cnt.Z + ')\n\n';
md += rows.filter(r => r.oc.st === 'Z').map(r => '`' + r.m.id + '`').join(', ') + '.\n';
md += 'Pozostałe 12 modeli to archiwalne `stare-wersje` (nie poprawiamy).\n\n';
md += '## Modele archiwalne (12) — nie poprawiamy\n\n';
md += '| Model | Siatki | Trójkąty | Otwarte kraw. | Uwaga |\n|---|---:|---:|---:|---|\n';
for (const r of rows.filter(x => x.isOld)) {
  const n = num(r);
  md += '| `' + r.m.id + '` | ' + n.mesh + ' | ' + n.tri + ' | ' + n.open + ' | ' + OLD_NOTE + ' |\n';
}
md += '\n## Funkcje interaktywne urządzeń (Część 13 pkt 7 — do zatwierdzenia)\n\n';
md += '| Model | Stan w grze | Funkcje do testowania w laboratorium | Stan w labie |\n|---|---|---|---|\n';
const INTER = {
  telewizor: ['— (gra v2 nie ma TV AV-2)', 'zasilanie, 3 kanały, jasność, reakcja ekranu, poświata', '✅ działa'],
  komputer: ['zaplanowane (interakcje: zasilanie, złom-os, pendrive)', 'zasilanie, ZŁOM OS (ekran, okna, zakładki), podłączanie/odłączanie pendrive, komunikaty', '✅ działa (lab: ZŁOM OS 3.1, zakładki, pendrive)'],
  terminal: ['zaplanowane (zasilanie, złom-os)', 'zasilanie, ZŁOM OS, reakcja ekranu', '✅ działa (lab: zasilanie, ekrany MENU/SKAN/LOG)'],
  'stanowisko-komputer': ['— (nie podłączone)', 'jak komputer + hub USB', '✅ działa (lab: ZŁOM OS 4.2, zakładki, pendrive/hub)'],
  prasa: ['zaplanowane (cykl-pracy, predkosc)', 'start/stop, pełny cykl, prędkość, ruch tłoka/prowadnic, kolizje ruchomych części', '✅ działa (lab: start/stop, prędkość, tłok prasa_tlok, ekran)'],
  skrzynia: ['—', 'otwieranie wieka, podgląd wnętrza', '✅ działa (lab: wieko skrzynia_wieko, wnętrze)'],
  dron: ['zaplanowane (smigla)', 'obrót śmigieł', '⬜ planowane'],
  'ramie-kop3r': ['zaplanowane (ruch-ramienia)', 'ruch ramienia i szczypiec', '⬜ planowane'],
  'plonaca-beczka': ['animacje (lab: ogien)', 'języki ognia, iskry, drgające światło, prędkość', '✅ działa (lab: ogień WŁ/WY, animacja WŁ/WY, prędkość 30–200%; animacja demonstracyjna)'],
  pendrive: ['— (waluta)', 'rozpadanie się na cząstki; podpięcie w komputerze', '✅ działa (lab: rozpad na cząstki Ƶ; podpięcie w komputerze)'],
  pralka: ['—', 'otwieranie drzwi/szuflady (opcjonalnie — do decyzji)', '⬜ propozycja'],
  lodowka: ['—', 'otwieranie drzwi (opcjonalnie — do decyzji)', '⬜ propozycja'],
  kuchenka: ['—', 'otwieranie drzwiczek piekarnika (opcjonalnie — do decyzji)', '⬜ propozycja'],
  auto: ['—', 'koła/kierownica (opcjonalnie)', '⬜ propozycja'],
  czolg: ['—', 'obrót wieży/koła (opcjonalnie)', '⬜ propozycja'],
};
for (const r of rows.filter(x => !x.isOld)) {
  const it = INTER[r.m.id];
  const z = !it ? 'brak — konstrukcja nie wymaga' : it[2];
  if (!it) { md += '| `' + r.m.id + '` | — | brak (przedmiot nie wymaga interakcji) | — |\n'; continue; }
  md += '| `' + r.m.id + '` | ' + it[0] + ' | ' + it[1] + ' | ' + z + ' |\n';
}
md += '\nModeli bez żadnych interakcji (bo konstrukcja nie wymaga): kontenery ×4, reaktor, wieża, blok-wiezy, beczka, złom, odłamek, transformator.\n\n';
md += '\n## Uwagi końcowe do audytu (ograniczenia)\n\n';
md += '- Przecięcia parzyste (C) występują w każdym modelu złożonym z wielu stykających się brył (od 1 do 548 par) — to normalne dla modeli składanych; jako błąd zgłaszam tylko zdublowane trójkąty (z-fighting: `czolg`).\n';
md += '- „Grupy luźne” to elementy w odległości > 6 mm od grupy dotykającej podłoża (dokładny pomiar wierzchołek–siatka). Mogą to być świadome odstępy (etykiety 2-tri, płomienie) lub błędy (kule drona, korpus skrzyni). W tabelach wymieniam je z opisem.\n';
md += '- depthWrite/transparent w Three.js r128: GLB nie przechowuje depthWrite; do sprawdzenia w laboratorium przy testach L.\n';
md += '- Pełna weryfikacja wizualna „każdy widok każdego modelu” nie została wykonana dla wszystkich 533 zrzutów — przejrzane zostały `front-45` wszystkich modeli i wybrane widoki dodatkowe. Pozostałe widoki są dostępne w galeriach; przy poprawkach każdy model będzie oglądany w pełnym zestawie.\n';

man.aktualizacja = new Date().toISOString().slice(0, 10);
writeFileSync(ROOT + 'models/biblioteka.json', JSON.stringify(man, null, 1));
writeFileSync(ROOT + 'AUDYT-CZESC2.md', md);
console.log('AUDYT-CZESC2.md zapisany; statusy:', cnt);
