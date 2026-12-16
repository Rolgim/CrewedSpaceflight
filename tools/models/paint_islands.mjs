/* Peint une maquette d'un seul tenant (matériau unique, sans texture) îlot par îlot : chaque groupe de faces reliées
   (« îlot ») reçoit la couleur de la première règle qui lui correspond. Pour les maquettes livrées sans couleurs
   (Tianhe de BGBS, Mir et Friendship 7 de la NASA) : les couleurs sont approchées, choisies d'après les photos, et signalées dans CREDITS.md.
   Les nœuds (pièces « <clé>_m ») ne changent pas : la découpe en pièces de la vue 3D reste la même.
   Usage (depuis socle/models, où sont installés les outils) :
     node ../../tools/models/paint_islands.mjs <entrée.glb> <sortie.glb> '<règles JSON>'
   Règles : [[condition, réglages], …] ; condition = expression JavaScript sur l'îlot i :
     i.tris (faces), i.d (dimensions triées, de la plus grande à la plus petite, en fraction de la plus grande dimension de la maquette),
     i.c (centre, 0 à 1 dans la boîte de la maquette, axes x y z), i.lo, i.hi (coins, idem), i.flat (plus petite / plus grande dimension de l'îlot),
     i.part (clé de la pièce) ; « 1 » pour la règle par défaut.
   Une condition qui commence par « f: » porte sur chaque face f de l'îlot i : f.n (normale unitaire, repère de la scène), f.c (centre, 0 à 1
   dans la boîte de la maquette), f.low[k] et f.high[k] (vrai si la face est la surface la plus basse, ou la plus haute, de la maquette le long
   de l'axe k à cet endroit : carte des hauteurs de 256 × 256 cases) ; pour peindre une partie d'un îlot (ventre noir de la navette, par exemple).
   Réglages : { c:[r,g,b] couleur en sRGB 0-255 (ramenée à 35 % comme dans prep.mjs), metal, rough, name }. */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, quantize, dequantize } from '@gltf-transform/functions';
const [src, dst, rulesJ] = process.argv.slice(2);
const rules = JSON.parse(rulesJ).map(([e, s]) => e.startsWith('f:') ? [new Function('f', 'i', 'return ' + e.slice(2)), s, true] : [new Function('i', 'return ' + e), s]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(src), root = doc.getRoot();
await doc.transform(dequantize());
const DIM = 0.35, lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const parentOf = new Map(); root.listNodes().forEach(p => p.listChildren().forEach(c => parentOf.set(c, p)));
function partOf(n){ for (let p = n; p; p = parentOf.get(p)) { const m = /^(.*)_m$/.exec(p.getName() || ''); if (m) return m[1]; } return null; }
/* boîte de toute la maquette, dans le repère de la scène */
const items = [];
for (const n of root.listNodes().filter(n => n.getMesh())) {
  const M = n.getWorldMatrix();
  for (const prim of n.getMesh().listPrimitives()) items.push({ n, prim, M });
}
const tf = (M, v) => [M[0]*v[0]+M[4]*v[1]+M[8]*v[2]+M[12], M[1]*v[0]+M[5]*v[1]+M[9]*v[2]+M[13], M[2]*v[0]+M[6]*v[1]+M[10]*v[2]+M[14]];
const gmin = [1e30, 1e30, 1e30], gmax = [-1e30, -1e30, -1e30];
const tn = (M, v) => { const x = M[0]*v[0]+M[4]*v[1]+M[8]*v[2], y = M[1]*v[0]+M[5]*v[1]+M[9]*v[2], z = M[2]*v[0]+M[6]*v[1]+M[10]*v[2], l = Math.hypot(x, y, z) || 1; return [x/l, y/l, z/l]; };
for (const it of items) { const pa = it.prim.getAttribute('POSITION'), na = it.prim.getAttribute('NORMAL'), v = []; it.W = []; it.N = na ? [] : null;
  if (na) for (let i = 0; i < na.getCount(); i++) it.N.push(tn(it.M, na.getElement(i, v)));
  for (let i = 0; i < pa.getCount(); i++) { const w = tf(it.M, pa.getElement(i, v)); it.W.push(w); for (let k = 0; k < 3; k++) { gmin[k] = Math.min(gmin[k], w[k]); gmax[k] = Math.max(gmax[k], w[k]); } } }
const gsz = gmax.map((v, k) => v - gmin[k]), gL = Math.max(...gsz);
/* cartes des hauteurs, une par pièce : pour chaque axe k, plus petite et plus grande coordonnée k des faces dans chaque case du plan des deux autres axes */
const G = 256, HMS = new Map(); let HM = null;
const hmOf = part => { if (!HMS.has(part)) HMS.set(part, [0, 1, 2].map(() => ({ lo:new Float32Array(G * G).fill(1e30), hi:new Float32Array(G * G).fill(-1e30) }))); return HMS.get(part); };
const cell = (p, k) => { const [a, b] = [0, 1, 2].filter(q => q !== k), u = Math.min(G - 1, Math.floor((p[a] - gmin[a]) / (gsz[a] || 1) * G)), v = Math.min(G - 1, Math.floor((p[b] - gmin[b]) / (gsz[b] || 1) * G)); return u * G + v; };
function splat(a, b, c){ const L = Math.max(...[0, 1, 2].map(q => Math.max(Math.abs(b[q] - a[q]), Math.abs(c[q] - a[q]), Math.abs(c[q] - b[q])) / (gsz[q] || 1))), n = Math.min(64, Math.ceil(L * G * 1.5) + 1);
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const p = [0, 1, 2].map(q => a[q] + (b[q] - a[q]) * i / n + (c[q] - a[q]) * j / n);
    for (let k = 0; k < 3; k++) { const x = cell(p, k), H = HM[k]; if (p[k] < H.lo[x]) H.lo[x] = p[k]; if (p[k] > H.hi[x]) H.hi[x] = p[k]; } } }
