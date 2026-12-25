import { corps, mains } from './technologies16-gens.mjs'; import { svg, bouton, larg, nu } from './technologies16-cabine.mjs';
export const question = (h) => { const W = nu(h).split(' '), ok = W.map((m, i) => i > 1 && /^(?:dans|quand|avec|sans|pour|après|pendant)$/i.test(m) ? i : 0).filter(Boolean), i = ok[0]; if (!i) return { h, v: larg(h) }; const m = h.split(' '), a = m.slice(0, i).join(' '), b = m.slice(i).join(' '); return { h: `<span>${lie(a)}</span> <span>${lie(b)}</span>`, v: Math.max(larg(a), larg(b)) }; };
export const lie = (t) => t.replace(/ (à|de|du|des|le|la|les|un|une|en|et|au|aux|par|pour|sur) (?=\S)/gi, ' $1&nbsp;');
export const tient = (t) => chiffre(t).replace(/ (il|on) y (?=\S)/g, ' $1&nbsp;y&nbsp;').replace(/(?<!\p{L})(\p{L}{2,8}) à (\1)(?!\p{L})/gu, '$1&nbsp;à&nbsp;$2').replace(/ (à|en|au|aux|et|ou|y) (?=\S)/gi, ' $1&nbsp;');
export const chiffre = (t) => t.replace(/(^|\s)(à|de|dès|sous) (?=\d)/giu, '$1$2&nbsp;');
export const phrases = (t) => t.split(/(?<=\.)\s+(?=[A-ZÀ-Ý])/);
export const pancarte = (a, b, c = '') => `<span class="tq-qp${c}" style="--lo:${larg(b).toFixed(2)}">${a ? `<span class="tq-q1">${a}</span> ` : ''}<span class="tq-q2">${b}</span></span>`;
export const palier = ({ R, qui, ETAGES, vers, suite }) => { const q0 = question(R.h2); return `<section class="tq-r" id="repreneur"><div class="tq-r0"><h2 id="repreneur-t">${q0.h}</h2><p>${R.intro}</p></div>
<div class="tq-rp" role="radiogroup" aria-labelledby="repreneur-t">${qui.map((q, i) => `<div class="tq-q" id="cas-${i + 1}"><input class="tq-in" type="radio" name="tq-cas" id="tq-q${i}"><label class="tq-qg" for="tq-q${i}"><span class="tq-qc" aria-hidden="true"></span><span class="tq-qb">${corps(i)}${pancarte(R.libelles.prenons, q.outil)}${mains(i)}</span></label><h3 class="tq-q3"><label for="tq-q${i}"><span class="tq-rd" aria-hidden="true"></span><span>${lie(q.t)}</span></label></h3>
<div class="tq-qx" data-o="${nu(q.outil)}"><p class="tq-oui">${tient(q.prenons)}</p><p class="tq-non"><b>${R.libelles.laissons}</b> ${tient(q.laissons)}</p><div class="tq-va">${vers(q).map((e) => `<a href="${ETAGES[e].ancre}">${bouton(e)}<span>${ETAGES[e].nom}</span></a>`).join('')}</div></div></div>`).join('')}</div>
<p class="tq-re">${phrases(suite).map((x) => `<span>${tient(x)}</span>`).join(' ')}</p></section>`; };

const ICONE = [
  '<path class="mu-a" d="M10 6H38L48 16V58H10Z"/><path class="mu-t" d="M18 24H40M18 33H40M18 42H32"/><path class="mu-u" d="M38 6V16H48Z"/>',
  '<path class="mu-a" d="M6 10H52V54H6Z"/><path class="mu-t" d="M14 21L18 25L25 17M14 38L18 42L25 34M32 21H44M32 38H44"/>',
  '<g class="mu-c"><path class="mu-l" d="M14 42C14 22 18 12 29 12C40 12 44 22 44 42L50 48H8Z"/><circle class="mu-n" cx="29" cy="9" r="4"/></g><path class="mu-n" d="M22 51a7 6 0 0 0 14 0Z"/>'];
