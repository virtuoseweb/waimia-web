import { T, svg, P, G, IMG, insec, soude, n } from './auteur15-objets.mjs';
import { figure } from './auteur15-gens.mjs';
const S = T.theatre, E = S.exemple;
const MARQUES = [`${P('gr', 'M10 62H70M22 62A18 18 0 0 1 58 62M40 34V22M20 42l-8 -9M60 42l8 -9')}`, `${P('gr', 'M12 14V66M12 66H70M26 66V28M26 28H34M52 66V48M52 48H60')}`, `${P('gr', 'M14 66H66M22 56H58V48H46C46 38 52 34 52 24A12 12 0 0 0 28 24C28 34 34 38 34 48H22Z')}`];
const eteintes = (i) => `<svg class="fd-app fd-ete" aria-hidden="true" focusable="false"><defs><pattern id="fd-e${i}" width="22" height="10" patternUnits="userSpaceOnUse"><circle cx="11" cy="5" r="2.6"/></pattern></defs><rect width="100%" height="10" fill="url(#fd-e${i})"/><rect y="100%" width="100%" height="10" transform="translate(0 -10)" fill="url(#fd-e${i})"/></svg>`;
const duel = `<div class="fd-duel"><p class="fd-tg">${S.colonnes[0]}</p><p class="fd-td">${S.colonnes[1]}</p>${S.paires.map(([a, b], i) => `<div class="fd-pr"><p class="fd-ens" data-t="${S.colonnes[0]}">${eteintes(i)}<span>${insec(a)}</span></p><p class="fd-pla" data-t="${S.colonnes[1]}"><span>${insec(b)}</span>${svg('0 0 80 80', MARQUES[i], 'fd-marque')}</p></div>`).join('')}</div>`;

const metre = (L, H, ep, taille, N = 12) => { const seg = (i) => { const pair = i % 2, tic = Array.from({ length: 9 }, (_, k) => `M${n(-L * (k + 1) / 10)} ${-ep / 2}v${n(ep * (k === 4 ? .46 : .28))}`).join('');
  const corps = `<rect class="fd-ap" x="${-L - ep * .3}" y="${-ep / 2}" width="${L + ep * .6}" height="${ep}" rx="${n(ep * .3)}"/><path class="fd-tic" d="${tic}"/><text class="fd-chi${i ? '' : ' fd-un'}"${i ? '' : ` style="transform-origin:${n(-L / 2)}px 0"`} x="${n(-L / 2)}" y="${n(ep * (i ? .38 : .26))}" text-anchor="middle" font-size="${taille}">${i + 1}</text><circle class="fd-b64" r="${n(ep * .16)}"/>`;
  return i >= N ? '' : `<g${i ? ` transform="translate(${-L} 0)"` : ''}><g class="fd-pli p${i ? (pair ? 'a' : 'b') : '0'}">${seg(i + 1)}${corps}</g></g>`; }; return seg(0); };
