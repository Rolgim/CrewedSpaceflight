/* =================================================================
   REGISTRE DES VÉHICULES HABITÉS — une entrée par véhicule ; tout le site part de ce tableau.
   Textes en deux langues dans le registre même : L('français', 'English').
   Champs :
     id, name, short, year, group     identité ; group : su (URSS puis Russie), us (États-Unis), int (international), cn (Chine)
     kind                             'capsule', 'orbiter' (navette) ou 'station'
     agency, desc                     texte
     first, firstRef, last, lastRef   période de service (AAAA-MM-JJ) : premier et dernier vol habité ; stations : lancement du premier module et rentrée ; last absent : en service
     crew                             équipage nominal (nombre) ; dims : { len, d, mass, vol } en m, m, t, m³ (v, ref, approx)
     launchers                        lanceurs utilisés (texte : les noms présents sur le site Lanceurs deviennent des liens)
     file, bytes, unit                maquette (models/<id>.glb, préparée par tools/models/prep.mjs) ; unit : mètres par unité
     model                            { src, license, u, note } : provenance et licence de la maquette
     view, sun, nadir                 cadrage et éclairage de la vue 3D ; nadir : côté de la maquette tourné vers la Terre (défaut [0, -1, 0])
     backdrop                         fond de la vue 3D (socle/page/viewer.js) : 'moon' pour Apollo (orbite lunaire), survol à 6 545 km pour Orion ; sinon VIEWER_BACKDROP, 'leo' (Terre en orbite basse)
     norad                            n° NORAD : position du jour calculée à partir des éléments orbitaux de CelesTrak (data/tle.json)
     parts                            [{ key, name, desc, facts:[[texte, ref]], date, dateRef }] ; date : arrivée de l'élément (stations)
     sections                         [{ title, rows:[[libellé, valeur, ref]] }]
     crews                            [{ f:vol, d:date, n:'noms (agence)', ref }] : noms, agences et dates seulement, pas de photo
     checked, refs                    date de vérification ; sources { clé:{ t, p, u } }
   Les longueurs de coupe des maquettes et les échelles sont approchées (voir model.note).
================================================================= */
function L(fr, en){ return OBS_LANG === 'en' ? en : fr; }
function WP(page, title){ return { t:title || page.replace(/_/g, ' '), p:L('Wikipédia (en)', 'Wikipedia (en)'), u:'https://en.wikipedia.org/wiki/' + page }; }
var NASA3D = function(name, path){ return { src:'« ' + name + ' », NASA 3D Resources', license:L('libre de droits (NASA)', 'no copyright (NASA)'), u:'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/' + path }; };
var VIEWER_BACKDROP = 'leo';
var MISSIONS = [
  /* ---------------- URSS / Russie ---------------- */
  {
    id:'vostok', name:'Vostok', short:'Vostok', year:'1961', group:'su', kind:'capsule',
    agency:L('OKB-1 (Sergueï Korolev), URSS', 'OKB-1 (Sergei Korolev), USSR'),
    first:'1961-04-12', firstRef:'wp', last:'1963-06-16', lastRef:'wp', crew:1,
    dims:{ len:{ v:4.55, ref:'wp' }, d:{ v:2.43, ref:'wp' }, mass:{ v:4.73, ref:'wp' } },
    launchers:L('Vostok-K, depuis Baïkonour', 'Vostok-K, from Baikonur'),
    file:'models/vostok.glb', bytes:0, unit:0.08,
    model:{ src:'« Vostok 2 », Lamantin (Sketchfab)', license:'CC BY 4.0', u:'https://sketchfab.com/3d-models/vostok-2-accabfa5ed454b1aa30add7620b22c71',
      note:L('Maquette redressée et coupée en deux modules d\'après la hauteur de chaque face, puis allégée pour ce site. Échelle approchée : longueur totale de 4,55 m.', 'Model set upright and cut into two modules from the height of each face, then lightened for this site. Approximate scale: total length 4.55 m.') },
    view:{ az:0.7, el:0.15, dist:2.2 }, sun:[0.6, 0.5, 0.6],
    desc:L('Le premier vaisseau habité : une sphère qui ramène le cosmonaute, posée sur un module d\'équipement. Youri Gagarine y fait le premier vol dans l\'espace le 12 avril 1961, un tour de la Terre. Six vols habités jusqu\'en 1963, dont celui de Valentina Terechkova, première femme dans l\'espace. Le cosmonaute s\'éjectait avant l\'atterrissage et descendait sous son propre parachute.',
      'The first crewed spacecraft: a sphere that brings the cosmonaut home, set on an equipment module. Yuri Gagarin made the first spaceflight in it on 12 April 1961, one orbit of the Earth. Six crewed flights until 1963, including Valentina Tereshkova\'s, the first woman in space. The cosmonaut ejected before landing and came down under his or her own parachute.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Vostok_(spacecraft)') },
    parts:[
      { key:'sa', name:L('Module de descente (sphère)', 'Descent module (sphere)'), desc:L('Sphère qui loge le cosmonaute, son siège éjectable et les vivres, et qui seule revient sur Terre.', 'Sphere holding the cosmonaut, the ejection seat and supplies; the only part that returns to Earth.'),
        facts:[[L('Diamètre : 2,3 m', 'Diameter: 2.3 m'), 'wp'], [L('Masse : 2 460 kg', 'Mass: 2,460 kg'), 'wp']] },
      { key:'pa', name:L('Module d\'équipement', 'Equipment module'), desc:L('Batteries, réservoirs d\'oxygène et d\'azote (la couronne de sphères), et le moteur de freinage qui fait quitter l\'orbite.', 'Batteries, oxygen and nitrogen tanks (the ring of spheres), and the retro engine that brings the craft out of orbit.'),
        facts:[[L('Masse : 2 270 kg', 'Mass: 2,270 kg'), 'wp'], [L('Moteur de freinage S5.4 : 15,83 kN', 'S5.4 retro engine: 15.83 kN'), 'wp']] }
    ],
    sections:[
      { title:L('Vaisseau', 'Spacecraft'), rows:[ [L('Équipage', 'Crew'), '1', 'wp'], [L('Longueur', 'Length'), L('4,55 m', '4.55 m'), 'wp'], [L('Diamètre', 'Diameter'), L('2,43 m', '2.43 m'), 'wp'], [L('Masse', 'Mass'), L('4 730 kg', '4,730 kg'), 'wp'], [L('Autonomie', 'Endurance'), L('10 jours de vivres', '10 days of supplies'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Vols habités', 'Crewed flights'), L('6, du 12 avril 1961 au 16 juin 1963', '6, from 12 April 1961 to 16 June 1963'), 'wp'], [L('Lanceur', 'Launcher'), L('Vostok-K, depuis Baïkonour', 'Vostok-K, from Baikonur'), 'wp'] ]}
    ],
    crews:[]
  },
  {
    id:'soyuz', name:L('Soyouz', 'Soyuz'), short:L('Soyouz', 'Soyuz'), year:'1967', group:'su', kind:'capsule',
    agency:L('OKB-1 puis RKK Energia ; URSS puis Russie', 'OKB-1 then RKK Energia; USSR then Russia'),
    first:'1967-04-23', firstRef:'wp', crew:3,
    dims:{ len:{ v:7.48, ref:'wp' }, d:{ v:2.72, ref:'wp' }, mass:{ v:7.08, ref:'wp' }, vol:{ v:8.5, ref:'wp', approx:true } },
    launchers:L('Soyouz (dont Soyouz-FG et Soyouz-2.1a), depuis Baïkonour', 'Soyuz (including Soyuz-FG and Soyuz-2.1a), from Baikonur'),
    file:'models/soyuz.glb', bytes:0, unit:0.0366,
    model:{ src:'« Apollo-Soyuz Test Project », uperesito (Sketchfab)', license:'CC BY 4.0', u:'https://sketchfab.com/3d-models/apollo-soyuz-test-project-50f7ea48da2a4de98257a6476ca657dc',
      note:L('Soyouz 19 (version 7K-TM de 1975), extrait de la maquette Apollo-Soyouz, coupé en trois modules d\'après la hauteur de chaque face et retourné. Les Soyouz MS d\'aujourd\'hui ont la même architecture. Isolant thermique repeint en gris (vert sur la maquette d\'origine), couleur approchée. Échelle approchée.', 'Soyuz 19 (1975 7K-TM version), taken from the Apollo-Soyuz model, cut into three modules from the height of each face and turned over. Today\'s Soyuz MS have the same layout. Thermal insulation repainted grey (green on the original model), approximate colour. Approximate scale.') },
    view:{ az:0.6, el:0.15, dist:2.2 }, sun:[0.6, 0.5, 0.6],
    desc:L('Le vaisseau le plus utilisé de l\'histoire : plus de 140 vols habités depuis 1967. Trois modules : un module orbital où l\'équipage vit en orbite, une capsule qui seule revient sur Terre, et un module de service avec le moteur et les panneaux solaires. Depuis 2011 et la fin de la navette jusqu\'en 2020, c\'était le seul moyen d\'aller à la Station spatiale internationale.',
      'The most flown spacecraft in history: more than 140 crewed flights since 1967. Three modules: an orbital module where the crew lives in orbit, a capsule that alone returns to Earth, and a service module with the engine and solar panels. From the end of the Shuttle in 2011 until 2020, it was the only way to reach the International Space Station.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Soyuz_(spacecraft)'), ms:WP('Soyuz_MS') },
    parts:[
      { key:'om', name:L('Module orbital', 'Orbital module'), desc:L('Sphère avant, avec le système d\'amarrage : l\'équipage y vit et y travaille en orbite. Elle est larguée avant la rentrée.', 'Forward sphere, with the docking system: the crew lives and works in it in orbit. It is jettisoned before re-entry.'),
        facts:[[L('Volume habitable : 5 m³ (Soyouz MS)', 'Habitable volume: 5 m³ (Soyuz MS)'), 'wp'], [L('Masse : 1 350 kg', 'Mass: 1,350 kg'), 'wp']] },
      { key:'dm', name:L('Capsule de descente', 'Descent module'), desc:L('Où les trois cosmonautes sont assis au décollage et au retour ; un bouclier thermique, des parachutes et des rétrofusées freinent l\'atterrissage, sur la terre ferme.', 'Where the three cosmonauts sit at launch and return; a heat shield, parachutes and retro rockets slow the landing, on solid ground.'),
        facts:[[L('Volume habitable : 3,5 m³', 'Habitable volume: 3.5 m³'), 'wp'], [L('Masse : 2 950 kg', 'Mass: 2,950 kg'), 'wp']] },
      { key:'sm', name:L('Module de service', 'Service module'), desc:L('Moteur principal, réservoirs, panneaux solaires et radiateurs ; brûle dans l\'atmosphère après la séparation.', 'Main engine, tanks, solar panels and radiators; burns up in the atmosphere after separation.'),
        facts:[[L('Masse : 2 900 kg, dont 800 kg d\'ergols', 'Mass: 2,900 kg, including 800 kg of propellant'), 'wp']] }
    ],
    sections:[
      { title:L('Vaisseau (Soyouz MS)', 'Spacecraft (Soyuz MS)'), rows:[ [L('Équipage', 'Crew'), '3', 'wp'], [L('Longueur', 'Length'), L('7,48 m', '7.48 m'), 'wp'], [L('Diamètre', 'Diameter'), L('2,72 m', '2.72 m'), 'wp'], [L('Envergure des panneaux', 'Solar panel span'), L('10,7 m', '10.7 m'), 'wp'], [L('Masse', 'Mass'), L('7 080 kg', '7,080 kg'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Premier vol habité', 'First crewed flight'), L('Soyouz 1, 23 avril 1967', 'Soyuz 1, 23 April 1967'), 'wp'], [L('Version actuelle', 'Current version'), L('Soyouz MS, depuis le 7 juillet 2016', 'Soyuz MS, since 7 July 2016'), 'ms'], [L('Dernier lancement relevé', 'Latest launch noted'), L('Soyouz MS-29, 14 juillet 2026', 'Soyuz MS-29, 14 July 2026'), 'wp'], [L('Lanceurs', 'Launchers'), L('Soyouz-FG (2016-2019), puis Soyouz-2.1a', 'Soyuz-FG (2016-2019), then Soyuz-2.1a'), 'ms'] ]}
    ],
    crews:[]
  },
  {
    id:'mir', name:'Mir', short:'Mir', year:'1986', group:'su', kind:'station',
    agency:L('URSS puis Russie', 'USSR then Russia'),
    first:'1986-02-19', firstRef:'wp', last:'2001-03-23', lastRef:'wp', crew:3,
    dims:{ len:{ v:31, ref:'wp' }, d:{ v:27.5, ref:'wp' }, mass:{ v:129.7, ref:'wp' }, vol:{ v:350, ref:'wp' } },
    launchers:L('Proton-K pour les modules ; Soyouz et navette spatiale pour les équipages', 'Proton-K for the modules; Soyuz and Space Shuttle for the crews'),
    file:'models/mir.glb', bytes:0, unit:0.0185,
    model:Object.assign(NASA3D('Mir', 'Mir'), { note:L('Maquette d\'un seul tenant : les modules n\'y sont pas séparés. Échelle approchée : 31 m d\'envergure. Couleurs approchées, ajoutées pour ce site : la maquette d\'origine n\'en a pas.', 'Single-piece model: the modules are not separate. Approximate scale: 31 m across. Approximate colours, added for this site: the original model has none.') }),
    view:{ az:0.6, el:0.35, dist:2.1 }, sun:[0.6, 0.5, 0.6],
    desc:L('Première station assemblée module par module en orbite, de 1986 à 1996. Occupée pendant 4 592 jours, elle a accueilli 105 visiteurs de 12 pays, dont des astronautes américains arrivés par la navette. Elle est rentrée dans l\'atmosphère au-dessus du Pacifique le 23 mars 2001.',
      'The first station assembled module by module in orbit, from 1986 to 1996. Occupied for 4,592 days, it hosted 105 visitors from 12 countries, including American astronauts who came by Shuttle. It re-entered the atmosphere over the Pacific on 23 March 2001.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Mir') },
    parts:[
      { key:'mir', name:L('Station complète (1996)', 'Complete station (1996)'), desc:L('Module de base (1986), Kvant-1 (1987), Kvant-2 (1989), Kristall (1990), Spektr (1995), module d\'amarrage (1995, par la navette) et Priroda (1996).', 'Core module (1986), Kvant-1 (1987), Kvant-2 (1989), Kristall (1990), Spektr (1995), Docking Module (1995, by Shuttle) and Priroda (1996).'),
        facts:[[L('Module de base lancé le 19 février 1986 (TU)', 'Core module launched on 19 February 1986 (UTC)'), 'wp'], [L('Priroda, dernier module, lancé le 26 avril 1996', 'Priroda, the last module, launched on 26 April 1996'), 'wp']] }
    ],
    sections:[
      { title:L('Station', 'Station'), rows:[ [L('Équipage', 'Crew'), '3', 'wp'], [L('Dimensions', 'Dimensions'), '19 × 31 × 27,5 m', 'wp'], [L('Masse', 'Mass'), L('129 700 kg', '129,700 kg'), 'wp'], [L('Volume pressurisé', 'Pressurised volume'), '350 m³', 'wp'], [L('Orbite', 'Orbit'), L('354 à 374 km, inclinaison 51,6°', '354 to 374 km, inclination 51.6°'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Occupation', 'Occupied'), L('4 592 jours', '4,592 days'), 'wp'], [L('Visiteurs', 'Visitors'), L('105, de 12 pays', '105, from 12 countries'), 'wp'], [L('Rentrée', 'Re-entry'), L('23 mars 2001', '23 March 2001'), 'wp'] ]},
      { title:L('Modules', 'Modules'), rows:[ [L('Module de base', 'Core module'), L('19 février 1986', '19 February 1986'), 'wp'], ['Kvant-1', L('31 mars 1987', '31 March 1987'), 'wp'], ['Kvant-2', L('26 novembre 1989', '26 November 1989'), 'wp'], ['Kristall', L('31 mai 1990', '31 May 1990'), 'wp'], ['Spektr', L('20 mai 1995', '20 May 1995'), 'wp'], [L('Module d\'amarrage', 'Docking Module'), L('15 novembre 1995 (STS-74)', '15 November 1995 (STS-74)'), 'wp'], ['Priroda', L('26 avril 1996', '26 April 1996'), 'wp'] ]}
    ],
    crews:[]
  },
  /* ---------------- États-Unis ---------------- */
  {
    id:'mercury', name:'Mercury', short:'Mercury', year:'1961', group:'us', kind:'capsule',
    agency:L('NASA ; construit par McDonnell', 'NASA; built by McDonnell'),
    first:'1961-05-05', firstRef:'wp', last:'1963-05-15', lastRef:'wp', crew:1,
    dims:{ len:{ v:3.3, ref:'wp' }, d:{ v:1.8, ref:'wp' }, mass:{ v:1.4, ref:'wp', approx:true }, vol:{ v:2.8, ref:'wp' } },
    launchers:L('Mercury-Redstone (vols suborbitaux) et Atlas LV-3B (vols orbitaux)', 'Mercury-Redstone (suborbital flights) and Atlas LV-3B (orbital flights)'),
    file:'models/mercury.glb', bytes:0, unit:0.316,
    model:Object.assign(NASA3D('Atlas 6 (Friendship 7)', 'Atlas%206%20(Friendship%207)'), { note:L('Capsule Friendship 7 de John Glenn, sans la tour de sauvetage ; le bloc de rétrofusées est séparé d\'après la hauteur de chaque face. Allégée pour ce site. Échelle : 1,8 m de diamètre. Couleurs approchées, ajoutées pour ce site : la maquette d\'origine n\'en a pas.', 'John Glenn\'s Friendship 7 capsule, without the escape tower; the retro pack is separated from the height of each face. Lightened for this site. Scale: 1.8 m diameter. Approximate colours, added for this site: the original model has none.') }),
    view:{ az:0.6, el:0.2, dist:2.2 }, sun:[0.6, 0.5, 0.6],
    desc:L('La première capsule américaine, pour un astronaute. Deux vols suborbitaux en 1961, puis quatre vols en orbite, dont celui de John Glenn, premier Américain en orbite le 20 février 1962. Le dernier vol, en mai 1963, a duré plus d\'une journée.',
      'The first American capsule, for one astronaut. Two suborbital flights in 1961, then four orbital flights, including John Glenn\'s, the first American in orbit on 20 February 1962. The last flight, in May 1963, lasted more than a day.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Project_Mercury') },
    parts:[
      { key:'capsule', name:L('Capsule', 'Capsule'), desc:L('Cabine conique où l\'astronaute est allongé sur un siège moulé ; le bouclier thermique est à la base, les parachutes dans le cylindre du haut. Les petits moteurs d\'orientation brûlent du peroxyde d\'hydrogène.', 'Conical cabin where the astronaut lies on a moulded couch; the heat shield is at the base, the parachutes in the top cylinder. The small attitude thrusters burn hydrogen peroxide.'),
        facts:[[L('Volume habitable : 2,8 m³', 'Habitable volume: 2.8 m³'), 'wp'], [L('Longueur : 3,3 m ; 7,9 m avec la tour de sauvetage', 'Length: 3.3 m; 7.9 m with the escape tower'), 'wp']] },
      { key:'retro', name:L('Bloc de rétrofusées', 'Retro pack'), desc:L('Trois petites fusées à poudre sanglées sur le bouclier : elles freinent la capsule pour quitter l\'orbite, puis le bloc est largué.', 'Three small solid rockets strapped over the heat shield: they slow the capsule to leave orbit, then the pack is jettisoned.'),
        facts:[[L('3 rétrofusées', '3 retro rockets'), 'wp']] }
    ],
    sections:[
      { title:L('Vaisseau', 'Spacecraft'), rows:[ [L('Équipage', 'Crew'), '1', 'wp'], [L('Longueur', 'Length'), L('3,3 m (7,9 m avec la tour)', '3.3 m (7.9 m with the tower)'), 'wp'], [L('Diamètre', 'Diameter'), L('1,8 m', '1.8 m'), 'wp'], [L('Masse', 'Mass'), L('jusqu\'à 1 400 kg (Faith 7)', 'up to 1,400 kg (Faith 7)'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Vols habités', 'Crewed flights'), L('6, du 5 mai 1961 au 15 mai 1963', '6, from 5 May 1961 to 15 May 1963'), 'wp'], [L('Lanceurs', 'Launchers'), L('Mercury-Redstone et Atlas LV-3B', 'Mercury-Redstone and Atlas LV-3B'), 'wp'] ]}
    ],
    crews:[]
  },
  {
    id:'gemini', name:'Gemini', short:'Gemini', year:'1965', group:'us', kind:'capsule',
    agency:L('NASA ; construit par McDonnell', 'NASA; built by McDonnell'),
    first:'1965-03-23', firstRef:'wp', last:'1966-11-11', lastRef:'wp', crew:2,
    dims:{ len:{ v:5.61, ref:'wp' }, d:{ v:3.0, ref:'wp' }, mass:{ v:3.79, ref:'wp' } },
    launchers:L('Titan II GLV, depuis Cap Canaveral (LC-19)', 'Titan II GLV, from Cape Canaveral (LC-19)'),
    file:'models/gemini.glb', bytes:0, unit:0.42,
    model:Object.assign(NASA3D('Gemini', 'Gemini'), { note:L('Capsule et adaptateur séparés d\'après la hauteur de chaque face ; échelle : 3 m de diamètre.', 'Capsule and adapter separated from the height of each face; scale: 3 m diameter.') }),
    view:{ az:0.6, el:0.2, dist:2.2 }, sun:[0.6, 0.5, 0.6],
    desc:L('Le vaisseau à deux places qui a préparé Apollo : premiers rendez-vous et amarrages en orbite, premières sorties américaines dans l\'espace, et des vols de près de deux semaines. Dix vols habités en vingt mois, en 1965 et 1966.',
      'The two-seat spacecraft that paved the way for Apollo: first rendezvous and dockings in orbit, first American spacewalks, and flights of nearly two weeks. Ten crewed flights in twenty months, in 1965 and 1966.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Project_Gemini') },
    parts:[
      { key:'rm', name:L('Capsule de rentrée', 'Reentry module'), desc:L('Les deux astronautes côte à côte, chacun sous sa trappe et sur un siège éjectable ; le bouclier est à la base.', 'The two astronauts side by side, each under a hatch and on an ejection seat; the heat shield is at the base.'), facts:[] },
      { key:'adapter', name:L('Adaptateur (rétrofusées et équipements)', 'Adapter (retro and equipment)'), desc:L('Le cône blanc, largué avant la rentrée : quatre rétrofusées à poudre, les 16 moteurs de manœuvre OAMS, les réservoirs et, à partir de Gemini 5, des piles à combustible.', 'The white cone, jettisoned before re-entry: four solid retro rockets, the 16 OAMS manoeuvring thrusters, the tanks and, from Gemini 5 on, fuel cells.'),
        facts:[[L('16 moteurs de manœuvre (OAMS)', '16 manoeuvring thrusters (OAMS)'), 'wp'], [L('4 rétrofusées à poudre', '4 solid retro rockets'), 'wp']] }
    ],
    sections:[
      { title:L('Vaisseau', 'Spacecraft'), rows:[ [L('Équipage', 'Crew'), '2', 'wp'], [L('Longueur', 'Length'), L('5,61 m', '5.61 m'), 'wp'], [L('Diamètre', 'Diameter'), L('3,0 m', '3.0 m'), 'wp'], [L('Masse', 'Mass'), L('3 220 à 3 790 kg', '3,220 to 3,790 kg'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Vols habités', 'Crewed flights'), L('10, de Gemini 3 (23 mars 1965) à Gemini 12 (11 novembre 1966)', '10, from Gemini 3 (23 March 1965) to Gemini 12 (11 November 1966)'), 'wp'], [L('Plus long vol', 'Longest flight'), L('Gemini 7, près de 14 jours', 'Gemini 7, nearly 14 days'), 'wp'] ]}
    ],
    crews:[]
  },
  {
    id:'apollo', name:'Apollo', short:'Apollo', year:'1968', group:'us', kind:'capsule',
    agency:L('NASA ; vaisseau North American, module lunaire Grumman', 'NASA; spacecraft by North American, lunar module by Grumman'),
    first:'1968-10-11', firstRef:'csm', last:'1975-07-15', lastRef:'csm', crew:3,
    dims:{ len:{ v:11.0, ref:'csm' }, d:{ v:3.9, ref:'csm' }, mass:{ v:28.8, ref:'csm' }, vol:{ v:5.9, ref:'csm' } },
    launchers:L('Saturn V pour la Lune, Saturn IB en orbite terrestre', 'Saturn V to the Moon, Saturn IB in Earth orbit'),
    file:'models/apollo.glb', bytes:0, unit:0.0347,
    model:{ src:L('« Apollo-Soyuz Test Project », uperesito (Sketchfab) ; « Apollo Lunar Module », NASA 3D Resources', '“Apollo-Soyuz Test Project”, uperesito (Sketchfab); “Apollo Lunar Module”, NASA 3D Resources'), license:L('CC BY 4.0 ; module lunaire libre de droits (NASA)', 'CC BY 4.0; lunar module no copyright (NASA)'), u:'https://sketchfab.com/3d-models/apollo-soyuz-test-project-50f7ea48da2a4de98257a6476ca657dc',
      note:L('Vaisseau d\'Apollo-Soyouz (1975) et module lunaire de NASA 3D Resources, posés côte à côte à la même échelle (en vol, ils sont amarrés nez à nez). Modules séparés d\'après la hauteur de chaque face. Échelle approchée.', 'Apollo-Soyuz (1975) spacecraft and the NASA 3D Resources lunar module, placed side by side at the same scale (in flight they are docked nose to nose). Modules separated from the height of each face. Approximate scale.') },
    view:{ az:0.5, el:0.2, dist:2.1 }, sun:[0.6, 0.5, 0.6], backdrop:'moon',
    desc:L('Le vaisseau des missions lunaires : un module de commande pour trois astronautes et son module de service, et un module lunaire pour en poser deux sur la Lune. Six alunissages réussis de 1969 à 1972 ; Apollo 13 a dû faire demi-tour. Le dernier vol, Apollo-Soyouz en 1975, s\'est amarré à un vaisseau soviétique.',
      'The spacecraft of the lunar missions: a command module for three astronauts and its service module, and a lunar module to land two of them on the Moon. Six successful landings from 1969 to 1972; Apollo 13 had to turn back. The last flight, Apollo-Soyuz in 1975, docked with a Soviet spacecraft.'),
    checked:'2026-11-30',
    refs:{ csm:WP('Apollo_command_and_service_module'), lm:WP('Apollo_Lunar_Module') },
    parts:[
      { key:'cm', name:L('Module de commande', 'Command module'), desc:L('La capsule conique des trois astronautes, la seule partie qui revient sur Terre.', 'The conical capsule of the three astronauts, the only part that returns to Earth.'),
        facts:[[L('Diamètre 3,91 m, hauteur 3,48 m', 'Diameter 3.91 m, height 3.48 m'), 'csm'], [L('Masse : 5 560 kg', 'Mass: 5,560 kg'), 'csm'], [L('Volume habitable : 5,9 m³', 'Habitable volume: 5.9 m³'), 'csm']] },
      { key:'sm', name:L('Module de service', 'Service module'), desc:L('Cylindre avec le moteur SPS (mise en orbite lunaire et retour), l\'oxygène et trois piles à combustible.', 'Cylinder with the SPS engine (lunar orbit insertion and return), oxygen and three fuel cells.'),
        facts:[[L('Moteur SPS : 91,19 kN', 'SPS engine: 91.19 kN'), 'csm'], [L('Longueur : 7,49 m avec la tuyère', 'Length: 7.49 m with the nozzle'), 'csm']] },
      { key:'ascent', name:L('Module lunaire : étage de remontée', 'Lunar module: ascent stage'), desc:L('Cabine des deux astronautes sur la Lune ; son moteur les ramène en orbite lunaire, jusqu\'au module de commande.', 'Cabin of the two astronauts on the Moon; its engine takes them back to lunar orbit, to the command module.'),
        facts:[[L('Moteur de remontée : 16 kN', 'Ascent engine: 16 kN'), 'lm'], [L('Masse au départ : 4 700 kg', 'Mass at lift-off: 4,700 kg'), 'lm']] },
      { key:'descent', name:L('Module lunaire : étage de descente', 'Lunar module: descent stage'), desc:L('Le moteur réglable et les quatre pieds qui posent le module sur la Lune ; il sert ensuite de rampe de lancement et reste sur place.', 'The throttleable engine and the four legs that set the module on the Moon; it then serves as a launch pad and stays there.'),
        facts:[[L('Moteur de descente : 45,04 kN, réglable de 10 à 60 %', 'Descent engine: 45.04 kN, throttleable from 10 to 60%'), 'lm'], [L('Masse avec ergols : 10 334 kg', 'Mass with propellant: 10,334 kg'), 'lm']] }
    ],
    sections:[
      { title:L('Vaisseau (modules de commande et de service)', 'Spacecraft (command and service modules)'), rows:[ [L('Équipage', 'Crew'), '3', 'csm'], [L('Longueur', 'Length'), L('11,0 m', '11.0 m'), 'csm'], [L('Diamètre', 'Diameter'), L('3,9 m', '3.9 m'), 'csm'], [L('Masse (missions lunaires)', 'Mass (lunar missions)'), L('28 800 kg', '28,800 kg'), 'csm'], [L('Autonomie', 'Endurance'), L('14 jours', '14 days'), 'csm'] ]},
      { title:L('Module lunaire', 'Lunar module'), rows:[ [L('Équipage', 'Crew'), '2', 'lm'], [L('Hauteur', 'Height'), L('7,04 m', '7.04 m'), 'lm'], [L('Largeur, pieds déployés', 'Width, legs deployed'), L('9,4 m', '9.4 m'), 'lm'], [L('Masse', 'Mass'), L('15 200 kg (16 400 kg pour les missions longues)', '15,200 kg (16,400 kg for the extended missions)'), 'lm'], [L('Alunissages', 'Landings'), L('6, de 1969 à 1972', '6, from 1969 to 1972'), 'lm'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Vols habités', 'Crewed flights'), L('15, d\'Apollo 7 (11 octobre 1968) à Apollo-Soyouz (15 juillet 1975)', '15, from Apollo 7 (11 October 1968) to Apollo-Soyuz (15 July 1975)'), 'csm'] ]}
    ],
    crews:[]
  },
  {
    id:'shuttle', name:L('Navette spatiale (orbiteur)', 'Space Shuttle (orbiter)'), short:L('Navette', 'Shuttle'), year:'1981', group:'us', kind:'orbiter',
    agency:L('NASA ; orbiteurs construits par Rockwell', 'NASA; orbiters built by Rockwell'),
    first:'1981-04-12', firstRef:'wp', last:'2011-07-08', lastRef:'wp', crew:7,
    dims:{ len:{ v:37.24, ref:'wp' }, d:{ v:23.79, ref:'wp' }, mass:{ v:110, ref:'wp' } },
    launchers:L('Navette spatiale (l\'orbiteur est l\'étage habité du lanceur)', 'Space Shuttle (the orbiter is the crewed stage of the launcher)'),
    file:'models/shuttle.glb', bytes:0, unit:1.264,
    model:Object.assign(NASA3D('Space Shuttle (A)', 'Space%20Shuttle%20(A)'), { note:L('Orbiteur seul, tiré de la maquette du site Lanceurs (réservoir externe et propulseurs retirés). Couleurs approchées ; échelle approchée, prise sur la longueur du réservoir externe (47 m).', 'Orbiter alone, taken from the Launchers site\'s model (external tank and boosters removed). Approximate colours; approximate scale, taken from the external tank length (47 m).') }),
    view:{ az:0.6, el:0.45, dist:2.0 }, sun:[0.6, 0.5, 0.6], nadir:[0, 0, -1],   /* en orbite, à plat, ventre noir tourné vers la Terre */
    desc:L('Un avion spatial réutilisable : il décollait comme une fusée et se posait sur une piste. Cinq orbiteurs ont fait 135 missions de 1981 à 2011, pour mettre en orbite des satellites et le télescope Hubble, et pour assembler la Station spatiale internationale. Deux ont été perdus avec leurs équipages : Challenger en 1986 et Columbia en 2003.',
      'A reusable spaceplane: it took off like a rocket and landed on a runway. Five orbiters flew 135 missions from 1981 to 2011, to launch satellites and the Hubble telescope, and to assemble the International Space Station. Two were lost with their crews: Challenger in 1986 and Columbia in 2003.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Space_Shuttle_orbiter') },
    parts:[
      { key:'orbiter', name:L('Orbiteur', 'Orbiter'), desc:L('Cabine à deux niveaux pour l\'équipage, grande soute de 18,3 m, ailes delta couvertes de tuiles thermiques, trois moteurs principaux alimentés par le réservoir externe pendant la montée.', 'Two-deck crew cabin, 18.3 m payload bay, delta wings covered in heat-shield tiles, three main engines fed by the external tank during ascent.'),
        facts:[[L('Soute : 18,3 × 4,6 m', 'Payload bay: 18.3 × 4.6 m'), 'wp'], [L('3 moteurs RS-25 : 1 860 kN chacun', '3 RS-25 engines: 1,860 kN each'), 'wp'], [L('2 moteurs de manœuvre OMS : 26,7 kN chacun', '2 OMS manoeuvring engines: 26.7 kN each'), 'wp']] }
    ],
    sections:[
      { title:L('Orbiteur', 'Orbiter'), rows:[ [L('Équipage', 'Crew'), L('2 pilotes et jusqu\'à 6 autres personnes', '2 pilots and up to 6 others'), 'wp'], [L('Longueur', 'Length'), L('37,24 m', '37.24 m'), 'wp'], [L('Envergure', 'Wingspan'), L('23,79 m', '23.79 m'), 'wp'], [L('Masse au décollage', 'Lift-off mass'), L('110 000 kg', '110,000 kg'), 'wp'], [L('Charge en orbite basse', 'Payload to low orbit'), L('24 310 kg', '24,310 kg'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Missions', 'Missions'), L('135, du 12 avril 1981 (STS-1) au 8 juillet 2011 (STS-135)', '135, from 12 April 1981 (STS-1) to 8 July 2011 (STS-135)'), 'wp'], ['Columbia', L('28 missions ; perdue le 1er février 2003', '28 missions; lost on 1 February 2003'), 'wp'], ['Challenger', L('10 missions ; perdue le 28 janvier 1986', '10 missions; lost on 28 January 1986'), 'wp'], ['Discovery', L('39 missions', '39 missions'), 'wp'], ['Atlantis', L('33 missions', '33 missions'), 'wp'], ['Endeavour', L('25 missions', '25 missions'), 'wp'] ]}
    ],
    crews:[]
  },
  {
    id:'dragon', name:'Crew Dragon', short:'Crew Dragon', year:'2020', group:'us', kind:'capsule',
    agency:L('SpaceX ; vols pour la NASA et vols privés', 'SpaceX; flights for NASA and private flights'),
    first:'2020-05-30', firstRef:'wp', crew:4,
    dims:{ len:{ v:8.1, ref:'wp' }, d:{ v:4.0, ref:'wp' }, mass:{ v:12.5, ref:'wp' } },
    launchers:L('Falcon 9, depuis la Floride', 'Falcon 9, from Florida'),
    file:'models/dragon.glb', bytes:0, unit:10,
    model:{ src:'« Dragon 2 », KUBAHA (Sketchfab)', license:'CC BY 4.0', u:'https://sketchfab.com/3d-models/dragon-2-1b125e30a2cb442288580290536fbe5d',
      note:L('Capsule et coffre séparés d\'après la hauteur de chaque face ; échelle : 8,1 m avec le coffre.', 'Capsule and trunk separated from the height of each face; scale: 8.1 m with the trunk.') },
    view:{ az:0.6, el:0.2, dist:2.2 }, sun:[0.6, 0.5, 0.6],
    desc:L('La capsule de SpaceX, premier vaisseau privé à emmener des astronautes en orbite, le 30 mai 2020 (Demo-2). Elle assure depuis la relève des équipages de la Station spatiale internationale pour la NASA, et des vols privés. Elle revient en mer sous quatre parachutes et resservira.',
      'SpaceX\'s capsule, the first private spacecraft to carry astronauts to orbit, on 30 May 2020 (Demo-2). Since then it rotates crews to the International Space Station for NASA, and flies private missions. It splashes down under four parachutes and is reused.'),
    checked:'2026-11-30',
    refs:{ wp:WP('SpaceX_Dragon_2') },
    parts:[
      { key:'capsule', name:L('Capsule', 'Capsule'), desc:L('Cabine pressurisée, avec le système d\'amarrage sous le nez articulé et huit moteurs SuperDraco dans la paroi pour s\'éloigner du lanceur en cas de problème.', 'Pressurised cabin, with the docking system under the hinged nose cone and eight SuperDraco engines in the wall to pull away from the launcher in an emergency.'),
        facts:[[L('8 moteurs SuperDraco : 71 kN chacun', '8 SuperDraco engines: 71 kN each'), 'wp'], [L('16 moteurs Draco : 400 N chacun', '16 Draco thrusters: 400 N each'), 'wp']] },
      { key:'trunk', name:L('Coffre', 'Trunk'), desc:L('Partie non pressurisée, avec les panneaux solaires sur sa paroi et les ailerons ; larguée avant la rentrée.', 'Unpressurised section, with solar cells on its wall and fins; jettisoned before re-entry.'), facts:[] }
    ],
    sections:[
      { title:L('Vaisseau', 'Spacecraft'), rows:[ [L('Équipage', 'Crew'), L('4 (7 au plus)', '4 (7 at most)'), 'wp'], [L('Hauteur', 'Height'), L('4,5 m ; 8,1 m avec le coffre', '4.5 m; 8.1 m with the trunk'), 'wp'], [L('Diamètre', 'Diameter'), L('4 m', '4 m'), 'wp'], [L('Masse au lancement', 'Launch mass'), L('12 500 kg', '12,500 kg'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Premier vol habité', 'First crewed flight'), L('Demo-2, 30 mai 2020', 'Demo-2, 30 May 2020'), 'wp'], [L('Lanceur', 'Launcher'), 'Falcon 9 Block 5', 'wp'] ]}
    ],
    crews:[]
  },
  {
    id:'starliner', name:'Starliner', short:'Starliner', year:'2024', group:'us', kind:'capsule',
    agency:L('Boeing, pour la NASA', 'Boeing, for NASA'),
    first:'2024-06-05', firstRef:'wp', crew:4,
    dims:{ len:{ v:5.03, ref:'wp' }, d:{ v:4.56, ref:'wp' } },
    launchers:L('Atlas V N22, depuis la Floride', 'Atlas V N22, from Florida'),
    file:'models/starliner.glb', bytes:0, unit:4.49,
    model:{ src:'« CST-100 Starliner Capsule », agreene (Sketchfab)', license:'CC BY 4.0', u:'https://sketchfab.com/3d-models/cst-100-starliner-capsule-98fa744560df458891f673a55a7f00af',
      note:L('Capsule et module de service séparés d\'après la hauteur de chaque face, allégée pour ce site ; échelle : 5,03 m de haut.', 'Capsule and service module separated from the height of each face, lightened for this site; scale: 5.03 m tall.') },
    view:{ az:0.6, el:0.2, dist:2.2 }, sun:[0.6, 0.5, 0.6],
    desc:L('La capsule de Boeing, deuxième vaisseau commercial de la NASA. Son premier vol habité, en juin 2024, a connu des fuites d\'hélium et des pannes de moteurs : les deux astronautes sont rentrés à bord d\'un Crew Dragon, et la capsule est revenue vide le 7 septembre 2024.',
      'Boeing\'s capsule, NASA\'s second commercial spacecraft. Its first crewed flight, in June 2024, suffered helium leaks and thruster failures: the two astronauts came home aboard a Crew Dragon, and the capsule returned empty on 7 September 2024.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Boeing_Starliner') },
    parts:[
      { key:'cm', name:L('Capsule', 'Crew module'), desc:L('Cabine de l\'équipage ; elle revient sur la terre ferme, freinée par des parachutes et des coussins gonflables.', 'Crew cabin; it lands on solid ground, slowed by parachutes and airbags.'), facts:[[L('12 moteurs d\'orientation : 440 N chacun', '12 attitude thrusters: 440 N each'), 'wp']] },
      { key:'sm', name:L('Module de service', 'Service module'), desc:L('Moteurs de manœuvre et de sauvetage, réservoirs, panneaux solaires sur le dessous ; largué avant la rentrée.', 'Manoeuvring and abort engines, tanks, solar cells underneath; jettisoned before re-entry.'),
        facts:[[L('4 moteurs de sauvetage RS-88 : 180 kN chacun', '4 RS-88 abort engines: 180 kN each'), 'wp'], [L('20 moteurs OMAC : 6,7 kN chacun', '20 OMAC thrusters: 6.7 kN each'), 'wp']] }
    ],
    sections:[
      { title:L('Vaisseau', 'Spacecraft'), rows:[ [L('Équipage', 'Crew'), L('4 pour la NASA (7 au plus)', '4 for NASA (7 at most)'), 'wp'], [L('Hauteur', 'Height'), L('5,03 m', '5.03 m'), 'wp'], [L('Diamètre', 'Diameter'), L('4,56 m', '4.56 m'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Premier vol habité', 'First crewed flight'), L('Crew Flight Test, 5 juin 2024', 'Crew Flight Test, 5 June 2024'), 'wp'], [L('Retour de la capsule', 'Capsule return'), L('sans équipage, 7 septembre 2024', 'uncrewed, 7 September 2024'), 'wp'] ]}
    ],
    crews:[]
  },
  {
    id:'orion', name:'Orion', short:'Orion', year:'2026', group:'us', kind:'capsule',
    agency:L('NASA ; capsule Lockheed Martin, module de service européen (ESA, Airbus)', 'NASA; capsule by Lockheed Martin, European service module (ESA, Airbus)'),
    first:'2026-04-01', firstRef:'a2', crew:4,
    dims:{ len:{ v:3.3, ref:'wp' }, d:{ v:5.03, ref:'wp' }, mass:{ v:26.52, ref:'wp' } },
    launchers:L('SLS, depuis le Centre spatial Kennedy', 'SLS, from the Kennedy Space Center'),
    file:'models/orion.glb', bytes:0, unit:2.3,
    model:{ src:'« Orion », ojahawden (Sketchfab)', license:'CC BY 4.0', u:'https://sketchfab.com/3d-models/orion-02d9e8a78ba64fbd9aa77d190fd1d5c9',
      note:L('Capsule et module de service séparés d\'après la hauteur de chaque face ; échelle approchée : 5,03 m de diamètre de capsule.', 'Capsule and service module separated from the height of each face; approximate scale: 5.03 m capsule diameter.') },
    view:{ az:0.6, el:0.25, dist:2.2 }, sun:[0.6, 0.5, 0.6], backdrop:{ body:'moon', alt:6545, far:'earth', dir:[-0.5, -0.45, -0.74] },   /* survol de la Lune d'Artemis II (src/data-flights.js) */
    desc:L('Le vaisseau du programme Artemis, pour quatre astronautes au-delà de l\'orbite terrestre. Après un vol d\'essai en 2014 et le tour de la Lune sans équipage d\'Artemis I, il a emmené quatre astronautes autour de la Lune avec Artemis II, du 1er au 11 avril 2026. Son module de service est fourni par l\'Europe.',
      'The spacecraft of the Artemis programme, for four astronauts beyond Earth orbit. After a test flight in 2014 and Artemis I\'s uncrewed trip around the Moon, it carried four astronauts around the Moon on Artemis II, from 1 to 11 April 2026. Its service module is supplied by Europe.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Orion_(spacecraft)'), a2:WP('Artemis_II') },
    parts:[
      { key:'cm', name:L('Capsule (module d\'équipage)', 'Crew module'), desc:L('La capsule des quatre astronautes, protégée par le plus grand bouclier thermique jamais construit ; elle revient en mer.', 'The capsule of the four astronauts, protected by the largest heat shield ever built; it splashes down.'),
        facts:[[L('Masse : 10 400 kg', 'Mass: 10,400 kg'), 'wp']] },
      { key:'esm', name:L('Module de service européen', 'European Service Module'), desc:L('Moteur principal, réservoirs, eau et oxygène de l\'équipage, et les quatre ailes de panneaux solaires ; fourni par l\'ESA, construit par Airbus.', 'Main engine, tanks, the crew\'s water and oxygen, and the four solar array wings; supplied by ESA, built by Airbus.'), facts:[] }
    ],
    sections:[
      { title:L('Vaisseau', 'Spacecraft'), rows:[ [L('Équipage', 'Crew'), '4', 'wp'], [L('Capsule', 'Capsule'), L('3,3 m de haut, 5,03 m de diamètre', '3.3 m tall, 5.03 m diameter'), 'wp'], [L('Masse avec le module de service', 'Mass with the service module'), L('26 520 kg', '26,520 kg'), 'wp'], [L('Masse avec la tour de sauvetage', 'Mass with the launch abort system'), L('33 446 kg', '33,446 kg'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Premier vol (sans équipage)', 'First flight (uncrewed)'), L('EFT-1, 5 décembre 2014', 'EFT-1, 5 December 2014'), 'wp'], [L('Premier vol habité', 'First crewed flight'), L('Artemis II, 1er avril 2026', 'Artemis II, 1 April 2026'), 'a2'] ]}
    ],
    crews:[]
  },
  /* ---------------- International ---------------- */
  {
    id:'iss', name:L('Station spatiale internationale', 'International Space Station'), short:'ISS', year:'1998', group:'int', kind:'station',
    agency:L('NASA, Roscosmos, ESA, JAXA, ASC', 'NASA, Roscosmos, ESA, JAXA, CSA'),
    first:'1998-11-20', firstRef:'as', crew:7,
    dims:{ len:{ v:109, ref:'wp' }, d:{ v:73, ref:'wp' }, mass:{ v:419.7, ref:'wp', approx:true }, vol:{ v:1005, ref:'wp' } },
    launchers:L('Proton-K et Proton-M, navette spatiale, Soyouz ; aujourd\'hui Falcon 9 et Soyouz-2.1a pour les équipages', 'Proton-K and Proton-M, Space Shuttle, Soyuz; today Falcon 9 and Soyuz-2.1a for the crews'),
    norad:[25544],
    file:'models/iss.glb', bytes:0, unit:10.8,
    model:Object.assign(NASA3D('International Space Station (ISS)', 'International%20Space%20Station%20(ISS)'), { note:L('Maquette IGOAL de la NASA (état de 2023 environ), regroupée en 45 éléments datés ; petits détails (rampes, connecteurs, charges utiles externes) retirés et formes simplifiées pour ce site. Les panneaux solaires d\'origine sont rattachés à leur segment de poutre. Échelle approchée : 109 m de large.', 'NASA IGOAL model (around 2023 configuration), grouped into 45 dated elements; small details (handrails, connectors, external payloads) removed and shapes simplified for this site. The original solar arrays belong to their truss segment. Approximate scale: 109 m across.') }),
    view:{ az:0.6, el:0.45, dist:1.6 }, sun:[0.6, 0.5, 0.6],
    desc:L('Le plus grand objet jamais assemblé dans l\'espace, par cinq agences, depuis le lancement de Zarya le 20 novembre 1998. Elle est habitée sans interruption depuis le 2 novembre 2000. Le curseur des années montre son assemblage, élément par élément. Son exploitation est prévue jusqu\'à fin 2030, puis un véhicule américain la fera rentrer dans l\'atmosphère.',
      'The largest object ever assembled in space, by five agencies, since the launch of Zarya on 20 November 1998. It has been continuously inhabited since 2 November 2000. The year slider shows its assembly, element by element. It is planned to operate until the end of 2030; an American vehicle will then bring it down into the atmosphere.'),
    checked:'2026-11-30',
    refs:{ wp:WP('International_Space_Station'), as:WP('Assembly_of_the_International_Space_Station'), its:WP('Integrated_Truss_Structure'), pma:WP('Pressurized_Mating_Adapter'), kibo:WP('Kibo_(ISS_module)'), cup:WP('Cupola_(ISS_module)'), elc:WP('ExPRESS_Logistics_Carrier'), esp:WP('External_Stowage_Platform'), mss:WP('Mobile_Servicing_System'),
      ct:{ t:L('Éléments orbitaux GP de l\'ISS (n° NORAD 25544)', 'GP orbital elements of the ISS (NORAD no. 25544)'), p:'CelesTrak', u:'https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=TLE' } },
    parts:[],   /* remplis plus bas (ISS_PARTS) */
    sections:[
      { title:L('Station', 'Station'), rows:[ [L('Équipage', 'Crew'), L('7 en général', 'usually 7'), 'wp'], [L('Dimensions', 'Dimensions'), L('109 × 73 m ; poutre de 94 m', '109 × 73 m; 94 m truss'), 'wp'], [L('Masse', 'Mass'), L('≈ 419 725 kg', '≈ 419,725 kg'), 'wp'], [L('Volume pressurisé', 'Pressurised volume'), '1 005 m³', 'wp'], [L('Orbite', 'Orbit'), L('413 à 422 km, inclinaison 51,64°', '413 to 422 km, inclination 51.64°'), 'wp'] ]},
      { title:L('Carrière', 'Career'), rows:[ [L('Premier élément', 'First element'), L('Zarya, 20 novembre 1998', 'Zarya, 20 November 1998'), 'as'], [L('Occupée depuis', 'Inhabited since'), L('2 novembre 2000', '2 November 2000'), 'wp'], [L('Fin prévue', 'Planned end'), L('fin 2030, puis rentrée guidée', 'end of 2030, then guided re-entry'), 'wp'] ]}
    ],
    crews:[]
  },
  /* ---------------- Chine ---------------- */
  {
    id:'tiangong', name:L('Station spatiale chinoise Tiangong', 'Tiangong space station'), short:'Tiangong', year:'2021', group:'cn', kind:'station',
    agency:L('CMSA (Agence chinoise des vols habités)', 'CMSA (China Manned Space Agency)'),
    first:'2021-04-29', firstRef:'wp', crew:3,
    dims:{ len:{ v:16.6, ref:'wp' }, d:{ v:4.2, ref:'wp' }, mass:{ v:100, ref:'wp', approx:true }, vol:{ v:340, ref:'wp' } },
    launchers:L('Longue Marche 5B pour les modules, Longue Marche 2F pour les équipages', 'Long March 5B for the modules, Long March 2F for the crews'),
    norad:[48274],
    file:'models/tiangong.glb', bytes:0, unit:0.00097,
    model:{ src:'« Tianhe », BGBS (Sketchfab)', license:'CC BY 4.0', u:'https://sketchfab.com/3d-models/tianhe-a1ee21cce5174f4e9349bfaa4e164a05',
      note:L('Le module central Tianhe seul, panneaux solaires repliés : les modules Wentian et Mengtian (2022) manquent, faute de maquette libre. Échelle : 16,6 m de long. Couleurs approchées, ajoutées pour ce site : la maquette d\'origine n\'en a pas.', 'The Tianhe core module alone, solar panels folded: the Wentian and Mengtian modules (2022) are missing, for lack of a free model. Scale: 16.6 m long. Approximate colours, added for this site: the original model has none.') },
    view:{ az:0.6, el:0.3, dist:2.0 }, sun:[0.6, 0.5, 0.6],
    desc:L('La station chinoise, assemblée en 2021 et 2022 à partir de trois modules lancés par Longue Marche 5B. Habitée en permanence depuis 2022 par des équipages de trois taïkonautes, relevés tous les six mois par les vaisseaux Shenzhou.',
      'China\'s station, assembled in 2021 and 2022 from three modules launched by Long March 5B. Permanently inhabited since 2022 by crews of three taikonauts, rotated every six months by Shenzhou spacecraft.'),
    checked:'2026-11-30',
    refs:{ wp:WP('Tiangong_space_station'),
      ct:{ t:L('Éléments orbitaux GP de Tianhe (n° NORAD 48274)', 'GP orbital elements of Tianhe (NORAD no. 48274)'), p:'CelesTrak', u:'https://celestrak.org/NORAD/elements/gp.php?CATNR=48274&FORMAT=TLE' } },
    parts:[
      { key:'tianhe', name:L('Module central Tianhe', 'Tianhe core module'), desc:L('Le premier module et le cœur de la station : postes de vie et de commande, et cinq ports d\'amarrage.', 'The first module and the heart of the station: living and control quarters, and five docking ports.'),
        facts:[[L('16,6 m de long, 4,2 m de diamètre', '16.6 m long, 4.2 m diameter'), 'wp'], [L('Masse : 22 500 kg', 'Mass: 22,500 kg'), 'wp']], date:'2021-04-29', dateRef:'wp' }
    ],
    sections:[
      { title:L('Station', 'Station'), rows:[ [L('Équipage', 'Crew'), '3', 'wp'], [L('Masse', 'Mass'), L('≈ 100 000 kg', '≈ 100,000 kg'), 'wp'], [L('Volume pressurisé', 'Pressurised volume'), L('340 m³ (122 m³ habitables)', '340 m³ (122 m³ habitable)'), 'wp'], [L('Orbite', 'Orbit'), L('386 à 392 km, inclinaison 41,47°', '386 to 392 km, inclination 41.47°'), 'wp'] ]},
      { title:L('Modules', 'Modules'), rows:[ ['Tianhe', L('29 avril 2021 ; 16,6 m, 22 500 kg', '29 April 2021; 16.6 m, 22,500 kg'), 'wp'], ['Wentian', L('24 juillet 2022 ; 17,9 m, 23 200 kg (pas dans la maquette)', '24 July 2022; 17.9 m, 23,200 kg (not in the model)'), 'wp'], ['Mengtian', L('31 octobre 2022 ; 17,9 m, ≈ 23 000 kg (pas dans la maquette)', '31 October 2022; 17.9 m, ≈ 23,000 kg (not in the model)'), 'wp'] ]}
    ],
    crews:[]
  }
];

/* ---------- ISS : 45 éléments de la maquette, avec leur date de lancement ----------
   [clé, nom, date (AAAA-MM-JJ), source, description courte] ; « ≈ » dans la description quand la date est approchée. */
var ISS_PARTS = [
  ['zarya', 'Zarya (FGB)', '1998-11-20', 'as', L('Premier module, russe, financé par la NASA : propulsion et énergie des débuts.', 'First module, Russian-built and NASA-funded: early propulsion and power.')],
  ['unity', L('Unity (nœud 1)', 'Unity (Node 1)'), '1998-12-04', 'as', L('Premier nœud américain, qui relie les segments russe et américain.', 'First American node, linking the Russian and US segments.')],
  ['pma1', 'PMA-1', '1998-12-04', 'pma', L('Adaptateur entre Unity et Zarya.', 'Adapter between Unity and Zarya.')],
  ['pma2', 'PMA-2', '1998-12-04', 'pma', L('Adaptateur d\'amarrage à l\'avant de la station.', 'Docking adapter at the front of the station.')],
  ['zvezda', L('Zvezda (module de service)', 'Zvezda (service module)'), '2000-07-12', 'as', L('Cœur du segment russe : postes de vie, moteurs et commande.', 'Heart of the Russian segment: living quarters, engines and control.')],
  ['z1', L('Poutre Z1', 'Z1 truss'), '2000-10-11', 'its', L('Premier élément de poutre, au-dessus d\'Unity.', 'First truss element, above Unity.')],
  ['pma3', 'PMA-3', '2000-10-11', 'pma', L('Troisième adaptateur d\'amarrage.', 'Third docking adapter.')],
  ['p6', L('Poutre P6 et ses panneaux', 'P6 truss and its arrays'), '2000-11-30', 'its', L('Premiers grands panneaux solaires américains, posés d\'abord sur Z1, puis déplacés au bout de la poutre en 2007 (la maquette les montre à leur place finale).', 'First large US solar arrays, first mounted on Z1, then moved to the end of the truss in 2007 (the model shows them in their final position).')],
  ['destiny', L('Destiny (laboratoire américain)', 'Destiny (US laboratory)'), '2001-02-07', 'as', L('Laboratoire principal de la NASA.', 'NASA\'s main laboratory.')],
  ['esp1', 'ESP-1', '2001-03-08', 'esp', L('Plateforme de rangement externe, installée le 13 mars 2001 (≈ date de lancement de STS-102).', 'External stowage platform, installed on 13 March 2001 (≈ STS-102 launch date).')],
  ['canadarm2', 'Canadarm2', '2001-04-19', 'mss', L('Bras robotique canadien de 17 m.', 'Canadian 17 m robotic arm.')],
  ['quest', L('Quest (sas)', 'Quest (airlock)'), '2001-07-12', 'as', L('Sas des sorties dans l\'espace en scaphandre américain.', 'Airlock for spacewalks in US suits.')],
  ['s0', L('Poutre S0', 'S0 truss'), '2002-04-08', 'its', L('Segment central de la poutre, posé sur Destiny.', 'Central truss segment, on top of Destiny.')],
  ['mbs', L('Base mobile (MBS)', 'Mobile Base System'), '2002-06-05', 'mss', L('Chariot qui promène Canadarm2 le long de la poutre (≈ : juin 2002, STS-111).', 'Cart that carries Canadarm2 along the truss (≈: June 2002, STS-111).')],
  ['s1', L('Poutre S1', 'S1 truss'), '2002-10-07', 'its', L('Segment tribord, avec ses radiateurs.', 'Starboard segment, with its radiators.')],
  ['p1', L('Poutre P1', 'P1 truss'), '2002-11-23', 'its', L('Segment bâbord, avec ses radiateurs.', 'Port segment, with its radiators.')],
  ['esp2', 'ESP-2', '2005-07-26', 'esp', L('Deuxième plateforme de rangement (STS-114).', 'Second stowage platform (STS-114).')],
  ['p34', L('Poutres P3/P4 et panneaux', 'P3/P4 truss and arrays'), '2006-09-09', 'its', L('Joint tournant bâbord et deux ailes de panneaux.', 'Port rotary joint and two array wings.')],
  ['p5', L('Poutre P5', 'P5 truss'), '2006-12-09', 'its', L('Entretoise entre P4 et P6.', 'Spacer between P4 and P6.')],
  ['s34', L('Poutres S3/S4 et panneaux', 'S3/S4 truss and arrays'), '2007-06-08', 'its', L('Joint tournant tribord et deux ailes de panneaux.', 'Starboard rotary joint and two array wings.')],
  ['s5', L('Poutre S5', 'S5 truss'), '2007-08-08', 'its', L('Entretoise entre S4 et S6.', 'Spacer between S4 and S6.')],
  ['esp3', 'ESP-3', '2007-08-08', 'esp', L('Troisième plateforme de rangement, installée le 14 août 2007 (≈ date de lancement de STS-118).', 'Third stowage platform, installed on 14 August 2007 (≈ STS-118 launch date).')],
  ['harmony', L('Harmony (nœud 2)', 'Harmony (Node 2)'), '2007-10-23', 'as', L('Nœud qui relie les laboratoires européen et japonais.', 'Node linking the European and Japanese laboratories.')],
  ['columbus', L('Columbus (laboratoire européen)', 'Columbus (European laboratory)'), '2008-02-07', 'as', L('Laboratoire de l\'ESA.', 'ESA\'s laboratory.')],
  ['jemps', L('Kibō : module logistique', 'Kibō: logistics module'), '2008-03-11', 'kibo', L('Petit module de rangement posé sur le laboratoire japonais.', 'Small storage module on top of the Japanese laboratory.')],
  ['dextre', 'Dextre', '2008-03-11', 'mss', L('Robot canadien à deux bras, pour les petits travaux.', 'Canadian two-armed robot, for fine work.')],
  ['jempm', L('Kibō : laboratoire', 'Kibō: laboratory'), '2008-05-31', 'as', L('Le plus grand module pressurisé, japonais, avec son petit bras.', 'The largest pressurised module, Japanese, with its small arm.')],
  ['s6', L('Poutre S6 et panneaux', 'S6 truss and arrays'), '2009-03-15', 'its', L('Dernière paire de panneaux d\'origine.', 'Last pair of original arrays.')],
  ['jemef', L('Kibō : plateforme externe', 'Kibō: exposed facility'), '2009-07-15', 'as', L('Terrasse pour les expériences exposées au vide.', 'Porch for experiments exposed to vacuum.')],
  ['poisk', L('Poisk (MRM-2)', 'Poisk (MRM-2)'), '2009-11-10', 'as', L('Petit module russe d\'amarrage et de sortie.', 'Small Russian docking and airlock module.')],
  ['elc12', 'ELC-1, ELC-2', '2009-11-16', 'elc', L('Plateformes de pièces de rechange sur la poutre.', 'Spare-parts carriers on the truss.')],
  ['tranquility', L('Tranquility (nœud 3)', 'Tranquility (Node 3)'), '2010-02-08', 'as', L('Nœud des systèmes de vie (eau, air, toilettes).', 'Node of the life-support systems (water, air, toilet).')],
  ['cupola', L('Coupole', 'Cupola'), '2010-02-08', 'cup', L('Sept hublots tournés vers la Terre, construits en Europe.', 'Seven windows facing the Earth, built in Europe.')],
  ['rassvet', L('Rassvet (MRM-1)', 'Rassvet (MRM-1)'), '2010-05-14', 'as', L('Module russe d\'amarrage et de rangement.', 'Russian docking and storage module.')],
  ['elc4', 'ELC-4', '2011-02-24', 'elc', L('Plateforme de pièces de rechange.', 'Spare-parts carrier.')],
  ['pmm', L('Leonardo (PMM)', 'Leonardo (PMM)'), '2011-02-24', 'as', L('Module de rangement, ancien module cargo de la navette.', 'Storage module, a former Shuttle cargo module.')],
  ['elc3', 'ELC-3', '2011-05-16', 'elc', L('Plateforme de pièces de rechange.', 'Spare-parts carrier.')],
  ['ams', 'AMS-02', '2011-05-16', 'as', L('Spectromètre qui cherche l\'antimatière et la matière noire dans les rayons cosmiques.', 'Spectrometer looking for antimatter and dark matter in cosmic rays.')],
  ['beam', 'BEAM', '2016-04-08', 'as', L('Module gonflable expérimental.', 'Experimental inflatable module.')],
  ['ida2', 'IDA-2', '2016-07-18', 'pma', L('Adaptateur d\'amarrage international, posé sur PMA-2 (≈ : SpX-9, juillet 2016).', 'International docking adapter, on PMA-2 (≈: SpX-9, July 2016).')],
  ['ida3', 'IDA-3', '2019-07-25', 'pma', L('Deuxième adaptateur international, sur PMA-3 (≈ : SpX-18, juillet 2019).', 'Second international adapter, on PMA-3 (≈: SpX-18, July 2019).')],
  ['bishop', L('Bishop (sas commercial)', 'Bishop (commercial airlock)'), '2020-12-06', 'as', L('Sas privé pour sortir de petits satellites et des expériences.', 'Private airlock to put out small satellites and experiments.')],
  ['irosa', L('Panneaux iROSA', 'iROSA arrays'), '2021-06-03', 'wp', L('Panneaux enroulables ajoutés devant les anciens, de 2021 à 2023 (≈ : date du premier lot).', 'Roll-out arrays added in front of the old ones, from 2021 to 2023 (≈: date of the first batch).')],
  ['nauka', L('Nauka (MLM)', 'Nauka (MLM)'), '2021-07-21', 'as', L('Laboratoire russe polyvalent.', 'Russian multipurpose laboratory.')],
  ['prichal', L('Prichal (nœud russe)', 'Prichal (Russian node)'), '2021-11-24', 'as', L('Nœud sphérique à six ports, sous Nauka.', 'Spherical node with six ports, below Nauka.')]
];
MISSIONS.filter(function(m){ return m.id === 'iss'; })[0].parts = ISS_PARTS.map(function(p){
  return { key:p[0], name:p[1], desc:p[4], date:p[2], dateRef:p[3], facts:[[L('Lancement : ', 'Launch: ') + p[2], p[3]]] };
});

/* ---------- équipages : noms, agences et dates seulement (vol, date du lancement, noms, source) ----------
   Seuls les équipages que la source cite nommément sont listés ; les autres vols ne sont que comptés dans la fiche. */
var URSS = L('URSS', 'USSR');
var CREWS = {
  vostok:[ ['Vostok 1', '1961-04-12', 'Youri Gagarine (' + URSS + ')', 'wp'], ['Vostok 6', '1963-06-16', 'Valentina Terechkova (' + URSS + ')', 'wp'] ],
  soyuz:[ [L('Soyouz 1', 'Soyuz 1'), '1967-04-23', L('Vladimir Komarov (URSS), mort au retour : le parachute ne s\'est pas ouvert', 'Vladimir Komarov (USSR), killed on return: the parachute failed to open'), 'wp'] ],
  mir:[ [L('Premier équipage, arrivé par Soyouz T-15 (date de l\'amarrage)', 'First crew, arrived by Soyuz T-15 (docking date)'), '1986-03-15', L('Leonid Kizim, Vladimir Soloviov (URSS)', 'Leonid Kizim, Vladimir Solovyov (USSR)'), 'wp'] ],
  mercury:[ ['Freedom 7', '1961-05-05', 'Alan Shepard (NASA)', 'wp'], ['Liberty Bell 7', '1961-07-21', 'Virgil Grissom (NASA)', 'wp'], ['Friendship 7', '1962-02-20', 'John Glenn (NASA)', 'wp'],
    ['Aurora 7', '1962-05-24', 'Scott Carpenter (NASA)', 'wp'], ['Sigma 7', '1962-10-03', 'Walter Schirra (NASA)', 'wp'], ['Faith 7', '1963-05-15', 'Gordon Cooper (NASA)', 'wp'] ],
  gemini:[ ['Gemini 3', '1965-03-23', 'Virgil Grissom, John Young'], ['Gemini 4', '1965-06-03', 'James McDivitt, Edward White'], ['Gemini 5', '1965-08-21', 'Gordon Cooper, Charles Conrad'],
    ['Gemini 7', '1965-12-04', 'Frank Borman, James Lovell'], ['Gemini 6A', '1965-12-15', 'Walter Schirra, Thomas Stafford'], ['Gemini 8', '1966-03-16', 'Neil Armstrong, David Scott'],
    ['Gemini 9A', '1966-06-03', 'Thomas Stafford, Eugene Cernan'], ['Gemini 10', '1966-07-18', 'John Young, Michael Collins'], ['Gemini 11', '1966-09-12', 'Charles Conrad, Richard Gordon'],
    ['Gemini 12', '1966-11-11', 'James Lovell, Edwin Aldrin'] ].map(function(c){ return [c[0], c[1], c[2] + ' (NASA)', 'wp']; }),
  apollo:[ ['Apollo 1', '1967-01-27', L('Virgil Grissom, Edward White, Roger Chaffee (NASA), morts dans l\'incendie de la cabine pendant une répétition au sol', 'Virgil Grissom, Edward White, Roger Chaffee (NASA), killed in a cabin fire during a ground rehearsal'), 'csm'],
    ['Apollo 11', '1969-07-16', L('Neil Armstrong (commandant), Michael Collins (pilote du module de commande), Buzz Aldrin (pilote du module lunaire), NASA', 'Neil Armstrong (commander), Michael Collins (command module pilot), Buzz Aldrin (lunar module pilot), NASA'), 'a11'] ],
  shuttle:[ ['STS-51-L (Challenger)', '1986-01-28', L('sept astronautes, tous tués peu après le décollage', 'seven astronauts, all killed shortly after lift-off'), 'wp'] ],
  dragon:[ ['Demo-2', '2020-05-30', 'Robert Behnken, Douglas Hurley (NASA)', 'wp'] ],
  starliner:[ ['Crew Flight Test', '2024-06-05', L('Barry Wilmore (commandant), Sunita Williams (pilote), NASA', 'Barry Wilmore (commander), Sunita Williams (pilot), NASA'), 'wp'] ],
  orion:[ ['Artemis II', '2026-04-01', L('Reid Wiseman (commandant), Victor Glover (pilote), Christina Koch (NASA), Jeremy Hansen (ASC)', 'Reid Wiseman (commander), Victor Glover (pilot), Christina Koch (NASA), Jeremy Hansen (CSA)'), 'a2'] ],
  iss:[ [L('Expédition 1', 'Expedition 1'), '2000-11-02', L('premier équipage résident (date d\'arrivée)', 'first resident crew (arrival date)'), 'wp'] ],
  tiangong:[ ['Shenzhou 12', '2021-06-17', L('Nie Haisheng (commandant), Liu Boming, Tang Hongbo (CMSA)', 'Nie Haisheng (commander), Liu Boming, Tang Hongbo (CMSA)'), 'wp'] ]
};
MISSIONS.forEach(function(m){ m.crews = (CREWS[m.id] || []).map(function(c){ return { f:c[0], d:c[1], n:c[2], ref:c[3] }; }); });
MISSIONS.filter(function(m){ return m.id === 'apollo'; })[0].refs.a11 = WP('Apollo_11');
var EN_MISSIONS = {};
