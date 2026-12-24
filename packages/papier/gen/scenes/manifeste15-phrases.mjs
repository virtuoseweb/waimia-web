import { T } from './manifeste15-heros.mjs'; import { S, svg, p, tr, rail } from './manifeste15-bois.mjs'; import { scene } from './manifeste15-gens.mjs'; import { coup } from './manifeste15-peinture.mjs';
const C = T.constat, P = T.phrases;
const commun = (l) => { let k = 0; while (l.every((x) => x[k] === l[0][k])) k++; return l[0].lastIndexOf(' ', k - 1); }, K = commun(C.barrees);
export const constat = () => S('constat', 'mc', `${rail()}<h2 class="titre mt" id="t-constat">${C.h2}</h2><div class="pl b mc-i"><p>${C.texte[0]}</p></div>
<div class="mc-b" data-visuel>${C.barrees.map((t, i) => `<p class="pl mc-l mc-l${i + 1}${['', ' c', ' b'][i]}"><span>${t.slice(0, K)}</span> <s>${t.slice(K + 1)}</s>${tr(`t${i + 2}`, 'mc-x')}</p>`).join('')}</div>
<div class="mc-n pl"><p>${C.nette}</p>${tr('tq', 'mc-q')}${tr('tr', 'mc-r')}</div>
<div class="mc-s pl c">${C.suite.map((t) => `<p>${t}</p>`).join('')}</div>`);

const PETITS = new Set(['à', 'de', 'le', 'la', 'les', 'en', 'et', 'un', 'une', 'du', 'des', 'par', 'que', 'qui', 'pour', 'sur', 'nous', 'deux', 'votre']);
export const coupe = (t, max = 99) => { const w = t.split(' '), long = (x) => x.replace(/&[a-z]+;/g, '_').length, large = (L) => Math.max(...L.map(long)), cout = (L) => large(L) + L.slice(0, -1).reduce((s, x) => s + (PETITS.has(x.split(/\s|&nbsp;/).at(-1).toLowerCase()) ? 6 : 0) - (/,$/.test(x) ? 8 : 0), 0), mieux = (L) => L.reduce((a, b) => (cout(b) < cout(a) ? b : a));
  const deux = (m) => m.slice(1).map((_, i) => [m.slice(0, i + 1).join(' '), m.slice(i + 1).join(' ')]), d = mieux(deux(w)); return large(d) <= max ? d : mieux(deux(w).flatMap(([a, b]) => deux(b.split(' ')).map((x) => [a, ...x]))); };
const FENTES = [[108], [108], [64, 48], [86], [80, 48], [108], 0];
const robot = svg('0 0 150 96', `${p('mq-h0', 'M8 50C8 18 42 7 76 9C116 11 142 26 141 52C140 78 106 90 70 88C34 86 8 78 8 50Z')}${p('mq-h4', 'M34 26H116V74H34Z')}<g class="mq-ci">${p('mq-h1', 'M46 38H68V62H46ZM82 38H104V62H82Z')}${p('mq-h2', 'M52 44H62V56H52ZM88 44H98V56H88Z')}</g>`, 'mq-oe');
const brosseau = svg('0 0 92 84', `${p('mg-ma', 'M0 37H46V47H0Z')}${p('mg-vi', 'M42 32H52L58 3H68V81H58L52 52H42Z')}${p('mg-pe', 'M68 3H82L87 13L81 24L89 36L82 47L88 58L81 69L86 81H68Z')}`, 'mq-br', ' preserveAspectRatio="none"');
const phrase = (c, i) => { const k = ['', ' b', ' c'][i % 3], q = FENTES[i];
  const nb = (x) => x.replace(/&[a-z]+;/g, '_').length, ligne = (x, a, L) => { const m = x.replace(/&[a-z]+;/g, '_').length > 22 ? coupe(x) : [x]; return `<span class="d" style="--n:${nb(x)};--m:${a ? nb(L[0]) : 0}">${m.map((y, j) => `<span class="t" style="--n:${nb(y)}">${y}${tr((a + j) % 2 ? 'tx' : 'ty', 'mq-y')}</span>`).join(' ')}${tr(a % 2 ? 'ty' : 'tx', 'mq-x')}</span>`; };
  return `<li class="mq-l"><label class="mq-p pl${k}"><input type="checkbox" id="mq${i + 1}"${i ? '' : ' checked'}><s class="mq-t">${coupe(c.t, 27).map(ligne).join(' ')}</s></label>${brosseau}<div class="mq-d"><p class="mq-n" data-l="${P.libelles.nous}">${c.nous}</p><p class="mq-c" data-l="${P.libelles.cout}">${c.cout}</p>${svg('-98 -214 200 216', scene(i), 'mq-s')}</div><span class="mq-r${q ? '' : ' seul'}" style="${q ? `--q:${q[0]};--qh:${q[1] || 0}` : '--q:0;--qh:0'}" aria-hidden="true">${q ? `<span class="pl${k}"${q[1] ? '' : ' hidden'}></span><span class="pl${['', ' b', ' c'][(i + 1) % 3]}"></span>` : `<span class="pl${k}">${robot}</span>`}</span></li>`; };
