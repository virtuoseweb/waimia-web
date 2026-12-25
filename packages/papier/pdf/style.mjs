// style.mjs : la feuille de style des documents. Une page = 148 × 210 mm, fixe. Tailles de texte en points, tout le reste en px (1 pt = 1,333 px).
// Trois rôles de texte, pas un de plus : courant 13 pt, étiquette 11 pt (.et), source 10 pt (.so). Les titres sont au-dessus.
import { P } from '../kit-v15/couleurs.mjs'; import { teinte } from '../kit-v15/teintes.mjs'; import { cssObjets } from '../kit-v15/objets.mjs'; import { cssPapier } from '../kit-v15/papier.mjs'; import { cssChat } from '../kit-v15/scenes/chat.mjs';
import { cssFeuille } from './feuille.mjs'; import { pathToFileURL } from 'node:url';
// d'où la page montée lit ses polices et ses photos
export const RESSOURCES = pathToFileURL(import.meta.dirname).href;
// la feuille de papier de chaque silo : sa teinte de jour, et la couleur de ses tampons
export const SILO = { agents: ['agents', '#5D4A9D'], claude: ['bleu', '#2A50A9'], web: ['sites', '#A8402F'], applications: ['apps', '#2A50A9'], commercial: ['bleu', '#2A50A9'], acquisition: ['apps', '#2A50A9'], donnees: ['bleu', '#2A50A9'], formation: ['conseil', '#0F5A47'], conformite: ['agents', '#5D4A9D'], conseil: ['conseil', '#0F5A47'], automatisation: ['bleu', '#2A50A9'] };
const fonte = (g) => `@font-face{font-family:'Schibsted Grotesk';font-weight:${g};font-style:normal;src:url(${RESSOURCES}/polices/SchibstedGrotesk-${g}.ttf) format("truetype")}`;
export const css = (silo) => `
${[400, 600, 800].map(fonte).join('\n')}
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
:root{${P.vars};${teinte(SILO[silo][0], 'jour')};--fil:${SILO[silo][1]};--fs:var(--papier)}
body{margin:0;background:#8E99C2;color:var(--encre);font:400 13pt/1.42 var(--titre);font-synthesis:none;font-kerning:normal}
h1,h2,h3,h4,p,ul,ol,dl,dd,figure{margin:0;padding:0;font-weight:inherit;font-size:inherit}ul,ol{list-style:none}a{color:inherit;text-decoration:none}b,strong{font-weight:800}svg{display:block}
.page{position:relative;width:148mm;height:210mm;overflow:hidden;break-after:page;break-inside:avoid;background:var(--papier);isolation:isolate}.page:last-child{break-after:auto}
@media screen{body{display:flex;flex-wrap:wrap;gap:18px;padding:18px}}
.nb{white-space:nowrap}.et{font-size:11pt;line-height:1.32}.so{font-size:10pt;line-height:1.36}
.lk{font-weight:600;color:var(--c3);text-decoration:underline;text-decoration-thickness:1.6px;text-underline-offset:3px}
.folio{position:absolute;left:40px;right:40px;bottom:17px;display:flex;justify-content:space-between;gap:16px;color:var(--encre-2);font-size:10pt;line-height:1.2;z-index:3}.folio b{color:var(--encre)}
.btn{display:inline-block;padding:13px 24px 14px;background:var(--btn);color:var(--nuit);font-weight:800;font-size:14pt;line-height:1.1;letter-spacing:-.01em;box-shadow:-5px 6px 0 var(--om-b,rgb(3 9 45/.5))}
/* couverture */
.couv,.fin{background:var(--champ);color:#FDFDFB}
.scene{position:absolute;inset:0;width:100%;height:100%;z-index:0;overflow:visible}
.couv .marque{position:absolute;left:40px;top:33px;font-weight:800;font-size:17pt;line-height:1;letter-spacing:-.03em}.couv .pour{position:absolute;right:40px;top:31px;text-align:right;color:#DCE7F6}
.couv h1{position:absolute;left:37px;top:82px;right:0;font-weight:800;letter-spacing:-.036em;line-height:.95}.couv h1>span{display:block;white-space:nowrap}
.bande{position:relative;z-index:2;background:var(--papier);color:var(--encre);clip-path:polygon(0 13px,100% 0,100% 100%,0 100%)}
.couv .bande{position:absolute;left:0;right:0;bottom:0;height:196px;padding:31px 40px 24px;display:flex;flex-direction:column;justify-content:space-between}.couv .promesse{font-weight:600;line-height:1.28;margin-block:auto;letter-spacing:-.008em;text-wrap:pretty}
.couv .appel{margin-top:9px;padding-top:11px;border-top:3px solid var(--trait);color:var(--encre-2);text-wrap:pretty}
/* la réponse */
.rep{display:flex;flex-direction:column}
.rep .tete{position:relative;padding:44px 40px 40px;background:var(--fond);clip-path:polygon(0 0,100% 0,100% calc(100% - 15px),0 100%)}.rep h2{font-weight:800;font-size:31pt;letter-spacing:-.034em;line-height:.97;text-wrap:balance}
.rep .mot{position:relative;display:flex;align-items:center;gap:14px;padding:16px 14px 16px 40px}.rep .chapo{flex:1;text-wrap:pretty}.rep .mot .ob{flex:none;width:262px;margin:-26px -10px 0 -14px}
.pts{flex:1;display:flex;flex-direction:column;margin:0 40px 54px}.pts li{flex:1 1 auto;display:flex;align-items:center;gap:18px;padding:9px 0;border-top:3px solid var(--trait);font-weight:600;font-size:14pt;line-height:1.28;letter-spacing:-.008em;text-wrap:balance}.pts li:last-child{border-bottom:3px solid var(--trait)}.pts svg{flex:none;width:24px;height:30px;overflow:visible}
/* la fiche */
.fiche{display:flex;flex-direction:column;padding:36px 40px 70px;background:var(--papier)}
.fiche::before{content:"";position:absolute;right:0;bottom:0;width:62px;height:62px;background:var(--fond);z-index:0}.fiche::after{content:"";position:absolute;right:0;bottom:0;width:62px;height:62px;background:var(--lum);clip-path:polygon(0 0,100% 0,0 100%);z-index:1}
.fiche .f-t{margin-bottom:14px}.fiche .f-t .w{font-weight:800;font-size:11pt;line-height:1;color:var(--fil);letter-spacing:-.01em;margin-bottom:9px}.fiche h2{font-weight:800;font-size:33pt;letter-spacing:-.035em;line-height:.96;text-wrap:balance}.fiche .f-t p.cs{margin-top:9px;text-wrap:pretty}
.fiche .champs{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:0}.fiche .folio{right:76px;justify-content:flex-start;gap:14px}
.ch{display:flex;flex-direction:column}.ch .lb{font-weight:800;line-height:1.25;letter-spacing:-.006em;text-wrap:pretty}.ch .ai{color:var(--encre-2)}
.bo{background:#E3E9F7;border-bottom:2.5px solid var(--c3)}.ch-texte{flex:var(--g,1) 1 auto}.ch-texte .bo{flex:1 1 auto;margin-top:6px;min-height:var(--h)}
/* une boîte haute se lit comme un cahier : une réglure par ligne attendue, seulement quand elle passe sous le texte tapé (40 px par ligne) */
.bo:is(.l2,.l3,.l4){position:relative;container-type:size}.bo .rg{display:none;position:absolute;left:0;right:0;height:2px;margin-top:-1px;background:#C3CEEC}@container (min-height:80px){.l2 .rg{display:block}}@container (min-height:120px){.l3 .rg{display:block}}@container (min-height:160px){.l4 .rg{display:block}}
.ch-choix{padding:9px 12px 10px;background:var(--fond);margin-inline:-12px}.ch-choix.ligne{flex-direction:row;align-items:center;justify-content:space-between;gap:14px}.ch-choix .op{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:7px}.ch-choix.ligne .op{margin:0;flex-wrap:nowrap;gap:13px}.op span.o{display:flex;align-items:center;gap:7px;white-space:nowrap}.op.long{flex-direction:column;gap:6px}.op.long span.o{white-space:normal;align-items:flex-start}
.ro{flex:none;width:19px;height:19px;border:2.5px solid var(--nuit);border-radius:50%;background:#FDFDFB}.ca{flex:none;width:20px;height:20px;border:2.5px solid var(--nuit);background:#FDFDFB;margin-top:1px}
.ch-case{flex-direction:row;gap:12px;align-items:flex-start;line-height:1.3}.ch-case p{text-wrap:balance}.ch-case p:has(b){text-wrap:pretty}.cases{flex:var(--g,0) 1 auto;display:flex;flex-direction:column;justify-content:space-between;gap:9px}
.ch-tab{flex:var(--g,1.4) 1 auto}.ch-tab .tt{font-weight:800;line-height:1.25;margin-bottom:6px}.gr{flex:1 1 auto;display:grid;gap:4px;grid-auto-rows:minmax(var(--rh,33px),1fr)}.gr .he{align-self:end;text-wrap:balance;font-weight:600;color:var(--encre-2);padding:0 6px 2px 0}.gr .he,.gr .tx{font-size:11pt;line-height:1.2}.gr .tx{align-self:center;padding:3px 6px 3px 0;font-weight:600;text-wrap:balance}.gr .bo{min-height:var(--rh,33px)}
/* la grille de réponses */
.mat{flex:var(--g,1) 1 auto;display:flex;flex-direction:column;gap:4px;margin-right:-12px}.mx{display:grid;align-items:stretch;flex:1 1 auto}.mx.mt{flex:none}.mx.mt p{text-align:center;font-weight:600;color:var(--encre-2);text-wrap:balance;align-self:end;padding-bottom:4px;line-height:1.16}.mx .tg{align-self:end;font-weight:800;line-height:1.2;padding-bottom:3px}.mx .q{align-self:center;padding:7px 16px 8px 0;line-height:1.3;font-weight:600;text-wrap:pretty}.mx .q.an{font-weight:400}.mx .mo{display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--fond) 62%,var(--papier))}
/* le verdict */
.ver{display:flex;flex-direction:column}.ver .corps{flex:1;display:flex;flex-direction:column;padding:38px 40px 0}.ver h2{font-weight:800;font-size:29pt;letter-spacing:-.033em;line-height:.98;text-wrap:balance}.ver .corps>p{margin-top:9px;text-wrap:pretty}
.cas{flex:1;display:flex;flex-direction:column;margin:14px 0 4px}
.vd{position:relative;flex:1 1 auto;padding:0 0 12px 58px}.vd .in{position:relative;padding:11px 0 0}.vd .si{font-weight:800;font-size:15pt;line-height:1.16;letter-spacing:-.016em;text-wrap:balance}.vd .al{margin-top:3px;line-height:1.36;text-wrap:pretty}.vd .li{margin-top:2px;line-height:1.36}
.vd>svg{position:absolute;left:0;top:0;width:50px;height:100%;overflow:visible}.vd:last-child{flex-grow:0}.ra{fill:none;stroke:var(--champ);stroke-width:9}.st{fill:#FDFDFB;stroke:var(--champ);stroke-width:5.5}.bu{fill:none;stroke:var(--nuit);stroke-width:8}
.vd.rien{padding-left:0}.vd.rien .in{margin:0 -40px 0 29px;padding:13px 128px 15px 29px;background:var(--fond);clip-path:polygon(0 0,100% 0,100% 100%,0 100%,13px 50%)}.vd.rien>svg{z-index:2}.vd .minou{position:absolute;right:36px;bottom:13px;width:84px;height:52px}
.ver.serre .corps{padding-top:30px}.serre .cas{margin:8px 0 6px}.serre .vd{padding-bottom:7px}.serre .vd .si{font-size:14pt}.serre .vd.rien .in{padding-block:9px 11px}.serre .appelb{padding:29px 40px 26px}
.ver .relais{position:relative;flex:1 1 auto;min-height:20px}.ver .relais svg{position:absolute;left:0;top:0;width:50px;height:100%;overflow:visible}
.ver.grand .corps{padding-top:42px}.ver.grand.suite .corps{padding-top:0}.ver.grand h2{font-size:32pt}.grand .cas{margin-top:20px;margin-bottom:0}.grand.suite .cas{margin-top:0}.grand .vd{flex:0 0 auto;padding-bottom:calc(16px + var(--j,0px))}.grand .vd .si{font-size:18pt;line-height:1.1;letter-spacing:-.022em}.grand .vd .al{font-size:14pt;margin-top:6px;line-height:1.36}.grand .vd .li{margin-top:5px}.grand .vd.rien .in{padding-block:14px 18px}.ver.grand .folio{left:98px}.grand.suite .relais{flex:none;height:42px;min-height:0}
.ver.moyen h2{font-size:29pt}.moyen .cas{margin-top:14px}.moyen .vd{padding-bottom:calc(9px + var(--j,0px))}.moyen .vd .si{font-size:15.5pt;line-height:1.14}.moyen .vd .al{font-size:13pt;margin-top:3px;line-height:1.35}.moyen .vd .li{margin-top:2px}.moyen .vd.rien .in{padding-block:11px 13px}
.pose{position:relative;z-index:2;margin:auto 40px -30px auto}.pose .ob{display:block;max-width:none}
.appelb{position:relative;margin-top:auto;padding:36px 40px 36px;background:var(--champ);color:#FDFDFB;clip-path:polygon(0 0,100% 14px,100% 100%,0 100%);display:flex;align-items:center;justify-content:space-between;gap:22px}.appelb p{flex:1;line-height:1.36;text-wrap:pretty}.appelb .btn{flex:none;text-align:center;font-size:13pt;padding:13px 16px 14px;max-width:164px}
/* pour comprendre */
.com{padding-top:0;display:flex;flex-direction:column}.com .flux{flex:1;display:flex;flex-direction:column;padding:0 40px 56px;min-height:0}.com .flux.nu{padding-top:42px}
.bl-t{position:relative;margin:0 -40px;padding:38px 40px 32px;clip-path:polygon(0 0,100% 0,100% calc(100% - 13px),0 100%)}.bl-t+*{margin-top:8px}.bl-t.dans{margin-top:18px;padding-top:28px;clip-path:polygon(0 12px,100% 0,100% calc(100% - 12px),0 100%)}.bl-t h3{font-weight:800;font-size:25pt;letter-spacing:-.032em;line-height:1;text-wrap:balance}.bl-t p{margin-top:9px;text-wrap:pretty}.bl-t .ob{position:absolute;width:150px;right:26px;top:16px}
.carte{padding:calc(13px + var(--j,0px)/2) 0}.carte+.carte{border-top:3px solid var(--trait)}.carte h4{font-weight:800;font-size:15pt;line-height:1.16;letter-spacing:-.016em;text-wrap:balance}.carte .co{margin-top:4px;text-wrap:pretty}.carte .so{margin-top:3px;color:var(--encre-2)}
.carte .al{margin-top:8px;padding:7px 12px 8px;background:var(--lum);line-height:1.34;text-wrap:pretty;margin-left:18px;clip-path:polygon(0 0,100% 0,calc(100% - 9px) 50%,100% 100%,0 100%);padding-right:22px}
.tab{width:100%;border-collapse:collapse;margin:14px 0 4px}.tab th,.tab td{text-align:left;vertical-align:top;padding:9px 12px 10px 0;font-weight:400;line-height:1.3}.tab thead th{font-weight:600;font-size:11pt;color:var(--encre-2);padding-bottom:6px}.tab tbody tr{border-top:3px solid var(--trait)}.tab tbody th{font-weight:800}.tab .nw{white-space:nowrap}.tab.serre :is(th,td){font-size:11pt}.leg{margin:12px 0 2px;color:var(--encre-2)}.leg b{color:var(--encre)}.ct .co b{font-weight:600}.enc+.bl-t.dans,.exe+.bl-t.dans{margin-top:26px}
.para{margin-top:calc(12px + var(--j,0px)*.4);text-wrap:pretty}
.enc{margin:calc(14px + var(--j,0px)*.5) -40px 6px 0;padding:calc(18px + var(--j,0px)*.25) 40px calc(20px + var(--j,0px)*.25) 22px;background:var(--fond);clip-path:polygon(0 0,100% 0,100% 100%,16px 100%,0 calc(100% - 16px))}.enc h4{font-weight:800;font-size:15pt;line-height:1.14;letter-spacing:-.016em}.enc p{margin-top:5px;text-wrap:pretty}
.exe{position:relative;margin:calc(16px + var(--j,0px)*.5) 0 6px;padding:calc(20px + var(--j,0px)*.5) 24px calc(24px + var(--j,0px)*.5);background:#E6E9F5}.exe::after{content:"";position:absolute;right:0;bottom:0;width:34px;height:34px;background:var(--lum);clip-path:polygon(0 0,100% 0,0 100%)}.exe::before{content:"";position:absolute;right:0;bottom:0;width:34px;height:34px;background:var(--papier)}.exe h4{font-weight:800;font-size:15pt;line-height:1.14;letter-spacing:-.016em;text-wrap:balance}.exe p{margin-top:6px;text-wrap:pretty}
.srcs.un{margin:0}.bl-t+.srcs{margin-top:6px}.bl-t+.srcs li{border-top:0}.srcs li{padding:8px 0;border-top:2px solid var(--trait)}.srcs b{font-weight:800}.srcs .ad{display:block;color:var(--encre-2);overflow-wrap:anywhere}.lim{text-wrap:pretty;margin-top:12px;padding-top:10px;border-top:2px solid var(--trait)}
.decor{position:absolute;left:0;right:0;bottom:0;z-index:0}.decor .sol{position:absolute;left:0;right:0;bottom:0;height:46%;background:var(--fond);clip-path:polygon(0 10px,100% 0,100% 100%,0 100%)}.decor .ob{position:absolute;bottom:46px;max-width:none}
/* la dernière page */
.fin{display:flex;flex-direction:column}.fin .haut{padding:42px 40px 0;position:relative;z-index:3}.fin h2{font-weight:800;font-size:32pt;letter-spacing:-.034em;line-height:.97;text-wrap:balance}.fin .tx{margin:13px 0 19px;color:#EEF2FC;text-wrap:pretty}.fin .act{display:flex;align-items:center;gap:22px}.fin .act .btn{flex:none}.fin .direct{font-weight:600;color:#EEF2FC;text-wrap:balance}
.fin .sc{flex:1;position:relative;min-height:0}.fin .sc svg{position:absolute;overflow:visible}.fin .simon{position:absolute;right:0;bottom:-14px;display:block}
.fin .bande{padding:30px 40px 22px}.fin .bande h3{font-weight:800;font-size:14pt;line-height:1.1;letter-spacing:-.014em;margin-bottom:7px}.fin .bande li{padding:6px 0 7px;border-top:3px solid var(--trait);line-height:1.28}.fin .bande li span{display:block;color:var(--encre-2)}
.dense .haut{padding-top:34px}.dense .tx{margin:10px 0 14px}.dense .bande{padding:26px 40px 18px}.dense .bande li{padding:4px 0 5px}
.fin.seule .haut{padding-top:58px}.fin.seule .tx{font-size:16pt;line-height:1.36;margin:18px 0 26px}.fin.seule .bande{height:56px;padding:0}
.fin .joindre{position:absolute;z-index:1;right:0;bottom:-14px;width:348px;padding:10px 30px 23px 26px;background:var(--papier);color:var(--encre);clip-path:polygon(17px 0,100% 0,100% 100%,0 100%)}.fin .nom{height:21px;line-height:19px;white-space:nowrap}.fin .nom b{font-weight:800}.fin .jo{margin-top:3px;font-weight:600;line-height:1.26;text-wrap:balance}
${cssObjets}${cssPapier}${cssChat}${cssFeuille}
.ob{max-width:none}.chat{--chat:#0A1440}
*,*::before,*::after{animation:none!important;transition:none!important}
`;
