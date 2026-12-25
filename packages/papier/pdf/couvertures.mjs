// couvertures.mjs : une scène par silo. Même papier découpé, même lampe en haut à droite, même feuille au coin jaune ; ce qui la tient change, et c'est lui que l'on reconnaît en vignette.
//   agents : la règle articulée la tient          claude : quelqu'un la dicte            web : on la lit avec des lunettes      applications : elle pend au mur d'outils
//   commercial : elle est branchée au standard    acquisition : elle est affichée en rue  donnees : elle s'appuie au cadran       formation : le vélo à petites roues part avec elle
//   conformite : la cire et le cachet             conseil : les lignes y mènent           automatisation : le petit train la porte
// Repère : la page elle-même, 559,37 × 793,70. La bande de papier commence à 611 à gauche, 598 à droite. couverture() met la scène à la place que laisse le titre, puis pose le disque dessous.
import { A5, n } from './outils.mjs'; import { feuille, ombreFeuille, FE } from './feuille.mjs'; import { objet } from '../kit-v15/objets.mjs';
import { agent, ombreAgent, cssPieces } from '../gen/scenes/agents14p-pieces.mjs'; import { veloSeul } from '../gen/scenes/formation15-gens.mjs'; import { cire, bout } from '../gen/scenes/legal15-objets.mjs'; import { perso } from '../gen/scenes/billet-pantins.mjs'; import { pliee, drapeau } from './carte.mjs';
const L = n(A5.l), H = n(A5.h), SOL = 612;
const scene = (c, css = '') => `<svg class="scene" viewBox="0 0 ${L} ${H}" aria-hidden="true">${css ? `<style>${css}</style>` : ''}${c}</svg>`;
const V = (c) => (c[0] === '#' ? c : `var(--${c})`), f = (c, d, x = '') => `<path fill="${V(c)}"${x} d="${d}"/>`, t = (c, d, w, x = '') => `<path fill="none" stroke="${V(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x} d="${d}"/>`, r = (c, x, y, R, plus = '') => `<circle fill="${V(c)}" cx="${n(x)}" cy="${n(y)}" r="${n(R)}"${plus}/>`;
// l'ombre pleine d'une forme : la même, plus bas à gauche
const om = (d, dx = -14, dy = 12) => `<path fill="var(--sol)" fill-opacity=".5" transform="translate(${dx} ${dy})" d="${d}"/>`, omt = (d, w, dx = -10, dy = 9) => `<path fill="none" stroke="var(--sol)" stroke-opacity=".5" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${dx} ${dy})" d="${d}"/>`;
// la feuille posée : x, y du milieu de son bord haut ; e échelle ; a inclinaison
export const posee = (d, x, y, e, a = 0, om2 = [-20, 17]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${e}) translate(${-FE.l / 2} 0)">${om2 ? ombreFeuille(...om2) : ''}${feuille(d)}</g>`;
// un objet du kit, posé dans la scène avec ses couleurs de nuit : x, y du coin haut gauche ; w largeur
const obj = (nom, x, y, w) => { const m = objet(nom).match(/<span class="([^"]+)"[^>]*><svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/); return `<svg x="${x}" y="${y}" width="${w}" height="${n(w * .75)}" viewBox="${m[2]}" overflow="visible"><g class="sombre"><g class="${m[1]}">${m[3]}</g></g></svg>`; };

