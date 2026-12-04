/* =================================================================
   VUES D'ENSEMBLE — « Comparer » (tableaux), « Chronologie » (frise des périodes de service) et les vols racontés étape par étape
   (Apollo 11, Artemis II : src/data-flights.js). Tout part de MISSIONS (src/data-crewed.js) et de FLIGHTS.
   Views.page(route) -> HTML ou null ; Views.mount(route) après insertion.
================================================================= */
var Views = (function(){
'use strict';
var T = function(s){ return OBS_T(s); };
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function n(v, d){ if (v == null) return '—'; var s = (d != null ? v.toFixed(d) : String(v)); if (OBS_LANG === 'en') return s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return s.replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function src(refs, k){ var r = k && refs[k]; return r ? ' <a class="src" href="' + esc(r.u) + '" rel="noopener" target="_blank" title="' + esc(r.t) + '">' + esc(r.p) + '</a>' : ''; }
function approx(o){ return o && o.approx ? '≈ ' : ''; }
function date(s){ var d = new Date(s + (s.length === 10 ? 'T00:00:00Z' : '')); return d.toLocaleDateString(OBS_LANG === 'en' ? 'en-GB' : 'fr-FR', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }); }

/* ---------- familles : URSS puis Russie, États-Unis, international, Chine ; puis par début de service ---------- */
var GROUPS = [['su', L('URSS et Russie', 'USSR and Russia')], ['us', L('États-Unis', 'United States')], ['int', L('International', 'International')], ['cn', L('Chine', 'China')]];
var GI = {}; GROUPS.forEach(function(g, i){ GI[g[0]] = i; });
MISSIONS.sort(function(a, b){ return (GI[a.group] - GI[b.group]) || (a.first < b.first ? -1 : a.first > b.first ? 1 : 0); });
function groupName(id){ for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][0] === id) return GROUPS[i][1]; return ''; }
function byGroup(list){ var out = []; (list || MISSIONS).forEach(function(m){ var l = out[out.length - 1]; if (!l || l[0] !== m.group) out.push(l = [m.group, []]); l[1].push(m); }); return out; }
function grpRow(g, k){ return '<tr class="grp"><th scope="colgroup" colspan="' + k + '">' + esc(groupName(g)) + '</th></tr>'; }
function links(t){ return typeof LaunchLinks !== 'undefined' ? LaunchLinks.html(esc(t)) : esc(t); }

/* ---------- Comparer ---------- */
function dim(m, k, unit, d){ var x = m.dims[k]; return x ? approx(x) + n(x.v, d) + ' ' + unit + src(m.refs, x.ref) : '—'; }
function comparer(){
  var ships = MISSIONS.filter(function(m){ return m.kind !== 'station'; }), st = MISSIONS.filter(function(m){ return m.kind === 'station'; });
  var head = function(c){ return '<thead><tr>' + c.map(function(x, i){ return '<th scope="col"' + (i && i < c.length - 1 ? ' class="num"' : '') + '>' + x + '</th>'; }).join('') + '</tr></thead>'; };
  var rowS = function(m){ return '<tr><th scope="row"><a href="#' + m.id + '">' + esc(m.name) + '</a></th><td class="num">' + m.crew + '</td><td class="num">' + dim(m, 'len', 'm') + '</td><td class="num">' + dim(m, 'd', 'm') + '</td><td class="num">' + dim(m, 'mass', 't') + '</td><td class="num">' + dim(m, 'vol', 'm³') + '</td><td>' + links(m.launchers) + '</td></tr>'; };
  var cols = [L('Véhicule', 'Vehicle'), L('Équipage', 'Crew'), L('Longueur', 'Length'), L('Diamètre', 'Diameter'), L('Masse', 'Mass'), L('Volume habitable', 'Habitable volume'), L('Lanceurs', 'Launchers')];
  var colsSt = [L('Station', 'Station'), L('Équipage', 'Crew'), L('Longueur', 'Length'), L('Largeur', 'Width'), L('Masse', 'Mass'), L('Volume pressurisé', 'Pressurised volume'), L('Lanceurs', 'Launchers')];
  /* volumes habitables à la même échelle : un carré par m³ arrondi, pour les vaisseaux dont le volume est cité */
  var vb = ships.filter(function(m){ return m.dims.vol; }).map(function(m){ var v = m.dims.vol.v, w = Math.sqrt(v) * 26;
    return '<div class="vol"><div class="vol-sq" style="width:' + w.toFixed(0) + 'px;height:' + w.toFixed(0) + 'px"></div><div class="vol-l"><a href="#' + m.id + '">' + esc(m.short) + '</a><br>' + approx(m.dims.vol) + n(v) + ' m³</div></div>'; }).join('');
  return '<div class="sk full"><h2>' + L('Comparer', 'Compare') + '</h2>' +
    '<p class="lead">' + L('Les véhicules habités côte à côte : équipage, dimensions, masse, volume et lanceurs. Un nom de lanceur souligné mène à sa page sur le site Lanceurs.', 'The crewed vehicles side by side: crew, dimensions, mass, volume and launchers. An underlined launcher name leads to its page on the Launchers site.') + '</p>' +
    '<h3>' + L('Vaisseaux', 'Spacecraft') + '</h3><div class="tab-wrap"><table class="sk-table cmp-tab">' + head(cols) + '<tbody>' + byGroup(ships).map(function(G){ return grpRow(G[0], 7) + G[1].map(rowS).join(''); }).join('') + '</tbody></table></div>' +
    '<p class="note">' + L('Longueur et diamètre du vaisseau complet en vol (capsule et module de service) ; navette : longueur et envergure de l\'orbiteur. Masse au lancement. Volume habitable de la capsule, quand la source le donne (Soyouz : module orbital et capsule).', 'Length and diameter of the complete spacecraft in flight (capsule and service module); Shuttle: length and wingspan of the orbiter. Launch mass. Habitable volume of the capsule, where the source gives it (Soyuz: orbital module and capsule).') + '</p>' +
    '<figure class="vol-fig" role="group" aria-label="' + L('Volumes habitables à la même échelle', 'Habitable volumes at the same scale') + '">' + vb + '</figure>' +
    '<p class="note">' + L('Chaque carré a une surface proportionnelle au volume habitable (schéma).', 'Each square has an area proportional to the habitable volume (diagram).') + '</p>' +
    '<h3>' + L('Stations', 'Stations') + '</h3><div class="tab-wrap"><table class="sk-table cmp-tab">' + head(colsSt) + '<tbody>' + st.map(rowS).join('') + '</tbody></table></div>' +
    '<p class="note">' + L('Tiangong : longueur et diamètre du module central Tianhe seul.', 'Tiangong: length and diameter of the Tianhe core module alone.') + '</p></div>';
}

