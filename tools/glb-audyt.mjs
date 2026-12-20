// Aktualizuje audit/glb-<id>.json (D – materiały i tekstury z pliku GLB) dla wskazanych modeli.
// Użycie: bun tools/glb-audyt.mjs [id ...]   (bez argumentów = wszystkie modele z manifestu)
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..') + '/';
const man = JSON.parse(readFileSync(ROOT + 'models/biblioteka.json', 'utf8'));
const ids = process.argv.slice(2);
for (const m of man.modele) {
  if (ids.length && !ids.includes(m.id)) continue;
  if (m.id === 'telewizor' && ids.length === 0) continue;
  if (!existsSync(ROOT + m.glb)) continue;
  const b = readFileSync(ROOT + m.glb);
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const jl = dv.getUint32(12, true);
  const j = JSON.parse(new TextDecoder().decode(b.subarray(20, 20 + jl)));
  const mats = j.materials || [];
  const texMats = (j.textures || []).length;
  const exts = (x) => x && x.extensions ? x.extensions : {};
  const out = {
    materialy: mats.length,
    bez_nazwy: mats.filter(x => !x.name).length,
    blend: mats.filter(x => x.alphaMode === 'BLEND').length,
    mask: mats.filter(x => x.alphaMode === 'MASK').length,
    doubleSided: mats.filter(x => x.doubleSided).length,
    unlit: mats.filter(x => exts(x).KHR_materials_unlit).length,
    alpha_polprzezroczyste_opaque: 0,
    tekstury_zewn: (j.images || []).filter(x => x.uri).length,
    atlas_bez_tekstur_material: 0,
    braki_tekstur_materialow: mats.filter(x => !(x.pbrMetallicRoughness && x.pbrMetallicRoughness.baseColorTexture) && !(x.pbrMetallicRoughness && x.pbrMetallicRoughness.metallicRoughnessTexture)).length,
    blend_nazwy: mats.filter(x => x.alphaMode === 'BLEND').map(x => x.name || '?'),
    tekstury_w_glb: (j.images || []).length,
    nazwy_materialow: mats.map(x => x.name || '?'),
  };
  writeFileSync(ROOT + 'audit/glb-' + m.id + '.json', JSON.stringify(out, null, 1));
  console.log(m.id, 'mat', out.materialy, 'bezNazwy', out.bez_nazwy, 'bezTex', out.braki_tekstur_materialow, 'unlit', out.unlit, 'blend', out.blend, 'img', out.tekstury_w_glb);
}
