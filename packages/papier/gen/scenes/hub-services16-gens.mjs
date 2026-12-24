import { corps, P, n } from './hub-services16-corps.mjs';
export { n };
const nœud = `${P('ta', 'M-22 -20L-38 -30V-8ZM-22 -18L-40 -4L-34 8Z')}`;
export const GENS = {
  ressaisie: { coif: 'chignon', haut: 'cintre', raies: 1 },
  tableur: { coif: 'court', barbe: 1, lunettes: 1, haut: 'droit', dessous: `${P('hc', 'M-40 -4Q0 5 40 -6V16H-40Z')}${P('t', 'M-20 0V9M-10 1V10M0 1V10M10 0V9M20 -2V7')}${P('hc', 'M-10 -114H13L16 -104Q3 -97 -12 -105Z')}` },
  reponses: { coif: 'afro', haut: 'robe', dessous: `${P('hc', 'M-28 -24Q0 -16 28 -24V-13Q0 -5 -28 -13Z')}${P('hc', 'M-50 62Q0 72 50 62V82H-50Z')}`, dessus: P('t', 'M-8 60L-3 -6M18 62L11 -8M8 -112Q4 -70 6 -26') },
  prospects: { coif: 'meche', haut: 'veste', dessous: `${P('pa', 'M4 -114H18C30 -102 34 -84 32 -62L20 -44C22 -70 16 -94 4 -114Z')}${P('cr', 'M15 -106L22 -98L27 -58L20 -48L16 -62Z')}`, dessus: `${P('t', 'M4 -112C16 -94 22 -70 20 -44L22 24M-16 -2H2M-6 -112Q-2 -106 4 -112')}${P('pa', 'M2 -72h11v6h-11Z')}` },
  site: { coif: 'carre', haut: 'cintre', dessus: `${nœud}${P('ta', 'M4 -84H29C33 -60 29 -34 31 -16C35 8 36 26 35 46H-16C-20 26 -18 0 -14 -16C-4 -24 1 -54 4 -84Z')}${P('ta', 'M4 -84L-8 -111H1L15 -84Z')}${P('t', 'M-14 -16Q8 -8 31 -16M4 4H26V26Q15 31 4 26Z')}` },
  visibilite: { coif: 'casquette', haut: 'droit', manches: 'courtes', dessus: `${P('ba', 'M2 -72H30C31 -44 28 -14 27 14H-25V-18C-12 -22 0 -44 2 -72Z')}${P('ba', 'M2 -70L-12 -111H-3L12 -70Z')}${P('t', 'M8 -56H25V-38Q16 -33 8 -38ZM-24 -4Q0 2 27 -4')}<circle class="g6-pa" cx="8" cy="-66" r="2.800"/>` },
  commencer: { coif: 'chauve', moustache: 1, haut: 'veste', dessous: P('pa', 'M4 -114H18C30 -102 34 -84 33 -58L34 28H20L20 -44C22 -70 16 -94 4 -114Z'), dessus: `${P('t', 'M4 -112C16 -94 22 -70 20 -44L21 26M-20 0H0V18H-20Z')}<circle class="g6-n" cx="17" cy="-40" r="2"/><circle class="g6-n" cx="17" cy="-18" r="2"/><circle class="g6-n" cx="17" cy="4" r="2"/>` },
};
const mix = (a, k, b) => `color-mix(in oklab,var(--${a}) ${k}%,var(--${b}))`, v = (x) => `var(--${x})`;
const PEAU = { claire: [mix('m-sites', 32, 'papier'), mix('m-sites', 74, 's-apps')], mate: [mix('m-sites', 50, 'm-apps'), mix('s-sites', 44, 'm-sites')], brune: [mix('s-apps', 62, 'm-sites'), mix('s-apps', 78, 'nuit')], noire: [mix('s-apps', 66, 's-sites'), mix('s-sites', 52, 'nuit')] };
const HABIT = {
  ressaisie: { pe: 'claire', ch: mix('s-apps', 55, 'nuit'), cr: mix('s-apps', 82, 'papier'), ha: v('papier'), hb: v('b90'), hc: v('champ'), ba: v('champ'), bb: v('ciel'), so: v('sol') },
  tableur: { pe: 'claire', ch: mix('s-sites', 58, 's-apps'), cr: mix('m-sites', 60, 's-apps'), ha: v('b64'), hb: v('b52'), ba: v('nuit'), bb: v('sol'), bo: v('ciel'), so: mix('s-apps', 70, 'nuit') },
  reponses: { pe: 'noire', ch: v('avant'), cr: v('b45'), ha: v('m-agents'), hb: mix('m-agents', 70, 's-agents'), hc: v('s-agents'), ba: v('nuit'), bb: v('sol'), co: v('nuit'), so: v('s-agents') },
  prospects: { pe: 'mate', ch: v('sol'), cr: v('b52'), ha: v('champ'), hb: v('ciel'), hc: v('b90'), ba: v('nuit'), bb: v('sol'), bo: v('ciel'), so: v('avant') },
  site: { pe: 'claire', ch: mix('m-apps', 46, 's-apps'), cr: mix('m-apps', 78, 'papier'), ha: v('papier'), hb: v('b90'), ba: v('b45'), bb: v('champ'), so: v('sol') },
  visibilite: { pe: 'brune', ch: v('avant'), cr: v('b45'), ha: v('papier'), hb: v('b90'), hc: v('b90'), ba: v('c3'), bb: v('champ'), bo: v('b64'), so: mix('s-apps', 60, 'nuit') },
  commencer: { pe: 'mate', ch: v('b90'), cr: v('b64'), ha: v('s-conseil'), hb: mix('s-conseil', 66, 'nuit'), ba: v('nuit'), bb: v('sol'), bo: v('ciel'), so: v('avant') },
};
export const habit = (k) => { const { pe, ...h } = HABIT[k], [a, b] = PEAU[pe]; return `--pe:${a};--po:${b};${Object.entries(h).map(([x, y]) => `--${x}:${y}`).join(';')}`; };

