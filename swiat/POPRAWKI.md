# ZŁOMOWNIA — poprawki modeli (notatki z rozmów)

## Auto (`auto-v1`, źródło: `katalog.html` → `buildAutoS`)
Status: zrobione (21.12.2026). Wersja awaryjna starego modelu: `models/auto-v1-zapasowy.glb` (manifest: `zapasowy`).
Co zmieniono (przebudowa `buildAutoS` + nowe tekstury proceduralne `auto*Tex` / materiały `M7_*`):
- lakier: wyblakły, matowy, z mottlingiem, zacieki brudu, odpryski do podkładu i rdzy, przetarcia; maska z osobną teksturą (odbarwienie słońcem, wgniecenie, rdza przy krawędzi); dach z pasami kurzu i odpryskami;
- kabina: skorupa z prawdziwymi otworami, szyby wpuszczone w otwory (lift -5 mm), ramki gumowe, chromowane listwy pod szybami i rynny; ciemne wnętrze widoczne przez szkło; lewa tylna szyba pęknięta (pajęczyna), szyby brudne z odbiciami;
- drzwi: osobne panele z realną szczeliną (~1 cm) i ciemnym tłem `M7_seam`, kończące się linią progu; klamki, wkładki zamka, listwy; wgniecenia (prawy przód, lewy tył), zarysowanie prawego przedniego;
- koła: opona z własną siatką 96×21 i geometrycznym bieżnikiem, felga z 10 prawdziwymi otworami, piasta, 4 śruby; prawe przednie lekko spłaszczone;
- zderzaki: grubszy profil z fazą, gumowe odbojniki, wsporniki, deflektor, tablice `ZŁ 317K` (przód/tył);
- światła: reflektory podwójne w chromowanej ramce z wnęką i dzielnikiem, kierunkowskazy; tylne klastry 3-sekcyjne w ramce; bez świecących płaszczyzn (0 unlit);
- podwozie: ciemna płyta podłogowa (tekstura), progi, podłużnice, sanki, wahacze, belka tylna, zbiornik, wydech (tłumik + rury okrągłe + wieszaki), kolumny MacPhersona, tarcze i zaciski;
- rdzawe nadkola (wszystkie 4), rdzawe listwy na prawej stronie, brak prawego lusterka (zostały stopa i śruby), brak jednej wycieraczki, zgięta antena.

Poprawki robić w źródle (`katalog.html`), potem eksport GLB (`tools/export-glb.mjs auto`) i podmiana w `swiat/zadanie.py` (model `auto-v1`).

Stan kontroli (21.12.2026): GLB 19,86 MB, 34 siatki, 87 803 tri, 34 materiały (0 bez nazwy), 29 obrazów w GLB, 0 unlit; audyt: 0 zdegenerowanych, 0 niespójnych zwrotów, 0 zdublowanych trójkątów, 0 brył z ujemną objętością, otwarte krawędzie 4701 (taśmy szyb, uszczelek, listew, płyty szklane, rynny — celowo otwarte wstęgi), 2 grupy luźne (nadwozie+zawieszenie oraz osobna płaszczyzna lusterka), 69 par przenikań (szyby w uszczelkach, listwy w blasze), UV poza medianą w 12 siatkach (powtarzane tekstury: listwy, chrom, podwozie). Ograniczenie: płyta podłogowa od spodu to uproszczony, ciemny panel — podwozie widać głównie z boku i spodu w widoku kontrolnym.
