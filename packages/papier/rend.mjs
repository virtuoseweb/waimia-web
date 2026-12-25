// rend.mjs : monte une page du site à partir d'un contenu converti ({ page, sections }). Rend { titre, css, corps, script, aVoir } ; n'écrit aucun fichier.
// Les scènes sont importées ici, et non à la demande : remettre() doit connaître tous les compteurs avant la première page.
// Le site n'importe pas ce fichier lui-même : il passe par site.mjs, qui prépare d'abord la liste des pages.
import fs from 'node:fs';
import path from 'node:path';
import { compose, versLeSite } from './kit-v15/page.mjs';
import { remettre } from './kit-v15/compteurs.mjs';
import LISTE, { ferme } from './donnees/catalogue.mjs';
import CADRES from './donnees/cadrages.mjs';
import { poseRelance } from './donnees/relance.mjs';
import { monte } from './kit-v15/moteur.mjs';
import { lire } from './kit-v15/textes.mjs';
import { ouverturePapier } from './kit-v15/scenes/papiers.mjs';
import { PAGES } from './gen/scenes/plans15.mjs';
import { remplacer7 } from './gen/scenes/nav7-monter.mjs';
import * as sousService from './gen/scenes/sous-service16.mjs';
import * as secteur from './gen/scenes/secteur16.mjs';
import * as casClient from './gen/scenes/cas-client16.mjs';
import * as casUsage from './gen/scenes/cas-usage16.mjs';
import * as demonstration from './gen/scenes/demonstration16.mjs';
import * as implantation from './gen/scenes/implantation16.mjs';
import * as landing from './gen/scenes/landing16.mjs';
import * as formation from './gen/scenes/formation15.mjs';
import * as outil from './gen/scenes/outil15.mjs';
import * as legal from './gen/scenes/legal15.mjs';
import * as remerciement from './gen/scenes/remerciement16.mjs';
import * as billet from './gen/scenes/billet15-modele.mjs';
import * as guide from './gen/scenes/guide15-modele.mjs';
import * as comparatif from './gen/scenes/comparatif15-modele.mjs';
import * as actualite from './gen/scenes/actualite15-modele.mjs';
import { importe as lisArticle, texteDe as texteArticle } from './gen/scenes/billet-importe.mjs';
import { texteDe as texteGuide } from './gen/scenes/guide-importe.mjs';
import { FORMES_SITE, COTES_SITE, cssSite } from './gen/scenes/importe-formes.mjs';
import { branche, demande } from './formulaires.mjs';

ferme('rend.mjs');