const compteur = (i) => svg('0 0 120 84', `<path class="mu-b" d="M8 4H112a4 4 0 0 1 4 4V76a4 4 0 0 1 -4 4H8a4 4 0 0 1 -4 -4V8a4 4 0 0 1 4 -4Z"/><path class="mu-v" d="M16 14H104V46H16Z"/><path class="mu-d" d="M22 30H98"/><path class="mu-r" style="--i:${i}" d="M52 27h14v6h-14Z"/><path class="mu-t" d="M34 62H86M44 70H76"/>`, 'mu-cp');
export const mur = ({ R, qui }) => { const P = R.passation, K = R.comptes, A = R.avis; return `<div class="tq-m"><div class="tq-mn1"><h3>${P.h3}</h3><div class="tq-gq" aria-hidden="true">${qui.map((q, i) => `<span class="tq-gq${i}">${corps(i)}${mains(i)}</span>`).join('')}</div><dl>${P.lignes.map(([a, b], i) => `<div class="tq-mg tq-mg${i}">${svg('0 0 58 62', ICONE[i], 'mu-i')}<dt>${a}</dt> <dd>${tient(b)}</dd></div>`).join('')}</dl><p class="tq-av"><q>${A.texte.replace(/[«»]/g, '').replace(/^(?:\s|&nbsp;)+|(?:\s|&nbsp;)+$/g, '')}</q> <span>${A.nom}</span></p></div>
<div class="tq-mk" role="radiogroup" aria-labelledby="comptes-t"><h3 id="comptes-t">${K.h3}</h3><div class="tq-mo2">${K.choix.map((c, i) => `<label class="tq-ml" for="tq-n${i}"><input class="tq-ni" type="radio" name="tq-nom" id="tq-n${i}"${i ? '' : ' checked'}><span class="tq-rd" aria-hidden="true"></span><b>${c.t}</b><span class="tq-mp">${tient(c.p)}</span></label>`).join('')}</div>
<div class="tq-arm" data-visuel><p class="tq-nm">${K.choix.map((c, i) => `<span class="tq-nm${i}">${c.nom}</span>`).join(' ')}</p><ul>${K.postes.map(([a, b], i) => `<li>${compteur(i)}<b>${a}</b> <span>${b}</span></li>`).join('')}</ul><p class="tq-mt1">${K.note}</p></div><p class="tq-md1">${tient(K.detail)}</p></div></div>`; };

