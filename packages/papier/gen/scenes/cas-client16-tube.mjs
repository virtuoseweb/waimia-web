import { TEINTES } from '../../kit-v15/teintes.mjs';
export const n = (x) => +(+x).toFixed(1);
export const svg = (vb, dans, cl = '', plus = '') => `<svg${cl ? ` class="${cl}"` : ''} viewBox="${vb}" aria-hidden="true" focusable="false"${plus}>${dans}</svg>`;
export const rect = (x, y, w, h, c, r = 0) => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ''}/>`;

export const tube = (d, l = 34, cl = '') => `<g class="cc-tu ${cl}" fill="none" stroke-linejoin="round"><path class="cc-t0" d="${d}" stroke-width="${l}"/><path class="cc-t1" d="${d}" stroke-width="${n(l * .8)}"/><path class="cc-t2" transform="translate(${n(l * .17)} ${n(-l * .17)})" d="${d}" stroke-width="${n(l * .13)}"/></g>`;
export const collier = (x, y, l = 34, sens = 'v') => { const g = l + 12, e = n(l * .36); return sens === 'v' ? rect(x - g / 2, y - e / 2, g, e, 'cc-col', 3) + rect(x + g / 2 - 8, y - e / 2, 5, e, 'cc-col2') : rect(x - e / 2, y - g / 2, e, g, 'cc-col', 3) + rect(x - e / 2, y - g / 2 + 3, e, 5, 'cc-col2'); };
export const bouche = (x, y, l = 34, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) scale(1 ${s})"><path class="cc-bo2" d="M${n(-l * 1.02)} 0H${n(l * 1.02)}Q${n(l * .62)} ${n(l * .3)} ${n(l * .56)} ${n(l * .86)}H${n(-l * .56)}Q${n(-l * .62)} ${n(l * .3)} ${n(-l * 1.02)} 0Z"/><path class="cc-bo1" d="M${n(-l * .1)} 0H${n(l * 1.02)}Q${n(l * .62)} ${n(l * .3)} ${n(l * .56)} ${n(l * .86)}H${n(l * .04)}Q${n(l * .1)} ${n(l * .3)} ${n(-l * .1)} 0Z"/>${rect(-l * 1.18, -l * .16, l * 2.36, l * .24, 'cc-bo1', 4)}${rect(-l * 1.18, l * .02, l * 2.36, l * .08, 'cc-bo2')}${rect(-l * .66, l * .8, l * 1.32, l * .24, 'cg-n', 3)}</g>`;

export const dossier = ({ papier = 1 } = {}) => `<path class="cc-j2" d="M0 16Q0 9 7 9H42L52 19H113Q120 19 120 26V90H0Z"/>${papier ? '<path class="cg-p" d="M9 14L108 8L112 60H11Z"/><path class="cc-tr" d="M22 24L74 21M22 34L94 30"/>' : ''}<path class="cc-j" d="M0 34Q0 28 6 28H114Q120 28 120 34V84Q120 92 112 92H8Q0 92 0 84Z"/><path class="cc-j3" d="M0 78H120V84Q120 92 112 92H8Q0 92 0 84Z"/>`;
export const capsule = () => `${rect(-40, -13, 80, 26, 'cc-j', 4)}${rect(-40, 5, 80, 8, 'cc-j2', 4)}<path class="cg-p" d="M-18 -8H18V7H-18Z"/><path class="cc-tr" d="M-10 -1H9"/>${rect(-48, -16, 13, 32, 'cg-n', 4)}${rect(35, -16, 13, 32, 'cg-n', 4)}`;
export const marge = (c = '') => `<span class="cc-tv ${c}" aria-hidden="true"></span>`;
export const coude = `<span class="cc-cou" aria-hidden="true">${svg('0 0 90 70', `${tube('M96 20H33Q13 20 13 40V70', 26)}${collier(66, 20, 26, 'h')}${collier(13, 58, 26)}`)}</span>`;
export const sortie = '<svg class="cc-so" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17L18 6M8.500 6H18V15.500"/></svg>';

const cadre = (c, cl, alt) => `<img class="${cl}"${c.cx ? ` style="--cx:${c.cx}${c.cz ? `;--cz:${c.cz}` : ''}"` : ''} src="${c.img}" alt="${alt}" width="${c.w}" height="${c.h}" decoding="async">`;
// alt : ce que montre la capture ; une capture reprise plus bas dans la page, en décor, reste sans texte
export const mur = ({ adr = '', url = '', dit = '', alt = '', mur: M, tel: T, cl = '' }) => { const haut = `<span class="cc-adr">${adr ? `<b style="--na:${adr.length}">${adr}</b>` : ''}${url ? sortie : ''}</span>`, vue = `<span class="cc-vue"${M?.bas ? ` style="background:linear-gradient(90deg,${M.bas})"` : ''}>${M ? cadre(M, T ? 'cc-im cc-bd' : 'cc-im cc-seul', alt) : ''}${T ? cadre(T, 'cc-im cc-bm', alt) : ''}</span>`;
  return url ? `<a class="cc-mur ${cl}" href="${url}"${dit ? ` aria-label="${dit}"` : ''}>${haut}${vue}</a>` : `<div class="cc-mur ${cl}">${haut}${vue}</div>`; };

