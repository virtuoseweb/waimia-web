import { riche } from '../../kit-v15/textes.mjs'; import { objet } from '../../kit-v15/objets.mjs';
import { feuille } from './landing16-meuble.mjs';
const sansMots = (nom) => { let v = 0; return objet(nom).replace(/<text\b[^>]*>[^<]*<\/text>/g, () => (v++ || nom !== 'tampon' ? '' : '<path class="cr-ok" d="M160 246l26 26 52 -54"/>')); };
const LIASSE = '<path class="om" style="--z:12" d="M96 96H384V330H96Z"/><path fill="var(--ob-c)" d="M96 96V66H214L238 96H384V330H96Z"/><path fill="var(--ob-m)" d="M80 128H400V330H80Z"/><path fill="var(--ob-p)" d="M118 104H362V128H118Z"/><path fill="var(--ob-p)" d="M116 172H250V188H116ZM116 206H214V222H116Z"/>';
const outil = (nom) => (nom ? sansMots(nom).replace(/^<span[^>]*>\s*<svg[^>]*>/, '<svg class="qc-o cr-ob" viewBox="0 0 480 360" width="480" height="360" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">').replace(/<\/span>$/, '') : `<svg class="qc-o cr-ob" viewBox="0 0 480 360" width="480" height="360" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${LIASSE}</svg>`);
const POIGNEE = '<svg class="lt-co qc-p" viewBox="0 0 64 24" width="64" height="24" aria-hidden="true" focusable="false"><path class="lt-co-o" d="M2 8H62C62 20 50 27 32 27S2 20 2 8Z" transform="translate(-5 6)"/><path class="lt-co-a" d="M0 4H64V9C62 19 50 24 32 24S2 19 0 9Z"/><path class="lt-co-b" d="M0 4H64V9H0Z"/></svg>';
const TYPES = ['fiche', 'grille', 'devis', 'bon'];
export const pieces = (L) => { const k = L.length, col = k < 5 ? k : 3;
  return `<ol class="qc${col === 4 ? '' : ' qc-3'}" style="--k:${col}">${L.map((c, i) => { const bas = c.l.length > 1 ? c.l.slice(1) : c.l, haut = c.l.length > 1 ? c.l[0] : null, dit = ([a, b]) => `${a ? `<b class="qc-l">${riche(a)}</b> ` : ''}${riche(b).replace(/→ /g, '→&nbsp;')}`; return `<li style="--i:${i % col}"><div class="qc-t"><h3>${riche(c.t).replace(/ &amp; /g, ' &amp;&nbsp;')}</h3>${haut ? `<p class="qc-s">${dit(haut)}</p>` : ''}</div>
<div class="qc-b" aria-hidden="true" data-visuel><span class="qc-c"></span><svg class="qc-f" viewBox="-20 -20 150 190" width="150" height="190" focusable="false">${feuille({ x: 0, y: 0, r: [-13, 11, -9, 14][i % 4], e: 1, type: TYPES[i % 4], ton: 'e', om: 0 })}</svg>${outil(c.objet)}</div>
<div class="lt-f qc-a"><div>${bas.map((x) => `<p>${dit(x)}</p>`).join('')}</div>${POIGNEE}</div></li>`; }).join('')}</ol>`; };

