/* =================================================================
   VOLS RACONTÉS ÉTAPE PAR ÉTAPE — Apollo 11 et Artemis II.
   Chaque étape : t (date et heure TU, ISO ; approx:true si l'heure est approchée), title, text, ref, et pos : position de l'étape
   sur le schéma Terre-Lune (0 à 1 le long du tracé). Le tracé n'est PAS une trajectoire calculée : c'est un schéma de principe,
   ni les distances ni les formes ne sont à l'échelle (signalé sous la figure).
================================================================= */
var FLIGHTS = [
  {
    id:'apollo11', name:'Apollo 11', vehicle:'apollo', path:'lunar',
    lead:L('Le premier alunissage habité, du 16 au 24 juillet 1969 : Neil Armstrong et Buzz Aldrin se posent dans la mer de la Tranquillité pendant que Michael Collins reste en orbite lunaire.',
      'The first crewed Moon landing, from 16 to 24 July 1969: Neil Armstrong and Buzz Aldrin land in the Sea of Tranquility while Michael Collins stays in lunar orbit.'),
    facts:[ [L('Lanceur', 'Launcher'), L('Saturn V (SA-506), aire 39A du Centre spatial Kennedy', 'Saturn V (SA-506), Kennedy Space Center pad 39A'), 'a11'],
      [L('Vaisseaux', 'Spacecraft'), L('module de commande Columbia (CSM-107), module lunaire Eagle (LM-5)', 'command module Columbia (CSM-107), lunar module Eagle (LM-5)'), 'a11'],
      [L('Équipage', 'Crew'), L('Neil Armstrong (commandant), Michael Collins (pilote du module de commande), Buzz Aldrin (pilote du module lunaire), NASA', 'Neil Armstrong (commander), Michael Collins (command module pilot), Buzz Aldrin (lunar module pilot), NASA'), 'a11'],
      [L('Durée', 'Duration'), L('8 j 3 h 18 min 35 s', '8 d 3 h 18 min 35 s'), 'a11'],
      [L('Échantillons rapportés', 'Samples returned'), L('21,55 kg', '21.55 kg'), 'a11'] ],
    refs:{ a11:WP('Apollo_11') },
    steps:[
      { t:'1969-07-16T13:32:00Z', pos:0.00, title:L('Décollage', 'Launch'), text:L('Saturn V quitte le Centre spatial Kennedy. Moins de 12 minutes plus tard, le vaisseau est en orbite autour de la Terre.', 'The Saturn V leaves the Kennedy Space Center. Less than 12 minutes later, the spacecraft is in Earth orbit.'), ref:'a11' },
      { t:'1969-07-16T16:16:00Z', approx:true, pos:0.10, title:L('Injection vers la Lune', 'Translunar injection'), text:L('Le troisième étage se rallume et lance le vaisseau vers la Lune ; l\'équipage extrait ensuite le module lunaire de son logement.', 'The third stage reignites and sends the spacecraft towards the Moon; the crew then pulls the lunar module out of its housing.'), ref:'a11' },
      { t:'1969-07-19T17:21:50Z', pos:0.45, title:L('Mise en orbite lunaire', 'Lunar orbit insertion'), text:L('Derrière la Lune, le moteur du module de service freine le vaisseau, qui se place en orbite autour d\'elle.', 'Behind the Moon, the service module engine slows the spacecraft, which enters orbit around it.'), ref:'a11' },
      { t:'1969-07-20T20:17:40Z', pos:0.55, title:L('Alunissage', 'Landing'), text:L('Eagle se pose sur la base de la Tranquillité (0°40′27″ N, 23°28′23″ E). La sortie sur la Lune durera 2 h 31 min 40 s.', 'Eagle lands at Tranquility Base (0°40′27″ N, 23°28′23″ E). The moonwalk will last 2 h 31 min 40 s.'), ref:'a11' },
      { t:'1969-07-21T17:54:00Z', pos:0.62, title:L('Départ de la Lune', 'Lunar lift-off'), text:L('L\'étage de remontée d\'Eagle décolle et rejoint Columbia en orbite lunaire ; l\'étage de descente reste sur place.', 'Eagle\'s ascent stage lifts off and rejoins Columbia in lunar orbit; the descent stage stays behind.'), ref:'a11' },
      { t:'1969-07-22T04:55:42Z', pos:0.70, title:L('Retour vers la Terre', 'Trans-Earth injection'), text:L('Le moteur du module de service quitte l\'orbite lunaire et met le vaisseau sur la route du retour.', 'The service module engine leaves lunar orbit and puts the spacecraft on its way home.'), ref:'a11' },
      { t:'1969-07-24T16:50:35Z', pos:1.00, title:L('Amerrissage', 'Splashdown'), text:L('Columbia se pose dans le Pacifique (13°19′ N, 169°9′ O) ; l\'équipage est récupéré par le porte-avions USS Hornet.', 'Columbia splashes down in the Pacific (13°19′ N, 169°9′ W); the crew is recovered by the carrier USS Hornet.'), ref:'a11' }
    ]
  },
  {
    id:'artemis2', name:'Artemis II', vehicle:'orion', path:'freereturn',
    lead:L('Le premier vol habité vers la Lune depuis 1972, du 1er au 11 avril 2026 : quatre astronautes font le tour de la Lune à bord d\'Orion, sans s\'y poser, sur une trajectoire de retour libre.',
      'The first crewed flight to the Moon since 1972, from 1 to 11 April 2026: four astronauts fly around the Moon aboard Orion, without landing, on a free-return trajectory.'),
    facts:[ [L('Lanceur', 'Launcher'), L('SLS, aire 39B du Centre spatial Kennedy', 'SLS, Kennedy Space Center pad 39B'), 'a2'],
      [L('Équipage', 'Crew'), L('Reid Wiseman (commandant), Victor Glover (pilote), Christina Koch (NASA), Jeremy Hansen (ASC)', 'Reid Wiseman (commander), Victor Glover (pilot), Christina Koch (NASA), Jeremy Hansen (CSA)'), 'a2'],
      [L('Durée', 'Duration'), L('9 j 1 h 32 min 15 s', '9 d 1 h 32 min 15 s'), 'a2'],
      [L('Plus courte distance à la Lune', 'Closest approach to the Moon'), L('6 545 km', '6,545 km'), 'a2'] ],
    refs:{ a2:WP('Artemis_II') },
    steps:[
      { t:'2026-04-01T22:35:12Z', pos:0.00, title:L('Décollage', 'Launch'), text:L('Le SLS quitte l\'aire 39B du Centre spatial Kennedy.', 'The SLS leaves pad 39B at the Kennedy Space Center.'), ref:'a2' },
      { t:'2026-04-02T22:35:00Z', approx:true, pos:0.12, title:L('Départ vers la Lune', 'Leaving for the Moon'), text:L('Après environ une journée sur une orbite très allongée autour de la Terre, pour vérifier le vaisseau, Orion part vers la Lune (heure approchée).', 'After about a day on a highly elongated orbit around the Earth, to check out the spacecraft, Orion heads for the Moon (approximate time).'), ref:'a2' },
      { t:'2026-04-06T23:00:00Z', pos:0.50, title:L('Passage derrière la Lune', 'Lunar flyby'), text:L('Orion passe derrière la Lune, à 6 545 km de sa surface au plus près ; la gravité de la Lune le renvoie vers la Terre sans allumage de moteur (retour libre).', 'Orion swings behind the Moon, 6,545 km from its surface at closest; the Moon\'s gravity sends it back towards the Earth with no engine burn (free return).'), ref:'a2' },
      { t:'2026-04-11T00:07:27Z', pos:1.00, title:L('Amerrissage', 'Splashdown'), text:L('La capsule se pose dans le Pacifique au sud-ouest de San Diego ; l\'équipage est récupéré par l\'USS John P. Murtha.', 'The capsule splashes down in the Pacific south-west of San Diego; the crew is recovered by USS John P. Murtha.'), ref:'a2' }
    ]
  }
];
