import { teinte } from '../../kit-v15/teintes.mjs'; import { GRAIN } from '../../kit-v15/papeterie.mjs'; import { titre } from './outil15-plomb.mjs';
const coupeN = (t) => { const m = /^\s*(\d+)\.\s*([\s\S]*)$/.exec(t); return m ? [m[1], m[2]] : ['', t]; };
export function articles(s, u) {
  const p = u.passe(s), N = p.liste.length;
  return `<section class="s s-papier ol oa" id="${s.id}" aria-labelledby="t-${s.id}"><div class="oa-ch" data-visuel><div class="oa-h"><h2 class="titre" id="t-${s.id}">${titre(p.h2, 9.2, 9.6)}</h2>${s.intro ? u.paras(s.intro) : ''}</div><ol class="oa-l" style="--nb:${N}">${p.liste.map((x, i) => { const [k, t] = coupeN(x.t); return `<li class="oa-b oa-${i + 1}" data-n="${k || i + 1}"><div class="oa-f"><h3>${k ? `<span>${k}.</span> ` : ''}${t}</h3>${x.d ? `<p>${x.d}</p>` : ''}<!--oa-${k || i + 1}--></div></li>`; }).join('')}</ol><span class="oa-coin" aria-hidden="true"></span></div></section>`;
}
articles.h = [1900, 900];
export const tirer = (h, lus) => Object.entries(lus).reduce((x, [k, v]) => x.replace(new RegExp(`(<li class="oa-b)( oa-\\d+" data-n="${k}">)([\\s\\S]*?)<!--oa-${k}-->`), (_, a, b, c) => `${a} oa-tire${b}${c}${v ? `<p class="oa-v" aria-hidden="true">${v}</p>` : ''}`), h).replace(/<!--oa-\d+-->/g, '');

const O = (d) => `<svg class="oi-o" viewBox="0 0 120 92" aria-hidden="true" focusable="false">${d}</svg>`;
const OBJETS = [
  O('<path class="om" d="M8 20H108V88H8Z"/><path class="a" d="M14 12H114V80H14Z"/><path class="n" d="M14 24H114V36H14Z"/><path class="v" d="M26 50H38V44H46V50H58V58H46V64H38V58H26Z"/><path class="l" d="M72 52H102M72 62H94"/>'),
  O('<path class="om" d="M20 12H90V92H20Z"/><path class="p" d="M26 4H96V84H26Z"/><circle class="n" cx="46" cy="24" r="8"/><path class="n" d="M32 46C32 36 38 33 46 33S60 36 60 46Z"/><path class="l" d="M68 18H86M68 28H86M34 58H86M34 68H74"/>'),
  O('<path class="om" d="M10 40H72V90H10Z"/><path class="l g" d="M28 36V26A17 17 0 0 1 62 26V36"/><path class="b" d="M16 34H78V84H16Z"/><circle class="n" cx="47" cy="55" r="7"/><path class="n" d="M43.500 58H50.500L53 72H41Z"/><path class="l g" d="M92 40V78M82 50H102M82 68H102"/>'),
  O('<path class="om" d="M14 14H84V92H14Z"/><path class="p" d="M20 6H90V84H20Z"/><path class="l" d="M30 20H80M30 30H80M30 40H66"/><path class="s" d="M32 68C40 54 44 54 44 64S52 60 58 60 66 68 78 58"/><path class="n" d="M96 26L110 34L88 72L80 76L81 67Z"/>'),
  O('<path class="om" d="M14 20H98V92H14Z"/><path class="p" d="M20 12H104V84H20Z"/><path class="b" d="M32 56H44V74H32ZM52 44H64V74H52ZM72 30H84V74H72Z"/><path class="s" d="M28 44L50 32L68 26L94 18"/>'),
];
const NOM = /^([^:]+?)( ?:.*|, sauf .*|\.)$/s;
export function interdits(s, u) {
  const p = u.passe(s), [avant, regle] = (s.intro || '').split('\n\n');
  return `<section class="s claire ol oi" id="${s.id}" aria-labelledby="t-${s.id}" style="${teinte(u.nom, 'jour')}"><div class="oi-g"><div class="oi-t"><h2 class="titre" id="t-${s.id}">${titre(p.h2, 8.9, 10.2)}</h2>${avant ? u.paras(avant) : ''}<!--oi-apres--><!--oi-bouton--></div><div class="oi-p" data-visuel><span class="oi-no" aria-hidden="true" data-t="3"></span>${regle ? `<div class="oi-re">${u.paras(regle)}</div>` : ''}<ul>${p.liste.map((x, i) => { const t = x.d ? `${x.t} ${x.d}` : x.t, m = NOM.exec(t.replace(/&nbsp;:/g, ' :')); return `<li style="--i:${i}"><span class="oi-c">${OBJETS[i % 5]}<b class="oi-f" aria-hidden="true"></b></span><p>${m ? `<span class="oi-r">${m[1]}</span>${m[2].replace(/^ :/, '&nbsp;:')}` : t}</p></li>`; }).join('')}</ul></div></div></section>`;
}
interdits.h = [1240, 900];