const pot = svg('0 0 120 150', `${p('mp-an', 'M18 52C18 2 102 2 102 52')}${p('mp-co', 'M14 50H106L98 146H22Z')}${p('mp-et', 'M17.500 78H102.500L99.500 118H20.500Z')}${p('mp-pe', 'M10 42H110V56H10ZM24 54H36V98a6 6 0 0 1 -12 0ZM88 54H94V68a3 3 0 0 1 -6 0Z')}${p('mp-bo', 'M10 42a50 9 0 0 0 100 0a50 9 0 0 0 -100 0Z')}`, 'mp');
const BATONS = [[26, 12, 22, 128], [58, 8, 60, 132], [92, 14, 88, 126], [124, 9, 128, 130], [2, 108, 152, 30], [196, 12, 192, 128], [230, 9, 234, 131]];
const batons = svg('0 0 262 140', BATONS.map(([x0, y0, x1, y1], i) => `<path class="mq-b0" d="M${x0} ${y0}L${x1} ${y1}"/><path class="mq-b mq-b${i + 1}" d="${coup({ pts: [[x0, y0], [(x0 + x1) / 2 + (i % 2 ? 3 : -3), (y0 + y1) / 2], [x1, y1]], l: 15, g: 210 + i * 9, deb: 5, fin: 16, sec: [.1, .5], nb: 6 })}"/>`).join(''), 'mq-tas');
export const phrases = () => S('phrases', 'mq', `${rail('mq-r1')}${rail('mq-r2')}<h2 class="titre mt" id="t-phrases">${pot}${P.h2}</h2><div class="pl b mq-i"><p>${P.intro}</p></div>
<div class="mq-e pl c" aria-hidden="true"><span>${P.libelles.nous}</span><span>${P.libelles.cout}</span></div>
<ul class="mq-u" data-visuel>${P.choix.map(phrase).join('')}</ul>
<div class="mq-f pl c">${batons}<p>${P.compte.aucune}</p><p>${P.compte.toutes.replace('Racontez-nous', '<span class="nb">Racontez-nous</span>')}</p></div>`);

