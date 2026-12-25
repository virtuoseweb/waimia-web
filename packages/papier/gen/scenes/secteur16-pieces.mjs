const plat = (t) => String(t || '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'");

const rond = (cx, cy, rx, ry, a, b, N = 5) => Array.from({ length: N + 1 }, (_, i) => { const t = (a + (b - a) * i / N) * Math.PI / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
const DENTS = 13, CR = .021;
const scie = () => { const q = []; for (let i = 0; i <= DENTS; i++) { q.push([i / DENTS, CR]); if (i < DENTS) q.push([(i + .5) / DENTS, 0]); } for (let i = DENTS; i >= 0; i--) { q.push([i / DENTS, 1 - CR]); if (i) q.push([(i - .5) / DENTS, 1]); } return q; };
export const FORMES = {
  ticket: scie(),
  fiche: [[0, 0], [.78, 0], [1, .155], [1, 1], [0, 1], [0, .8], ...rond(0, .765, .075, .0525, 90, -90, 6), [0, .3], ...rond(0, .265, .075, .0525, 90, -90, 6)],
  badge: [...rond(.1, .16, .1, .07, 180, 270, 4), [.3, .09], [.3, .035], ...rond(.35, .035, .05, .035, 180, 270, 3), ...rond(.65, .035, .05, .035, 270, 360, 3), [.7, .09], ...rond(.9, .16, .1, .07, 270, 360, 4), ...rond(.9, .93, .1, .07, 0, 90, 4), ...rond(.1, .93, .1, .07, 90, 180, 4)],
  carte: [[0, 0], ...[0, 1, 2, 3, 4, 5].flatMap((i) => { const x = (i + .5) / 6; return [[x - .042, 0], [x - .042, .02], ...rond(x, .036, .042, .0294, 180, 0, 5).map(([a, b]) => [a, .072 - b + .0]), [x + .042, .02], [x + .042, 0]]; }), [1, 0], [1, 1], [0, 1]],
  feuille: [[0, 0], [.74, 0], [1, .182], [1, 1], [0, 1]],
};
const r3 = (x) => +x.toFixed(4);
export const chemin = (forme, w, h, x = 0, y = 0) => `M${(FORMES[forme] || FORMES.feuille).map(([a, b]) => `${+(x + a * w).toFixed(1)} ${+(y + b * h).toFixed(1)}`).join('L')}Z`;
export const decoupe = (forme) => `polygon(${(FORMES[forme] || FORMES.feuille).map(([a, b]) => `${r3(a * 100)}% ${r3(b * 100)}%`).join(',')})`;
export const percee = (forme) => { const q = (FORMES[forme] || FORMES.feuille).map(([a, b]) => `calc(var(--gx) + var(--gw)*${r3(a)}) calc(var(--gy) + var(--gh)*${r3(b)})`); return `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${[...q, q[0]].join(',')},0 0)`; };

const PIECES = [
  { forme: 'ticket', fort: /justificatif|ticket de caisse|note de frais|pièce qui manque/gi, faible: /factures?\b|pièces? /gi },
  { forme: 'badge', fort: /quand la personne part|\baccès au nom|droits d'accès/gi, faible: /\baccès\b/gi },
  { forme: 'fiche', fort: /spécifications?|fiches? technique|tolérances|capacités machine/gi, faible: /références?\b|normes?\b/gi },
  { forme: 'carte', fort: /rendez-vous|séances?\b|créneaux?|entretiens?\b/gi, faible: /planning|agenda|réserver/gi },
  { forme: 'feuille', fort: /\bdevis\b|\bCV\b|convention|proposition|courriers?\b|dossiers?\b|annonce|appel d'offres|licences/gi, faible: /documents?\b|supports?\b|fiches?\b|commandes?\b|demandes?\b/gi },
];
const PORTEURS = [['partant', /quand la personne part/i], ['patient', /\bpatients?\b/i], ['atelier', /\batelier|\bmachine\b|\btêtes\b/i], ['candidat', /\bcandidats?\b/i], ['chantier', /\btoit\b|camionnette|\bchantiers?\b/i], ['client', /\bclients?\b|prospect|acquéreur|locataire|acheteur/i]];
const POIDS = { critique: .4, eleve: .25, modere: .1 };
const compte = (r, t) => (t.match(r) || []).length;
const porteur = (t) => PORTEURS.find(([, r]) => r.test(t))?.[0] || '';
const note = (p, x) => { const t = plat(x.t), d = plat(x.d); return (3 * compte(p.fort, t) + 1.4 * compte(p.fort, d) + 1.2 * compte(p.faible, t) + .5 * compte(p.faible, d)); };
export const choisit = (liste = []) => { const partout = porteur(liste.map((x) => `${plat(x.t)} ${plat(x.d)}`).join(' ')) || 'client', C = liste.flatMap((x, i) => PIECES.map((p) => { const s = note(p, x), q = porteur(`${plat(x.t)} ${plat(x.d)}`); return { i, forme: p.forme, qui: q || partout, s: s ? s * (q ? (q === 'client' ? 1.3 : 1.7) : 1) + (POIDS[x.niveau] || 0) : 0 }; })).sort((a, b) => b.s - a.s); return { ...(C[0]?.s ? C[0] : { i: 0, forme: 'feuille', qui: 'client', s: 0 }), second: C.find((c) => C[0] && (c.i !== C[0].i || c.forme !== C[0].forme)) }; };
export const choisitDans = (texte) => { const x = { t: '', d: texte }, C = PIECES.map((p) => ({ forme: p.forme, s: note(p, x) })).sort((a, b) => b.s - a.s); return { forme: C[0].s ? C[0].forme : 'feuille', qui: 'client' }; };

const NOM = "[\\p{L}'\\-]+(?: (?:d'|de |du |des |à |selon |au )?[\\p{L}'\\-]+){0,3}", ART = "(?:l'|(?:les|le|la) )";
const enTete = new RegExp(`^(${NOM}(?:, ${NOM}){1,4}) :`, 'u'), aucoeur = new RegExp(`(?:^|[ :])${ART}([\\p{L}'\\-]+(?: (?:d'|de |du )?[\\p{L}'\\-]+)?), ${ART}([\\p{L}'\\-]+(?: (?:d'|de |du )[\\p{L}'\\-]+)*) et ${ART}([\\p{L}'\\-]+(?: (?:humaine?|d'[\\p{L}]+))?)`, 'iu');
const maj = (x) => x[0].toUpperCase() + x.slice(1);
const enumere = (d) => { const a = enTete.exec(d); if (a) return a[1].split(', ').map(maj); const b = aucoeur.exec(d); return b ? b.slice(1, 4).map(maj) : []; };
export const lignesDe = (liste = [], i = 0, forme = 'feuille') => { const P = PIECES.find((p) => p.forme === forme), dit = (x) => { P.fort.lastIndex = P.faible.lastIndex = 0; return P.fort.test(x) ? 2 : P.faible.test(x) ? 1 : 0; };
  const L = liste.map((x, k) => ({ k, l: enumere(plat(x.d)).filter((y) => y.length <= 24) })).filter((x) => x.l.length > 1).map((x) => ({ ...x, n: Math.max(...x.l.map(dit)) + (x.k === i ? 1.5 : 0) })).sort((a, b) => b.n - a.n)[0];
  if (!L) return { l: [liste.find((_, k) => k !== i), liste[i]].filter(Boolean).map((x) => plat(x.t)), manque: 1, longues: 1 };
  const l = L.l.slice(0, 4), m = l.map(dit), k = m.indexOf(Math.max(...m)); return { l, manque: Math.max(...m) ? k : l.length - 1, longues: 0 }; };
