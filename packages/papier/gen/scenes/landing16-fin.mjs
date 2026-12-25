import { riche } from '../../kit-v15/textes.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs';
import { n, chaussetteSvg, soude } from './landing16-meuble.mjs'; import { elle, POSES } from './landing16-elle.mjs';
const svg = (c, l, h, d, k = '') => `<svg class="${c}" viewBox="0 0 ${l} ${h}" width="${l}" height="${h}" aria-hidden="true" focusable="false"${k}>${d}</svg>`;

const TOITS = 'M0 352V286H22V266H36V286H70V296L106 272L142 296V304H170V276H186V262H200V276H238V304L262 292H306L330 304V312H350V282H398V266H410V282H444V300L484 276L522 298V352Z';
const LOIN = 'M0 352V250H40V236H54V250H88L122 226L156 250V270H200V244H214V230H228V244H252V282H318V262L352 240L386 262H424V228H438V214H452V228H484V252H522V352Z';
const FEN = 'M44 302h9v11h-9zM100 306h9v11h-9zM212 290h9v11h-9zM212 310h9v11h-9zM276 304h9v11h-9zM372 296h9v11h-9zM372 316h9v11h-9zM478 302h9v11h-9z';
const vue = (x, y, l, h, q) => { const e = l / 522, b = y + h, d = x + l, Y = (v) => n(b - v * e), Y3 = n(y + h * .3); return `<path class="sa-c" d="M${x - 14} ${y - 14}H${d + 14}V${b + 14}H${x - 14}Z"/><defs><clipPath id="lt-vu-${q}"><path d="M${x} ${y}H${d}V${b}H${x}Z"/></clipPath></defs><g clip-path="url(#lt-vu-${q})"><path class="sa-ciel" d="M${x} ${y}H${d}V${b}H${x}Z"/><path class="sa-au1" d="M${x} ${Y(262)}L${d} ${Y(286)}V${b + 160}H${x}Z"/><path class="sa-au2" d="M${x} ${Y(196)}L${d} ${Y(212)}V${b + 160}H${x}Z"/><circle class="sa-so" cx="${n(x + l * .6)}" cy="${Y(116)}" r="${n(62 * e)}"/><g transform="translate(${x} ${n(b - 352 * e)}) scale(${n(e * 1000) / 1000})"><path class="sa-to2" d="${LOIN}"/><path class="sa-to" d="${TOITS}"/><path class="sa-li" d="${FEN}"/></g></g><path class="sa-c" d="M${n(x + l / 3 - 5)} ${y}h10V${b}h-10zM${n(x + l * 2 / 3 - 5)} ${y}h10V${b}h-10zM${x} ${Y3}H${d}v10H${x}ZM${x - 2} ${y - 2}H${d + 2}V${b + 2}H${x - 2}ZM${x + 1} ${y + 1}V${b - 1}H${d - 1}V${y + 1}Z"/>`; };
const tiroir = (mot, x, y, l, h, i) => { const m = (h - 34) / 2; return `<g class="sa-t" style="--i:${i}"><path class="sa-om" d="M${x - 5} ${y + 7}h${l}v${h}h-${l}z"/><path class="sa-f" d="M${x} ${y}h${l}v${h}h-${l}z"/><path class="sa-fi" d="M${x + 7} ${y + 7}h${l - 14}v${h - 14}h-${l - 14}z"/><path class="sa-om" d="M${x + 18} ${n(y + m + 5)}h118v32h-118z"/><path class="sa-e" d="M${x + 23} ${n(y + m)}h118v34h-118z"/><path class="sa-e2" d="M${x + 27} ${n(y + m + 4)}h110v26h-110z"/>${mot ? `<text class="sa-x"${mot.length > 11 ? ' style="font-size:15.5px"' : ''} x="${x + 82}" y="${n(y + m + 23)}" text-anchor="middle">${mot}</text>` : `<path class="sa-g" d="M${x + 40} ${n(y + m + 18)}c10 -8 16 6 26 0s14 -4 22 1s14 -5 26 -1"/>`}<path class="sa-om" d="M${x + l - 96} ${n(y + h / 2 - 3)}h60v5c-2 11 -14 16 -30 16s-28 -5 -30 -16z"/><path class="sa-p" d="M${x + l - 91} ${n(y + h / 2 - 9)}h60v5c-2 11 -14 16 -30 16s-28 -5 -30 -16z"/><path class="sa-e2" d="M${x + l - 91} ${n(y + h / 2 - 9)}h60v5h-60z"/></g>`; };
const TASSE = '<g transform="translate(27 -64)"><path class="sa-an" d="M15 4h4a5 5 0 0 1 0 10h-4"/><path class="sa-mu" d="M0 0H16V15a5 5 0 0 1 -5 5h-6a5 5 0 0 1 -5 -5Z"/></g>';
const assise = (x, y, e = 1) => `<g class="sa-elle">${elle({ x, y, e, ...POSES.repos, devant: TASSE })}</g>`;
const eteinte = (x, y) => `<g transform="translate(${x} ${y})"><path class="la-b" d="M0 0L-26 -112L48 -164"/><path class="la-o" d="M-24 0H26V-9H-24Z"/><path class="la-n" d="M-22 -4H24V-13H-22Z"/><circle class="la-n" cx="-26" cy="-112" r="9"/><g transform="translate(48 -164) rotate(-9) scale(.8)"><path class="lt-jet sa-jet" d="M-58 68H58L146 174L-96 212Z"/><path class="la-a" d="M-26 -10H26L58 62H-58Z"/><path class="la-c" d="M-26 -10H-6L-20 62H-58Z"/><path class="la-n" d="M-58 62H58V70H-58ZM-13 -24H13V-10H-13Z"/></g></g>`;
export const salle = (mots) => { const x = 70, l = 430, y0 = 404, p = 49;
  return `${svg('lt-sa-s', 640, 800, `<g class="sa-fen">${vue(100, 34, 490, 352, 'g')}<path class="sa-pl" d="M74 400H616V416H74Z"/></g>${chat({ x: 560, y: 400, e: 1.05, sens: -1 })}
<path class="sa-sol" d="M-900 768H2400V1700H-900Z"/><path class="sa-pl" d="M-900 768H2400V773H-900Z"/>
<path class="sa-om" d="M${x - 24} ${y0 + 14}H${x + l - 14}V773H${x - 24}Z"/><path class="sa-m" d="M${x} ${y0}H${x + l}V${y0 + 7 * p + 14}H${x}ZM${x + 18} ${y0 + 7 * p}h34v32h-34zM${x + l - 52} ${y0 + 7 * p}h34v32h-34z"/>
${Array.from({ length: 7 }, (_, i) => tiroir(mots[i] || '', x + 10, y0 + 10 + i * p, l - 20, p - 8, i)).join('')}<g class="sa-ch" transform="translate(${x + 236} ${y0 + 7 * p - 1}) scale(.66)">${chaussetteSvg}</g>
<path class="sa-ta" d="M${x - 16} ${y0 - 18}H${x + l + 16}V${y0}H${x - 16}Z"/><path class="sa-ta2" d="M${x - 16} ${y0 - 5}H${x + l + 16}V${y0}H${x - 16}Z"/>${eteinte(150, y0 - 18)}${assise(318, y0 - 18, 1.24)}`, ' preserveAspectRatio="xMinYMax meet"')}
${svg('lt-sa-h', 390, 330, `<path class="sa-mur" d="M0 0H390V330H0Z"/>${vue(30, 22, 330, 182, 'p')}${chat({ x: 318, y: 206, e: .92, sens: -1 })}<path class="sa-m" d="M0 214H390V330H0Z"/>${[0, 1].map((i) => tiroir(mots[i] || '', 10, 230 + i * 52, 370, 43, i)).join('')}<path class="sa-ta" d="M0 206H390V222H0Z"/><path class="sa-ta2" d="M0 218H390V222H0Z"/>${assise(150, 206)}`)}`; };
export const finSemaine = (mots) => svg('lt-sa-b', 390, 156, `<path class="sa-sol" d="M0 120H390V156H0Z"/><path class="sa-m" d="M0 0H390V114H0ZM24 108h36v24h-36zM330 108h36v24h-36z"/>${[5, 6].map((k, i) => tiroir(mots[k] || '', 10, 6 + i * 52, 370, 43, i)).join('')}<g class="sa-ch" transform="translate(214 98) scale(.6)">${chaussetteSvg}</g>`);

