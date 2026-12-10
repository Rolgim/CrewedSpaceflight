/* Frise commune (page d'accueil, piste e) : une entrée par véhicule ou station, tirée du registre MISSIONS.
   Période : premier et dernier vol habité (stations : lancement du premier module et rentrée) ; étapes : les vols de CREWS.
   Lu seulement par socle/data/timeline.js au moment de la construction (écrit data/timeline.json) ; pas chargé par la page. */
function TIMELINE(){
  var MOON = { apollo:1, orion:1 };
  return MISSIONS.map(function(m){
    return { id:m.id, name:m.name, short:m.short, start:m.first, end:m.last || null, src:m.refs[m.firstRef], endSrc:m.last ? m.refs[m.lastRef] : null,
      agency:m.agency, targets:MOON[m.id] ? ['moon', 'orbit'] : ['orbit'],
      events:m.crews.filter(function(c){ return c.d !== m.first; }).map(function(c){ return { date:c.d, label:c.f, src:m.refs[c.ref || 'wp'] }; }) };
  });
}
