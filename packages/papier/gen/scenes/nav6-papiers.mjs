import { TEINTES } from '../../kit-v15/teintes.mjs';
export const vert = TEINTES.conseil.jour.fond, lilas = TEINTES.agents.jour.fond;
const plume = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 10' preserveAspectRatio='none'%3E%3Cpath d='M1 6C6 1 9 1 11 5s4 4 8 0 7-4 9 0 5 4 9 0 7-3 10 0 5 3 9 0 8-3 11 0 6 3 10 0 9-3 17-2' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E")`;
const LIVRES = { services: [lilas, 'var(--s-agents)'], metiers: ['var(--m-apps)', 'var(--s-apps)'], ress: ['var(--b76)', 'var(--b52)'], plus: ['var(--m-apps)', 'var(--s-apps)'], temps: [lilas, 'var(--s-agents)'], clients: ['var(--m-sites)', 'var(--s-sites)'] };
export const cssPapiers = `
:where(.mots>li){--dep:0;--pa:var(--papier)}.pmot{position:relative;isolation:isolate;display:block}
.pmot::before,.pmot::after,.mo::before,.mo::after{content:"";position:absolute;z-index:-1;pointer-events:none;inset:var(--h) var(--c) var(--b)}
.mo::before{z-index:-2;background-color:var(--pa)}
.pmot::before{z-index:-5;background:var(--om5);translate:calc(var(--u)*-3) calc(var(--u)*3)}
.pmot::after{z-index:-3;content:none}
.m-agents{--pa:${lilas};--pf:color-mix(in oklab,var(--pa) 62%,var(--s-agents))}
.m-agents .mo::before{background-image:linear-gradient(to top right,transparent calc(50% - .8px),var(--pf) 0 calc(50% + .8px),transparent 0),linear-gradient(to top left,transparent calc(50% - .8px),var(--pf) 0 calc(50% + .8px),transparent 0);background-size:calc(var(--u)*20) calc(var(--u)*9);background-position:0 100%,100% 100%;background-repeat:no-repeat}
.m-agents .mo::after{z-index:-4;bottom:auto;top:calc(var(--h) - var(--u)*9);height:calc(var(--u)*9 + 1px);background:var(--pf);clip-path:polygon(0 100%,43% 12%,50% 0,57% 12%,100% 100%);transform-origin:50% 100%;transform:scaleY(var(--dep))}
.m-agents .pmot::after{content:"";inset:calc(var(--h) - var(--u)*4.5) 23% auto;height:calc(var(--u)*7);background:var(--papier);transform:translateY(calc((1 - var(--dep))*var(--u)*5))}
.m-auto{--pa:var(--b90);--tr:calc(var(--u)*10);--mx:calc(var(--dep)*var(--u)*30)}
.m-auto .mo::before{mask:radial-gradient(circle calc(var(--u)*2) at 50% calc(var(--u)*4.6),#0000 94%,#000) var(--mx) 0/var(--tr) 100%,radial-gradient(circle calc(var(--u)*2) at 50% calc(100% - var(--u)*4.6),#0000 94%,#000) var(--mx) 0/var(--tr) 100%;mask-composite:intersect}
.m-auto .mo::after{margin-inline:calc(var(--u)*5);border-inline:1.5px dashed var(--b58)}
.m-claude .mo::before{clip-path:polygon(0 0,calc(100% - var(--dep)*var(--u)*10) 0,100% calc(var(--dep)*var(--u)*10),100% 100%,0 100%)}
.m-claude .mo::after{inset:auto var(--pd) calc(var(--b) + var(--u)*3) var(--pg);height:calc(var(--u)*6);background:var(--b52);mask:${plume} 0 0/100% 100% no-repeat;clip-path:inset(-2px calc((1 - var(--dep))*100%) -2px 0)}
.m-claude .pmot::after{content:"";inset:var(--h) var(--c) auto auto;width:calc(var(--dep)*var(--u)*10);height:calc(var(--dep)*var(--u)*10);background:var(--b76);clip-path:polygon(0 0,100% 100%,0 100%);z-index:-1}
.m-sites{--pa:var(--m-sites)}
.m-sites .mo::after{inset:calc(var(--h) - var(--u)*3) calc(var(--c) - var(--u)*2) auto;height:calc(var(--u)*13);background:repeating-linear-gradient(90deg,var(--s-sites) 0 calc(var(--u)*8),var(--papier) 0 calc(var(--u)*16));mask:linear-gradient(#000 0 0) 0 0/100% calc(100% - var(--u)*4) no-repeat,radial-gradient(circle at 50% calc(100% - var(--u)*4),#000 calc(var(--u)*3.8),#0000 calc(var(--u)*4)) 0 0/calc(var(--u)*8) 100%;transform-origin:0 0;transform:scaleY(calc(.24 + .76*var(--dep)))}
.m-conseil{--pa:${vert};--pl:color-mix(in oklab,var(--pa) 62%,var(--m-conseil))}
.m-conseil .mo::before{background-image:repeating-linear-gradient(var(--pl) 0 1px,#0000 0 calc(var(--u)*3.5)),repeating-linear-gradient(0deg,var(--pl) 0 1px,#0000 0 calc(var(--u)*3.5));background-size:100% calc(var(--u)*8);background-position:0 0,0 100%;background-repeat:no-repeat}
.m-conseil .pmot::after{content:"";z-index:-1;right:auto;width:calc(var(--u)*5);border-right:1.5px solid var(--m-conseil)}
.m-conseil .mo::after{inset:auto var(--c) var(--b) auto;width:calc(var(--u)*10);aspect-ratio:1;background:linear-gradient(135deg,var(--m-conseil) 50%,var(--papier) 0);transform-origin:100% 100%;transform:scale(var(--dep))}
.m-dossier{--pa:var(--b90)}
.m-dossier .mo::after{z-index:-3;inset:calc(var(--h) - var(--u)*7.5) var(--c) auto;height:calc(var(--u)*9);background:linear-gradient(90deg,${lilas} 34%,var(--m-apps) 0 66%,var(--b76) 0);mask:linear-gradient(#000 0 0) 9% 0/22% 100% no-repeat,linear-gradient(#000 0 0) 50% 0/22% 100% no-repeat,linear-gradient(#000 0 0) 91% 0/22% 100% no-repeat;transform:translateY(calc((1 - var(--dep))*100%))}
/* Tarifs : la facture d'un carnet à souches. Le bas est dentelé, les pointillés courent jusqu'au total. --jo : la feuille descend un peu dans ses dents, sinon un filet du fond passe au joint, selon la hauteur de l'écran */
.m-tarifs .mo::before{--d:calc(var(--u)*7);mask:linear-gradient(#000 0 0) 0 0/100% calc(100% - var(--d)/2 + var(--jo,.5px)) no-repeat,conic-gradient(from -45deg at 50% 100%,#000 90deg,#0000 0) 50% 100%/var(--d) calc(var(--d)/2) repeat-x}
.m-tarifs .mo::after{inset:auto var(--pd) calc(var(--b) + var(--u)*4.600) var(--pg);height:calc(var(--u)*2);background:radial-gradient(circle closest-side,var(--b52) 90%,#0000) 0 0/calc(var(--u)*5) 100% round;clip-path:inset(-1px calc((1 - var(--dep))*100%) -1px 0)}
.m-tarifs .pmot::after{content:"";z-index:-1;inset:auto var(--pd) calc(var(--b) + var(--u)*3.700) auto;width:calc(var(--u)*13);height:calc(var(--u)*3.800);background:var(--btn);transform-origin:100% 50%;transform:scaleX(clamp(0,var(--dep)*3 - 2,1))}
/* Cas clients : une chemise cartonnée. L'élastique saute du coin, une feuille dépasse */
.m-cas{--pa:var(--trait)}
.m-cas .mo::after{inset:var(--h) var(--c) var(--b) auto;width:calc(var(--u)*15);background:linear-gradient(45deg,#0000 calc(50% - var(--u)*1.300),var(--encre) 0 calc(50% + var(--u)*1.300),#0000 0) 0 0/100% calc(var(--u)*15) no-repeat,linear-gradient(135deg,#0000 calc(50% - var(--u)*1.300),var(--encre) 0 calc(50% + var(--u)*1.300),#0000 0) 0 100%/100% calc(var(--u)*15) no-repeat;transform:translateX(calc(var(--dep)*var(--u)*5));clip-path:inset(0 calc(var(--dep)*var(--u)*5) 0 0)}
.m-cas .pmot::after{content:"";z-index:-3;inset:calc(var(--h) - var(--u)*6) 34% auto 9%;height:calc(var(--u)*9);background:linear-gradient(var(--b58),var(--b58)) 14% calc(var(--u)*2.600)/54% calc(var(--u)*1.400) no-repeat var(--papier);transform:translateY(calc((1 - var(--dep))*var(--u)*7))}
/* un livre : le dos à gauche, la tranche des pages à droite */
${Object.entries(LIVRES).map(([m, [pa, dos]]) => `.o-${m}{--pa:${pa};--dos:${dos}}`).join('')}
.livre .mo::after{right:auto;width:calc(var(--u)*5);background:var(--dos)}
.livre .pmot::after{content:"";z-index:-3;inset:calc(var(--h) + var(--u)*2.500) var(--c) calc(var(--b) + var(--u)*2.500);background:repeating-linear-gradient(var(--papier) 0 calc(var(--u)*1.600),var(--trait) 0 calc(var(--u)*2.600));transform:translateX(calc(var(--dep)*var(--u)*3.500))}
`;
