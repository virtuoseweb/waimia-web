import { riche, nu } from '../../kit-v15/textes.mjs'; import { cachet } from './legal15-objets.mjs';
const S = 'https://waimia.com', B = '(?:&nbsp;| )';
const liens = (t) => [...(t || '').matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => [m[1], m[2]]);

const NOMBRE = `(?:\\d+(?:${B}\\d{3})*(?:,\\d+)?|(?:un|une|deux|trois|quatre|cinq|six|sept|huit|dix|quinze|vingt|trente))`, UNITE = `(?:ans?|mois|jours?(?:${B}ouvrés)?|heures?|semaines?|%|€(?:${B}(?:TTC|HT))?(?:${B}/${B}mois)?|euros?)`;
const CLE = new RegExp(`(?<![\\wÀ-ÿ,.])${NOMBRE}${B}${UNITE}(?![\\wÀ-ÿ])`, 'gi');
const surTexte = (h, f) => h.split(/(<[^>]+>)/).map((x, i) => (i % 2 ? x : f(x))).join('');
export const cles = (h) => surTexte(h, (x) => x.replace(CLE, '<b class="lg-r">$&</b>'));
const lies = (h) => surTexte(h, (x) => x.replace(/\+33(?: \d+)+/g, (m) => m.replace(/ /g, '&nbsp;')).replace(/(?<!\d)(\d{5}) (?=\p{Lu}\p{Ll})/gu, '$1&nbsp;').replace(/(SIREN|SIRET) (?=\d)/g, '$1&nbsp;'));
const texte = (t) => cles(lies(riche(t)));

export function clauses(mod) {
  const L = mod.sections, som = L.find((s) => s.id === 'sommaire'), Q = new Map(liens(som?.a?.corps).map(([t, u]) => [u.slice(1), t])); let k = 0;
  // un texte sans titre n'est pas une clause : ni numéro, ni ligne au sommaire, il finit celle d'avant
  const parts = L.slice(1).filter((s) => s !== som && s.bloc !== 'cloture').reduce((a, s) => { const p = a.at(-1); if (!s.h2 && !s.titre && s.bloc === 'partie' && p?.bloc === 'partie') a[a.length - 1] = { ...p, corps: [...p.corps, ...s.corps] }; else a.push(s); return a; }, []);
  const l = parts.map((s) => {
    const titre = s.h2 || s.titre || '', art = /^(Article) (\d+\.) (.+)$/.exec(titre), resume = s.bloc === 'tableau';
    const corps = resume ? [{ table: s }, ...(s.note ? [{ note: s.note }] : [])] : s.bloc === 'depliant' ? [s.a, s.b].flatMap((v) => [...(v.t ? [{ h3: v.t }] : []), { puces: v.l }]) : s.corps;
    if (!corps) throw new Error(`clause ${s.id} : bloc ${s.bloc} sans corps connu`);
    if (!resume) k++; return { id: s.id, num: resume ? '' : art ? art[2] : String(k), rang: resume ? 0 : k, mot: art ? art[1] : '', titre: art ? art[3] : titre, question: Q.get(s.id) || '', corps, intro: s.intro, resume }; });
  const fin = L.find((s) => s.bloc === 'cloture'), f = fin && /^(.*? )?([^\s@]+@[^\s@]+[^\s@.])\.(?: (.+))?$/.exec(fin.texte || '');
  if (f) l.push({ id: fin.id, num: '', mot: '', titre: fin.h2, question: '', corps: [{ p: `${f[1] || ''}[${f[2]}](mailto:${f[2]}).` }, ...(f[3] ? [{ p: f[3] }] : []), ...(fin.boutons || []).slice(0, 1).map(([t, u]) => ({ bouton: t, u }))] });
  const R = new Map(l.map((c) => [c.id, c])), entrees = Q.size ? [...Q].map(([id, t]) => ({ id, t, c: R.get(id) })) : l.filter((c) => c.num || c.resume).map((c) => ({ id: c.id, t: c.titre, c }));
  for (const e of entrees) if (!e.c) throw new Error(`question sans clause : ${e.t}`);
  return { liste: l, entrees, autres: som?.b ? { t: som.b.t, liens: liens(som.b.corps) } : null };
}