export const cssArticles = `
.page .oa{background:var(--pale);padding-block:clamp(56px,9vh,96px)}
.oa-ch{position:relative;box-sizing:border-box;padding:20px;background:var(--nuit);box-shadow:-16px 18px 0 color-mix(in srgb,var(--nuit) 18%,var(--pale));display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:7px}.oa-l{display:contents;list-style:none}
.oa-h{grid-column:span 5;box-sizing:border-box;padding:clamp(18px,2vw,28px) clamp(20px,2.200vw,32px);display:grid;gap:14px;align-content:center}.page .oa-h h2{font-size:clamp(32px,3.500vw,50px);line-height:1.01;color:var(--papier)}.page .oa-h p{font-size:18px;line-height:1.48;color:var(--sur-champ-2)}
.oa-b{position:relative;grid-column:span 4;margin:0;padding:0;min-height:196px;background:var(--b76);box-shadow:inset 0 5px 0 var(--b90),inset -5px 0 0 var(--b90),inset 5px 0 0 var(--b64),inset 0 -5px 0 var(--b64)}.oa-1,.oa-6,.oa-7,.oa-8,.oa-9{grid-column:span 3}
.oa-f{position:relative;box-sizing:border-box;height:100%;padding:22px 24px 24px;display:flex;flex-direction:column;justify-content:flex-end}.page .oa-b h3{font-size:clamp(20px,1.600vw,23px);line-height:1.12;color:var(--encre);margin:0 0 7px;padding-right:68px;text-wrap:balance}.page .oa-b p{font-size:17px;line-height:1.42;color:var(--encre);margin:0}.page .oa .oa-b p a{color:var(--encre);font-weight:700}
.oa-b::before{content:attr(data-n);position:absolute;z-index:1;right:20px;top:10px;font-family:var(--titre);font-weight:800;font-size:78px;line-height:1;color:var(--b90);transform:scaleY(-1);text-shadow:-3px -3px 0 var(--b52);pointer-events:none}
.oa-tire .oa-f{background:var(--grain) 0 0/${GRAIN.taille}px,var(--papier);box-shadow:-7px 8px 0 color-mix(in srgb,var(--nuit) 34%,var(--b76));rotate:-1deg;margin:9px 8px 9px 10px;height:calc(100% - 18px)}.oa-tire:nth-child(odd) .oa-f{rotate:.8deg}.oa-tire::before{transform:none;color:var(--encre);text-shadow:none;z-index:2}
.page .oa-v{align-self:flex-start;margin-top:9px!important;font-weight:800;font-size:16px!important;line-height:1.25;max-width:100%;overflow-wrap:anywhere;text-wrap:balance}.oa-v [data-vide]{background:linear-gradient(var(--btn),var(--btn)) 0 58%/100% 84% no-repeat;padding:0 .2em;-webkit-box-decoration-break:clone;box-decoration-break:clone}.oa-v .ok{background-size:100% 3px;background-position:0 100%;padding:0}
.oa-coin{position:absolute;right:-12px;bottom:60px;width:12px;height:76px;background:var(--b52)}
/* l'article 3 */
.page .oi{background:var(--fond);padding-block:clamp(60px,10vh,110px)}.oi-g{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1fr);gap:clamp(36px,5vw,80px);align-items:start}.oi-t{display:grid;gap:18px;position:sticky;top:96px}.page .oi-t h2{font-size:clamp(34px,3.700vw,54px);line-height:1.02}.oi-t p{font-size:18px;line-height:1.52;color:var(--encre)}.oi-t>p:first-of-type{text-wrap:balance}.oi-t .btn{justify-self:start}
.oi-p{position:relative;box-sizing:border-box;padding:clamp(26px,3vw,44px) clamp(24px,3vw,46px) clamp(22px,2.400vw,34px);background:var(--grain) 0 0/${GRAIN.taille}px,var(--papier);box-shadow:-16px 18px 0 var(--mi)}.oi-no{position:absolute;right:clamp(20px,2.600vw,38px);top:12px;font-family:var(--titre);font-weight:800;font-size:clamp(84px,8.600vw,124px);line-height:1;color:var(--encre)}.oi-re{max-width:calc(100% - 120px);min-height:92px}.page .oi-re p{font-weight:700;font-size:20px;line-height:1.42;color:var(--encre)}
.oi-p ul{list-style:none;margin:14px 0 0;padding:0}.oi-p li{display:grid;grid-template-columns:132px minmax(0,1fr);gap:22px;align-items:center;padding:13px 0;margin:0;border-top:3px solid var(--encre)}.page .oi-p li p{font-size:20px;line-height:1.42;color:var(--encre);margin:0}
.oi-r{font-weight:800;background:linear-gradient(var(--b76),var(--b76)) 0 60%/100% .3em no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.oi-c{position:relative;display:block;width:124px;height:92px}.oi-o{display:block;width:120px;height:92px;overflow:visible}.oi-f{position:absolute;left:-10px;right:-6px;top:38px;height:17px;background:linear-gradient(var(--b64) 0 3px,var(--nuit) 0);box-shadow:-4px 6px 0 color-mix(in srgb,var(--nuit) 26%,var(--papier));rotate:-24deg}
.oi-o .om{fill:var(--b90)}.oi-o .a{fill:var(--b64)}.oi-o .b{fill:var(--b52)}.oi-o .p{fill:var(--papier);stroke:var(--nuit);stroke-width:3}.oi-o .n{fill:var(--nuit)}.oi-o .v{fill:var(--papier)}.oi-o .l,.oi-o .s{fill:none;stroke:var(--b58);stroke-width:3.500;stroke-linecap:round}.oi-o .l.g{stroke:var(--nuit);stroke-width:7}.oi-o .s{stroke:var(--nuit)}
@media (max-width:900px){
.oa-ch{margin-inline:-8px;padding:10px;grid-template-columns:minmax(0,1fr);gap:6px;box-shadow:-9px 12px 0 color-mix(in srgb,var(--nuit) 18%,var(--pale))}.oa-h,.oa-b{grid-column:1!important}.oa-b{min-height:0}.oa-f{padding:16px 84px 18px 18px}.page .oa-b h3{padding-right:0}.oa-b::before{font-size:58px;right:16px;top:12px}.oa-tire .oa-f{margin:7px 6px 7px 8px}.oa-h{padding:24px 18px}
.page .oa{padding-block:40px 50px}.oa-f{padding:13px 78px 15px 16px}.page .oa-b p{line-height:1.38}.page .oi{padding-block:44px 52px}.oi-g{grid-template-columns:minmax(0,1fr);gap:26px}.oi-t{position:static;gap:14px}.oi-t .btn{justify-self:stretch}.oi-p{margin-inline:-8px;padding:18px 16px 12px}.oi-p li{grid-template-columns:62px minmax(0,1fr);gap:12px;align-items:start;padding:12px 0}.oi-c{width:62px;height:48px;margin-top:3px}.oi-o{width:60px;height:46px}.oi-f{top:17px;height:11px;left:-6px;right:-3px}.page .oi-p li p{font-size:17px;line-height:1.4}.oi-re{max-width:calc(100% - 78px);min-height:78px}.page .oi-re p{font-size:17px}
}
`;
