import { choisir, claire, foncee, roles } from '../kit/palettes.mjs'; import { versHex } from '../bin/oklch.mjs';
export { claire, foncee, roles };
const base = choisir(process.env.PALETTE || 'metiers', process.env.POLICE || 'schibsted');
const b = (L, C, H = 265) => versHex(L, C, H);
export const B = { avant: b(.165, .072, 267), sol: b(.2, .084, 267), nuit: b(.243, .102, 267), n2: b(.275, .115, 266.5), ciel: b(.308, .128, 266), c1: b(.34, .139, 265.5), champ: b(.372, .149, 265), c3: b(.408, .152, 264.5), b45: b(.455, .15, 264), b52: b(.52, .147, 263.5), b58: b(.58, .137, 263), b64: b(.64, .12, 261.5), b76: '#8FB3E0', b78: '#A9B6E0', b90: '#CFDFF1', b93: '#E6E9F5' };
const RAMPE = {
  champ: B.champ, nuit: B.nuit, sol: B.sol, encre: B.nuit, trait: B.b78, lien: B.c3, accent: B.nuit, etqt: B.nuit, btnt: B.nuit, 'btnt-p': B.nuit, 'btn-b': B.nuit,
  ciel: B.ciel, 'ciel-1': B.c1, 'ciel-2': B.champ, 'ciel-3': B.c3, 'ciel-j': b(.418, .15, 264.5), 'ciel-j1': b(.45, .149, 264), 'ciel-j2': b(.482, .147, 263.7), 'ciel-j3': b(.516, .144, 263.3),
  disque: B.b52, 'tic-j': B.champ, 'aig-j': B.nuit, bati: b(.232, .098, 267), corniche: b(.192, .082, 267), fen: B.ciel, 'fen-j': B.b64, reflet: b(.36, .145, 265), 'reflet-j': B.b76, sujet: B.nuit, ligne: B.b76, 'sol-s': B.sol, bord: B.b52,
  loin: B.n2, 'loin-j': b(.372, .146, 265), mi: B.nuit, 'mi-j': b(.315, .128, 265.5), avant: b(.15, .066, 267), 'avant-j': b(.26, .108, 266.5), marche: B.avant, porte: B.c1, velo: B.b76, halo: B.b76,
  'a-shadow': B.nuit, 'a-deep': B.champ, 'a-mid': B.b45, 'a-soft': B.b76, 'm-auto': B.champ,
  's-agents': b(.415, .125, 292), 's-apps': b(.47, .098, 74), 's-conseil': b(.385, .078, 172), 's-sites': b(.435, .118, 24), 's-auto': b(.4, .15, 264.5),
  n2: B.n2, c1: B.c1, c3: B.c3, b45: B.b45, b52: B.b52, b58: B.b58, b64: B.b64, b76: B.b76, b90: B.b90,
  touche: '#A9CF2A', 'a-blue': '#A9CF2A', 'a-touche': '#A9CF2A', 'disque-j': '#FFE7A3',
};
const v = new Map(base.vars.split(';').map((x) => { const i = x.indexOf(':'); return [x.slice(0, i), x.slice(i + 1)]; }));
if (base.cle === 'metiers') for (const [k, x] of Object.entries(RAMPE)) v.set(`--${k}`, x);
const arrets = base.cle === 'metiers' ? base.arrets.map((s, i) => (i === 2 ? s.replace('#FF7F6B', 'var(--papier)') : s)) : base.arrets;
export const P = { ...base, vars: [...v].map(([k, x]) => `${k}:${x}`).join(';'), arrets };
export const F = P.fonds;
export const ST = P.arrets || [F.champ, F.pale, F.papier, F.nuit, F.pale];
