/* =================================================================
   APPLICATION — en-tête, routage par ancre, page d'un véhicule (vue 3D + panneau).
   Reprise du site Lanceurs (src/app.js là-bas). Tout part de MISSIONS (src/data-crewed.js).
   En plus : onglet « Équipages », curseur d'années des stations (pièces datées, Viewer.parts) et onglet « Position »
   (position du jour calculée par SGP4 à partir des éléments orbitaux de data/tle.json, comme EarthObservers).
   Pages d'ensemble (Comparer, Chronologie, vols racontés) : src/views.js.
================================================================= */
(function(){
'use strict';
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
/* titre et maison de l'en-tête : page d'accueil commune des sites (https://rolgim.github.io/), dans la même langue */
document.querySelectorAll('.hub-link, .home-link').forEach(function(a){ a.href = 'https://rolgim.github.io/#' + OBS_LANG; });
function launcher(id){ for (var i = 0; i < MISSIONS.length; i++) if (MISSIONS[i].id === id) return MISSIONS[i]; return null; }
var T = OBS_T;
/* anglais : nom court et note de la maquette (champs que socle/page/i18n.js ne reprend pas) */

function isDark(){ var a = document.documentElement.getAttribute('data-theme'); return a ? a === 'dark' : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }
(function(){ try { var v = localStorage.getItem('cs-theme'); if (v === 'dark' || v === 'light') document.documentElement.setAttribute('data-theme', v); } catch(e){} })();

/* vues d'ensemble : boutons fixes en haut à droite, même graisse quel que soit l'état */
var VIEWS = [['vehicules', L('Véhicules', 'Vehicles')], ['astronautes', L('Astronautes', 'Astronauts')], ['comparer', L('Comparer', 'Compare')], ['chronologie', L('Chronologie', 'Timeline')], ['apollo11', 'Apollo 11'], ['artemis2', 'Artemis II']];
function renderHeader(route){
  var cur = launcher(route);
  /* deux rangées, comme Observatories et les sondes : les nations (filtrent), puis les véhicules de la nation choisie.
     La nation du véhicule affiché porte un point de couleur ; changer de nation ne change pas de page. */
  if (cur && !window.CR_GROUP_LOCK) window.CR_GROUP = cur.group;
  var sg = window.CR_GROUP || (cur && cur.group);
  $('tabs').innerHTML = cur ? '<div class="drow" role="group" aria-label="' + L('Nation', 'Nation') + '">' + Views.byGroup().map(function(G){
    var n = Views.groupName(G[0]);
    return '<button class="dsel' + (G[0] === cur.group ? ' cur' : '') + '" data-group="' + G[0] + '" aria-pressed="' + (G[0] === sg) + '"><span class="dl">' + esc(n) + '</span><span class="ds">' + esc(n) + '</span><span class="dn">' + G[1].length + '</span></button>';
  }).join('') + '</div><div class="trow" role="tablist" aria-label="' + L('Véhicules', 'Vehicles') + '">' + MISSIONS.filter(function(m){ return m.group === sg; }).map(function(m){
    return '<button class="tab" role="tab" data-go="' + m.id + '" aria-selected="' + (m === cur) + '">' + esc(m.short || m.name) + '<small>' + esc(m.year || '') + '</small></button>';
  }).join('') + '</div>' : '';
  $('views').innerHTML = '<div class="views">' + VIEWS.map(function(v){
    var on = route === v[0] || (v[0] === 'vehicules' && cur);
    return '<button class="vbtn" data-go="' + v[0] + '" aria-pressed="' + !!on + '">' + esc(v[1]) + '</button>';
  }).join('') + '</div>';
  var ll = OBS_LANG === 'en' ? 'Lire en français' : 'Read in English';
  var h = '<button class="tab util lang" id="b-lang" title="' + ll + '" aria-label="' + ll + '" lang="' + (OBS_LANG === 'en' ? 'fr' : 'en') + '"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7.6"/><path d="M2.4 10h15.2M10 2.4c2.2 2.1 3.3 4.6 3.3 7.6s-1.1 5.5-3.3 7.6M10 2.4C7.8 4.5 6.7 7 6.7 10s1.1 5.5 3.3 7.6"/></svg><span>' + (OBS_LANG === 'en' ? 'FR' : 'EN') + '</span></button>';
  var dk = isDark(), lab = T(dk ? 'Passer au thème clair' : 'Passer au thème sombre');
  h += '<button class="tab util theme" id="b-theme" title="' + lab + '" aria-label="' + lab + '"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">' +
       (dk ? '<circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2.2M10 16v2.2M1.8 10H4M16 10h2.2M4.2 4.2l1.6 1.6M14.2 14.2l1.6 1.6M4.2 15.8l1.6-1.6M14.2 5.8l1.6-1.6"/>'
           : '<path d="M16.6 12.1A7 7 0 0 1 7.9 3.4a7 7 0 1 0 8.7 8.7z" stroke-linejoin="round"/>') + '</svg></button>';
  $('utils').innerHTML = h;
}

/* ---------- page d'un lanceur ---------- */
var CREDITS_URL = 'https://github.com/Rolgim/CrewedSpaceflight/blob/main/CREDITS.md';
function src(m, k){
  var r = k && m.refs && m.refs[k];
  return r ? ' <a class="src" href="' + esc(r.u) + '" rel="noopener" target="_blank" title="' + esc(r.t) + '">' + esc(r.p) + '</a>' : '';
}
function fiche(m){
  var h = '<p class="desc">' + LaunchLinks.html(esc(m.desc || '')) + '</p>';
  (m.sections || []).forEach(function(sec){
    h += '<h3>' + esc(sec.title) + '</h3><table class="sk-table"><tbody>' + sec.rows.map(function(r){
      return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + LaunchLinks.html(esc(OBS_NUM(r[1]))) + src(m, r[2]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  });
  h += '<h3>' + L('Lanceurs', 'Launchers') + '</h3><p>' + LaunchLinks.html(esc(m.launchers)) + '</p>';
  var fl = Views.flights.filter(function(f){ return f.vehicle === m.id; });
  return h + '<p class="note">' + L('Valeurs vérifiées le', 'Values checked on') + ' ' + esc(m.checked) + '. ' + L('« ≈ » : valeur approchée. Un nom de lanceur souligné mène à sa page sur le site Lanceurs.', '“≈”: approximate value. An underlined launcher name leads to its page on the Launchers site.') + '</p>' +
    fl.map(function(f){ return '<button class="cta" data-go="' + f.id + '">' + esc(f.name) + '<small>' + L('Le vol raconté étape par étape.', 'The flight told step by step.') + '</small></button>'; }).join('') +
    '<button class="cta" data-go="comparer">' + L('Comparer', 'Compare') + '<small>' + L('Tous les véhicules habités : équipage, dimensions, masse, lanceurs.', 'All crewed vehicles: crew, dimensions, mass, launchers.') + '</small></button>';
}
function partsHtml(m, sel){
  return '<ul class="parts">' + m.parts.map(function(p){
    var on = p.key === sel;
    return '<li class="part' + (on ? ' on' : '') + (p.date && MS.year && +p.date.slice(0, 4) > MS.year ? ' later' : '') + '"><button data-part="' + p.key + '" aria-expanded="' + on + '">' + esc(p.name) + (p.date ? ' <small>' + p.date.slice(0, 4) + '</small>' : '') + '</button>' +
      (on ? '<div class="part-body"><p>' + esc(p.desc) + '</p>' + (p.facts.length ? '<ul>' + p.facts.map(function(f){ return '<li>' + esc(OBS_NUM(f[0])) + src(m, f[1]) + '</li>'; }).join('') + '</ul>' : '') + '</div>' : '') + '</li>';
  }).join('') + '</ul>' + modelNote(m);
}
/* fond de la vue 3D (backdrop du registre ou VIEWER_BACKDROP, socle/page/viewer.js) : ce qu'il montre et d'où viennent les images */
function bgNote(m){
  var b = m.backdrop || VIEWER_BACKDROP, moon = b === 'moon' || b.body === 'moon';
  var where = b === 'moon' ? L('la Lune vue d\'environ 110 km d\'altitude, en orbite lunaire, et la Terre au loin', 'the Moon seen from about 110 km up, in lunar orbit, and the Earth in the distance')
    : moon ? L('la Lune au survol d\'Artemis II, à 6 545 km de sa surface, et la Terre au loin', 'the Moon at the Artemis II flyby, 6,545 km from its surface, and the Earth in the distance')
    : L('la Terre vue d\'environ 400 km d\'altitude, en orbite basse', 'the Earth seen from about 400 km up, in low orbit');
  return '<p class="note">' + L('Fond : ', 'Background: ') + where + ' (' + (moon ? L('Lune : Solar System Scope, CC BY 4.0 ; Terre : NASA, domaine public', 'Moon: Solar System Scope, CC BY 4.0; Earth: NASA, public domain') : L('image NASA, domaine public', 'NASA image, public domain')) + ')' +
    L(' ; étoiles décoratives, placées au hasard. Altitude et taille apparente des astres à l\'échelle, pas le véhicule ; le sol défile plus vite qu\'en réalité.', '; decorative stars, placed at random. Altitude and apparent size of the bodies to scale, not the vehicle; the ground moves faster than in reality.') + '</p>';
}
function modelNote(m){
  return bgNote(m) + (m.file ? '<p class="note">' + T('Maquette') + ' : <a href="' + esc(m.model.u) + '" rel="noopener" target="_blank">' + esc(m.model.src) + '</a> · ' + T('Licence') + ' : ' + esc(m.model.license) + ' · <a href="' + CREDITS_URL + '" rel="noopener" target="_blank">' + T('registre des crédits') + '</a>' + (m.model.note ? '<br>' + esc(m.model.note) : '') + '</p>'
    : '');
}
var MS = { tab:'fiche', part:null, explode:0, year:0, run:!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) };
/* stations : années où des éléments datés arrivent ; curseur de la première à l'année en cours */
function years(m){ var d = m.parts.filter(function(p){ return p.date; }); if (d.length < 2) return null;
  var y0 = Math.min.apply(null, d.map(function(p){ return +p.date.slice(0, 4); })); return [y0, new Date().getUTCFullYear()]; }
function visibleKeys(m){ return MS.year ? m.parts.filter(function(p){ return !p.date || +p.date.slice(0, 4) <= MS.year; }).map(function(p){ return p.key; }) : null; }
function yearLabel(m){ var k = visibleKeys(m), n = k ? k.length : m.parts.length;
  return (MS.year || years(m)[1]) + ' · ' + n + ' ' + L(n > 1 ? 'éléments' : 'élément', n > 1 ? 'elements' : 'element'); }
function tabs(m){ var t = ['fiche']; if (m.parts.length > 1) t.push('parts'); if (m.crews.length) t.push('crews'); if (m.norad) t.push('pos'); return t; }
var TABN = { fiche:L('Fiche', 'Facts'), parts:L('Modules', 'Modules'), crews:L('Équipages', 'Crews'), pos:L('Position', 'Position') };
function launcherPage(m){
  if (MS.mid !== m.id){ MS.part = null; MS.mid = m.id; MS.year = 0; if (tabs(m).indexOf(MS.tab) < 0) MS.tab = 'fiche'; }   /* le module choisi ne passe pas d'un véhicule à l'autre */
  var Y = years(m);
  return '<div class="mission"><section id="stage" class="m-stage" aria-label="' + L('Vue 3D du véhicule', '3D view of the vehicle') + '">' +
    '<div class="m-hud"><div class="m-name">' + esc(m.name) + '</div><div class="m-sub">' + esc(m.agency) + '</div></div>' +
    '<p class="m-msg" id="m-msg" hidden></p>' +
    '<div class="m-tools" role="toolbar" aria-label="' + L('Affichage', 'Display') + '">' +
      (Y ? '<label class="m-ex m-year" title="' + L('Assemblage année par année', 'Assembly year by year') + '"><span class="lbl" id="m-ylab">' + esc(yearLabel(m)) + '</span><input id="m-year" type="range" min="' + Y[0] + '" max="' + Y[1] + '" step="1" value="' + (MS.year || Y[1]) + '" aria-label="' + L('Année de l\'assemblage', 'Assembly year') + '" aria-valuetext="' + esc(yearLabel(m)) + '"></label>' : '') +
      (m.file && m.parts.length > 1 ? '<label class="m-ex" title="' + L('Écarter les modules', 'Move the modules apart') + '">' + ICO.ex + '<span class="lbl">' + L('Éclater', 'Explode') + '</span><input id="m-explode" type="range" min="0" max="100" value="' + Math.round(MS.explode*100) + '" aria-label="' + L('Écarter les modules', 'Move the modules apart') + '"></label>' : '') +
      '<button class="m-b" id="m-reset" title="' + L('Recadrer', 'Reframe') + '">' + ICO.reset + '<span class="lbl">' + L('Recadrer', 'Reframe') + '</span></button>' +
      '<button class="m-b" id="m-run" aria-pressed="' + !MS.run + '" title="' + L('Pause', 'Pause') + '">' + ICO.pause + '<span class="lbl">' + L('Pause', 'Pause') + '</span></button></div>' +
    '<p class="m-hint">' + (m.parts.length > 1 ? L('Glisser pour tourner, molette pour zoomer, cliquer un module pour l\'identifier', 'Drag to rotate, scroll to zoom, click a module to identify it') : L('Glisser pour tourner, molette pour zoomer', 'Drag to rotate, scroll to zoom')) + '</p>' +
    '</section><aside class="m-panel"><h2 class="sr-only">' + esc(m.name) + '</h2>' +
    '<div class="ptl-row"><div class="ptl" role="tablist" aria-label="' + L('Contenu du panneau', 'Panel content') + '">' +
      tabs(m).map(function(k){ return '<button class="ptab" role="tab" data-ptab="' + k + '" aria-selected="' + (MS.tab === k) + '">' + TABN[k] + (k === 'parts' ? ' <small>' + m.parts.length + '</small>' : '') + '</button>'; }).join('') +
    '</div></div><div id="m-body">' + body(m) + '</div></aside></div>';
}
function body(m){ return MS.tab === 'parts' ? partsHtml(m, MS.part) : MS.tab === 'crews' ? crewsHtml(m) : MS.tab === 'pos' ? Pos.html(m) : fiche(m); }
function crewsHtml(m){
  return '<p class="desc">' + L('Équipages cités nommément par la source : noms, agences et dates de lancement seulement.', 'Crews named by the source: names, agencies and launch dates only.') + '</p><table class="sk-table crew-tab"><tbody>' +
    m.crews.map(function(c){ return '<tr><th scope="row">' + esc(c.f) + '<small>' + esc(new Date(c.d + 'T00:00:00Z').toLocaleDateString(OBS_LANG === 'en' ? 'en-GB' : 'fr-FR', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' })) + '</small></th><td>' + esc(c.n) + src(m, c.ref) + '</td></tr>'; }).join('') + '</tbody></table>' +
    '<button class="cta" data-go="astronautes">' + L('Astronautes', 'Astronauts') + '<small>' + L('Une quarantaine de figures des vols habités : vols, temps passé dans l\'espace, premières.', 'About forty figures of crewed spaceflight: flights, time in space, firsts.') + '</small></button>';
}
/* icônes de la barre d'outils de la vue 3D (mêmes traits que celles d'Observatories) */
var ICO = (function(){ function i(d){ return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true" focusable="false">' + d + '</svg>'; }
  return { ex:i('<rect x="5.5" y="5.5" width="5" height="5"/><path d="M8 3.6V1M8 15v-2.6M3.6 8H1M15 8h-2.6"/>'), reset:i('<path d="M1.5 5.5v-4h4M14.5 5.5v-4h-4M1.5 10.5v4h4M14.5 10.5v4h-4"/>'), pause:i('<path d="M5.5 3.5v9M10.5 3.5v9"/>') }; })();
var NOGL = L('La vue 3D demande WebGL, indisponible ici. La fiche reste lisible à droite.', 'The 3D view needs WebGL, which is unavailable here. The facts remain readable on the right.');
function mountLauncher(m){
  var msg = $('m-msg');
  if (MS.tab === 'pos') Pos.start(m);
  if (!Viewer.available()){ msg.hidden = false; msg.textContent = NOGL; return; }
  Viewer.open($('stage'), m, {
    onPick:function(k){ MS.part = k; MS.tab = 'parts'; renderPanel(m); },
    onState:function(st){ msg.hidden = st === 'ready'; msg.textContent = st === 'loading' ? L('Chargement de la maquette…', 'Loading the model…') : st === 'nogl' ? NOGL : st === 'error' ? L('La maquette n\'a pas pu être chargée.', 'The model could not be loaded.') : ''; }
  });
  Viewer.select(MS.part); Viewer.explode(MS.explode); Viewer.run(MS.run); Viewer.parts(visibleKeys(m));
  if ($('m-explode')) $('m-explode').addEventListener('input', function(e){ MS.explode = e.target.value / 100; Viewer.explode(MS.explode); });
  /* curseur d'années : seuls les éléments arrivés à la fin de l'année choisie restent affichés */
  if ($('m-year')) $('m-year').addEventListener('input', function(e){ var Y = years(m); MS.year = +e.target.value >= Y[1] ? 0 : +e.target.value;
    Viewer.parts(visibleKeys(m)); var t = yearLabel(m); $('m-ylab').textContent = t; e.target.setAttribute('aria-valuetext', t); if (MS.tab === 'parts') renderPanel(m); });
  $('m-reset').addEventListener('click', function(){ Viewer.reset(m); });
  /* pause : arrête la rotation (WCAG 2.2.2) */
  $('m-run').addEventListener('click', function(e){ MS.run = !MS.run; Viewer.run(MS.run); e.currentTarget.setAttribute('aria-pressed', String(!MS.run)); });
}
function renderPanel(m){
  if (tabs(m).indexOf(MS.tab) < 0) MS.tab = 'fiche';
  document.querySelectorAll('.m-panel [data-ptab]').forEach(function(b){ b.setAttribute('aria-selected', String(b.getAttribute('data-ptab') === MS.tab)); });
  Pos.stop();
  $('m-body').innerHTML = body(m);
  if (MS.tab === 'pos') Pos.start(m);
}

function currentRoute(){ return (location.hash || '').replace(/^#/, '').replace(/^(en|fr)-/, ''); }
function route(){
  Pos.stop();
  var r = currentRoute() || 'iss';
  if (r === 'vehicules'){ r = window.LN_LAST || 'iss'; history.replaceState(null, '', '#' + ((location.hash.match(/^#((?:en|fr)-)/) || [])[1] || '') + r); }   /* « Véhicules » ouvre le dernier véhicule vu */
  var m = launcher(r);
  if (m) window.LN_LAST = m.id;
  var xp = !m && Views.page(r);
  if (!m && !xp){ r = 'comparer'; xp = Views.page(r); }
  renderHeader(m ? m.id : r);
  $('page').innerHTML = m ? launcherPage(m) : xp;
  $('page').classList.toggle('is-mission', !!m);
  if (m) mountLauncher(m); else Views.mount(r);
  var h2 = $('page').querySelector('h2');
  document.title = (h2 ? h2.textContent + ' · ' : '') + L('Vols habités', 'Crewed Spaceflight');
  $('live').textContent = h2 ? h2.textContent : '';
}

document.addEventListener('click', function(e){
  var el = e.target.closest ? e.target.closest('#b-lang,#b-theme,[data-go],[data-ptab],[data-part],[data-group]') : null;
  if (!el) return;
  var cm = launcher(currentRoute());
  if (el.hasAttribute('data-ptab') && cm){ MS.tab = el.getAttribute('data-ptab'); renderPanel(cm); return; }
  if (el.hasAttribute('data-part') && cm){ var k = el.getAttribute('data-part'); MS.part = MS.part === k ? null : k; Viewer.select(MS.part); renderPanel(cm); var b = document.querySelector('[data-part="' + k + '"]'); if (b) b.focus(); return; }
  if (el.hasAttribute('data-group')){ window.CR_GROUP = el.getAttribute('data-group'); window.CR_GROUP_LOCK = true; renderHeader(currentRoute()); window.CR_GROUP_LOCK = false;
    var f = document.querySelector('#tabs .trow .tab'); if (f) f.focus(); return; }
  if (el.id === 'b-lang'){ var nl = OBS_LANG === 'en' ? 'fr' : 'en'; try { localStorage.setItem('cs-lang', nl); } catch(x){} location.hash = nl + '-' + currentRoute(); location.reload(); return; }
  if (el.id === 'b-theme'){ var nt = isDark() ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', nt); try { localStorage.setItem('cs-theme', nt); } catch(x){} route(); $('b-theme').focus(); return; }
  if (el.tagName === 'A') return;
  location.hash = el.getAttribute('data-go');
});
/* onglets des véhicules : flèches gauche/droite, début, fin (motif « tablist ») */
document.addEventListener('keydown', function(e){
  var t = e.target.closest && e.target.closest('#tabs [role="tab"]'); if (!t) return;
  var all = [].slice.call(document.querySelectorAll('#tabs [role="tab"]')), i = all.indexOf(t), n = all.length, j = -1;
  if (e.key === 'ArrowRight') j = (i + 1) % n; else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = n - 1;
  if (j < 0) return; e.preventDefault(); location.hash = all[j].getAttribute('data-go');
  setTimeout(function(){ var a = document.querySelector('#tabs [aria-selected="true"]'); if (a) a.focus(); }, 0);
});
window.addEventListener('hashchange', route);
OBS_I18N.static();
route();
window.__ln = { route:route, launcher:launcher };
})();
