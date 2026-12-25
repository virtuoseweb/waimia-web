import { textes } from '../../kit-v15/textes.mjs'; import { TEINTES } from '../../kit-v15/teintes.mjs';
export const T = await textes('hub-services'); export const L = T.liste, CLES = L.problemes.map((x) => x.id), S = 'https://waimia.com/services/';
export const LIGNES = Object.fromEntries(L.problemes.map((x) => [x.id, x]));
export const nu = (t) => String(t).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
export const prix = (i, cls = '') => { const [a, b] = L.tarifs[i]; return `<p class="px6${cls}"><b>${a}</b> <span>${b}</span></p>`; };
export const adresse = (x) => (x.slug ? S + x.slug : typeof x.lien === 'string' ? x.lien : x.lien[1]);
export const nom = (x) => x.nom || x.lien[0];
export const cellule = (x, avant = '') => `<li class="l6-c">${avant}<p class="l6-d">${x.dit}</p><p class="l6-n"><a href="${adresse(x)}">${nom(x)}</a>${x.sert ? ` <span class="l6-x">${x.sert}</span>` : ''}</p><p class="l6-g">${x.gain}</p>${prix(x.prix)}</li>`;
export const autres = (k) => [...LIGNES[k].services, ...(LIGNES[k].plus ? [LIGNES[k].plus] : [])];
export function compter(M) { const l = M.sections.find((s) => s.id === 'liste'), t = l.problemes.flatMap((p) => [p.premier, ...p.services]).filter((x) => x.slug), tous = new Set(t.map((x) => x.slug)), tout = l.problemes.flatMap((p) => [p.premier, ...p.services, ...(p.plus ? [p.plus] : [])]), sans = tout.filter((x) => !l.tarifs[x.prix]);
  console.log(`services : ${t.length}, distincts : ${tous.size}, sans prix : ${sans.length}`); if (t.length !== 52 || tous.size !== 52 || sans.length) { console.error('la liste doit porter 52 services distincts, chacun avec un prix'); process.exitCode = 1; } }
export const cssTexte = `
.page{--menthe:${TEINTES.conseil.jour.fond};--menthe-2:${TEINTES.conseil.jour.mi};--soleil:${TEINTES.apps.jour.h3};--ble:${TEINTES.apps.jour.loin};--miel:${TEINTES.apps.jour['sol-s']}}
.page button.btn{border:0;font-family:inherit;cursor:pointer}
.px6{line-height:1.22}.px6 b{display:block;font-weight:800;letter-spacing:-.012em;white-space:nowrap}.px6 span{display:block;font-size:16px;text-wrap:balance}
.vh6{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
