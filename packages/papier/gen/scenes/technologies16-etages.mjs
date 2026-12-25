import { TEINTES } from '../../kit-v15/teintes.mjs'; import * as C from './technologies16-cabine.mjs'; import { outil } from './technologies16-outils.mjs'; import { tete } from './technologies16-gens.mjs'; import { tient } from './technologies16-palier.mjs';
const ETAGE = ['', 'bleu', 'agents', 'apps', 'sites'], nu = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0');
const role = (r) => ` role="${r}"`, fl = '<span class="tq-fl" aria-hidden="true"></span>';
const portes = (k, c) => `<span class="tq-bx ${c}" aria-hidden="true"><span class="tq-ba tq-bg" data-n="${k}">${C.vantail(1)}</span><span class="tq-ba tq-bd" data-n="${k}">${C.vantail(0)}</span></span>`;
export const enDeux = (t) => { const i = t.search(/(?<=:)\s/); return i < 0 ? [t, ''] : [t.slice(0, i), t.slice(i).trim()]; };

export const voyage = (ETAGES) => `<div class="tq-vy" aria-hidden="true" hidden><div class="tq-lt"><div class="tq-pl">${C.cadran()}<ol>${ETAGES.map((e) => `<li><span class="tq-bv" data-et="${e.i}">${C.bouton(e.i)}</span></li>`).join('')}</ol></div></div><div class="tq-vb"><span class="tq-ba tq-vg">${C.vantail(1)}</span><span class="tq-ba tq-vd">${C.vantail(0)}</span></div></div>`;
export const scriptEtages = `(()=>{const Q=document.querySelector('.tq-mq'),V=document.querySelector('.tq-vy');if(!Q||!V)return;
const A=[...Q.querySelectorAll('a[data-et]')],B=[...document.querySelectorAll('.tq-cage [data-k]')];let ici=-1,at=0;
const dire=()=>{at=0;let k=0;for(const b of B)if(b.getBoundingClientRect().top<=innerHeight*.5)k=+b.dataset.k;if(k===ici)return;ici=k;A.forEach((a)=>+a.dataset.et===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
const p=()=>{at||(at=requestAnimationFrame(dire))};addEventListener('scroll',p,{passive:true});addEventListener('resize',p);dire();
const calme=matchMedia('(prefers-reduced-motion:reduce)'),[g,d]=V.querySelectorAll('.tq-vb .tq-ba'),lt=V.querySelector('.tq-lt');let joue=0;
const portes=(de,a,ms,c)=>Promise.all([[g,-1],[d,1]].map(([x,s])=>x.animate({translate:[s*de+'% 0',s*a+'% 0']},{duration:ms,easing:c,fill:'both'}).finished));
document.addEventListener('click',(e)=>{const l=e.target.closest&&e.target.closest('.tq-pq a,.tq-va a,.tq-mq a');if(!l||e.metaKey||e.ctrlKey||e.shiftKey||calme.matches||!V.animate)return;const c=document.getElementById(l.getAttribute('href').slice(1));if(!c||Math.abs(c.getBoundingClientRect().top)<innerHeight)return;e.preventDefault();e.stopPropagation();if(joue)return;joue=1;
const k=+(/[0-9]$/.exec(c.id)||[0])[0];[g,d].forEach((x)=>x.dataset.n=k||'R');V.querySelectorAll('.tq-bv').forEach((b)=>b.firstChild.classList.toggle('on',+b.dataset.et===k));V.style.setProperty('--et',l.closest('.tq-pq')?k:Math.max(ici,0));V.hidden=false;lt.getBoundingClientRect();V.style.setProperty('--et',k);
lt.animate({translate:['0 -100%','0 0']},{duration:200,easing:'ease-out'});portes(101,0,360,'cubic-bezier(.45,0,.2,1)').then(()=>{if(!c.hasAttribute('tabindex'))c.tabIndex=-1;c.scrollIntoView({block:'start',behavior:'instant'});c.focus({preventScroll:true});return new Promise((r)=>setTimeout(r,260))}).then(()=>{lt.animate({translate:['0 0','0 -100%']},{duration:300,delay:260,easing:'ease-in',fill:'both'});return portes(0,101,620,'cubic-bezier(.5,0,.15,1)')}).catch(()=>{}).then(()=>{V.hidden=true;lt.getAnimations().forEach((a)=>a.cancel());joue=0})},true)})();`;

