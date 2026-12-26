/* Zorgt dat de app zonder internet opent. VERSIE verandert bij elke nieuwe bouw. */
const VERSIE = 'galo-0d9b74e303', STEM = 'galo-stem-a8a5fb2652', KERN = ['./','content.js','content-en.js','verses.js','dict.js','zoek.js','gfx.js','wereld.js','stem.js','app.js','style.css','live.js','los.js','stem/opnames.js','app.webmanifest','logo-192.png','logo-180.png'];
self.addEventListener('install', ev => ev.waitUntil(caches.open(VERSIE).then(c => c.addAll(KERN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
/* Een open app krijgt bericht dat er een nieuwe versie is en ververst zichzelf. Een oude app kent dat bericht niet, die ververs ik van hieruit. */
const meld = c => new Promise(k => { const m = new MessageChannel(), t = setTimeout(() => k(false), 1000); m.port1.onmessage = () => { clearTimeout(t); k(true); }; c.postMessage('nieuw', [m.port2]); }).then(ok => { if (!ok) c.navigate(c.url).catch(() => {}); });
self.addEventListener('activate', ev => ev.waitUntil((async () => {
  const oud = (await caches.keys()).filter(k => k.startsWith('galo-') && k !== VERSIE && k !== STEM && k !== 'galo-web');
  await Promise.all(oud.map(k => caches.delete(k))); await self.clients.claim();
  if (oud.length) await Promise.all((await self.clients.matchAll({ type: 'window' })).map(meld));
})()));
const eerstBewaard = async (naam, req) => { const c = await caches.open(naam), b = await c.match(req, { ignoreVary: true }); if (b) return b; const r = await fetch(req); if (r.ok && r.status === 200) try { await c.put(req, r.clone()); } catch {} return r; };
self.addEventListener('fetch', ev => {
  const q = ev.request; if (q.method !== 'GET') return; const u = new URL(q.url);
  if (u.origin === location.origin) {
    if (u.pathname.includes('/stem/op-a8a5fb2652/')) return ev.respondWith(eerstBewaard(STEM, q));
    if (q.mode === 'navigate') return ev.respondWith(caches.open(VERSIE).then(c => c.match('./')).then(b => b || fetch(q)));
    return ev.respondWith(eerstBewaard(VERSIE, q));
  }
  if (/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(u.host)) ev.respondWith(eerstBewaard('galo-web', q));
});