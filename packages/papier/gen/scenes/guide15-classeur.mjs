import { nu, lignesDe, signe } from './billet-modele.mjs'; import { bouge, nomBarre, nomOnglet } from './guide-classeur.mjs';

const EN_L_AIR = /(?:[,\s]+(?:est|sont|se|côté|vs|toujours|deux|trois|quatre|cinq|six|à|au|aux|de|du|des|en|et|ou|où|par|pour|sur|que|qui))+…$/;
export const largeurDe = (x, corps, graisse) => [...x].reduce((s, c) => s + signe(c, graisse) * corps, 0);
export const libelle = (h, max, places, graisse = 700) => {
  const net = (y) => y.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&'), html = (y) => y.replace(/&/g, '&amp;').replace(/\u00a0/g, '&nbsp;');
  const x = net(h), large = nomBarre(h, max), tel = places.map((w) => nomOnglet(x, (y) => largeurDe(y, 16, graisse) <= w).replace(EN_L_AIR, '…')), par = new Map();
  [[net(large), 'nb-g'], [tel[0], 'nb-m'], [tel[1], 'nb-p']].forEach(([y, k]) => par.set(y, [...(par.get(y) || []), k]));
  return par.size < 2 ? large : [...par].map(([y, k]) => `<span class="${k.join(' ')}">${html(y)}</span>`).join(''); };
export const cssLibelle = `.nb-g,.nb-m,.nb-p{display:none}@media (min-width:481px){.nb-g{display:inline}}@media (min-width:390px) and (max-width:480px){.nb-m{display:inline}}@media (max-width:389px){.nb-p{display:inline}}`;
export const barre15 = (nom, noms) => `<a class="gu-barre" href="#sommaire" data-arret aria-label="Retour au sommaire"><span class="gu-ou" aria-hidden="true"><span>${nom}</span>${noms.map(([, x], i) => `<span style="animation-timeline:--pt${i}">${libelle(x, 28, [228, 198])}</span>`).join('')}</span><span class="gu-voir">Sommaire</span></a>`;

export const garde = (html, { G, h1, lede }) => {
  const m = /<div class="gu-image" aria-hidden="true" data-visuel>[\s\S]*?<\/div>(?=<span class="gu-at")/.exec(html), sous = / ?: (.+)$/.exec(nu(h1))?.[1] || '', cm = G.cm.c * G.cm.k + (G.h1[1] ? lignesDe(sous, 21, 306, 700) * 24 + 13 : 0), dit = 56 + 8 + 2 + 44 + cm + 12 + 20 + lignesDe(lede, 17, 282) * 24.2 + 12 + 58,
    rend = Math.min(G.cm.c - 44, Math.max(0, (164 - (844 - dit - 52)) / G.cm.k)), h = dit - rend * G.cm.k;
  return (rend > 0 ? html.replace(/--cm:[\d.]+cqw/, `--cm:${((G.cm.c - rend) / 3.66).toFixed(2)}cqw`) : html).replace(m[0], '').replace('<span class="gu-perche"', `${m[0].replace('class="gu-image"', `class="gu-image" style="--dit:${Math.round(h)}px"`)}<span class="gu-perche"`)
    .replace('<span class="gu-corne" aria-hidden="true"></span>', '<a class="gu-corne" href="#reponse"><span>La réponse</span></a>')
    .replace(/(<div class="gu-agir"><div class="ctas">[\s\S]*?<\/div>)(<p class="qui">)/, '$1<a class="gu-lire" href="#reponse">Lire la réponse</a>$2'); };