const DUREE = /^(\d+) (ans?|mois|jours?)\.?$/, enMois = (t) => { const [, v, u] = DUREE.exec(t); return u[0] === 'a' ? v * 12 : u[0] === 'j' ? v / 30 : +v; };
const PAIRE = /^([^:]{2,90}) : (.+)$/, ROLE = /^([A-ZÀ-Ý][^():]{1,34}) (\(.+)$/, ADRESSE = /^([\s\S]*?)\[([^\]\s]+@[^\]\s]+)\]\((mailto:[^)]+)\)(\.?)$/;
const ecrire = (t, id) => { const [, avant, a, u, fin] = ADRESSE.exec(t); return `<div class="lg-ec"><p>${texte(avant.trim())} <span class="lg-ad"><a id="${id}" href="${u}"><code>${riche(a, false)}</code></a>${fin}</span></p><button class="lg-co" type="button" aria-live="polite" data-copier="${id}">Copier</button></div>`; };
const SUITE = /((?:(?:d’|de )[\p{L}-]+, ){3,}(?:d’|de )[\p{L}-]+ et (?:d’|de )[\p{L}-]+)/u;
const racines = (q) => (nu(q || '').toLowerCase().match(/\p{L}{6,}/gu) || []).map((m) => m.slice(0, 5));
const para = (t, q) => { const h = texte(t), R = racines(q); return `<p>${surTexte(h, (x) => x.replace(SUITE, (m) => `<span class="lg-en">${m.split(/(?<=,) | (?=et )/).map((y) => `<b${R.some((r) => y.includes(r)) ? ' class="lg-y"' : ''}>${y}</b>`).join(' ')}</span>`))}</p>`; };
function puces(l, id) {
  const t = l.map((x) => [x].flat().join(' ')), paires = t.map((x) => PAIRE.exec(x)), roles = t.map((x) => ROLE.exec(x));
  if (t.length > 1 && paires.every((p) => p && DUREE.test(p[2]))) { const m = paires.map((p) => enMois(p[2])), M = Math.max(...m); return `<ul class="lg-du">${paires.map((p, i) => `<li style="--x:${+(m[i] / M).toFixed(4)}"><span class="lg-l">${riche(p[1])}&nbsp;:</span> <b class="lg-v lg-r">${riche(p[2])}</b></li>`).join('')}</ul>`; }
  if (paires.every(Boolean) && (t.length > 2 || t.length === 1)) return `<ul class="lg-fi">${paires.map((p) => `<li><span class="lg-l">${riche(p[1])}&nbsp;:</span> <span class="lg-v">${texte(p[2])}</span></li>`).join('')}</ul>`;
  if (t.length > 2 && roles.every(Boolean)) return `<ul class="lg-no">${roles.map((p) => `<li><b class="lg-r">${riche(p[1])}</b> <span>${texte(p[2])}</span></li>`).join('')}</ul>`;
  const i = t.findIndex((x) => ADRESSE.test(x)); return i < 0 ? `<ul class="lg-pu">${t.map((x) => `<li>${texte(x)}</li>`).join('')}</ul>` : `<ul class="lg-do">${t.map((x, k) => `<li>${k === i ? ecrire(x, `adresse-${id}`) : `<p>${texte(x)}</p>`}</li>`).join('')}</ul>`;
}
export const tableau = ({ legende, tetes, lignes }) => { const T = tetes.map((x) => riche(x)); return `<table class="lg-tb lg-t${T.length}" role="table"><caption>${riche(legende || '')}</caption><thead role="rowgroup"><tr role="row">${T.map((x) => `<th scope="col" role="columnheader">${x}</th>`).join('')}</tr></thead><tbody role="rowgroup">${lignes.map((l) => `<tr role="row">${l.map((x, i) => (i ? `<td role="cell" data-t="${nu(T[i])}"><span>${texte(x)}</span></td>` : `<th scope="row" role="rowheader">${cite(riche(x))}</th>`)).join('')}</tr>`).join('')}</tbody></table>`; };
const cite = (h) => h.replace(/^«&nbsp;[^»]+»/, '<b class="lg-r">$&</b>');
const bloc = (b, id, q) => { if (b.p) return ADRESSE.test(b.p) ? ecrire(b.p, `adresse-${id}`) : para(b.p, q); if (b.puces) return puces(b.puces, id); if (b.note) return `<p class="lg-nt">${texte(b.note)}</p>`;
  if (b.h3) { const m = /^(\d+\.\d+) (.+)$/.exec(b.h3); return `<h3${m ? '' : ' class="lg-h"'}>${m ? `<span class="lg-sn">${m[1]}</span> ${riche(m[2])}` : riche(b.h3)}</h3>`; }
  if (b.bouton) return `<p><a class="btn" href="${adresse(b.u)}">${riche(b.bouton)}</a></p>`;
  if (b.table) return tableau(b.table); throw new Error(`clause ${id} : morceau inconnu ${Object.keys(b)}`); };