const lig = (d, l = 'b64', w = 2.4) => `<path d="${d}" fill="none" stroke="var(--${l})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, fo = (d, c, x = '') => `<path d="${d}" fill="var(--${c})"${x}/>`, tr = (t, h) => `<g transform="${t}">${h}</g>`;
export const tasse = `${fo('M-2 -26H26L23 2Q12 7 1 2Z', 'c3')}${fo('M-2 -26H26L25.500 -20H-1.500Z', 'champ')}${lig('M9 -33q-5 -6 0 -11t0 -11M17 -33q-5 -6 0 -11', 'b64', 2.6)}`;
export const tel = (a = 0) => tr(`rotate(${a})`, `${fo('M-7 -20q0 -4 4 -4h10q4 0 4 4v34q0 4 -4 4h-10q-4 0 -4 -4Z', 'sol')}${fo('M-4 -18H8V11H-4Z', 'lum')}`);
const telLong = `${fo('M-8 -28q0 -5 5 -5h7q5 0 5 5v58q0 5 -5 5h-7q-5 0 -5 -5Z', 'papier')}${fo('M-8 20h17v5h-17ZM-4 -26H5V-22H-4Z', 'b64')}`;
const fiche = (x, y, a, c = 'b64') => tr(`translate(${x} ${y}) rotate(${a})`, `${fo('M-15 -10H15V10H-15Z', 'papier')}${fo('M-15 -10H15V-5H-15Z', c)}${lig('M-10 1H8M-10 6H2', 'b76', 2)}`);
export const eventail = `${fiche(4, -26, -34)}${fiche(14, -28, -8, 'm-apps')}${fiche(24, -24, 20, 'c3')}`;
export const laCasquette = `${tr('scale(.46) translate(10 60)', `${P('ca', 'M48 -38C46 -72 20 -92 -16 -88C-54 -83 -76 -56 -72 -22C-34 -32 8 -38 48 -38Z')}${P('cb', 'M38 -52C58 -54 82 -46 90 -34C90 -28 84 -26 76 -28C62 -33 48 -36 30 -35Z')}`)}`;
export const lePlan = `${fo('M-6 -34L18 -40L42 -34L66 -40V10L42 16L18 10L-6 16Z', 'papier')}${fo('M18 -40L42 -34V16L18 10Z', 'menthe')}${lig('M0 2q10 -14 18 -8t14 -8t12 4t14 -14', 'champ', 3)}${fo('M55 -29a5 5 0 1 0 .1 0Z', 's-conseil')}`;
const feuilleDents = tr('translate(52 26) rotate(8)', `${fo('M-6 0H54V62H-6Z', 'papier')}${lig('M4 16H44M4 28H40M4 40H44M4 52H26', 'b64', 4.4)}`);

export const DESSOUS = { ressaisie: -287, tableur: -291, reponses: -298, prospects: -150, site: -360, visibilite: -284, commencer: -289 };
export const TAILLE = { site: .82 };
const paume = (k, x, s, mi) => ({ w: [x, DESSOUS[k] + 13.5], g: 'plate', a: 0, s, mi });
export const PORTE = {
  ressaisie: { b: [-4, -108], p: 6, f: [[26, 0], [-28, 0]], t: [2, 4, 12], m: [paume('ressaisie', -34, -1, 1), paume('ressaisie', 42, 1)], air: 'effort', goutte: 1, bouche: feuilleDents },
  tableur: { b: [2, -114], p: 10, f: [[24, 0], [-26, 0]], t: [2, 5, 10], m: [{ w: [-26, -128], g: 'cale', a: 28, s: 1 }, paume('tableur', 46, 1)], air: 'las', goutte: 1 },
  reponses: { b: [-2, -120], p: 2, f: [[20, 0], [-20, 0]], t: [2, 3, 4], m: [{ w: [10, -234], g: 'tient', a: -80, s: 1, ob: tr('translate(7 -15) rotate(-26)', telLong) }, paume('reponses', 44, 1)], air: 'crie' },
  prospects: { b: [-60, -119], p: 86, f: [[-16, 0], [-70, 0]], t: [-8, 6, 54], m: [{ w: [-26, -76], g: 'cale', a: 78, s: -1 }, { w: [-2, -74], g: 'cale', a: 74, s: -1 }], air: 'gonfle', goutte: 1 },
  site: { b: [0, -157], p: -2, f: [[14, -21, 38], [-14, -21, 38]], t: [0, 0, -22], m: [paume('site', -12, -1, 1), paume('site', 28, 1)], air: 'effort' },
  visibilite: { b: [-10, -114], p: 12, f: [[54, 0], [-74, -13, 34]], t: [0, 4, 8], m: [paume('visibilite', -44, -1, 1), paume('visibilite', 60, 1)], air: 'effort', goutte: 1 },
  commencer: { b: [0, -118], p: 0, ep: 9, f: [[22, 0], [-22, 0]], t: [0, 6, 0], m: [{ w: [-50, -178], g: 'ouverte', a: 24, s: 1, mi: 1 }, { w: [62, -182], g: 'ouverte', a: -22, s: 1 }], air: 'souci' },
};
export const SOUFFLE = {
  ressaisie: { b: [0, -141], p: -3, f: [[16, 0], [-14, 0]], t: [0, 0, 2], m: [{ w: [-20, -146], g: 'cale', a: 18, s: 1 }, { w: [44, -212], g: 'tient', a: -8, s: 1, ob: tr('translate(16 4)', tasse) }], air: 'ferme' },
  tableur: { b: [6, -140], p: -14, f: [[20, 0], [-12, 0]], t: [0, 0, -14], m: [{ w: [-24, -146], g: 'cale', a: 22, s: 1 }, null], air: 'rit' },
  reponses: { b: [0, -141], p: 0, f: [[18, 0], [-14, 0]], t: [0, 0, -4], m: [{ w: [-22, -146], g: 'cale', a: 14, s: 1 }, { w: [54, -152], g: 'tient', a: -20, s: 1, ob: tr('translate(14 -6)', tel(18)) }], air: 'souris' },
  prospects: { b: [0, -141], p: 2, f: [[20, 0], [-14, 0]], t: [2, 2, 12], m: [{ w: [36, -186], g: 'tient', a: -16, s: 1, ob: eventail }, { w: [40, -180], g: 'repos', a: 10, s: 1 }], air: 'lit' },
  site: { b: [0, -141], p: -2, f: [[18, 0], [-16, 0]], t: [0, 0, -4], m: [{ w: [-20, -146], g: 'cale', a: 16, s: 1 }, { w: [84, -232], g: 'ouverte', a: -14, s: 1 }], air: 'souris' },
  visibilite: { b: [0, -141], p: -4, f: [[22, 0], [-16, 0]], t: [0, 0, -8], coif: 'court', m: [{ w: [-22, -146], g: 'cale', a: 16, s: 1 }, { w: [48, -304], g: 'pince', a: -70, s: 1, ob: tr('translate(8 -16) rotate(18)', laCasquette) }], air: 'rit' },
  commencer: { b: [0, -141], p: 3, f: [[18, 0], [-16, 0]], t: [2, 2, 14], m: [{ w: [26, -170], g: 'pince', a: -6, s: 1, ob: tr('translate(16 0)', lePlan) }, null], air: 'lit' },
};
const pain = `${fo('M-14 -8q20 -12 40 0v5h-40Z', 's-apps')}${fo('M-16 -3h44v5h-44Z', 'm-conseil')}${fo('M-14 2h40v6q-20 5 -40 0Z', 's-apps')}`, verre = `${fo('M-7 -26H13L10 4Q3 8 -4 4Z', 'b90')}${fo('M-6 -14H12L10 4Q3 8 -4 4Z', 'lum')}`, carafe = tr('rotate(74)', `${fo('M-9 -30H9L15 14Q0 22 -15 14Z', 'b90')}${fo('M-11 -12H11L15 14Q0 22 -15 14Z', 'b76')}${fo('M-9 -34H9V-28H-9Z', 'champ')}`), fourchette = `${lig('M4 6V-26M0 -26v-12M4 -26v-14M8 -26v-12M0 -26q4 6 8 0', 'b52', 3)}`;
const chapeau = tr('translate(-6 -74) rotate(-10)', `${fo('M-66 14L0 -54L66 14Q0 34 -66 14Z', 'papier')}${lig('M-44 -8L36 18M-22 -32L52 0M44 -8L-36 18M22 -32L-52 0', 'b64', 3)}${fo('M-66 14Q0 34 66 14L60 28Q0 48 -60 28Z', 'b90')}`);
const POSE_T = (x) => ({ b: [0, -82], p: 2, f: [[46, 0], [28, 0]], t: [0, 0, 0], ...x }), repose = { w: [40, -112], g: 'repos', a: 2, s: 1 };
export const TABLE = {
  ressaisie: POSE_T({ m: [repose, { w: [33, -194], g: 'tient', a: -10, s: 1, ob: tr('translate(12 2) rotate(-24)', tasse) }], air: 'ferme', t: [0, 0, -6] }),
  tableur: POSE_T({ m: [repose, { w: [40, -186], g: 'pince', a: -20, s: 1, ob: tr('translate(20 -4) rotate(-16)', pain) }], air: 'souris', surTete: chapeau }),
  reponses: POSE_T({ p: -4, m: [repose, { w: [70, -196], g: 'ouverte', a: -40, s: 1 }], air: 'rit', t: [0, 0, -10] }),
  prospects: POSE_T({ p: 6, m: [{ w: [36, -112], g: 'repos', a: 2, s: 1 }, { w: [66, -172], g: 'tient', a: 14, s: 1, ob: tr('translate(18 2)', carafe) }], air: 'lit', t: [2, 0, 8] }),
  site: POSE_T({ m: [repose, { w: [58, -158], g: 'ouverte', a: -8, s: 1 }], air: 'souris', t: [0, 0, -4] }),
  visibilite: POSE_T({ p: -2, m: [repose, { w: [62, -210], g: 'tient', a: -30, s: 1, ob: tr('translate(14 -8)', verre) }], air: 'rit', t: [0, 0, -8] }),
  commencer: POSE_T({ p: 6, m: [{ w: [42, -114], g: 'poing', a: -4, s: 1, ob: tr('translate(16 0)', fourchette) }, { w: [34, -114], g: 'repos', a: 0, s: 1 }], air: 'lit', t: [2, 2, 10], devant: `${fo('M10 -104L34 -96L36 -40L12 -34L2 -66Z', 'menthe')}${lig('M14 -88q10 6 8 16t10 18', 's-conseil', 2.4)}` }),
};
const stylo = (a) => tr(`rotate(${a})`, `${lig('M0 12V-34', 'btn', 8)}${lig('M0 12V20', 'sol', 4)}`);
export const QUAI = {
  attend: { b: [0, -141], p: -2, f: [[18, 0], [-14, 0]], t: [0, 0, 0], m: [{ w: [-22, -146], g: 'cale', a: 14, s: 1 }, { w: [46, -178], g: 'tient', a: -30, s: 1, ob: tr('translate(14 -8)', stylo(10)) }], air: 'calme' },
  corrige: { b: [-4, -138], p: 14, f: [[26, 0], [-24, 0]], t: [2, 0, 4], m: [{ w: [-20, -140], g: 'cale', a: 18, s: 1 }, { w: [92, -212], g: 'pince', a: -10, s: 1, sur: tr('translate(30 0)', stylo(-84)) }], air: 'calme' },
  salue: { b: [0, -141], p: -4, f: [[18, 0], [-14, 0]], t: [0, 0, -6], m: [{ w: [-22, -146], g: 'cale', a: 14, s: 1 }, { w: [46, -296], g: 'ouverte', a: -74, s: 1 }], air: 'souris' },
};
export const table = (k) => corps(GENS[k], TABLE[k]);
export const quai = (a) => corps(GENS.reponses, QUAI[a]);
export const porte = (k) => corps(GENS[k], PORTE[k]);
export const souffle = (k) => corps(GENS[k], SOUFFLE[k]);
