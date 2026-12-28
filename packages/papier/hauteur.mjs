// hauteur.mjs : la hauteur d'écran d'une page, lue une fois. Sur iPhone, Chrome, Firefox et les navigateurs ouverts par une appli (LinkedIn,
// Facebook) recalculent svh et vh quand leur barre d'adresse se replie (bugs.webkit.org 255852, issues.chromium.org 41486074) : le titre et le
// dessin du haut de page grossissaient pendant le défilement. Les scènes gardent leurs svh et leurs vh ; à la sortie, ils deviennent des variables,
// que LIS_HAUTEUR fixe au chargement sur un écran tactile, puis seulement quand la largeur change. dvh, fait pour suivre la barre, reste tel quel.
const UNITE = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\))|(?<![\w#.-])(-?(?:\d+\.?\d*|\.\d+))(svh|vh)\b/g;
export const fige = (valeur) => valeur.replace(UNITE, (tout, texte, n, unite) => texte ?? `calc(var(--${unite})*${n})`);
export const figeStyles = (corps) => corps.replace(/(\sstyle=")([^"]*\d(?:svh|vh)\b[^"]*)(")/g, (_, a, valeur, z) => a + fige(valeur) + z);
export const HAUTEURS = ':root{--svh:1svh;--vh:1vh}';
// Le script de la page. Les règles qui basculent à une certaine hauteur (@media (max-height:660px)) gardent leur réponse du chargement ; au-delà de
// 999 px, aucun téléphone n'est concerné. La barre d'adresse ne change que la hauteur ; une rotation change la largeur, et sa hauteur se stabilise un peu après.
export const LIS_HAUTEUR = String.raw`(() => {
if (!matchMedia('(hover:none) and (pointer:coarse)').matches) return;
const d = document.documentElement, regles = [];
const tour = (L) => { for (const r of L) { if (r.media && /height: ?\d{3}(\.\d+)?px/.test(r.media.mediaText)) regles.push([r.media, r.media.mediaText]); if (r.media || r.conditionText !== undefined) tour(r.cssRules); } };
for (const f of document.styleSheets) tour(f.cssRules);
let large = 0;
const lis = () => {
large = d.clientWidth;
const e = d.appendChild(document.createElement('i')), s = getComputedStyle(e), vu = {};
e.style.cssText = 'position:absolute;visibility:hidden;box-sizing:content-box;height:100svh;padding-top:100vh';
const petite = parseFloat(s.height), grande = parseFloat(s.paddingTop); e.remove();
if (petite > 200 && grande > 200) { d.style.setProperty('--svh', petite / 100 + 'px'); d.style.setProperty('--vh', grande / 100 + 'px'); }
for (const [m, dit] of regles) m.mediaText = dit.replace(/\((?:min|max)-height: ?[\d.]+px\)/g, (x) => ((vu[x] ??= matchMedia(x).matches) ? '(min-width:0px)' : '(max-width:0px)'));
};
lis();
addEventListener('resize', () => { if (Math.abs(d.clientWidth - large) > 40) { lis(); setTimeout(lis, 500); } });
})()`.replace(/\n/g, ' ');
