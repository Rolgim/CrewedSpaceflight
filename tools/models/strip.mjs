/* Allège une maquette très détaillée avant prep.mjs : retire les normales (la vue 3D ombre alors les faces à plat), les cartes de relief,
   et les coordonnées de texture des matériaux sans image ; les sommets peuvent ensuite être soudés et simplifiés (ISS : 34 Mo -> 4 Mo).
   Usage (depuis socle/models) : node ../../tools/models/strip.mjs <source.glb> <sortie.glb> */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune } from '@gltf-transform/functions';
const [src, dst] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS); const doc = await io.read(src); let a = 0, b = 0;
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
  if (p.getAttribute('NORMAL')) { p.setAttribute('NORMAL', null); a++; }
  const mat = p.getMaterial(); if (!mat) continue; mat.setNormalTexture(null);
  if (!mat.getBaseColorTexture() && p.getAttribute('TEXCOORD_0')) { mat.setMetallicRoughnessTexture(null).setOcclusionTexture(null).setEmissiveTexture(null); p.setAttribute('TEXCOORD_0', null); b++; }
  for (const s of p.listSemantics()) if (/^(TEXCOORD_[1-9]|COLOR_|TANGENT)/.test(s)) p.setAttribute(s, null);
}
await doc.transform(prune()); await io.write(dst, doc); console.log('normals', a, 'uv', b);
