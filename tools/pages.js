/* Liste des pages du site, partagée par les tests (smoke.js, i18n-scan.js, a11y.js) : une seule source, lue dans les registres.
   IDS : véhicules (src/data-crewed.js) ; FLIGHTS : vols racontés (src/data-flights.js) ; PAGES = ALL : pages d'ensemble et page de chaque véhicule. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const IDS = [...fs.readFileSync(path.join(ROOT, 'src', 'data-crewed.js'), 'utf8').matchAll(/^    id:'(\w+)'/gm)].map(m => m[1]);
const FLIGHTS = [...fs.readFileSync(path.join(ROOT, 'src', 'data-flights.js'), 'utf8').matchAll(/^    id:'(\w+)'/gm)].map(m => m[1]);
const VIEWS = ['comparer', 'chronologie', 'astronautes', ...FLIGHTS];
const PAGES = [...VIEWS, ...IDS];
module.exports = { ROOT, IDS, INST: [], VIEWS, PAGES, ALL: PAGES };
