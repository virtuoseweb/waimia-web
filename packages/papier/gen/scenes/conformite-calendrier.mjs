// Le calendrier de /conformite-ia : une route vue du dessus. La ligne jaune est peinte jusqu'à aujourd'hui, la suite n'est encore qu'à la craie.
import { teinte } from '../../kit-v15/teintes.mjs'; import { riche } from '../../kit-v15/textes.mjs';
import { n, peintre } from './conformite-sol.mjs';
const aujourdhui = () => new Date().toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });

const PEINTRE = `<svg class="cf-ro cf-bu" viewBox="-30 -190 200 214" aria-hidden="true" focusable="false">${peintre({ R: [0, 0], travers: [18, 0], pied: [104, 16], e: .58, r: 9 })}</svg>`;
// au téléphone la route n'a plus la largeur d'un homme : il reste le rouleau, vu du dessus, son manche vers le bas
const SEUL = `<svg class="cf-ro cf-te" viewBox="-24 -14 48 84" aria-hidden="true" focusable="false"><path class="cf-tige" d="M17 0H22V22H0V32"/><path class="cf-manche" d="M0 34V64"/><path class="cf-manchon" d="M-17 0H17" stroke-width="17"/><path class="cf-poil" d="M-17 -4H17M-17 4H17"/></svg>`;
export const calendrier = { fond: 'nuit', h: [1700, 1500], rend: (s, { nom, paras }) => {
  const l = s.liste, ici = aujourdhui(), k = Math.max(1, l.filter((e) => e.iso <= ici).length);
  return `<section class="s sombre cf-voie cf-cal" id="${s.id}" aria-labelledby="t-${s.id}" style="${teinte(nom, 'nuit')}" data-visuel><div class="cf-ct"><h2 class="titre" id="t-${s.id}">${riche(s.h2)}</h2><p class="cf-lg"><span class="cf-l1">${s.mots.peint}</span> <span class="cf-l2">${s.mots.craie}</span></p></div>
<div class="cf-route" style="--k:${k};--q:${l.length}"><ol>${l.map((e, i) => `<li data-le="${e.iso}"${i < k ? ' class="cf-fait"' : ''}><p class="cf-date"><span>${s.mots.depuis}</span><span>${s.mots.des}</span> <time datetime="${e.iso}">${riche(e.date).replace(/ ?(\d{4})$/, ' <b>$1</b>')}</time></p><div class="cf-dit"><h3>${riche(e.t)}</h3>${paras(e.d)}</div></li>`).join('')}</ol>
<p class="cf-auj" aria-hidden="true"><b>${s.mots.ici}</b></p><div class="cf-pe" aria-hidden="true"><div class="cf-pi">${PEINTRE}${SEUL}</div></div></div></section>`; } };
// une date passe sans attendre la prochaine mise en ligne
export const jsCalendrier = `(()=>{const r=document.querySelector('.cf-route');if(!r)return;const j=new Date().toLocaleDateString('fr-CA',{timeZone:'Europe/Paris'});let k=0;r.querySelectorAll('[data-le]').forEach((l)=>{const f=l.dataset.le<=j;l.classList.toggle('cf-fait',f);k+=f});r.style.setProperty('--k',Math.max(1,k))})();`;

