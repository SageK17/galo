/* De 3D-wereld (three.js op de grafische kaart): het pleintje met de haan, de haan in de les en bij "klaar",
   en een 3D-voorwerp per hoofdstuk. Alles wordt hier met code gebouwd, er zijn geen modellen of plaatjes nodig.
   Lukt het niet (geen WebGL, geen internet, te traag), dan blijft de getekende haan uit app.js staan. */
const WERELD = (() => {
const SRC = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js', SRI = 'sha384-qOkzR5Ke/XkQxuGVJ9hpFEpDlcoLtWwVYhnJf06cLIZa2vaIptSqaubivErzmD5O';
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let T = null, R = null, cv = null, on = true, state = 'leeg', host = null, mode = '', raf = 0, seen = true, kijk = null;
const PI = Math.PI, sin = Math.sin, cos = Math.cos, mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), len = Math.hypot;
const ease = t => t * t * (3 - 2 * t);

/* ---------- laden ---------- */
function load() {
  if (state !== 'leeg' || !on) return;
  state = 'laden';
  const s = document.createElement('script'); s.src = SRC; s.integrity = SRI; s.crossOrigin = 'anonymous';
  s.onload = () => { T = window.THREE; try { init(); state = 'klaar'; mount(); } catch (e) { fail(e); } };
  s.onerror = () => fail('three.js niet geladen');
  document.head.append(s);
}
function fail(e) {
  if (state === 'stuk') return; state = 'stuk'; console.warn('3D lukte niet:', e); document.documentElement.classList.add('geen3d');   // dan geen lege plekken voor de voorwerpen
  cancelAnimationFrame(raf); raf = 0; cv?.remove(); host?.classList.remove('d3'); host = null; R?.dispose(); R = null;
}
function init() {
  R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
  R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.setClearColor(0, 0);
  cv = R.domElement; cv.className = 'gl w3'; cv.setAttribute('aria-hidden', 'true');
  cv.addEventListener('webglcontextlost', () => fail('beeld kwijt'));
  if ('IntersectionObserver' in window) kijk = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; run(); });
}