const ICI = import.meta.dirname;
const lis = (f) => JSON.parse(fs.readFileSync(path.join(ICI, f), 'utf8'));
const IMAGES = lis('images.json');
const CATALOGUE = new Map(LISTE.map((p) => [p.url, p]));
const COMMUNE = {};
// un modèle sans scène propre prend l'ouverture commune. « service-autonome » aussi : l'ouverture dessinée pour l'agent vocal ne tient qu'avec ses mots
const SCENES = { 'sous-service': sousService, 'service-autonome': COMMUNE, 'service-pilier': COMMUNE, secteur, 'cas-client': casClient, 'cas-usage': casUsage, demonstration, implantation, landing, formation, outil, legal, 'hub-formations': COMMUNE, 'agence-fond': COMMUNE, remerciement };
// un article n'a pas de scène : son modèle lit le texte entier et place lui-même ses images. [modèle, classe de la page]
const ARTICLES = { billet: [billet, 'bi'], guide: [guide, 'bi gu'], comparatif: [comparatif, 'bi gu cq'], actualite: [actualite, 'bi gu jn'] };
// le site distingue les outils à télécharger des calculateurs ; ces derniers n'ont pas encore leur modèle
const ALIAS = { 'outil-document': 'outil' };
export const MODELES = [...Object.keys(SCENES), ...Object.keys(ARTICLES), ...Object.keys(ALIAS)];
// Une page unique n'a pas de contenu dans src/content : son texte est dans textes/, son dessin dans le module de sa maquette
const UNIQUES = {
  'index-secteurs': () => import('./gen/index-secteurs-v5.mjs'),
  'modeles-ia': () => import('./gen/modeles-ia-v6.mjs'),
  'index-blog': () => import('./gen/index-blog-v5.mjs'),
  'hub-ressources': () => import('./gen/hub-ressources-v8.mjs'),
  'index-guides': () => import('./gen/index-guides-v5.mjs'),
  'index-actualites': () => import('./gen/index-actualites-v6.mjs'),
  'index-comparatifs': () => import('./gen/index-comparatifs-v4.mjs'),
  'templates-n8n': () => import('./gen/templates-n8n-v7.mjs'),
  'exemples-landing-pages': () => import('./gen/exemples-landing-pages-v4.mjs'),
  'plan-du-site': () => import('./gen/plan-du-site-v9.mjs'),
  accueil: () => import('./gen/accueil-v17.mjs'),
  agence: () => import('./gen/agence-v10.mjs'),
  methode: () => import('./gen/methode-v6.mjs'),
  manifeste: () => import('./gen/manifeste-v10.mjs'),
  technologies: () => import('./gen/technologies-v7.mjs'),
  'sources-methodologie': () => import('./gen/sources-methodologie-v6.mjs'),
  auteur: () => import('./gen/auteur-v9.mjs'),
  'conformite-ia': () => import('./gen/conformite-ia-v1.mjs'),
  'tarifs-marketing-digital': () => import('./gen/tarifs-marketing-digital-v1.mjs'),
  'index-lp': () => import('./gen/index-lp-v1.mjs'),
  contact: () => import('./gen/contact-v7.mjs'),
  tarifs: () => import('./gen/tarifs-v12.mjs'),
  audit: () => import('./gen/audit-v10.mjs'),
  'hub-services': () => import('./gen/hub-services-v11.mjs'),
  'index-formations': () => import('./gen/index-formations-v9.mjs'),
  'index-implantations': () => import('./gen/index-implantations-v6.mjs'),
  '404': () => import('./gen/404-v5.mjs'),
  'index-cas-clients': () => import('./gen/index-cas-clients-v8.mjs'),
  'index-cas-usages': () => import('./gen/index-cas-usages-v6.mjs'),
  'index-outils': () => import('./gen/index-outils-v4.mjs'),
  diagnostic: () => import('./gen/diagnostic-v12.mjs'),
  // Dessinées et écrites pour leur adresse, elles aussi : la première page de chaque famille, celle dont le modèle général est tiré
  'cas-client': () => import('./gen/cas-client-v7.mjs'),
  demonstration: () => import('./gen/demonstration-v8.mjs'),
  remerciement: () => import('./gen/remerciement-v8.mjs'),
  'service-pilier': () => import('./gen/service-pilier-v14.mjs'),
  landing: () => import('./gen/landing-v8.mjs'),
  'service-autonome': () => import('./gen/service-autonome-v9.mjs'),
  'sous-service': () => import('./gen/sous-service-v9.mjs'),
  secteur: () => import('./gen/secteur-v14.mjs'),
  guide: () => import('./gen/guide-v8.mjs'),
  'cas-usage': () => import('./gen/cas-usage-v8.mjs'),
  actualite: () => import('./gen/actualite-v7.mjs'),
  comparatif: () => import('./gen/comparatif-v8.mjs'),
  billet: () => import('./gen/billet-v13.mjs'),
  formation: () => import('./gen/formation-v12.mjs'),
  implantation: () => import('./gen/implantation-v8.mjs'),
  'actualite-court': () => import('./gen/actualite-court-v7.mjs'),
  'actualite-long': () => import('./gen/actualite-long-v7.mjs'),
  'billet-court': () => import('./gen/billet-court-v13.mjs'),
  'billet-long': () => import('./gen/billet-long-v13.mjs'),
  'comparatif-court': () => import('./gen/comparatif-court-v8.mjs'),
  'comparatif-long': () => import('./gen/comparatif-long-v8.mjs'),
  'guide-court': () => import('./gen/guide-court-v8.mjs'),
  'guide-long': () => import('./gen/guide-long-v8.mjs'),
  'cas-client-sprinkable': () => import('./gen/cas-client-sprinkable-v7.mjs'),
  'remerciement-ressource': () => import('./gen/remerciement-ressource-v8.mjs'),
  'remerciement-ressource-seule': () => import('./gen/remerciement-ressource-seule-v8.mjs'),
  'remerciement-lettre': () => import('./gen/remerciement-lettre-v8.mjs'),
};
export const PAGES_UNIQUES = Object.keys(UNIQUES);
// adresse → page dessinée pour elle : elle remplace le modèle général rempli du contenu
export const DESSINEES = { '/cas-clients/amploi': 'cas-client', '/demonstrations/site-web-intelligent': 'demonstration', '/bienvenue/contact': 'remerciement', '/services/agents-ia': 'service-pilier', '/lp/implementation-ia': 'landing',
  '/services/agent-vocal-ia': 'service-autonome', '/services/agent-qualification-leads': 'sous-service', '/secteurs/comptabilite': 'secteur', '/ressources/guides/automatisation-factures-fournisseurs-pme': 'guide', '/cas-usages/support-sav': 'cas-usage',
  '/blog/cepd-interet-legitime-ia-lignes-directrices': 'actualite', '/ressources/comparatifs/claude-vs-chatgpt-pme': 'comparatif', '/blog/application-metier-exemples-pme': 'billet', '/formations/claude': 'formation', '/implantations/toulouse': 'implantation',
  '/blog/claude-design-standalone-fermeture-14-decembre-2026': 'actualite-court', '/blog/gemini-agent-minis-workspace-pme': 'actualite-long', '/blog/claude-duet-ou-claude-cowork': 'billet-court', '/blog/ai-act-pme-utilisatrice-ia': 'billet-long',
  '/ressources/comparatifs/formateur-ia-organisme-freelance-agence': 'comparatif-court', '/ressources/comparatifs/claude-duet-vs-chatgpt-dots': 'comparatif-long', '/ressources/guides/claude-desktop': 'guide-court', '/ressources/guides/claude-pme': 'guide-long',
  '/cas-clients/sprinkable-airess': 'cas-client-sprinkable', '/bienvenue/livre-blanc': 'remerciement-ressource', '/bienvenue/newsletter': 'remerciement-lettre' };

