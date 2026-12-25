import { teinte } from '../../kit-v15/teintes.mjs';
import { T, nu, TACHES, lie } from './audit16-reseau.mjs'; import { feuillet, signe, tronc, LG, cssFeuillet, jsFeuillet } from './audit16-feuillet.mjs'; import { vecu, cssVecu } from './audit16-vecu.mjs';
export { signe, tronc, jsFeuillet };
export const livrable = () => { const L = T.livrable, B = L.table, H = B.tetes;
  const ligne = (t) => `<tr class="ag-lg" data-i="${t.i}" style="--j:${LG[t.l].j};--c:${LG[t.l].c}"><th scope="row">${signe(t.v)}<span>${t.nom}</span></th><td class="ag-vol" data-l="${nu(H[1])}">${t.volume}</td><td class="ag-hh" data-l="${nu(H[2])}">${t.temps}</td><td class="ag-pq" data-l="${nu(H[4])}">${t.pourquoi}</td><td class="ag-pr" data-l="${nu(H[5])}"><span${t.chantier ? ' class="ag-fa"' : ''}>${t.rang}</span></td></tr>`;
  return `<section class="ag-liv" id="livrable" aria-labelledby="t-livrable" style="${teinte('conseil', 'jour')}"><div class="ag-chm">${tronc()}<h2 class="titre" id="t-livrable">${lie(L.h2, 'même si')}</h2><p>${L.intro}</p></div>
${feuillet()}
<div class="ag-ind"><input class="ag-ck" type="checkbox" id="ag-calcul"><label for="ag-calcul">${B.legende}</label><div class="ag-ind2"><table><caption>${B.legende}</caption><thead><tr>${[0, 1, 2, 4, 5].map((i) => `<th scope="col">${H[i]}</th>`).join('')}</tr></thead><tbody>${TACHES.map(ligne).join('')}</tbody></table><p class="ag-nt">${B.note}</p></div></div>
${vecu()}</section>`; };
const relie = (a, b) => `.ag-liv:has(${a}:hover) ${b}`;
export const cssDocument = `${cssFeuillet}${cssVecu}
.page .ag-liv{--ag-om:var(--s-conseil);position:relative;background:var(--pale);color:var(--encre);padding:0 var(--marge);overflow:hidden;overflow:clip}
.ag-trc{position:absolute;z-index:1;left:40px;top:0;bottom:0;display:flex;gap:6px}.ag-trc span{width:11px}
/* la chemise jaune : la bande en sort, elle la recouvre un peu */
.ag-chm{position:relative;margin-inline:-40px;background:var(--lum);padding:clamp(46px,6.4vh,66px) 40px 118px 134px;display:grid;grid-template-columns:minmax(0,1.32fr) minmax(0,1fr);gap:16px clamp(32px,5vw,76px);align-items:end}.page .ag-chm h2{font-size:clamp(34px,3.9vw,56px);line-height:1.02;text-wrap:balance}.ag-chm p{font-size:20px;line-height:1.45;text-wrap:balance}
.ag-bd{margin-top:-92px}
.ag-ind{margin-top:clamp(44px,6.4vh,64px)}.ag-ck,.ag-ind label{display:none}.ag-ind table{width:100%;border-collapse:collapse;font-size:17px;line-height:1.35}.ag-ind caption{text-align:left;font-family:var(--titre);font-weight:var(--gr);font-size:26px;letter-spacing:-.01em;padding-bottom:8px}
.ag-ind th,.ag-ind td{text-align:left;vertical-align:middle;padding:12px 18px 12px 0}.ag-ind thead th{font-size:16px;font-weight:600;color:var(--encre-2);border-bottom:3px solid var(--encre);padding-block:8px}.ag-ind tbody :is(th,td){border-bottom:1px solid var(--trait)}.ag-lg{transition:background-color .2s}
.ag-lg th{font-weight:700;font-size:18px;line-height:1.2;width:25%}.ag-lg th>span{display:inline-block;vertical-align:middle;max-width:calc(100% - 46px)}.ag-lg th .ag-sy{display:inline-block;vertical-align:middle;width:32px;height:32px;margin-right:12px;transition:scale .2s}.ag-sy{flex:none;width:26px;height:26px;overflow:visible}
.ag-ind thead th:nth-child(2){width:22%}.ag-ind thead th:nth-child(3){width:11%}.ag-ind thead th:nth-child(5){width:14%}.ag-lg .ag-hh{font-family:var(--titre);font-weight:var(--gr);font-size:25px;letter-spacing:-.02em;white-space:nowrap}.ag-lg .ag-pq{color:var(--encre-2);text-wrap:pretty}.ag-pr{font-weight:700}
.ag-fa{display:inline-block;background:var(--lum);padding:7px 24px 7px 12px;white-space:nowrap;clip-path:polygon(0 0,100% 0,calc(100% - 12px) 50%,100% 100%,0 100%)}.ag-nt{margin-top:14px!important;font-size:16px;color:var(--encre-2)}
/* une tâche est la même partout : on la survole ici, elle s'éclaire là */
.ag-i4,.ag-k5{transition:background-color .2s}.ag-i4 :is(.ag-sy){transition:scale .2s}
${TACHES.map((t) => { const a = `.ag-i4[data-i="${t.i}"]`, b = `.ag-lg[data-i="${t.i}"]`, c = t.chantier ? `.ag-k5[data-i="${t.chantier - 1}"]` : ''; const L = [a, b, c].filter(Boolean); return `${L.flatMap((x) => L.map((y) => (x === y ? `${x}:hover` : relie(x, y)))).join(',')}{background:color-mix(in oklab,var(--lum) 46%,var(--papier))}`; }).join('\n')}
@media (max-width:900px){
.ag-chm{margin-inline:calc(var(--marge)*-1);grid-template-columns:minmax(0,1fr);gap:10px;padding:38px var(--marge) 82px 74px}.ag-chm .ag-trc{left:18px;gap:4px}.ag-chm .ag-trc span{width:8px}.page .ag-chm h2{font-size:clamp(25px,7vw,50px);line-height:1.06}.ag-chm p{font-size:18px}
.ag-bd{margin-top:-64px}
.ag-ind{margin-top:18px}.ag-ck{display:block;position:absolute;opacity:0;width:44px;height:44px;margin:0}.ag-ind label{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;padding:0 2px;border-block:3px solid var(--encre);font-weight:700;font-size:19px;cursor:pointer}.ag-ind label::after{content:"";width:13px;height:13px;margin-right:6px;border:solid var(--encre);border-width:0 4px 4px 0;rotate:45deg;translate:0 -4px;transition:rotate .2s}.ag-ck:checked+label::after{rotate:-135deg;translate:0 3px}.ag-ck:focus-visible+label{outline:3px solid var(--encre);outline-offset:3px}.ag-ck:not(:checked)~.ag-ind2{display:none}
.ag-ind caption{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.ag-ind :is(table,tbody,thead){display:block}.ag-ind thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.ag-lg{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;padding:14px 0 15px;border-bottom:1px solid var(--trait)}.ag-ind tbody :is(th,td){display:block;width:auto;padding:0;border:0}.ag-ind .ag-lg th{grid-column:1/3;font-size:19px}.ag-ind .ag-pq,.ag-ind .ag-vol{grid-column:1/3}.ag-ind .ag-vol{grid-column:1}.ag-ind .ag-hh{grid-column:2;grid-row:2;font-size:22px;line-height:1.1}.ag-ind .ag-pr{grid-column:1/3;margin-top:4px}.ag-lg .ag-pr:not(:has(.ag-fa))::before{content:attr(data-l) " : ";font-weight:500;color:var(--encre-2)}
}
/* au téléphone, les quatre lignes de la couverture tombent sur celles de la page « Qui fait quoi » : le réseau descend dans le document */
@media (max-width:640px){.ag-bd{margin-inline:calc(var(--marge)*-1)}.ag-chm{padding-left:calc(6.903vw + 62px)}.ag-chm .ag-trc{left:calc(6.903vw + 11px);gap:3px}.ag-chm .ag-trc span{width:7px}}
`;
