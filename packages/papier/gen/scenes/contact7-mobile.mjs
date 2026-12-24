export const cssMobile7 = `
@media (max-width:900px){
.page.ct{--rx:0px}
/* premier écran */
.ct-heros{isolation:isolate;--hm:clamp(116px,calc(100svh - 580px),max(300px,46vw))}
.ct-heros .heros-corps{padding-top:74px;min-height:0;grid-template-rows:auto auto var(--hm) auto auto auto}.ct-heros .heros-texte{grid-row:1/7;padding:0 var(--marge) 34px}
.ct-heros h1{--t1m:clamp(33px,9.5vw,62px);line-height:1.02;padding-bottom:14px}
.ct-heros .heros-corps::after{grid-row:4/7;background:var(--papier);border:0;margin-top:-26px;border-radius:50% 50% 0 0/26px 26px 0 0;box-shadow:0 -6px 0 var(--champ)}
.ct-heros .heros-texte>:not(.fil,h1){--t:var(--encre);--t2:var(--encre-2);color:var(--encre)}
.ct-scene{z-index:-2;background:none;overflow:clip;--u:calc(100cqh/408)}.ct-scene .ct-boite{left:calc(50cqw - 1132*var(--u));right:auto;top:auto;bottom:calc(-328*var(--u))}
.ct-scene .ct-fige{display:none}.ct-simon{height:calc(470*var(--u))}
.ct-chat-m{display:block;position:absolute;right:calc(50cqw - 224*var(--u));bottom:6px;width:calc(92*var(--u));min-width:44px;height:auto;overflow:visible}
.ct-heros .heros-texte>.lede{grid-row:4;font-size:17.5px;line-height:1.45;padding-top:12px;max-width:38em}
.ct-un{grid-row:5;margin-top:12px;width:100%;gap:8px}.ct-cas{font-size:17.5px}.ct-agir{display:grid;gap:12px;width:100%}.ct-agir .btn{justify-self:stretch;text-align:center;justify-content:center;min-height:56px}.ct-qui{max-width:none}
.ct-chemins{grid-row:6;margin-top:22px!important;gap:14px}.ct-chemins li{grid-template-columns:minmax(0,1fr);min-height:0;gap:0}.ct-chemins li>span:first-child{font-size:16px}.ct-chemins li>span:last-child{line-height:1.25}
/* la table */
.ct-plateau{background:var(--papier);clip-path:none}.ct-plateau .ct-nappe{display:none}.ct-pose{padding:36px var(--marge) 24px}
.ct-table{padding-block:44px}.ct-h{font-size:calc(clamp(30px,8vw,52px)*var(--ech))!important}
.ct-s-rdv .ct-h{max-width:none}.ct-tasse{display:none}
.ct-rdv{--case:clamp(46px,12.6vw,64px);grid-template-columns:minmax(0,1fr);margin-top:34px}.ct-agenda{grid-template-columns:minmax(0,1fr)}
.ct-cal{margin-inline:-6px;padding:22px 16px 8px;box-shadow:-9px 9px 0 var(--trait)}.ct-reliure{height:32px}.ct-cal .ct-jours{border-spacing:6px;margin:0 -6px;width:calc(100% + 12px)}.ct-page{left:16px;right:16px;top:66px}
.ct-langs{--rx1:0;--ry1:-96%;--rx2:0;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);grid-auto-rows:auto;gap:4px;padding:0 4px}
.ct-lang{min-height:58px;font-size:18px;transform-origin:50% 0;clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,8px 100%,0 calc(100% - 8px))}.ct-lang:hover{rotate:0deg;scale:1 1.06}.ct-lang.pris{clip-path:polygon(0 0,100% 0,100% 13px,84% 20px,66% 12px,50% 21px,32% 13px,16% 20px,0 13px)}
.ct-fiche{margin:22px -6px 0}.ct-fiche .ct-face{box-shadow:-9px 9px 0 var(--trait);height:auto}.ct-fiche h3{padding:15px 18px;padding-right:90px}.ct-fiche dl{padding:0 18px}.ct-fiche dl>div{grid-template-columns:minmax(0,1fr);gap:2px;padding:10px 0}.ct-suite{margin:4px 18px}.ct-fin .btn{flex:1 1 100%;justify-content:center;text-align:center}
.ct-tasse-m{display:block;position:absolute;right:10px;top:-22px;width:84px;height:84px;overflow:visible}
.ct-plus{grid-template-columns:minmax(0,1fr);gap:14px;margin-top:30px}
/* le message */
.ct-msg{grid-template-columns:minmax(0,1fr);grid-template-rows:none}.ct-msg>*,.ct-msg>.ct-lettre{grid-column:1;grid-row:auto}.ct-lettre{margin-top:26px;max-width:560px;width:100%}.cv-fond{padding-inline:20px}.ct-verso .ct-face{padding-inline:20px}.cv-bas{padding-inline:20px}.ct-direct{margin-top:40px}
/* les tampons : chaque ligne reçoit le sien, venu du bord de l'écran */
.ct-tampon,.ct-encreur{display:none}.ct-courrier{margin-inline:-6px;margin-top:28px}.ct-pli-g{padding:26px 18px 28px;box-shadow:-9px 9px 0 var(--trait)}.ct-tb{width:52px;right:12px;top:14px}.ct-s-apres .ct-h{text-wrap:wrap}.ct-coups{grid-template-columns:minmax(0,1fr);gap:28px}.ct-coups li{display:grid;grid-template-columns:96px minmax(0,1fr);gap:18px;align-items:start}.ct-coups li:first-child>div:last-child::before{content:"";float:right;width:48px;height:62px}.ct-rond{width:96px;height:96px}.ct-emp{inset:3px;width:calc(100% - 6px);height:calc(100% - 6px)}.ct-coups h3{margin-top:4px;font-size:23px}.ct-coups p{font-size:17px;margin-top:6px}
/* le soir */
.ct-soir{min-height:0}.ct-bordbas{height:64px}.ct-bordbas span{left:-10%;width:120%;margin:0;height:300px;bottom:22px;border-radius:0 0 50% 50%/0 0 34px 34px;box-shadow:0 6px 0 var(--champ),0 16px 0 var(--avant)}
.ct-soir-t{padding:88px 0 0;max-width:none}.ct-cadres{grid-template-columns:minmax(0,1fr);gap:58px;max-width:520px}.ct-label{margin-top:30px!important}
.ct-soir-simon{--u:min(.7px,100vw/560);position:relative;right:auto;width:auto;height:calc(560*var(--u));margin:calc(34px + 106*var(--u)) calc(-1*var(--marge)) 0}.ct-soir-simon>img{position:absolute;left:calc(50% - 236*var(--u));bottom:0;width:calc(560*var(--u))}.ct-enmain{left:calc(50% - 262*var(--u));bottom:calc(98*var(--u));width:calc(206*var(--u))}
.ct-soir-scene{--u:min(.7px,100vw/560);top:auto;height:calc(666*var(--u))}.ct-soir-scene .ct-boite{left:calc(50% - 1136*var(--u));right:auto;top:auto;bottom:calc(-150*var(--u))}
/* les questions */
.ct-s-questions{margin-top:-34px;padding-top:74px}.ct-s-questions .ct-nappe{inset:0}.ct-s-questions .ct-disque{display:none}.ct-s-questions .ct-dessus{left:0;width:100%;margin:0;top:7px;height:100%;border-radius:50% 50% 0 0/30px 30px 0 0;box-shadow:0 -6px 0 var(--champ)}
.ct-tasse-fin{display:none}.ct-dernier{grid-template-columns:minmax(0,1fr)}.ct-dernier .btn{justify-content:center;text-align:center}
}
/* écran très court : le bouton d'abord, le paragraphe ensuite */
@media (max-width:900px) and (max-height:620px){.ct-heros .heros-texte>.lede{grid-row:5;padding-top:20px}.ct-un{grid-row:4;margin-top:8px}}
@media (min-width:600px) and (max-width:900px){.ct-rdv{--case:58px}.ct-agir{display:flex}.ct-agir .btn{justify-self:auto}.ct-chemins li{grid-template-columns:minmax(0,17em) minmax(0,1fr);gap:0 18px;align-items:center;min-height:46px}.ct-cadres{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;max-width:none}.ct-fiche dl>div{grid-template-columns:110px minmax(0,1fr);gap:0 14px}.ct-dernier{grid-template-columns:auto 1fr}}
@supports (animation-timeline:view()){@media (max-width:900px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* on se penche : Simon descend derrière le bord, le store reste */
.ct-simon{animation:ct-passe linear both;animation-timeline:scroll(root block);animation-range:0px 46vh}@keyframes ct-passe{to{transform:translateY(calc(150*var(--u)))}}
.ct-chat-m{animation:ct-cache linear both;animation-timeline:scroll(root block);animation-range:10px 90px}@keyframes ct-cache{to{transform:translateY(110%)}}
.ct-tp-m{display:block;position:absolute;inset:-12px;width:calc(100% + 24px);height:calc(100% + 24px);overflow:visible;animation:ct-tp-m linear both;animation-timeline:view();animation-range:entry 100% cover 52%}
@keyframes ct-tp-m{0%{transform:translateX(-160px) scale(1.2)}38%{transform:translate(4px,-14px) scale(1.24);animation-timing-function:cubic-bezier(.7,0,1,.6)}48%,58%{transform:none}70%{transform:translate(0,-12px) scale(1.2);animation-timing-function:cubic-bezier(.5,0,.8,.6)}100%{transform:translateX(-170px) scale(1.2)}}
.ct-coups li .ct-emp{animation:ct-em linear both;animation-timeline:view();animation-range:entry 100% cover 52%}@keyframes ct-em{0%,52%{visibility:hidden}53%,100%{visibility:visible}}
/* le bouton de la barre a fini d’apparaître quand on arrive au calendrier par le bouton du premier écran */
.page.ct .entete:not(.sur-barre) .btn-petit{animation-range:exit 74% exit 84%}}
@media (min-width:353px) and (max-width:900px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){.page.ct .entete:not(.sur-barre) .mot{animation-range:exit 62% exit 74%}}}
/* petits téléphones : le mois tient sur une ligne entre ses deux voisins */
@media (max-width:430px){.ct-cal-t{gap:8px}.ct-cal .ct-mois{font-size:5.2vw;white-space:nowrap}.ct-cal-t button{font-size:16px;padding:0 2px}}@media (max-width:352px){.ct-cal-t{grid-template-columns:auto 1fr auto;gap:6px}.ct-cal .ct-mois{font-size:17px;text-align:center;white-space:normal}}
`;
