import { readFileSync, writeFileSync } from 'fs';
const MAN = 'models/biblioteka.json';
const man = JSON.parse(readFileSync(MAN, 'utf8'));
const nowe = [
  ['opona', 'Opona złomowa', 'przedmioty', 'Stara opona z bieżnikiem, felgą, piastą i 5 otworami na śruby. Średnica ok. 0,6 m. Model z mapy świata (Blender).', 2],
  ['stos-opon', 'Stos opon', 'przedmioty', 'Stos 4 starych opon jedna na drugiej, lekko przesuniętych. Model z mapy świata (Blender).', 1.5],
  ['paleta', 'Paleta drewniana', 'przedmioty', 'Drewniana paleta 1,2 × 0,8 m: 5 desek górnych, 3 klocki, 3 deski dolne. Model z mapy świata (Blender).', 1.5],
  ['lampa', 'Maszt oświetleniowy', 'maszyny', 'Słup oświetleniowy 6 m: betonowa stopa, maszt, ramię, oprawa z jasnym panelem. Model z mapy świata (Blender).', 1],
  ['slupek', 'Słupek ochronny', 'przedmioty', 'Żółty słupek ochronny 0,9 m z czarnym pasem i stalową nasadką. Model z mapy świata (Blender).', 2],
  ['bariera', 'Bariera betonowa', 'przedmioty', 'Bariera betonowa 1,8 m (profil jersey). Model z mapy świata (Blender).', 1.5],
  ['szpula', 'Szpula kablowa', 'przedmioty', 'Drewniana szpula kablowa: dwie tarcze i rdzeń, ok. 1,2 m średnicy. Model z mapy świata (Blender).', 1.5],
  ['krzak', 'Uschnięty krzak', 'przedmioty', 'Uschnięty krzak: pień i 5 gałęzi. Model z mapy świata (Blender).', 2],
  ['halda', 'Hałda złomu', 'przedmioty', 'Nieregularna hałda złomu (stożek z 7–11 boków). Model z mapy świata (Blender).', 1],
  ['plot-stary', 'Stare ogrodzenie', 'przedmioty', 'Odcinek starego ogrodzenia 4 m: 3 słupki i 2 szczeble. Model z mapy świata (Blender).', 1.5],
];
for (const [id, nazwa, kategoria, opis, skala] of nowe) {
  if (man.modele.some((m) => m.id === id)) continue;
  man.modele.push({
    id, nazwa, kategoria, opis,
    glb: 'models/' + id + '-v1.glb', wersja: 'v1', zapasowy: null,
    mini: 'models/mini/' + id + '-v1.png', skalaPodgladu: skala,
    status: 'oczekuje', wPracach: false, wnetrze: false,
    interakcje: [], animacje: [],
  });
}
writeFileSync(MAN, JSON.stringify(man, null, 1));
console.log('modele:', man.modele.length);