const TAB = 'polygon(0 0,calc(100% - 12px) 0,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)', BAS = 'polygon(0 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,9px 100%,0 calc(100% - 9px))';
export const cssClasseur15 = `
/* l'image est rangée dans le texte de la page de garde : derrière lui au bureau, entre le titre et l'étiquette au téléphone */
.gu-texte .gu-image{z-index:-1}
@media (min-width:1200px){.gu-image .theatre{--ha:min(calc((var(--hg) - var(--ht) - 3.2cqw - 40px)*var(--y)),calc((var(--libre) - 24px)*var(--l)))}}
/* le coin corné : on le touche, la page tourne */
.gu a.gu-corne{width:84px;height:84px;clip-path:none;background:linear-gradient(135deg,var(--lum) 50%,var(--papier) 50%);z-index:4;text-decoration:none;filter:none;transition:width .25s cubic-bezier(.3,.1,.2,1),height .25s cubic-bezier(.3,.1,.2,1)}
.gu-corne span{position:absolute;right:calc(100% + 12px);bottom:16px;width:max-content;padding:9px 18px 10px;background:var(--papier);color:var(--encre);font-weight:700;font-size:17px;line-height:1.2;clip-path:${TAB};text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}.gu a.gu-corne:is(:hover,:focus-visible){width:112px;height:112px}.gu a.gu-corne:focus-visible{outline:3px solid var(--encre);outline-offset:-6px}
.gu-lire{display:none}
/* le titre des questions n'est pas plus gros qu'un chapitre */
.gu .gu-faq .q-tete h2{font-size:clamp(28px,2.7vw,40px);line-height:1.1;max-width:14em}
/* l'intercalaire bascule d'un coup au jaune : il se tire de la gauche, il ne passe plus par le gris */
.gu-onglets a::after{transform-origin:0 50%}
/* la perforeuse a laissé ses confettis au fond du classeur */
.gu-classeur .gu-reliure::after{content:"";position:absolute;left:36px;bottom:26px;width:64px;height:56px;background:radial-gradient(circle at 12px 44px,var(--papier) 0 6px,transparent 6.6px),radial-gradient(circle at 33px 38px,var(--lum) 0 6px,transparent 6.6px),radial-gradient(circle at 24px 16px,var(--b90) 0 6px,transparent 6.6px),radial-gradient(circle at 52px 48px,var(--b76) 0 6px,transparent 6.6px)}
@media (max-width:900px){.gu-classeur .gu-reliure::after{display:none}
/* l'ouverture, composée pour le téléphone : titre, dessin, chapô et bouton dans le premier écran. --dit : tout ce qui n'est pas le dessin */
.gu-texte{padding-bottom:40px}.gu-texte .gu-image{order:0;z-index:0;align-self:stretch;width:auto;margin:12px -16px 0 -38px;--hi:clamp(108px,100svh - var(--dit) - 52px,262px);height:var(--hi);inset:auto}
.gu-texte .gu-image .theatre{--ha:min(calc((var(--hi) - 24px)*var(--y)),calc((100cqw - 24px)*var(--l)))}.gu-texte .gu-image .ap{bottom:calc(20px + var(--ha)*-.045)}
.gu-perche{margin-top:-20px;order:0}.gu-etiquette{z-index:1}
.gu a.gu-corne{width:44px;height:44px}.gu-corne span{display:none}
.gu-lire{display:flex;align-items:center;justify-content:center;min-height:44px;color:var(--encre)!important;font-weight:700;font-size:17px;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}
/* le métal revient : un anneau dans la marge du haut et dans celle du bas de chaque feuille, là où il n'y a pas de texte */
.gu-f>.gu-at{display:block;--a1:25px;--a2:calc(100% - 26px)}.gu-f{padding-block:54px 60px!important}
/* la feuille qu'on lit montre son propre onglet, au bord droit */
.gu-chap{position:relative}.gu-chap::before,.gu-faq::before{content:"";position:absolute;z-index:1;left:100%;top:64px;width:10px;height:104px;background:var(--lum);clip-path:polygon(0 0,40% 0,100% 7px,100% calc(100% - 7px),40% 100%,0 100%)}
/* la barre : une rangée d'intercalaires accrochée sous l'en-tête. Le jaune dit où l'on est, les autres dépassent derrière */
.gu-barre{padding:0;gap:0;background:var(--nuit);box-shadow:0 5px 0 color-mix(in srgb,var(--nuit) 24%,transparent);align-items:stretch}
.gu-barre .gu-ou{flex:0 1 auto;align-items:center;background:var(--lum);clip-path:${BAS};margin-bottom:3px;padding:0 20px 0 var(--marge)}
.gu-barre::before{content:"";order:1;flex:1 1 0;min-width:30px;margin-bottom:9px;background:repeating-linear-gradient(90deg,var(--nuit) 0 4px,var(--b76) 4px 25px,var(--nuit) 25px 29px,var(--b90) 29px 50px,var(--nuit) 50px 54px,var(--b64) 54px 75px)}
.gu-barre .gu-voir{order:2;display:flex;align-items:center;background:var(--b90);clip-path:${BAS};margin:0 0 3px 4px;padding:0 var(--marge) 0 16px}
.gu .gu-faq .q-tete h2{font-size:clamp(26px,7.2vw,36px)}}
@media (max-width:480px){.gu-barre::before{min-width:10px}.gu-barre .gu-ou{padding-right:14px}}
${cssLibelle}
/* un téléphone dont le navigateur garde ses barres : tout se resserre, le bouton reste dans le premier écran */
@media (max-width:600px) and (max-height:740px){.gu-heros h1{font-size:min(var(--cm),40px)}.gu-heros h1 .gu-sous{font-size:19px;margin-top:.24em}.gu-heros .lede{font-size:16px;line-height:1.38}.gu-et{padding-block:14px 12px;gap:10px}.gu-texte .gu-image{--hi:clamp(92px,100svh - var(--dit) - 20px,140px);margin-top:2px}.gu-texte .gu-image .theatre{--ha:min(calc((var(--hi) + 62px)*var(--y)),calc((100cqw - 24px)*var(--l)))}.gu-texte .gu-image .ap{bottom:calc(-58px + var(--ha)*-.045)}.gu-perche{margin-top:-22px}}
@media (max-width:600px) and (max-height:600px){.gu-texte .gu-image{display:none}.gu-perche{margin-top:14px}.gu-heros h1{font-size:min(var(--cm),36px)}.gu-et{padding-block:10px 10px;gap:8px}.gu-heros .lede{line-height:1.33}}
/* ---------- le mouvement ---------- */
${bouge(`
/* à l'arrivée, un courant d'air soulève la page de garde, une fois : elle tient par ses anneaux, elle tourne */
.gu-garde{animation:gu-tourne linear both,gu-souffle 1.5s .7s cubic-bezier(.45,.05,.4,1);animation-timeline:--garde,auto;animation-range:exit 0% exit calc(0% + var(--lt)),normal}/* au téléphone, la feuille tient toute la largeur : la soulever agrandit le titre pendant que le pouce défile. Elle attend qu'on la tourne */@media (max-width:900px){.gu-garde{animation:gu-tourne linear both;animation-timeline:--garde;animation-range:exit 0% exit calc(0% + var(--lt))}}@keyframes gu-souffle{0%,100%{rotate:y 0deg}42%{rotate:y -9deg}60%{rotate:y -7.5deg}}
/* la réponse se découvre du haut vers le bas : jamais le milieu du paragraphe avant son titre */
.gu-rep:not(.bi-seule) .bi-r:not(.gu-prix)>*,.gu-rep>.direct-texte>:not(h2):not(.bi-r):not(.gu-prix),.gu-rep.bi-seule .bi-r:not(.gu-prix)>*{animation:gu-jour linear both;animation-timeline:--garde;animation-range:exit calc(0% + var(--lt)*.54) exit calc(0% + var(--lt)*.82)}.gu-rep:not(.bi-seule)>.bref{position:relative}.gu-rep:not(.bi-seule)>.bref::after{content:"";position:absolute;z-index:2;inset:-14px -24px -24px -14px;background:var(--papier);transform-origin:50% 100%;pointer-events:none;animation:gu-cache linear both;animation-timeline:--garde;animation-range:exit calc(0% + var(--lt)*.56) exit calc(0% + var(--lt)*.88)}@keyframes gu-cache{0%{transform:none;visibility:visible}99%{visibility:visible}100%{transform:scaleY(0);visibility:hidden}}.gu-rep .bi-r>*{animation-range:exit calc(0% + var(--lt)*.76) exit calc(0% + var(--lt))!important}@keyframes gu-jour{from{clip-path:inset(-12px -20px 100% -20px)}to{clip-path:inset(-12px -20px -20px -20px)}}
.gu-classeur:has(.gu-rep :focus-visible) .gu-rep *{animation:none}.gu-classeur:has(.gu-rep :focus-visible) .gu-rep>.bref::after{content:none}
/* le coin d'une feuille finie se plie */
.gu-f::after{transform-origin:100% 100%;animation:gu-plie linear both;animation-timeline:view();animation-range:cover 20px cover 190px}@keyframes gu-plie{from{scale:.12}}
.gu-onglets a::after{animation-name:gu-tire}@keyframes gu-tire{0%{opacity:1;transform:scaleX(0)}3%,97%{opacity:1;transform:none}100%{opacity:1;transform:scaleX(0)}}`)}
`;
