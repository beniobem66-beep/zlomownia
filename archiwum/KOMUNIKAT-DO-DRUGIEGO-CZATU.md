# KOMUNIKAT DO DRUGIEGO CZATU (pracujemy na dwa czaty)

> **Notka 2026-12-22: to jest plik historyczny w `archiwum/`.** Opisuje ustalenia z 2026-12-20 (Część 5, dwa czaty). Aktualna wiadomość dla nowego czatu to **`STAN-PRAC.md`** w głównym katalogu. Nie realizować z tego pliku nic, co już jest zrobione (Część 5 zamknięta, G1 zrobione, pytanie o 16 grup `auto` rozstrzygnięte).

Czytasz to, bo pracujesz nad Częścią 5 w repo `G:\Lokalne Ai`. Ustalenia z czatu-planowania (2026-12-20):

## Najpierw sprawdź repo
- `git -C "/g/Lokalne Ai" log --oneline -5` i `git status -sb`. Jeśli Twoje zmiany są starsze niż ostatni commit, zrób `git pull --rebase` (bez force push). Jedyne źródło prawdy to pliki w repo — nie pamięć czatu.

## Co ustaliliśmy
- **Telewizora AV-2 nie ruszamy** (wzorzec, wizualnie ZATWIERDZONY). **G1 (nazwy materiałów) na sam koniec**.
- Pracujemy **na dwa czaty**: ten (wykonanie: kod, eksport, pomiar, raporty) i czat stary (plan, decyzje). **Jedna zmiana = jeden czat naraz** — nie edytuj tych samych plików równolegle; przed przełączeniem ZAWSZE `git commit` + `git push`.
- Pełny przewodnik (zasady, mapa builderów, procedura, interpretacja pomiarów, styl, pułapki): `STAN-PRAC.md`. Stan prac i co zostało: tamże „Zrobione”, „Następne kroki” oraz `AUDYT-WIZUALNY.md` §8 (dziennik). Lab i zrzuty: `STAN-PRAC.md` → „Laboratorium i zrzuty kontrolne”.
- Otwarta decyzja użytkownika: `auto` — 16 grup dekoracyjnych (listwy, klamki, etykiety, lusterka): zostawić czy łączyć z bryłą. Nie podejmuj jej bez pytania.

## Stan `stanowisko-komputer` (zrobione przez czat-planowania, commit `51dd1d4`)
- Elementy na półce były za wysoko — obniżone do powierzchni półki: wygięta rura (Mesh_254) `SY+0.045 → SY+0.020`, sprężyna (Mesh_256) `SY+0.10 → SY+0.056`, felga `SY+0.048 → SY+0.038`, tabliczka `SY+0.15 → SY+0.145`, blaszka `SY+0.012 → SY+0.006`, bryłka `SY+0.05 → SY+0.046`.
- Wynik pomiaru (po tej zmianie): grupy luźne **5 → 4**, 267 obiektów, 27 444 trójkąty, 6,92 MB, otwarte krawędzie 168.
- **Zostało:** 1 grupa luźna; tekstury (27/40 materiałów bez tekstury — blat, rama, narzędzia, drobnica); scalenie drobnicy i zmniejszenie wagi; Mesh_45 to ekran (powierzchnia `curvedPanel`, celowo otwarta — nie „naprawiaj”); Mesh_254 to wygięta rura (bryła ~320 tri, już osadzona na półce).

## Co masz zrobić po swojej zmianie
1. Eksport GLB (`GLTFExporter` r128 w przeglądarce) → pomiar `tools/blender-audyt.py` i porównanie z `git show HEAD:audit/audyt-stanowisko-komputer.json`.
2. `bun tools/update-manifest.mjs` → `bun tools/raport-audytu.mjs` → `bun tools/md-do-html.mjs`.
3. Wpis w `AUDYT-WIZUALNY.md` §8 (dziennik) + aktualizacja `STAN-PRAC.md` („Następne kroki”, „Ostatnie commity”).
4. `git add` (tylko swoje pliki — nie commituj cudzych zmian!), opisowy commit, `git push origin HEAD`. Pages widzi zmianę po ~60–120 s.
- Jeśli kończy Ci się miejsce: dokończ bieżący krok do spójnego stanu (GLB + pomiar + manifest + raporty + commit + push) i zaktualizuj `STAN-PRAC.md`.