export const cssPhrases = `
.mc-i{padding-block:20px 26px}.page .mc-i p{font-size:21px;max-width:44em}
.mc-b{position:relative;padding-bottom:calc(84*var(--v));background:linear-gradient(var(--lum) 0 calc(100% - 100*var(--v)),var(--bo2) 0)}
.page .mc-l{max-width:none;font-family:var(--titre);font-weight:var(--gr);font-size:calc(66*var(--v));line-height:1;letter-spacing:-.03em;white-space:nowrap;padding-block:calc(20*var(--v)) calc(22*var(--v));color:var(--t);transform-origin:var(--rl) 50%;box-shadow:inset 0 2px 0 var(--ar),0 calc(8*var(--v)) 0 color-mix(in oklab,var(--bo) 62%,var(--avant))}
.mc-l{rotate:var(--a)}.mc-l1{--a:1.1deg}.mc-l2{--a:2.1deg}.mc-l3{--a:3.1deg}
.mc-x{left:var(--rl);width:calc(var(--marge) - var(--rl) + 1326*var(--v));top:calc(50% - 12*var(--v));height:calc(30*var(--v))}
.mc-n{--fl:9px;padding-block:calc(52*var(--v)) calc(56*var(--v))}.page .mc-n p{max-width:none;padding-right:calc(60*var(--v));font-family:var(--titre);font-weight:var(--gr);font-size:calc(50*var(--v));line-height:1.16;letter-spacing:-.024em;color:var(--t);text-wrap:balance}
.mc-q{left:var(--rl);right:calc(var(--marge) - 30px);top:0;bottom:0}.mc-r{display:none}
.mc-s{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,5vw,84px);padding-block:34px 52px}.mc-s p{font-size:19px}

/* le pot de peinture est la lettrine : le trait s'y recharge, puis repart */
.mp{float:left;width:auto;height:calc(2.48*var(--tt) - 14px);margin:4px .22em 0 calc(var(--rl) + var(--rw)/2 - var(--marge) - .2em)}.mp-an{fill:none;stroke:var(--clair);stroke-width:4}.mp-co{fill:var(--b76)}.mp-et{fill:var(--papier)}.mp-pe{fill:var(--pe)}.mp-bo{fill:var(--mi)}
.mq .mq-r1{bottom:auto;height:calc(.8*var(--tt))}.mq .mq-r2{top:calc(2.4*var(--tt));z-index:4}
.mq-i{padding-block:18px 26px}.page .mq-i p{font-size:21px;max-width:44em}@media (min-width:901px){.page .mq-i p{text-wrap:balance}}
.mq{--pw:max(47vw,var(--marge) + min(39.8vw,639px) + 26px);--md:max(min(64px,var(--marge)),var(--marge) - 150px)}
.mq-e{display:grid;padding-block:14px 12px;padding-right:var(--md);font-weight:700;font-size:18px;white-space:nowrap}.mq-e span:first-child{grid-column:2}
.mq-e{grid-template-columns:calc(var(--pw) - var(--marge)) minmax(0,1.26fr) minmax(0,1.04fr) clamp(116px,12.4vw,184px);gap:0 28px}
/* les sept planches : à gauche la phrase, à droite ce que la planche cache */
.page .mq-u{list-style:none;padding:0;background:var(--lum)}
.mq-l{position:relative;display:grid;grid-template-columns:var(--pw) minmax(0,1fr);min-height:calc(172*var(--v));--reste:calc(100% - var(--marge) + var(--rl) + 4px)}
.mq-p{--cm:97.500%;z-index:3;display:flex;align-items:center;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Cpath stroke='%23fff' stroke-width='2' d='M3 5L15 3L22 12L41 34L35 40L14 20L4 15Z'/%3E%3C/svg%3E") 4 6,pointer;padding-block:14px 18px;padding-right:18px;transform-origin:var(--rl) 50%;touch-action:pan-y;user-select:none;-webkit-user-select:none}.mq-p input{position:absolute;opacity:0;width:44px;height:44px;left:var(--marge);top:50%;translate:0 -50%;margin:0;pointer-events:none}
.mq-t{font-family:var(--titre);font-weight:var(--gr);font-size:min(3.05vw,49px);line-height:1.13;letter-spacing:-.028em;color:var(--t)}.mq-t .d{position:relative;display:block;width:fit-content;white-space:nowrap}
.mq-br{display:none}:is(.mq-x,.mq-y){clip-path:inset(-60% -6% -60% 0 round 0 11px 11px 0)}.mq-x{left:calc(var(--rl) - var(--marge));right:-14px;top:.46em;height:.4em}.mq-y{display:none}
.mq-d{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1.26fr) minmax(0,1.04fr) clamp(116px,12.4vw,184px);gap:0 28px;align-items:center;padding:14px var(--md) 14px 28px;background:var(--lum);border-bottom:var(--fl) solid var(--fe);color:var(--encre)}.page .mq-d p{color:var(--encre);font-size:18px;line-height:1.4;text-wrap:pretty}.page .mq-d .mq-c{font-weight:700}
/* les poteaux du chantier séparent le risque, le prix et la personne */
@media (min-width:1101px){.mq-d{overflow:clip}.mq-c{position:relative}.mq-c::after,.mq-d::after{content:"";visibility:visible;position:absolute;top:-200px;bottom:-200px;left:-21px;width:calc(11*var(--v));background:color-mix(in oklab,var(--lum) 70%,var(--objet-2))}.mq-d::after{left:auto;right:calc(var(--md) + clamp(116px,12.4vw,184px) + 6px)}}
.mq-d{--lien-s:var(--encre)}.mq-s{align-self:end;justify-self:end;width:100%;height:calc(166*var(--v));margin:-10px 0 -14px}
.mq-r{position:absolute;z-index:2;left:var(--pw);right:0;top:0;bottom:0;pointer-events:none;overflow:clip}.mq-r .pl{position:absolute;inset:0 0 calc((var(--q) + var(--qh))*var(--v));background:radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) 3% 50%/9px 9px no-repeat,radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) 50% 50%/9px 9px no-repeat,radial-gradient(circle,var(--cl) 0 3.4px,#0000 4px) 97% 50%/9px 9px no-repeat,var(--pb,var(--bo))}.mq-r .pl+.pl{top:auto;bottom:0;height:calc(var(--q)*var(--v))}.mq-r.seul .pl{bottom:0}
.mq-l:has(:checked) .mq-r{visibility:hidden}.mq-l:not(:has(:checked)) :is(.mq-x,.mq-y){clip-path:inset(6% var(--reste) 6% 0 round 0 11px 11px 0)}.mq-l:not(:has(:checked)) .mq-d p{visibility:hidden}.mq-l:not(:has(:checked),.tire) :is(.d+.d .mq-x,.d+.d .mq-y,.t+.t .mq-y){clip-path:inset(6% 100% 6% 0 round 0 11px 11px 0)}.mq-l:has(:checked) .mq-p{rotate:1.3deg}
.mq-p::after{content:"";position:absolute;left:100%;top:0;bottom:0;width:calc(100vw - var(--pw))}.mq-l:has(:checked) .mq-p::after{content:none}
.mq-p:has(:focus-visible){outline:4px solid var(--papier);outline-offset:-6px}
.mq-oe{position:absolute;top:50%;right:calc(var(--md) + 20px);height:min(64%,112px);width:auto;translate:0 -50%}.mq-h0{fill:var(--lum);stroke:var(--mi);stroke-width:5}.mq-h1{fill:var(--papier)}.mq-h2{fill:var(--encre)}.mq-h4{fill:var(--mi)}
.mq-f{display:grid;grid-template-columns:min(21vw,290px) minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center;padding-block:26px 30px}.page .mq-f p{font-size:21px;font-weight:700;text-wrap:balance}.mq-tas{width:100%;height:auto}.mq-b{fill:var(--pe)}.mq-b0{fill:none;stroke:var(--ar);stroke-width:3;stroke-dasharray:3 7}.nb{white-space:nowrap}${[1, 2, 3, 4, 5, 6, 7].map((i) => `.mq:not(:has(#mq${i}:checked)) .mq-b${i}{visibility:hidden}`).join('')}
/* tablette et téléphone : la planche prend toute la largeur, la réponse s'ouvre dessous */
@media (max-width:1100px){
.mq-e,.mq-r{display:none}.mq-p::after{content:none}
.mq-p,.mq-br{grid-area:1/1}.mq-d{grid-area:2/1}
.mq-br{display:block;z-index:5;align-self:center;justify-self:start;width:92px;height:70%;margin-left:-52px;translate:-60px 0;visibility:hidden;pointer-events:none}.mq-l:has(:checked) .mq-br{translate:calc(100vw + 60px) 0}
.mq-l:has(:checked)+.mq-l:not(:has(:checked)) .mq-br{visibility:visible;translate:0 0}.mq-l:has(:checked)+.mq-l:not(:has(:checked)) .mq-t{translate:max(0px,48px - var(--marge)) 0}
.mq-u .mq-l.tire:not(:has(:checked)) .mq-br.mq-br{visibility:visible;translate:calc(var(--bx) - 38px) 0}.mq-l:not(:has(:checked)) .mq-s{visibility:hidden}
.mq-l{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 0fr;min-height:0}.mq-l:has(:checked){grid-template-rows:auto 1fr}
.mq-p{padding-block:18px 24px}.mq-t{font-size:4vw;line-height:1.16}.mq-t .d{display:inline-block}
.mq-d{grid-template-columns:minmax(0,1.26fr) minmax(0,1.04fr) 150px;min-height:0;overflow:clip;padding:4px var(--marge);align-items:start}.mq-l:has(:checked) .mq-d{padding:26px var(--marge) 16px}.mq-s{height:140px;margin:0 0 -16px}
.mq-d p::before{content:attr(data-l);display:block;font-weight:700;font-size:16px;margin-bottom:2px}.mq-c::before{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
}
@media (max-width:700px){
.page :is(.mc-i,.mq-i) p{font-size:18px}.mc-b{padding-bottom:30px;background:linear-gradient(var(--lum) 0 calc(100% - 38px),var(--bo2) 0)}
.page .mc-l{font-size:min(7.3vw,40px);line-height:1.1;padding-block:12px 16px}.mc-l :is(span:first-child,s){display:block}.mc-l1{--a:1.4deg}.mc-l2{--a:2.6deg}.mc-l3{--a:3.8deg}
.mc-x{width:auto;right:10px;top:calc(12px + 1.5em);height:.4em}
.page .mc-n p{font-size:clamp(25px,7.1vw,36px);padding:0 14px 0 4px;text-wrap:pretty}.mc-n{padding-block:40px 46px}.mc-q{display:none}.mc-r{display:block;left:var(--rl);right:4px;top:4px;bottom:6px}
.mc-s{grid-template-columns:minmax(0,1fr);gap:18px;padding-block:26px 36px}.page .mc-s p{font-size:18px}
.mq-p{padding-block:14px 18px}.mq-t{font-size:min(8vw,44px);line-height:1.1}.mq-t .d{display:block;width:auto}.mq-t .t{position:relative;display:block;width:fit-content}.mq-x{display:none}.mq-y{display:block;left:calc(var(--rl) - var(--marge));right:-8px;top:.44em;height:.4em}
.mq-d{grid-template-columns:minmax(0,1fr) 104px;gap:12px 14px;align-items:center}.mq-l:has(:checked) .mq-d{padding:22px var(--marge) 16px}.mq-n{grid-column:1/-1}.mq-c{grid-column:1}.mq-s{height:124px}
.mq-f{grid-template-columns:minmax(0,1fr);gap:14px}.mq-tas{width:230px}
}
`;
