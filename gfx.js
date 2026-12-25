/* Beeld op de grafische kaart (WebGL): glanzende azulejo-tegels, het gebrandschilderde raam en tegelconfetti.
   Het pleintje en de haan in 3D staan in wereld.js.
   Werkt WebGL niet, of staat beweging uit, dan blijft het gewone tegelpatroon uit style.css staan. */
const FX = (() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let on = true;
const moving = () => on && !calm.matches;
const program = (gl, vs, fs) => {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(x));
    gl.attachShader(p, x);
  }
  gl.linkProgram(p); gl.useProgram(p); return p;
};
const drop = gl => gl?.getExtension('WEBGL_lose_context')?.loseContext();

/* ---------- tegelwand ---------- */
const WALL = `precision highp float;
uniform vec2 R,L; uniform float S,A; uniform vec3 C;
float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85); }
float H(vec2 p){                                   // hoogte van het reliëf, zelfde patroon als in style.css
  vec2 q=abs(mod(p,72.)-36.); float d=abs(length(q-36.)-24.);
  vec2 v=q.x>q.y?q.yx:q; d=min(d,abs(length(vec2(v.x+6.06,v.y-11.))-12.56));
  return 1.-smoothstep(.5,2.1,d);
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/S, id=floor(p/72.), m=mod(p,72.)-36.;
  float h=H(p), r=hash(id);
  vec2 g=vec2(H(p+vec2(.9,0.))-h,H(p+vec2(0.,.9))-h);
  float e=36.-max(abs(m.x),abs(m.y)), rim=1.-smoothstep(0.,3.,e);
  vec2 edge=(abs(m.x)>abs(m.y)?vec2(sign(m.x),0.):vec2(0.,sign(m.y)))*rim;
  vec3 n=normalize(vec3(-g*.8+edge*.7+(vec2(r,hash(id+7.))-.5)*.2+m*.0016,1.));
  vec3 l=vec3(L-p,190.); float far=dot(l.xy,l.xy); l=normalize(l);
  float s=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),110.)*.62+exp(-far/90000.)*.1;
  vec2 u=abs(p*S/R-.5)*2.;                               // achter tekst blijft het rustig
  s=min(s,A>1.5?mix(.065,.22,smoothstep(.6,1.,max(u.x,u.y))):.065);
  vec3 c=C*(.92+.13*r);
  c=mix(c,vec3(1.),h*.17)*mix(1.,.8,rim);
  gl_FragColor=vec4(mix(c,vec3(1.,.97,.9),s),1.);
}`;
/* rond kerkraam van gekleurd glas, met licht dat de ruimte in valt; W = midden en straal van het raam */
const GLASS = `precision highp float;
uniform vec2 R,L; uniform float S,A,N; uniform vec3 C,W;
float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85); }
vec4 rose(vec2 q){                                 // kleur van het glas, w = lood
  float r=length(q); if(r>1.) return vec4(0.);
  float s=.5236,a=atan(q.y,q.x),k=floor(a/s+.5),b=a-k*s,k2=floor(a/s),b2=a-(k2+.5)*s;
  vec2 p=r*vec2(cos(b),sin(b)),z=r*vec2(cos(b2),sin(b2));
  float m=mod(k,3.),d=1.;
  vec3 c=mix(vec3(.05,.17,.62),vec3(.1,.36,.86),hash(floor(q*13.)+k));
  float ring=abs(r-.29); d=min(d,ring);
  if(r>.29){ d=min(d,abs(b2)*0.+abs(z.y)+step(r,.69)); }
  float e=(length((p-vec2(.49,0.))/vec2(.19,.105))-1.)*.105; if(e<0.) c=m<.5?vec3(1.,.72,.16):m<1.5?vec3(.86,.1,.16):vec3(.96,.93,.84); d=min(d,abs(e));
  float o=length(p-vec2(.83,0.))-.125; if(o<0.) c=m<.5?vec3(.86,.1,.16):m<1.5?vec3(.1,.62,.52):vec3(1.,.72,.16); d=min(d,abs(o));
  float o2=length(p-vec2(.83,0.))-.055; if(o2<0.) c=vec3(1.,.93,.7); d=min(d,abs(o2));
  float t=length(z-vec2(.66,0.))-.062; if(t<0.) c=vec3(.93,.36,.12); d=min(d,abs(t));
  if(r<.29){ c=mod(k2,2.)<.5?vec3(.86,.12,.18):vec3(.98,.7,.15); d=min(d,abs(z.y*0.)+abs(sin(b2-.2618))*r+.001); }
  if(r<.17){ c=vec3(1.,.95,.78); d=1.; vec2 x=abs(q+vec2(0.,.025)); d=min(min(max(x.x-.012,abs(q.y)-.12),max(x.y-.012,x.x-.075)),1.); d=max(d,0.); }
  d=min(d,abs(r-.17)); d=min(d,abs(1.-r));
  c*=.82+.3*hash(floor(q*46.));
  return vec4(c,1.-smoothstep(.007,.02,d));
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/S, q=(p-W.xy)/W.z; float r=length(q);
  vec3 wall=C*(.62+.12*hash(floor(p/vec2(58.,30.)+vec2(.5*mod(floor(p.y/30.),2.),0.))));
  vec2 g=abs(fract(p/vec2(58.,30.)+vec2(.5*mod(floor(p.y/30.),2.),0.))-.5); wall*=1.-.16*smoothstep(.46,.5,max(g.x,g.y));
  wall*=1.-.35*smoothstep(1.35,1.,r);
  vec3 c=wall; vec2 dir=normalize(vec2(1.,-.62)+(L/(R/S)-.5)*.35); vec3 ray=vec3(0.);
  for(int i=0;i<18;i++){ vec2 x=q+dir*(float(i)+hash(p)*.9)*.17; vec4 f=rose(x); ray+=f.rgb*(1.-f.w)*step(length(x),1.); }
  float quiet=smoothstep(2.6,1.15,r);                    // achter tekst blijft het rustig
  c+=ray/18.*mix(.16,.62,quiet)*(.85+.15*sin(N*.7+q.x*2.));
  if(r<1.){ vec4 f=rose(q); float sun=.72+.5*exp(-dot(q-(L-W.xy)/W.z,q-(L-W.xy)/W.z)*1.6)+.05*sin(N+q.y*5.); c=mix(f.rgb*sun*1.08,vec3(.05,.03,.06),f.w); }
  float fr=abs(r-1.055); if(fr<.055) c=mix(vec3(.93,.72,.36),vec3(.42,.24,.1),smoothstep(-.05,.05,(r-1.055)+dot(q/r,vec2(.6,.8))*.05));
  gl_FragColor=vec4(c,1.);
}`;
let cv = null, gl = null, U = {}, host = null, seen = false, raf = 0, last = 0, slow = 0, dead = false, color = '', P = {}, kind = '';
const light = { x: 0, y: 0, tx: 0, ty: 0, until: 0 };
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { for (const e of es) if (e.target === cv) seen = e.isIntersecting; run(); }) : null;
function init() {
  if (cv || dead) return !!cv;
  try {
    cv = document.createElement('canvas'); cv.className = 'gl'; cv.setAttribute('aria-hidden', 'true');
    gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) throw Error('geen WebGL');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    cv.addEventListener('webglcontextlost', stop);
    io?.observe(cv); if (!io) seen = true;
  } catch { stop(); }
  return !!cv;
}
function paper(k) {                                // kies het beeld: tegels ('') of glas
  if (kind === k && P[k]) return; kind = k; color = '';
  if (!P[k]) { const p = program(gl, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', k === 'glas' ? GLASS : WALL); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); P[k] = p; }
  gl.useProgram(P[k]); U = {}; for (const u of 'RLSACNW') U[u] = gl.getUniformLocation(P[k], u);
}
function stop() { dead = true; cancelAnimationFrame(raf); raf = 0; io?.disconnect(); cv?.remove(); cv = gl = host = null; }
function paintColor() {
  const c = getComputedStyle(host).backgroundColor; if (c === color) return; color = c;
  const m = c.match(/[\d.]+/g); if (!m) return;
  gl.uniform3f(U.C, ...m.slice(0, 3).map(x => /^color\(/.test(c) ? +x : x / 255));
}
function draw(now) {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  const s = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(w * s), HH = Math.round(h * s);
  if (cv.width !== W || cv.height !== HH) { cv.width = W; cv.height = HH; gl.viewport(0, 0, W, HH); }
  const t = now / 1000;
  gl.uniform2f(U.R, W, HH); gl.uniform1f(U.S, s); paintColor(); gl.uniform1f(U.A, host.classList.contains('face') ? 2 : 0);
  if (kind === 'glas') { const r = w < 620 ? 84 : Math.min(150, h * .4); gl.uniform3f(U.W, w < 620 ? w / 2 : w - r * 1.35, w < 620 ? 108 : h / 2, r); gl.uniform1f(U.N, t % 628); }
  if (now > light.until) { light.tx = w * (.56 + .4 * Math.sin(t * .42)); light.ty = h * (.42 + .34 * Math.sin(t * .31 + 1)); }
  light.x += (light.tx - light.x) * .07; light.y += (light.ty - light.y) * .07;
  gl.uniform2f(U.L, light.x, light.y); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function frame(now) {
  raf = 0; if (!cv || !host?.isConnected || !seen || document.hidden) return;
  const dt = now - last;
  if (dt > 30) {                                   // ongeveer 30 beelden per seconde is genoeg en spaart de accu
    if (last && dt < 400) slow = dt > 70 ? slow + 1 : Math.max(0, slow - 1);
    last = now; draw(now);
    if (slow > 25) return;                         // te zwaar voor dit toestel: beeld blijft stilstaan
  }
  if (moving()) raf = requestAnimationFrame(frame);
}
function run() { if (cv && !raf && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
function mount() {                                 // zet het beeld in het eerste vlak dat erom vraagt
  const h = document.querySelector(document.querySelector('#ses').hidden ? '#main [data-gl]' : '#ses [data-gl]');
  if (!h) { host = null; return; }
  if (!init()) return;
  if (cv.parentNode !== h || host !== h) {
    host = h; color = ''; h.prepend(cv); light.x = light.tx = h.clientWidth * .8; light.y = light.ty = h.clientHeight * .2;
    try { paper(h.dataset.gl); } catch (e) { console.warn('Beeld lukte niet', e); return stop(); }
    draw(performance.now());                       // meteen het eerste beeld, zonder flits
  }
  run();
}
document.addEventListener('visibilitychange', run);
addEventListener('resize', run);
new MutationObserver(run).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', run);

/* ---------- licht en kaartjes volgen de aanwijzer ---------- */
document.addEventListener('pointermove', ev => {
  if (!moving()) return;
  if (host && host.contains(ev.target)) { const r = host.getBoundingClientRect(); light.tx = ev.clientX - r.left; light.ty = ev.clientY - r.top; light.until = performance.now() + 1800; }
  const c = ev.target.closest?.('.flip'); if (!c) return;
  const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
  c.style.setProperty('--ax', (-y).toFixed(3)); c.style.setProperty('--ay', (x || .001).toFixed(3));
  c.style.setProperty('--an', (Math.hypot(x, y) * 17).toFixed(1) + 'deg');
  c.style.setProperty('--gx', ((x + .5) * 100).toFixed(0) + '%'); c.style.setProperty('--gy', ((y + .5) * 100).toFixed(0) + '%');
}, { passive: true });
document.addEventListener('pointerout', ev => { const c = ev.target.closest?.('.flip'); if (c && !c.contains(ev.relatedTarget)) c.style.setProperty('--an', '0deg'); });

/* ---------- confetti van tegeltjes ---------- */
const CV = `attribute vec2 a; attribute vec4 s; uniform float T,Q; varying vec2 q; varying float k,li;
void main(){
  float side=s.x<.5?-1.:1., f=fract(s.x*2.), t=max(0.,T-s.w*.35);
  vec3 o=vec3(side*(1.02+.1*f)*Q,-1.05,0.), v=vec3(-side*(.35+1.25*f)*Q,2.3+1.5*s.y,(s.z-.5)*1.1);
  float dr=1.-exp(-t*1.1); vec3 c=o+v*dr/1.1+vec3(sin(t*3.+s.z*40.)*.05,-.62*t*t,0.);
  float w=t*(3.+6.*s.y)+s.z*6.283, u=t*(2.+5.*s.z)+s.y*6.283;
  vec3 p=vec3(a*(.028+.03*s.z),0.);
  p=vec3(p.x*cos(u)-p.y*sin(u),p.x*sin(u)+p.y*cos(u),0.);
  p=vec3(p.x,p.y*cos(w),p.y*sin(w)); c+=p;
  li=.62+.38*abs(cos(w))+.5*pow(abs(cos(w+.6)),24.); q=a; k=floor(s.w*5.);
  float z=2.6/(2.6-c.z); gl_Position=vec4(c.x*z/Q,c.y*z,0.,1.);
}`;
const CF = `precision mediump float; varying vec2 q; varying float k,li;
void main(){
  vec3 b=k<1.5?vec3(.11,.31,.66):k<2.5?vec3(1.,.8,.24):k<3.5?vec3(.77,.13,.18):vec3(.96,.97,1.);
  vec3 m=k>1.5&&k<2.5?vec3(.77,.13,.18):k>3.5?vec3(.11,.31,.66):vec3(1.);
  vec2 v=abs(q); float d=abs(length(v-1.)-.62), e=v.x+v.y;
  b=mix(b,m,max(1.-smoothstep(.08,.16,d),1.-smoothstep(.34,.42,e))*.9);
  gl_FragColor=vec4(min(b*li,1.),1.);
}`;
let party = null;
function endParty() { if (!party) return; cancelAnimationFrame(party.raf); party.c.remove(); drop(party.g); party = null; }
function confetti(root) {
  endParty(); if (!moving() || !root) return;
  try {
    const c = document.createElement('canvas'); c.className = 'glp'; c.setAttribute('aria-hidden', 'true'); root.append(c);
    const g = c.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    party = { c, g, raf: 0 }; if (!g) return endParty();
    const s = Math.min(devicePixelRatio || 1, 2); c.width = c.clientWidth * s; c.height = c.clientHeight * s; g.viewport(0, 0, c.width, c.height);
    const p = program(g, CV, CF), n = c.clientWidth < 600 ? 130 : 240, d = [];
    for (let i = 0; i < n; i++) { const r = [0, 0, 0, 0].map(Math.random); for (const v of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) d.push(...v, ...r); }
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(d), g.STATIC_DRAW);
    const a = g.getAttribLocation(p, 'a'), b = g.getAttribLocation(p, 's'), T = g.getUniformLocation(p, 'T');
    g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 24, 0);
    g.enableVertexAttribArray(b); g.vertexAttribPointer(b, 4, g.FLOAT, false, 24, 8);
    g.uniform1f(g.getUniformLocation(p, 'Q'), c.width / c.height);
    let t0 = 0;
    const tick = now => { if (!party || party.c !== c) return; t0 ||= now; const t = (now - t0) / 1000;
      if (t > 4.2 || !c.isConnected) return endParty();
      g.uniform1f(T, t); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, n * 6); party.raf = requestAnimationFrame(tick); };
    party.raf = requestAnimationFrame(tick);
  } catch (e) { console.warn('Confetti lukte niet', e); endParty(); }
}
return {
  mount, confetti, endParty,
  set(v) { on = v; document.documentElement.classList.toggle('stil', !v); if (!v) endParty(); run(); },
  get info() { return { gl: !!gl, card: gl && (x => x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))(gl.getExtension('WEBGL_debug_renderer_info')), slow, running: !!raf, size: cv && [cv.width, cv.height] }; }
};
})();
