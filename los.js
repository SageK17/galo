/* Alleen in de telefoonversie: installeren, en werken zonder internet. */
{
const taal = () => { try { return JSON.parse(localStorage.getItem('galo-v1') || '{}').lang === 'en'; } catch { return false; } }, T = (nl, en) => taal() ? en : nl;
const lees = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, zet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const app = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;      // geopend als app
const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
let vraag = null, bar = null, laadt = false;
const dicht = () => { bar?.remove(); bar = null; };
function toon(tekst, knop, doe, later) {
  dicht(); bar = document.createElement('div'); bar.className = 'losbar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', T('App op je telefoon', 'App on your phone'));
  const p = document.createElement('p'); p.textContent = tekst; bar.append(p); const rij = document.createElement('div'); rij.className = 'row';
  if (knop) { const b = document.createElement('button'); b.className = 'btn sm'; b.textContent = knop; b.onclick = () => doe(p, b); rij.append(b); }
  const n = document.createElement('button'); n.className = 'btn alt sm'; n.textContent = knop ? T('Niet nu', 'Not now') : T('Oké', 'OK'); n.onclick = () => { later(); dicht(); }; rij.append(n); bar.append(rij); document.body.append(bar);
}
addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); vraag = ev; if (!app) aanbod(); });
addEventListener('appinstalled', dicht);
const nietNu = k => () => zet(k, String(Date.now())), pas = k => Date.now() - (+lees(k) || 0) < 7 * 864e5;
function aanbod() {
  if (app || pas('galo-inst')) return;
  if (vraag) toon(T('Zet Galo als app op je beginscherm.', 'Put Galo on your home screen as an app.'), T('Installeren', 'Install'), async () => { const v = vraag; vraag = null; dicht(); try { await v.prompt(); await v.userChoice; } catch {} nietNu('galo-inst')(); }, nietNu('galo-inst'));
  else if (iphone) toon(T('Zet Galo als app op je iPhone: tik in Safari op Deel en kies “Zet op beginscherm”. Doe dit het liefst voor je begint: wat je in Safari leert, gaat niet mee naar de app.', 'Put Galo on your iPhone as an app: in Safari tap Share and choose “Add to Home Screen”. Best do this before you start: what you learn in Safari does not move to the app.'), '', null, nietNu('galo-inst'));
}
/* de stem bewaren, zodat hij ook zonder internet praat */
const wie = () => gekozen() === 'F07' ? 'v' : 'm', gekozen = () => { const k = lees('galo-stem'); if (/^g:/.test(k)) return k.slice(2); try { return JSON.parse(lees('galo-v1') || '{}').stem === 'v' ? 'F07' : 'M02'; } catch { return 'M02'; } };
const files = () => { const s = wie(); return OPNAMES.flatMap(g => [OPNAAM[s] + g.n, ...(g[s + 'l'] ? [OPNAAM[s + 'l'] + g.n] : [])]).map(n => `stem/op-a8a5fb2652/${n}.mp3`); };
async function bewaar(p, b) {
  b.disabled = laadt = true; const l = files(), merk = l[0]; let k = 0, mis = 0;
  const een = async () => { while (l.length) { const u = l.shift(); try { const r = await fetch(u); if (!r.ok) throw 0; await r.arrayBuffer(); if (!await caches.match(u, { ignoreVary: true })) throw 0; } catch { mis++; } k++; p.textContent = T('Stem bewaren: ', 'Saving the voice: ') + Math.round(k / (k + l.length) * 100) + '%'; } };
  await Promise.all([een(), een(), een()]); laadt = false;
  if (mis) { p.textContent = T('Dat lukte niet helemaal. Controleer je internet en of je telefoon nog ruimte heeft, en probeer het nog eens.', 'That did not fully work. Check your connection and whether your phone has space left, and try again.'); b.disabled = false; return; }
  zet('galo-off', merk); try { navigator.storage?.persist?.(); } catch {} p.textContent = T('Klaar. Galo praat nu ook zonder internet.', 'Done. Galo now speaks without internet too.'); b.remove();
}
/* nieuwe versie: meteen laten zien, maar nooit midden in een oefening of terwijl je typt */
let nieuw = false; const bezig = () => laadt || !document.querySelector('#ses').hidden || document.querySelector('#dlg').open || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName);
const ververs = () => { if (!nieuw || bezig()) return; nieuw = false; try { sessionStorage.setItem('galo-tab', document.querySelector('#nav [aria-current]')?.dataset.k || ''); } catch {} location.reload(); };
try { const k = sessionStorage.getItem('galo-tab'); sessionStorage.removeItem('galo-tab'); if (k && k !== 'leer' && !bezig()) document.querySelector(`#nav [data-k="${k}"]`)?.click(); } catch {}
navigator.serviceWorker?.addEventListener('message', ev => { if (ev.data !== 'nieuw') return; ev.ports[0]?.postMessage('ok'); if (!nieuw) { nieuw = true; setInterval(ververs, 1000); } ververs(); });
navigator.serviceWorker?.startMessages?.();
document.addEventListener('visibilitychange', () => { if (!document.hidden) navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => {}); });
const eerst = !navigator.serviceWorker?.controller;           // eerste keer: letters en 3D zijn dan nog niet bewaard
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(() => navigator.serviceWorker.ready).then(() => {
  if (eerst) setTimeout(() => performance.getEntriesByType('resource').map(e => e.name).filter(u => /^https:\/\/(fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com)\//.test(u)).forEach(u => fetch(u).catch(() => {})), 6000);
  if (app && lees('galo-off') !== files()[0] && !pas('galo-offn')) toon(T('Wil je de stem ook zonder internet horen? Dat is eenmalig 15 MB.', 'Do you want to hear the voice without internet too? That is 15 MB, once.'), T('Laden', 'Load'), bewaar, nietNu('galo-offn'));
}).catch(e => console.warn('Zonder internet werkt hier niet', e));
if (!app && iphone) setTimeout(aanbod, 1500);
}