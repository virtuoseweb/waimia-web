import { qui, n1 } from './diagnostic12-gens.mjs';
export const patronne = (o) => qui({ e: 1, t: 2, coif: 'carre', haut: 'veste', ...o });
export const referente = (o) => qui({ e: 1, t: 3, coif: 'chignon', haut: 'robe', ...o });
export const developpeur = (o) => qui({ e: 1, t: 1, coif: 'frise', haut: 'veste', ...o });
export const prestataire = (o) => qui({ e: 1, t: 4, coif: 'court', haut: 'manteau', ...o });
export const collegue = (o) => qui({ e: 1, t: 1, coif: 'court', haut: 'veste', ...o });
export const comptable = (o) => qui({ e: 1, t: 4, coif: 'chignon', haut: 'veste', ...o });
const BOUCLES = 'M18 -95Q27 -97 25 -105Q26 -114 16 -115Q11 -123 1 -119Q-9 -123 -14 -114Q-24 -113 -23 -102Q-27 -93 -19 -88L-11 -84L-8 -93Q-2 -99 6 -97Q12 -92 18 -95Z';
const BARBE = 'M-10 -90L-6 -79Q0 -70.500 10 -71Q18 -72 18.500 -80.500L14 -79Q8 -76.500 4 -82L0 -92Z';
export const simon = (o) => { const { b = [0, -96], p = 0, tete = 0 } = o;
  const visage = `<g transform="translate(${n1(b[0])} ${n1(b[1])}) rotate(${p})"><path class="nq-col" d="M-7 -67L6 -67L10 -52L1 -60L-8 -55Z"/><path class="nq-bou0" d="M9 -54L12 6"/><g transform="rotate(${tete} 0 -70)"><path class="d-v" d="${BARBE}"/><path class="d-v" d="${BOUCLES}"/></g></g>`;
  return qui({ e: 1, t: 2, coif: 'chauve', haut: 'veste', ...o, entre: visage + (o.entre || '') }); };
export const cssGens = `.nq-g .d-k{fill:var(--gk,var(--b76))}.nq-g .d-v,.nq-g .d-x{fill:var(--gn,var(--nuit))}.nq-g .d-w{fill:var(--gn,var(--nuit))}.nq-g .d-j{fill:var(--gj,var(--champ))}.nq-g .d-i{stroke:var(--ga,var(--lum));stroke-width:2}
.nq-g .d-q1 .d-h{fill:var(--b52)}.nq-g .d-q1 .d-i{fill:var(--b45)}.nq-g .d-q2 .d-h{fill:var(--papier)}.nq-g .d-q2 .d-i{fill:var(--b90)}.nq-g .d-q3 .d-h{fill:var(--m-conseil)}.nq-g .d-q3 .d-i{fill:var(--s-conseil)}.nq-g .d-q4 .d-h{fill:var(--s-agents)}.nq-g .d-q4 .d-i{fill:color-mix(in oklab,var(--s-agents) 78%,var(--nuit))}
.nq-col{fill:var(--b90)}.nq-bou0{fill:none;stroke:var(--b76);stroke-width:2}`;