const titre = (t) => { const m = /^([^:]{3,30}) : (.+)$/.exec(t); return m ? `${riche(m[1])}&nbsp;: <span>${riche(m[2])}</span>` : riche(t); };
export const chiffre = (c) => (c.resume ? cachet : c.num.replace('.', ''));
export const clause = (c) => `<section class="lg-cl${c.resume ? ' lg-re' : ''}${c.question ? '' : ' lg-sq'}" id="${c.id}" aria-labelledby="t-${c.id}"><div class="lg-tt">${c.num || c.resume ? `<div class="lg-n${c.mot ? ' lg-na' : ''}">${c.mot ? `<span>${c.mot}</span> ` : ''}<b>${c.resume ? cachet : c.num}</b><a class="lg-rv" href="#questions" aria-label="Sur cette page"></a></div>` : ''}<h2 class="titre" id="t-${c.id}">${titre(c.titre)}</h2>${c.question ? `<p class="lg-q"><span>${riche(c.question)}</span></p>` : ''}</div>
<div class="lg-tx">${c.intro ? para(c.intro) : ''}${c.corps.map((b) => bloc(b, c.id, c.question)).join('\n')}</div></section>`;

const VIDES = new Set('de la le les des du un une et ou à au aux en vous nous ce que qui pour par dans sur est sont votre vos'.split(' '));
const net = (t) => nu(t).normalize('NFC').toLowerCase().replace(/[’']/g, "'").replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '');
const enMots = (t) => nu(riche(t)).split(/[\s\u00a0]+/).map(net).filter(Boolean);
const dits = (c) => c.corps.flatMap((b) => [b.p, b.note, b.h3, ...(b.puces || []).flat(), ...(b.table ? b.table.lignes.flat() : [])]).filter(Boolean).join(' ');
export function reponse(lede, L) {
  const T = lede.split(/(<[^>]+>|&nbsp;|\s+)/).filter((x) => x !== '' && x !== undefined), M = T.map((x, i) => [i, /^(<|&nbsp;$|\s)/.test(x) ? '' : net(x)]).filter(([, m]) => m), pour = T.map(() => new Set());
  for (const c of L) { const D = ` ${enMots(dits(c)).join(' ')} `;
    for (let a = 0; a < M.length; a++) { let z = a; while (z < M.length && D.includes(` ${M.slice(a, z + 1).map((m) => m[1]).join(' ')} `)) z++; const run = M.slice(a, z).map((m) => m[1]), fort = run.filter((m) => m.length > 3 && !VIDES.has(m)).length;
      if ((run.length >= 2 && fort >= 2) || (run.length >= 4 && fort) || (run.length >= 2 && /^\d+$/.test(run[0])) || run[0]?.includes('@')) { const f = /^\d+$/.test(run[0]) || run[0].includes('@') ? (run[0].includes('@') ? 1 : 2) : run.length; for (let i = M[a][0]; i <= M[a + f - 1][0]; i++) pour[i].add(c.id); a += f - 1; } } }
  const fixe = T.map((x, i) => (/@/.test(x) && x[0] !== '<') || (/^\d+$/.test(x) && new RegExp(`^${UNITE}`).test(T[i + 2] || '')) || (/^\d+$/.test(T[i - 1] || '') && x === '&nbsp;' && new RegExp(`^${UNITE}`).test(T[i + 1] || '')) || (/^\d+$/.test(T[i - 2] || '') && T[i - 1] === '&nbsp;' && new RegExp(`^${UNITE}`).test(x)));
  let h = '', k = '', tas = ''; const vide = () => { if (!tas) return; const [q, f] = k.split('|'), [, mots, point] = /^([\s\S]*?)((?<!&nbsp)[,.;:!?]*)$/.exec(tas); h += q || f ? `<span class="lg-m${f ? ' lg-m1' : ''}"${q ? ` data-q="${q}"` : ''}>${mots}</span>${point}` : tas; tas = ''; };
  T.forEach((x, i) => { if (x[0] === '<') { vide(); h += x; return; } const e = `${[...pour[i]].join(' ')}|${fixe[i] ? 1 : ''}`; if (e !== k) { vide(); k = e; } tas += x; }); vide(); return h;
}
export const adresse = (u) => (u.startsWith('/') ? S + u : u);
