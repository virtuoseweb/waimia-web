import { teinte } from '../../kit-v15/teintes.mjs';
import { T, LIGNES, n, lie } from './audit16-reseau.mjs'; import { saisie, facture, appelle, stock, montre, tient, EQUIPE } from './audit16-gens.mjs';
const CLES = T.preparer.choix.map((c, i) => (i ? LIGNES.find((l) => l.i === i)?.k || `x${i}` : 'tt'));
const G = (x, h, y = 0) => `<g transform="translate(${x} ${y})">${h}</g>`;
const bouge = (j, h, c = '') => `<g class="ag-bg ${c}" style="--j:${j}">${h}</g>`;
const punaise = (x, y, l, h, dedans, teint = 'pa') => `<g transform="translate(${x} ${y})"><path class="ag-${teint}" d="M0 0H${l}V${h}H0Z"/>${dedans}</g>`;
const tableau = (x0, x1, y0, y1) => `<path class="ag-m1" d="M${x0 + 14} ${y0}h7V0h-7ZM${x1 - 21} ${y0}h7V0h-7Z"/><path class="ag-m2" d="M${x0} ${y0}H${x1}V${y1}H${x0}Z"/>`;
const barres = (l, h, v) => v.map((q, i) => { const w = n((l - 12) / v.length); return `<path class="ag-bg ag-bh ${i === v.length - 1 ? 'ag-b2' : 'ag-b3'}" style="--j:${i + 1}" d="M${n(6 + i * w)} ${h - 7}v${n(-q * (h - 16))}h${n(w - 4)}V${h - 7}Z"/>`; }).join('');
const QUAIS = {
  tt: () => EQUIPE.map((d, i) => bouge(i, G([-168, -90, -8, 86, 168][i], d()), 'ag-bh')).join(''),
  cp: () => `${G(-2, saisie())}${G(128, facture(-1))}`,
  co: () => `${tableau(-2, 188, -214, -92)}${[...Array(8)].map((_, i) => punaise(10 + (i % 4) * 43.500, -204 + Math.floor(i / 4) * 54, 38, 48, `<path class="ag-tr" d="M7 11H31M7 19H31"/>${[0, 2, 5].includes(i) ? bouge(i, '<path class="ag-ok" d="M10 34L17 41L30 26"/>') : '<path class="ag-tr" d="M7 27H22"/>'}`, [0, 2, 5].includes(i) ? 'pa' : 'gr')).join('')}${G(-78, appelle())}`,
  sc: () => `<path class="ag-m1" d="M-196 -212H-42V-206H-196Z"/>${[0, 1, 2].map((i) => bouge(i * 2, `<path class="ag-m1" d="M${-172 + i * 50} -208h4v12h-4Z"/>${punaise(-191 + i * 50, -198, 42, 58, '<path class="ag-qm" d="M12 20Q12 10 21 10T30 20Q30 27 21 30V37M21 45V46"/>')}`)).join('')}${G(12, stock())}`,
  di: () => `${tableau(-196, 14, -216, -112)}${[[.42, .6, .5, .8], [.42, .6, .62, .56], [.5, .48, .7, .98]].map((v, i) => punaise(-186 + i * 65, -206, 60, 84, barres(60, 84, v))).join('')}${G(56, montre())}${G(150, tient())}`,
};
export const preparer = () => { const P = T.preparer, C = P.choix;
  return `<section class="ag-pre" id="preparer" aria-labelledby="t-preparer" style="${teinte('conseil', 'jour')}"><div class="ag-pt"><h2 class="titre" id="t-preparer">${lie(P.h2, 'deux ou trois')}</h2><p>${P.intro}</p></div>
<div class="ag-pg"><fieldset class="ag-ch"><legend>${P.invitation}</legend><div class="ag-pls">${C.map((c, i) => `<label class="ag-plq ag-plq-${CLES[i]}"${i ? ` style="--c:${LIGNES.find((l) => l.i === i)?.c || 'var(--encre)'}"` : ''}><input type="radio" name="ag-service" id="ag-r-${CLES[i]}"${i === 1 ? ' checked' : ''}><span>${c.service}</span></label>`).join('')}</div></fieldset>
<div class="ag-fen"><span class="ag-jet"></span><span class="ag-abat" aria-hidden="true"></span><div class="ag-arr" aria-hidden="true" data-visuel><div class="ag-file">${C.map((c, i) => `<div class="ag-station ag-station-${CLES[i]}" style="--c:${LIGNES.find((l) => l.i === i)?.c || 'var(--encre)'}"><svg viewBox="-205 -252 410 256" focusable="false">${QUAIS[CLES[i]]?.() || ''}</svg><span class="ag-qb" data-n="${c.service}"></span></div>`).join('')}</div></div>
<div class="ag-fi" aria-live="polite">${[['demande', 0], ['apporte', 1]].map(([k, j]) => `<div><h3>${P.libelles[j]}</h3>${C.map((c, i) => `<p class="ag-r ag-r-${CLES[i]}">${c[k]}${j ? `<a href="${c.lien[1]}">${c.lien[0]}</a>` : ''}</p>`).join('')}</div>`).join('')}</div></div></div></section>`; };
const choisi = (k, r = '') => `.ag-pre:has(#ag-r-${k}:checked) ${r}`;
export const cssAvant = `
.page .ag-pre{--ag-om:var(--s-conseil);--k:clamp(1.1px,.1125vw,1.75px);--cx:calc((100vw - 2*var(--marge) - 450px)/2);--ec:800;--lx:152;position:relative;background:var(--fond);color:var(--encre);padding:clamp(60px,9vh,96px) var(--marge)}
.ag-pt{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:16px clamp(36px,6vw,96px);align-items:end}.page .ag-pt h2{font-size:clamp(34px,3.9vw,56px);line-height:1.02;text-wrap:balance}.ag-pt p{font-size:20px;line-height:1.45;color:var(--encre-2);text-wrap:pretty}
.ag-pg{position:relative;margin-top:clamp(28px,4.6vh,44px)}.ag-ch{border:0;margin:0;padding:0;min-width:0}.ag-ch legend{padding:0;font-weight:700;font-size:20px;margin-bottom:14px}
.ag-pls{display:flex;flex-wrap:wrap;gap:0 6px;position:relative;z-index:2}
.ag-plq{position:relative;cursor:pointer}.ag-plq input{position:absolute;z-index:1;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.ag-plq span{display:flex;align-items:center;gap:11px;min-height:58px;padding:0 24px 0 18px;background:var(--c,var(--encre));color:var(--papier);font-weight:700;font-size:18px;line-height:1.15;transition:translate .2s,background-color .2s}
.ag-plq span::before{content:"";flex:none;width:20px;height:20px;border:5px solid var(--encre);border-radius:50%;background:var(--papier);box-shadow:0 0 0 2px var(--papier);transition:background-color .2s}
.ag-plq input:checked+span{background:var(--papier);color:var(--encre);box-shadow:inset 0 7px 0 0 var(--c,var(--encre))}.ag-plq input:checked+span::before{background:var(--lum)}
.ag-plq:hover input:not(:checked)+span{translate:0 -5px}.ag-plq:hover input:not(:checked)+span::before{background:var(--lum)}.ag-plq input:focus-visible+span{outline:3px solid var(--encre);outline-offset:3px;z-index:3}
/* le quai : le sol est la ligne du plan, vue de côté, son nom écrit dedans */
.ag-fen{position:relative;height:calc(346*var(--k));min-height:470px;overflow:hidden;overflow:clip;background:color-mix(in oklab,var(--s-conseil) 40%,var(--h3));box-shadow:-10px 12px 0 0 color-mix(in oklab,var(--s-conseil) 34%,transparent)}
.ag-jet{position:absolute;inset:0;background:var(--h3);clip-path:polygon(calc(var(--cx) + (var(--lx) - 56)*var(--k)) 0,calc(var(--cx) + (var(--lx) + 56)*var(--k)) 0,calc(var(--cx) + 236*var(--k)) 100%,calc(var(--cx) - 262*var(--k)) 100%)}
.ag-abat{position:absolute;left:calc(var(--cx) + (var(--lx) - 70)*var(--k));top:0;width:calc(140*var(--k));height:calc(26*var(--k));background:var(--encre);clip-path:polygon(18% 0,82% 0,100% 74%,100% 100%,0 100%,0 74%)}.ag-abat::after{content:"";position:absolute;inset:74% 0 0;background:var(--lum)}
.ag-arr{position:absolute;inset:0}.ag-file{position:absolute;left:calc(var(--cx) - var(--ec)*.5*var(--k));top:0;bottom:0;display:flex;transform:translateX(calc(var(--i,1)*-1*var(--ec)*var(--k)))}
.ag-file::before,.ag-file::after{content:"";position:absolute;right:100%;bottom:calc(14*var(--k));width:100vw;height:calc(58*var(--k));background:var(--encre);box-shadow:0 calc(14*var(--k)) 0 0 color-mix(in oklab,var(--s-conseil) 78%,var(--h3))}.ag-file::after{right:auto;left:100%;background:var(--s-agents)}
.ag-station{position:relative;flex:none;width:calc(var(--ec)*var(--k))}.ag-station svg{position:absolute;left:50%;translate:-50% 0;bottom:calc(68*var(--k));width:calc(410*var(--k));height:calc(256*var(--k));overflow:visible;filter:drop-shadow(calc(-9*var(--k)) calc(5*var(--k)) 0 color-mix(in oklab,var(--s-conseil) 34%,var(--h3)))}
.ag-qb{position:absolute;left:0;right:0;bottom:calc(14*var(--k));height:calc(58*var(--k));background:var(--c);box-shadow:0 calc(14*var(--k)) 0 0 color-mix(in oklab,var(--s-conseil) 78%,var(--h3));color:var(--papier);font-family:var(--titre);font-weight:700;font-size:calc(29*var(--k));line-height:calc(56*var(--k));white-space:nowrap}
.ag-qb::after{content:attr(data-n);position:absolute;left:calc(50% - 190*var(--k))}.ag-qb::before{content:"";position:absolute;left:0;top:calc(-5*var(--k));bottom:calc(-5*var(--k));width:calc(5*var(--k));background:var(--encre)}
.ag-gr{fill:color-mix(in oklab,var(--s-conseil) 30%,var(--h3))}.ag-qm{fill:none;stroke:var(--s-apps);stroke-width:6.500;stroke-linecap:round;stroke-linejoin:round}.ag-b3{fill:var(--b58)}
/* le panneau de la station, sur ses deux pieds */
.ag-fi{position:absolute;right:46px;bottom:calc(72*var(--k) + 40px);z-index:2;width:404px;display:grid;gap:14px;background:var(--papier);border:3px solid var(--encre);padding:20px 24px 8px}.ag-fi::before,.ag-fi::after{content:"";position:absolute;top:100%;height:43px;width:11px;background:var(--encre);left:46px}.ag-fi::after{left:auto;right:46px}
.page .ag-fi h3{font-family:var(--titre);font-weight:var(--gr);font-size:24px;line-height:1.15}.page .ag-fi p{display:none;margin-top:5px;font-size:18px;line-height:1.42;color:var(--encre-2);text-wrap:pretty}.ag-fi a{display:flex;align-items:center;min-height:48px;margin-top:2px;font-weight:700;color:var(--lien);text-underline-offset:5px;text-decoration-thickness:2px}.ag-fi a:hover{text-decoration-thickness:4px}
${CLES.map((k) => choisi(k, `.ag-r-${k}`)).join(',')}{display:block}
${CLES.map((k, i) => `${choisi(k)}{--i:${i}}`).join('')}
@media (prefers-reduced-motion:no-preference){.ag-file{transition:transform .8s cubic-bezier(.45,.05,.2,1)}
.ag-bg{transform-box:fill-box;transform-origin:50% 60%}.ag-bh{transform-origin:50% 100%}${CLES.map((k) => choisi(k, `.ag-station-${k} .ag-bg`)).join(',')}{animation:ag-pousse .42s cubic-bezier(.3,1.500,.5,1) calc(.46s + var(--j)*.07s) both}@keyframes ag-pousse{from{transform:scale(0)}}${CLES.map((k) => choisi(k, `.ag-station-${k} .ag-bh`)).join(',')}{animation-name:ag-leve2}@keyframes ag-leve2{from{transform:scaleY(0)}}
.ag-fi .ag-r{animation:ag-arrive .5s cubic-bezier(.2,.7,.2,1) .18s both}@keyframes ag-arrive{from{opacity:0;translate:44px 0}}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.ag-fen{view-timeline:--ag-fe block}.ag-arr{animation:ag-entre linear both;animation-timeline:--ag-fe;animation-range:entry 0% cover 42%}@keyframes ag-entre{from{transform:translateX(46%)}60%{transform:translateX(9%)}to{transform:none}}}}
@media (min-width:901px) and (max-width:1240px){.page .ag-pre{--cx:calc((100vw - 2*var(--marge) - 400px)/2)}.ag-fi{width:372px;right:22px;padding-inline:20px}.ag-pls{flex-wrap:nowrap}.ag-plq{flex:1 1 auto}.ag-plq span{padding:0 12px;gap:8px;font-size:16px;white-space:nowrap}}
@media (min-width:901px) and (max-width:1000px){.ag-plq-tt{flex:0 1 150px}.ag-plq-tt span{white-space:normal}}
@media (max-width:900px){
.page .ag-pre{--k:calc(min(100vw,560px)/412);--cx:50vw;--ec:620;--lx:88;padding-block:40px 30px}.ag-pt{grid-template-columns:minmax(0,1fr);gap:10px}.page .ag-pt h2{font-size:clamp(31px,8.4vw,50px)}.ag-pt p{font-size:18px}.ag-pg{margin-top:18px}.ag-ch legend{font-size:18px;margin-bottom:8px}
.ag-pls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.ag-plq:first-child{grid-column:1/3}.ag-plq span{min-height:50px;padding:0 8px 0 12px;font-size:17px;gap:9px;white-space:nowrap}
.ag-fen{height:auto;min-height:0;margin-inline:calc(var(--marge)*-1);box-shadow:none;background:none;overflow-y:visible;overflow-x:clip}.ag-jet,.ag-arr{inset:0 0 auto;height:calc(296*var(--k))}.ag-fen::before{content:"";position:absolute;inset:0 0 auto;height:calc(296*var(--k));background:color-mix(in oklab,var(--s-conseil) 40%,var(--h3))}
.ag-qb,.ag-file::before,.ag-file::after{bottom:0;box-shadow:none}.ag-station svg{bottom:calc(54*var(--k))}
.ag-fi{position:relative;right:auto;bottom:auto;width:auto;margin:0 var(--marge);padding:calc(296*var(--k) + 14px) 0 0;background:none;border:0;gap:12px}.ag-fi::before,.ag-fi::after{display:none}.page .ag-fi h3{font-size:23px}
}
@media (max-width:380px){.ag-plq span{padding:0 2px 0 8px;font-size:16px;gap:7px}.ag-plq span::before{scale:.86;margin:0 -2px}}
`;
