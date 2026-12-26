/* De stem uit Lissabon. Het rekenen gebeurt in stem/worker.js; hier laden, afspelen en stoppen. */
const STEM = (() => {
  const nieuw = (() => { try { return !!new RegExp('(?<=a)b'); } catch { return false; } })();     // iPhone met iOS ouder dan 16.4 kan dit niet
  const AC = window.AudioContext || window.webkitAudioContext, kan = !!(AC && typeof OPNAMES !== 'undefined');          // de opnames
  const kanM = !!(kan && window.Worker && window.WebAssembly && nieuw && !window.GALO_LOS);                               // het model, voor zinnen die niet zijn opgenomen
  const merk = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ''; if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch {} return ''; };
  // 'galo-stem-model': het model staat op dit toestel. 'galo-stem-bezig': starten liep eerder vast
  let w = null, staat = 'uit', haalt = 0, deel = 0, klaar = null, ctx = null, nu = null, teller = 0;
  const bronnen = new Set(), oud = new Map(), hoor = new Set(), meld = () => hoor.forEach(f => { try { f(); } catch (e) { console.error(e); } });
  const zet = (s, d = deel) => { staat = s; deel = d; meld(); };
  // 'playback': op iPhone ook hoorbaar met de stille stand aan. Voor de microfoon moet hij weer op 'auto'
  const sessie = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch {} };
  // iPhone: geluid mag pas na een tik, dus roep dit in elke tik aan
  function wek() { if (!kan) return; try { ctx ||= new AC(); if (ctx.state !== 'running') Promise.resolve(ctx.resume()).catch(() => {}); } catch {} wekEl(); }
  /* De opnames gaan via een gewone <audio>-speler: die is op een iPhone ook te horen met de stille stand aan, Web Audio niet altijd.
     Het is steeds dezelfde speler, want de iPhone laat hem pas vrij spelen als hij een keer in een tik is gestart (met een stil stukje). */
  let el = null, elKan = typeof Audio !== 'undefined' && !!window.Blob, elUrl = '', elLos = 0, elWekt = 0;
  function wav(sec, f) {                             // f(tijd) = -1..1, als wav van 24 kHz
    const n = Math.round(sec * 24000), b = new DataView(new ArrayBuffer(44 + n * 2)), t = (o, x) => [...x].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    t(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 24000, true); b.setUint32(28, 48000, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); t(36, 'data'); b.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, f(i / 24000) * 32767, true); return new Blob([b.buffer], { type: 'audio/wav' });
  }
  const stilte = () => wav(.5, () => 0);
  function start(blob, r = 1, rond = false) { const u = elUrl; elUrl = URL.createObjectURL(blob); el.onended = el.onerror = null; el.loop = rond; el.src = elUrl; el.defaultPlaybackRate = el.playbackRate = r; if (u) URL.revokeObjectURL(u); return Promise.resolve(el.play()); }
  function wekEl() {
    if (!elKan || elLos || elWekt || (nu && el && !el.paused)) return;
    try { el ||= new Audio(); elWekt = 1; start(stilte()).then(() => { elLos = 1; }, e => { if (e?.name === 'AbortError') elLos = 1; }).finally(() => { elWekt = 0; }); } catch { elWekt = 0; }
  }
  const elStil = () => { if (!el) return; el.onended = el.onerror = null; el.loop = false; try { el.pause(); } catch {} };
  function weg(e) { console.warn('Stem uit Lissabon:', e); try { w?.terminate(); } catch {} w = null; const k = klaar; klaar = null; haalt = 0; merk('galo-stem-bezig', ''); zet('fout', 0); k?.nee(new Error(e)); if (nu?.model && !nu.einde) { stil(); af(nu, null); } }
  function laad() {
    if (!kanM) return Promise.reject(new Error('kan niet')); if (klaar) return klaar.p;
    klaar = {}; klaar.p = new Promise((ok, nee) => { klaar.ok = ok; klaar.nee = nee; }); klaar.p.catch(() => {}); const p = klaar.p; haalt = 0; zet('laadt', 0);
    try { w = new Worker('stem/worker.js'); } catch (e) { weg(e.message); return p; }
    w.onerror = e => { e.preventDefault?.(); weg(e.message || 'werkbestand'); };
    w.onmessage = ({ data: d }) => {
      if (d.type === 'deel') { haalt = d.deel < 1; if (!haalt) merk('galo-stem-bezig', +merk('galo-stem-bezig') + 1); zet('laadt', d.deel); if (haalt && nu?.wacht) af(nu, null); return; }
      if (d.type === 'klaar') { merk('galo-stem-bezig', ''); merk('galo-stem-model', d.bewaard ? '1' : ''); klaar.ok(); return zet('klaar', 1); }
      if (d.type === 'fout' && d.laden) return weg(d.tekst);
      if (!nu || d.id !== nu.id) return;
      if (d.type === 'begin') { const x = nu; clearTimeout(x.klok); x.klok = setTimeout(() => { if (nu === x) { w?.postMessage({ type: 'stop', id: x.id }); af(x, null); } }, 20000); }
      else if (d.type === 'stuk') { nu.stukken.push(d.audio); speel(nu, d.audio, d.hz); }
      else if (d.type === 'fout') { console.warn(d.tekst); stil(); af(nu, null); }
      else if (d.type === 'af') { nu.einde = 1; if (d.n) { oud.set(nu.sleutel, { a: nu.stukken, hz: 24000 }); if (oud.size > 60) oud.delete(oud.keys().next().value); } if (!bronnen.size) af(nu, true); }
    };
    w.postMessage({ type: 'laad' }); return p;
  }
  function af(x, ok) { if (nu !== x) return; nu = null; clearTimeout(x.klok); elStil(); x.done(ok); }
  const stil = () => { for (const b of bronnen) { b.onended = null; try { b.stop(); } catch {} } bronnen.clear(); elStil(); };
  function speel(x, a, hz, r = 1) {                // r = snelheid
    if (elLos && !x.stille) { x.stille = 1; try { start(stilte(), 1, true).catch(() => {}); } catch {} }         // zolang de stille speler loopt, is Web Audio op een iPhone ook te horen
    const b = ctx.createBuffer(1, Math.max(1, a.length), hz); b.getChannelData(0).set(a);
    const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = r; s.connect(ctx.destination); bronnen.add(s);
    s.onended = () => { bronnen.delete(s); if (!bronnen.size && x.einde) af(x, true); };
    const t = Math.max(x.t, ctx.currentTime + .04); s.start(t); x.t = t + a.length / hz / r;
    clearTimeout(x.klok); x.klok = setTimeout(() => { if (nu === x && ctx.state !== 'running') { stil(); af(x, false); } }, 2500);   // de browser wil geen geluid geven
  }
  // done(true) = uitgesproken, done(false) = geen geluid, done(null) = lukt niet, gebruik een andere stem
  function zeg(tekst, wie, snel, done) {
    stop(); sessie('playback'); wek(); const x = nu = { id: ++teller, done, stukken: [], t: 0, einde: 0, klok: 0, sleutel: wie + snel + tekst };
    if (!ctx) return af(x, null);
    const ken = oud.get(x.sleutel);
    if (ken) { x.einde = 1; ken.a.forEach(a => speel(x, a, ken.hz)); return; }
    const op = vind(tekst), traag = snel < .8;
    if (op && !(traag && staat === 'klaar' && op.some(([g]) => !g.ml))) return opname(x, op, wie === 'F07' ? 'v' : 'm', traag);
    if (!kanNu()) return af(x, null);                                       // niet opgenomen en geen model: de stem van het toestel
    x.model = 1; if (staat !== 'klaar') { x.wacht = 1; x.klok = setTimeout(() => af(x, null), 8000); }
    laad().then(() => { if (nu !== x) return; x.wacht = 0; clearTimeout(x.klok); x.klok = setTimeout(() => { if (nu === x) { w?.postMessage({ type: 'stop', id: x.id }); af(x, null); } }, 30000); w.postMessage({ type: 'zeg', id: x.id, tekst, stem: wie, snel }); }, () => af(x, null));
  }
  /* Opnames: alle vaste teksten staan als mp3 in stem/op-a8a5fb2652/, met veel teksten in een bestand. Een frame is altijd 96 bytes (32 kbit/s, 24 kHz),
     dus een tekst is een stuk van dat bestand. m = man, v = vrouw, ml en vl = langzaam.
     OPNAAM (opnames.js) geeft het begin van de bestandsnaam. Nieuwe opnames krijgen een nieuwe naam, zodat een oud bestand uit de cache nooit met nieuwe tijden speelt. */
  const FRAME = 96, plek = new Map(), bestand = new Map();
  if (kan) for (const g of OPNAMES) { for (const s of ['m', 'v', 'ml', 'vl']) if (g[s]) { let n = 0; g[s] = g[s].map(k => { const r = [n, k]; n += k; return r; }); } g.t.forEach((t, i) => plek.set(t, [g, i])); }
  function vind(t) {                                // een tekst, of een paar opgenomen teksten achter elkaar
    t = String(t).trim(); if (plek.has(t)) return [plek.get(t)];
    const w = t.split(' '), uit = [];
    for (let i = 0; i < w.length;) { let n = w.length; while (n > i && !plek.has(w.slice(i, n).join(' '))) n--; if (n === i || uit.length > 40) return null; uit.push(plek.get(w.slice(i, n).join(' '))); i = n; }
    return uit.every(([g]) => g.ml) ? uit : null;   // losse woordenboekwoorden niet aan elkaar plakken
  }
  function haalOp(naam) {
    let p = bestand.get(naam); if (p) { bestand.delete(naam); bestand.set(naam, p); return p; }
    p = fetch(`stem/op-a8a5fb2652/${naam}.mp3`).then(r => { if (!r.ok) throw new Error(naam + ' ' + r.status); return r.arrayBuffer(); }); bestand.set(naam, p); p.catch(() => bestand.delete(naam));
    if (bestand.size > 8) bestand.delete(bestand.keys().next().value); return p;
  }
  const lees = b => new Promise((ok, nee) => { const p = ctx.decodeAudioData(b, ok, nee); p?.catch?.(nee); });
  async function opname(x, op, wie, traag) {
    x.klok = setTimeout(() => af(x, null), 10000);
    try {
      const d = await Promise.all(op.map(async ([g, i]) => { const s = traag && g[wie + 'l'] ? wie + 'l' : wie, [van, n] = g[s][i]; return (await haalOp(OPNAAM[s] + g.n)).slice(van * FRAME, (van + n) * FRAME); }));
      if (nu !== x) return;
      if (elKan) try {
        el ||= new Audio(); await start(new Blob(d, { type: 'audio/mpeg' }), traag && op.some(([g]) => !g[wie + 'l']) ? .85 : 1);
        if (nu !== x) return; elLos = 1; clearTimeout(x.klok); el.onended = () => af(x, true); el.onerror = () => af(x, null); if (el.ended) af(x, true); return;
      } catch (e) { if (nu !== x) return; if (e?.name === 'NotAllowedError') elLos = 0; else console.warn('Speler:', e); }                                     // dan maar via Web Audio
      const a = await Promise.all(d.map(lees));
      if (nu !== x) return; clearTimeout(x.klok); x.einde = 1; a.forEach((b, i) => speel(x, b.getChannelData(0), b.sampleRate, traag && !op[i][0][wie + 'l'] ? .85 : 1));
    } catch (e) { console.warn('Opname:', e); af(x, null); }
  }
  function stop() { stil(); const x = nu; if (!x) return; nu = null; clearTimeout(x.klok); w?.postMessage({ type: 'stop', id: x.id }); }
  const heeft = () => kanM && !!merk('galo-stem-model'), kanNu = () => staat === 'klaar' || (staat !== 'fout' && !haalt && (staat === 'laadt' || heeft()));   // kan het model nu praten, of binnen een paar tellen?
  if (+merk('galo-stem-bezig') >= 2) { merk('galo-stem-bezig', ''); merk('galo-stem-model', ''); }          // starten liep twee keer vast: niet meer vanzelf laden
  return { kan, kanM, wav, laad, zeg, stop, wek, heeft, kanNu, kent: t => !!(kan && vind(t)), mic: () => { stop(); sessie('auto'); }, op: f => hoor.add(f), get staat() { return staat; }, get haalt() { return !!haalt; }, get deel() { return deel; }, get _w() { return w; } };
})();
