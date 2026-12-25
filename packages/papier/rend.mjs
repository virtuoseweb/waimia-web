// rend.mjs : monte une page du site à partir d'un contenu converti ({ page, sections }). Rend { titre, css, corps, script, aVoir } ; n'écrit aucun fichier.
// Les scènes sont importées ici, et non à la demande : remettre() doit connaître tous les compteurs avant la première page.
import fs from 'node:fs';
import path from 'node:path';
import { compose } from './kit-v15/page.mjs';
import { remettre } from './kit-v15/compteurs.mjs';
import { monte } from './kit-v15/moteur.mjs';
import { ouverturePapier } from './kit-v15/scenes/papiers.mjs';
import { PAGES } from './gen/scenes/plans15.mjs';
import { remplacer7 } from './gen/scenes/nav7-monter.mjs';
import * as sousService from './gen/scenes/sous-service16.mjs';
import * as serviceAutonome from './gen/scenes/service-autonome16.mjs';
import * as secteur from './gen/scenes/secteur16.mjs';
import * as casClient from './gen/scenes/cas-client16.mjs';
import * as casUsage from './gen/scenes/cas-usage16.mjs';
import * as demonstration from './gen/scenes/demonstration16.mjs';
import * as implantation from './gen/scenes/implantation16.mjs';
import * as landing from './gen/scenes/landing16.mjs';
import * as formation from './gen/scenes/formation15.mjs';
import * as outil from './gen/scenes/outil15.mjs';
import * as legal from './gen/scenes/legal15.mjs';

const ICI = import.meta.dirname;
const lis = (f) => JSON.parse(fs.readFileSync(path.join(ICI, f), 'utf8'));
const IMAGES = lis('images.json');
const CATALOGUE = new Map(lis('donnees/catalogue.json').map((p) => [p.url, p]));
const COMMUNE = {};
// un modèle sans scène propre prend l'ouverture commune
const SCENES = { 'sous-service': sousService, 'service-autonome': serviceAutonome, 'service-pilier': COMMUNE, secteur, 'cas-client': casClient, 'cas-usage': casUsage, demonstration, implantation, landing, formation, outil, legal, 'hub-formations': COMMUNE, 'agence-fond': COMMUNE, remerciement: COMMUNE };
export const MODELES = Object.keys(SCENES);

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
// enPage : ce que le site change à une page assemblée. Une page qui a déjà son <main> garde le sien
export const enPage = ({ titre, css, corps, script }) => {
  const sien = /<main\b/.test(corps);
  return { titre, css: image(sien ? css.join('\n') : cssMain(css.join('\n'))), corps: lien(image(sien ? corps : corpsMain(corps))), script };
};

export function rend(modele, module) {
  const S = SCENES[modele], F = PAGES[modele] || {};
  if (!S) throw new Error(`modèle inconnu : ${modele}`);
  remettre();
  const M = structuredClone(module);
  M.page.theme ||= CATALOGUE.get(M.page.route)?.theme || '';
  if (F.teinte) M.page.teinte ??= F.teinte;
  // une page de campagne n'a ni menu ni pages voisines : un logo et un bouton. Il reprend celui de l'ouverture s'il tient à côté du logo sur un téléphone
  if (F.lp) { const b = M.sections[0].boutons?.[0]?.[0] || ''; M.page.lp ??= b && b.length <= 25 ? b : F.lp; }
  S.prepare?.(M);
  const y = monte(M, { ouvre: S.ouvre || ouvertureCommune, ...(S.propres ? { propres: S.propres } : {}), ...(S.place ? { place: S.place } : {}), photo: PHOTO, avatar: AVATAR });
  S.finir?.(y.sections, { M, mod: M });
  const page = compose({ titre: M.page.title, sections: y.sections, css: y.css + (S.css || ''), script: [...y.script, ...[S.script || []].flat()] });
  return { ...enPage(navigation(page, M.page.route)), aVoir: [...(M.aVoir || []), ...y.aVoir] };
}
