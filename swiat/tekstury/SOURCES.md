# Tekstury świata w `swiat/tekstury/` — źródła i licencje

Wszystkie pliki są udostępnione na licencji **CC0 1.0 Universal** (domena publiczna,
bez obowiązku podania autora). Źródła spisane dla porządku. Pobrano 22.12.2026.
Pliki są wczytywane przez `tekstura_sw(...)` w `swiat/zadanie.py` i pakowane do
`swiat/swiat.blend`.

| Plik | Zasób | Autor / strona | Licencja | Gdzie użyty |
|---|---|---|---|---|
| `deszcz-nalozka.png` | „rain” (`rain_overlay.png`, 1480×960, białe kreski na przezroczystym tle) | OpenGameArt — https://opengameart.org/content/rain-1 | CC0 | `Deszcz` — nakładka na 8 płaszczyznach dookoła mapy, przewijana w dół (klatki 1–44) |
| `kaluza-dyfuzja.jpg` | „Wet Mud Puddles” — Diffuse (1K JPG) | CC0 Materials — https://cc0materials.com/materials/wet-mud-puddles | CC0 | `Kaluza` — kolor kałuży (przyciemniony i schłodzony w węźle Mix) |
| `kaluza-chropowatosc.jpg` | „Wet Mud Puddles” — Roughness (1K JPG) | CC0 Materials — tamże | CC0 | `Kaluza` — chropowatość (czarne = gładka woda) |
| `kaluza-normalna.jpg` | „Wet Mud Puddles” — Normal (GL) (1K JPG) | CC0 Materials — tamże | CC0 | `Kaluza` — wypukłości i fale (Normal Map) |
| `niebo-pochmurne-1k.hdr` | „Overcast Soil” HDRI (1K HDR, 1024×512) | Poly Haven — https://polyhaven.com/a/overcast_soil (Sergej Majboroda) | CC0 | `Niebo` (kopuła) i świat `Swiat` — pochmurne niebo na początku, potem przejście w błękit |
| `portal-piercien.png` | „Particle Pack” — `magic_02.png` (512×512, pierścień z runami, białe na przezroczystym) | Kenney — https://kenney.nl/assets/particle-pack (pobrane z https://opengameart.org/content/particle-pack-80-sprites) | CC0 | `Portal_*_piercien` — zewnętrzny pierścień portalu (kolor pomarańczowy w węźle Mix) |
| `portal-piercien2.png` | „Particle Pack” — `magic_01.png` (512×512, pierścień 5-kątny) | Kenney — tamże | CC0 | `Portal_*_piercien` — drugi wariant pierścienia (co drugi portal) |
| `portal-wir.png` | „Particle Pack” — `light_02.png` (512×512, wirujące światło) | Kenney — tamże | CC0 | `Portal_*_wir` — środek portalu (wir, obracany w klatkach 1–78) |

## Tekstury PBR 1K w `swiat/tekstury/pbr/` (ambientCG, CC0)

Pobrane 22.12.2026 z https://ambientcg.com (pacżki JPG 1K). Użyte w `swiat/zadanie.py`
(`mat_pbr`): materiały budynków, placu i hałd. Katalog = nazwa paczki ambientCG;
pliki `_Color` (sRGB), `_Roughness`, `_Metalness` (gdy jest), `_NormalGL`.

| Katalog | Zasób | Licencja | Materiał w świecie |
|---|---|---|---|
| `Concrete034_1K-JPG` | Concrete 034 (beton) | CC0 | `Beton` (plac, cokoły budynków) |
| `CorrugatedSteel009_1K-JPG` | Corrugated Steel 009 (blacha fałdowana) | CC0 | `Blacha` (ściany punktu obsługi, garażu, magazynu, słupy wiaty) |
| `PaintedPlaster017_1K-JPG` | Painted Plaster 017 (tynk malowany) | CC0 | `Cegla` (ściany warsztatu) |
| `Rust004_1K-JPG` | Rust 004 (rdza) | CC0 | `Halda`, `Halda_rdza` (hałdy złomu) |

Modele śmieci wylatujących z portali (`Smiec_*` w `swiat/zadanie.py`) to modele Poly Haven (CC0, 1k PBR)
z biblioteki: `models/ph-worek-v1.glb`, `ph-puszka-v1.glb`, `ph-kanister-v1.glb`, `ph-puszka-oleju-v1.glb`,
`ph-butla-v1.glb`, `ph-kosz-v1.glb`, `ph-opona-v1.glb`, `ph-felga-1-v1.glb` (źródła w `STAN-PRAC.md`, 22.12.2026).