const mesure = (g) => { const { W, H, L, ep, x, y, e, t } = g, yb = y + ep * .5; return `<svg class="fd-met ${g.k}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${P('b45', `M${n(x - 12 * L)} ${n(y - ep / 2)}h${n(12 * L)}v${ep}h${n(-12 * L)}Z`, ' style="opacity:.34"')}<path class="fd-ptl" d="${Array.from({ length: 13 }, (_, i) => `M${n(x - i * L)} ${n(y - ep / 2)}v${ep}`).join('')}"/>
${figure({ qui: 'simon', x: x + 62 * e, y: yb + 136 * e, e, s: -1, air: 'lit', b: [-4, -140], p: 5, pa: [26, 0], pr: [-22, 0], ma: [59, -146], mr: [40, -150], ga1: 'poing', gr1: 'poing' })}
<g transform="translate(${x} ${y})">${metre(L, H, ep, t)}</g>${P('w1', `M-40 ${n(yb)}H${W + 40}v${n(13 * e)}H-40Z`)}${P('w3', `M-40 ${n(yb + 10 * e)}H${W + 40}v${n(4 * e)}H-40Z`)}<path class="fd-sous" d="M-40 ${n(yb + 14 * e)}H${W + 40}V${H + 4}H-40Z"/></svg>`; };
export const suite = () => `<div class="fd-apres"><p class="fd-def">${insec(S.texte[0])}</p>${duel}
<div class="fd-ex" id="fd-amploi"><img class="fd-exi" src="${IMG.amploi[0]}" alt="${IMG.amploi[1]}" width="1440" height="900" sizes="(max-width: 900px) 91vw, (max-width: 1440px) 46vw, 663px" loading="lazy"><div class="fd-ext"><h3>${soude(insec(E.h3), 'l’agent publie', 'l’équipe choisit')}</h3><p>${E.p}</p></div>
<div class="fd-exm">${mesure({ k: 'd', W: 1312, H: 262, L: 92, ep: 30, x: 1150, y: 212, e: 1.06, t: 20 })}${mesure({ k: 'm', W: 350, H: 206, L: 21.5, ep: 17, x: 276, y: 168, e: .74, t: 12.5 })}</div></div>
<p class="fd-sui">${S.suite}</p></div>`;
export const cssSuite = `
.fd-apres{position:relative;z-index:1;background:var(--nuit);padding:clamp(56px,9vh,104px) var(--marge) clamp(64px,11vh,120px)}
.fd-def{font-size:clamp(24px,2.780vw,40px)!important;line-height:1.24!important;letter-spacing:-.02em;font-weight:600;color:var(--sur-champ)!important;max-width:25em!important;text-wrap:balance}
.fd-duel{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);gap:clamp(24px,3.400vh,34px) clamp(36px,5vw,76px);margin-top:clamp(44px,7vh,72px)}
.fd-tg,.fd-td{font-weight:800;font-size:clamp(19px,1.530vw,22px)!important;line-height:1.2!important}.fd-tg{color:var(--b76)!important}.fd-td{color:var(--lum)!important}
.fd-pr{display:grid;grid-column:1/-1;grid-template-columns:subgrid;align-items:center}
.fd-ens{position:relative;margin:0;max-width:none!important;padding:28px 26px 28px 30px;background:var(--papier);border:9px solid var(--champ);color:var(--encre)!important;font-weight:700;font-size:clamp(20px,1.670vw,24px)!important;line-height:1.22!important;letter-spacing:-.015em;box-shadow:-8px 8px 0 var(--avant)}
.fd-ens>span{position:relative;display:block;text-wrap:balance}.fd-ete{inset:-9px!important;width:calc(100% + 18px)!important;height:calc(100% + 18px)!important}.fd-ete circle{fill:var(--b45)}
.fd-ens{--q:3.200deg;transform-origin:14px 14px;transform:rotate(var(--q))}.fd-pr:nth-of-type(2) .fd-ens{--q:-2.600deg;transform-origin:calc(100% - 14px) 14px}.fd-pr:nth-of-type(3) .fd-ens{--q:4.200deg}
.fd-pla{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 76px;gap:20px;align-items:center;margin:0;max-width:none!important;min-height:112px;padding:18px 40px 18px 44px;background:var(--fd-w1);border-bottom:9px solid var(--fd-w3);color:var(--encre)!important;font-weight:700;font-size:clamp(20px,1.670vw,24px)!important;line-height:1.26!important;letter-spacing:-.015em}
.fd-pla::before,.fd-pla::after{content:"";position:absolute;top:50%;width:11px;height:11px;margin-top:-6px;border-radius:50%;background:var(--fd-w4)}.fd-pla::before{left:16px}.fd-pla::after{right:14px}
.fd-marque{width:76px;height:auto}.fd-gr{fill:none;stroke:var(--fd-w4);stroke-width:4.600;stroke-linecap:round;stroke-linejoin:round}
.fd-ex{scroll-margin-top:96px;display:grid;grid-template-columns:minmax(0,1.150fr) minmax(0,1fr);column-gap:clamp(36px,5vw,76px);align-items:center;margin-top:clamp(72px,12vh,124px)}
.fd-exi{width:100%;height:auto;aspect-ratio:1.680;object-fit:cover;object-position:0 0;border:10px solid var(--fd-w1);border-bottom-width:14px;box-shadow:-10px 10px 0 var(--avant)}
.fd-ext h3{font-size:clamp(27px,2.780vw,40px)!important;line-height:1.08;letter-spacing:-.03em;text-wrap:balance}.fd-ext p{margin-top:18px;font-size:clamp(18px,1.390vw,20px);line-height:1.55;color:var(--sur-champ)}
.fd-exm{grid-column:1/-1;margin-top:clamp(0px,1vh,12px)}.fd-met{display:block;width:100%;height:auto;overflow:hidden}.fd-met.m{display:none}.fd-ptl{fill:none;stroke:var(--b52);stroke-width:2}.fd-tic{fill:none;stroke:var(--nuit);stroke-width:1.700}.fd-chi{font-weight:800;fill:var(--nuit)}.fd-sous{fill:var(--nuit)}
.fd-un{transform:rotate(-87deg) scale(1.5)}.fd-pli{transform-origin:0 0}.fd-pli.p0{transform:rotate(87deg)}.fd-pli.pa{transform:rotate(-174deg)}.fd-pli.pb{transform:rotate(174deg)}
.fd-sui{margin-top:26px!important;font-size:clamp(18px,1.390vw,20px)!important}
@media (max-width:900px){
.fd-duel{grid-template-columns:minmax(0,1fr);gap:0}.fd-tg,.fd-td{display:none}.fd-apres{padding-top:44px;padding-bottom:26px}.fd-sui{margin-top:18px!important}.fd-duel{margin-top:34px}.fd-pr{grid-template-columns:minmax(0,1fr);margin-top:26px}.fd-pr:first-of-type{margin-top:0}
.fd-ens::before,.fd-pla>span::before{content:attr(data-t);display:block;font-size:16px;font-weight:700;letter-spacing:0;margin-bottom:4px}.fd-ens{padding:14px 16px 16px 18px;width:calc(100% - 26px)}.fd-ens::before{position:relative;color:var(--b45)}.fd-pla{margin-top:20px;min-height:0;grid-template-columns:minmax(0,1fr) 54px;gap:12px;padding:13px 32px 13px 34px}.fd-marque{width:54px}
.fd-ex{grid-template-columns:minmax(0,1fr);row-gap:20px;margin-top:40px}.fd-ext p{margin-top:12px;font-size:17px}.fd-exm{margin-top:-24px}.fd-exi{border-width:7px}
}
@media (max-width:640px){.fd-met.m{display:block}.fd-met.d{display:none}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.fd-ens{animation:fd-lache linear both;animation-timeline:view();animation-range:cover 26% cover 48%}@keyframes fd-lache{0%{transform:none}14%{transform:rotate(calc(var(--q)*.12))}52%{transform:rotate(calc(var(--q)*1.700))}72%{transform:rotate(calc(var(--q)*.700))}88%{transform:rotate(calc(var(--q)*1.180))}100%{transform:rotate(var(--q))}}
.fd-exm{view-timeline:--fd-metre block}.fd-pli{animation:linear both;animation-timeline:--fd-metre;animation-range:cover 24% cover 62%}.fd-un{animation:fd-un linear both;animation-timeline:--fd-metre;animation-range:cover 24% cover 62%}@keyframes fd-un{0%{transform:rotate(-1deg)}100%{transform:rotate(-87deg) scale(1.5)}}.fd-pli.p0{animation-name:fd-pli0}.fd-pli.pa{animation-name:fd-plia}.fd-pli.pb{animation-name:fd-plib}
@keyframes fd-pli0{0%{transform:rotate(1deg)}100%{transform:rotate(87deg)}}@keyframes fd-plia{0%{transform:rotate(-2deg)}100%{transform:rotate(-174deg)}}@keyframes fd-plib{0%{transform:rotate(2deg)}100%{transform:rotate(174deg)}}
}}
`;