// Par silo : le disque [x, y, rayon, rayon intérieur, teintes], le haut de ce qui tient dans la scène, et de combien elle peut grandir quand le titre est court
const G = {
  agents: { d: [374, 446], top: 285, max: 1 }, claude: { d: [388, 452, 200, 168], top: 300 }, web: { d: [374, 446], top: 288 }, applications: { top: 290 }, commercial: { d: [404, 446], top: 298 }, acquisition: { d: [384, 436, 206, 170, 'b45', 'b52'], top: 211 },
  donnees: { d: [396, 446], top: 297 }, formation: { d: [384, 446], top: 289 }, conformite: { d: [384, 446], top: 292 }, conseil: { d: [392, 446], top: 292 }, niveau: { d: [392, 446], top: 292 }, automatisation: { d: [396, 446], top: 293 }, cartographie: { d: [392, 446], top: 288 },
};
const S = {
  // agents : la règle articulée du site se tend et tient la feuille. Son œillet la regarde
  agents: (d) => { const k = .72, p = { S: [116, 900], E: [120, 452], W: [508, 392], phi: 3 };
    return [`<g transform="scale(${k})">${ombreAgent(p, 0, { e1: 62, e2: 58, dx: -16, dy: 14 })}${agent(p, `<g transform="translate(-141 34) scale(.94)">${ombreFeuille(-18, 16)}${feuille(d)}</g>`, { e1: 62, e2: 58, n1: 1, n2: 9, inv: 1 })}</g>`, cssPieces.replace(/\.ag14[^}]*}/g, '').replace(/\.oe-p\{[^}]*\}/, '.oe-p{transform:translate(-.6px,4.6px)}')]; },

  // claude : on écrit à Claude comme on parle à quelqu'un. La demande tient dans la bulle. Aux pieds, l'objet du document
  claude: (d, y) => { const o = { 'checklist-90-jours-claude': 'calendrier', 'guide-achat-claude-pme': 'calculette', 'kit-conformite-claude-entreprise': 'cles', 'pack-skills-claude-pme': 'postits' }[d.slug] || 'clavier';
    return [`${f('fond', `M124 424L${252} ${n(388 + y)}L${238} ${n(494 + y)}Z`)}${posee(d, 398, 306, .66, 3)}<g class="cv-p"><g class="cv-po" transform="translate(-13 9)">${perso({ x: 66, y: 672, e: 1.5, t: 'elle', coif: 'carre', haut: 'veste', p: 5, tete: -8, ma: [40, -136], mr: [28, -92], pa: [14, 0], pr: [-14, 0] })}</g>${perso({ x: 66, y: 672, e: 1.5, t: 'elle', coif: 'carre', haut: 'veste', p: 5, tete: -8, ma: [40, -136], mr: [28, -92], pa: [14, 0], pr: [-14, 0] })}</g>${obj(o, 142, 486, 168)}`,
      `.cv-p .bp-elle{--ha:var(--papier);--ma:var(--b90);--ma2:var(--b64);--ba:var(--b52);--ba2:var(--b45)}.bp-ha{fill:var(--ha)}.bp-ma{fill:var(--ma)}.bp-ma2{fill:var(--ma2)}.bp-ba{fill:var(--ba)}.bp-ba2{fill:var(--ba2)}.cv-p .ab-peau{fill:#F3C9A8}.cv-p .bp-ch{fill:var(--sol)}.cv-p .bp-cs{fill:var(--sol)}.cv-po{opacity:.5}.cv-po *{fill:var(--sol)!important}`]; },

  // web : le site se regarde comme chez l'opticien. Le verre grossit ce qui est écrit, et le coin jaune
  web: (d) => { const A = [262, 520], B = [444, 514], R = 76, pz = [366, 294, .72, -3], F = posee(d, ...pz, null), but = [[318, 470], [442, 548]], verre = ([x, y], i) => `<clipPath id="cv-v${i}"><circle cx="${x}" cy="${y}" r="${R - 6}"/></clipPath><g clip-path="url(#cv-v${i})">${r('h3', x, y, R)}<g transform="translate(${x} ${y}) scale(1.5) translate(${-but[i][0]} ${-but[i][1]})">${F}</g>${f('papier', `M${x - 74} ${y + 10}L${x - 4} ${y - 80}H${x + 26}L${x - 74} ${y + 48}Z`, ' fill-opacity=".34"')}</g>`, cercle = ([x, y]) => `M${x - R} ${y}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0Z`, pont = `M${A[0] + R - 3} ${A[1] - 16}C${A[0] + R + 8} ${A[1] - 44} ${B[0] - R - 8} ${B[1] - 42} ${B[0] - R + 3} ${B[1] - 14}`, br = `M${A[0] - R} ${A[1] - 16}L64 446C46 440 36 452 40 474`, bd = `M${B[0] + R} ${B[1] - 16}L575 484`;
    return [`${posee(d, ...pz)}${omt(br, 14)}${omt(cercle(A), 19)}${omt(cercle(B), 19)}${omt(pont, 16)}${t('b64', br, 14)}${verre(A, 0)}${verre(B, 1)}${t('nuit', cercle(A), 19)}${t('nuit', cercle(B), 19)}${t('nuit', pont, 16)}${t('b58', `M${A[0] - 60} ${A[1] - 47}A${R} ${R} 0 0 1 ${A[0] + 30} ${A[1] - 70}M${B[0] - 58} ${B[1] - 49}A${R} ${R} 0 0 1 ${B[0] + 32} ${B[1] - 69}`, 5)}${t('nuit', bd, 14)}`]; },

  // applications : le mur d'outils. Un contour est vide : c'est l'outil que la fiche décrit
  applications: (d) => { const P = 'M30 306L575 290V640H30Z', trous = Array.from({ length: 11 }, (_, j) => Array.from({ length: 20 }, (_, i) => `M${51 + i * 27} ${326 + j * 27}h.01`).join('')).join(''), marteau = 'M-52 0H34V-8H54V42H34V36H15L19 214A15 15 0 0 1 -13 214L-9 36H-52C-70 34 -84 44 -92 58C-94 32 -78 4 -52 0Z', cle = 'M-22 14A34 34 0 1 1 22 14L16 34V178L22 196A30 30 0 1 1 -22 196L-16 178V34Z', tour = 'M-6 0H6L9 92H-9ZM-9 92H9V108H-9ZM-17 108H17L20 212A20 20 0 0 1 -20 212Z';
    return [`${om(P, -14, 12)}${f('fond', P)}${f('sol-s', 'M30 306L44 305.6V640H30Z')}${t('mi', trous, 6)}
<g transform="translate(92 336)">${om(tour, -9, 9)}${f('b76', 'M-6 0H6L9 92H-9Z')}${f('nuit', 'M-9 92H9V108H-9Z')}${f('champ', 'M-17 108H17L20 212A20 20 0 0 1 -20 212Z')}${f('b52', 'M7 108H17L20 212A20 20 0 0 1 11 226Z')}</g>
<g transform="translate(200 344)">${om(marteau, -9, 9)}${f('papier', 'M-9 36H15L19 214A15 15 0 0 1 -13 214Z')}${f('b90', 'M-9 36H0L-1 228A15 15 0 0 1 -13 214Z')}${f('nuit', 'M-52 0H34V-8H54V42H34V36H-52C-70 34 -84 44 -92 58C-94 32 -78 4 -52 0Z')}${f('b52', 'M-52 0H34V-8H54V4H34V9H-52C-64 11 -76 20 -85 32C-80 14 -68 2 -52 0Z')}</g>
<g transform="translate(296 372)">${t('nuit', cle, 5, ' stroke-dasharray="1 11"')}</g>
${t('nuit', 'M430 312V296', 9)}${posee(d, 430, 304, .67, 2)}${r('nuit', 430, 314, 8)}${r('b76', 432, 311, 3)}`]; },

  // commercial : le standard. Chaque appel trouve sa prise ; l'un d'eux arrive à la fiche
  commercial: (d) => { const P = 'M-10 344H316L342 640H-10Z', X = (i) => 40 + i * 58, Y = (j) => 404 + j * 60; let o = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) o += r('sol', X(i), Y(j), 15) + r('b76', X(i), Y(j), 11) + r('sol', X(i), Y(j), 6.5); let l = ''; for (let i = 0; i < 5; i++) l += r('sol', X(i), 367, 8.5) + r(i === 3 ? 'lum' : 'b52', X(i), 367, 6);
    const fiche = (x, y) => f('papier', `M${x - 9} ${y - 10}h18v22h-18Z`) + f('b76', `M${x - 9} ${y + 6}h18v6h-18Z`), fil = (c, i, j, q, w = 12) => { const d2 = `M${X(i)} ${Y(j) + 8}${q}`; return omt(d2, w, -8, 8) + t(c, d2, w) + fiche(X(i), Y(j)); };
    return [`${om(P, -14, 12)}${f('b45', P)}${f('b64', 'M-10 344H316L317 354H-10Z')}${o}${l}${posee(d, 432, 304, .68, 3)}
${fil('b90', 0, 0, `C64 520 118 540 ${X(2)} ${Y(1) + 10}`)}${fiche(X(2), Y(1))}${fil('b76', 1, 2, 'C100 600 60 620 20 640')}
${fil('lum', 3, 1, 'C214 600 268 606 270 540C271 506 280 494 302 494', 13)}${om('M296 482H336V506H296Z', -8, 8)}${f('nuit', 'M300 482H338V506H300Z')}${f('b52', 'M300 482H338V488H300Z')}${f('papier', 'M294 484H306V504H294Z')}`]; },

  // acquisition : la colonne d'affiches. Être cité, c'est être collé là où les gens passent
  acquisition: (d) => { const X = 384, w = 124; const fut = `M${X - w} 326H${X + w}V650H${X - w}Z`, toit = `M${X - 148} 310H${X + 148}L${X + 130} 284C${X + 114} 254 ${X + 58} 242 ${X} 238C${X - 58} 242 ${X - 114} 254 ${X - 130} 284Z`;
    return [`${om(fut, -22, 14)}${om(toit, -18, 14)}${f('fond', fut)}${f('sol-s', `M${X - w} 326H${X - w + 24}V650H${X - w}Z`)}
${f('papier', `M${X - w} 360H${X - 96}V486H${X - w}Z`)}${f('nuit', `M${X - w} 374H${X - 100}V384H${X - w}ZM${X - w} 393H${X - 106}V401H${X - w}Z`)}${f('b52', `M${X + 100} 368H${X + w}V526H${X + 100}Z`)}${f('papier', `M${X + 106} 384H${X + w}V394H${X + 106}ZM${X + 106} 403H${X + w}V411H${X + 106}Z`)}
${posee(d, X + 1, 343, .59, -1.5, [-9, 8])}
${f('b64', toit)}${f('b90', `M${X + 148} 310L${X + 130} 284C${X + 114} 254 ${X + 58} 242 ${X} 238C${X + 36} 250 ${X + 66} 272 ${X + 72} 310Z`)}${f('b45', `M${X - 148} 310L${X - 130} 284C${X - 114} 254 ${X - 58} 242 ${X} 238C${X - 58} 254 ${X - 92} 276 ${X - 98} 310Z`)}${f('nuit', `M${X - 136} 310H${X + 136}V332H${X - 136}Z`)}${f('b52', `M${X + 66} 310H${X + 136}V332H${X + 66}Z`)}${f('nuit', `M${X - 5} 224H${X + 5}V240H${X - 5}Z`)}${r('lum', X, 222, 11)}
<g transform="translate(132 598)">${om('M-50 -100H50L40 6H-40Z', -14, 12)}${t('b90', 'M-46 -94C-46 -166 46 -166 46 -94', 6)}${f('b76', 'M-52 -100H52L41 6H-41Z')}${f('b90', 'M22 -100H52L41 6H20Z')}${f('papier', 'M-52 -100H52V-87H-52Z')}</g>
<g transform="translate(150 512) rotate(24)">${om('M-8 -170H8V-20H-8Z', -8, 8)}${f('lum', 'M-8 -170H8V-14H-8Z')}${f('nuit', 'M-27 -18H27V4H-27Z')}${f('b52', 'M10 -18H27V4H10Z')}</g>`]; },

  // donnees : le cadran du tableau de bord. L'aiguille est posée, la fiche dit qui la lit
  donnees: (d) => { const c = [190, 548], R = 186, P = (a, q) => [c[0] + q * Math.cos(a * Math.PI / 180), c[1] + q * Math.sin(a * Math.PI / 180)], arc = (a, b, q) => { const [x, y] = P(a, q), [u, v] = P(b, q); return `M${n(x)} ${n(y)}A${q} ${q} 0 ${b - a > 180 ? 1 : 0} 1 ${n(u)} ${n(v)}`; }; let tr = ''; for (let i = 0; i <= 24; i++) { const a = 160 + i * 220 / 24, g = i % 4 === 0, [x, y] = P(a, 126), [u, v] = P(a, g ? 104 : 114); tr += `M${n(x)} ${n(y)}L${n(u)} ${n(v)}`; } const [ax, ay] = P(296, 116), [bx, by] = P(116, 34), [cx, cy] = P(206, 11), [ex, ey] = P(26, 11);
    return [`${r('sol', c[0] - 16, c[1] + 14, R, ' fill-opacity=".5"')}${r('nuit', ...c, R)}${r('b64', c[0] + 5, c[1] - 6, R - 7)}${r('nuit', c[0] + 1, c[1] - 1, R - 10)}${r('papier', ...c, 162)}${t('b90', arc(160, 250, 143), 20, ' style="stroke-linecap:butt"')}${t('b64', arc(253, 317, 143), 20, ' style="stroke-linecap:butt"')}${t('lum', arc(320, 380, 143), 20, ' style="stroke-linecap:butt"')}${t('nuit', tr, 5)}
${posee(d, 432, 304, .67, 4)}
<g>${om(`M${n(ax)} ${n(ay)}L${n(cx)} ${n(cy)}L${n(bx)} ${n(by)}L${n(ex)} ${n(ey)}Z`, -8, 9)}${f('champ', `M${n(ax)} ${n(ay)}L${n(cx)} ${n(cy)}L${n(bx)} ${n(by)}Z`)}${f('b52', `M${n(ax)} ${n(ay)}L${n(ex)} ${n(ey)}L${n(bx)} ${n(by)}Z`)}${r('nuit', ...c, 24)}${r('b76', c[0] + 3, c[1] - 4, 9)}</g>`]; },

  // formation : le vélo à petites roues. On tient déjà dessus, on les enlèvera
  formation: (d) => [`${posee(d, 428, 296, .68, 4)}<g transform="translate(208 604) scale(1.28)"><g class="cv-o" transform="translate(-9 8)">${veloSeul({ petites: 1, c: 'b45' })}</g>${veloSeul({ petites: 1, c: 'b45' })}</g>`, `.ve-t{fill:none;stroke-linecap:round;stroke-linejoin:round}.ve-tn{stroke:var(--nuit)}.ve-tp{stroke:var(--papier)}.ve-tb45{stroke:var(--b76)}.ve-tb90{stroke:var(--b90)}.ve-tc1{stroke:var(--b45)}.ve-n{fill:var(--nuit)}.ve-de{fill:var(--lum)}.ve-b76{fill:var(--b76)}.cv-o{opacity:.5}.cv-o :is(.ve-t){stroke:var(--sol)!important}.cv-o :is(.ve-n,.ve-de,.ve-b76){fill:var(--sol)!important}`],

  // conformite : la cire et le cachet. Le papier attend sa signature
  conformite: (d) => { const T = 'M-60 0H60V20H-60ZM-46 -16H46V0H-46ZM-20 -58H20L28 -16H-28ZM-24 -70A34 40 0 1 1 24 -70L20 -56H-20Z';
    return [`${posee(d, 404, 298, .7, 3)}<g transform="translate(214 446) scale(.92)">${bout()}${cire({ id: 'cvc' })}</g>
<g transform="translate(116 512) rotate(-15) scale(1.5)">${om(T, -11, 9)}${f('nuit', 'M-60 0H60V20H-60Z')}${f('b64', 'M-60 0H60V6H-60Z')}${f('b76', 'M-46 -16H46V0H-46Z')}${f('b90', 'M14 -16H46V0H14Z')}${f('b64', 'M-20 -58H20L28 -16H-28Z')}${f('b90', 'M4 -58H20L28 -16H8Z')}${f('b64', 'M-24 -70A34 40 0 1 1 24 -70L20 -56H-20Z')}${f('b90', 'M2 -134A34 40 0 0 1 24 -70L20 -56H4C22 -84 22 -112 2 -134Z')}</g>`, `.lg-c0{fill:var(--sol);fill-opacity:.35}.lg-c1{fill:#5D4A9D}.lg-c2{fill:#3E2F74}.lg-c3{fill:#8D79CF}.lg-c4{fill:#4C3B86}.lg-c5{fill:#7461B8}.lg-g0{stroke:#3E2F74}.lg-g1{stroke:#8D79CF}.lg-g2{stroke:#CFC0F6}.lg-s0{color:#33265F}.lg-s1{color:#8D79CF}.lg-s2{color:#DBD1F7}.lg-b0{fill:var(--sol);fill-opacity:.3}.lg-b1{fill:var(--b45)}.lg-b2{fill:var(--b76)}`]; },

  // conseil : le plan des lignes. Elles viennent de partout, et passent toutes par la fiche
  conseil: (d) => { const a = 'M-20 344H92Q118 344 136 362L236 462Q254 480 280 480H400', b = 'M-20 480H110Q136 480 154 480H400', c = 'M60 660V600Q60 574 78 556L136 498Q154 480 180 480H400', e = 'M400 480V700'; const g = (x, y, R = 13) => r('nuit', x, y, R + 5) + r('papier', x, y, R);
    return [`${[a, b, c].map((x) => omt(x, 24, -9, 10)).join('')}${t('b76', b, 24)}${t('lum', a, 24)}${t('fond', c, 24)}${t('papier', e, 24)}${g(66, 344)}${g(186, 412)}${g(48, 480)}${g(84, 550)}${r('nuit', 210, 480, 25)}${r('papier', 210, 480, 18)}${r('champ', 210, 480, 7)}${posee(d, 410, 298, .69, 3)}`]; },

  // le rapport de maturité : la ligne du conseil, vue de côté. Cinq arrêts montent ; la partie jaune est déjà parcourue, le grand arrêt est le vôtre
  niveau: (d) => { const N0 = d.niveau, P = [1, 2, 3, 4, 5].map((i) => [i, 40 + (i - 1) * 55, 562 - (i - 1) * 55]), [, xn, yn] = P[N0 - 1], tout = 'M-30 632L268 334Q290 312 320 312H420', no = (i, x, y, s, c = 'nuit') => `<text class="fi-t" text-anchor="middle" x="${x}" y="${n(y + s * .355)}" style="font-size:${s}px;fill:var(--${c})">${i}</text>`;
    return [`${omt(tout, 24, -9, 10)}${P.map(([i, x, y]) => `<circle fill="var(--sol)" fill-opacity=".5" cx="${x - 9}" cy="${y + 10}" r="${i === N0 ? 38 : 20}"/>`).join('')}${t('b64', tout, 24)}${t('lum', `M-30 632L${xn} ${yn}`, 24)}${P.map(([i, x, y]) => (i === N0 ? '' : r('nuit', x, y, 20) + r(i < N0 ? 'papier' : 'b76', x, y, 15) + no(i, x, y, 19))).join('')}${posee(d, 410, 298, .69, 3)}${r('nuit', xn, yn, 39)}${r('papier', xn, yn, 32)}${no(N0, xn, yn, 50)}`]; },

  // l'exemple de cartographie : le plan de l'entreprise tient debout sur ses plis. Deux drapeaux en dépassent, les deux chantiers
  cartographie: (d) => [`<g transform="translate(20 292)">${drapeau(408, 20, 1, { h: 62, l: 52, e: 34, px: 25 })}${drapeau(470, 24, 2, { h: 54, l: 52, e: 34, px: 25 })}${pliee(d.index.taches)}</g>`],

  // automatisation : le petit train. La fiche voyage debout sur le wagon
  automatisation: (d) => { const roue = (x, y, R) => r('sol', x - 5, y + 4, R, ' fill-opacity=".5"') + r('nuit', x, y, R) + r('b76', x, y, R * .66) + r('nuit', x, y, R * .24);
    return [`${r('b45', 112, 340, 24)}${r('b52', 76, 322, 16)}${r('b64', 50, 304, 10)}${posee(d, 424, 296, .63, 2)}
${om('M42 470H142V400H214V566H42Z', -16, 12)}${f('b76', 'M42 470H150V566H42Z')}${f('b90', 'M42 470H150V492H42Z')}${f('papier', 'M142 404H214V566H142Z')}${f('b90', 'M142 404H162V566H142Z')}${f('champ', 'M166 424H202V466H166Z')}${f('lum', 'M130 390H226V408H130Z')}${f('nuit', 'M66 418H98L92 470H72Z')}${f('b52', 'M58 406H106V422H58Z')}${f('nuit', 'M18 548H42V584H8Z')}${f('nuit', 'M30 556H226V578H30Z')}
${om('M300 548H556V578H300Z', -14, 10)}${f('nuit', 'M224 562H304V572H224Z')}${f('b45', 'M296 544H575V578H296Z')}${f('b64', 'M296 544H575V553H296Z')}
${f('b76', 'M-10 606H575V616H-10Z')}${[74, 126].map((x) => roue(x, 584, 21)).join('')}${roue(186, 578, 28)}${[338, 392, 500, 554].map((x) => roue(x, 586, 19)).join('')}`]; },
};
export const SILOS_DESSINES = Object.keys(S);
// haut : le bas du titre ; lignes : la largeur de chacune de ses lignes ; px, y0 : leur corps et le haut de la première
export const couverture = (d, { haut = 272, lignes = [], px = 66, y0 = 82 } = {}) => {
  const nom = d.scene || d.silo, g = G[nom], k0 = (SOL - haut - 13) / (SOL - g.top), k = Math.abs(k0 - 1) < .015 ? 1 : Math.max(.76, Math.min(g.max || 1.05, k0)), tx = (k > 1 ? L / 2 : L) * (1 - k), ty = SOL * (1 - k); let bas = '', y = 0;
  if (g.d) { const [X, Y, R = 206, q = 166, a = 'sol-s', b = 'fond'] = g.d, cx = X * k + tx, c0 = Y * k + ty; let cy = c0; const touche = () => lignes.some((w, i) => { const x = Math.min(cx, 37 + w), h1 = y0 + i * px * .95 + px * .1, yy = Math.max(h1, Math.min(cy, h1 + px * .82)); return Math.hypot(cx - x, cy - yy) < R * k + 10; }); while (touche() && cy < 640) cy += 3; y = (cy - c0) / k; bas = r(a, cx, cy, R * k) + r(b, cx, cy, q * k); }
  const [c, css] = S[nom](d, y); return scene(`${bas}${k === 1 ? c : `<g transform="translate(${n(tx)} ${n(ty)}) scale(${k.toFixed(3)})">${c}</g>`}`, css); };