export const cssPieces = `
/* ── ce qui manquait : un petit tiroir par pièce */
.cr-ob{overflow:visible;--ob-p:var(--papier);--ob-q:var(--b90);--ob-c:var(--b58);--ob-d:var(--c3);--ob-m:var(--b76);--ob-t:var(--c1);--ob-g:var(--trait);--ob-v:var(--b64);--ob-n:var(--avant);--ob-o:var(--avant)}
.cr-ob .om{fill:var(--ob-o);transform:translate(calc(var(--z)*var(--ox,-.55)*1px),calc(var(--z)*var(--oy,.8)*1px))}.cr-ob .tr{transform:translate(var(--tx,-1.4px),var(--ty,-2.2px))}.cr-ob .ob-tro{transform:translate(-6px,9px)}.cr-ob .ob-am{opacity:0}.cr-ok{fill:none;stroke:var(--ob-c);stroke-width:12;stroke-linecap:round;stroke-linejoin:round}
.lt-s.lt-cr{--fs:var(--mi);padding:clamp(58px,8.6svh,90px) 0 0}.lt-cr .lt-tete{margin:0;padding:0 var(--marge)}
.lt-cr>.lt-inv{margin:18px var(--marge) 0 calc(var(--marge) + var(--col));font-weight:700;font-size:19px;color:var(--t)}
.page .qc{list-style:none;margin:clamp(30px,4.6svh,48px) 0 0;padding:0 calc(var(--marge) - 14px) clamp(44px,6svh,60px);display:grid;grid-template-columns:repeat(var(--k),minmax(0,1fr));gap:clamp(34px,5svh,54px) 12px;box-shadow:inset 0 -26px 0 var(--trou)}
.qc>li{display:grid;grid-row:span 3;grid-template-rows:subgrid;row-gap:0;min-width:0}
.qc-t{padding:0 14px 26px}.lt-s .qc h3{font-size:clamp(23px,2.05vw,30px);line-height:1.1;letter-spacing:-.02em;color:var(--t)}
.lt-s .qc-s{margin-top:10px;font-size:18px;line-height:1.45;color:var(--t2);text-wrap:pretty}.lt-s .qc-s b{color:var(--t)}
/* « Sans » et « Avec » sont des étiquettes, pas le premier mot de la phrase */
.lt-s .qc .qc-l{display:inline-block;margin-right:5px;padding:0 8px 2px;border:2px solid var(--b58);font-size:16px;line-height:1.3}.lt-s .qc .qc-a .qc-l{background:var(--champ);border-color:var(--champ);color:var(--papier)}
.qc-b{position:relative;height:clamp(180px,25svh,232px);display:grid;justify-items:center;clip-path:inset(-220px -40px -1px -40px)}
.qc-c{position:absolute;inset:auto 0 0;height:47%;background:var(--trou);box-shadow:inset 0 9px 0 var(--sol-s)}
.qc-o{grid-area:1/1;align-self:end;position:relative;height:104%;width:auto;max-width:100%;margin-bottom:-14px}
.qc-f{grid-area:1/1;align-self:end;height:88%;width:auto;margin:0 0 -26px;translate:-46% 0;rotate:-6deg}
.qc-a{display:grid;grid-template-rows:minmax(0,1fr) auto;justify-items:center;gap:14px;padding:22px 14px 20px;background:var(--bois-2);box-shadow:inset 0 4px 0 var(--bord),0 12px 0 var(--trou)}.qc-a::before{inset:11px;border-color:var(--objet-2)}
.qc-a>div{position:relative;box-sizing:border-box;width:100%;display:grid;align-content:center;padding:12px 16px 14px;background:var(--cone);border:4px solid var(--m-apps);box-shadow:-5px 6px 0 var(--trou)}
.lt-s .qc-a p{font-size:18px;line-height:1.4;color:var(--encre);text-wrap:pretty}.lt-s .qc-a p b{color:var(--encre)}.qc-p{position:relative}
.lt-s .lt-suite-p{margin:0;padding:0 var(--marge) clamp(48px,7svh,70px);font-size:22px;line-height:1.35;font-weight:700;color:var(--t)}
@media (max-width:1180px) and (min-width:901px){.qc:not(.qc-3){--k:2!important}}
@media (max-width:900px){
.lt-s.lt-cr{padding:50px 0 0}.lt-cr>.lt-inv{margin-inline:var(--marge)}
.page .qc{grid-template-columns:minmax(0,1fr);gap:26px;padding:0 0 30px;margin-top:26px;box-shadow:none}
.qc>li{grid-row:auto;grid-template:auto auto/minmax(min-content,1fr) minmax(0,148px);column-gap:4px}
.qc-t{padding:0 10px 38px var(--marge)}.lt-s .qc h3{font-size:clamp(20px,6.15vw,24px)}.lt-s .qc-s{margin-top:7px;font-size:17px}
.qc-b{align-self:end;grid-template-columns:minmax(0,1fr);height:122px;margin-right:12px;clip-path:inset(-160px -40px -1px -400px)}.qc-c{height:26px;left:auto;right:-12px;width:100vw}.qc-f{margin-bottom:-18px;translate:-34% 0}.qc-o{width:162px;height:162px;max-width:none;margin-bottom:-10px}
.qc-a{grid-column:1/-1;grid-template:auto/minmax(0,1fr);padding:14px 14px 18px}.qc-a::before{inset:8px -20px}.qc-p{display:none}.qc-a>div{padding:9px 14px 11px}.lt-s .qc-a p{font-size:17px}
}
`;