const titre = (h) => { const [a, r] = enDeux(h), k = r.search(/(?<=,)\s/); return r && k > 0 ? `<span class="tq-h0">${a}</span> <span class="tq-hg">${r.slice(0, k)}</span> <span class="tq-hd">${r.slice(k).trim()}</span>` : h; };
const phrases = (t) => t.split(/(?<=\.)\s+(?=[A-ZÀ-Ý])/);
const GRANDS = /^(?:make|n8n|claude|openai)$/i;

export function etages({ E, ETAGES, RANG, qui, ctas }) {
  const L = E.table.lignes.map(([a, b, c], i) => { const v = /^([^,<]+),\s*(.*<a [\s\S]*)$/.exec(a), court = (v ? v[1] : a).replace(/^\p{Ll}(?=\p{L}* )/u, (m) => m.toUpperCase()); return { i, k: RANG[i], court, suite: v ? v[2] : '', b, c, grand: GRANDS.test(nu(court).trim()) }; });
  const gens = (l) => qui.map((q, j) => { const m = new RegExp(`(?<![\\p{L}\\d])${nu(l.court).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\d])`, 'iu'); return { j, k: q.k, p: m.test(nu(`${q.outil} ${q.prenons}`)), l: m.test(nu(q.laissons)) }; }).filter((x) => x.p !== x.l);
  const rangee = (l) => { const g = gens(l), long = nu(l.court).length > 14; const med = (cote) => g.filter((x) => x[cote]).map((x) => `<span class="tq-md tq-m${x.j}" aria-hidden="true">${tete(x.k)}</span>`).join('');
    return `<tr class="tq-rg${l.grand ? ' tq-gd' : ''}${g.map((x) => ` tq-${x.p ? 'p' : 'l'}${x.j}`).join('')}"${role('row')}><th scope="row"${role('rowheader')}><span class="tq-no${long ? ' tq-lo2' : ''}">${l.court}${l.suite ? '<span class="tq-vh vh">,</span>' : ''}</span>${l.suite ? ` <span class="tq-su">${tient(l.suite)}</span>` : ''}<span class="tq-des" aria-hidden="true">${outil(l.i)}</span></th><td class="tq-ou"${role('cell')}>${fl}<span>${tient(l.b)}</span>${med('p')}</td><td class="tq-pa"${role('cell')}>${fl}<span>${tient(l.c)}</span>${med('l')}</td></tr>`; };
  const etage = (e) => { const T = TEINTES[ETAGE[e.i]].jour, [a, b] = enDeux(e.t); return `<tbody class="tq-et" id="etage-${e.i}" data-k="${e.i}" data-visuel style="--fo:${T.fond};--fc:${T.h2};--fs:${T.mi};--fl:${T.loin}"${role('rowgroup')}><tr class="tq-pr"${role('row')}><th colspan="3" scope="rowgroup"${role('columnheader')}><span class="tq-t1" aria-hidden="true">${E.table.tetes[1]}${fl}</span><span class="tq-nx"><span class="tq-nn" aria-hidden="true" data-n="${e.i}"></span><span class="tq-vh vh">${a} </span><span class="tq-dd">${b}</span></span><span class="tq-t2" aria-hidden="true">${fl}${E.table.tetes[2]}</span><span class="tq-mur" aria-hidden="true"></span>${portes(e.i, 'tq-bb')}</th></tr>${L.filter((l) => l.k === e.i).map(rangee).join('')}</tbody>`; };
  const [p1, ...p2] = phrases(E.intro);
  return `<section class="tq-e" id="etages"><div class="tq-e0" data-k="0"><h2>${titre(E.h2)}</h2><p class="tq-i1">${p1}</p> <p class="tq-i2">${p2.join(' ')}</p></div>
<div class="tq-tw"><table class="tq-tb"${role('table')}><caption class="tq-vh vh">${E.table.legende}</caption><thead class="tq-vh vh"${role('rowgroup')}><tr${role('row')}>${E.table.tetes.map((t) => `<th scope="col"${role('columnheader')}>${t}</th>`).join('')}</tr></thead>
${ETAGES.slice(1).map(etage).join('\n')}</table></div>
<div class="tq-fi"><p>${E.note}</p><div class="ctas">${ctas}</div></div></section>`;
}