/* ---------- bouwstenen ---------- */
const mats = {};
const lin = c => new T.Color(c);
function M(c, o = {}) {                            // geglazuurd keramiek; r = ruw, m = metaal, g = glazuur, e = gloed
  const k = c + JSON.stringify(o); if (mats[k]) return mats[k];
  return mats[k] = new T.MeshPhysicalMaterial({ color: c, roughness: o.r ?? .42, metalness: o.m ?? 0, clearcoat: o.g ?? .8, clearcoatRoughness: .16, emissive: o.e || 0, emissiveIntensity: o.ei ?? 1, side: o.d ? T.DoubleSide : T.FrontSide });
}
const matt = (c, o) => M(c, { r: .85, g: 0, ...o });
function put(g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
const box = (w, h, d) => new T.BoxGeometry(w, h, d), ball = (r = 1, n = 28) => new T.SphereGeometry(r, n, Math.round(n * .7)), cyl = (a, b, h, n = 32) => new T.CylinderGeometry(a, b, h, n);
const lathe = (pts, n = 48) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n);
function extr(s, d, b = .04, n = 14) { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: n }); g.translate(0, 0, -d / 2); return g; }
function rr(w, h, r) { const s = new T.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5); return s; }
const rbox = (w, h, d, r = .1, b = .05) => extr(rr(w - 2 * b, h - 2 * b, Math.max(.01, r)), d - 2 * b, b, 6);
const poly = p => { const s = new T.Shape(); p.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); return s; };
function heartShape(k = 1) { const s = new T.Shape(); s.moveTo(0, -.95 * k); s.bezierCurveTo(-.55 * k, -.5 * k, -1.05 * k, -.1 * k, -1 * k, .38 * k); s.bezierCurveTo(-.95 * k, .92 * k, -.25 * k, 1 * k, 0, .45 * k); s.bezierCurveTo(.25 * k, 1 * k, .95 * k, .92 * k, 1 * k, .38 * k); s.bezierCurveTo(1.05 * k, -.1 * k, .55 * k, -.5 * k, 0, -.95 * k); return s; }
function tex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep); } return t;
}
function azulejo(c, n, a = '#1b4fa8', b = '#fff') {  // vlak met tegeltjes
  const s = c.canvas.width / n; c.fillStyle = b; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  for (let x = 0; x < n; x++) for (let y = 0; y < c.canvas.height / s; y++) {
    c.save(); c.translate((x + .5) * s, (y + .5) * s); c.fillStyle = c.strokeStyle = a; c.lineWidth = s * .05;
    for (let i = 0; i < 4; i++) { c.rotate(PI / 2); c.beginPath(); c.arc(s / 2, s / 2, s * .3, 0, 7); c.save(); c.clip(); c.fillRect(0, 0, s / 2 - 1, s / 2 - 1); c.restore(); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * .16, s * .2, 0, s * .4); c.quadraticCurveTo(-s * .16, s * .2, 0, 0); c.fill(); }
    c.strokeStyle = '#0b2a6622'; c.lineWidth = 1.5; c.strokeRect(-s / 2, -s / 2, s, s); c.restore(); }
}
/* vloeiende vormen: een afstandsfunctie wordt een net van driehoeken */
const smin = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k); return mix(b, a, h) - k * h * (1 - h); }, smax = (a, b, k) => -smin(-a, -b, k);
const ell = (x, y, z, a, b, c) => { const k = len(x / a, y / b, z / c), q = len(x / a / a, y / b / b, z / c / c); return q ? k * (k - 1) / q : -Math.min(a, b, c); };
const cone = (x, y, z, a, b, ra, rb) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] * d[0] + d[1] * d[1] + d[2] * d[2])); return len(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - mix(ra, rb, t); };
const grad = (f, x, y, z) => { const e = .004, g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)], l = len(...g) || 1; return g.map(v => v / l); };
function blob(f, lo, hi, s) {
  const n = lo.map((l, i) => Math.ceil((hi[i] - l) / s) + 1), st = [1, n[0], n[0] * n[1]], v = new Float32Array(st[2] * n[2]), id = new Int32Array(v.length).fill(-1), P = [], N = [], I = [];
  let c = 0; for (let z = 0; z < n[2]; z++) for (let y = 0; y < n[1]; y++) for (let x = 0; x < n[0]; x++) v[c++] = f(lo[0] + x * s, lo[1] + y * s, lo[2] + z * s);
  for (let z = 0; z < n[2] - 1; z++) for (let y = 0; y < n[1] - 1; y++) for (let x = 0; x < n[0] - 1; x++) {
    const o = x + y * st[1] + z * st[2]; let k = 0, a = [0, 0, 0];
    for (let q = 0; q < 8; q++) for (let ax = 0; ax < 3; ax++) if (!(q >> ax & 1)) {
      const i = o + (q & 1) + (q >> 1 & 1) * st[1] + (q >> 2) * st[2], p = v[i], r = v[i + st[ax]];
      if (p < 0 !== r < 0) { k++; const t = p / (p - r); for (let j = 0; j < 3; j++) a[j] += (q >> j & 1) + (j === ax ? t : 0); }
    }
    if (!k) continue;
    let p = [x, y, z].map((g, j) => lo[j] + (g + a[j] / k) * s), g;
    for (let r = 0; r < 2; r++) { g = grad(f, ...p); const d = clamp(f(...p), -s, s); p = p.map((q, j) => q - g[j] * d); }
    id[o] = P.length / 3; P.push(...p); N.push(...grad(f, ...p));
  }
  for (let z = 1; z < n[2] - 1; z++) for (let y = 1; y < n[1] - 1; y++) for (let x = 1; x < n[0] - 1; x++) {
    const o = x + y * st[1] + z * st[2];
    for (let ax = 0; ax < 3; ax++) { const p = v[o] < 0; if (p === v[o + st[ax]] < 0) continue;
      const u = st[(ax + 1) % 3], w = st[(ax + 2) % 3], q = [id[o], id[o - u], id[o - u - w], id[o - w]]; if (q.includes(-1)) continue;
      if (!p) q.reverse(); I.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
function studio(sky, side, floor, key, k = 9) {     // de omgeving die in het glazuur weerspiegelt
  const s = new T.Scene(), b = (c, i) => new T.MeshBasicMaterial({ color: lin(c).multiplyScalar(i), side: T.DoubleSide });
  s.add(new T.Mesh(ball(20), new T.ShaderMaterial({ side: T.BackSide, uniforms: { a: { value: lin(sky) }, b: { value: lin(side) }, c: { value: lin(floor) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 a,b,c;void main(){gl_FragColor=vec4(p.y>0.?mix(b,a,pow(p.y,.6)):mix(b,c,pow(-p.y,.4)),1.);}' })));
  const w = (x, y, z, sx, sy, i) => { const m = new T.Mesh(new T.PlaneGeometry(sx, sy), b(key, i)); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  w(-7, 8, 7, 5, 4, k); w(9, 5, 4, 2, 7, k * .5); w(0, 10, -6, 9, 2, k * .5);
  const p = new T.PMREMGenerator(R), e = p.fromScene(s, .03).texture; p.dispose(); return e;
}

/* ---------- de haan van Barcelos ---------- */
const bodyF = (x, y, z) => {
  let d = ell(x - .1, y - 1.62, z, 1.0, .86, .76);
  d = smin(d, ell(x + .32, y - 1.72, z, .74, .78, .66), .3);
  d = smin(d, cone(x, y, z, [-.28, 2.1, 0], [-.42, 3.02, 0], .58, .5), .34);
  return smin(d, cone(x, y, z, [.55, 1.85, 0], [1.05, 2.3, 0], .5, .26), .32);
};
const heart2 = (x, y) => { x = Math.abs(x); const q = v => v * v; return y + x > 1 ? Math.sqrt(q(x - .25) + q(y - .75)) - .3535 : Math.sqrt(Math.min(q(x) + q(y - 1), q(x - .5 * Math.max(x + y, 0)) + q(y - .5 * Math.max(x + y, 0)))) * Math.sign(x - y); };
let galo = null;
function feather(l, w, bend) { const s = new T.Shape(); s.moveTo(0, -w * .35); s.bezierCurveTo(l * .35, -w * .7, l * .8, bend * .35 - w * .3, l, bend); s.bezierCurveTo(l * .72, bend * .62 + w * .5, l * .35, w * .75, 0, w * .4); return extr(s, .06, .05, 18); }
function makeGalo() {
  const g = new T.Group(), rig = new T.Group(), black = M('#0b0e1a', { r: .32, g: 1 }), red = M('#d3121f'), yel = M('#ffb800'), org = M('#f07c10'), white = M('#ffffff');
  g.add(rig); put(rig, blob(bodyF, [-1.35, .6, -1], [1.6, 3.7, 1], .075), black);
  const relief = (f, up, m, lo, hi) => { for (const s of [1, -1]) { const q = put(rig, geo[up + m.uuid] ||= blob((x, y, z) => smax(f(x, y), smax(bodyF(x, y, z) - up, .2 - z, .03), .05), [...lo, .1], [...hi, 1], .042), m); if (s < 0) { q.scale.z = -1; q.material = m; } } }, geo = {};
  relief((x, y) => heart2((x + .36) / .86, (y - 1.2) / .86) * .86, .035, yel, [-1.1, 1], [.4, 2.4]);
  relief((x, y) => heart2((x + .36) / .66, (y - 1.29) / .66) * .66, .085, red, [-1, 1.1], [.3, 2.3]);
  const wing = (k, up, m) => relief((x, y) => { const a = x - .66 + k * .13, b = y - 1.72 - k * .045, u = a * .88 + b * .47, v = b * .88 - a * .47; return smax(len(u - .06, v + .3) - .62 + k * .1, len(u + .1, v - .36) - .66 + k * .12, .06); }, up, m, [-.2, 1], [1.45, 2.5]);
  wing(0, .045, M('#1a57c9')); wing(1, .085, white); wing(2, .125, yel); wing(3, .165, red);
  /* stippen en bloemen van verf, precies op het oppervlak */
  const dots = [], at = (x, y, z, r, c) => { let p = [x, y, z], n; for (let i = 0; i < 7; i++) { n = grad(bodyF, ...p); const d = bodyF(...p); p = p.map((v, j) => v - n[j] * d); } dots.push([p, n, r, c]); };
  for (const s of [1, -1]) {
    for (let i = 0; i < 7; i++) { const a = -2.4 + i * .5; at(-.36 + cos(a) * .72, 1.62 + sin(a) * .74, s, .058, '#ffffff'); }
    for (let i = 0; i < 5; i++) at(-.72 + i * .19, 2.42 + (i % 2) * .05, s * (.35 + .2 * sin(i / 4 * PI)), .06, i % 2 ? '#ffb800' : '#ffffff');
    for (const [fx, fy, c] of [[.5, 1.16, '#4d8dff'], [.98, 1.42, '#ffb800'], [-.18, 2.68, '#e5202c']]) { for (let i = 0; i < 5; i++) at(fx + cos(i * 1.257) * .1, fy + sin(i * 1.257) * .1, s, .055, c); at(fx, fy, s, .045, '#ffffff'); }
  }
  for (let i = 0; i < 4; i++) at(-1.2, 1.35 + i * .24, 0, .06, i % 2 ? '#ffb800' : '#ffffff');
  const im = new T.InstancedMesh(ball(1, 14), M('#ffffff'), dots.length), q = new T.Object3D();
  dots.forEach(([p, n, r, c], i) => { q.position.set(...p); q.lookAt(p[0] + n[0], p[1] + n[1], p[2] + n[2]); q.scale.set(r, r, r * .5); q.updateMatrix(); im.setMatrixAt(i, q.matrix); im.setColorAt(i, lin(c)); }); rig.add(im);
  /* kam, lellen, snavel, ogen */
  put(rig, blob((x, y, z) => { let d = 9; for (const [a, b, r] of [[-.84, 3.55, .16], [-.62, 3.75, .21], [-.32, 3.82, .23], [-.02, 3.68, .2], [.14, 3.42, .15]]) d = smin(d, ell(x - a, y - b, z, r, r * 1.25, .13), .1); return smin(d, ell(x + .38, y - 3.45, z, .5, .24, .15), .12); }, [-1.2, 3, -.35], [.5, 4.3, .35], .05), red);
  put(rig, blob((x, y, z) => smin(ell(x + .86, y - 2.5, z - .11, .14, .27, .1), ell(x + .86, y - 2.5, z + .11, .14, .27, .1), .05), [-1.2, 2.1, -.4], [-.5, 2.95, .4], .045), red);
  put(rig, new T.ConeGeometry(.2, .52, 24), yel, -1.08, 3.0, 0, 0, 0, PI / 2 + .12, 1, 1, .9);
  const bek = put(rig, new T.ConeGeometry(.13, .32, 24), org, -.98, 2.84, 0, 0, 0, PI / 2 + .35, 1, 1, .9);
  const eyes = [];
  for (const s of [1, -1]) { const e = new T.Group(); e.position.set(-.62, 3.12, s * .43); e.rotation.y = s > 0 ? -.42 : PI + .42; rig.add(e); eyes.push(e);
    put(e, ball(.185), white, 0, 0, 0, 0, 0, 0, 1, 1, .5); put(e, ball(.1), M('#05060c', { r: .1, g: 1 }), -.03 * s, 0, .07, 0, 0, 0, 1, 1, .45); put(e, ball(.032, 10), M('#ffffff', { e: '#ffffff' }), -.03 * s - .03, .045, .115); }
  /* staart */
  const tail = new T.Group(); tail.position.set(.95, 2.1, 0); rig.add(tail);
  [[2.35, .62, 1.0, 1.02, '#0b0e1a', 0], [2.3, .5, .9, .74, '#d3121f', .1], [2.2, .46, .8, .5, '#0b0e1a', -.1], [2.0, .44, .7, .3, '#ffb800', .12], [1.8, .42, .55, .1, '#1a57c9', -.12], [1.5, .4, .4, -.12, '#ffffff', .06], [1.2, .38, .25, -.34, '#0b0e1a', -.04]].forEach(([l, w, b, a, c, z]) => {
    for (const s of z ? [1, -1] : [1]) put(tail, feather(l, w, -b), M(c, { r: .34, g: 1 }), -.12, 0, z * s * 1.3, 0, z * s * .9, a + .34); });
  /* poten en voetstuk */
  for (const s of [1, -1]) { put(rig, cyl(.085, .1, .72, 16), org, .08, .72, s * .3); for (const a of [-.5, 0, .5]) put(rig, new T.CapsuleGeometry(.065, .32, 4, 10), org, -.1 * cos(a), .4, s * .3 + sin(a) * .2, 0, a, PI / 2); }
  const base = new T.Group(); g.add(base);
  put(base, lathe([[0, 0], [1.5, 0], [1.58, .06], [1.55, .16], [1.3, .3], [.9, .37], [0, .38]], 64), yel); put(base, new T.TorusGeometry(1.53, .06, 12, 64), red, 0, .1, 0, PI / 2);
  for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI; put(base, ball(.085, 12), i % 2 ? M('#1a57c9') : red, cos(a) * 1.27, .3, sin(a) * 1.27, 0, 0, 0, 1, .5, 1); }
  g.userData = { rig, tail, eyes, base, bek }; return g;
}
let hopAt = -9, moodAt = -9, mood = '', now = 0;
const eye = { x: 0, y: 0, tx: 0, ty: 0 };
function animGalo(t, turn) {
  const { rig, tail, eyes } = galo.userData, h = (t - hopAt) / .62, m = t - moodAt;
  let y = 0, sq = 1 + sin(t * 2.1) * .012, rz = sin(t * .9) * .018, ry = turn + eye.x * .28 + sin(t * .47) * .08;
  if (h >= 0 && h < 1) { y = sin(h * PI) * .85; sq += h < .16 ? -.13 * sin(h / .16 * PI) : h > .86 ? -.12 * sin((h - .86) / .14 * PI) : .05; rz += sin(h * PI * 2) * .06; }
  if (mood === 'nee' && m < 1.5) { const k = sin(clamp(m / 1.5) * PI); ry += sin(m * 15) * .22 * k; rz += .16 * k; }
  const pr = mood === 'praat' ? Math.abs(sin(t * 9.5) * sin(t * 3.1 + 1)) : 0, { bek } = galo.userData;   // praten, luisteren en nadenken
  if (bek) { bek.rotation.z = PI / 2 + .35 + pr * .55; bek.position.y = 2.84 - pr * .07; }
  if (mood === 'praat') { rz += sin(t * 4.3) * .035; ry += sin(t * 1.9) * .1; sq += pr * .02; }
  if (mood === 'luister') { const k = ease(clamp(m * 2.5)); rz += .15 * k; ry += -.12 * k + sin(t * 2.4) * .03; }
  if (mood === 'denk') { const k = ease(clamp(m * 2)); rz -= .1 * k; ry += sin(t * 1.3) * .2 * k; }
  if (mood === 'droef') rz += .2 * ease(clamp(m * 1.5));
  if (mood === 'feest' && m > .7) { const p = (m * 1.5) % 1; if (m < 9) { y = Math.max(y, Math.abs(sin(p * PI)) * .42); rz += sin(m * 4.7) * .09; } }
  rig.position.y = y; rig.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); rig.rotation.z = rz; galo.rotation.y = ry;
  tail.rotation.z = sin(t * 1.7) * .045 + (h > 0 && h < 1 ? sin(h * PI) * -.2 : 0);
  const b = (t % 4.6) / .16, s = b < 1 ? Math.max(.08, Math.abs(cos(b * PI))) : 1; eyes.forEach(e => { e.scale.y = s; });
}

/* ---------- het plein ---------- */
const SKY = {
  ochtend: { top: '#1a4fae', mid: '#5d95dd', hor: '#ffd3a1', sun: [-9, 3.4, -40], glow: '#ffe2b0', key: '#ffdcae', ki: 3.1, amb: '#a9c4f5', ai: .8, sea: '#2f78c4', lit: 0, ex: 1.02 },
  dag: { top: '#1348a4', mid: '#3a86dd', hor: '#bfe4ff', sun: [-8, 9, -40], glow: '#fff6d8', key: '#fff2d6', ki: 3.6, amb: '#b9d4ff', ai: .95, sea: '#1f73c6', lit: 0, ex: 1 },
  avond: { top: '#182a72', mid: '#7a4f9c', hor: '#ff9a55', sun: [-9.5, 1.5, -40], glow: '#ffc07a', key: '#ffab66', ki: 3, amb: '#8c8fe0', ai: .75, sea: '#4a4f9e', lit: .7, ex: 1.05 },
  nacht: { top: '#050d2e', mid: '#112a6e', hor: '#3a63b8', sun: [-9.4, 4.1, -40], glow: '#dfe9ff', key: '#a9c2ff', ki: 1.5, amb: '#5f7fd6', ai: .75, sea: '#12336f', lit: 1, ex: 1.12 }
};
const partOfDay = () => { const h = new Date().getHours(); return h < 5 || h >= 19 ? 'nacht' : h < 11 ? 'ochtend' : h < 17 ? 'dag' : 'avond'; };
let home = null;
function tram() {
  const g = new T.Group(), y = M('#ffb90a', { r: .3, g: 1 }), w = M('#fff6e0', { r: .35 }), d = M('#1c2130', { r: .5 }), glass = M('#1d3557', { r: .06, g: 1, e: '#ffd98a', ei: 0 }).clone(); g.userData.glass = glass;
  put(g, rbox(4, .82, 1.5, .16), y, 0, .82, 0); put(g, rbox(3.9, .92, 1.44, .12), w, 0, 1.62, 0); put(g, rbox(4.16, .2, 1.62, .1), y, 0, 2.16, 0); put(g, rbox(2.9, .2, .9, .1), w, 0, 2.34, 0); put(g, box(3.7, .24, 1.2), d, 0, .32, 0);
  put(g, box(4.02, .05, 1.53), M('#c4202f'), 0, 1.16, 0);
  for (const s of [1, -1]) { for (let i = 0; i < 6; i++) put(g, rbox(.48, .6, .06, .07, .02), glass, -1.55 + i * .62, 1.62, s * .725); put(g, rbox(.06, .62, 1.1, .02, .02), glass, s * 1.95, 1.62, 0); put(g, cyl(.15, .15, .08, 20), M('#fffbe8', { e: '#ffe9a8', ei: 1.6 }), s * 2.02, .92, 0, 0, 0, PI / 2); put(g, box(.1, .2, .8), M('#ffffff'), s * 1.98, 2.08, 0); }
  for (const x of [-1.15, 1.15]) for (const s of [1, -1]) put(g, cyl(.27, .27, .12, 20), d, x, .27, s * .6, PI / 2);
  put(g, cyl(.03, .03, 1.5, 8), d, .5, 2.95, 0, 0, 0, -.75); return g;
}
function church(lit) {
  const g = new T.Group(), w = matt('#fffaf0'), s = matt('#c9b48f'), r = matt('#c8553d'), b = M('#1b4fa8', { r: .4 }), win = M('#24406e', { e: '#ffcf73', ei: lit * 1.5, r: .2 });
  put(g, box(2.6, 2.7, 3), w, 0, 1.35, 0); put(g, extr(poly([[-1.5, 0], [1.5, 0], [0, 1.25]]), 3.1, 0), r, 0, 2.68, -.02); put(g, extr(poly([[-1.42, 0], [1.42, 0], [0, 1.18]]), .1, 0), w, 0, 2.68, 1.55);
  for (const x of [-1.3, 1.3]) put(g, box(.16, 2.7, .1), s, x, 1.35, 1.52);
  const arch = (a, h) => { const q = new T.Shape(); q.moveTo(-a, 0); q.lineTo(a, 0); q.lineTo(a, h); q.absarc(0, h, a, 0, PI); return q; };
  put(g, extr(arch(.46, .95), .06, 0), s, 0, 0, 1.54); put(g, extr(arch(.36, .92), .08, 0), M('#7a1f1a', { r: .5 }), 0, 0, 1.56); put(g, cyl(.32, .32, .1, 32), win, 0, 2.35, 1.54, PI / 2); put(g, new T.TorusGeometry(.34, .06, 10, 32), s, 0, 2.35, 1.58);
  put(g, box(1.05, 4.5, 1.05), w, -1.75, 2.25, .9); put(g, box(1.2, .14, 1.2), s, -1.75, 3.3, .9); put(g, box(1.2, .14, 1.2), s, -1.75, 4.5, .9); put(g, new T.ConeGeometry(.86, 1.5, 4), b, -1.75, 5.32, .9, 0, PI / 4);
  put(g, extr(arch(.22, .5), .06, 0), win, -1.75, 3.55, 1.42); put(g, cyl(.02, .2, .3, 16), M('#d8a227', { m: .7 }), -1.75, 3.8, 1.46);
  const gold = M('#ffd257', { m: .6, r: .25, e: '#ffb52e', ei: lit * .6 }); put(g, box(.09, .74, .09), gold, -1.75, 6.36, .9); put(g, box(.44, .09, .09), gold, -1.75, 6.46, .9);
  return g;
}
function cloud(m) { const g = new T.Group(); for (const [x, y, r] of [[-1.2, 0, .7], [-.4, .35, .95], [.55, .2, .8], [1.3, -.05, .55], [0, -.15, .8]]) { const c = put(g, ball(r, 18), m, x, y, 0, 0, 0, 0, 1, .82, .8); c.castShadow = c.receiveShadow = false; } return g; }
function makeHome(k) {
  const p = SKY[k], S = new T.Scene(), C = new T.PerspectiveCamera(30, 1, .5, 160); S.environment = studio(p.top, p.hor, '#6b6257', p.key, p.lit ? 4 : 8);
  S.fog = new T.Fog(p.hor, 38, 105);
  const sky = new T.Mesh(ball(110, 32), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: { a: { value: new T.Vector3(...hex(p.top)) }, m: { value: new T.Vector3(...hex(p.mid)) }, b: { value: new T.Vector3(...hex(p.hor)) }, g: { value: new T.Vector3(...hex(p.glow)) }, s: { value: new T.Vector3(...p.sun).normalize() }, n: { value: p.lit === 1 ? 1 : 0 }, t: { value: 0 } },
    vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;uniform vec3 a,m,b,g,s;uniform float n,t;
      float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 d=normalize(p);float y=max(d.y+.012,0.);vec3 c=mix(b,m,smoothstep(0.,.11,y));c=mix(c,a,smoothstep(.07,.34,y));
        float k=max(dot(d,s),0.);c+=g*(pow(k,380.)*.35+pow(k,40.)*.16+pow(k,8.)*.1)*(1.-n*.35);c=mix(c,g,smoothstep(.99935,.9996,k));
        if(n>.5){vec2 q=vec2(atan(d.x,-d.z),d.y)*95.;vec2 i=floor(q);float r=h(i);vec2 f=fract(q)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.6;c+=step(.93,r)*smoothstep(.13,.02,length(f))*(.55+.45*sin(t*2.+r*400.))*smoothstep(.05,.2,d.y);}
        gl_FragColor=vec4(c,1.);}` })); S.add(sky);
  const key = new T.DirectionalLight(p.key, p.ki); key.position.set(-9, 13, 12); key.target.position.set(1, 0, -2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -13, right: 13, top: 12, bottom: -10, near: 1, far: 48 }); key.shadow.bias = -.0006; key.shadow.normalBias = .03; key.shadow.radius = 4; S.add(key, key.target);
  const rim = new T.DirectionalLight(p.glow, p.lit ? 2.2 : 1.6); rim.position.set(p.sun[0], 9, -14); S.add(rim, new T.HemisphereLight(p.amb, '#8a7355', p.ai));
  /* plein met golven van witte en zwarte steentjes */
  const wave = tex(1024, 512, (c, w, h) => { c.fillStyle = '#e9e2d3'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2c36'; for (let b = 0; b < 2; b++) { c.beginPath(); for (let x = 0; x <= w; x += 8) c.lineTo(x, b * h / 2 + h * .2 + sin(x / w * 2 * PI) * h * .13); for (let x = w; x >= 0; x -= 8) c.lineTo(x, b * h / 2 + h * .42 + sin(x / w * 2 * PI) * h * .13); c.fill(); }
    for (let x = 0; x < w; x += 16) for (let y = 0; y < h; y += 16) { c.fillStyle = `rgba(${(x * 7 + y * 13) % 5 > 2 ? '255,255,255' : '0,0,0'},${((x * 31 + y * 17) % 97) / 97 * .13})`; c.fillRect(x, y, 15, 15); c.fillStyle = '#6b665c55'; c.fillRect(x, y, 16, 1.5); c.fillRect(x, y, 1.5, 16); } }, [9, 6]);
  const floor = new T.Mesh(new T.PlaneGeometry(46, 15.4), new T.MeshPhysicalMaterial({ map: wave, roughness: .5, clearcoat: p.lit ? .7 : .25, clearcoatRoughness: .3 })); floor.rotation.x = -PI / 2; floor.position.set(0, 0, 4.2); floor.receiveShadow = true; S.add(floor);
  put(S, box(46, 1.2, .5), matt('#d9c9a8'), 0, -.6, -3.6);
  const street = matt('#5b5a63', { r: .7 }); put(S, box(24, .06, 3), street, 6.9, .01, -2); for (const z of [-1.45, -2.55]) put(S, box(24, .05, .07), M('#c9ced8', { m: .9, r: .25 }), 6.9, .06, z);
  /* zee */
  const nm = tex(256, 256, (c, w, h) => { const d = c.createImageData(w, h), f = (x, y) => { let v = 0; for (const [a, b, s] of [[1, 2, 1], [3, 1, .7], [2, 5, .5], [6, 3, .35], [5, 9, .25], [11, 7, .16]]) v += s * sin((a * x + b * y) / w * 2 * PI + a * 1.7); return v; }; for (let i = 0; i < w * h; i++) { const x = i % w, y = i / w | 0, a = (f(x + 1, y) - f(x - 1, y)) * 2.4, b = (f(x, y + 1) - f(x, y - 1)) * 2.4, l = len(a, b, 1); d.data.set([(-a / l * .5 + .5) * 255, (-b / l * .5 + .5) * 255, (1 / l * .5 + .5) * 255, 255], i * 4); } c.putImageData(d, 0, 0); }, [34, 26]); nm.colorSpace = T.NoColorSpace;
  const sea = new T.Mesh(new T.PlaneGeometry(260, 110), new T.MeshStandardMaterial({ color: p.sea, roughness: .22, metalness: .15, normalMap: nm, normalScale: new T.Vector2(.55, .55) })); sea.rotation.x = -PI / 2; sea.position.set(0, -.75, -58); S.add(sea);
  /* rode hangbrug in de verte */
  const br = new T.Group(), red = matt('#c0392b', { r: .7 }); put(br, box(70, .35, .8), red, 0, 2.6, 0); for (const x of [-14, 14]) for (const z of [-.5, .5]) put(br, box(.7, 11, .5), red, x, 4.6, z);
  const cab = []; for (let i = -35; i <= 35; i++) { const u = Math.abs(i) <= 14 ? i / 14 : (Math.abs(i) - 14) / 21, y = Math.abs(i) <= 14 ? 3.4 + u * u * 6.6 : 10 - u * 7.4 + u * u * .4; cab.push(new T.Vector3(i, y, 0)); if (i % 2 === 0) put(br, box(.06, Math.max(.1, y - 2.6), .06), red, i, (y + 2.6) / 2, 0); }
  put(br, new T.TubeGeometry(new T.CatmullRomCurve3(cab), 90, .11, 5), red); br.position.set(-22, -.6, -52); br.rotation.y = .22; br.traverse(o => { o.castShadow = false; }); S.add(br);
  /* huizen */
  const wins = [], doors = [], cols = ['#f4c542', '#e8604c', '#7db8e8', '#fff3dc', '#f2a0a0', '#8fcfb0', '#f08a3c', '#fdf6e8'], roof = matt('#c65a3a');
  const tiles = [['#1b4fa8', '#ffffff'], ['#2f8f6b', '#fff8e4']].map(([a, b]) => new T.MeshPhysicalMaterial({ map: tex(512, 512, c => azulejo(c, 6, a, b)), roughness: .3, clearcoat: .9, clearcoatRoughness: .15 }));
  const house = (x, y, z, w, h, c, d = 2.4, tl = 0) => { const m = tl ? tiles[tl - 1] : matt(cols[c]); put(S, box(w, h, d), m, x, y + h / 2, z); put(S, box(w + .1, .12, d + .16), matt('#fff8ea'), x, y + h, z);
    const q = put(S, extr(poly([[-d / 2 - .18, 0], [d / 2 + .18, 0], [0, .8]]), w + .06, 0), roof, x, y + h + .05, z, 0, PI / 2); q.material = roof;
    const n = Math.max(2, Math.round(w / .85)), f = Math.floor((h - 1.05) / 1.05); for (let i = 0; i < n; i++) { const wx = x - w / 2 + (i + .5) * w / n; for (let j = 0; j < f; j++) wins.push([wx, y + 1.95 + j * 1.05, z + d / 2 + .02]); (i % 2 === c % 2 ? doors : wins).push([wx, y + (i % 2 === c % 2 ? .52 : .85), z + d / 2 + .02]); } };
  let hx = -3.4; [[2, 3.4, 3], [1.8, 4.3, 0, 1], [2.1, 3.7, 1], [1.7, 4.8, 3], [2.2, 4.0, 0], [1.9, 5.0, 4, 2], [2.1, 3.9, 2], [1.8, 4.6, 6], [2.2, 3.6, 7], [2, 4.7, 1], [2, 4.0, 5]].forEach(([w, h, c, tl]) => { house(hx + w / 2, 0, -5.2, w, h, c, 2.4, tl); hx += w + .02; });
  put(S, box(24, 3.4, 7), matt('#a7b77a'), 9.6, 1.4, -10.2); hx = 2.2; [[2.2, 3, 5], [1.9, 3.8, 3], [2.2, 3.2, 0], [2, 4.2, 4], [2.2, 3.1, 2], [2, 3.9, 1], [2.1, 3.3, 7], [2, 3.8, 6]].forEach(([w, h, c]) => { house(hx + w / 2, 2.9, -10, w, h, c); hx += w + .05; });
  const ch = church(p.lit); ch.position.set(-1.1, 2.6, -10); ch.scale.setScalar(1.02); ch.rotation.y = -.12; S.add(ch); put(S, cyl(3.4, 4.2, 3.6, 40), matt('#a7b77a'), -1.3, .9, -10.4);
  const O = new T.Object3D(), inst = (list, geo, m, dx = 0, dy = 0, dz = 0) => { const q = new T.InstancedMesh(geo, m, list.length); list.forEach(([x, y, z], i) => { O.position.set(x + dx, y + dy, z + dz); O.updateMatrix(); q.setMatrixAt(i, O.matrix); }); q.castShadow = true; S.add(q); return q; };
  const glow = (_, i) => p.lit > 0 && (i * 7919 % 11) / 11 < .62 * p.lit + .1;
  inst(wins, box(.52, .74, .08), matt('#ffffff')); inst(wins.filter((w, i) => !glow(w, i)), box(.4, .62, .1), M('#27466f', { r: .12 })); const warm = wins.filter(glow); if (warm.length) inst(warm, box(.4, .62, .1), M('#ffd27a', { e: '#ffae3d', ei: 1.5, r: .4 }));
  inst(wins.filter((_, i) => i % 3 === 0), box(.66, .1, .3), M('#d3121f'), 0, -.42, .12); inst(wins.filter((_, i) => i % 3 === 0), new T.SphereGeometry(.12, 8, 6), matt('#3f9a4d'), .1, -.33, .16); inst(wins.filter((_, i) => i % 3 === 0), new T.SphereGeometry(.1, 8, 6), matt('#ff6f91'), -.12, -.32, .18);
  inst(doors, box(.62, 1.16, .08), matt('#fff8ea')); inst(doors, box(.48, 1.04, .12), M('#17603f', { r: .5 }));
  /* lantaarns, boompjes, bootje */
  const iron = M('#20242f', { r: .4, m: .5 }), bulb = M('#fff4d0', { e: '#ffcf70', ei: p.lit * 3.2 });
  for (const [x, z] of [[-4.6, -3], [-9.4, -3], [4.4, .1], [10.5, .1]]) { put(S, cyl(.05, .1, 2.7, 12), iron, x, 1.35, z); put(S, cyl(.18, .24, .2, 12), iron, x, .1, z); put(S, cyl(.2, .13, .42, 6), bulb, x, 2.9, z); put(S, new T.ConeGeometry(.28, .24, 6), iron, x, 3.22, z); if (p.lit && x > -6 && x < 9) { const l = new T.PointLight('#ffc46b', 16 * p.lit, 9, 2); l.position.set(x, 2.8, z + .35); S.add(l); } }
  for (const [x, z, s] of [[5.9, .3, 1], [8.3, .2, .85], [-6.6, -2.9, .8]]) { put(S, lathe([[0, 0], [.34, 0], [.46, .55], [.4, .55], [.36, .5], [0, .48]], 24), M('#c8553d', { r: .6 }), x, 0, z, 0, 0, 0, s); put(S, cyl(.05, .07, .9, 8), matt('#6d4a2c'), x, .8 * s, z, 0, 0, 0, s); put(S, ball(.62, 20), matt('#3f8a45'), x, 1.65 * s, z, 0, 0, 0, s); for (let i = 0; i < 9; i++) { const a = i * 2.4, y = -.4 + i * .1; put(S, ball(.1, 10), M('#ff8a1f'), x + cos(a) * .58 * s, (1.65 + y * .8) * s, z + sin(a) * .58 * s, 0, 0, 0, s); } }
  const boat = new T.Group(); put(boat, extr(poly([[-1.6, .5], [1.7, .7], [1.2, -.1], [-1.2, -.1]]), .5, .08), M('#1a57c9'), 0, 0, 0); put(boat, cyl(.04, .05, 3.2, 8), matt('#6d4a2c'), .1, 1.8, 0); put(boat, extr(poly([[0, 0], [1.4, .2], [0, 2.7]]), .03, 0), M('#fff6e0', { d: 1 }), .16, .55, 0); put(boat, extr(poly([[0, 0], [-1.1, .1], [0, 2.3]]), .03, 0), M('#d3121f', { d: 1 }), .04, .6, 0); boat.position.set(-9, -.6, -17); S.add(boat);
  const tr = tram(); tr.userData.glass.emissiveIntensity = p.lit * 1.4; tr.position.set(9, .06, -2); S.add(tr); const head = new T.SpotLight('#ffe2a0', p.lit * 60, 9, .5, .7, 1.6); head.position.set(-2, .95, 0); head.target.position.set(-7, .1, .6); if (p.lit) tr.add(head, head.target);
  /* wolken en meeuwen */
  const cm = new T.MeshLambertMaterial({ color: p.lit === 1 ? '#53699f' : '#ffffff', emissive: p.hor, emissiveIntensity: p.lit === 1 ? .1 : .28, fog: false }), clouds = [[-20, 13, -50, 2.2], [3, 15.5, -55, 2.6], [22, 13.5, -52, 2], [-44, 17, -60, 2.8]].map(([x, y, z, s]) => { const c = cloud(cm); c.position.set(x, y, z); c.scale.setScalar(s); S.add(c); return c; });
  const wm = new T.MeshLambertMaterial({ color: p.lit === 1 ? '#b8c8ee' : '#ffffff', side: T.DoubleSide }), wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.12, 0, 0, .16, .55, .06, .02, .55, .06, .02, 0, 0, .16, 1.1, 0, .12], 3)); wg.computeVertexNormals();
  const gulls = [0, 1, 2].map(i => { const g = new T.Group(), a = new T.Mesh(wg, wm), b = new T.Mesh(wg, wm); b.scale.x = -1; g.add(a, b); g.scale.setScalar(.55); g.userData = { a, b, i }; S.add(g); return g; });
  return { k, S, C, sky, nm, tr, boat, clouds, gulls };
}
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
const HOME = {
  enter() { const k = WERELD.uur || partOfDay(); if (home?.k !== k) { home?.S.traverse(o => { if (o !== galo && o.geometry && !galo?.getObjectById(o.id)) o.geometry.dispose(); }); home = makeHome(k); } home.S.add(galo); galo.position.set(0, 0, 1.6); galo.scale.setScalar(1); galo.userData.base.visible = true; R.toneMappingExposure = SKY[k].ex; return home; },
  size(w, h) {
    const wide = w >= 620, low = wide ? 44 : 22, sh = wide ? h - low : Math.min(h - low, 262), C = home.C, dist = 14; C.aspect = w / h; C.fov = 2 * Math.atan(h * 5.75 / sh / 2 / dist) * 180 / PI; C.updateProjectionMatrix();
    C.projectionMatrix.elements[8] = wide ? -(w > 1150 ? .46 : .54) : 0; C.projectionMatrix.elements[9] = (h - 2 * low - sh) / h; C.projectionMatrixInverse.copy(C.projectionMatrix).invert();   // het beeld schuift naar rechts (of op een telefoon naar onder), naast de tekst
  },
  tick(t) {
    const { C, sky, nm, tr, boat, clouds, gulls } = home; animGalo(t, .62); sky.material.uniforms.t.value = t; nm.offset.set(t * .012, t * .02);
    C.position.set(.2 + eye.x * .7, 3.35 - eye.y * .35, 15.6); C.lookAt(0, 2.45, 1.6);
    const q = (t % 34) / 34, u = q < .36 ? ease(q / .36) : q < .5 ? 1 : q < .86 ? 1 - ease((q - .5) / .36) : 0; tr.position.x = mix(17, -2.6, u); tr.position.y = .06 + sin(t * 9) * .008 * (u > 0 && u < 1 ? 1 : 0); tr.rotation.z = sin(t * 5) * .003;
    boat.position.set(-10 + sin(t * .05) * 4, -.62 + sin(t * 1.1) * .06, -17); boat.rotation.z = sin(t * .9) * .035;
    clouds.forEach((c, i) => { c.position.x += .004 * (1 + i % 2); if (c.position.x > 46) c.position.x = -60; });
    gulls.forEach(g => { const i = g.userData.i, a = t * .22 + i * .5; g.position.set(-5 + cos(a) * (6 + i), 6.1 + i * .5 + sin(a * 2) * .3, -7 + sin(a) * 4); g.rotation.y = -a - PI / 2 + PI; const f = sin(t * 7 + i * 2) * .45 * (sin(t * .8 + i) > -.2 ? 1 : .15); g.userData.a.rotation.z = f; g.userData.b.rotation.z = -f; });
  }
};

/* ---------- de haan in de les en bij "klaar" ---------- */
let solo = null, party = null, soft = null;
const softEnv = () => soft ||= studio('#8fb0ea', '#c3d2ee', '#8d7d68', '#ffffff', 7);
function stage() {
  const S = new T.Scene(), C = new T.PerspectiveCamera(26, 1, .5, 60), k = new T.DirectionalLight('#fff3df', 2.5); S.environment = softEnv(); k.position.set(-2.2, 11, 4.5); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); Object.assign(k.shadow.camera, { left: -4, right: 4, top: 5.5, bottom: -3 }); k.shadow.bias = -.0006; k.shadow.normalBias = .03; k.shadow.radius = 4;
  const r = new T.DirectionalLight('#9ec1ff', 2.4); r.position.set(6, 5, -7); S.add(k, r); const f = new T.Mesh(new T.PlaneGeometry(14, 14), new T.ShadowMaterial({ opacity: .26 })); f.rotation.x = -PI / 2; f.receiveShadow = true; S.add(f); return { S, C };
}
const aim = (C, w, h, wantW, wantH, y, z) => { C.aspect = w / h; const d = z, v = Math.max(wantH, wantW / C.aspect); C.fov = 2 * Math.atan(v / 2 / d) * 180 / PI; C.position.set(0, y + 1.3, d); C.lookAt(0, y, 0); C.updateProjectionMatrix(); };
const MAAT = { enter() { solo ||= stage(); solo.S.add(galo); galo.position.set(0, 0, 0); galo.scale.setScalar(1); R.toneMappingExposure = 1.05; return solo; }, size(w, h) { aim(solo.C, w, h, 5.3, 5.5, 2.25, 14); }, tick(t) { animGalo(t, .72 + PI * 0); } };
const starShape = (a, b, n = 5) => poly(Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? b : a, q = PI / 2 + i * PI / n; return [cos(q) * r, sin(q) * r]; }));
const FIN = {
  enter() {
    if (!party) { party = stage(); const S = party.S, gold = M('#ffc72e', { m: .75, r: .2, g: 1 });
      const tl = new T.MeshPhysicalMaterial({ map: tex(1024, 128, c => azulejo(c, 16)), roughness: .3, clearcoat: 1 }); tl.map.wrapS = T.RepeatWrapping; tl.map.repeat.set(2, 1);
      const pod = new T.Group(); put(pod, cyl(2.05, 2.05, .62, 72), tl, 0, -.36, 0); put(pod, cyl(2.15, 2.15, .1, 72), gold, 0, -.02, 0); put(pod, cyl(2.3, 2.3, .14, 72), gold, 0, -.72, 0); S.add(pod);
      const stars = new T.Group(); for (let i = 0; i < 5; i++) put(stars, extr(starShape(.34, .16), .06, .05, 2), gold, cos(i * 1.2566) * 2.5, 0, sin(i * 1.2566) * 2.5); S.add(stars);
      const beam = new T.Mesh(cyl(.5, 2.9, 7.4, 48), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: 'varying vec2 u;varying vec3 n,v;void main(){float k=pow(abs(dot(n,v)),2.2)*smoothstep(0.,.55,u.y)*.2;gl_FragColor=vec4(vec3(1.,.86,.5)*k,k);}' })); beam.position.y = 3.5; S.add(beam);
      Object.assign(party, { pod, stars, beam }); }
    party.S.add(galo); galo.position.set(0, .03, 0); galo.scale.setScalar(1); R.toneMappingExposure = 1.05; const good = mood === 'feest'; party.stars.visible = party.beam.visible = good; return party;
  },
  size(w, h) { aim(party.C, w, h, 6, 6.6, 1.95, 16); },
  tick(t) { animGalo(t, .55); party.pod.rotation.y = t * .25; party.stars.rotation.y = t * .7; party.stars.children.forEach((s, i) => { s.position.y = 2.4 + sin(t * 1.6 + i * 1.3) * .7; s.rotation.y = t * 1.4 + i; s.scale.setScalar(ease(clamp((t - moodAt - .3 - i * .08) * 2.2)) || .001); }); }
};
const MODES = { home: HOME, maat: MAAT, fin: FIN };

/* ---------- afspelen, met een snelheid die bij het toestel past ---------- */
let oud = 0, proef = 0, beat = 0, ratio = 0, W = 0, H = 0, act = null, last = 0, avg = 0, cnt = 0, skip = 1, off = 0, still = false;
function fit() {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return false;
  if (!ratio) ratio = Math.min(devicePixelRatio || 1, 2);
  const r = Math.min(ratio, Math.sqrt((w < 620 ? 9e5 : 2.1e6) / (w * h)));
  if (w !== W || h !== H || r !== R.getPixelRatio()) { W = w; H = h; R.setPixelRatio(r); R.setSize(w, h, false); MODES[mode].size(w, h); } return true;
}
function draw(t) { if (!fit()) return false; now = t; eye.x += (eye.tx - eye.x) * .06; eye.y += (eye.ty - eye.y) * .06; MODES[mode].tick(t); if (beat++ & 1 || !cnt) R.shadowMap.needsUpdate = true; R.render(act.S, act.C); if (!host.classList.contains('d3')) host.classList.add('d3'); return true; }
function frame(ms) {
  raf = 0; if (!R || !host?.isConnected || document.hidden || !seen) return;
  const dt = ms - last;
  if (dt >= 1000 / 61 * skip - 3) {
    if (last && dt < 300 && !busy) { avg += dt; if (++cnt === 45) { const a = avg / 45; avg = cnt = 0; slower(a); } }
    last = ms; if (!draw(ms / 1000) && mode) { raf = 0; return; }
  }
  if (!still && !calm.matches && on) raf = requestAnimationFrame(frame);
}
function slower(a) {                                // eerst minder scherp, dan 30 beelden per seconde, dan stilstaand
  const p = proef; proef = 0; if (p && a > p * .9 && a > 28 && a < 38) { ratio = oud; skip = 2; return; }   // minder scherp hielp niet: het toestel toont er gewoon 30 per seconde
  if (a < (skip > 1 ? 45 : 25)) return;
  if (ratio > 1.3) { oud = ratio; proef = a; ratio = 1.25; } else if (ratio > .95) ratio = .9; else if (off++ < 1) { act.S.traverse(o => { if (o.shadow?.mapSize.x > 1024) { o.shadow.mapSize.set(1024, 1024); o.shadow.map?.dispose(); o.shadow.map = null; } }); } else if (skip < 2) skip = 2; else still = true;
}
function run() { if (R && host && !raf && !document.hidden) { last = 0; avg = cnt = 0; raf = requestAnimationFrame(frame); } }
function mount() {
  if (!on) return; if (state === 'leeg') return void ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 1500 }) : setTimeout(load, 300));
  if (state === 'stuk') return document.querySelectorAll('[data-i3]').forEach(e => pics[e.dataset.i3] && show(e, e.dataset.i3));
  if (state !== 'klaar') return;
  try {
    const open = !document.querySelector('#ses')?.hidden, h = open ? document.querySelector('#ses [data-w3]') || vis(document.querySelector('#maat')) : document.querySelector('#main [data-w3]');
    if (!h) { host?.classList.remove('d3'); host = null; mode = ''; cv.remove(); }
    else {
      if (!galo) galo = makeGalo();
      if (host !== h || cv.parentNode !== h) { host?.classList.remove('d3'); host = h; mode = h.dataset.w3; act = MODES[mode].enter(); W = 0; h.prepend(cv); eye.x = eye.tx = 0; seen = true; kijk?.unobserve(cv); kijk?.observe(cv); draw(performance.now() / 1000); }
      run();
    }
    icons();
  } catch (e) { fail(e); }
}
const vis = e => e && e.offsetWidth ? e : null;
document.addEventListener('visibilitychange', run); addEventListener('resize', () => { if (state === 'klaar') { if (document.querySelector('#maat') === host || !host) mount(); if (calm.matches && host) draw(now); run(); } });
document.addEventListener('pointermove', e => { eye.tx = clamp(e.clientX / innerWidth * 2 - 1, -1, 1); eye.ty = clamp(e.clientY / innerHeight * 2 - 1, -1, 1); }, { passive: true });
document.addEventListener('click', e => { if (host && !calm.matches && host.contains(e.target) && !e.target.closest('button,a')) hop(); });
const hop = () => { hopAt = performance.now() / 1000; };
function feel(m) { mood = m; moodAt = performance.now() / 1000; if (m === 'ja' || m === 'feest') hop(); }

/* ---------- een 3D-voorwerp per hoofdstuk, één keer getekend en dan een gewoon plaatje ---------- */
const pics = {}; let shop = null, queue = [], busy = false;
const doll = (g, x, z, s, c, hair) => { put(g, lathe([[0, 0], [.42, 0], [.46, .06], [.4, .5], [.26, .86], [.18, .95], [0, .96]], 36), M(c), x, 0, z, 0, 0, 0, s); put(g, ball(.3), M('#f2c39b'), x, 1.18 * s, z, 0, 0, 0, s); put(g, new T.SphereGeometry(.325, 28, 16, 0, 7, 0, 1.5), M(hair), x, 1.2 * s, z - .02, -.35, 0, 0, s); for (const e of [-.1, .1]) put(g, ball(.035, 10), M('#14151c'), x + e * s, 1.2 * s, z + .285 * s); };
const letter = (t, bg) => { const m = new T.MeshPhysicalMaterial({ map: tex(256, 256, c => { c.fillStyle = bg; c.fillRect(0, 0, 256, 256); c.fillStyle = '#fff'; c.font = '800 190px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 128, 142); }), roughness: .35, clearcoat: .9 }); return m; };
const flag = d => new T.MeshPhysicalMaterial({ map: tex(384, 256, d), roughness: .5, clearcoat: .4, side: T.DoubleSide });
const cross = (g, m, x, y, z, s = 1) => { put(g, rbox(.14, .8, .1, .03, .03), m, x, y, z, 0, 0, 0, s); put(g, rbox(.5, .14, .1, .03, .03), m, x, y + .13 * s, z, 0, 0, 0, s); };
const THINGS = {
  basis(g) { const b = (c, x, y, z, f, d) => { put(g, rbox(2.1, 1.35, .34, .42, .1), M(c), x, y, z); put(g, extr(poly([[0, 0], [.55, 0], [f * .1, -.55]]), .14, .06), M(c), x - (f > 0 ? .1 : .45), y - .55, z); for (const i of [-1, 0, 1]) put(g, ball(.14), M(d), x + i * .45, y, z + .18); }; b('#ffb800', .55, 1.75, -.35, 1, '#ffffff'); b('#ffffff', -.35, .9, .25, -1, '#1a57c9'); },
  kennis(g) { put(g, rbox(2, 2.5, .2, .2, .06), M('#ffffff')); put(g, rbox(2, .62, .22, .12, .06), M('#d3121f'), 0, .95, .01); put(g, ball(.36), M('#f2c39b'), 0, .22, .14, 0, 0, 0, 1, 1, .5); put(g, new T.SphereGeometry(.62, 28, 14, 0, 7, 0, PI / 2), M('#1a57c9'), 0, -.72, .1, 0, 0, 0, 1, .85, .4); put(g, rbox(.5, .22, .26, .08, .05), M('#ffc72e', { m: .7, r: .25 }), 0, 1.36, 0); for (const s of [1, -1]) put(g, rbox(.16, 1.2, .05, .02, .02), M('#1a57c9'), s * .3, 1.95, 0, 0, 0, s * -.5); },
  welkom(g) { const c = church(.35); g.add(c); put(g, cyl(2.9, 3, .2, 48), M('#8fbf5a', { r: .7 }), -.3, -.1, .3); },
  zijn(g) { const b = (t, c, x, y, r) => put(g, rboxUV(1.15), letter(t, c), x, y, 0, 0, r, 0); b('S', '#1a57c9', -.64, .58, .12); b('T', '#d3121f', .64, .58, -.18); b('E', '#e59a00', .02, 1.74, .1); },
  bidden(g) { const w = M('#ffffff', { r: .5 }); put(g, blob((x, y, z) => smin(smin(ell(x * .92 - y * .36, y * .92 + x * .36, z, 1.05, .46, .42), ell(x + .92, y - .62, z, .3, .3, .28), .3), cone(x, y, z, [.8, -.35, 0], [1.5, -.62, 0], .24, .1), .25), [-1.5, -1, -.7], [1.9, 1.2, .7], .075), w);
    for (const s of [1, -1]) for (let i = 0; i < 4; i++) put(g, feather(1.7 - i * .26, .5, .5), w, -.15 + i * .16, .22, s * .26, s * -.5, s * .5, 1.25 - i * .3); put(g, new T.ConeGeometry(.09, .28, 16), M('#ffb800'), -1.28, .6, 0, 0, 0, PI / 2); for (const s of [1, -1]) put(g, ball(.045, 10), M('#14151c'), -1.04, .72, s * .25);
    put(g, cyl(.025, .025, .8, 8), matt('#5a7d2a'), -1.45, .4, .02, 0, 0, .5); for (let i = 0; i < 5; i++) put(g, ball(.13, 12), M('#4f9a3a'), -1.6 + i * .09, .1 + i * .14, i % 2 ? .1 : -.1, 0, 0, i % 2 ? .7 : -.3, 1, .45, .3); },
  familie(g) { doll(g, -.72, 0, 1.45, '#1a57c9', '#3a2418'); doll(g, .55, -.05, 1.3, '#d3121f', '#1d1410'); doll(g, -.08, .62, .8, '#ffb800', '#5b3418'); },
  getal(g) { put(g, cyl(1.12, 1.12, .5, 56), M('#d3121f'), 0, 0, 0, PI / 2); put(g, cyl(.94, .94, .06, 56), M('#ffffff'), 0, 0, .25, PI / 2); put(g, new T.TorusGeometry(1.02, .1, 14, 56), M('#d3121f'), 0, 0, .25); for (let i = 0; i < 12; i++) put(g, box(.05, i % 3 ? .1 : .2, .03), M('#14151c'), sin(i * PI / 6) * .78, cos(i * PI / 6) * .78, .29, 0, 0, -i * PI / 6); put(g, rbox(.1, .5, .04, .03, .015), M('#14151c'), -.17, .14, .32, 0, 0, .9); put(g, rbox(.08, .7, .04, .03, .015), M('#14151c'), .16, .27, .34, 0, 0, -.5); put(g, ball(.09), M('#ffb800'), 0, 0, .34);
    for (const s of [1, -1]) { put(g, new T.SphereGeometry(.42, 28, 14, 0, 7, 0, PI / 2), M('#ffc72e', { m: .7, r: .22 }), s * .68, .98, 0, 0, 0, s * -.6); put(g, new T.CapsuleGeometry(.09, .35, 4, 10), M('#8d1019'), s * .62, -1.08, 0, 0, 0, s * .5); } put(g, new T.TorusGeometry(.24, .06, 10, 24, PI), M('#ffc72e', { m: .7, r: .22 }), 0, 1.3, 0); },
  dienst(g) { const q = new T.Group(); q.rotation.z = -.55; g.add(q); put(q, ball(.62), M('#b9c2d3', { m: .85, r: .38 }), 0, 1.15, 0); for (let i = -3; i <= 3; i++) put(q, new T.TorusGeometry(Math.sqrt(.4 - i * i * .02), .018, 6, 40), M('#6b7487', { m: .8 }), 0, 1.15 + i * .145, 0, PI / 2); put(q, cyl(.52, .46, .26, 40), M('#ffc72e', { m: .7, r: .22 }), 0, .68, 0); put(q, cyl(.42, .24, 2, 36), M('#1a57c9'), 0, -.42, 0); put(q, rbox(.16, .3, .1, .05, .03), M('#ffffff'), 0, .1, .37); for (const [r, a] of [[1.0, 1], [1.35, 1]]) put(g, new T.TorusGeometry(r, .07, 10, 30, 1.1), M('#d3121f'), .62, .98, 0, 0, 0, -.25); },
  eten(g) { put(g, lathe([[0, 0], [.95, 0], [1.2, .14], [1.16, .2], [.9, .1], [0, .08]]), M('#ffffff'), -.6, 0, 0); put(g, lathe([[0, .1], [.36, .1], [.44, .18], [.66, .9], [.61, .9], [.4, .24], [0, .2]]), M('#1a57c9'), -.6, .02, 0); put(g, cyl(.58, .55, .03, 40), M('#3b1c0d', { r: .15 }), -.6, .78, 0); put(g, new T.TorusGeometry(.24, .075, 12, 28), M('#1a57c9'), -1.3, .55, 0); put(g, cyl(.85, .6, .42, 24), M('#d98a35', { r: .7, g: .2 }), .95, .24, .5); for (let i = 0; i < 24; i++) put(g, cyl(.05, .035, .46, 6), M('#c97a2a', { r: .7, g: .1 }), .95 + cos(i * .2618) * .77, .26, .5 + sin(i * .2618) * .77, sin(i * .2618) * .5, 0, cos(i * .2618) * -.5); put(g, ball(.78), M('#ffc93c', { r: .2, g: 1 }), .95, .42, .5, 0, 0, 0, 1, .16, 1); for (const [x, z, r] of [[.75, .45, .17], [1.15, .75, .13], [1.2, .3, .15], [.85, .9, .1]]) put(g, ball(r), M('#7a3a10', { r: .3 }), x, .52, z, 0, 0, 0, 1, .22, 1); g.userData.rx = .75; },
  doen(g) { put(g, ball(1.2, 48), M('#ffffff', { r: .4 })); const v = new T.IcosahedronGeometry(1.2).attributes.position, done = new Set(); for (let i = 0; i < v.count; i++) { const a = [v.getX(i), v.getY(i), v.getZ(i)], k = a.map(x => x.toFixed(1)).join(); if (done.has(k)) continue; done.add(k); const m = put(g, new T.SphereGeometry(1.215, 5, 1, 0, 2 * PI, 0, .36), M('#14151c')); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...a).normalize()); } g.children.slice(1).forEach(m => { m.geometry = lathe([[.43, 1.12], [.42, 1.18], [.2, 1.235], [0, 1.24]], 5); m.geometry.computeVertexNormals(); }); g.rotation.x = .3; },
  geloof(g) { const gold = M('#ffc72e', { m: .75, r: .2 }); for (let i = 0; i < 16; i++) put(g, new T.ConeGeometry(.09, .5 + (i % 2) * .25, 10), gold, cos(i * PI / 8) * 1.5, sin(i * PI / 8) * 1.45 + .05, -.15, 0, 0, i * PI / 8 - PI / 2); put(g, extr(heartShape(1.18), .2, .12), gold, 0, 0, -.05); put(g, extr(heartShape(.92), .34, .2), M('#d3121f', { r: .25, g: 1 }), 0, .02, .05); cross(g, M('#ffffff'), 0, .05, .45, .95); },
  gevoel(g) { put(g, ball(1.15, 48), M('#ffc21f', { r: .3 })); for (const s of [1, -1]) { put(g, ball(.17), M('#14151c', { r: .1 }), s * .4, .28, 1.02, 0, 0, 0, 1, 1.35, .5); put(g, ball(.05, 10), M('#ffffff', { e: '#ffffff' }), s * .4 - .05, .4, 1.11); put(g, ball(.2), M('#ff7a59'), s * .72, -.12, .86, 0, s * .6, 0, 1, .7, .3); } put(g, new T.TorusGeometry(.52, .075, 12, 40, PI * .8), M('#7a1f1a'), 0, -.02, .98, -.12, 0, PI * 1.1); g.userData.ry = -.16; },
  onderweg(g) { const t = tram(); t.userData.glass.emissiveIntensity = .25; t.userData.glass = null; g.add(t); put(g, box(5, .12, 2.4), M('#7c7f8c', { r: .8, g: 0 }), 0, -.05, 0); g.userData.ry = .62; },
  tijden(g) { put(g, rbox(2.2, 2.1, .4, .2, .07), M('#ffffff')); put(g, rbox(2.22, .66, .44, .18, .07), M('#d3121f'), 0, .74, 0); for (const s of [1, -1]) put(g, new T.TorusGeometry(.17, .05, 10, 24), M('#c9ced8', { m: .9, r: .2 }), s * .6, 1.06, .05, 0, PI / 2); for (let i = 0; i < 12; i++) { const n = i === 7; put(g, rbox(n ? .4 : .3, n ? .36 : .26, .08, .06, .025), M(n ? '#ffb800' : i < 7 ? '#a9c4f0' : '#dfe8f7'), -.7 + (i % 4) * .47, .16 - (i / 4 | 0) * .44, .24); } },
  brpt(g) { const w = geoWave(1.7, 1.12), P = flag((c, a, h) => { c.fillStyle = '#046a38'; c.fillRect(0, 0, a * .4, h); c.fillStyle = '#da291c'; c.fillRect(a * .4, 0, a, h); c.fillStyle = '#ffe000'; c.beginPath(); c.arc(a * .4, h / 2, 50, 0, 7); c.fill(); c.fillStyle = '#da291c'; c.fillRect(a * .4 - 26, h / 2 - 32, 52, 58); c.fillStyle = '#fff'; c.fillRect(a * .4 - 17, h / 2 - 23, 34, 40); });
    const gold = M('#ffc72e', { m: .7, r: .22 }); for (const [x, z, r, m, y] of [[-.35, .3, .16, P, 0], [-.2, -.3, -.12, P, .55]]) { const q = new T.Group(); q.rotation.z = r; q.position.set(x, 0, z); g.add(q); put(q, cyl(.05, .05, 3 + y, 14), matt('#8a5a33'), -.62, y / 2, 0); put(q, ball(.11), gold, -.62, 1.55 + y, 0); put(q, w, m, .26, .88 + y, 0); } },
  dienen(g) { put(g, lathe([[0, 0], [.95, 0], [1.02, .08], [1.25, .95], [1.18, .98], [.96, .2], [0, .16]], 40), M('#b9773a', { r: .7, g: .2 })); for (let i = 0; i < 5; i++) put(g, new T.TorusGeometry(1.0 + i * .055, .05, 8, 44), M(i % 2 ? '#d99a55' : '#a5652c', { r: .7, g: .2 }), 0, .12 + i * .19, 0, PI / 2); put(g, new T.TorusGeometry(1.12, .08, 12, 48, PI), M('#a5652c', { r: .7, g: .2 }), 0, .92, 0, 0, .35); for (const [x, z, r, a] of [[-.4, .2, .3, .5], [.35, .3, -.4, -.4], [0, -.35, .1, 1.4]]) { put(g, new T.CapsuleGeometry(.32, .7, 8, 20), M('#dc9540', { r: .6, g: .3 }), x, 1.02, z, 0, a, PI / 2 + r * .4); } for (let i = 0; i < 11; i++) put(g, ball(.16, 16), M('#6a2a86', { r: .25 }), .55 + cos(i * 2.4) * .2 + .1, 1.12 - i * .045, .75 + sin(i * 2.4) * .16 + i * .01); for (let i = 0; i < 2; i++) put(g, ball(.2, 12), M('#4f9a3a'), .5 + i * .3, 1.3, .7, 0, 0, i ? .6 : -.6, 1, .3, .6); },
  bijbel(g) { const c = M('#8f1220', { r: .5 }), gold = M('#ffc72e', { m: .75, r: .22 }); put(g, rbox(2, 2.7, .62, .06, .04), M('#fbf3dc', { r: .8, g: 0 }), .06, 0, 0, 0, 0, 0, .96, .95, 1); for (const s of [1, -1]) put(g, rbox(2.12, 2.8, .1, .1, .04), c, 0, 0, s * .34); put(g, cyl(.39, .39, 2.8, 28), c, -1.02, 0, 0, 0, 0, 0, .5, 1, 1); cross(g, gold, .05, .15, .42, 1.65); put(g, rbox(.2, .9, .03, .02, .01), M('#ffb800'), .55, -1.6, 0); for (const y of [1.15, -1.15]) put(g, box(.42, .06, .84), gold, -1.03, y, 0); g.userData.ry = .5; },
  kaart(g) { const m = new T.MeshPhysicalMaterial({ map: tex(512, 512, c => azulejo(c, 3)), roughness: .25, clearcoat: 1 }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(.5, .5); [['#ffb800', .42, -.2], ['#d3121f', .08, 0], ['', -.28, .2]].forEach(([c, r, z]) => { const q = new T.Group(); q.position.set(0, -1.2, z); q.rotation.z = -r; g.add(q); put(q, rbox(1.7, 2.35, .12, .2, .04), c ? M(c) : M('#ffffff'), 0, 1.3, 0); if (!c) put(q, extr(rr(1.42, 2.06, .12), .02, .01), m, 0, 1.3, .07); }); },
  boek(g) { const c = M('#1a57c9'); put(g, rbox(2.3, .5, 1.7, .05, .04), M('#fbf3dc', { r: .8, g: 0 }), 0, 0, 0); for (const s of [1, -1]) put(g, rbox(2.45, .1, 1.85, .04, .03), c, 0, s * .28, 0); put(g, rbox(2.2, .42, 1.6, .05, .04), M('#fbf3dc', { r: .8, g: 0 }), .1, .58, 0, 0, .2); for (const y of [.36, .82]) put(g, rbox(2.35, .1, 1.75, .04, .03), M('#d3121f'), .1, y, 0, 0, .2); const q = new T.Group(); q.position.set(.1, 1.75, .5); q.rotation.set(-.15, 0, .6); g.add(q); put(q, new T.TorusGeometry(.72, .13, 16, 48), M('#ffc72e', { m: .75, r: .2 })); put(q, cyl(.68, .68, .05, 40), M('#cfe6ff', { r: .05, g: 1 }), 0, 0, 0, PI / 2); put(q, new T.CapsuleGeometry(.13, .8, 6, 14), M('#14151c'), 0, -1.35, 0); },
  groep(g) { galo ||= makeGalo(); const u = galo.userData; galo.userData = {}; try { for (const [x, z, s, r] of [[-1.7, -.9, .82, .9], [1.7, -.9, .82, .35], [0, .5, 1, .62]]) { const c = galo.clone(); c.position.set(x, 0, z); c.scale.setScalar(s); c.rotation.set(0, r, 0); c.children[0].position.y = 0; c.children[0].rotation.set(0, 0, 0); c.children[0].scale.set(1, 1, 1); g.add(c); } } finally { galo.userData = u; } g.userData.ry = 0; },
  ik(g) { const o = M('#ffc72e', { m: .8, r: .18, g: 1 }); put(g, lathe([[0, .0], [.2, .05], [.24, .5], [.55, .75], [.95, 1.35], [1.05, 2.1], [.98, 2.1], [.86, 1.4], [.4, .9], [0, .8]], 56), o); for (const s of [1, -1]) put(g, new T.TorusGeometry(.42, .09, 12, 32, PI * 1.25), o, s * 1.02, 1.62, 0, 0, 0, s > 0 ? -PI * .62 : PI * .37); put(g, cyl(.55, .7, .22, 40), o, 0, -.08, 0); put(g, cyl(.82, .9, .5, 40), M('#1a57c9'), 0, -.42, 0); put(g, extr(starShape(.4, .19), .08, .05, 2), M('#d3121f'), 0, 1.5, .93, -.12); }
};
function rboxUV(s) { const g = rbox(s, s, s, .12, .08), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const [a, b, c] = [n.getX(i), n.getY(i), n.getZ(i)].map(Math.abs), x = p.getX(i) / s, y = p.getY(i) / s, z = p.getZ(i) / s; c >= a && c >= b ? u.setXY(i, x + .5, y + .5) : a >= b ? u.setXY(i, .5 - z * Math.sign(n.getX(i)), y + .5) : u.setXY(i, x + .5, .5 - z); } return g; }
function geoWave(w, h) { const g = new T.PlaneGeometry(w, h, 24, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / w + .5; p.setZ(i, sin(x * 6.5) * .13 * x); p.setY(i, p.getY(i) - x * x * .08); } g.computeVertexNormals(); return g; }
function shoot(k) {
  shop ||= (() => { const s = stage(); s.S.children.filter(o => o.isMesh).forEach(o => s.S.remove(o)); return s; })();
  const g = new T.Group(), px = 208; THINGS[k](g); const o = new T.Group(); o.add(g); g.rotation.y = g.userData.ry ?? -.38; o.rotation.x = g.userData.rx ?? .2; shop.S.add(o); o.updateMatrixWorld(true);
  const b = new T.Box3().setFromObject(o), c = b.getCenter(new T.Vector3()), z = b.getSize(new T.Vector3()), r = Math.max(z.x, z.y) / 2 * 1.09, C = shop.C; C.aspect = 1; C.fov = 16; C.position.set(c.x, c.y, c.z + r / Math.tan(8 * PI / 180) + z.z / 2); C.lookAt(c); C.updateProjectionMatrix();
  o.position.sub(c); C.position.sub(c);
  const old = [R.getPixelRatio(), W, H, R.toneMappingExposure]; R.setPixelRatio(1); R.setSize(px, px, false); R.toneMappingExposure = 1.22; R.shadowMap.needsUpdate = true; R.render(shop.S, C);
  const q = document.createElement('canvas'); q.width = q.height = px; q.getContext('2d').drawImage(cv, 0, 0); shop.S.remove(o);
  o.traverse(m => { if (m.geometry && k !== 'groep') m.geometry.dispose(); });
  R.setPixelRatio(old[0]); if (old[1]) R.setSize(old[1], old[2], false); R.toneMappingExposure = old[3];
  return q.toDataURL('image/png');
}
const show = (e, k) => { if (e.firstChild) return; const i = new Image(); i.alt = ''; i.src = pics[k]; e.append(i); };
function icons() {
  document.querySelectorAll('[data-i3]').forEach(e => { const k = e.dataset.i3; if (pics[k]) show(e, k); else if (THINGS[k] && !queue.includes(k)) queue.push(k); });
  if (queue.length && !busy) { busy = true; setTimeout(step, 30); }
}
function step() {                                   // één voorwerp per keer, zodat de app soepel blijft
  if (state !== 'klaar') return; const k = queue.shift();
  try { pics[k] = shoot(k); if (host) draw(now || performance.now() / 1000); } catch (e) { console.warn('3D-voorwerp lukte niet', k, e); pics[k] = ''; }
  if (pics[k]) document.querySelectorAll(`[data-i3="${k}"]`).forEach(e => show(e, k));
  if (queue.length) setTimeout(step, 24); else { busy = false; avg = cnt = 0; }
}
return {
  mount, hop, feel, uur: '',
  set(v) { on = v; if (!v) { cancelAnimationFrame(raf); raf = 0; host?.classList.remove('d3'); host = null; cv?.remove(); } else { still = false; ratio = off = proef = 0; skip = 1; mount(); } },
  get info() { return { state, mode, ratio: R?.getPixelRatio(), size: cv && [cv.width, cv.height], skip, still, running: !!raf, pics: Object.keys(pics).length, calls: R?.info.render.calls, tris: R?.info.render.triangles }; },
  bench(n = 60) { const g = R.getContext(), t = performance.now(); for (let i = 0; i < n; i++) { draw(now + .016); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); } return +((performance.now() - t) / n).toFixed(2); }
};
})();
