/* Registre des crédits et licences : écrit CREDITS.md et data/credits.json à partir de src/data-crewed.js (maquettes),
   de data/*.json (images et données réelles) et de la liste fixe ci-dessous (polices, bibliothèques, outils). Ne pas modifier CREDITS.md à la main :
   node tools/credits.js. data/credits.json est lu par le workflow « Liens et licences » (socle/data/check_links.py). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const ctx = { OBS_LANG:'fr' }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', 'data-crewed.js'), 'utf8') + ';this.M = MISSIONS;', ctx);
const CC = { 'CC BY 4.0':'https://creativecommons.org/licenses/by/4.0/' };
/* opérations faites sur chaque maquette (outils de tools/models/) */
const OPS = {
  vostok:'redressée (rot.mjs x −90), coupée en deux modules d\'après la hauteur de chaque face (cut.js)',
  soyuz:'extraite de la maquette Apollo-Soyouz et coupée en trois modules d\'après la hauteur de chaque face (cut.js), retournée (rot.mjs x 180) ; isolant thermique repeint en gris au lieu du vert de la maquette d\'origine, couleur approchée (paint_islands.mjs, règles dans peinture.json)',
  mercury:'tour de sauvetage et lanceur écartés, bloc de rétrofusées séparé d\'après la hauteur (cut.js), simplifiée ; peinte pour ce site, la maquette d\'origine étant sans couleurs : couleurs approchées, choisies d\'après les photos (paint_islands.mjs, règles dans peinture.json)',
  gemini:'capsule et adaptateur séparés d\'après la hauteur (cut.js)',
  apollo:'vaisseau extrait de la maquette Apollo-Soyouz (cut.js), module lunaire coupé en deux étages (cut.js), les deux réunis côte à côte à la même échelle (merge2.mjs), simplifiée',
  shuttle:'orbiteur seul, tiré de la maquette préparée pour le site Lanceurs (réservoir et propulseurs retirés, dropnodes.mjs) ; couleurs retouchées, approchées (paint.mjs), ventre et nez en tuiles noires, fenêtres du poste de pilotage en noir (paint_islands.mjs, règles dans peinture.json)',
  dragon:'capsule et coffre séparés d\'après la hauteur (cut.js)',
  starliner:'capsule et module de service séparés d\'après la hauteur (cut.js), simplifiée',
  orion:'capsule et module de service séparés d\'après la hauteur (cut.js)',
  iss:'détails retirés (rampes, connecteurs, autocollants, charges utiles externes : dropnodes.mjs), normales retirées (strip.mjs), nœuds regroupés en 45 éléments datés, simplifiée',
  mir:'d\'un seul tenant ; peinte pour ce site, la maquette d\'origine étant sans couleurs : couleurs approchées, choisies d\'après les photos (paint_islands.mjs, règles dans peinture.json)', tiangong:'simplifiée ; peinte pour ce site, la maquette d\'origine étant sans couleurs : couleurs approchées, choisies d\'après les photos (paint_islands.mjs, règles dans peinture.json)'
};
const items = [];
for (const m of ctx.M) if (m.file) {
  const nasa = /NASA 3D Resources/.test(m.model.src), sk = /Sketchfab/.test(m.model.src);
  items.push({ kind:'maquette 3D', file:m.file, title:m.model.src, source:m.model.u, page:m.model.u, license:m.model.license, license_url:CC[m.model.license.replace(/ ;.*$/, '')] || null,
    credit:m.id === 'apollo' ? 'uperesito, Sketchfab ; NASA, NASA 3D Resources (GitHub)' : nasa ? 'NASA, NASA 3D Resources (GitHub)' : m.model.src.replace(/^« [^»]+ », /, '').replace(/ \(Sketchfab\)$/, '') + ', Sketchfab', fetched:'2026-11-30',
    transform:(sk ? 'téléchargée par l\'API de Sketchfab (sonde du site Lanceurs, fetch_sketchfab.py)' : 'téléchargée depuis le dépôt nasa/NASA-3D-Resources') + ', ' + (OPS[m.id] || '') +
      ' ; transformations figées, couleurs de base assombries pour l\'éclairage du site, textures réduites (JPEG, 256 ou 512 px), géométrie quantifiée (prep.mjs) ; ' + (m.model.note || ''), status:'ok' });
}
if (ctx.M.some(m => m.id === 'apollo')) items.push({ kind:'maquette 3D', file:'models/apollo.glb (module lunaire)', title:'« Apollo Lunar Module », NASA 3D Resources', source:'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Apollo%20Lunar%20Module', page:'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Apollo%20Lunar%20Module', license:'libre de droits (NASA)', license_url:null, credit:'NASA, NASA 3D Resources (GitHub)', fetched:'2026-11-30', transform:'réunie au vaisseau d\'Apollo-Soyouz (merge2.mjs)', status:'ok' });
/* images et données réelles : data/<nom>.json (licence relevée au téléchargement) */
for (const f of fs.readdirSync(path.join(ROOT, 'data')).filter(f => /^tex-.*\.json$/.test(f)).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'));
  items.push({ kind:'image', file:'data/' + f.replace(/\.json$/, '.jpg'), title:d.title, source:d.href, page:d.page, license:d.license_fr || d.license, license_url:d.license_url, credit:d.credit_line || d.credit, fetched:d.fetched, transform:/moon/.test(f) ? 'copiée de SolarExplorers (data/tex-moon.jpg), 2048 × 1024 px ; Lune au fond de la vue 3D d\'Apollo et d\'Orion' : 'copiée d\'EarthObservers (data/tex-earth.jpg), 2048 × 1024 px ; fond de la carte « Position » et Terre au fond de la vue 3D', status:d.status || 'ok' });
}
items.push({ kind:'donnée', file:'data/tle.json', title:'Éléments orbitaux GP (TLE) de l\'ISS et de Tianhe', source:'https://celestrak.org/NORAD/elements/', page:'https://celestrak.org/usage-policy.php', license:'diffusion libre, sans licence écrite', license_url:'https://celestrak.org/usage-policy.php', credit:'CelesTrak', fetched:'chaque jour', transform:'téléchargés chaque jour (tools/data/fetch_tle.py) ; la position est calculée dans le navigateur (satellite.js)', status:'ok' });
/* portraits de la page « Astronautes » : data/astronautes.json, écrit par tools/data/fetch_portraits.py (licence lue sur Wikimedia Commons) */
const AP = path.join(ROOT, 'data', 'astronautes.json');
if (fs.existsSync(AP)) {
  const A = JSON.parse(fs.readFileSync(AP, 'utf8'));
  for (const [id, P] of Object.entries(A.items).sort()) if (P.status === 'ok')
    items.push({ kind:'portrait', file:P.file, title:P.title, source:P.page, page:P.page, license:P.license, license_url:P.license_url, credit:P.credit, fetched:A.fetched,
      transform:'vignette de 240 px de large (JPEG), recadrée à l\'affichage (object-fit) ; auteur et licence écrits sous la photo, page « Astronautes »' + (P.restrictions ? ' ; restrictions signalées par Commons : ' + P.restrictions : ''), status:'ok' });
}
const fixed = [
  ['police', 'Google Fonts', 'Archivo ; IBM Plex Mono', 'https://fonts.google.com/', 'SIL Open Font License 1.1', 'https://openfontlicense.org/', 'Omnibus-Type (Archivo) ; IBM (Plex)', 'aucune (chargées depuis Google Fonts)'],
  ['schéma', 'socle/page/viewer.js', 'Ciel étoilé du fond de la vue 3D', null, 'créé pour ce site', null, 'Rolgim', 'étoiles décoratives placées au hasard (pas un catalogue d\'étoiles) ; halo de l\'atmosphère calculé'],
  ['schéma', 'src/views.js (SVG)', 'Schémas Terre-Lune des vols, frise et carrés des volumes', null, 'créés pour ce site', null, 'Vols habités', 'schémas de principe, pas à l\'échelle (signalé sous chaque figure)'],
  ['code', 'src/, build.js, tools/', 'Code du site (Vols habités)', 'https://github.com/Rolgim/CrewedSpaceflight', 'Apache-2.0 (code seulement : les maquettes gardent leur licence)', 'https://github.com/Rolgim/CrewedSpaceflight/blob/main/LICENSE', 'Rolgim', '—'],
  ['code', 'socle/', 'Socle commun de la série (copie de Rolgim/rolgim.github.io)', 'https://github.com/Rolgim/rolgim.github.io', 'Apache-2.0 (code du même auteur)', 'https://github.com/Rolgim/rolgim.github.io', 'Rolgim', 'copié tel quel (socle/sync.js)'],
  ['code', 'three.js r128 (cdnjs)', 'rendu 3D dans le navigateur', 'https://github.com/mrdoob/three.js/blob/r128/LICENSE', 'MIT', 'https://github.com/mrdoob/three.js/blob/r128/LICENSE', null, 'servi aux visiteurs tel quel'],
  ['code', 'GLTFLoader.js (three@0.128.0, jsDelivr)', 'lecture des maquettes glTF', 'https://github.com/mrdoob/three.js/blob/r128/LICENSE', 'MIT', 'https://github.com/mrdoob/three.js/blob/r128/LICENSE', null, 'servi aux visiteurs tel quel'],
  ['code', 'satellite.js 5.0.0 (jsDelivr)', 'calcul de la position (SGP4) dans le navigateur', 'https://github.com/shashwatak/satellite-js/blob/develop/LICENSE', 'MIT', 'https://github.com/shashwatak/satellite-js/blob/develop/LICENSE', null, 'servi aux visiteurs tel quel'],
  ['code', '@gltf-transform/core, extensions, functions 4.5.1', 'préparation des maquettes', 'https://github.com/donmccurdy/glTF-Transform/blob/main/LICENSE.md', 'MIT', 'https://github.com/donmccurdy/glTF-Transform/blob/main/LICENSE.md', null, 'outil de préparation, pas distribué avec le site'],
  ['code', 'meshoptimizer', 'simplification des maquettes', 'https://github.com/zeux/meshoptimizer/blob/master/LICENSE.md', 'MIT', 'https://github.com/zeux/meshoptimizer/blob/master/LICENSE.md', null, 'outil de préparation, pas distribué avec le site'],
  ['code', 'sharp', 'réduction des textures', 'https://github.com/lovell/sharp/blob/main/LICENSE', 'Apache-2.0', 'https://github.com/lovell/sharp/blob/main/LICENSE', null, 'outil de préparation, pas distribué avec le site'],
  ['code', 'Playwright', 'tests et captures (tools/smoke.js, tools/a11y.js)', 'https://github.com/microsoft/playwright/blob/main/LICENSE', 'Apache-2.0', 'https://github.com/microsoft/playwright/blob/main/LICENSE', null, 'outil de test, pas distribué avec le site'],
  ['code', 'axe-core', 'audit d\'accessibilité (tools/a11y.js)', 'https://github.com/dequelabs/axe-core/blob/develop/LICENSE', 'MPL-2.0', 'https://github.com/dequelabs/axe-core/blob/develop/LICENSE', null, 'outil de test, pas distribué avec le site']
];
for (const [kind, file, title, source, license, license_url, credit, transform] of fixed) items.push({ kind, file, title, source, page:source, license, license_url, credit, fetched:null, transform, status:'ok' });
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'data', 'credits.json'), JSON.stringify({ generated:today, items }, null, 1) + '\n');
const cell = s => String(s == null ? '—' : s).replace(/\|/g, '\\|');
const groups = [['maquette 3D', 'Maquettes 3D'], ['image', 'Images'], ['portrait', 'Portraits (page Astronautes)'], ['donnée', 'Données'], ['schéma', 'Schémas'], ['police', 'Polices'], ['code', 'Code']];
let md = '# Crédits et licences\n\nRegistre de tout ce que le site affiche et qui ne vient pas de lui : maquettes 3D, images de la Terre et de la Lune, portraits, éléments orbitaux, polices et bibliothèques.\n' +
  'Il est **généré** par `tools/credits.js` à partir de `src/data-crewed.js` et de `data/*.json` : ne pas le modifier à la main. La provenance et la licence de chaque maquette sont aussi écrites sous la vue 3D, sur le site.\n\n' +
  'Généré le ' + today + '. Licences des maquettes relevées dans la réponse de l\'API de Sketchfab au téléchargement, puis sur la page de chaque modèle ; maquettes de NASA 3D Resources : libres de droits (règles d\'usage des médias de la NASA). Le site est non commercial.\n\n' +
  'Les valeurs chiffrées des fiches ne sont pas des médias : chacune cite sa source dans la fiche (lien à côté de la valeur). Les portraits de la page « Astronautes » viennent de Wikimedia Commons, sous licence libre seulement (domaine public, CC0, CC BY, CC BY-SA) : la licence est lue dans l\'API de Commons au téléchargement (tools/data/fetch_portraits.py) puis relue sur la page de chaque fichier ; sans portrait libre, la page affiche les initiales.\n';
for (const [k, t] of groups) { const g = items.filter(i => i.kind === k); if (!g.length) continue;
  md += '\n## ' + t + ' (' + g.length + ')\n\n| Fichier | Titre | Crédit | Licence | Statut | Source | Transformations |\n|---|---|---|---|---|---|---|\n' +
    g.map(i => '| `' + cell(i.file) + '` | ' + cell(i.title) + ' | ' + cell(i.credit) + ' | ' + (i.license_url ? '[' + cell(i.license) + '](' + i.license_url + ')' : cell(i.license)) + ' | ' + i.status + ' | ' + (i.source ? '[page](' + i.source + ')' : '—') + ' | ' + cell(i.transform) + ' |').join('\n') + '\n'; }
fs.writeFileSync(path.join(ROOT, 'CREDITS.md'), md);
console.log('CREDITS.md, data/credits.json : ' + items.length + ' entrées');
