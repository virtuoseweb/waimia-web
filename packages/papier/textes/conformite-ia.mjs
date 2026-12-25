// /conformite-ia : le texte vient de src/content/audits/conformite-ia.json, converti à chaque construction. Corriger ce contenu, pas ce fichier.
// Ici : une ancre courte par partie, les mots que le dessin ajoute, et la liste des pages du même sujet, calculée depuis le site.
import cat from '../donnees/catalogue.mjs';
import { importe } from '../donnees/du-site.mjs';

const { page, sections } = await importe('audits', 'conformite-ia');

// Chaque partie dessinée se reconnaît à sa forme, pas à son titre : un titre corrigé dans le contenu ne la fait pas sortir de la page
const porte = (s, cle) => s.corps?.some((b) => b[cle]);
const DESSINEES = [
  ['calendrier', (s) => s.bloc === 'etapes' && s.liste.every((e) => /^\*\*[^*]*\d{4}\.\*\*/.test(e.d))],
  ['categories', (s) => s.bloc === 'partie' && porte(s, 'puces') && s.corps.some((b) => b.puces?.some((x) => /^\*{0,2}Risque inacceptable/.test(x)))],
  ['six-questions', (s) => s.bloc === 'partie' && porte(s, 'etapes')],
  ['mesures', (s) => s.bloc === 'livrables'],
  ['sources', (s) => s.bloc === 'partie' && /^Sources/.test(s.h2)],
];
for (const [id, est] of DESSINEES) { const s = sections.find((x) => est(x)); if (s) s.id = id; }

// Les pages du même sujet : toutes celles du thème « conformité », plus celles que le sujet appelle et qui vivent sous un autre thème. Une page publiée demain se range seule.
const AUSSI = ['/ressources/guides/claude-rgpd-pme', '/ressources/outils/charte-ia-entreprise', '/ressources/outils/kit-conformite-claude-entreprise'];
const SUJETS = [
  ['Outils', (p) => p.genre === 'outils'],
  ['CSE et salariés', (p) => /\bCSE\b|salarié|entretien/i.test(p.titre)],
  ['AI Act', (p) => /AI Act|article (?:4|50)\b/i.test(p.titre)],
  ['Sécurité', (p) => /sécurité|CAIQ/i.test(p.titre)],
  ['RGPD, CNIL et avis en ligne', (p) => /RGPD|CNIL|CEPD|avis/i.test(p.titre)],
  ['Fournisseurs et hébergement', () => true],
];
const ORDRE = ['AI Act', 'RGPD, CNIL et avis en ligne', 'CSE et salariés', 'Sécurité', 'Fournisseurs et hébergement', 'Outils'];
const pages = cat.filter((p) => !p.noindex && (p.theme === 'conformite' || AUSSI.includes(p.url)));
const groupes = ORDRE.map((nom) => ({ nom, pages: pages.filter((p) => SUJETS.find(([, est]) => est(p))[0] === nom).map((p) => ({ href: p.url })) })).filter((g) => g.pages.length);

const jour = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const chez = (id) => sections.find((s) => s.id === id), sources = [...new Set((chez('sources')?.corps.flatMap((b) => b.puces || []) || []).map((x) => /^\[([^,\]]+)/.exec(x)?.[1]).filter(Boolean))];
// l'ouverture : ce que chaque repère précise et où il mène, puis les renvois vers les parties
Object.assign(sections[0], {
  regles: ['AI Act', 'RGPD'],
  reperes: [['calendrier', page.maj ? `Mis à jour le ${jour(page.maj)}` : '', '#calendrier'], ['sources', sources.join(', '), '#sources']].filter(([, , a]) => chez(a.slice(1))),
  sommaire: [['À écrire', 'documents'], ['Calendrier', 'calendrier'], ['Vos usages', 'categories'], ['Six questions', 'six-questions'], ['Nos mesures', 'mesures'], ['Questions', sections.find((s) => s.bloc === 'questions')?.id]].filter(([, a]) => chez(a)).map(([t, a]) => [t, `#${a}`]),
});
sections.splice(sections.findIndex((s) => s.bloc === 'cloture'), 0, { id: 'meme-sujet', bloc: 'bibliotheque', h2: 'Sur le même sujet', groupes });

// le calendrier : « **2 août 2026.** Le règlement… » se lit en deux temps, la date puis la phrase. Une date mal écrite arrête la page
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const datee = ({ t, d }) => { const m = /^\*\*(\d{1,2})(?:er)? ([a-zûé]+) (\d{4})\.\*\*\s*/.exec(d); if (!MOIS.includes(m[2])) throw new Error(`/conformite-ia : date illisible au début de « ${d.slice(0, 60)} »`); return { iso: `${m[3]}-${String(MOIS.indexOf(m[2]) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`, date: m[0].replace(/[*.]/g, '').trim(), t, d: d.slice(m[0].length) }; };
if (chez('calendrier')) chez('calendrier').liste = chez('calendrier').liste.map(datee);

// les mots que le dessin ajoute au contenu
if (chez('calendrier')) chez('calendrier').mots = { peint: 'Peint : déjà applicable', craie: 'À la craie : à venir', depuis: 'Depuis le', des: 'À partir du', ici: 'Aujourd’hui' };
if (chez('six-questions')) chez('six-questions').mots = { geste: 'Cochez ce qui est déjà réglé chez vous.', sur: 'sur', note: 'Rien n’est envoyé : vos coches restent sur cet écran.' };

export default { page: { ...page, modele: 'conformite-ia', nos: 1, ...(page.maj ? { signe: [page.maj, jour(page.maj)] } : {}) }, sections };
