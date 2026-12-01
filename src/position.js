/* =================================================================
   POSITION DU JOUR — stations (champ norad du registre) : position actuelle et trace au sol, calculées dans le navigateur par SGP4
   (satellite.js) à partir des éléments orbitaux de CelesTrak téléchargés chaque jour (data/tle.json, workflow « Données réelles »),
   comme la page « Orbite » d'EarthObservers. La position est recalculée toutes les 5 secondes tant que l'onglet est ouvert.
   Pos.html(m) -> HTML ; Pos.start(m) après insertion ; Pos.stop().
================================================================= */
var Pos = (function(){
'use strict';
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
var W = 720, H = 360, timer = 0, RE = 6378.137;
function num(v, d){ var s = v.toFixed(d); return OBS_LANG === 'en' ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : s.replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function rec(m){ var d = (window.DATA_FILES || {}).tle; if (!d || !window.satellite || !m.norad) return null;
  var e = d.sats[String(m.norad[0])]; if (!e) return null; var r = satellite.twoline2satrec(e.l1, e.l2); return r.error ? null : { e:e, r:r, fetched:d.fetched }; }
function geo(x, t){ var p = satellite.propagate(x.r, t); if (!p || !p.position || typeof p.position !== 'object') return null;
  var g = satellite.eciToGeodetic(p.position, satellite.gstime(t)), v = p.velocity;
  return { lo:satellite.degreesLong(g.longitude), la:satellite.degreesLat(g.latitude), h:g.height, v:Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) }; }
function xy(g){ return [(g.lo + 180) / 360 * W, (90 - g.la) / 180 * H]; }
function track(x, t0){
  var per = 2 * Math.PI / x.r.no, d = '', prev = null;
  for (var k = -40; k <= 160; k++){ var t = new Date(t0.getTime() + k / 120 * per * 60000), g = geo(x, t); if (!g) continue;
    var p = xy(g); d += (prev === null || Math.abs(g.lo - prev) > 180 ? 'M' : 'L') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); prev = g.lo; }
  return d;
}
function draw(m, x){
  var now = new Date(), g = geo(x, now), box = document.getElementById('pos-live'); if (!box || !g) return;
  var p = xy(g);
  document.getElementById('pos-trk').setAttribute('d', track(x, now));
  var dot = document.getElementById('pos-dot'); dot.setAttribute('cx', p[0].toFixed(1)); dot.setAttribute('cy', p[1].toFixed(1));
  var ns = g.la >= 0 ? L('N', 'N') : L('S', 'S'), ew = g.lo >= 0 ? L('E', 'E') : L('O', 'W');
  box.innerHTML = '<tr><th scope="row">' + L('Heure du calcul', 'Computed at') + '</th><td>' + esc(now.toISOString().slice(11, 19)) + (OBS_LANG === 'en' ? ' UTC' : ' TU') + '</td></tr>' +
    '<tr><th scope="row">' + L('Latitude, longitude', 'Latitude, longitude') + '</th><td>' + num(Math.abs(g.la), 1) + '° ' + ns + ', ' + num(Math.abs(g.lo), 1) + '° ' + ew + '</td></tr>' +
    '<tr><th scope="row">' + L('Altitude (≈)', 'Altitude (≈)') + '</th><td>' + num(g.h, 0) + ' km</td></tr>' +
    '<tr><th scope="row">' + L('Vitesse', 'Speed') + '</th><td>' + num(g.v * 3600, 0) + ' km/h</td></tr>';
  var svg = document.getElementById('pos-svg'); if (svg) svg.setAttribute('aria-label', L('Position de ', 'Position of ') + m.short + ' : ' + num(Math.abs(g.la), 1) + '° ' + ns + ', ' + num(Math.abs(g.lo), 1) + '° ' + ew);
}
function html(m){
  var x = rec(m);
  if (!x) return '<p class="note">' + L('Éléments orbitaux pas encore téléchargés (workflow « Données réelles »), ou calcul indisponible dans ce navigateur.', 'Orbital elements not downloaded yet (“Real data” workflow), or computation unavailable in this browser.') + '</p>';
  var r = m.refs.ct, tex = (window.DATA_FILES || {})['tex-earth'];
  return '<p class="desc">' + L('Où se trouve la station en ce moment, et sa trace au sol sur un peu plus d\'un tour (le trait épais : le passé récent et les 80 prochaines minutes environ).', 'Where the station is right now, and its ground track over a little more than one orbit (recent past and roughly the next 80 minutes).') + '</p>' +
    '<figure class="pos-fig"><svg id="pos-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="">' +
    (tex ? '<image href="data/tex-earth.jpg" x="0" y="0" width="' + W + '" height="' + H + '" preserveAspectRatio="none" opacity="0.85"/>' : '<rect width="' + W + '" height="' + H + '" class="gt-bg"/>') +
    '<path id="pos-trk" class="pos-trk" d=""/><circle id="pos-dot" class="pos-dot" r="7" cx="-20" cy="-20"/></svg>' +
    '<figcaption>' + LIVE.warn(x.e.epoch, 4) + L('Calculé par SGP4 (satellite.js) à partir des éléments orbitaux ', 'Computed by SGP4 (satellite.js) from the orbital elements ') + '<a href="' + esc(r.u) + '" rel="noopener" target="_blank">' + esc(r.p) + '</a>' +
    L(' de l\'époque ', ' with epoch ') + esc(x.e.epoch.replace('T', ' ').replace('Z', OBS_LANG === 'en' ? ' UTC' : ' TU')) + L(', téléchargés le ', ', downloaded on ') + esc(String(x.fetched).slice(0, 10)) +
    ' (<a href="https://celestrak.org/usage-policy.php" rel="noopener" target="_blank">' + L('diffusion libre, sans licence écrite', 'freely distributed, no written licence') + '</a>). ' +
    L('Précision de quelques kilomètres : les éléments vieillissent et la station manœuvre de temps en temps. Carte : NASA (domaine public), projection équirectangulaire.', 'Accurate to a few kilometres: the elements age and the station manoeuvres from time to time. Map: NASA (public domain), equirectangular projection.') + '</figcaption></figure>' +
    '<table class="sk-table"><tbody id="pos-live"></tbody></table>';
}
function start(m){ stop(); var x = rec(m); if (!x) return; draw(m, x); timer = setInterval(function(){ if (!document.getElementById('pos-live')) return stop(); draw(m, x); }, 5000); }
function stop(){ if (timer) clearInterval(timer); timer = 0; }
return { html:html, start:start, stop:stop };
})();