export const cssTube = `
.page{--cc-c:${TEINTES.sites.jour.fond};--cc-c2:${TEINTES.sites.jour['sol-s']};--cc-j:${TEINTES.apps.jour.fond};--cc-j2:${TEINTES.apps.jour['sol-s']};--cu:max(.6px,min(calc(100vw/1440),calc(100svh/900)));--cv:min(var(--cu),calc((100vw - var(--marge) - min(52px,3.600vw))/1324));--dx:max(0px,calc(var(--marge) + 656*var(--cv) - 50vw));--tb:var(--b58);--tc:var(--b76);--tr:var(--papier);--co1:var(--b45);--co2:var(--b64);--d:26px;--xt:calc(var(--marge) - 45px)}
.page .sombre,.page .s-nuit{--tb:var(--b52);--tc:var(--b45);--tr:var(--b76);--co1:var(--b64);--co2:var(--b90)}
.cc-t0{stroke:var(--tb)}.cc-t1{stroke:var(--tc)}.cc-t2{stroke:var(--tr)}.cc-col{fill:var(--co1)}.cc-col2{fill:var(--co2)}
.cc-bo1{fill:var(--papier)}.cc-bo2{fill:var(--b76)}.cc-j{fill:var(--cc-j)}.cc-j2{fill:var(--cc-j2)}.cc-j3{fill:color-mix(in srgb,var(--cc-j2) 45%,var(--cc-j))}.cc-tr{fill:none;stroke:var(--b64);stroke-width:4;stroke-linecap:round}
.cc-so{flex:none;width:1.15em;height:1.15em;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:square}
.page .cc-mur{color:var(--papier)}.cc-mur{position:relative;display:flex;flex-direction:column;overflow:clip;background:var(--nuit);text-decoration:none;border:0 solid var(--nuit)}
.cc-adr{flex:none;display:flex;align-items:center;gap:.55em;height:var(--ba,44px);padding:0 16px;font-size:clamp(16px,calc(var(--ba,44px)*.45),24px);line-height:1;letter-spacing:.005em}.cc-adr b{font-weight:700}
/* une adresse longue se resserre jusqu'à 13,5 px, puis se coupe comme dans un navigateur ; elle ne prend jamais deux lignes */
.cc-adr{container-type:inline-size}.cc-adr b{min-width:0;padding-block:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25;font-size:clamp(13.5px,calc((100cqi - 1.8em)/(var(--na,20)*.54)),1em)}
a.cc-mur:is(:hover,:focus-visible) .cc-adr b{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}a.cc-mur .cc-so{transition:translate .18s}a.cc-mur:is(:hover,:focus-visible) .cc-so{translate:3px -3px}
.cc-vue{position:relative;flex:1;display:block;overflow:clip;background:var(--pale)}.cc-im{position:absolute;left:0;top:0;width:100%;height:auto;max-width:none;display:block}
.cc-cou{position:absolute;pointer-events:none;left:var(--xt);width:90px;z-index:0}.cc-cou svg{display:block;width:90px;height:70px;overflow:visible}
.cc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
/* le tube dans la marge, en HTML pour s'étirer avec le texte */
/* cc-tk : dans une partie rendue par le kit, devant l'ombre des feuilles et par-dessus le bord dentelé */
.cc-tk{z-index:1}
.cc-tv{position:absolute;pointer-events:none;left:var(--xt);top:0;bottom:0;width:var(--d);background:linear-gradient(90deg,var(--tb) 10%,var(--tc) 0 60.500%,var(--tr) 0 73.500%,var(--tc) 0 90%,var(--tb) 0)}.cc-tv::before{content:"";position:absolute;inset:0 -5px;background:repeating-linear-gradient(180deg,var(--co1) 0 11px,#0000 0 340px)}
.cc-tv{overflow-y:clip}.cc-tv::after{content:none;position:absolute;inset:0;background:linear-gradient(var(--papier) 0 0) 50% 25px/12px 24px no-repeat,linear-gradient(var(--nuit) 0 0) 0 0/100% 11px no-repeat,linear-gradient(var(--nuit) 0 0) 0 63px/100% 11px no-repeat,linear-gradient(90deg,var(--cc-j2) 0 30%,var(--cc-j) 0) 0 0/100% 74px no-repeat}.sombre .cc-tv::after,.s-nuit .cc-tv::after{background:linear-gradient(var(--papier) 0 0) 50% 25px/12px 24px no-repeat,linear-gradient(var(--b90) 0 0) 0 0/100% 11px no-repeat,linear-gradient(var(--b90) 0 0) 0 63px/100% 11px no-repeat,linear-gradient(90deg,var(--cc-j2) 0 30%,var(--cc-j) 0) 0 0/100% 74px no-repeat}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.cc-tv{view-timeline:--cct block}.cc-tv::after{content:"";animation:cc-suit linear both;animation-timeline:--cct;animation-range:cover 0% cover 100%}@keyframes cc-suit{from{transform:translateY(-44svh)}to{transform:translateY(calc(100% + 56svh))}}}}
@media (min-width:901px){.cc-bm{display:none!important}}@media (min-width:601px){.cc-bp{display:none!important}}@media (max-width:600px){.cc-bq{display:none!important}}
@media (max-width:900px){.cc-vue>.cc-seul{height:var(--cz,100%);object-fit:cover;object-position:var(--cx,0) 0}.cc-bd{display:none!important}/* le collier garde six pixels avec le texte : collé, il se lit comme un tiret */.page{--d:11px;--xt:2px}.cc-tv::before{inset:0 -1px 0 -2px;background:repeating-linear-gradient(180deg,var(--co1) 0 8px,#0000 0 260px)}.cc-tv::after,.sombre .cc-tv::after,.s-nuit .cc-tv::after{background:linear-gradient(90deg,var(--cc-j2) 0 30%,var(--cc-j) 0) 0 4px/100% 30px no-repeat,linear-gradient(var(--nuit) 0 0) 0 0/100% 38px no-repeat}}
`;
