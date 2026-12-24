import { textes } from '../../kit-v15/textes.mjs';
export const T = await textes('auteur');
export const PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48', AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';
export const n = (x) => +(+x).toFixed(1);
export const svg = (vb, corps, c = '', x = '') => `<svg${c ? ` class="${c}"` : ''} viewBox="${vb}" aria-hidden="true" focusable="false"${x}>${corps}</svg>`;
export const P = (c, d, x = '') => `<path class="fd-${c}" d="${d}"${x}/>`;
export const G = (x, y, corps, t = '') => `<g transform="translate(${n(x)} ${n(y)})${t ? ` ${t}` : ''}">${corps}</g>`;
export const IMG = { amploi: ['/_blob/local-amploi-net', 'Premier écran du site Amploi.'], createca: ['/_blob/local-createca', 'Page d’accueil de Createca, centre d’art-thérapie à Bordeaux.'], carnets: ['/_blob/local-carnets-page', 'Page d’accueil des Carnets de Montpellier.'], num: ['/_blob/local-francenum', 'Activateur France Num'] };
const lie = (t) => t.replace(/(^|[ (]|&nbsp;)(de|du|des|et|à|le|la|les|un|une|en|ne|je|où|au|sur|si|que|qui|ce|mon|ma|mes|se) (?=\S)/gi, '$1$2&nbsp;');
export const insec = (t) => lie(lie(t));
export const soude = (t, ...groupes) => groupes.reduce((s, g) => { if (!s.includes(g)) throw new Error(`groupe absent : ${g} dans ${s}`); return s.replace(g, g.replace(/ /g, '&nbsp;')); }, t);
export const vis = (x, y, a = 40, r = 5) => G(x, y, `<circle class="fd-vi" r="${r}"/><path class="fd-vf" d="M${-r * .6} 0H${r * .6}"/>`, `rotate(${a})`);
export const cssObjets = `
.page{--fd-w1:color-mix(in oklab,color-mix(in oklab,var(--m-apps) 54%,var(--s-apps)) 74%,var(--papier));--fd-w2:color-mix(in oklab,color-mix(in oklab,var(--m-apps) 48%,var(--s-apps)) 90%,var(--papier));--fd-w3:color-mix(in oklab,var(--m-apps) 26%,var(--s-apps));--fd-w4:color-mix(in oklab,var(--s-apps) 74%,var(--nuit))}
.fd-w1{fill:var(--fd-w1)}.fd-w2{fill:var(--fd-w2)}.fd-w3{fill:var(--fd-w3)}.fd-w4{fill:var(--fd-w4)}
.fd-n{fill:var(--nuit)}.fd-av{fill:var(--avant)}.fd-so{fill:var(--sol)}.fd-pa{fill:var(--papier)}.fd-lu{fill:var(--lum)}.fd-co{fill:var(--detail,var(--lum))}.fd-ch{fill:var(--champ)}.fd-c1{fill:var(--c1)}.fd-c3{fill:var(--c3)}.fd-n2{fill:var(--n2)}
.fd-b45{fill:var(--b45)}.fd-b52{fill:var(--b52)}.fd-b64{fill:var(--b64)}.fd-b76{fill:var(--b76)}.fd-b90{fill:var(--b90)}
.fd-ag{fill:var(--m-agents)}.fd-sag{fill:var(--s-agents)}.fd-ap{fill:var(--m-apps)}.fd-sap{fill:var(--s-apps)}.fd-cn{fill:var(--m-conseil)}.fd-scn{fill:var(--s-conseil)}
.fd-t{fill:none;stroke:var(--nuit);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.fd-tp{fill:none;stroke:var(--papier);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.fd-vi{fill:var(--b76)}.fd-vf{fill:none;stroke:var(--nuit);stroke-width:1.600}
`;
