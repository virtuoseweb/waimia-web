import { cssElle } from './landing16-elle.mjs'; import { cssMouv } from './landing16-mouv.mjs'; import { cssChoix } from './landing16-choix.mjs'; import { cssPreuve } from './landing16-preuve.mjs'; import { cssPrix } from './landing16-prix.mjs'; import { cssPieces } from './landing16-pieces.mjs'; import { cssFin } from './landing16-fin.mjs';
const I = [0, 1, 2, 3, 4, 5, 6, 7], TON = ['papier', 'lum', 'm-agents', 'b90', 'papier'];
const choix = I.map((i) => `.page:has(#lt-r${i}:checked){--ton:var(--${TON[i % 5]})}.page:has(#lt-r${i}:checked) .lt-pris-${i}{visibility:hidden}.page:has(#lt-r${i}:checked) .lt-fo-n${i}{display:block}`).join('\n');
const base = `
/* ── le bois, le laiton, l'ombre pleine en bas à gauche */
.lt-bo{--bois:var(--h2);--bois-2:var(--h3);--filet:var(--bord);--trou:var(--avant);--creux:var(--mi);--laiton:var(--m-apps);--ombre:var(--avant);color:var(--t)}
.lt-f{position:relative;background:var(--bois);box-shadow:inset 0 3px 0 var(--h3),0 10px 0 var(--trou)}
.lt-f::before{content:"";position:absolute;inset:13px 13px 13px -20px;border:2px solid var(--filet);opacity:.55;pointer-events:none}
.lt-pl{display:grid;justify-items:center;gap:5px;width:118px;color:var(--encre);text-decoration:none}
.lt-et{display:grid;place-items:center;width:100%;min-height:36px;background:var(--cone);border:4px solid var(--m-apps);font-weight:700;font-size:18px;line-height:1.1;text-align:center;color:var(--encre);box-shadow:-5px 6px 0 var(--trou,var(--trait))}
.lt-gr{fill:none;stroke:var(--trait);stroke-width:3;stroke-linecap:round}
.lt-co{display:block;overflow:visible}.lt-co-a{fill:var(--m-apps)}.lt-co-b{fill:var(--cone)}.lt-co-o{fill:var(--trou,var(--trait))}
a.lt-pl:hover .lt-et{background:var(--papier)}a.lt-pl:hover .lt-co{translate:0 3px}.lt-co{transition:translate .18s}
.lt-ficelle{fill:none;stroke:var(--papier);stroke-width:2.6;stroke-linecap:round}.lt-pe .lt-ficelle{stroke:var(--b64)}
/* les papiers */
.lf-f{fill:var(--papier)}.lf-b .lf-f,.lf-f.lf-b{fill:var(--b90)}.lf-c .lf-f,.lf-f.lf-c{fill:var(--lum)}.lf-d .lf-f,.lf-f.lf-d{fill:var(--m-agents)}
.lf-e .lf-f{fill:var(--objet-2)}.lf-g .lf-f{fill:var(--objet)}.lf-h .lf-f{fill:var(--bord)}
.lf-o{fill:var(--avant);opacity:.9}.lf-tr{fill:none;stroke:var(--b76);stroke-width:1}
.lf>.lf-g{fill:var(--b90)}.lf>.lf-d{fill:var(--champ)}.lf>.lf-c{fill:var(--b76)}.lf>.lf-a{fill:var(--lum)}
.lf-b>.lf-g,.lf-d>.lf-g{fill:var(--papier)}.lf-c>.lf-g{fill:var(--papier)}.lf-c>.lf-a{fill:var(--papier)}
.lf-e>.lf-g,.lf-g>.lf-g,.lf-h>.lf-g{fill:var(--h3)}.lf-e>.lf-d,.lf-g>.lf-d,.lf-h>.lf-d{fill:var(--mi)}.lf-e>.lf-c,.lf-g>.lf-c,.lf-h>.lf-c{fill:var(--h3)}
.lf-l{fill:none;stroke:var(--b76);stroke-width:1.4}.lf-l2{fill:none;stroke:var(--b76);stroke-width:4}.lf-q{fill:none;stroke:var(--papier);stroke-width:4;stroke-linecap:round}
.lf-t{font-family:var(--texte);font-weight:800;letter-spacing:-.01em;fill:var(--encre)}
.bas-a{fill:var(--papier)}.bas-b{fill:var(--b52)}.bas-c{fill:var(--lum)}.bas-o{fill:var(--avant)}
${choix}
.lt-lu{position:absolute!important;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
`;
const heros = `
/* ── le premier écran : tout tient au-dessus de la ligne, le portrait et la phrase de l'audit compris */
.lt-h{--bois:var(--h1);--col:148px;--li:clamp(212px,22.8vw,400px);--tas:clamp(92px,15.6svh,190px);position:relative;background:var(--mi);overflow:clip}
.lt-h .lt-pl{position:absolute;left:var(--marge);top:50%;translate:0 -50%}
.lt-m{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(calc(var(--tas)*1.85),auto) var(--tas) auto auto auto;width:calc(100% - clamp(0px,14vw,280px))}
.lt-m>*{grid-column:1}.lt-fil{grid-row:1/5;pointer-events:none}
/* un seul bouton à la fois : celui de la barre s'efface tant que celui de la page est sous les yeux */
.entete .btn-petit{transition:opacity .2s,visibility .2s}:is(.entete.lt-seul,.page:has(.lt-parti)>.entete) .btn-petit{opacity:0!important;visibility:hidden!important}
.lt-f1{grid-row:1;box-shadow:inset 0 3px 0 var(--h3)}
/* qui parle, à côté du nom ; la ligne part avec le premier tiroir, la barre garde le nom seul */
.lt-lieu{position:absolute;z-index:4;left:calc(var(--marge) + 124px);top:18px;height:50px;display:flex;align-items:center;font-weight:600;font-size:17px;line-height:1;white-space:nowrap;color:var(--t2)}
.lt-trou{grid-row:2;position:relative;background:var(--trou)}
.lt-l{grid-row:3;z-index:3;margin-right:-26px;background:var(--bois-2);box-shadow:inset 0 4px 0 var(--bord),-14px 20px 0 var(--trou)}
.lt-l::before{inset-block:10px;border-color:var(--objet-2)}.lt-f1::before{bottom:7px}/* le filet d'une façade reste à six pixels au moins de l'encre du titre, jambages compris */
.lt-usee .lt-co{rotate:13deg;transform-origin:88% 20%}
.lt-f3{grid-row:4;margin-top:10px}
.lt-h .lt-t1{grid-row:1/4;display:grid;grid-template-rows:subgrid;position:relative;z-index:4;font-weight:800;letter-spacing:-.022em;line-height:.98;outline:0;pointer-events:none;margin-top:clamp(62px,9.1svh,82px)}
.lt-ta{grid-row:1;padding:8px 0 24px calc(var(--marge) + var(--col));max-width:calc(var(--marge) + var(--col) + 56vw);font-size:min(var(--av),var(--ah));text-wrap:balance}
.lt-tb{grid-row:3;align-self:center;padding:clamp(18px,2.8svh,28px) 0 clamp(20px,3svh,30px) calc(var(--marge) + var(--col));max-width:min(calc(var(--marge) + var(--col) + 48vw),calc(100% - var(--li) - 40px));font-size:min(var(--bv),var(--bh));line-height:1.02;text-wrap:balance}
.lt-acte{grid-row:4;position:relative;z-index:4;padding:clamp(30px,4.2svh,42px) 0 clamp(20px,3svh,32px) calc(var(--marge) + var(--col));max-width:min(calc(var(--marge) + var(--col) + 680px),calc(100% - var(--li) - 50px))}
.lt-chapeau{font-size:clamp(17px,min(1.4vw,2.3svh),21px);line-height:1.44;color:var(--t);text-wrap:pretty}
.lt-h .btn-2{min-height:56px;padding:0 6px;box-shadow:none;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}
.lt-h .btn-2:hover{color:var(--lum)!important;translate:0 0}
.lt-qui{margin-top:clamp(14px,2.3svh,22px)}.lt-qui-t{font-size:17px;line-height:1.42;color:var(--t2);max-width:35em;text-wrap:pretty}.lt-qui-t b{color:var(--t);font-weight:700}
/* le portrait, vissé au tiroir du bouton comme une étiquette */
.lt-cadre{position:absolute;left:var(--marge);top:clamp(36px,4.9svh,50px);width:118px;margin:0}
.lt-cadre-p{display:block;box-sizing:border-box;width:118px;height:118px;overflow:hidden;background:var(--b76);border:5px solid var(--m-apps);box-shadow:-5px 6px 0 var(--trou)}.lt-cadre-p img{display:block;width:118%;max-width:none;height:auto;margin:0 0 0 -9%}
.lt-cadre figcaption{margin-top:14px;font-weight:600;font-size:16px;line-height:1.24;color:var(--t)}
/* le listing : l'extrait imprimé, puis les plis */
.lt-bande{grid-row:3/5;justify-self:end;align-self:stretch;position:relative;z-index:5;contain:size;container-type:inline-size;width:var(--li);margin:-10px 26px 0 0;display:flex;flex-direction:column;overflow:clip;overflow-clip-margin:14px}
.li-p{display:block;width:100%;height:clamp(84px,13.4svh,126px);flex:none}
.li-tr{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.li-f{fill:var(--papier)}.li-f.li-o{fill:var(--b90)}.li-b{fill:var(--pale)}.li-o~.li-b{fill:var(--papier);opacity:.55}.li-t{fill:var(--b76)}.li-h{fill:var(--h1)}.li-c{fill:none;stroke:var(--b76);stroke-width:1.500}
.lt-ex{position:relative;flex:none;padding:18px 26px 14px;background:var(--papier);color:var(--encre);border-bottom:1.5px solid var(--b76)}
.lt-ex-h{font-weight:700;font-size:16px;line-height:1.22;margin:0 4px 10px;text-wrap:balance}
.lt-ex table{width:100%;border-collapse:collapse;font-size:16px;line-height:1.18}.lt-ex :is(th,td){text-align:left;vertical-align:middle;padding:9px 5px;font-weight:600}
.lt-ex thead th{padding:7px 5px;font-weight:500;color:var(--encre-2);vertical-align:bottom;border-bottom:3px solid var(--encre)}
.lt-ex tbody tr+tr>*{border-top:1.5px solid var(--b76)}.lt-ex td:nth-child(2){font-weight:800;font-size:20px;letter-spacing:-.02em;white-space:nowrap}
.lt-ex tbody tr:first-child>*{background:var(--lum);font-weight:800}.lt-ex tbody th{width:42%}
@container (max-width:320px){.lt-ex{padding-inline:21px}.lt-ex :is(th,td),.lt-ex thead th{padding-inline:4px 2px}}
@container (max-width:290px){.lt-ex-h{padding-bottom:9px}.lt-ex thead{position:absolute;clip-path:inset(50%)}.lt-ex table,.lt-ex tbody{display:block}.lt-ex tr{display:grid;grid-template-columns:auto 1fr;gap:0 10px;align-items:baseline;padding:8px 6px}.lt-ex tbody th{grid-column:1/-1;width:auto}.lt-ex tbody tr:first-child{background:var(--lum)}.lt-ex tbody :is(th,td){padding:0;border:0!important}.lt-ex tbody tr+tr{border-top:1.5px solid var(--b76)}}
/* une page sans phrase en trois temps : quatre tiroirs fermés, et la réponse au bout du listing */
.lt-suite{grid-row:5;display:grid;gap:10px;margin-top:10px}
.lt-suite .lt-f{min-height:132px;display:grid;align-items:center;padding:18px 0 18px calc(var(--marge) + var(--col))}
.lt-fait{max-width:15.500em;font-size:17px;line-height:1.35;color:var(--t2)}.lt-fait span{display:block}.lt-fait b{display:block;color:var(--t);font-size:19px;line-height:1.3}
.lt-ch{position:absolute;left:calc(var(--marge) + var(--col) + 90px);top:-4px;overflow:visible}
.lt-rep{grid-row:5;justify-self:end;align-self:start;position:relative;z-index:5;width:min(50vw,660px);margin-right:26px}
.lt-rep-pli{display:block;height:58px;margin-top:-1px;background:var(--b90);clip-path:polygon(calc(100% - var(--li)) 0,100% 0,100% 100%,0 100%)}
.lt-rep-f{background:var(--papier);color:var(--encre);padding:clamp(26px,3.8svh,40px) clamp(28px,3.2vw,46px) clamp(28px,4svh,44px);font-size:clamp(19px,1.6vw,23px);line-height:1.44;box-shadow:-12px 14px 0 var(--trou);text-wrap:pretty}
.lt-rep .lt-rep-l{list-style:none;margin:clamp(18px,2.6svh,26px) 0 0;padding:0;font-size:.86em;font-weight:700;line-height:1.3}.lt-rep-l li{padding:9px 0 10px;border-top:1.5px solid var(--b76)}.lt-rep-l li:last-child{padding-bottom:0}
.lt-socle{position:relative;z-index:1;height:64px;margin-top:10px;background:var(--sol-s);box-shadow:inset 0 12px 0 var(--trou)}
.lt-piece{position:absolute;inset:0 0 0 auto;width:clamp(0px,14vw,280px);z-index:0}
.lt-fen{position:absolute;top:92px;right:0;width:100%;height:auto}
.fe-m{fill:var(--sol-s)}.fe-v{fill:var(--fond)}.fe-t{fill:var(--avant)}.fe-l{fill:var(--lum)}.fe-e{fill:var(--clair)}.fe-b{fill:var(--sol-s)}
.lt-tas{position:absolute;right:0;bottom:0}.lt-tas svg{display:block;width:100%;height:100%;overflow:visible}
.lt-tas-b{width:min(100%,138svh);aspect-ratio:1240/430}.lt-tas-m{display:none}
.lt-hl{position:absolute;cursor:pointer}
.lt-pris{transition:translate .22s cubic-bezier(.3,1.7,.5,1)}.lf-ra{fill:var(--papier);stroke:var(--encre);stroke-width:1.700}
${[0, 1, 2, 3, 4].map((i) => `.lt-tas:has(.lt-hl-${i}:hover) .lt-pris-${i}{translate:0 -13px}.lt-tas:has(.lt-hl-${i}:hover) .lt-pris-${i} .lf-ra{fill:var(--encre);stroke-width:4;stroke:var(--papier);paint-order:stroke;outline:0}.page:has(#lt-r${i}:checked) .lt-hl-${i}{display:none}`).join('')}
.lt-jet{fill:var(--lum)}
.la-b{fill:none;stroke:var(--b76);stroke-width:11;stroke-linejoin:round}.la-r{fill:none;stroke:var(--b90);stroke-width:3}.la-n{fill:var(--b90)}.la-a{fill:var(--b52)}.la-c{fill:var(--b64)}.la-l{fill:var(--cone)}.la-o{fill:var(--avant)}
/* ── la réponse : trois tiroirs de plus en plus tirés, et la même commande qui change en passant de l'un à l'autre */
.lt-rp{--tr:clamp(48px,6.8svh,62px);--fa:clamp(132px,19.4svh,188px);grid-row:5;position:relative;display:grid;grid-template-columns:minmax(0,1fr) var(--li) 26px;grid-template-rows:auto var(--tr) minmax(var(--fa),auto) var(--tr) minmax(var(--fa),auto) var(--tr) minmax(var(--fa),auto) auto;margin-top:10px}
.rp-0{grid-area:1/1/2/-1}.rp-tr{position:relative;background:var(--trou);overflow:clip}.rp-tr1{grid-area:2/1/3/-1}.rp-tr2{grid-area:4/1/5/-1}.rp-tr3{grid-area:6/1/7/-1}
.rp-f{background:var(--bois-2);box-shadow:inset 0 4px 0 var(--bord),0 8px 0 var(--trou)}.rp-f::before{border-color:var(--objet-2)}
.rp-f1{grid-area:3/1/4/-1;z-index:1;margin-right:-8px}.rp-f2{grid-area:5/1/6/-1;z-index:3;margin-right:-20px}.rp-f3{grid-area:7/1/8/-1;z-index:5;margin-right:-32px}
.rp-z{grid-area:8/1/9/-1;margin-top:10px}.rp-z .lt-ch{z-index:7}
.lt-rp-d{position:absolute;left:0;bottom:0;width:100%;height:100%;opacity:.8}
.rp-t{grid-area:1/1/-1/-1;position:relative;z-index:9;display:grid;grid-template-columns:subgrid;grid-template-rows:subgrid;color:var(--t);pointer-events:none}
.rp-a{grid-area:1/1;padding:clamp(22px,3.4svh,32px) 40px clamp(20px,3svh,28px) calc(var(--marge) + var(--col));font-size:clamp(19px,min(1.75vw,3svh),27px);line-height:1.34;font-weight:500;text-wrap:balance}
.rp-s{grid-column:1;align-self:center;padding:14px 18px 14px calc(var(--marge) + var(--col));font-weight:800;letter-spacing:-.024em;line-height:1;font-size:min(var(--sv),7.6svh)}.rp-s1{grid-row:3}.rp-s2{grid-row:5}.rp-s3{grid-row:7}
.rp-p{grid-area:8/1/9/3;justify-self:end;width:min(47vw,680px);margin:58px 0 clamp(26px,3.6svh,34px);box-sizing:border-box;background:var(--papier);color:var(--encre);padding:clamp(18px,2.8svh,28px) clamp(26px,2.8vw,42px) clamp(26px,3.8svh,38px);font-size:clamp(18px,1.5vw,22px);line-height:1.46;box-shadow:-12px 14px 0 var(--trou);text-wrap:pretty}
.rp-pli{position:absolute;z-index:9;grid-area:8/1/9/3;right:0;top:-1px;width:min(47vw,680px);height:60px;background:var(--b90);clip-path:polygon(calc(100% - var(--li)) 0,100% 0,100% 100%,0 100%)}
.rp-b0{position:absolute;grid-area:1/2/3/3;z-index:2;left:0;right:0;top:-11px;bottom:0;overflow:clip;display:flex;flex-direction:column}.rp-b{display:contents}.lt-do{position:absolute;left:0;right:0;top:-10px;bottom:0;overflow:clip}.lt-do1{grid-area:3/2/5/3;z-index:2}.lt-do2{grid-area:5/2/7/3;z-index:4}.lt-do3{grid-area:7/2/8/3;z-index:6}
.do-f{position:relative;box-sizing:border-box;height:100%;background:var(--papier);color:var(--encre);padding:18px 34px 12px}
.do-t{font-weight:800;font-size:clamp(17px,1.4vw,21px);line-height:1.15;letter-spacing:-.012em}
.lt-rp .do-l{display:grid;grid-template-columns:5.6em minmax(0,1fr);gap:0 10px;align-items:center;margin-top:clamp(8px,1.5svh,14px);font-size:16px;line-height:1.2;font-weight:600}
.do-v{position:relative;display:block;height:clamp(24px,3.8svh,34px)}.do-cb{position:absolute;right:34px;bottom:12px}.do-cb path{fill:var(--encre)}.do-g{display:block;width:84px;max-width:calc(100% - 12px);height:20px;position:absolute;left:8px;top:50%;translate:0 -50%;overflow:visible}.do-g path{fill:none;stroke:var(--champ);stroke-width:2.400;stroke-linecap:round;stroke-linejoin:round}
.do-b .do-v::before{content:"";position:absolute;inset:0;background:var(--m-apps)}
.do-e{background:var(--pale);padding:0 0 12px}.do-e .do-t{padding:12px 20px 13px;background:var(--champ);color:var(--papier)}.do-e .do-l{padding:0 20px}
.do-e .do-v{box-sizing:border-box;border:2px solid var(--b58);background:var(--papier)}.do-x{position:absolute;left:9px;top:50%;margin-top:-4px;height:8px;width:var(--w);background:var(--champ)}
.do-fond,.do-c{position:absolute;inset:0}.do-c{z-index:1;background:none}.do-c .do-t{width:fit-content;padding:7px 14px 8px;background:var(--papier);border:2.5px solid var(--encre)}
.do-si{display:grid;width:min(100% - 22px,224px);margin:clamp(4px,1.4svh,16px) -14px 0 auto}.do-s{grid-area:1/1;display:block;width:100%;height:auto;overflow:visible}.do-pa{fill:none;stroke:var(--c3);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.do-li{fill:none;stroke:var(--b76);stroke-width:2.500}
.lt-ec-j{z-index:5!important}.lt-ec{position:absolute;grid-area:7/3/8/4;left:0;top:0;z-index:8;width:240px;height:600px;overflow:visible;pointer-events:none}.lt-do3>.lt-ec{left:100%;top:10px;z-index:0!important}.lt-ed{display:none}
.ec-m{fill:none;stroke:var(--b76);stroke-width:9;stroke-linecap:round}.ec-b{fill:none;stroke:var(--b64);stroke-width:7}.ec-o{fill:none;stroke:var(--avant);stroke-width:9;opacity:.9;transform:translate(-9px,8px)}.ec-p{fill:none;stroke:var(--b90);stroke-width:5}
.st-a{fill:var(--m-agents)}.st-b{fill:var(--nuit)}
/* écran bas : la phrase de l'audit reste entière au-dessus de la ligne */
@media (min-width:901px) and (max-height:760px){.lt-h{--tas:clamp(90px,14.3svh,190px)}.lt-h .lt-t1{margin-top:69px}.lt-ta{padding-top:1px}.lt-l::before{inset-block:8px}.lt-acte{padding-top:30px}.lt-qui{margin-top:11px}}
@media (min-width:901px) and (max-height:690px){.lt-h{--tas:72px}.lt-tb{padding-block:10px 16px}.lt-l::before{inset-block:6px}.lt-acte{padding-top:26px}.lt-acte .ctas{margin-top:14px}}
/* fenêtre étroite : le texte prend des lignes de plus, la rangée de papiers les lui rend */
@media (min-width:901px) and (max-width:1240px) and (max-height:860px){.lt-h{--tas:clamp(72px,min(9vw,13svh),150px)}.lt-acte{padding-top:26px}.lt-acte .ctas{margin-top:14px}.lt-qui{margin-top:11px}}
/* grand écran : le titre s'arrête avant le faisceau de la lampe ; le texte garde la largeur de sa colonne, il ne grandit plus avec la fenêtre */
@media (min-width:1600px){.lt-h{--dispo:calc(100vw - 280px - .186*min(100vw - 280px,138svh) - var(--marge) - var(--col))}.lt-ta{font-size:min(calc(var(--dispo)/796*var(--a)),var(--ah))}.lt-tb{font-size:min(calc(var(--bv)*.86),var(--bh))}.rp-s{font-size:min(calc(var(--sv)*.92),7.6svh)}}
@media (max-width:900px){
.lt-h{--col:0px}
.lt-m{width:100%;--tas:clamp(132px,20.4svh,200px);grid-template-rows:auto var(--tas) auto auto auto auto}
.lt-h .lt-pl{left:auto;right:14px;top:0;translate:0 -66%;width:98px;z-index:6}.lt-h .lt-pl .lt-co{display:none}.lt-h .lt-nue{display:none}.lt-h .lt-et{min-height:32px;font-size:17px;border-width:3px}
.lt-piece{display:none}.lt-lieu{left:calc(var(--marge) + 112px);top:16px;height:48px;font-size:16px}/* le bouton de la barre est prêt avant que celui de la page ne passe dessous : l'un remplace l'autre sans trou */.lt-fil{grid-row:1/4}
.lt-h .lt-t1{margin-top:66px}.lt-ta{padding:8px var(--marge) 20px;max-width:none;font-size:var(--am)}.lt-f1::before{bottom:6px}.lt-l::before{inset-block:7px}
.lt-tb{padding:18px var(--marge) 19px;max-width:none;font-size:var(--bm)}
.lt-l{margin-right:0}
.lt-acte{padding:26px var(--marge) 18px;max-width:none}
.lt-chapeau{font-size:18px}.lt-acte .ctas{flex-wrap:wrap;gap:6px 11px;align-items:center;margin-top:18px}.lt-acte .ctas .btn{flex:1 1 auto;padding-inline:13px}.lt-acte .ctas .btn-2{flex:0 0 auto;padding:0 3px}
.lt-tas-b{display:none}.lt-tas-m{display:block;height:100%;aspect-ratio:390/214}
.lt-qui{display:grid;grid-template-columns:76px minmax(0,1fr);gap:4px 16px;align-items:start;margin-top:8px}.lt-cadre{display:contents}.lt-cadre-p{grid-area:1/1/3/2;width:76px;height:76px;border-width:4px}.lt-cadre figcaption{grid-area:1/2;margin:0;font-weight:700;text-wrap:balance}.lt-qui-t{grid-area:2/2;font-size:16px;line-height:1.4}
/* l'extrait suit la réponse : elle dit que l'audit compte les heures, il le montre */
.lt-bande{grid-row:6;contain:none;container-type:normal;width:auto;justify-self:stretch;margin:0 14px 0 var(--marge);display:block}.lt-bande .li-p{display:none}.lt-ex{padding:20px 26px 22px;box-shadow:-9px 10px 0 var(--trou)}
.lt-rep{grid-row:5;width:auto;justify-self:stretch;margin:0 14px 0 var(--marge)}
.lt-rep-pli{height:40px;clip-path:polygon(26% 0,92% 0,100% 100%,0 100%)}.lt-rep-f{padding-block:24px 24px}
.lt-suite{grid-row:6}
.lt-suite .lt-f{min-height:92px;padding:26px var(--marge) 20px}
.lt-suite .lt-f:not(:has(.lt-fait,.lt-ch)){min-height:58px}
.lt-ch{left:40%}.lt-socle{height:30px;margin-top:8px}
/* la réponse au téléphone : les mots à gauche, la feuille à droite, et la personne dans le tiroir */
.lt-rp{--tr:34px;--fa:150px;--lm:152px;grid-template-columns:minmax(0,1fr) var(--lm) 14px;grid-template-rows:auto var(--tr) minmax(var(--fa),auto) var(--tr) minmax(var(--fa),auto) 102px minmax(var(--fa),auto) auto}
.rp-f1,.rp-f2,.rp-f3{margin-right:0}.lt-ec{display:none}.rp-b0{display:none}.lt-ed{display:block;position:absolute;left:auto;right:140px;bottom:0;width:240px;height:110px;overflow:visible}.lt-ed-bras{grid-area:6/1/7/-1;z-index:8;pointer-events:none}
.rp-a{grid-column:1/-1;padding:22px var(--marge) 18px;font-size:19px}.rp-s{padding:10px 6px 10px var(--marge);font-size:var(--sm);line-height:1.02}
.do-f{padding:12px 24px 8px}.do-t{font-size:16px}.lt-rp .do-l{grid-template-columns:minmax(0,1fr);gap:2px;margin-top:6px}.lt-rp .do-l{line-height:1.12;margin-top:4px}.do-v{height:20px}.do-g{left:5px}.do-cb{display:none}
.do-e{padding:0 0 14px;display:flex;flex-direction:column}.do-e .do-t{padding:8px 12px 9px;margin-bottom:8px}.lt-rp .do-e .do-l{flex:1;align-content:center;margin:0;padding:0 12px}.do-e .do-v{height:24px}
.do-c .do-t{padding:4px 9px 5px;background:var(--lum)}.do-si{width:calc(100% + 20px);margin:-2px 0 0 -6px}
.rp-p{grid-column:1/3;width:auto;justify-self:stretch;margin:38px 0 0 var(--marge);padding:18px 22px 24px;font-size:18px;box-shadow:none}.rp-pli{width:calc(100% - var(--marge));height:40px;clip-path:polygon(calc(100% - var(--lm)) 0,100% 0,100% 100%,0 100%)}.rp-z .lt-ch{display:none}
}
`;
const tiroirs = `
/* ── une section = un tiroir en gros plan */
.lt-s{--col:148px;overflow:clip}.page :is(.lt-s,.lt-fin)[id]{scroll-margin-top:55px}
.lt-s .titre{font-size:calc(clamp(32px,min(3.5vw,5.8svh),52px)*var(--ech));line-height:1.04;text-wrap:balance}
.lt-s .lt-pl{position:relative}
.lt-tete{display:grid;grid-template-columns:var(--col) minmax(0,1fr);align-items:start;margin-bottom:clamp(24px,3.6svh,40px)}
.lt-tete .titre{max-width:20em}.lt-tete-e{padding-top:6px}
.lt-intro{font-size:19px;line-height:1.5}.lt-tete .lt-intro{grid-column:2;margin-top:14px}
.lt-s .lt-note{margin-top:26px;font-size:17px;line-height:1.52;max-width:46em}
/* les questions */
.lt-qu{--gq:clamp(32px,4vw,64px);display:grid;grid-template-columns:minmax(0,.6fr) minmax(0,1fr);grid-template-rows:1fr auto;gap:0 var(--gq)}.lt-qu-t{grid-area:1/1}.lt-qu .lt-ql{grid-area:1/2/3/3;align-self:start;position:relative;margin-bottom:20px}.lt-qu::after{content:"";grid-column:1/-1;height:4px;background:var(--encre)}
.lt-qu .lt-tete{display:block;position:sticky;top:96px}.lt-qu .lt-tete-e{display:flex;align-items:flex-start;gap:16px;margin-bottom:24px;padding:0}
.lt-li{grid-area:2/1;justify-self:end;position:relative;z-index:1;display:block;width:clamp(170px,15vw,216px);height:auto;margin-right:calc(var(--gq)*-1 + 1px);overflow:visible}.li-pl{fill:var(--papier);stroke:var(--b76);stroke-width:1.500}.lt-li .pi-o{fill:var(--trait)}.lt-li .lf-f{stroke:var(--b76)}
.lt-ql{display:grid;gap:9px;padding:10px;background:var(--trou);box-shadow:-14px 16px 0 var(--trait)}
.lt-ql details{background:var(--bois);box-shadow:inset 0 3px 0 var(--h3)}
.lt-ql summary{display:grid;grid-template-columns:minmax(0,1fr) 64px;gap:0 20px;align-items:center;min-height:76px;padding:12px 24px;font-weight:700;font-size:20px;line-height:1.25;cursor:pointer;list-style:none}.lt-ql summary::-webkit-details-marker{display:none}
.lt-ql summary:hover{background:var(--bois-2)}.lt-ql summary:focus-visible{outline-offset:-5px;--anneau:var(--lum)}
.lt-qp{display:block;width:64px;height:20px;background:var(--m-apps);border-top:5px solid var(--cone);border-radius:0 0 32px 32px;box-shadow:-4px 5px 0 var(--trou);transition:translate .2s}
.lt-ql summary:hover .lt-qp,.lt-ql [open] .lt-qp{translate:0 5px}
.lt-qr{margin:0 18px 18px;padding:22px 26px 26px;background:var(--papier);color:var(--encre);box-shadow:-8px 10px 0 var(--trou)}
.lt-s .lt-qr p{font-size:18px;line-height:1.55;color:var(--encre)}
.lt-ca{margin-top:20px;border:2.500px solid var(--encre)}.ca-r{display:grid;grid-template-columns:repeat(var(--k),minmax(0,1fr))}.ca-r>*{padding:11px 10px}.ca-r+.ca-r{border-top:2px solid var(--trait)}.ca-r>.ca-b{height:7px;width:var(--w);background:var(--trait);padding:0;margin:14px 10px}.ca-h{background:var(--champ)}.ca-h>.ca-b{background:var(--papier)}
.ca-e{background:var(--lum);font-weight:700;font-size:16px;line-height:1.25}
`;
const petit = `
/* l'échelle passe devant le papier sans jamais toucher le nom de la fenêtre */
@media (max-width:1360px) and (min-width:901px){.do-e .do-t{padding-left:15px}.do-e .do-l{padding-inline:15px 20px}}
@media (max-width:1000px) and (min-width:901px){.do-cb{display:none}}
@media (max-width:1100px) and (min-width:901px){.lt-s,.lt-h{--col:134px}.ec-la{transform:translate(-40px,2px)}.ec-p{display:none}.do-e .do-t{padding-left:11px;font-size:16px;letter-spacing:-.02em}.do-e .do-l{padding-inline:11px 14px}}
@media (max-width:900px){
.lt-s{--col:0px;padding-block:52px}
.lt-s .titre{font-size:calc(clamp(29px,7.8vw,46px)*var(--ech))}
.lt-tete{display:block}.lt-tete-e{display:flex;align-items:flex-start;gap:12px;margin-bottom:18px;padding:0}.lt-tete-e .lt-pl{width:auto;min-width:104px;flex:none}.lt-tete-e .lt-et{padding:0 9px;white-space:nowrap}
.lt-intro{font-size:18px}
/* les questions */
.lt-qu{display:block}.lt-li{display:none}.lt-ql{margin-inline:-6px;padding:7px}.lt-ql summary{grid-template-columns:minmax(0,1fr) 46px;gap:0 10px;min-height:72px;padding:12px 14px 12px 16px;font-size:18px;text-wrap:balance}.lt-qp{width:46px;height:17px}
.lt-qr{margin:0 10px 12px;padding:18px 18px 20px}
.ca-h{display:none}.lt-ca{border-width:2px}.ca-r{grid-template-columns:minmax(0,1fr)}.ca-r:not(.ca-e){display:none}.ca-e>*{padding:9px 14px}.ca-e>*+*{border-top:2px solid var(--cone)}
}
`;
const tablette = `
/* au bureau, un paragraphe court ne finit pas sur deux mots seuls */
@media (min-width:901px){.lt-s .pv-st p,.lt-px .lt-note,.lt-ord p,.lt-ord b{text-wrap:balance}}
/* une tablette debout garde le tas entier : celui du téléphone laisserait la moitié du tiroir vide */
@media (min-width:680px) and (max-width:900px){.lt-m{--tas:12vw}.lt-ta{font-size:calc(var(--am)*.84)}.lt-tas-m{display:none}.lt-tas-b{display:block;width:100%}}
/* le pouce demande un bouton sur toute la largeur ; la tablette, non : il y ferait un bandeau de 700 px */
@media (min-width:600px) and (max-width:900px){.lt-qui{margin-top:20px}.lt-acte .ctas .btn:not(.btn-2){flex:0 0 auto;padding-inline:26px}.pv-cta .btn{flex:none}.lt-ord-b .btn,.page .mo-tb .btn{width:auto}}
/* sur un écran très bas, la barre montre son bouton dès l'arrivée : il a besoin de la place */
@media (max-width:900px) and (max-height:600px){.lt-lieu{display:none}.entete:not(.sur-barre) .btn-petit{animation:none;clip-path:none}}
@media (max-width:345px){.lt-lieu{left:calc(var(--marge) + 83px)}.lt-bande{container-type:inline-size}.ac-t{margin-top:-14px}}
/* une page qui garde son menu : l'étiquette du premier tiroir lui laisse le coin */
@media (max-width:900px){.page:has(.entete .b-menu) .lt-h .lt-f1 .lt-pl{display:none}}
`;
export const cssLanding = [base, heros, tiroirs, cssChoix, cssPreuve, cssPrix, cssPieces, petit, cssFin, tablette, cssElle, cssMouv].join('\n');
