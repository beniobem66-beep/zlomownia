// Aktualizuje statystyki i sumy kontrolne (sha256) w models/biblioteka.json na podstawie plików GLB.
// Użycie: bun tools/update-manifest.mjs
import { readFileSync, existsSync } from 'fs';
import { createHash } from 'crypto';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..') + '/';
const MAN = ROOT + 'models/biblioteka.json';
const man = JSON.parse(readFileSync(MAN, 'utf8'));
let changed = 0;

function glbStats(rel) {
  const b = readFileSync(ROOT + rel);
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const jl = dv.getUint32(12, true);
  const j = JSON.parse(new TextDecoder().decode(b.subarray(20, 20 + jl)));
  let tris = 0;
  for (const m of j.meshes || []) for (const p of m.primitives || []) {
    const c = p.indices !== undefined ? j.accessors[p.indices].count : j.accessors[p.attributes.POSITION].count;
    tris += c / 3;
  }
  const mats = [...new Set((j.materials || []).map((m) => m.name).filter(Boolean))];
  return {
    siatek: (j.meshes || []).length,
    trojkatow: Math.round(tris),
    materialow: mats.length,
    tekstur: (j.images || []).length,
    zewnetrzneTekstury: (j.images || []).filter((i) => i.uri).length,
    bajtow: b.byteLength,
    materialy: mats,
    sha256: createHash('sha256').update(b).digest('hex'),
  };
}

for (const m of man.modele) {
  if (!existsSync(ROOT + m.glb)) { console.error('BRAK GLB:', m.id, m.glb); continue; }
  const s = glbStats(m.glb);
  const old = m.statystyki || {};
  if (old.sha256 !== s.sha256 || old.bajtow !== s.bajtow || old.trojkatow !== s.trojkatow || old.siatek !== s.siatek || old.materialow !== s.materialow || old.tekstur !== s.tekstur) changed++;
  m.statystyki = s;
  // zgodność zrzutów: jeżeli zrzuty były zrobione dla innej sumy kontrolnej -> nieaktualne
  if (m.zrzuty && m.zrzuty.sha256 && m.zrzuty.sha256 !== s.sha256) m.zrzuty.aktualne = false;
}
man.aktualizacja = new Date().toISOString().slice(0, 10);
await Bun.write(MAN, JSON.stringify(man, null, 1));
console.log('modele:', man.modele.length, '| zmienione statystyki:', changed);
