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

## Zasady dwóch czatów
- **Nowy czat** = wykonanie (długie tury): kod, eksporty, pomiary, raporty. **Ten stary czat** = plan, decyzje, przegląd — bez edycji modeli.
- Jedna zmiana = jeden czat naraz. Nie edytujcie równolegle tych samych plików (`katalog.html`, `models/`, `AUDYT-WIZUALNY.md`).
- Na starcie: przeczytaj `STAN-PRAC.md` i `AUDYT-WIZUALNY.md` §8. Po zmianie: dopisz do dziennika, zaktualizuj ten plik, `git commit` + `git push`.
- Decyzje użytkownika zapisuj tutaj (krótko), żeby oba czaty widziały to samo.

## Otwarte decyzje (czekają na użytkownika)
- `auto`: 16 grup dekoracyjnych (listwy, klamki, etykiety, lusterka — cienkie płaszczyzny na blasze) — zostawić jako warstwy dekoracyjne czy łączyć z bryłą?

## Ostatnie commity
`51dd1d4` (stanowisko E1-2), `f4a696a` (dron tekstury), `5bcbbc2` (wieża + dziennik), `9913825` (ramię tekstura), `8a0f7d6` (przycisk Raporty w labie).