export const cssPalier = `
/* ── le palier ── --e : un pixel du dessin des gens ; --hc : ce que le comptoir garde toujours visible */
.tq-ouv{--ec:clamp(12px,1.6vw,26px);--mp:min(var(--marge),max(64px,calc((100vw - 1560px)/2)));--hc:108px;--pa:min(3.2vh,36px);--pb:min(2.2vh,25px);--fq:min(calc((100vw - 2*var(--marge))/var(--lq0,11.9)),11.2vh,118px);--ht:calc(56px + var(--pa) + var(--pb) + 1.94*var(--fq));--e:min(calc((100vw - 2*var(--mp) - 3*var(--ec))/4/328),max(.5px,calc((100vh - var(--ht) - var(--hc))/452)));--bs:calc(var(--hl) + var(--vy) + 10px - var(--ht) - 28*var(--e))}
.tq-r{position:relative;padding:0;background:var(--lum);color:var(--encre)}
.tq-r0{position:relative;z-index:2;padding:calc(56px + var(--pa)) var(--marge) var(--pb)}.tq-r0 h2{margin:0;max-width:none;font-size:var(--fq);line-height:.97;letter-spacing:-.022em}.tq-r0 h2 span{display:block;white-space:nowrap}
.tq-r0 p{position:absolute;right:var(--marge);bottom:calc(var(--pb) + .14*var(--fq));margin:0;font-size:clamp(18px,1.9vw,30px);line-height:1.15;font-weight:700;letter-spacing:-.012em}
.tq-rp{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:auto auto 1fr;column-gap:var(--ec);padding:0 var(--mp);overflow:clip}
.tq-rp::before{content:"";position:absolute;inset:calc(452*var(--e)) 0 0;z-index:1;background:var(--champ);box-shadow:inset 0 5px 0 var(--nuit),inset 0 14px 0 var(--b45)}
.tq-q{display:grid;grid-row:1/-1;grid-template-rows:subgrid;position:relative;color:var(--sur-champ);--anneau:var(--sur-champ)}
.tq-in,.tq-ni{position:absolute;opacity:0;width:1px;height:1px}.tq-in{top:calc(452*var(--e))}
.tq-qg{position:relative;display:block;height:calc(452*var(--e));cursor:pointer;color:var(--nuit)}
/* sa lampe : un rond de lumière par personne */
.tq-qc{position:absolute;inset:-60px calc(-.5*var(--ec)) 0;background:var(--cone);clip-path:polygon(34% 0,66% 0,100% 100%,0 100%);transition:opacity .25s}
.tq-qb{position:absolute;left:50%;bottom:0;width:calc(328*var(--e));height:calc(440*var(--e));translate:-50% 0;transition:transform .3s cubic-bezier(.3,1.5,.5,1)}.tq-qb>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.tq-qp{position:absolute;left:calc(16*var(--e));right:calc(16*var(--e));bottom:calc(-16*var(--e));height:calc(146*var(--e));display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:calc(14*var(--e));background:var(--papier);border-radius:calc(7*var(--e));box-shadow:inset 0 0 0 max(3px,calc(4.5*var(--e))) var(--nuit),calc(-8*var(--e)) calc(5*var(--e)) 0 var(--tq-be2);color:var(--nuit);font-family:var(--titre);transition:background-color .25s}
.tq-q1{font-size:max(16px,calc(17*var(--e)));font-weight:600;line-height:1.1}.tq-q2{font-size:min(calc((296*var(--e) - 34px)/var(--lo)),calc(84*var(--e)));font-weight:800;letter-spacing:-.025em;line-height:1;white-space:nowrap;margin-top:calc(3*var(--e))}
.tq-q:nth-child(odd) .tq-qp{rotate:-1deg}.tq-q:nth-child(even) .tq-qp{rotate:.8deg}
.tq-qg:hover .tq-qb,.tq-q:has(.tq-in:focus-visible) .tq-qb{transform:translateY(calc(-10*var(--e)))}
.tq-q h3{position:relative;z-index:2;margin:0;padding:26px 8px 0 0;font-size:clamp(19px,1.65vw,25px);line-height:1.14}.tq-q h3 label{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start;cursor:pointer;min-height:44px}
.tq-rd{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--papier);box-shadow:inset 0 0 0 3px var(--nuit),inset 0 0 0 5px var(--papier),inset 0 0 0 6.5px var(--b76),0 0 0 2px var(--b76);transition:background-color .2s,box-shadow .2s}.tq-qg:hover~h3 .tq-rd,.tq-q h3 label:hover .tq-rd,.tq-q:has(:checked) .tq-rd,.tq-ml:hover .tq-rd,.tq-ml:has(:checked) .tq-rd{background:var(--lum);box-shadow:inset 0 0 0 3px var(--nuit),0 0 0 4px var(--lum)}
.tq-rd::after{content:"";width:40%;height:40%;border-radius:50%;background:var(--nuit);scale:0;transition:scale .16s}:is(.tq-q,.tq-ml):has(:checked) .tq-rd::after{scale:1}
.tq-q:has(.tq-in:focus-visible) h3 label,.tq-ml:has(:focus-visible){outline:3px solid var(--anneau);outline-offset:6px;border-radius:4px}
.tq-qx{position:relative;z-index:2;display:flex;flex-direction:column;padding:12px 14px 34px 42px;font-size:clamp(16px,1.2vw,18px);line-height:1.46}.tq-qx p{margin:0 0 12px}.tq-qx b{display:block;font-weight:800;color:var(--lum)}
.tq-va{margin-top:auto;display:flex;flex-wrap:wrap;gap:8px 18px}.tq-va a{--tb:44px;display:inline-flex;align-items:center;gap:10px;min-height:48px;color:var(--sur-champ);font-weight:700;text-decoration:none}.tq-va a>span:last-child{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;text-decoration-color:var(--b58)}.tq-va a:hover>span:last-child{text-decoration-color:currentColor}.tq-va a:is(:hover,:focus-visible) .tq-b,.tq-q:has(:checked) .tq-va .tq-b{background:var(--lum);box-shadow:inset 0 0 0 3px var(--nuit),0 0 0 4px var(--lum)}
/* le choix : les autres lampes s'éteignent, la sienne reste */
.tq-r{transition:background-color .3s}.tq-r:has(.tq-in:checked){background:var(--b64)}.tq-rp:has(:checked) .tq-q:not(:has(:checked)) .tq-qc{opacity:0}.tq-rp:has(:checked) .tq-q:not(:has(:checked)) .tq-qp{background:var(--b90);box-shadow:inset 0 0 0 max(3px,calc(4.5*var(--e))) var(--nuit),calc(-8*var(--e)) calc(5*var(--e)) 0 var(--b45)}.tq-q:has(:checked) .tq-qp{background:var(--lum)}
/* le seuil : la règle de la maison, gravée dans le laiton */
.tq-re{position:relative;z-index:2;margin:0;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1.55fr) minmax(0,1fr);gap:0 clamp(28px,4vw,64px);align-items:center;text-wrap:balance;padding:26px var(--marge) 28px;background:var(--tq-be2);color:var(--encre);box-shadow:inset 0 4px 0 var(--nuit),inset 0 11px 0 var(--tq-be),inset 0 -7px 0 var(--tq-be),inset 0 -10px 0 var(--nuit);font-size:clamp(17px,1.26vw,21px);line-height:1.4;font-weight:600}
/* ── le mur ── */
.tq-m{--anneau:var(--encre);position:relative;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:0 clamp(32px,4.4vw,72px);padding:clamp(48px,7vh,76px) var(--marge) clamp(52px,7.6vh,84px);background:var(--tq-be);color:var(--encre)}
.tq-m h3{margin:0 0 clamp(18px,2.6vh,26px);font-size:clamp(25px,2.35vw,36px);line-height:1.08;letter-spacing:-.018em;text-wrap:balance}
.tq-mn1{position:relative;isolation:isolate;display:flex;flex-direction:column}.tq-mn1 h3{display:flex;align-items:flex-end;min-height:106px;padding-right:190px}
/* la personne dont on parle, les mains sur le bord de sa notice */
.tq-gq{--e:.5px;position:relative;height:0}.tq-gq span{display:none;position:absolute;right:22px;bottom:calc(-130*var(--e));width:calc(328*var(--e));height:calc(440*var(--e))}.tq-gq svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.tq-gq .tq-mn{z-index:2}.tq-mn1 dl{position:relative;z-index:1}
.page:not(:has(.tq-in:checked)) .tq-gq0${[0, 1, 2, 3].map((j) => `,.page:has(#tq-q${j}:checked) .tq-gq .tq-gq${j}`).join('')}{display:block}
.tq-mn1 dl{margin:0;background:var(--papier);border-radius:6px;box-shadow:0 0 0 3px var(--nuit),-9px 10px 0 3px var(--tq-be2)}
.tq-mg{display:grid;grid-template-columns:58px minmax(0,1fr);gap:0 18px;padding:18px 22px 18px 18px}.tq-mg+.tq-mg{box-shadow:inset 0 2px 0 var(--b76)}.mu-i{grid-row:1/3;width:58px;height:62px;overflow:visible}.tq-mg dt{font-weight:800;font-size:19px;line-height:1.2}.tq-mg dd{margin:4px 0 0;font-size:17px;line-height:1.45}
.mu-a{fill:var(--b90);stroke:var(--nuit);stroke-width:3;stroke-linejoin:round}.mu-u{fill:var(--b76);stroke:var(--nuit);stroke-width:3;stroke-linejoin:round}.mu-t{fill:none;stroke:var(--b45);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.mu-l{fill:var(--lum);stroke:var(--nuit);stroke-width:3;stroke-linejoin:round}.mu-n{fill:var(--nuit)}.mu-c{transform-origin:29px 9px}
.tq-m .tq-av{margin:clamp(22px,3.2vh,32px) 0 0;font-size:17px;line-height:1.45}.tq-av q{quotes:"«\\00a0" "\\00a0»";display:block;font-size:clamp(20px,1.6vw,24px);line-height:1.25;font-weight:700;letter-spacing:-.01em;margin-bottom:6px}.tq-av a{color:inherit}
.tq-mk{display:grid;align-content:start}
.tq-mo2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:14px 28px}.tq-ml{position:relative;display:grid;grid-template-columns:30px minmax(0,1fr);gap:4px 12px;align-content:start;cursor:pointer}.tq-ml b{font-size:21px;line-height:30px}.tq-mp{grid-column:2;font-size:17px;line-height:1.45}.tq-ml:hover b{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.tq-arm{position:relative;margin-top:44px;padding:34px 22px 20px;background:var(--champ);color:var(--sur-champ);border-radius:8px;box-shadow:0 0 0 3px var(--nuit),-9px 10px 0 3px var(--tq-be2)}
.tq-nm{position:absolute;z-index:1;top:-24px;left:50%;translate:-50% 0;margin:0;display:grid;min-width:290px;height:50px;place-items:center;padding:0 26px;background:var(--papier);color:var(--nuit);border-radius:4px;box-shadow:0 0 0 3px var(--nuit);font:800 25px/1 var(--titre);letter-spacing:-.015em;white-space:nowrap;overflow:hidden}.tq-nm span{grid-area:1/1;transition:translate .32s cubic-bezier(.4,1.2,.5,1),visibility .32s}.tq-nm1{translate:0 60px;visibility:hidden}.tq-m:has(#tq-n1:checked) .tq-nm0{translate:0 -60px;visibility:hidden}.tq-m:has(#tq-n1:checked) .tq-nm1{translate:0 0;visibility:visible}
.tq-arm ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 24px}.tq-arm li{display:grid;align-content:start;font-size:16px;line-height:1.42}.tq-arm li b{font-size:19px;margin:12px 0 3px}.mu-cp{width:min(100%,176px);height:auto}
.mu-b{fill:var(--b90);stroke:var(--nuit);stroke-width:4}.mu-v{fill:var(--nuit)}.mu-d{fill:none;stroke:var(--b76);stroke-width:9;stroke-linecap:round}.mu-r{fill:var(--nuit)}.mu-cp .mu-t{stroke:var(--b58)}
.tq-m .tq-mt1{margin:16px -22px -20px;padding:13px 22px 14px;background:var(--nuit);border-radius:0 0 6px 6px;font-size:17px;font-weight:700;line-height:1.35}.tq-m .tq-md1{margin:28px 0 0;font-size:17px;line-height:1.4}
@media (hover:hover){.tq-mg2:hover .mu-c{animation:mu-son .5s ease-in-out}}@keyframes mu-son{20%{rotate:12deg}45%{rotate:-10deg}70%{rotate:6deg}}
@media (max-width:900px){
.tq-r{--e:min(calc((100vw - 2*var(--marge) - 14px)/2/328),calc(262px/440));--ec:14px}
.tq-r0{padding:30px var(--marge) 8px}.tq-r0 h2{font-size:clamp(30px,8.7vw,60px);line-height:1.02}.tq-r0 h2 span{display:inline;white-space:normal}.tq-r0 p{position:static;margin:8px 0 0;font-size:17px;letter-spacing:-.02em}
.tq-rp{grid-template-columns:1fr 1fr;grid-template-rows:none;padding:0 var(--marge) 6px;background:linear-gradient(var(--champ) 0 0) 0 100%/100% 60px no-repeat}.tq-rp::before{display:none}
.tq-q{display:contents}
.tq-qg{height:calc(436*var(--e));margin-inline:-7px;overflow:clip;overflow-clip-margin:0}.tq-qc{inset:-20px 0 0}.tq-qp{justify-content:flex-end;padding-bottom:calc(15*var(--e) + 6px)}.tq-q2{font-size:min(calc((296*var(--e) - 34px)/var(--lo)),calc(62*var(--e)))}
${[0, 1, 2, 3].map((i) => `.tq-q:nth-child(${i + 1})>.tq-qg{grid-area:${1 + 2 * (i >> 1)}/${1 + (i % 2)}}.tq-q:nth-child(${i + 1})>h3{grid-area:${2 + 2 * (i >> 1)}/${1 + (i % 2)}}.tq-q:nth-child(${i + 1})>.tq-qx{grid-area:${5 + i}/1/auto/3}`).join('')}
.tq-q h3{margin:0 calc(-1*var(--marge)) 0 -7px;padding:12px 10px 14px 7px;background:var(--champ);box-shadow:inset 0 5px 0 var(--nuit);color:var(--sur-champ);font-size:17px;line-height:1.14}.tq-q:nth-child(odd) h3{margin:0 -7px 0 calc(-1*var(--marge));padding:12px 6px 14px var(--marge)}.tq-q h3 label{gap:9px;text-wrap:balance}.tq-rd{width:26px;height:26px}
@media (max-width:385px){.tq-q h3.tq-q3{font-size:16px;letter-spacing:-.012em;padding-right:3px}.tq-q h3 label{gap:6px}.tq-q .tq-rd{width:24px;height:24px}}
/* chaque réponse porte le nom de son outil, comme sur sa pancarte, et l'étage où il est */
.tq-qx{margin:0 calc(-1*var(--marge));padding:10px var(--marge) 12px;background:var(--champ);color:var(--sur-champ);font-size:16px;line-height:1.42;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:2px 14px}.tq-q:nth-child(n+2) .tq-qx{box-shadow:inset 0 2px 0 var(--b45)}
.tq-qx::before{content:attr(data-o);background:var(--papier);color:var(--nuit);font:800 20px/1 var(--titre);letter-spacing:-.02em;padding:6px 12px 8px;border-radius:4px;box-shadow:inset 0 0 0 3px var(--nuit),-3px 4px 0 var(--b45);rotate:-1deg}.tq-q:has(:checked) .tq-qx::before{background:var(--lum)}
.tq-qx p{grid-column:1/-1;margin:5px 0 0}.tq-qx b{display:inline}.tq-va{grid-row:1;grid-column:2;justify-self:end;margin:0;gap:0}.tq-va a{--tb:36px;gap:8px;min-height:44px}
/* un cas choisi, sa réponse reste seule */
.tq-rp:has(:checked) .tq-q:not(:has(:checked)) .tq-qx{display:none}
.tq-re{display:block;padding:19px var(--marge) 18px;font-size:16px;line-height:1.45;text-wrap:pretty}.tq-re span{display:inline}
.tq-m{display:block;padding:24px var(--marge) 24px}.tq-m h3{font-size:25px;margin-bottom:14px}.tq-mn1 h3{min-height:103px;padding-right:170px}.tq-gq{--e:.49px}.tq-gq span{right:0}.tq-mk{margin-top:24px}
.tq-mn1 dl{box-shadow:0 0 0 3px var(--nuit),-6px 7px 0 3px var(--tq-be2)}.tq-mg{padding:9px 14px 10px;grid-template-columns:34px minmax(0,1fr);gap:3px 11px;align-items:center}.mu-i{grid-row:1;width:34px;height:37px}.tq-mg dt{font-size:18px}.tq-mg dd{grid-column:1/-1;margin:0;font-size:16px;line-height:1.42}
.tq-m .tq-av{margin:20px 0 0;font-size:16px;line-height:1.4}.tq-av q{font-size:19px;margin-bottom:3px}
.tq-mo2{grid-template-columns:1fr;gap:12px}.tq-ml{gap:3px 10px;align-items:center}.tq-ml b{font-size:19px;line-height:26px}.tq-mp{grid-column:1/-1;font-size:16px;line-height:1.42}
.tq-arm{margin-top:38px;padding:33px 14px 12px;box-shadow:0 0 0 3px var(--nuit),-6px 7px 0 3px var(--tq-be2)}.tq-nm{height:46px;min-width:236px;font-size:23px}.tq-arm ul{grid-template-columns:1fr;gap:10px}.tq-arm li{grid-template-columns:66px minmax(0,1fr);gap:0 13px;line-height:1.36}.mu-cp{grid-row:1/3;width:66px}.tq-arm li b{margin:0;font-size:18px;line-height:1.2}.tq-m .tq-mt1{margin:12px -14px -12px;padding:10px 14px 11px;font-size:16px}.tq-m .tq-md1{margin:18px 0 0;font-size:16px}
}
/* ── on se lève quand la porte passe : les gens sont assis derrière le comptoir, la pancarte arrive avec eux */
@media (min-width:901px) and (min-height:560px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){
.tq-qb{animation:tq-leve cubic-bezier(.3,1.25,.5,1) both;animation-timeline:scroll(root block)}.tq-q:nth-child(1) .tq-qb{animation-range:12vh 30vh}.tq-q:nth-child(2) .tq-qb{animation-range:2vh 20vh}.tq-q:nth-child(3) .tq-qb{animation-range:7vh 26vh}.tq-q:nth-child(4) .tq-qb{animation-range:18vh 38vh}
/* rien ne se lit par la fente : les mots du palier arrivent avec l'ouverture */
.tq-r0>*,.tq-q>h3,.tq-qx{animation:tq-lit linear both;animation-timeline:scroll(root block);animation-range:3vh 17vh}@keyframes tq-lit{from{opacity:0}}.tq-r:has(:focus-visible) :is(.tq-r0>*,.tq-q>h3,.tq-qx){animation:none}
/* écran très haut : la bande entre dans la fente ; un aplat de sa couleur la tient muette jusqu'à l'ouverture */
@media (min-height:1000px){.tq-re::after{content:"";position:absolute;inset:11px 0 10px;background:var(--tq-be2);pointer-events:none;animation:tq-voi linear both;animation-timeline:scroll(root block);animation-range:3vh 17vh}@keyframes tq-voi{to{opacity:0;visibility:hidden}}.tq-r:has(:focus-visible) .tq-re::after{display:none}}
@keyframes tq-leve{from{translate:-50% var(--bs)}to{translate:-50% 0}}
}}
`;