if (rules.some(r => r[2])) for (const it of items) { HM = hmOf(partOf(it.n)); const idx = it.prim.getIndices(), ia = idx ? idx.getArray() : null, T = ia ? ia.length : it.W.length;
  for (let t = 0; t < T; t += 3) splat(it.W[ia ? ia[t] : t], it.W[ia ? ia[t+1] : t+1], it.W[ia ? ia[t+2] : t+2]); }
const mats = new Map(), stats = {};
function matFor(m0, s){
  const id = JSON.stringify(s) + '|' + root.listMaterials().indexOf(m0);
  if (!mats.has(id)) { const m = m0.clone().setName(s.name || 'peint');
    if (s.c) m.setBaseColorFactor([...s.c.map(v => lin(v) * DIM), 1]);
    if (s.metal != null) m.setMetallicFactor(s.metal);
    if (s.rough != null) m.setRoughnessFactor(s.rough);
    mats.set(id, m); }
  return mats.get(id);
}
for (const it of items) {
  const { prim, W, N } = it, n = W.length, idx = prim.getIndices(), ia = idx ? idx.getArray() : null, T = ia ? ia.length : n;
  const par = new Int32Array(n).map((_, i) => i), find = x => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
  const key = new Map();
  for (let i = 0; i < n; i++) { const k = W[i].map(v => v.toFixed(4)).join(','), o = key.get(k); if (o === undefined) key.set(k, i); else par[find(i)] = find(o); }
  for (let t = 0; t < T; t += 3) { const a = ia ? ia[t] : t; par[find(ia ? ia[t+1] : t+1)] = find(a); par[find(ia ? ia[t+2] : t+2)] = find(a); }
  const comp = new Map();
  for (let i = 0; i < n; i++) { const r = find(i); let c = comp.get(r); if (!c) comp.set(r, c = { lo:[1e30,1e30,1e30], hi:[-1e30,-1e30,-1e30], tris:0 });
    for (let k = 0; k < 3; k++) { c.lo[k] = Math.min(c.lo[k], W[i][k]); c.hi[k] = Math.max(c.hi[k], W[i][k]); } }
  for (let t = 0; t < T; t += 3) comp.get(find(ia ? ia[t] : t)).tris++;
  const part = partOf(it.n), cls = new Map(); HM = hmOf(part);
  for (const [r, c] of comp) {
    const sz = c.hi.map((v, k) => v - c.lo[k]), srt = [...sz].sort((a, b) => b - a);
    const I = { tris:c.tris, d:srt.map(v => v / gL), flat:srt[2] / (srt[0] || 1), part,
      c:c.lo.map((v, k) => ((v + c.hi[k]) / 2 - gmin[k]) / (gsz[k] || 1)), lo:c.lo.map((v, k) => (v - gmin[k]) / (gsz[k] || 1)), hi:c.hi.map((v, k) => (v - gmin[k]) / (gsz[k] || 1)) };
    cls.set(r, I);
  }
  const ruleOf = (I, tri) => { let F = null;
    for (let k = 0; k < rules.length; k++) { const [f, , face] = rules[k];
      if (face) { if (!F) { const [a, b, c] = tri.map(v => W[v]), u = a.map((x, q) => b[q] - x), w = a.map((x, q) => c[q] - x);
          const nn = N ? [0, 1, 2].map(q => N[tri[0]][q] + N[tri[1]][q] + N[tri[2]][q])   /* normales de la maquette si elle en a (le sens des faces n'est pas toujours fiable) */
            : [u[1]*w[2]-u[2]*w[1], u[2]*w[0]-u[0]*w[2], u[0]*w[1]-u[1]*w[0]], l = Math.hypot(...nn) || 1;
          const m = a.map((x, q) => (x + b[q] + c[q]) / 3), tol = 0.003 * gL;
          F = { n:nn.map(x => x / l), c:m.map((x, q) => (x - gmin[q]) / (gsz[q] || 1)),
            low:[0, 1, 2].map(k => m[k] - HM[k].lo[cell(m, k)] < tol), high:[0, 1, 2].map(k => HM[k].hi[cell(m, k)] - m[k] < tol) }; }
        if (f(F, I)) return k; }
      else if (f(I)) return k; }
    return -1; };
  /* une primitive par règle : les faces de l'îlot y sont recopiées (mêmes attributs, indices refaits) */
  const by = new Map();
  for (let t = 0; t < T; t += 3) { const tri = [ia ? ia[t] : t, ia ? ia[t+1] : t+1, ia ? ia[t+2] : t+2], r = ruleOf(cls.get(find(tri[0])), tri);
    if (!by.has(r)) by.set(r, []); by.get(r).push(...tri); }
  const mesh = it.n.getMesh(), m0 = prim.getMaterial(), names = prim.listSemantics().filter(s => s !== 'COLOR_0');   /* couleurs par sommet d'origine (un gris uniforme) : retirées, sinon elles assombrissent la peinture */
  for (const [r, tris] of by) {
    const remap = new Map(), out = []; tris.forEach(v => { if (!remap.has(v)) remap.set(v, remap.size); out.push(remap.get(v)); });
    const np = doc.createPrimitive().setMode(prim.getMode());
    for (const s of names) { const a = prim.getAttribute(s), el = [], arr = new Float32Array(remap.size * a.getElementSize());
      for (const [v, j] of remap) { a.getElement(v, el); arr.set(el, j * el.length); }
      np.setAttribute(s, doc.createAccessor().setType(a.getType()).setArray(arr).setBuffer(a.getBuffer())); }
    np.setIndices(doc.createAccessor().setType('SCALAR').setArray(remap.size > 65535 ? new Uint32Array(out) : new Uint16Array(out)).setBuffer(idx ? idx.getBuffer() : root.listBuffers()[0]));
    const s = r >= 0 ? rules[r][1] : null; np.setMaterial(s ? matFor(m0, s) : m0);
    const nm = s ? (s.name || 'règle ' + r) : 'inchangé'; stats[nm] = (stats[nm] || 0) + out.length / 3;
    mesh.addPrimitive(np);
  }
  mesh.removePrimitive(prim);
}
await doc.transform(prune(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
await io.write(dst, doc);
console.log(dst, JSON.stringify(stats));