/* ---------- Chronologie ---------- */
function chrono(){
  var GR = byGroup(), Lm = MISSIONS;
  /* la frise prend toute la largeur de la page et, si possible, toute la hauteur visible sous le titre (une unité SVG = un pixel) */
  var pg = document.getElementById('page'), cs = pg && getComputedStyle(pg), W = 900, hAv = 600;
  if (pg && pg.clientWidth){ W = pg.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); hAv = window.innerHeight - pg.getBoundingClientRect().top - 190; }
  W = Math.max(600, Math.round(W));
  var y0 = 1960, y1 = new Date().getUTCFullYear() + 1, left = 150, right = 20, gH = 30, top = 26;
  var rowH = Math.max(30, Math.min(56, Math.floor((hAv - top - GR.length * gH) / Lm.length)));
  var X = function(d){ var t = typeof d === 'string' ? (+d.slice(0, 4) + ((+d.slice(5, 7) || 1) - 1) / 12) : d; return left + (t - y0) / (y1 - y0) * (W - left - right); };
  var H = top + Lm.length * rowH + GR.length * gH + 4, g = '';
  for (var y = y0; y <= y1; y += 10){ g += '<line class="fl-grid" x1="' + X(y).toFixed(1) + '" x2="' + X(y).toFixed(1) + '" y1="' + (top - 6) + '" y2="' + (H - 6) + '"/><text class="fl-year" x="' + X(y).toFixed(1) + '" y="' + (top - 10) + '" text-anchor="middle">' + y + '</text>'; }
  var today = new Date().toISOString().slice(0, 10), yy = top;
  GR.forEach(function(G){
    yy += gH; g += '<text class="fl-grp" x="0" y="' + (yy - 9) + '">' + esc(groupName(G[0])) + '</text><line class="fl-gl" x1="0" x2="' + (W - right) + '" y1="' + (yy - 4) + '" y2="' + (yy - 4) + '"/>';
    G[1].forEach(function(m){
      var c = yy + 14, a = X(m.first), b = X(m.last || today);
      g += '<a href="#' + m.id + '"><text class="fl-lab" x="' + (left - 10) + '" y="' + (c + 4) + '" text-anchor="end">' + esc(m.short) + '</text></a>' +
        '<rect class="fl-bar' + (m.last ? ' off' : '') + '" x="' + a.toFixed(1) + '" y="' + (c - 5) + '" width="' + Math.max(3, b - a).toFixed(1) + '" height="10"><title>' + esc(m.name) + '</title></rect>' +
        '<circle class="fl-mark" cx="' + a.toFixed(1) + '" cy="' + c + '" r="5"/>';
      yy += rowH;
    });
  });
  var rows = GR.map(function(G){ return grpRow(G[0], 4) + G[1].map(function(m){
    return '<tr><th scope="row"><a href="#' + m.id + '">' + esc(m.name) + '</a></th><td>' + esc(m.agency) + '</td><td>' + esc(date(m.first)) + src(m.refs, m.firstRef) + '</td><td>' + (m.last ? esc(date(m.last)) + src(m.refs, m.lastRef) : L('en service', 'in service')) + '</td></tr>'; }).join(''); }).join('');
  return '<div class="sk full"><h2>' + L('Chronologie', 'Timeline') + '</h2><p class="lead">' + L('La période de service de chaque véhicule : du premier au dernier vol habité pour les vaisseaux, du lancement du premier module à la rentrée pour les stations.', 'The service period of each vehicle: from the first to the last crewed flight for spacecraft, from the launch of the first module to re-entry for stations.') + '</p>' +
    '<figure class="fl-fig"><svg viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + W + 'px" role="group" aria-label="' + L('Frise des véhicules habités', 'Timeline of the crewed vehicles') + '">' + g + '</svg></figure>' +
    '<p class="note">' + L('Barre foncée : en service ; barre claire : retiré. Point de couleur : début de service.', 'Dark bar: in service; light bar: retired. Coloured dot: start of service.') + '</p>' +
    '<div class="tab-wrap"><table class="sk-table cmp-tab"><thead><tr><th scope="col">' + L('Véhicule', 'Vehicle') + '</th><th scope="col">' + L('Agence, constructeur', 'Agency, builder') + '</th><th scope="col">' + L('Début', 'Start') + '</th><th scope="col">' + L('Fin', 'End') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
}

