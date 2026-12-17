/* =================================================================
   REGISTRE DES ASTRONAUTES — page « Astronautes » (src/views.js). Une entrée par personne ; textes en deux langues : L('français', 'English').
   Choix : une quarantaine de figures (pionniers, records, astronautes français, équipages des véhicules du site), pas une liste complète.
   Champs :
     id, wp, photo       identifiant ; article de Wikipédia en anglais (source des valeurs) ; photo : fichier de Wikimedia Commons choisi
                         à la main quand celui de l'article ne convient pas (sinon, celui de l'infobox de l'article)
     name, g, country    nom ; groupe de pays (ASTRO_GROUPS) ; pays
     agency, born, died  agence ou armée ; années de naissance et de mort
     time                temps total passé dans l'espace : [jours, heures, minutes], tel que l'article le donne ; approx:true si arrondi
     pcredit             auteur du portrait à afficher, quand le champ « Artist » de Commons n'est pas un nom (texte de modèle, auteur inconnu)
     nophoto             raison d'écarter le portrait à la relecture de sa licence (la page affiche alors les initiales)
     m                   mois du premier vol, quand deux personnes ont fait leur premier vol la même année (tri par date)
     flights             [[vol, année, page du site, nom de mission, langue de ce nom]] : page = véhicule (src/data-crewed.js) ou vol raconté
                         (src/data-flights.js), ou null ; le nom de mission (Proxima, Cassiopée…) est écrit dans sa langue (attribut lang)
     lang                langue du nom de la personne quand ce n'est ni le français ni l'anglais ; les astronautes du groupe « fr » ont lang="fr"
     first               ce qui la ou le distingue (une « première » ou un record)
   Les portraits viennent de Wikimedia Commons, sous licence libre seulement : tools/data/fetch_portraits.py les télécharge
   (workflow « Portraits ») avec leur licence dans data/astronautes.json ; sans portrait libre, la page affiche les initiales.
================================================================= */
var ASTRO_CHECKED = '2026-12-16';
var ASTRO_GROUPS = [['su', L('URSS et Russie', 'USSR and Russia')], ['us', L('États-Unis', 'United States')], ['fr', 'France'],
  ['eu', L('Autres pays d\'Europe', 'Other European countries')], ['cn', L('Chine', 'China')], ['oth', L('Autres pays', 'Other countries')]];
