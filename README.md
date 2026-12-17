# Vols habités — Crewed Spaceflight

Site des vaisseaux et stations habités, cinquième site de la famille [Observatoires en orbite](https://rolgim.github.io/Observatories/),
[Explorateurs du Système solaire](https://rolgim.github.io/SolarExplorers/), [Observateurs de la Terre](https://rolgim.github.io/EarthObservers/)
et [Lanceurs](https://rolgim.github.io/Launchers/) : https://rolgim.github.io/CrewedSpaceflight/

Douze véhicules en 3D, module par module (cliquer un module l'identifie, « Éclater » écarte les modules), avec une fiche sourcée :
Vostok, Soyouz, Mir, Mercury, Gemini, Apollo (vaisseau et module lunaire), la navette, Crew Dragon, Starliner, Orion, l'ISS et Tiangong.

- **ISS** : 45 éléments datés et un curseur d'années qui montre l'assemblage depuis 1998 ; onglet « Position » : où elle se trouve
  en ce moment, calculé dans le navigateur (SGP4, satellite.js) à partir des éléments orbitaux de CelesTrak téléchargés chaque jour.
  Même onglet pour Tiangong.
- **Apollo 11 et Artemis II** racontés étape par étape, avec les heures de la source et un schéma Terre-Lune (schéma de principe, signalé).
- **Équipages** : noms, agences et dates seulement, quand la source les cite ; aucune photo dans les fiches des véhicules.
- **Astronautes** : une quarantaine de figures (pionniers, records, astronautes français, équipages des véhicules du site), filtrables par pays
  et triables : vols (liens vers les véhicules), temps passé dans l'espace, « première » ou record, source. Portraits de Wikimedia Commons
  sous licence libre seulement (domaine public, CC0, CC BY, CC BY-SA), auteur et licence sous chaque photo ; sinon, les initiales.
- **Lanceurs** : chaque nom de lanceur présent sur le site Lanceurs devient un lien vers sa page (`socle/page/launchlinks.js`).
- « Comparer » (équipage, dimensions, masse, volume, lanceurs) et « Chronologie » (périodes de service).

Règles communes : tout est sourcé, l'approximatif est signalé (« ≈ »), bilingue (anglais par défaut), WCAG 2.1 AA, site non commercial,
code sous licence Apache 2.0, licence de chaque média vérifiée et tracée ([CREDITS.md](CREDITS.md)).

## Organisation

| Chemin | Rôle |
|---|---|
| `site.json`, `build.js` | réglages du site ; `node build.js` assemble `index.html` avec le socle commun |
| `socle/` | copie du socle commun ([Rolgim/rolgim.github.io](https://github.com/Rolgim/rolgim.github.io), dossier `socle/`) : ne pas modifier ici (`node socle/check.js`) |
| `src/data-crewed.js` | registre des véhicules : fiches, modules (datés pour l'ISS), équipages, sources, maquettes ; textes en deux langues avec `L('fr', 'en')` |
| `src/data-flights.js` | Apollo 11 et Artemis II, étape par étape |
| `src/data-astronauts.js` | page « Astronautes » : une entrée par personne, valeurs tirées de son article de Wikipédia (en anglais) |
| `tools/data/fetch_portraits.py` | portraits (workflow « Portraits ») : licence lue sur Commons, refus de tout ce qui n'est pas libre ; écrit `data/astronautes.json`, `data/astro-*.jpg` et `tools/data/astronautes-verif.md` (valeurs des infobox, à comparer au registre) |
| `src/app.js`, `src/views.js`, `src/position.js` | page d'un véhicule (vue 3D + panneau), pages d'ensemble et vols, position du jour |
| `data/` | `tle.json` (éléments orbitaux, workflow « Données réelles », chaque jour), `tex-earth.jpg` (carte), `credits.json` |
| `models/` | maquettes préparées (voir ci-dessous) |
| `tools/smoke.js`, `tools/a11y.js`, `tools/i18n-scan.js` | tests dans un vrai navigateur (workflow « Tests ») ; `i18n-scan.js` est une copie de celui du socle qui ignore les textes marqués d'une autre langue (`lang=` : noms propres) |
| `tools/credits.js` | écrit `CREDITS.md` et `data/credits.json` |

## Maquettes

Elles viennent de NASA 3D Resources (libres de droits) et de Sketchfab (CC BY 4.0) ; le détail est dans [CREDITS.md](CREDITS.md).
Outils (`tools/models/`, à lancer depuis `socle/models` où sont installés les modules) : `rot.mjs` redresse, `cut.js` coupe face par face d'après la hauteur
(limites entre modules approchées), `prep.mjs` regroupe les nœuds en modules nommés comme les clés `parts` du registre, réduit les textures et quantifie,
`dropnodes.mjs` retire des nœuds par leur nom, `strip.mjs` retire normales et coordonnées inutiles avant simplification, `merge2.mjs` réunit deux maquettes,
`paint.mjs` retouche les couleurs.

Exemples :

```
node tools/models/cut.js vostok_debout.glb vostok_c.glb '[["f >= 0.555","sa"],["true","pa"]]'
node tools/models/prep.mjs vostok_c.glb models/vostok.glb '[["^sa$","sa"],["^pa$","pa"],[".","sa"]]' 512
# ISS (maquette IGOAL de la NASA, 277 Mo) : détails retirés, normales retirées, 45 éléments, simplifiée -> 4 Mo
node tools/models/dropnodes.mjs iss.glb iss_d.glb '[._]Details|Handrail|Decal|Sticker|_Straps|SVSTargets|DockingTargets|_Petals|_Connectors'
node tools/models/dropnodes.mjs iss_d.glb iss_d2.glb '^Payload_|^STP-H|BARTOLOMEO|^POA_on'
node tools/models/strip.mjs iss_d2.glb iss_s.glb
node tools/models/prep.mjs iss_s.glb models/iss.glb "$(cat tools/models/regles_iss.json)" 256 0.1 0.02
```

Les règles de l'ISS associent chaque nœud de premier niveau de la maquette (`Zarya_FGB`, `Node1`, `Truss_P6`, `IROSA…`) à une clé du registre ;
la date de chaque élément est dans `ISS_PARTS` (`src/data-crewed.js`), avec sa source.