/* ---------- vols racontés étape par étape ---------- */
/* tracé du schéma Terre-Lune : morceaux paramétrés, s de 0 à 1 ; ce n'est pas une trajectoire calculée */
var E = [110, 160], MO = [640, 150];
function bez(a, c, b, u){ var v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; }
function circ(o, r, t){ return [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)]; }
var PATHS = {
  lunar:[ [0.10, function(u){ return circ(E, 50, -Math.PI / 2 + u * 2 * Math.PI); }],
    [0.45, function(u){ return bez([E[0], E[1] - 50], [380, 10], [MO[0], MO[1] - 30], u); }],
    [0.70, function(u){ return circ(MO, 30, -Math.PI / 2 + u * 3 * Math.PI); }],
    [1.00, function(u){ return bez([MO[0], MO[1] + 30], [380, 300], [E[0] + 26, E[1] + 26], u); }] ],
  freereturn:[ [0.12, function(u){ return [E[0] + 70 * Math.cos(Math.PI / 2 + u * 2 * Math.PI) + 20, E[1] + 50 * Math.sin(Math.PI / 2 + u * 2 * Math.PI)]; }],
    [0.42, function(u){ return bez([E[0] + 20, E[1] + 50], [380, 230], [MO[0] - 12, MO[1] - 36], u); }],
    [0.58, function(u){ var a = -1.88 + u * 3.76; return circ(MO, 38, a); }],
    [1.00, function(u){ return bez([MO[0] - 12, MO[1] + 36], [380, 90], [E[0], E[1] - 34], u); }] ]   /* aller et retour se croisent : le « 8 » du retour libre */
};
function at(kind, s){ var P = PATHS[kind], a = 0; for (var i = 0; i < P.length; i++){ if (s <= P[i][0] + 1e-9 || i === P.length - 1) return P[i][1](Math.min(1, Math.max(0, (s - a) / (P[i][0] - a)))); a = P[i][0]; } }
var FS = {};   /* étape choisie de chaque vol */
function flightSvg(f, k){
  var d = '', N = 400; for (var i = 0; i <= N; i++){ var p = at(f.path, i / N); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  var dots = f.steps.map(function(s, i){ var p = at(f.path, s.pos); return '<circle class="st-dot' + (i === k ? ' on' : '') + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (i === k ? 8 : 5) + '"/>' +
    '<text class="st-n" x="' + p[0].toFixed(1) + '" y="' + (p[1] + 3.5).toFixed(1) + '" text-anchor="middle">' + (i === k ? i + 1 : '') + '</text>'; }).join('');
  return '<svg viewBox="0 0 760 310" role="img" aria-label="' + esc(L('Schéma du vol ', 'Diagram of the flight ') + f.name + ' : ' + L('étape ', 'step ') + (k + 1) + ', ' + f.steps[k].title) + '">' +
    '<circle class="fx-earth" cx="' + E[0] + '" cy="' + E[1] + '" r="34"/><text class="fx-lab" x="' + E[0] + '" y="' + (E[1] + 60 + 20) + '" text-anchor="middle">' + L('Terre', 'Earth') + '</text>' +
    '<circle class="fx-moon" cx="' + MO[0] + '" cy="' + MO[1] + '" r="12"/><text class="fx-lab" x="' + MO[0] + '" y="' + (MO[1] + 62) + '" text-anchor="middle">' + L('Lune', 'Moon') + '</text>' +
    '<path class="fx-path" d="' + d + '"/>' + dots + '</svg>';
}
function elapsed(f, s){ var ms = Date.parse(s.t) - Date.parse(f.steps[0].t), h = Math.round(ms / 36e5), j = Math.floor(h / 24);
  return 'T+ ' + (j ? j + L(' j ', ' d ') : '') + (h % 24) + ' h'; }
function utc(s){ var d = new Date(s.t); return (s.approx ? '≈ ' : '') + d.toLocaleString(OBS_LANG === 'en' ? 'en-GB' : 'fr-FR', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit', timeZone:'UTC' }) + (OBS_LANG === 'en' ? ' UTC' : ' TU'); }
function flightBody(f){
  var k = FS[f.id] || 0, s = f.steps[k];
  return '<div class="fx-grid"><figure class="fx-fig">' + flightSvg(f, k) + '<figcaption>' + L('Schéma de principe : ni les distances, ni les tailles, ni la forme exacte du trajet ne sont à l\'échelle. Les dates et heures des étapes viennent de la source citée.', 'Principle diagram: neither distances, sizes nor the exact shape of the path are to scale. The step dates and times come from the cited source.') + '</figcaption></figure><div class="fx-side">' +
    '<div class="st-nav"><button class="m-b" data-step="' + (k - 1) + '"' + (k ? '' : ' disabled') + '>' + L('◀ Étape précédente', '◀ Previous step') + '</button><span class="st-count">' + L('Étape ', 'Step ') + (k + 1) + ' / ' + f.steps.length + '</span>' +
    '<button class="m-b" data-step="' + (k + 1) + '"' + (k < f.steps.length - 1 ? '' : ' disabled') + '>' + L('Étape suivante ▶', 'Next step ▶') + '</button></div>' +
    '<div class="st-card" aria-live="polite"><div class="st-time">' + esc(utc(s)) + ' · ' + esc(elapsed(f, s)) + '</div><h3>' + esc(s.title) + '</h3><p>' + links(s.text) + src(f.refs, s.ref) + '</p></div>' +
    '<ol class="st-list">' + f.steps.map(function(x, i){ return '<li><button data-step="' + i + '" aria-current="' + (i === k ? 'step' : 'false') + '"><span class="st-i">' + (i + 1) + '</span><span>' + esc(x.title) + '<small>' + esc(utc(x)) + '</small></span></button></li>'; }).join('') + '</ol></div></div>';
}
function flightPage(f){
  var v = MISSIONS.filter(function(m){ return m.id === f.vehicle; })[0];
  return '<div class="sk full flight" data-flight="' + f.id + '"><h2>' + esc(f.name) + '</h2><p class="lead">' + esc(f.lead) + '</p>' +
    '<div id="fx-body">' + flightBody(f) + '</div>' +
    '<h3>' + L('En bref', 'In brief') + '</h3><table class="sk-table"><tbody>' + f.facts.map(function(r){ return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + links(OBS_NUM(r[1])) + src(f.refs, r[2]) + '</td></tr>'; }).join('') + '</tbody></table>' +
    (v ? '<button class="cta" data-go="' + v.id + '">' + esc(v.name) + '<small>' + L('Le vaisseau en 3D, module par module.', 'The spacecraft in 3D, module by module.') + '</small></button>' : '') + '</div>';
}
function flight(id){ for (var i = 0; i < FLIGHTS.length; i++) if (FLIGHTS[i].id === id) return FLIGHTS[i]; return null; }
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('.flight [data-step]'); if (!b || b.disabled) return;
  var f = flight(b.closest('.flight').getAttribute('data-flight')); if (!f) return;
  FS[f.id] = Math.max(0, Math.min(f.steps.length - 1, +b.getAttribute('data-step')));
  document.getElementById('fx-body').innerHTML = flightBody(f);
  var nb = document.querySelector('.flight [data-step="' + FS[f.id] + '"][aria-current]') || document.querySelector('.st-card'); if (nb && nb.focus) nb.focus();
});

var PAGES = { comparer:comparer, chronologie:chrono };
/* la frise se recalcule à la taille de la fenêtre */
var rz = 0;
window.addEventListener('resize', function(){ clearTimeout(rz); rz = setTimeout(function(){ var f = document.querySelector('#page .fl-fig'); if (f && window.__ln) window.__ln.route(); }, 200); });
return {
  groupName:groupName, byGroup:byGroup,
  flights:FLIGHTS,
  page:function(r){ var f = flight(r); return f ? flightPage(f) : PAGES[r] ? PAGES[r]() : null; },
  mount:function(){}
};
})();