var URSS_ = L('URSS', 'USSR'), RUS_ = L('URSS puis Russie', 'USSR then Russia'), USA_ = L('États-Unis', 'United States');
var ASTRONAUTS = [
  /* ---------------- URSS et Russie ---------------- */
  { id:'gagarine', wp:'Yuri_Gagarin', m:4, name:L('Youri Gagarine', 'Yuri Gagarin'), g:'su', country:URSS_, agency:L('Armée de l\'air soviétique', 'Soviet Air Forces'), born:1934, died:1968,
    time:[0, 1, 48], flights:[['Vostok 1', 1961, 'vostok']],
    first:L('Premier être humain dans l\'espace, le 12 avril 1961 : un tour de la Terre en 108 minutes.', 'First human in space, on 12 April 1961: one orbit of the Earth in 108 minutes.') },
  { id:'terechkova', wp:'Valentina_Tereshkova', pcredit:'Kremlin.ru (Administration présidentielle russe)', name:L('Valentina Terechkova', 'Valentina Tereshkova'), g:'su', country:URSS_, agency:L('Armée de l\'air soviétique', 'Soviet Air Forces'), born:1937,
    time:[2, 22, 50], flights:[['Vostok 6', 1963, 'vostok']],
    first:L('Première femme dans l\'espace, le 16 juin 1963, seule à bord : 48 tours de la Terre.', 'First woman in space, on 16 June 1963, alone on board: 48 orbits of the Earth.') },
  { id:'leonov', wp:'Alexei_Leonov', pcredit:'NASA, Johnson Space Center', name:L('Alexeï Leonov', 'Alexei Leonov'), g:'su', country:URSS_, agency:L('Armée de l\'air soviétique', 'Soviet Air Forces'), born:1934, died:2019,
    time:[7, 0, 33], flights:[['Voskhod 2', 1965, null], [L('Soyouz 19 (Apollo-Soyouz)', 'Soyuz 19 (Apollo-Soyuz)'), 1975, 'soyuz']],
    first:L('Première sortie dans l\'espace, le 18 mars 1965 : 12 minutes hors du vaisseau.', 'First spacewalk, on 18 March 1965: 12 minutes outside the spacecraft.') },
  { id:'savitskaia', wp:'Svetlana_Savitskaya', m:8, name:L('Svetlana Savitskaïa', 'Svetlana Savitskaya'), g:'su', country:URSS_, agency:L('Programme spatial soviétique', 'Soviet space programme'), born:1948,
    time:[19, 17, 6], flights:[[L('Soyouz T-7 (Saliout 7)', 'Soyuz T-7 (Salyut 7)'), 1982, 'soyuz'], [L('Soyouz T-12 (Saliout 7)', 'Soyuz T-12 (Salyut 7)'), 1984, 'soyuz']],
    first:L('Deuxième femme dans l\'espace, première femme à y retourner et première à sortir dans le vide (1984).', 'Second woman in space, first woman to fly twice and first to make a spacewalk (1984).') },
  { id:'poliakov', wp:'Valeri_Polyakov', m:8, name:L('Valeri Poliakov', 'Valeri Polyakov'), g:'su', country:RUS_, agency:L('Médecin, Institut des problèmes biomédicaux', 'Physician, Institute of Biomedical Problems'), born:1942, died:2022,
    time:[678, 16, 33], flights:[[L('Soyouz TM-6 (Mir)', 'Soyuz TM-6 (Mir)'), 1988, 'mir'], [L('Soyouz TM-18 (Mir)', 'Soyuz TM-18 (Mir)'), 1994, 'mir']],
    first:L('Plus long séjour d\'une traite : 437 jours et 18 heures à bord de Mir, en 1994-1995.', 'Longest single stay: 437 days and 18 hours aboard Mir, in 1994–1995.') },
  { id:'krikaliov', wp:'Sergei_Krikalev', m:11, name:L('Sergueï Krikaliov', 'Sergei Krikalev'), g:'su', country:RUS_, agency:L('Energia, puis Roscosmos', 'Energia, then Roscosmos'), born:1958,
    time:[803, 9, 39], flights:[[L('Soyouz TM-7 (Mir)', 'Soyuz TM-7 (Mir)'), 1988, 'mir'], [L('Soyouz TM-12 (Mir)', 'Soyuz TM-12 (Mir)'), 1991, 'mir'], ['STS-60', 1994, 'shuttle'], ['STS-88', 1998, 'shuttle'],
      [L('Soyouz TM-31 (Expédition 1)', 'Soyuz TM-31 (Expedition 1)'), 2000, 'iss'], [L('Soyouz TMA-6 (Expédition 11)', 'Soyuz TMA-6 (Expedition 11)'), 2005, 'iss']],
    first:L('« Dernier citoyen soviétique » : parti d\'URSS en 1991, il est resté 311 jours sur Mir et rentré en Russie. Membre du premier équipage résident de l\'ISS.', '“Last Soviet citizen”: he left the USSR in 1991, stayed 311 days on Mir and came home to Russia. Member of the first resident crew of the ISS.') },
  { id:'kononenko', wp:'Oleg_Kononenko', m:4, name:'Oleg Kononenko', g:'su', country:L('Russie', 'Russia'), agency:'Roscosmos', born:1964,
    time:[1110, 14, 57], flights:[[L('Soyouz TMA-12', 'Soyuz TMA-12'), 2008, 'iss'], [L('Soyouz TMA-03M', 'Soyuz TMA-03M'), 2011, 'iss'], [L('Soyouz TMA-17M', 'Soyuz TMA-17M'), 2015, 'iss'], [L('Soyouz MS-11', 'Soyuz MS-11'), 2018, 'iss'], [L('Soyouz MS-24', 'Soyuz MS-24'), 2023, 'iss']],
    first:L('Record du temps cumulé dans l\'espace : plus de 1 110 jours en cinq séjours sur l\'ISS.', 'Record for total time in space: over 1,110 days in five stays on the ISS.') },
  /* ---------------- États-Unis ---------------- */
  { id:'shepard', wp:'Alan_Shepard', m:5, name:'Alan Shepard', g:'us', country:USA_, agency:'NASA', born:1923, died:1998,
    time:[9, 0, 16], flights:[['Freedom 7 (Mercury)', 1961, 'mercury'], ['Apollo 14', 1971, 'apollo']],
    first:L('Premier Américain dans l\'espace (5 mai 1961, vol suborbital de 15 minutes), puis cinquième homme à marcher sur la Lune.', 'First American in space (5 May 1961, a 15-minute suborbital flight), then fifth man to walk on the Moon.') },
  { id:'glenn', wp:'John_Glenn', name:'John Glenn', g:'us', country:USA_, agency:'NASA', born:1921, died:2016,
    time:[9, 2, 39], approx:true, flights:[['Friendship 7 (Mercury)', 1962, 'mercury'], ['STS-95', 1998, 'shuttle']],
    first:L('Premier Américain en orbite (20 février 1962) ; il revole à 77 ans sur la navette, en 1998.', 'First American in orbit (20 February 1962); he flew again aged 77 on the Shuttle, in 1998.') },
  { id:'armstrong', wp:'Neil_Armstrong', pcredit:'NASA', m:3, name:'Neil Armstrong', g:'us', country:USA_, agency:'NASA', born:1930, died:2012,
    time:[8, 14, 12], flights:[['Gemini 8', 1966, 'gemini'], ['Apollo 11', 1969, 'apollo11']],
    first:L('Premier être humain à marcher sur la Lune, le 21 juillet 1969 (heure universelle).', 'First human to walk on the Moon, on 21 July 1969 (UTC).') },
  { id:'aldrin', wp:'Buzz_Aldrin', m:11, name:'Buzz Aldrin', g:'us', country:USA_, agency:'NASA', born:1930,
    time:[12, 1, 53], flights:[['Gemini 12', 1966, 'gemini'], ['Apollo 11', 1969, 'apollo11']],
    first:L('Deuxième homme sur la Lune, une vingtaine de minutes après Neil Armstrong.', 'Second man on the Moon, about twenty minutes after Neil Armstrong.') },
  { id:'collins', wp:'Michael_Collins_(astronaut)', m:7, name:'Michael Collins', g:'us', country:USA_, agency:'NASA', born:1930, died:2021,
    time:[11, 2, 4], flights:[['Gemini 10', 1966, 'gemini'], ['Apollo 11', 1969, 'apollo11']],
    first:L('Resté seul en orbite lunaire dans le module de commande Columbia pendant qu\'Armstrong et Aldrin marchaient sur la Lune.', 'Stayed alone in lunar orbit in the command module Columbia while Armstrong and Aldrin walked on the Moon.') },
  { id:'ride', wp:'Sally_Ride', m:6, name:'Sally Ride', g:'us', country:USA_, agency:'NASA', born:1951, died:2012,
    time:[14, 7, 46], flights:[['STS-7', 1983, 'shuttle'], ['STS-41-G', 1984, 'shuttle']],
    first:L('Première Américaine dans l\'espace, le 18 juin 1983.', 'First American woman in space, on 18 June 1983.') },
  { id:'bluford', wp:'Guion_Bluford', m:8, name:'Guion Bluford', g:'us', country:USA_, agency:'NASA', born:1942,
    time:[28, 16, 33], flights:[['STS-8', 1983, 'shuttle'], ['STS-61-A', 1985, 'shuttle'], ['STS-39', 1991, 'shuttle'], ['STS-53', 1992, 'shuttle']],
    first:L('Premier Afro-Américain dans l\'espace, le 30 août 1983.', 'First African American in space, on 30 August 1983.') },
  { id:'jemison', wp:'Mae_Jemison', name:'Mae Jemison', g:'us', country:USA_, agency:'NASA', born:1956,
    time:[7, 22, 30], flights:[['STS-47', 1992, 'shuttle']],
    first:L('Première Afro-Américaine dans l\'espace, en 1992 ; médecin et ingénieure.', 'First African-American woman in space, in 1992; a physician and engineer.') },
  { id:'ecollins', wp:'Eileen_Collins', m:2, name:'Eileen Collins', g:'us', country:USA_, agency:'NASA', born:1956,
    time:[36, 7, 11], flights:[['STS-63', 1995, 'shuttle'], ['STS-84', 1997, 'shuttle'], ['STS-93', 1999, 'shuttle'], ['STS-114', 2005, 'shuttle']],
    first:L('Première femme pilote (1995) puis première femme commandant (1999) de la navette spatiale.', 'First woman to pilot (1995) and then to command (1999) the Space Shuttle.') },
  { id:'whitson', wp:'Peggy_Whitson', name:'Peggy Whitson', g:'us', country:USA_, agency:L('NASA, puis Axiom Space', 'NASA, then Axiom Space'), born:1960,
    time:[695, 7, 4], flights:[['STS-111', 2002, 'iss'], [L('Soyouz TMA-11', 'Soyuz TMA-11'), 2007, 'iss'], [L('Soyouz MS-03', 'Soyuz MS-03'), 2016, 'iss'], ['Axiom 2', 2023, 'dragon'], ['Axiom 4', 2025, 'dragon']],
    first:L('Première femme commandant de l\'ISS (2007) ; record américain du temps cumulé dans l\'espace.', 'First woman to command the ISS (2007); American record for total time in space.') },
  { id:'williams', wp:'Sunita_Williams', name:'Sunita Williams', g:'us', country:USA_, agency:'NASA', born:1965,
    time:[608, 0, 19], flights:[['STS-116', 2006, 'iss'], [L('Soyouz TMA-05M', 'Soyuz TMA-05M'), 2012, 'iss'], ['Starliner (Crew Flight Test)', 2024, 'starliner']],
    first:L('Partie pour huit jours sur le premier vol habité de Starliner en 2024, elle est rentrée neuf mois plus tard à bord d\'un Crew Dragon.', 'Launched for eight days on Starliner\'s first crewed flight in 2024, she came home nine months later aboard a Crew Dragon.') },
  { id:'behnken', wp:'Robert_Behnken', m:3, name:'Robert Behnken', g:'us', country:USA_, agency:'NASA', born:1970,
    time:[93, 11, 42], flights:[['STS-123', 2008, 'shuttle'], ['STS-130', 2010, 'shuttle'], ['Demo-2', 2020, 'dragon']],
    first:L('Avec Douglas Hurley, premier équipage d\'un vaisseau privé (Crew Dragon de SpaceX), le 30 mai 2020.', 'With Douglas Hurley, first crew of a private spacecraft (SpaceX\'s Crew Dragon), on 30 May 2020.') },
  { id:'hurley', wp:'Douglas_Hurley', name:'Douglas Hurley', g:'us', country:USA_, agency:'NASA', born:1966,
    time:[92, 10, 38], flights:[['STS-127', 2009, 'shuttle'], ['STS-135', 2011, 'shuttle'], ['Demo-2', 2020, 'dragon']],
    first:L('Pilote du dernier vol de la navette (2011), puis commandant du premier vol habité de Crew Dragon (2020).', 'Pilot of the last Shuttle flight (2011), then commander of Crew Dragon\'s first crewed flight (2020).') },
  { id:'koch', wp:'Christina_Koch', name:'Christina Koch', g:'us', country:USA_, agency:'NASA', born:1979,
    time:[337, 15, 30], flights:[[L('Soyouz MS-12', 'Soyuz MS-12'), 2019, 'iss'], ['Artemis II', 2026, 'artemis2']],
    first:L('Plus long vol d\'une femme (328 jours, 2019-2020), première sortie dans l\'espace entre femmes, puis première femme à faire le tour de la Lune (Artemis II).', 'Longest flight by a woman (328 days, 2019–2020), first all-woman spacewalk, then first woman to fly around the Moon (Artemis II).') },
  { id:'glover', wp:'Victor_J._Glover', name:'Victor Glover', g:'us', country:USA_, agency:'NASA', born:1976,
    time:[176, 8, 1], flights:[['Crew-1', 2020, 'dragon'], ['Artemis II', 2026, 'artemis2']],
    first:L('Pilote d\'Artemis II : premier astronaute noir à voyager jusqu\'à la Lune.', 'Pilot of Artemis II: first Black astronaut to travel to the Moon.') },
  { id:'wiseman', wp:'Reid_Wiseman', m:5, name:'Reid Wiseman', g:'us', country:USA_, agency:'NASA', born:1975,
    time:[174, 9, 33], flights:[[L('Soyouz TMA-13M', 'Soyuz TMA-13M'), 2014, 'iss'], ['Artemis II', 2026, 'artemis2']],
    first:L('Commandant d\'Artemis II, premier vol habité autour de la Lune depuis Apollo 17 (1972).', 'Commander of Artemis II, the first crewed flight around the Moon since Apollo 17 (1972).') },
  /* ---------------- France ---------------- */
  { id:'chretien', wp:'Jean-Loup_Chrétien', m:6, name:'Jean-Loup Chrétien', g:'fr', country:'France', agency:'CNES', born:1938,
    time:[43, 11, 19], flights:[[L('Soyouz T-6 (Saliout 7)', 'Soyuz T-6 (Salyut 7)'), 1982, 'soyuz'], [L('Soyouz TM-7 (Mir)', 'Soyuz TM-7 (Mir)'), 1988, 'mir'], ['STS-86', 1997, 'shuttle']],
    first:L('Premier Français et premier Européen de l\'Ouest dans l\'espace (24 juin 1982) ; première sortie dans l\'espace d\'un astronaute ni américain ni soviétique (1988).', 'First Frenchman and first Western European in space (24 June 1982); first spacewalk by an astronaut neither American nor Soviet (1988).') },
  { id:'baudry', wp:'Patrick_Baudry', name:'Patrick Baudry', g:'fr', country:'France', agency:'CNES', born:1946,
    time:[7, 1, 38], flights:[['STS-51-G', 1985, 'shuttle']],
    first:L('Premier Français à bord de la navette spatiale américaine, en 1985.', 'First Frenchman aboard the US Space Shuttle, in 1985.') },
  { id:'cl-haignere', wp:'Claudie_Haigneré', m:8, name:'Claudie Haigneré', g:'fr', country:'France', agency:L('CNES, puis ESA', 'CNES, then ESA'), born:1957,
    time:[25, 14, 22], flights:[[L('Soyouz TM-24 (Mir)', 'Soyuz TM-24 (Mir)'), 1996, 'mir', 'Cassiopée', 'fr'], [L('Soyouz TM-33 (ISS)', 'Soyuz TM-33 (ISS)'), 2001, 'iss', 'Andromède', 'fr']],
    first:L('Première Française dans l\'espace (1996) et première Européenne à bord de l\'ISS (2001) ; médecin, puis ministre.', 'First French woman in space (1996) and first European woman aboard the ISS (2001); a physician, later a minister.') },
  { id:'jp-haignere', wp:'Jean-Pierre_Haigneré', name:'Jean-Pierre Haigneré', g:'fr', country:'France', agency:L('CNES, puis ESA', 'CNES, then ESA'), born:1948,
    time:[209, 12, 25], flights:[[L('Soyouz TM-17 (Mir)', 'Soyuz TM-17 (Mir)'), 1993, 'mir', 'Altaïr', 'fr'], [L('Soyouz TM-29 (Mir)', 'Soyuz TM-29 (Mir)'), 1999, 'mir', 'Perseus', 'fr']],
    first:L('Six mois sur Mir en 1999 (mission Perseus) : le plus long séjour d\'un Français avant Thomas Pesquet.', 'Six months on Mir in 1999 (Perseus mission): the longest stay by a Frenchman before Thomas Pesquet.') },
  { id:'eyharts', wp:'Léopold_Eyharts', name:'Léopold Eyharts', g:'fr', country:'France', agency:L('CNES, puis ESA', 'CNES, then ESA'), born:1957,
    time:[68, 21, 31], flights:[[L('Soyouz TM-27 (Mir)', 'Soyuz TM-27 (Mir)'), 1998, 'mir', 'Pégase', 'fr'], ['STS-122', 2008, 'iss']],
    first:L('A mis en service Columbus, le laboratoire européen de l\'ISS, en 2008.', 'Commissioned Columbus, the European laboratory of the ISS, in 2008.') },
  { id:'pesquet', wp:'Thomas_Pesquet', name:'Thomas Pesquet', g:'fr', country:'France', agency:'ESA', born:1978,
    time:[396, 11, 34], flights:[[L('Soyouz MS-03', 'Soyuz MS-03'), 2016, 'iss', 'Proxima', 'fr'], ['Crew-2', 2021, 'dragon', 'Alpha', 'fr']],
    first:L('Premier Français commandant de l\'ISS (2021) ; le Français qui a passé le plus de temps dans l\'espace.', 'First Frenchman to command the ISS (2021); the French astronaut with the most time in space.') },
  { id:'adenot', wp:'Sophie_Adenot', m:2, name:'Sophie Adenot', g:'fr', country:'France', agency:'ESA', born:1982,
    time:[237, 5, 18], flights:[['Crew-12', 2026, 'dragon']],
    first:L('Deuxième Française dans l\'espace (2026) et première Française à sortir dans le vide ; pilote d\'essai d\'hélicoptère.', 'Second French woman in space (2026) and first French woman to make a spacewalk; a helicopter test pilot.') },
  /* ---------------- autres pays d'Europe ---------------- */
  { id:'merbold', wp:'Ulf_Merbold', m:11, name:'Ulf Merbold', g:'eu', country:L('Allemagne', 'Germany'), agency:'ESA', born:1941,
    time:[49, 0, 0], approx:true, flights:[['STS-9 (Spacelab 1)', 1983, 'shuttle'], ['STS-42', 1992, 'shuttle'], [L('Soyouz TM-20 (Mir, Euromir 94)', 'Soyuz TM-20 (Mir, Euromir 94)'), 1994, 'mir']],
    first:L('Premier astronaute de l\'ESA et premier non-Américain à bord d\'un vaisseau américain (1983).', 'First ESA astronaut and first non-American aboard a US spacecraft (1983).') },
  { id:'cristoforetti', wp:'Samantha_Cristoforetti', m:11, name:'Samantha Cristoforetti', g:'eu', country:L('Italie', 'Italy'), agency:'ESA', born:1977,
    time:[370, 5, 45], flights:[[L('Soyouz TMA-15M', 'Soyuz TMA-15M'), 2014, 'iss', 'Futura', 'it'], ['Crew-4', 2022, 'dragon', 'Minerva', 'it']],
    first:L('Première Italienne dans l\'espace et première Européenne commandant de l\'ISS (2022).', 'First Italian woman in space and first European woman to command the ISS (2022).') },
  /* ---------------- Chine ---------------- */
  { id:'yang-liwei', wp:'Yang_Liwei', name:'Yang Liwei', g:'cn', country:L('Chine', 'China'), agency:L('Armée populaire de libération', 'People\'s Liberation Army'), born:1965,
    time:[0, 21, 22], flights:[['Shenzhou 5', 2003, null]],
    first:L('Premier Chinois dans l\'espace, le 15 octobre 2003 : la Chine devient le troisième pays à envoyer seul un humain en orbite.', 'First Chinese in space, on 15 October 2003: China became the third country to put a human in orbit on its own.') },
  { id:'liu-yang', wp:'Liu_Yang_(astronaut)', name:'Liu Yang', g:'cn', country:L('Chine', 'China'), agency:L('Armée populaire de libération', 'People\'s Liberation Army'), born:1978,
    time:[195, 0, 50], flights:[['Shenzhou 9', 2012, null], [L('Shenzhou 14 (Tiangong)', 'Shenzhou 14 (Tiangong)'), 2022, 'tiangong']],
    first:L('Première Chinoise dans l\'espace, en 2012.', 'First Chinese woman in space, in 2012.') },
  { id:'wang-yaping', wp:'Wang_Yaping', name:'Wang Yaping', g:'cn', country:L('Chine', 'China'), agency:L('Armée populaire de libération', 'People\'s Liberation Army'), born:1980,
    time:[197, 0, 1], flights:[['Shenzhou 10', 2013, null], [L('Shenzhou 13 (Tiangong)', 'Shenzhou 13 (Tiangong)'), 2021, 'tiangong']],
    first:L('Première Chinoise à sortir dans l\'espace (novembre 2021) ; a donné des cours en direct depuis l\'orbite.', 'First Chinese woman to make a spacewalk (November 2021); gave live lessons from orbit.') },
  /* ---------------- autres pays ---------------- */
  { id:'tamayo', wp:'Arnaldo_Tamayo_Méndez', lang:'es', name:'Arnaldo Tamayo Méndez', g:'oth', country:'Cuba', agency:L('Programme Interkosmos', 'Interkosmos programme'), born:1942,
    time:[7, 20, 43], flights:[[L('Soyouz 38 (Saliout 6)', 'Soyuz 38 (Salyut 6)'), 1980, 'soyuz']],
    first:L('Premier Cubain, premier Latino-Américain et première personne d\'ascendance africaine dans l\'espace (1980).', 'First Cuban, first Latin American and first person of African descent in space (1980).') },
  { id:'sharma', wp:'Rakesh_Sharma', nophoto:'portrait de 1984 versé sur Commons comme « œuvre personnelle » par un tiers, domaine public non établi', name:'Rakesh Sharma', g:'oth', country:L('Inde', 'India'), agency:L('Armée de l\'air indienne (Interkosmos)', 'Indian Air Force (Interkosmos)'), born:1949,
    time:[7, 21, 40], flights:[[L('Soyouz T-11 (Saliout 7)', 'Soyuz T-11 (Salyut 7)'), 1984, 'soyuz']],
    first:L('Premier Indien dans l\'espace, en 1984.', 'First Indian in space, in 1984.') },
  { id:'shukla', wp:'Shubhanshu_Shukla', name:'Shubhanshu Shukla', g:'oth', country:L('Inde', 'India'), agency:'ISRO', born:1985,
    time:[20, 2, 59], flights:[['Axiom 4', 2025, 'dragon']],
    first:L('Premier Indien à bord de l\'ISS (2025), quarante et un ans après Rakesh Sharma.', 'First Indian aboard the ISS (2025), forty-one years after Rakesh Sharma.') },
  { id:'wakata', wp:'Koichi_Wakata', m:1, name:'Koichi Wakata', g:'oth', country:L('Japon', 'Japan'), agency:'JAXA', born:1963,
    time:[504, 18, 33], flights:[['STS-72', 1996, 'shuttle'], ['STS-92', 2000, 'shuttle'], ['STS-119', 2009, 'iss'], [L('Soyouz TMA-11M', 'Soyuz TMA-11M'), 2013, 'iss'], ['Crew-5', 2022, 'dragon']],
    first:L('Premier Japonais commandant de l\'ISS (2014) ; cinq vols sur trois vaisseaux différents.', 'First Japanese commander of the ISS (2014); five flights on three different spacecraft.') },
  { id:'hadfield', wp:'Chris_Hadfield', m:11, name:'Chris Hadfield', g:'oth', country:'Canada', agency:L('Agence spatiale canadienne', 'Canadian Space Agency'), born:1959,
    time:[165, 16, 18], flights:[['STS-74 (Mir)', 1995, 'shuttle'], ['STS-100', 2001, 'shuttle'], [L('Soyouz TMA-07M', 'Soyuz TMA-07M'), 2012, 'iss']],
    first:L('Premier Canadien à sortir dans l\'espace (2001) et premier commandant canadien de l\'ISS (2013).', 'First Canadian to make a spacewalk (2001) and first Canadian commander of the ISS (2013).') },
  { id:'hansen', wp:'Jeremy_Hansen', m:4, name:'Jeremy Hansen', g:'oth', country:'Canada', agency:L('Agence spatiale canadienne', 'Canadian Space Agency'), born:1976,
    time:[9, 1, 32], flights:[['Artemis II', 2026, 'artemis2']],
    first:L('Premier non-Américain à voyager jusqu\'à la Lune, sur Artemis II en 2026 (son premier vol).', 'First non-American to travel to the Moon, on Artemis II in 2026 (his first flight).') }
];
ASTRONAUTS.forEach(function(a){ a.ref = WP(a.wp); });
