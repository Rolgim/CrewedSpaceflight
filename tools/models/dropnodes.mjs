/* Retire d'une maquette les nœuds dont le nom correspond à un motif (avec leurs enfants), puis élague.
   Usage (depuis socle/models, où sont installés les outils) : node ../../tools/models/dropnodes.mjs <source.glb> <sortie.glb> '<motif>'
   Ex. ISS : '[._]Details|Handrail|Decal|Sticker|_Straps|SVSTargets|DockingTargets|_Petals|_Connectors' puis '^Payload_|^STP-H|BARTOLOMEO|^POA_on'. */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune } from '@gltf-transform/functions';
const [src, dst, re] = process.argv.slice(2); const R = new RegExp(re);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS); const doc = await io.read(src); let n = 0;
for (const node of doc.getRoot().listNodes()) if (R.test(node.getName() || '')) { node.listChildren().forEach(c => c.dispose()); node.dispose(); n++; }
await doc.transform(prune()); await io.write(dst, doc); console.log('dropped', n);
