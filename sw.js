/* Zorgt dat de app zonder internet opent. VERSIE verandert bij elke nieuwe bouw. */
const VERSIE = 'galo-2891ad05ea', STEM = 'galo-stem-962ef503d4', KERN = ['./','content.js','content-en.js','verses.js','dict.js','zoek.js','gfx.js','wereld.js','stem.js','app.js','style.css','los.js','stem/opnames.js','app.webmanifest','icoon-192.png','icoon-180.png'];
self.addEventListener('install', ev => ev.waitUntil(caches.open(VERSIE).then(c => c.addAll(KERN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', ev => ev.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('galo-') && k !== VERSIE && k !== STEM && k !== 'galo-web').map(k => caches.delete(k)))).then(() => self.clients.claim())));
const eerstBewaard = async (naam, req) => { const c = await caches.open(naam), b = await c.match(req, { ignoreVary: true }); if (b) return b; const r = await fetch(req); if (r.ok && r.status === 200) try { await c.put(req, r.clone()); } catch {} return r; };
self.addEventListener('fetch', ev => {
  const q = ev.request; if (q.method !== 'GET') return; const u = new URL(q.url);
  if (u.origin === location.origin) {
    if (u.pathname.includes('/stem/op-962ef503d4/')) return ev.respondWith(eerstBewaard(STEM, q));
    if (q.mode === 'navigate') return ev.respondWith(caches.open(VERSIE).then(c => c.match('./')).then(b => b || fetch(q)));
    return ev.respondWith(eerstBewaard(VERSIE, q));
  }
  if (/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(u.host)) ev.respondWith(eerstBewaard('galo-web', q));
});