export const reponses = (R) => (R?.length ? `<dl class="lt-fr">${R.map(([q, r]) => `<div><dt>${soude(riche(q))}</dt><dd>${riche(r)}</dd></div>`).join('')}</dl>` : '');

export const cssFin = `
/* ── la dernière feuille */
.lt-fin{--col:0px;position:relative;overflow:clip;background:var(--mi);display:grid;grid-template-columns:minmax(0,.94fr) minmax(0,1fr);gap:0 clamp(32px,5vw,80px);align-items:stretch;padding:clamp(34px,5.4svh,58px) var(--marge) 0}
/* le jour s'est levé : les toits sont à la fenêtre, le pied n'a plus besoin de les redire en noir sur noir */
.page:has(.lt-fin) .pied-toits{display:none}
.lt-sa{position:relative;align-self:end;height:min(86svh,790px)}
.lt-sa-s{position:absolute;inset:auto 0 0;width:100%;height:100%;overflow:visible}.lt-sa-h,.lt-sb{display:none}
.sa-c,.sa-m,.sa-mur{fill:var(--loin)}.sa-mur{fill:var(--mi)}.sa-ciel{fill:var(--h3)}.sa-au1{fill:var(--b64)}.sa-au2{fill:var(--lum)}.sa-so{fill:var(--cone)}.sa-to{fill:var(--h2)}.sa-to2{fill:var(--b52)}.sa-li{fill:var(--m-apps)}.sa-sol{fill:var(--sol-s)}.sa-pl{fill:var(--h1)}.sa-om{fill:var(--avant)}.sa-m{fill:var(--avant)}.sa-ta{fill:var(--h3)}.sa-ta2{fill:var(--h1)}.sa-f{fill:var(--h2)}.sa-fi{fill:none;stroke:var(--bord);stroke-width:1.600;opacity:.6}.sa-e,.sa-p{fill:var(--m-apps)}.sa-e2{fill:var(--cone)}.sa-x{font:700 18px var(--texte);fill:var(--encre)}.sa-g{fill:none;stroke:var(--trait);stroke-width:2.500;stroke-linecap:round}
.sa-jet{opacity:0}.sa-mu{fill:var(--m-agents)}.sa-an{fill:none;stroke:var(--m-agents);stroke-width:3}
.lt-fin-d{position:relative;z-index:2;padding-bottom:26px}
.lt-fin-d>h2{font-size:calc(clamp(32px,min(3.25vw,6svh),47px)*var(--ech));line-height:1.03;text-wrap:balance}.lt-fin-x p{margin-top:12px;font-size:19px;line-height:1.48;color:var(--t2);max-width:34em;text-wrap:pretty}
.lt-fin-f{position:relative;margin-top:clamp(18px,3svh,28px);max-width:600px}
.lt-fo{position:relative;z-index:2;background:var(--papier);color:var(--encre);box-shadow:-12px 14px 0 var(--avant)}
.lt-fo-ta{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 14px;align-items:baseline;padding:16px 30px 15px;background:var(--ton,var(--b90))}
.lt-fo-ta p{font-size:17px;line-height:1.35}.lt-fo-l{font-weight:600}.lt-fo-n{display:none}.lt-fo .lt-fo-n{font-weight:800;font-size:23px;letter-spacing:-.015em;line-height:1.15}.lt-fo-1{display:none;grid-column:2}
@media (min-width:901px){.lt-fo-0 span{display:inline-block}}
.page:has(.lt-fe1 input:checked) :is(.lt-fo-0){display:none}.page:has(.lt-fe1 input:checked) .lt-fo-1{display:block}
.page:has(#lt-r0:checked,#lt-r4:checked) .lt-fo-ta{box-shadow:inset 0 -3px 0 var(--trait)}
.lt-fo-c{display:grid;gap:14px;padding:22px 30px 6px}
.lt-ch-p{display:grid;gap:6px}.lt-ch-p label{font-weight:700;font-size:17px;line-height:1.3}
.lt-ch-p input{font:inherit;font-size:18px;min-height:52px;width:100%;padding:0 16px;border:2px solid var(--b64);border-radius:4px;background:var(--papier);color:var(--encre)}
.lt-ch-r label{font-size:20px;font-weight:800}.lt-ch-r input{font-size:21px;min-height:64px;border:3px solid var(--encre)}
.lt-ch-p input::placeholder{color:var(--encre-2);opacity:.75}
.lt-ch-p input:focus{outline:4px solid var(--b76);outline-offset:0;border-color:var(--encre)}
.lt-ch-p input[aria-invalid=true]{border-color:var(--encre);background:var(--lum)}
.lt-err>span:not([hidden]),.lt-echec>span:not([hidden]){display:block;padding:9px 14px 10px 44px;position:relative;background:var(--encre);color:var(--papier);font-weight:600;font-size:16px;line-height:1.35}
.lt-err>span::before,.lt-echec>span::before{content:"!";position:absolute;left:12px;top:9px;width:22px;height:22px;border-radius:50%;background:var(--lum);color:var(--encre);font-weight:800;text-align:center;line-height:22px}
.lt-fo .btn{width:100%;min-height:60px;font:inherit;font-weight:700;font-size:20px;line-height:1.2;border:0;appearance:none;cursor:pointer;margin-top:2px}
.lt-fo .btn[aria-disabled=true]{background:var(--b90)!important;cursor:progress}
.lt-fo-qui{display:flex;gap:14px;align-items:center;padding:14px 30px 12px;font-size:17px;line-height:1.4}.lt-fo-qui p{text-wrap:balance}.lt-fo-qui img{width:52px;height:52px;border-radius:50%;object-fit:cover;background:var(--b90);flex:none}
.lt-fo-d{padding:0 30px 22px;font-size:16px;line-height:1.45;color:var(--encre-2)}.lt-fo-d a{color:var(--lien);font-weight:600;text-underline-offset:3px;transition:background .15s}.lt-fo-d a:hover{background:var(--lum);color:var(--encre);text-decoration-thickness:2px}
.lt-fo-s .lt-fo-ta{display:none}.page:has(.lt-fe1 input:checked) .lt-fo-s .lt-fo-ta{display:grid}.lt-fo-s .lt-fo-c{padding:30px}.lt-fo-s .ctas{margin:0}.lt-fo-s .lien{color:var(--encre)}
/* les réponses courtes, au sol, sous le meuble et la demande */
.lt-fr{grid-column:1/-1;position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 32px;margin:0;padding:22px 0 clamp(34px,5svh,50px)}
.lt-fr>div{padding-top:14px;border-top:3px solid var(--m-apps)}.lt-fr dt{font-weight:800;font-size:19px;line-height:1.22;letter-spacing:-.01em;color:var(--t);text-wrap:balance}.lt-fr dd{margin:7px 0 0;font-size:17px;line-height:1.45;color:var(--t2);text-wrap:pretty}
.lt-env,.lt-envoyee{display:none}
.en-o{fill:var(--avant)}.en-a{fill:var(--b76)}.en-b{fill:var(--b90)}.en-c{fill:none;stroke:var(--b76);stroke-width:2.500}.en-r{fill:var(--pale);stroke:var(--b76);stroke-width:2.500}.en-t{fill:var(--papier);stroke:var(--b76);stroke-width:2;stroke-dasharray:4 3}.en-tl{fill:var(--champ)}
.lt-parti .lt-fo{visibility:hidden}.lt-parti .lt-env{display:block;position:absolute;z-index:1;left:0;right:0;top:min(174px,46vw);margin:auto;width:min(100%,430px);aspect-ratio:460/280}.lt-env>*{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.lt-env>.en-f{inset:6% 6% 30%;width:88%;height:64%;background:var(--ton,var(--papier))}
.lt-parti .lt-envoyee{display:grid;align-items:end;position:absolute;left:0;right:0;top:0;height:calc(min(174px,46vw) - 20px);text-align:center;font-weight:800;font-size:26px;line-height:1.2;letter-spacing:-.015em;color:var(--t)}
@media (max-width:1100px) and (min-width:901px){.lt-fin{grid-template-columns:minmax(0,.86fr) minmax(0,1fr)}.lt-sa{margin-left:calc(var(--marge)*-1)}.lt-fr{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 32px}}
@media (max-width:900px){
.lt-fin{display:block;padding:0}
.lt-sa{height:auto}.lt-sa-s{display:none}.lt-sa-h{display:block;width:100%;height:auto;max-height:560px;overflow:visible}
.lt-fin-d{box-sizing:border-box;max-width:628px;margin-inline:auto;padding:30px 14px 0}.lt-fin-d>h2{font-size:calc(clamp(29px,7.8vw,46px)*var(--ech));padding-inline:6px}.lt-fin-x p{font-size:18px;padding-inline:6px}
.lt-fin-f{margin:18px auto 0;max-width:600px}
.lt-fo-ta{grid-template-columns:minmax(0,1fr);gap:3px;padding:14px 18px 13px}.lt-fo-1{grid-column:auto}.lt-fo-c{padding:18px 18px 4px;gap:13px}.lt-fo-qui{padding:14px 18px 10px;font-size:16px}.lt-fo-d{padding:0 18px 20px}
.lt-ch-r input{min-height:58px;font-size:19px}
.lt-fr{grid-template-columns:minmax(0,1fr);gap:18px;padding:40px var(--marge) 34px}.lt-fr>div{padding-top:12px}
.lt-sb{display:block}.lt-sa-b{display:block;width:100%;height:auto}
}
@media (max-width:900px) and (min-width:680px){.lt-fr{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 32px}}
`;
