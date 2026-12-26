/* Alleen in de telefoonversie: de vriendengroep live, via een Firebase Realtime Database (gewone webverzoeken, geen extra bibliotheek).
   Doet zich voor als de db en room die app.js al kent. In de opslag: groepen/<code>/leden/<wie> en groepen/<code>/nu/<wie>. */
window.GALO_LIVE = (basis => {
  if (!/^https?:/.test(basis)) return null;
  const HART = 25e3, WEG = 65e3;                  // hartslag, en na hoeveel stilte iemand niet meer online is
  const schoon = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), geldig = c => /^[A-HJ-NP-Z2-9]{10}$/.test(c);
  const uitTekst = s => { const m = String(s || '').match(/#g=([\w-]+)/i) || String(s || '').match(/(?:^|[^A-Z0-9])([A-HJ-NP-Z2-9]{5}-?[A-HJ-NP-Z2-9]{5})(?![A-Z0-9])/i), c = schoon(m ? m[1] : s); return geldig(c) ? c : ''; };
  const url = (code, pad) => `${basis}/groepen/${code}${pad}.json`;
  const haal = async (u, o) => { const r = await fetch(u, { cache: 'no-store', ...o }); if (!r.ok) throw Object.assign(new Error('groep ' + r.status), { status: r.status }); return r.json(); };
  let code = '', bron = null, boom = {}, ok = false, verschil = 0, ik = '', nu = null, wacht = 0, pogingen = 0, tik = 0, opGroep = () => {}, opFout = () => {}, opNu = () => {}, opOpen = () => {};
  /* de lokale kopie bijwerken met wat er binnenkomt */
  const zet = (pad, x) => {
    const p = pad.split('/').filter(Boolean); if (!p.length) { boom = x && typeof x === 'object' ? x : {}; return; }
    let o = boom; for (const k of p.slice(0, -1)) o = o[k] && typeof o[k] === 'object' ? o[k] : (o[k] = {});
    if (x === null) delete o[p.at(-1)]; else o[p.at(-1)] = x;
  };
  const leden = () => ({ docs: Object.entries(boom.leden || {}).map(([id, x]) => ({ id, data: () => x })) });
  const peers = () => ok ? Object.entries(boom.nu || {}).filter(([k, x]) => k !== ik && x && Date.now() + verschil - x.t < WEG).map(([k, x]) => ({ presence: { ...x, k } })) : [];
  const bewaar = () => { try { localStorage.setItem('galo-groep', JSON.stringify([code, boom.leden || {}])); } catch {} };
  function stop() { clearTimeout(wacht); bron?.close(); bron = null; ok = false; }
  function stuk() { stop(); opFout(); opNu(); if (code && !document.hidden) wacht = setTimeout(start, Math.min(60e3, 2e3 * 2 ** pogingen++)); }
  function start() {
    stop(); if (!code || document.hidden) return;
    const b = bron = new EventSource(url(code, '')); wacht = setTimeout(() => { if (b === bron && !ok) stuk(); }, 15e3);
    const komt = ev => {
      if (b !== bron) return; let m; try { m = JSON.parse(ev.data); } catch { return; } if (!m) return;
      if (ev.type === 'patch') for (const k in m.data) zet(m.path + '/' + k, m.data[k]); else zet(m.path, m.data);
      const eerst = !ok; ok = true; if (eerst) { pogingen = 0; clearTimeout(wacht); }
      if (eerst || !m.path.startsWith('/nu')) { bewaar(); opGroep(leden()); }
      if (eerst) { klop(); opOpen(); } opNu();
    };
    b.addEventListener('put', komt); b.addEventListener('patch', komt);
    for (const n of ['cancel', 'auth_revoked', 'error']) b.addEventListener(n, () => { if (b === bron) stuk(); });
  }
  /* laten zien dat je er bent */
  async function klop() {
    clearTimeout(tik); if (!code || !ik || !nu || document.hidden) return;
    tik = setTimeout(klop, HART);
    try { const r = await haal(url(code, '/nu/' + ik), { method: 'PUT', body: JSON.stringify({ ...nu, t: { '.sv': 'timestamp' } }) }); if (r?.t) verschil = r.t - Date.now(); } catch {}
  }
  const weg = () => { clearTimeout(tik); if (code && ik && nu) fetch(url(code, '/nu/' + ik), { method: 'DELETE', keepalive: true }).catch(() => {}); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { weg(); stop(); } else { pogingen = 0; start(); } });
  addEventListener('pagehide', weg); addEventListener('online', () => { if (!ok) { pogingen = 0; start(); } });
  setInterval(() => { if (ok) opNu(); }, 10e3);    // wie stil is geworden, valt vanzelf weg
  const pad = p => '/' + p.replace(/^groep\//, 'leden/');
  return {
    uitTekst, toon: c => c.slice(0, 5) + '-' + c.slice(5), actief: () => !!code,
    /* klopt deze code? true, false, of een fout als er geen verbinding is */
    async klopt(c) { try { return await haal(url(c, '/open')) === true; } catch (e) { if (e.status === 401 || e.status === 403) return false; throw e; } },
    kies(c) { if (c === code) return; weg(); stop(); nu = null; code = geldig(c || '') ? c : ''; boom = {}; pogingen = 0;
      if (code) { try { const [k, l] = JSON.parse(localStorage.getItem('galo-groep') || '[]'); if (k === code) boom = { leden: l }; } catch {} start(); }
      else try { localStorage.removeItem('galo-groep'); } catch {} opGroep(leden()); opNu(); },
    db: {
      doc: p => ({ set: x => code ? haal(url(code, pad(p)), { method: 'PUT', body: JSON.stringify({ ...x, t: { '.sv': 'timestamp' } }) }) : Promise.reject(new Error('geen groep')), delete: () => code ? haal(url(code, pad(p)), { method: 'DELETE' }) : Promise.resolve() }),
      collection: () => ({ onSnapshot: (f, g) => { opGroep = f; opFout = g; if (code) f(leden()); } })
    },
    room: { peers, onPeers: f => { opNu = () => f({ peers: peers() }); }, presence: async p => { if (p.k) { ik = p.k; const { k, ...x } = p; nu = Object.fromEntries(Object.entries(x).filter(e => e[1] !== null)); await klop(); } else { weg(); nu = null; } } },
    bijOpen: f => { opOpen = f; }, verbonden: () => ok
  };
})('https://galo-81654-default-rtdb.europe-west1.firebasedatabase.app');
