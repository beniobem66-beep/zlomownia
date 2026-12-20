# STAN PRAC — ZŁOMOWNIA — krótki przekaźnik dla nowego czatu (2026-12-20)

Repo: `G:\Lokalne Ai` (GitHub Pages: https://beniobem66-beep.github.io/zlomownia/). Trwa **Część 5 — stały standard realizacji modeli** wg `ZADANIE-AUDYT-LAB.md`.
Zasady: **telewizora nie ruszać**, **G1 (nazwy materiałów) na sam koniec**, po każdej zmianie uzupełniać `AUDYT-WIZUALNY.md` (sekcja 8 — dziennik), potem generować strony HTML i dopiero na końcu zrzuty kontrolne.

## Gdzie patrzeć
- `AUDYT-WIZUALNY.md` — audyt wizualny (dwa statusy, zalecenia, sekcja 8 = dziennik zmian).
- `AUDYT-CZESC2.md` — audyt techniczny A–E; `INWENTARYZACJA.md` — inwentaryzacja.
- `models/biblioteka.json` — manifest 38 modeli (statystyki, sha256, zrzuty).
- `audit/audyt-<id>.json`, `audit/glb-<id>.json` — pomiary.

## Narzędzia
- Eksport GLB: otwórz `http://127.0.0.1:8139/katalog.html?set=nowe` (serwer: prosty Bun serwer statyczny z POST `/__glb/<nazwa>` zapisującym do `models/`), w konsoli: wczytaj `lib/GLTFExporter.js` r128 (unpkg), zbuduj `new THREE.Group()`, wywołaj builder (np. `buildKomputerS(g)`, `buildDronR(g)`, `buildCzolgS(g)`), `ex.parse(g, cb, {binary:true,onlyVisible:false})`, wyślij `fetch('/__glb/plik.glb',{method:'POST',body:buf})`. Uwaga: `ex.parse(input, onDone, options)` — tylko 3 argumenty.
- Pomiar: `"/g/blender/blender.exe" --background --factory-startup --python tools/blender-audyt.py -- models/<plik>.glb audit/audyt-<id>.json`.
- Po eksporcie: `bun tools/update-manifest.mjs`, `bun tools/raport-audytu.mjs`, `bun tools/md-do-html.mjs`.
- Zrzuty kontrolne: `bun tools/lab-save.mjs` (8138) + `models-lab.html` (generowanie zrzutów w przeglądarce) — nie uruchamiane od zmian; zrzuty są nieaktualne.
- Budżet: `"$FREEBUFF_BUN"` to Bun.

## Zrobione (szczegóły w `AUDYT-WIZUALNY.md` §8)
`auto` (zwroty 64→0, opony, światła PBR), `beczka`, `skrzynia`, `transformator`, `dron` (4 diody + tekstury: obrazy 1→4), `zlom`, `pralka`, `ramie-kop3r` (+tekstura TEXMAT.orange), `terminal`, `czolg` (z-fighting 96→0), `wieza` (tabliczka osadzona, grupy 0), `stanowisko-komputer` (elementy półki obniżone, grupy 5→4).

## Następne kroki (kolejność)
1. `stanowisko-komputer`: tekstury (27/40 materiałów bez tekstury: blat, rama, narzędzia, drobnica), scalenie drobnicy (267 siatek, 6,92 MB), 1 pozostała grupa luźna, Mesh_45 = ekran (powierzchnia, OK).
2. `dron`: 3 grupy luźne (`tools/blender-grupy.py` na `models/dron-v1.glb`).
3. `czolg`: luźne ogniwa gąsienic, 604 siatki (scalanie), tekstury (10/14 bez tekstury).
4. `auto`: 16 grup dekoracyjnych (decyzja: zostawić/łączyć).
5. Tekstury i Etapy 3–6 dla reszty wg `AUDYT-WIZUALNY.md` (P1→P3), zrzuty kontrolne, audyt końcowy, **G1 na koniec**.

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
- Cel: doprowadzić bibliotekę ZŁOMOWNIA (26 modeli bieżących + 12 archiwalnych) do standardu **Części 5** (`ZADANIE-AUDYT-LAB.md`): dla każdego modelu Etap 1 analiza+geometria → 2 kontrola geometrii (Blender) → 3 materiały/tekstury → 4 kontrola → 5 eksport GLB+podgląd → 6 audyt końcowy. Pełna specyfikacja Części 1–13 jest w `ZADANIE-AUDYT-LAB.md`.
- **Telewizora AV-2 nie ruszamy** (wzorzec jakości, wizualnie ZATWIERDZONY). **G1** (nadanie nazw materiałom w GLB, 37 modeli) — **na sam koniec**. Jeden model naraz, po każdej zmianie: eksport GLB → pomiar Blendera → manifest → wpis w `AUDYT-WIZUALNY.md` (§8) → `raport-audytu.mjs` → `md-do-html.mjs` → commit + push. Bez force push, bez usuwania plików, bez ruszania `index.html` (gra używa tylko JUNK_DEFS). Three.js r128.
- Ocena musi być oparta na pomiarze (nie deklarować bez sprawdzenia). Naprawy tylko w kodzie źródłowym `katalog.html`. Nie oglądać/nie deklarować wyglądu, jeśli nie było zrzutu.

### 2. Gdzie co jest (mapa)
- `katalog.html` — jedyne źródło geometrii 26 nowych modeli (`SETS.nowe`). Buildery: telewizor `NEW_DEFS.tv.build`, pralka `NEW_DEFS.pralka.build`, lodowka `NEW_DEFS.lodowka.build`, kuchenka `buildKuchenka`, beczka `buildBeczka`, skrzynia `buildSkrzynia`, komputer `buildKomputer(g,false)`, transformator `buildTransformator`, auto `buildAutoS`, czolg `buildCzolgS`, kontenery `makeContainerBuilder(kolor)`, reaktor `buildReaktor`, prasa `buildPrasaR`, wieza `buildWieza`, terminal `buildTerminalR`, plonaca-beczka `buildPlonacaBeczkaS`, dron `buildDronR`, ramie-kop3r `buildArm`, blok-wiezy `buildBlok`, zlom `buildZlomR`, odlamek `buildOdlamekR`, pendrive `buildPendriveS`, stanowisko `buildKomputerS` (+`buildHubS`). Inne zestawy: `junk` (stare), `maszyny` — nie ruszamy.
- `models/<id>-v1.glb` — eksporty; `models/stare/junk-*` — archiwum.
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
- 16 grup dekoracyjnych `auto` — decyzja użytkownika (zostawić/łączyć).
- `plonaca-beczka`: płomienie odłożone przez użytkownika (animacja ognia w labie) — na razie nie ruszać.
- Zrzuty kontrolne robić na polecenie (po zmianach wizualnych); obecnie wszystkie po zmianach są nieaktualne.
- Nie oglądać wyglądu, jeśli nie było zrzutu; nie pisać „wygląda dobrze” bez zrzutu.
- `index.html` gry używa starych definicji JUNK_DEFS — nie zmieniać bez polecenia.
- `files w repo`: `STAN-PRAC.md` (ten plik), `AUDYT-WIZUALNY.md`, `AUDYT-CZESC2.md`, `PLAN.md`, `ZADANIE-AUDYT-LAB.md`.

## Zasady dwóch czatów
- **Nowy czat** = wykonanie (długie tury): kod, eksporty, pomiary, raporty. **Ten stary czat** = plan, decyzje, przegląd — bez edycji modeli.
- Jedna zmiana = jeden czat naraz. Nie edytujcie równolegle tych samych plików (`katalog.html`, `models/`, `AUDYT-WIZUALNY.md`).
- Na starcie: przeczytaj `STAN-PRAC.md` i `AUDYT-WIZUALNY.md` §8. Po zmianie: dopisz do dziennika, zaktualizuj ten plik, `git commit` + `git push`.
- Decyzje użytkownika zapisuj tutaj (krótko), żeby oba czaty widziały to samo.

## Plan małych partii (żeby zmieścić się w kilku czatach)
Zamiast osobnego art-passa dla każdego z 25 modeli — partie zbiorcze, każda to 1 czat z commitem na końcu:
1. Dokończyć 4 modele: `stanowisko-komputer` (tekstury, scalenie, 1 grupa), `dron` (3 grupy), `czolg` (luźne ogniwa, scalanie siatek), `auto` (decyzja o 16 grupach).
2. Jedna partia materiałów: zamienić płaskie `mat(0x...)` na wspólne teksturowane (`rustTex`/`plasticTex`) w builderach P2–P3 (kuchnia, lodówka, komputer, pralka, transformator, terminal, wieża, reaktor, prasa, kontenery, blok, odłamek, pendrive, złom, skrzynia, beczka) — najpierw dopisać brakujące materiały do `TEXMAT`, potem podmiany hurtem.
3. Jedna partia eksportu i pomiaru: skrypt do eksportu wielu modeli w jednej sesji przeglądarki + pętla `blender-audyt.py` + `update-manifest` + `raport-audytu` + `md-do-html`.
4. Zrzuty kontrolne w laboratorium (cała biblioteka, na polecenie) + audyt końcowy + **G1** na koniec.
- Nie każdy model wymaga tyle samo: część (np. kontenery, `zlom`, `pendrive`) to krótka podmiana materiałów. Kluczowe: po każdej partii commit + wpis w dzienniku i w tym pliku.

## Protokół przekazania (gdy kończy się miejsce w czacie)
- Nie trzeba niczego zaczynać od nowa: postęp jest w repo (commity, `models/`, `audit/`, dziennik), nie w pamięci czatu.
- Zanim skończy się miejsce: (1) dokończ bieżący krok do spójnego stanu (GLB + pomiar + manifest + raporty + commit + push), (2) dopisz wpis do `AUDYT-WIZUALNY.md` §8, (3) zaktualizuj w tym pliku „Następne kroki” i „Ostatnie commity”.
- Nowy czat zaczyna od: „Kontynuuj Część 5 w repo G:\Lokalne Ai — przeczytaj STAN-PRAC.md” i od razu wie, co robić.

## Otwarte decyzje (czekają na użytkownika)
- `auto`: 16 grup dekoracyjnych (listwy, klamki, etykiety, lusterka — cienkie płaszczyzny na blasze) — zostawić jako warstwy dekoracyjne czy łączyć z bryłą?

## Ostatnie commity
`6efb88c` (protokół przekazania), `1060d16` (pełny przewodnik), `9d89c78` (instrukcja labu), `dfe1695` (dwa czaty + decyzja), `167bcd3` (STAN-PRAC), `51dd1d4` (stanowisko E1-2), `f4a696a` (dron tekstury), `5bcbbc2` (wieża + dziennik), `9913825` (ramię tekstura), `8a0f7d6` (przycisk Raporty w labie).

Po każdej zmianie modelu aktualizowane są automatycznie: `audit/audyt-<id>.json`, `models/biblioteka.json`, `AUDYT-CZESC2.md`, strony HTML. Ręcznie: `AUDYT-WIZUALNY.md` §8 i — na końcu każdej tury — ten plik („Następne kroki”, „Ostatnie commity”).