const ouvertureCommune = Object.assign((m) => ouverturePapier(m), { h: ouverturePapier.h });
const PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48', AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';

// image : l'adresse servie derrière une adresse de maquette. Une capture qui n'est pas encore dans public/ arrête la page au lieu de laisser une image cassée
const image = (html) => html.replace(/\/_blob\/([\w-]+)/g, (x, id) => {
  const servie = IMAGES[id];
  if (!servie?.startsWith('/')) throw new Error(`image sans adresse sur le site : ${x}${servie ? ` (${servie})` : ''}`);
  return servie;
});
// lien : les maquettes écrivent leurs liens en entier ; le site les veut relatifs. Seuls les href changent : un texte peut citer l'adresse du site
const lien = (html) => html.replace(/(\shref=")https:\/\/waimia\.com(?=[/"#?])\/?/g, '$1/');

// La maquette pose en-tête, sections et pied au même niveau. Le site veut un <main> : robots, lecteurs d'écran et versions markdown le cherchent.
// Il s'ouvre après l'en-tête et se ferme avant le pied. :where(main) ne pèse rien : chaque règle garde sa priorité
const HORS_MAIN = String.raw`(?!\.(?:entete|evite|fl|reserve)\b|footer\b|\.pied\b|svg\b|header\b)`;
const PAGE = String.raw`\.page(?:\.[\w-]+|:has\((?:[^()]|\([^()]*\))*\))*`;
const cssMain = (css) => css
  .replace(new RegExp(`(${PAGE})>${HORS_MAIN}`, 'g'), '$1>:where(main)>')
  .replaceAll('.entete:has(~ .heros)', '.entete:has(~ :where(main)>.heros)')
  .replace(/(\.[\w-]+)\+\.pied(?![\w-])/g, ':where(main):has(>$1:where(:last-child))+.pied');
function corpsMain(corps) {
  const tete = corps.indexOf('</header>'), pied = corps.lastIndexOf('<footer');
  if (tete < 0 || pied < tete) throw new Error('page sans en-tête ou sans pied : où ouvrir <main> ?');
  const debut = tete + '</header>'.length;
  return `${corps.slice(0, debut)}<main id="main" tabindex="-1">${corps.slice(debut, pied)}</main>${corps.slice(pied)}`;
}
// navigation : les modèles portent encore l'en-tête et le pied de leur maquette ; le site n'en a qu'un, le menu à cinq portes.
// remplacer7 travaille sur la page entière et s'arrête si une pièce manque ou se trouve deux fois
const COUPE = '\n/*-coupe-*/\n';
export const navigation = ({ titre, css, corps, script }, actif) => {
  const [style, html, js] = remplacer7([css.join('\n'), corps, script].join(COUPE), { actif }).split(COUPE);
  // la maquette signale dans le menu une page qu'elle attendait encore ; un visiteur n'a pas à lire cette note
  const net = html.replace('<small>page à créer</small>', '');
  if (/à créer/.test(net.slice(0, net.indexOf('</header>')))) throw new Error('menu : la mention « page à créer » est restée');
  return { titre, css: [style], corps: net, script: js };
};
// Les maquettes gardent « e-mail » ou « faut-il » d'un seul tenant par un trait d'union spécial (U+2011). On ne le tape pas, on ne le cherche pas,
// et rien ne dit qu'un moteur le lise comme le vrai : le site écrit le trait ordinaire et garde le mot entier par le style
const TRAIT = '\u2011', MOT = /[\p{L}\p{N}’'&]*(?:\u2011[\p{L}\p{N}’']+)+/gu;
const OPAQUE = /(<(?:script|style)\b[\s\S]*?<\/(?:script|style)>|<!--[\s\S]*?-->)/i, BALISE = /(<\/?[a-z](?:[^>"']|"[^"]*"|'[^']*')*>)/i;
const traits = (html) => {
  let part = 0; // dans un dessin ou une liste de choix, le mot reste nu
  const mots = (x, i) => {
    if (i % 2) part += /^<(?:svg|textarea|option|title)\b/i.test(x) && !x.endsWith('/>') ? 1 : /^<\/(?:svg|textarea|option|title)>/i.test(x) ? -1 : 0;
    if (i % 2 || part || !x.includes(TRAIT)) return x;
    // un bouton ou une étiquette en flex ferait du mot une case à part et mangerait l'espace voisin : la phrase reste d'un seul morceau
    const y = x.replace(MOT, '<bdi class="uni">$&</bdi>');
    return y === x || /^<bdi class="uni">[^<]*<\/bdi>$/.test(y) ? y : `<bdi>${y}</bdi>`;
  };
  const r = html.split(OPAQUE).map((x, i) => (i % 2 ? x : x.split(BALISE).map(mots).join(''))).join('').replaceAll(TRAIT, '-');
  if (part) throw new Error('page mal fermée : un dessin ou une liste de choix reste ouvert');
  return r;
};
// L'ouverture d'un cas client montre le site livré : une vue pour l'ordinateur, une pour le téléphone. Ce sont les seules images du premier écran du
// nouveau design ; le site les précharge, chacune pour son écran (src/integrations/responsive-images.mjs)
const TETES = [['cc-im cc-bd', '(min-width:901px)'], ['cc-im cc-bm', '(max-width:900px)'], ['cc-im cc-seul', 'all']];
// Une capture de page entière ne montre que son début dans l'ouverture : la première image du téléphone prend sa version courte, la suite de la page garde la longue
const COURTES = [[/(src="\/images\/papier\/amploi-telephone)(-24-12\.webp" alt="[^"]*" width="390" height=")4846"/, (_, a, b) => `${a}-haut${b}975"`]];
// Une vue unique (cc-seul) n'est l'ouverture que si la page n'a pas les deux autres : plus bas, elle ne se précharge pas
const enTete = (corps) => COURTES.reduce((c, [longue, courte]) => c.replace(longue, courte), TETES.filter(([c]) => c !== 'cc-im cc-seul' || !corps.includes('class="cc-im cc-bd"')).reduce((c, [classe, media]) => c.replace(`<img class="${classe}"`, `<img data-tete="${media}" class="${classe}"`), corps));
// Un dessin posé deux fois porte deux fois les mêmes identifiants : le second prend les siens, et ses propres renvois le suivent
const idsSeuls = (html) => {
  const vus = new Set(), pile = []; let fin = 0, sortie = '';
  const fixe = (dessin) => {
    const faits = new Set(), svg = dessin.replace(/<(clipPath|linearGradient|radialGradient|pattern|mask|filter) id="[^"]+"[^>]*>[\s\S]*?<\/\1>/g, (x) => (faits.has(x) ? '' : (faits.add(x), x))); // la même découpe, donnée deux fois dans un dessin
    const ids = [...new Set([...svg.matchAll(/\sid="([^"]+)"/g)].map(([, x]) => x))], doubles = new Map();
    for (const x of ids) { if (vus.has(x)) { let n = 2; while (vus.has(`${x}-${n}`)) n += 1; doubles.set(x, `${x}-${n}`); vus.add(`${x}-${n}`); } vus.add(x); }
    if (!doubles.size) return svg;
    const nom = (x) => doubles.get(x) || x;
    return svg.replace(/(\sid=")([^"]+)(")/g, (_, a, x, b) => a + nom(x) + b).replace(/(url\(#)([^)]+)(\))/g, (_, a, x, b) => a + nom(x) + b)
      .replace(/(\s(?:xlink:)?href="#)([^"]+)(")/g, (_, a, x, b) => a + nom(x) + b).replace(/(\saria-(?:labelledby|describedby)=")([^"]+)(")/g, (_, a, x, b) => a + x.split(' ').map(nom).join(' ') + b);
  };
  for (const m of html.matchAll(/<(\/?)svg\b[^>]*>/g)) {
    if (!m[1]) { if (!m[0].endsWith('/>')) pile.push(m.index); continue; }
    const debut = pile.pop(); if (pile.length) continue;
    const bout = m.index + m[0].length; sortie += html.slice(fin, debut) + fixe(html.slice(debut, bout)); fin = bout;
  }
  return sortie + html.slice(fin);
};
// enPage : ce que le site change à une page assemblée. Une page qui a déjà son <main> garde le sien
export const enPage = ({ titre, css, corps, script }) => {
  const sien = /<main\b/.test(corps);
  return { titre, css: `${image(sien ? css.join('\n') : cssMain(css.join('\n')))}.uni{white-space:nowrap}`, corps: idsSeuls(enTete(traits(lien(image(sien ? corps : corpsMain(corps)))))), script };
};

const FIN_D_ARTICLE = (await lire('billet-ressources')).sections.find((s) => s.id === 'cloture');
const AUDIT = ['Réserver l’audit gratuit', '/contact?offer=audit-ia-pme&intent=audit'];
async function article(modele, { page: p, sections }, donnees, fin = AUDIT) {
  const [M, classe] = ARTICLES[modele], voir = [];
  if (modele === 'billet' && !donnees) throw new Error(`${p.route} : un article du blog se monte avec son contenu d'origine`);
  const texte = modele === 'billet' ? texteArticle(lisArticle(donnees), { title: p.title, theme: p.theme, publie: p.publie, maj: p.maj, ressource: p.ressource }) : texteGuide({ page: p, sections });
  // un article finit sur un appel de quinze minutes, puis sur ce que son intention appelle (suites.mjs) ; quand rien ne mène à l'audit gratuit, une phrase le propose
  if (/^(billet|actualite)$/.test(modele)) {
    const vers = JSON.stringify([texte.sections, fin]), i = texte.sections.findIndex((s) => s.id === 'cloture'), F = { ...FIN_D_ARTICLE, ...texte.sections[i] };
    F.boutons = [F.boutons[0], fin];
    if (!/offer=audit-ia-pme|\/audit-ia-pme/.test(vers)) F.p = [...F.p, `Votre projet est déjà clair ? [L’audit gratuit de 45 minutes](${AUDIT[1]}) part de vos tâches réelles.`];
    texte.sections.splice(i < 0 ? texte.sections.length : i, 1, F);
  }
  // un dessin inconnu ne se remplace pas ici : le modèle prend celui que la liste des pages donne à cette adresse, sinon celui de la page
  // la plus proche par le sujet, sans la légende, qui décrirait une autre image ; il le dit
  if (!CADRES[texte.page.affiche]) delete texte.page.affiche;
  const y = await M.monter(texte, { dire: () => {}, ...(modele === 'billet' ? {} : { formes: FORMES_SITE, cotesDe: COTES_SITE, plus: cssSite(texte.sections) }) });
  return { page: compose({ titre: y.titre, sections: y.sections, css: y.css + (modele === 'billet' ? '' : ETAPES), script: y.script, classe }), voir: [...voir, ...y.voir] };
}

// une page de campagne finit par la demande elle-même : deux champs, et ce qu'on a choisi plus haut. Ses mots sont ceux de la maquette, son bouton celui de la page ; ces pages font choisir une tâche ou un défaut, le feuillet dit donc « point de départ »
const DEMANDE = (await lire('landing')).sections.find((s) => s.id === 'formulaire');
const finirParLaDemande = (sections) => {
  const C = sections.at(-1); if (C.bloc !== 'cloture' || !C.boutons?.length) return;
  const [mail, entreprise] = DEMANDE.champs;
  C.formulaire = { tache: { titre: 'Votre point de départ', choisie: 'Il part avec votre demande.', aucune: 'Pas encore choisi. Nous le chercherons ensemble.' }, bouton: C.boutons[0][0], mention: DEMANDE.mention, donnees: DEMANDE.donnees,
    champs: [['email', mail.libelle, 'email', 'email', 1, mail.exemple], ['entreprise', entreprise.libelle, 'text', 'organization', 0]] };
  C.etats = DEMANDE.etats;
};

// « Qui intervient » montre la carte de visite, que les maquettes ne posent que dans une section qui a ses couleurs
const QUI = '.qui-s{--t:var(--encre);--t2:var(--encre-2);--fe-a:var(--pale)}';
// une liste d'étapes hors d'un billet, qui seul a une couleur de ligne : le trait qui relie les numéros
const ETAPES = '.bi-etapes{--voie:var(--champ)}';

function scene(modele, M) {
  const S = SCENES[modele], F = PAGES[modele] || {}, place = 'placeSite' in S ? S.placeSite : S.place;
  M.page.theme ||= CATALOGUE.get(M.page.route)?.theme || '';
  if (F.teinte) M.page.teinte ??= F.teinte;
  // une page de campagne n'a ni menu ni pages voisines : un logo et un bouton. Il reprend celui de l'ouverture s'il tient à côté du logo sur un téléphone
  if (F.lp) { const b = M.sections[0].boutons?.[0]?.[0] || ''; M.page.lp ??= b && b.length <= 25 ? b : F.lp; }
  if (modele === 'landing') finirParLaDemande(M.sections);
  S.prepare?.(M);
  const y = monte(M, { ouvre: S.ouvre || ouvertureCommune, ...(S.propres ? { propres: S.propres } : {}), ...(place ? { place } : {}), photo: PHOTO, avatar: AVATAR });
  S.finir?.(y.sections, { M, mod: M });
  return { page: compose({ titre: M.page.title, sections: y.sections, css: y.css + (S.css || '') + (S.cssSite || '') + QUI, script: [...y.script, ...[S.script || []].flat()] }), voir: y.aVoir };
}

// slugDe : la ressource que demande un formulaire. Sur la page d'un outil, l'outil ; dans un article, celle du milieu ; sinon celle de sa section
// les articles dessinés pour leur adresse nomment leur document dans l'identifiant du formulaire
const ENVOIS = { 'grille-envoi': 'grille-cadrage-agent-ia', 'charte-envoi': 'charte-ia-entreprise', 'guide-envoi': 'guide-achat-claude-pme' };
const slugDe = ({ page, sections }) => (id) => (id === 'f-ressource' && page.ressource) || ENVOIS[id]
  || sections.find((s) => s.bloc === 'ressource' && s.slug && `f-${s.id}` === id)?.slug || page.slug;

// une page à la fois : les identifiants d'une page se comptent dans des variables communes, que remettre() ramène à zéro.
// ressources : { slug: { bouton, fichier } }, ce que le site envoie par e-mail ; relance : le site écrit-il trois jours plus tard ?
let file = Promise.resolve();
const aLaSuite = (f) => { const suite = file.then(() => { remettre(); return f(); }); file = suite.catch(() => {}); return suite; };
export function rend(nom, contenu, donnees, { ressources = {}, relance = false, fin } = {}) {
  if (!MODELES.includes(nom)) return Promise.reject(new Error(`modèle inconnu : ${nom}`));
  const modele = ALIAS[nom] || nom;
  return aLaSuite(async () => {
    const { route, title } = contenu.page, { page, voir } = ARTICLES[modele] ? await article(modele, contenu, donnees, fin) : scene(modele, structuredClone({ page: contenu.page, sections: contenu.sections }));
    if (!page.titre) throw new Error(`${route} : page sans titre (${title})`);
    const assemblee = navigation(page, route);
    if (ARTICLES[modele]) assemblee.corps = demande(assemblee.corps, { slug: contenu.page.ressource, ressources });
    return { ...enPage(branche(assemblee, { slugDe: slugDe(contenu), ressources, relance })), aVoir: [...(contenu.aVoir || []), ...voir] };
  });
}

// Le module d'une page unique ne s'exécute qu'une fois : ce qu'il rend est gardé
const gardees = new Map();
// Une page dessinée affiche ses vraies dates, pas celles du jour de sa maquette : dans sa tête, et dans la ligne qui la signe
const JOUR = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
function dateVraie(texte, dates) {
  for (const k of ['publie', 'maj']) if (texte.page[k] && dates[k]) texte.page[k] = dates[k];
  if (!dates.maj) return;
  const jour = JOUR.format(new Date(`${dates.maj}T00:00:00Z`)).replace(/^1 /, '1er ');
  const parcourt = (o) => { for (const [k, v] of Object.entries(o)) if (typeof v === 'string') { if (k === 'maj' || k === 'signe') o[k] = v.replace(/(mise? à jour le )\d{1,2}(?:er)? \p{L}+ \d{4}/iu, `$1${jour}`); } else if (v && typeof v === 'object') parcourt(v); };
  parcourt(texte.sections);
}

// Les questions d'une page dessinée, sous la forme que lisent les données structurées (src/lib/papier.ts)
const enQuestions = (sections) => sections.map((s) => (!s.bloc && Array.isArray(s.questions) && s.questions.every((x) => x.q && x.r) ? { ...s, bloc: 'questions', liste: s.questions.map(({ q, r }) => ({ q, r: [r].flat().join(' ') })) } : s));

export function rendUnique(nom, { ressources = {}, relance = false, dates = {} } = {}) {
  if (!UNIQUES[nom]) return Promise.reject(new Error(`page unique inconnue : ${nom}`));
  return aLaSuite(async () => {
    if (!gardees.has(nom)) {
      // un seul texte pour les quatre remerciements
      poseRelance(relance); const { default: texte } = await import(`./textes/${nom.startsWith('remerciement') ? 'remerciement' : nom}.mjs`); let recue;
      dateVraie(texte, dates);
      versLeSite((x) => { recue = x; });
      try { const module = await UNIQUES[nom](); recue ??= await module.auSite?.(); } finally { versLeSite(null); } // l'accueil a sa propre feuille : son module rend la page lui-même
      if (!recue) throw new Error(`${nom} : la maquette n'a rien rendu`);
      if (recue.absents.length) throw new Error(`${nom} : texte perdu au montage : ${recue.absents[0].join(' : ').slice(0, 200)}`);
      // la page dit-elle déjà, dans une de ses parties, quand elle a été mise à jour ?
      const lu = recue.page.corps.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, '').replace(/&nbsp;/g, ' '), signee = texte.sections.some((s) => [s.maj, s.signe].some((x) => { const m = /mise? à jour le \S+ \S+ \d{4}/i.exec(x || ''); return m && lu.includes(m[0]); }));
      gardees.set(nom, { signee, page: recue.page, contenu: { page: { ...texte.page }, sections: enQuestions(recue.contenu?.sections || texte.sections) } });
    }
    const { page, contenu, signee } = gardees.get(nom);
    const assemblee = navigation(page, contenu.page.route);
    // la ressource au milieu d'un article dessiné se demande sur place, comme dans les autres articles
    if (contenu.page.ressource) assemblee.corps = demande(assemblee.corps, { slug: contenu.page.ressource, ressources });
    return { contenu, signee, page: { ...enPage(branche(assemblee, { slugDe: slugDe(contenu), ressources, relance })), aVoir: [] } };
  });
}