export const cssEtages = `
.tq-e{--ba:clamp(340px,36vw,640px);position:relative;padding:0;margin:0;background:var(--champ);color:var(--sur-champ);--anneau:var(--sur-champ)}
/* le titre sur les portes refermées, de part et d'autre de la fente */
.tq-e0{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:0 72px;padding:clamp(56px,8vh,92px) var(--marge) clamp(52px,7.4vh,80px);background:linear-gradient(var(--nuit) 0 0) 100% 0/50% 100% no-repeat;box-shadow:inset 0 6px 0 var(--nuit)}
.tq-e0::before{content:"";position:absolute;left:calc(50% - 6px);width:12px;top:0;bottom:0;background:var(--lum);box-shadow:-13px 0 0 var(--ciel),13px 0 0 var(--ciel),-16px 0 0 var(--b45),16px 0 0 var(--b45)}
.tq-e0 h2{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:18px 72px;margin:0;max-width:none;color:var(--sur-champ);font-size:clamp(34px,4.6vw,76px);line-height:1}
.tq-h0{grid-column:1/-1;justify-self:center;position:relative;z-index:1;background:var(--lum);color:var(--encre);font-size:clamp(19px,1.7vw,26px);line-height:1.2;letter-spacing:-.01em;padding:12px 22px;border-radius:5px;margin-bottom:22px}
.tq-hg{text-align:right;text-wrap:balance}.tq-hd{text-wrap:balance}
.tq-e0 p{font-size:clamp(18px,1.4vw,21px);line-height:1.45;margin:26px 0 0;max-width:22em;text-wrap:balance}.tq-i1{justify-self:end;text-align:right}.tq-e0 a{color:inherit}
.tq-tb{display:block;width:100%;border-spacing:0;text-align:left}
.tq-fl{flex:none;display:inline-block;width:16px;height:14px;background:currentColor;clip-path:polygon(50% 0,100% 100%,0 100%)}.tq-t2 .tq-fl,.tq-pa .tq-fl{clip-path:polygon(0 0,100% 0,50% 100%)}
/* un étage : la couleur descend du seuil dans l'ouverture, en T */
.tq-et{display:block;position:relative;--ry:color-mix(in srgb,var(--c3) 62%,var(--champ));--rs:color-mix(in srgb,var(--sol) 70%,var(--nuit));background:repeating-conic-gradient(from 180deg at 100% 60px,var(--ry) 0 6deg,var(--champ) 6deg 15deg) 0 0/50% 100% no-repeat,repeating-conic-gradient(from 90deg at 0 60px,var(--rs) 0 6deg,var(--nuit) 6deg 15deg) 100% 0/50% 100% no-repeat}
.tq-pr{display:block}.tq-pr th{display:grid;grid-template-columns:minmax(0,1fr) var(--ba) minmax(0,1fr);align-items:center;min-height:88px;padding:10px 0;background:var(--fo);color:var(--encre);font:800 clamp(19px,1.8vw,28px)/1.1 var(--titre);letter-spacing:-.015em;box-shadow:inset 0 5px 0 var(--nuit),inset 0 -6px 0 var(--fl)}
.tq-t1,.tq-t2{display:flex;align-items:center;gap:12px}.tq-t1{justify-content:flex-end;padding:0 38px 0 var(--marge);text-align:right}.tq-t2{padding:0 var(--marge) 0 38px}
.tq-nx{display:flex;align-items:center;justify-content:center;gap:16px;padding:0 8px;font-size:clamp(23px,2.2vw,36px);line-height:1.02;letter-spacing:-.022em;text-wrap:balance}
.tq-nn{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:var(--papier);box-shadow:inset 0 0 0 4px var(--nuit),inset 0 0 0 7px var(--papier),inset 0 0 0 8.5px var(--b76)}.tq-nn::before{content:attr(data-n);font-size:28px;line-height:1;letter-spacing:0}
.tq-mur,.tq-bb{position:absolute;top:88px;bottom:0;left:calc(50% - var(--ba)/2);width:var(--ba);overflow:hidden}.tq-mur{z-index:0;background:var(--fo)}
.tq-mur::before{content:"";position:absolute;inset:0;background:var(--fc);clip-path:polygon(100% 0,100% 100%,30% 100%)}
.tq-bx{display:none;z-index:2}.tq-ba{position:absolute;top:0;bottom:0;left:0;width:50%;overflow:hidden;background:var(--champ)}.tq-bd{left:50%}.tq-ba::after{content:"";position:absolute;inset:0;box-shadow:inset -13px 0 0 var(--ciel),inset -16px 0 0 var(--b45)}.tq-bd::after{box-shadow:inset 13px 0 0 var(--ciel),inset 16px 0 0 var(--b45)}
.tq-ba::before{content:attr(data-n);position:absolute;z-index:1;top:min(40px,8vh);left:100%;translate:-50% 0;font:800 min(430px,64vh)/.8 var(--titre);color:var(--papier)}.tq-bd::before{left:0}
.tq-rg{position:relative;display:grid;grid-template-columns:minmax(0,1fr) var(--ba) minmax(0,1fr);grid-template-rows:auto auto;align-content:center;min-height:calc(var(--ba)*.35);padding:14px 0}.tq-gd{min-height:calc(var(--ba)*.5);padding:20px 0}
.tq-rg::before{content:"";position:absolute;inset:auto 0 0;height:3px;background:var(--b45);z-index:0}
.tq-rg>th{grid-column:1;padding:0 38px 0 var(--marge);text-align:right;font:inherit}.tq-no{display:block;color:var(--no,inherit);font:800 clamp(26px,2.6vw,42px)/1.02 var(--titre);letter-spacing:-.025em}.tq-gd .tq-no{font-size:clamp(34px,3.9vw,62px);line-height:1}.tq-lo2{font-size:clamp(23px,2.1vw,34px);line-height:1.06;text-wrap:balance}.tq-su{display:block;font-size:17px;line-height:1.3;font-weight:600;margin-top:5px}.tq-su a{color:inherit}
.tq-des{position:absolute;z-index:1;top:0;bottom:0;left:calc(50% - var(--ba)/2);width:var(--ba);overflow:hidden}
.tq-rg>td{font-size:clamp(17px,1.4vw,22px);line-height:1.3;font-weight:600;letter-spacing:-.008em;padding-top:10px;text-wrap:balance}.tq-gd>td{font-size:clamp(18px,1.8vw,29px);line-height:1.22;letter-spacing:-.012em}.tq-ou{grid-column:1;text-align:right;padding-right:38px;padding-left:var(--marge)}.tq-rg>.tq-pa{grid-column:3;grid-row:1/-1;align-self:center;padding:0 var(--marge) 0 38px}
.tq-rg td>.tq-fl{display:none}.tq-rg td>span:nth-child(2){display:inline-block;max-width:15em}.tq-pa{color:var(--sur-champ-2)}
/* la personne choisie sur le palier : son visage, du côté où sa phrase nomme l'outil */
.tq-md{display:none;place-items:center;width:62px;height:62px;border-radius:50%;overflow:hidden;background:var(--lum);box-shadow:inset 0 0 0 3px var(--nuit)}.tq-md svg{display:block;width:100%;height:100%;border-radius:50%;clip-path:circle(calc(50% - 3px))}
.tq-ou .tq-md{position:absolute;z-index:3;top:50%;left:calc(50% - var(--ba)/2);translate:-50% -50%}.tq-pa .tq-md{position:absolute;z-index:3;top:50%;left:calc(50% + var(--ba)/2);translate:-50% -50%;background:var(--b76)}
${[0, 1, 2, 3].map((j) => `.page:has(#tq-q${j}:checked) .tq-m${j}{display:grid}.page:has(#tq-q${j}:checked) .tq-p${j}{--no:var(--lum)}`).join('')}
.tq-fi{--anneau:var(--encre);display:flex;flex-wrap:wrap;gap:20px 48px;align-items:center;justify-content:space-between;padding:clamp(36px,5.4vh,56px) var(--marge);background:var(--tq-be);color:var(--encre);box-shadow:inset 0 5px 0 var(--nuit),inset 0 11px 0 var(--tq-be2)}.tq-fi p{flex:1 1 520px;font-size:clamp(19px,1.6vw,23px);line-height:1.4;font-weight:600;max-width:40em;margin:0;text-wrap:pretty}
@media (max-width:900px){
.tq-e{--ba:100%}
.tq-e0{gap:0 46px;padding:24px var(--marge) 18px}.tq-e0::before{left:calc(50% - 4px);width:8px;box-shadow:-6px 0 0 var(--ciel),6px 0 0 var(--ciel),-8px 0 0 var(--b45),8px 0 0 var(--b45)}.tq-e0 h2{gap:12px 46px;font-size:clamp(23px,6.6vw,52px)}.tq-h0{font-size:18px;padding:9px 16px;margin-bottom:8px}.tq-e0 p{font-size:16px;line-height:1.42;margin-top:14px}
.tq-et{background:none}.tq-pr th{grid-template-columns:1fr 1fr;gap:7px 0;min-height:0;padding:12px 0 11px;font-size:16px;letter-spacing:-.015em;white-space:nowrap}.tq-nx{grid-column:1/-1;grid-row:1;justify-content:flex-start;gap:11px;padding:0 var(--marge);font-size:25px}.tq-nn{width:40px;height:40px}.tq-nn::before{font-size:20px}.tq-t1{justify-content:flex-end;flex-direction:row-reverse;text-align:left;padding:0 0 0 var(--marge);gap:7px}.tq-t2{padding:0 0 0 14px;gap:7px}.tq-fl{width:13px;height:11px}
.tq-mur,.tq-md{display:none!important}
.tq-rg,.tq-gd{grid-template-columns:1fr 1fr;min-height:0;padding:0;background:linear-gradient(var(--nuit) 0 0) 100% 100%/50% 100% no-repeat,var(--champ)}.tq-rg::before{height:2px;z-index:2}
.tq-rg>th{position:relative;grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) 40%;align-items:center;align-content:stretch;gap:1px 0;min-height:74px;text-align:left;padding:0 0 0 var(--marge);background:var(--champ)}.tq-no{align-self:end}.tq-no:not(:has(+.tq-su)){grid-row:1/3;align-self:center}.tq-no,.tq-lo2{font-size:25px}.tq-lo2{font-size:21px;padding-right:10px}.tq-gd .tq-no{font-size:33px}.tq-su{align-self:start;margin:0;padding-right:10px;font-size:16px;line-height:1.24}
.tq-des{position:relative;grid-column:2;grid-row:1/3;left:auto;width:100%;height:100%;min-height:74px;background:var(--fo)}.tq-gd>th{min-height:108px;grid-template-columns:minmax(0,1fr) 54%}
.tq-rg>.tq-ou,.tq-rg>.tq-pa{grid-row:2;align-self:start;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;font-size:16px;line-height:1.3;letter-spacing:-.008em;padding:7px 8px 10px var(--marge);text-align:left;grid-column:1;text-wrap:pretty}.tq-rg>.tq-pa{grid-column:2;padding:7px 14px 10px 14px}.tq-rg td>.tq-fl{display:block;margin-top:4px;color:var(--lum)}.tq-rg .tq-pa>.tq-fl{color:var(--b64)}
.tq-fi{display:block;padding:23px var(--marge) 23px}.tq-fi .ctas{margin-top:14px}.tq-fi p{font-size:17px}
}
/* ── le voyage : les vantaux ferment l'écran, le linteau dit où l'on va */
.tq-vy{--lt:68px;--ba:clamp(340px,36vw,640px);--anneau:var(--encre);position:fixed;z-index:150;inset:0;padding-top:56px;overflow:clip;pointer-events:auto}.tq-vy[hidden]{display:none}.tq-vy::before{content:"";position:absolute;z-index:3;inset:0 0 auto;height:56px;background:var(--tq-be)}
.tq-vy .tq-lt{position:relative;z-index:2;height:var(--lt);background:var(--tq-be);box-shadow:inset 0 -5px 0 var(--tq-be2),0 3px 0 var(--nuit)}.tq-vy .tq-aig{transition:rotate .56s cubic-bezier(.45,0,.25,1.12)}
.tq-pl{position:relative;width:var(--ba);height:100%;margin:auto}.tq-lt .tq-cad{position:absolute;left:50%;bottom:3px;width:136px;translate:-50% 0}.tq-lt ol{list-style:none;position:absolute;left:50%;top:11px;display:flex;gap:7px;padding:0;margin:0 0 0 -232px}.tq-lt li:nth-child(4){margin-left:158px}.tq-lt .tq-b{--tb:46px}
.tq-vb{position:absolute;inset:56px 0 0}.tq-vb .tq-ba{width:calc(50% + .5px)}.tq-vb .tq-ba::before{top:calc(50% + 34px);translate:-50% -50%;font-size:min(640px,72vh)}.tq-vb .tq-ba::after{box-shadow:inset -13px 0 0 var(--ciel),inset -16px 0 0 var(--b45)}.tq-vb .tq-vd{left:auto;right:0}.tq-vb .tq-vd::before{left:0}.tq-vb .tq-vd::after{box-shadow:inset 13px 0 0 var(--ciel),inset 16px 0 0 var(--b45)}
@media (max-width:900px){.tq-vy{--lt:58px;--ba:100%}.tq-pl{display:flex;align-items:center;justify-content:space-between;max-width:430px;padding:0 var(--marge)}.tq-lt .tq-cad{position:static;translate:none;flex:none;width:96px;align-self:flex-end;margin-bottom:3px}.tq-lt .tq-ch{display:none}.tq-lt ol{position:static;margin:0;gap:4px}.tq-lt li:nth-child(4){margin-left:0}.tq-lt .tq-b{--tb:44px}.tq-vb .tq-ba::before{font-size:min(420px,92vw)}}
/* ── les vantaux d'un étage s'écartent quand il monte à l'écran */
@media (prefers-reduced-motion:no-preference) and (max-height:1600px){@supports (animation-timeline:view()){
.tq-et{view-timeline:--tqe block}.tq-rg{view-timeline:--tqr block}
.tq-bg{animation:tq-pg cubic-bezier(.45,0,.3,1) both;animation-timeline:--tqe;animation-range:cover 26vh cover 60vh}.tq-bd{animation:tq-pd cubic-bezier(.45,0,.3,1) both;animation-timeline:--tqe;animation-range:cover 26vh cover 60vh}@keyframes tq-pg{to{translate:-101% 0}}@keyframes tq-pd{to{translate:101% 0}}
@media (min-width:901px){.tq-bb{display:block}}
}}
`;
