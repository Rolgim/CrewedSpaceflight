/* Réunit deux maquettes dans une seule scène : la seconde est mise à l'échelle k (rapport des échelles en mètres par unité),
   posée à droite de la première avec un écart, bas alignés. Sert à Apollo (vaisseau + module lunaire).
   Usage (depuis socle/models) : node ../../tools/models/merge2.mjs <a.glb> <b.glb> <sortie.glb> <k> <écart> */
import { NodeIO, getBounds } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, unpartition, prune } from '@gltf-transform/functions';
const [a, b, dst, k, gap] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const A = await io.read(a), B = await io.read(b);
const sa = A.getRoot().listScenes()[0], ba = getBounds(sa), bb = getBounds(B.getRoot().listScenes()[0]);
mergeDocuments(A, B);
const scenes = A.getRoot().listScenes(), s2 = scenes[1];
const K = +k, wrap = A.createNode('second').setScale([K, K, K]);
const dx = ba.max[0] + +gap - bb.min[0] * K, dy = ba.min[1] - bb.min[1] * K, dz = (ba.min[2] + ba.max[2]) / 2 - (bb.min[2] + bb.max[2]) / 2 * K;
wrap.setTranslation([dx, dy, dz]);
s2.listChildren().forEach(n => { s2.removeChild(n); wrap.addChild(n); }); sa.addChild(wrap); s2.dispose();
await A.transform(unpartition(), prune()); await io.write(dst, A); console.log('ok', getBounds(sa));
