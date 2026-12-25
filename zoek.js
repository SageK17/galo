/* Woorden opzoeken: op betekenis, op Portugees en op klank ("hoe het ongeveer klinkt"). */
const ZOEK = (() => {
const bare = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const plain = s => bare(s.toLowerCase().replace(/[?!.,;:…"“”'’()]/g, ' ')).replace(/\s+/g, ' ').trim();
const noArt = s => s.replace(/^(o|a|os|as|um|uma|de|het|een|the|an|to|zich) (?=\S)/, '');

/* Klank: elk woord wordt een korte code. X = sj, J = zj, Y = nj, L = lj; e en i, en o en u, tellen als gelijk. */
const vowels = s => s.replace(/[ey]/g, 'i').replace(/o/g, 'u').replace(/[^a-zXJYL]/g, '').replace(/(.)\1+/g, '$1').replace(/^iX/, 'X');
const nasal = s => s.replace(/ão/g, 'aun').replace(/ãe/g, 'ain').replace(/õe/g, 'oin').normalize('NFD').replace(/([aeiou])\u0303/g, '$1n').replace(/[\u0300-\u0326\u0328-\u036f]/g, '').replace(/c\u0327/g, 'ss').replace(/\u0327/g, '');
const kPt = s => vowels(nasal(s.toLowerCase()).split(/[^a-z]+/).filter(Boolean).map(w => w     // spelling van het Portugees
  .replace(/nh/g, 'Y').replace(/lh/g, 'L').replace(/ch|x/g, 'X').replace(/([qg])u(?=[ei])/g, (m, c) => c === 'q' ? 'k' : 'G').replace(/qu/g, 'ku')
  .replace(/c(?=[ei])/g, 'ss').replace(/[cq]/g, 'k').replace(/g(?=[ei])|j/g, 'J').replace(/G/g, 'g').replace(/h/g, '')
  .replace(/ss/g, 'ß').replace(/([aeiou])s(?=[aeiou])/g, '$1z').replace(/s(?![aeiou])|z$/g, 'X').replace(/ß/g, 's')
  .replace(/ou/g, 'o').replace(/m(?![aeiou])/g, 'n').replace(/w/g, 'v').replace(/e$/, '').replace(/i?a$/, m => m)).join(''));
const kNl = s => vowels(nasal(s.toLowerCase().replace(/['’-]/g, '')).split(/[^a-z]+/).filter(Boolean).map(w => w   // opgeschreven zoals je het hoort
  .replace(/sch|tch|tsj|sj|sh|ch/g, 'X').replace(/zj|zh|j(?=[aeou])/g, m => m === 'j' ? 'J' : 'J').replace(/nj|ny|nh|ñ/g, 'Y').replace(/lj|ly|lh/g, 'L')
  .replace(/oe|oo|ou/g, 'u').replace(/ie|ee|ij|ei|ey/g, 'i').replace(/kw|qu/g, 'ku').replace(/c(?=[ei])/g, 's').replace(/[cq]/g, 'k').replace(/x/g, 'X').replace(/h/g, '')
  .replace(/ss/g, 'ß').replace(/s(?![aeiou])/g, 'X').replace(/ß/g, 's').replace(/m(?![aeiou])/g, 'n').replace(/w/g, 'v').replace(/e$/, '')).join(''));
const LIKE = ['XsJz', 'bpv', 'dt', 'gk', 'fv', 'Yn', 'Ll', 'aiu', 'lu', 'nm'];
const cost = (a, b) => a === b ? 0 : LIKE.some(g => g.includes(a) && g.includes(b)) ? .5 : 1;
function dist(a, b) {                              // hoe ver twee klanken uit elkaar liggen, 0 = gelijk
  if (Math.abs(a.length - b.length) > Math.max(2, a.length * .4)) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i * .8);
  for (let i = 1; i <= a.length; i++) { const r = [i * .8]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(p[j] + .8, r[j - 1] + .8, p[j - 1] + cost(a[i - 1], b[j - 1])); p = r; }
  return p[b.length] / Math.max(a.length, b.length, 1);
}
const typo = (a, b) => { if (Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y || x === y.slice(1) || x.slice(1) === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); };
const split = s => s.split(/ \/ |, /).map(plain).filter(Boolean);

let rows = [];
/* items: {id?, pt, nl, en, say?} ; say is de Nederlandse klankregel uit de lessen */
function fill(items) {
  rows = items.map(x => { const pt = x.pt.split(' / '); return { ...x, P: split(x.pt), N: split(x.nl), E: split(x.en),
    K: [...new Set([...pt.flatMap(p => [kPt(p), kPt(noArt(p.toLowerCase()))]), ...(x.say ? [kNl(x.say.split(' / ')[0])] : [])])].filter(k => k.length > 1) }; });
}
function rank(q, qa, list) {
  let best = 99;
  for (const s of list) {
    const t = noArt(s), r = s === q || t === qa ? 0 : t.startsWith(qa) ? (t[qa.length] === ' ' ? 1 : 1.5) : (' ' + s + ' ').includes(' ' + qa + ' ') ? 2 : (' ' + s).includes(' ' + qa) ? 2.5 : qa.length > 3 && s.includes(qa) ? 3 : qa.length > 3 && typo(qa, t) ? 3.5 : 99;
    best = Math.min(best, r + (r < 9 ? Math.min(.4, t.length / 100) : 0));
  }
  return best;
}
function search(text, lang) {
  const q = plain(text), qa = noArt(q); if (qa.length < 2) return { hits: [], sound: [] };
  const M = lang === 'en' ? 'E' : 'N', hits = [], raw = text.toLowerCase().trim();
  for (const r of rows) { const s = Math.min(rank(q, qa, r.P), rank(q, qa, r[M])); if (s < 9) hits.push([s - (r.pt.toLowerCase().split(' / ').includes(raw) ? .5 : 0), r]); }
  hits.sort((a, b) => a[0] - b[0]);
  if (hits[0]?.[0] < 2.9) while (hits[hits.length - 1][0] >= 3.5) hits.pop();   // gokjes op een typefout alleen als er niets beters is
  const top = hits.slice(0, 25).map(x => x[1]), sound = [];
  if (qa.length > 2 && !(hits[0]?.[0] < 1)) {
    const ks = [...new Set([kNl(text), kNl(qa), kPt(text), kPt(noArt(text.toLowerCase()))])].filter(k => k.length > 1);
    for (const r of rows) if (!top.includes(r)) { let d = 9; for (const a of ks) for (const b of r.K) d = Math.min(d, dist(a, b)); if (d <= (hits.length ? .22 : .3)) sound.push([d, r]); }
    sound.sort((a, b) => a[0] - b[0]);
  }
  return { hits: top, sound: sound.slice(0, 6).map(x => x[1]), exact: hits[0]?.[0] < 1 };
}
return { fill, search, plain, kPt, kNl, dist, get size() { return rows.length; } };
})();