export const cssCalendrier = `
/* la route entre par le haut de la section et sort par le bas : elle ne s'arrête pas au texte. Trois colonnes : ce qui se lit à gauche, la route, le reste */
.cf-voie{--fs:var(--fond);--route:var(--loin);--ligne:var(--clair);--rl:clamp(176px,16vw,236px);--lx:calc(var(--rl)*.25);--lp:26px;--col:minmax(0,.42fr) var(--rl) minmax(0,1fr);--gx:clamp(24px,3.2vw,52px);--rx:calc(var(--marge) + (100vw - 2*var(--marge) - 2*var(--gx) - var(--rl))*.29577 + var(--gx));padding-block:0;overflow:clip}
.cf-voie::before{content:"";position:absolute;inset:0 auto 0 var(--rx);width:var(--rl);background:linear-gradient(90deg,var(--ligne) 0 6px,#0000 0 calc(100% - 6px),var(--ligne) 0) 12px 0/calc(100% - 24px) 100% no-repeat,var(--route)}
.cf-ct,.cf-route{display:grid;grid-template-columns:var(--col);column-gap:var(--gx);position:relative}
.cf-ct{padding:clamp(64px,11vh,120px) 0 clamp(34px,6vh,62px);align-items:end}.cf-ct>h2{grid-column:3;grid-row:1;max-width:12em}.cf-ct>.cf-dit h2{max-width:13em;margin-bottom:8px}.cf-lg{grid-column:1;grid-row:1;display:grid;gap:12px;font-size:var(--petit);line-height:1.35}.cf-lg span{display:flex;align-items:center;gap:14px;justify-content:flex-end;text-align:right}.cf-lg span::after{content:"";flex:none;width:44px;height:12px;background:var(--detail)}.cf-lg .cf-l2::after{background:repeating-linear-gradient(90deg,var(--clair) 0 9px,#0000 0 15px);height:4px;opacity:.75}
.cf-route{padding-bottom:clamp(72px,12vh,130px)}.cf-route>ol{grid-column:1/-1;grid-row:1/span var(--q);display:grid;grid-template-columns:subgrid;grid-template-rows:subgrid;list-style:none;padding:0}.cf-route li{grid-column:1/-1;display:grid;grid-template-columns:subgrid;padding-block:clamp(20px,3.4vh,36px);position:relative}
.cf-route li::before{content:"";grid-column:2;grid-row:1;height:14px;margin:18px 24px 0 calc(var(--lx) + 26px);background:var(--clair)}.cf-route li:not(.cf-fait)::before{background:repeating-linear-gradient(90deg,var(--clair) 0 12px,#0000 0 20px);height:4px;margin-top:23px;opacity:.7}
/* ce qui vient : le trait n'est encore qu'à la craie */
.cf-route li:not(.cf-fait)::after{content:"";position:absolute;top:0;bottom:0;left:calc(var(--rx) - var(--marge) + var(--lx) - 2px);width:4px;background:repeating-linear-gradient(var(--clair) 0 16px,#0000 0 28px);opacity:.6}.cf-route li:last-child::after{bottom:-40vh}
.cf-date{grid-column:1;grid-row:1;display:grid;justify-items:end;align-content:start;text-align:right;line-height:1.1;max-width:none!important}.cf-date>span{font-size:var(--petit);margin-bottom:5px}li.cf-fait .cf-date>span+span,li:not(.cf-fait) .cf-date>span:first-child{display:none}.cf-date time{font-family:var(--titre);font-weight:800;font-size:clamp(27px,2.7vw,42px);line-height:1.02;letter-spacing:-.022em;color:var(--t)}.cf-date b{display:block;color:var(--detail)!important;font-weight:800!important}li:not(.cf-fait) .cf-date b{color:var(--clair)!important}
.cf-dit{grid-column:3;grid-row:1;display:grid;gap:8px;align-content:start}.cf-dit h3{padding-top:3px}
/* aujourd'hui : la barre jaune qui coupe la route, là où le peintre s'arrête */
.cf-route li.cf-fait:has(+li:not(.cf-fait)){padding-bottom:clamp(132px,18vh,176px)}
.cf-auj{grid-column:1/3;grid-row:1/span var(--k);align-self:end;display:grid;grid-template-columns:subgrid;align-items:center;margin-bottom:clamp(30px,5vh,48px)!important;max-width:none!important}.cf-auj b{justify-self:end;font-family:var(--titre);font-weight:800;font-size:clamp(23px,2.1vw,31px);line-height:1.1;letter-spacing:-.018em;color:var(--nuit)!important;background:var(--detail);padding:7px 14px 9px}.cf-auj::after{content:"";grid-column:2;height:12px;margin:0 24px 0 calc(var(--gx)*-1);background:var(--detail)}
.cf-pe{grid-column:2;grid-row:1/span var(--k);position:relative;margin:26px 0 clamp(50px,7.400vh,74px) var(--lx);width:0;pointer-events:none}.cf-pi{position:sticky;top:56vh;height:0}.cf-pi::before{content:"";position:absolute;left:calc(var(--lp)/-2);bottom:0;width:var(--lp);height:500vh;background:var(--detail)}
.cf-ro{position:absolute;overflow:visible}.cf-ro.cf-bu{width:200px;height:214px;left:-30px;top:-190px}.cf-ro.cf-te{display:none}
.cf-cal .tg-bas{fill:var(--b64)}.cf-cal .cf-om{stroke:var(--avant)}
@media (prefers-reduced-motion:reduce){.cf-pe{display:grid;align-content:end}.cf-pi{position:relative;top:0}}
@media (max-width:900px){.cf-voie{--rl:58px;--lx:29px;--lp:14px;--gx:18px;--col:var(--rl) minmax(0,1fr);--rx:var(--m0)}
.cf-voie::before{background:linear-gradient(90deg,var(--ligne) 0 3px,#0000 0 calc(100% - 3px),var(--ligne) 0) 5px 0/calc(100% - 10px) 100% no-repeat,var(--route)}
.cf-ct{padding:56px 0 26px;row-gap:16px}.cf-ct>h2,.cf-lg,.cf-ct>.cf-dit{grid-column:2;grid-row:auto}.cf-lg{gap:7px}.cf-lg span{display:grid;grid-template-columns:44px minmax(0,1fr);text-align:left}.cf-lg span::after{grid-column:1;grid-row:1}
.cf-route li{padding-block:15px;row-gap:9px}.cf-route li::before{grid-column:1;grid-row:1;margin:12px 5px 0 36px;height:7px}.cf-route li:not(.cf-fait)::before{height:3px;margin-top:14px;background:repeating-linear-gradient(90deg,var(--clair) 0 4px,#0000 0 7px)}.cf-route li:not(.cf-fait)::after{left:calc(var(--lx) - 1.500px);width:3px}
.cf-date{grid-column:2;grid-row:1;display:flex;flex-wrap:wrap;gap:0 .4em;align-items:baseline;text-align:left}.cf-date>span{margin:0;width:100%}.cf-date time{font-size:25px}.cf-date b{display:inline}.cf-dit{grid-column:2;grid-row:2;gap:5px}.cf-dit h3{font-size:20px}
.cf-route li.cf-fait:has(+li:not(.cf-fait)){padding-bottom:92px}.cf-auj{grid-column:1/-1;grid-template-columns:subgrid;margin-bottom:30px!important}.cf-auj b{grid-column:2;grid-row:1;justify-self:start;font-size:22px}.cf-auj::after{grid-column:1;grid-row:1;height:8px;margin:0 calc(var(--gx)*-1) 0 9px}
.cf-pe{grid-column:1;margin:14px 0 48px var(--lx)}.cf-pi{top:46vh}.cf-ro.cf-bu{display:none}.cf-ro.cf-te{display:block;width:48px;height:84px;left:-24px;top:-14px}}
`;
