// /lp : la page d'orientation des campagnes. Le texte vient de src/content/lp/hub.json, la liste des campagnes de toutes les pages de src/content/lp. Corriger ces contenus, pas ce fichier.
// Une campagne publiée demain prend son tiroir toute seule : sa carte est lue dans hub.json si elle y est, sinon dans sa propre page.
import { contenus, importe } from '../donnees/du-site.mjs';

const hub = await importe('lp', 'hub'), un = (bloc) => { const s = hub.sections.find((x) => x.bloc === bloc); if (!s) throw new Error(`/lp : partie « ${bloc} » absente du contenu`); return s; };
const heros = un('heros'), cartes = un('livrables'), fin = un('cloture');

// Les deux campagnes que hub.json ne présente pas encore : leur première phrase, dite à la première personne comme les autres cartes
const DITES = {
  'implementation-ia': { t: "J'ai essayé des outils d'IA, et le travail de l'équipe n'a pas changé", d: "On part d'un process précis : l'IA est branchée à vos outils, avec un humain qui valide.", mot: 'Voir le parcours et les prix' },
  'logiciel-metier': { t: 'Je ressaisis les mêmes données dans trois outils', d: "Et vous payez des fonctions que personne n'utilise. On construit un logiciel qui suit votre façon de travailler.", mot: 'Voir le logiciel métier' },
};
const LIEN = /\n*\[([^\]]+)\]\(([^)\s]+)\)\s*$/;
const carteDe = (route) => { const c = cartes.liste.find((x) => LIEN.exec(x.d)?.[2] === route); return c && { t: c.t, d: c.d.replace(LIEN, ''), mot: LIEN.exec(c.d)[1] }; };
const phrases = (t) => t.split(/(?<=[.!?])\s+(?=[A-ZÀÉÊ])/);
// le nom du système, sur l'étiquette : le titre de la page, sans sa promesse ni sa cible
const nomDe = (titre) => titre.split(/\s+[·:]\s+| pour | en entreprise/)[0];
// ce qui traîne dans le tiroir : les frictions que la page raconte, à défaut ce qu'elle livre
const dedans = (s) => (s.find((x) => /^(?:cocher|coute|fichier)$/.test(x.bloc)) || s.find((x) => x.bloc === 'livrables'))?.liste.map((x) => x.t) || [];

const rang = (route) => { const i = cartes.liste.findIndex((x) => LIEN.exec(x.d)?.[2] === route); return i < 0 ? 99 : i; };
const lus = (await Promise.all(contenus('lp').filter((e) => e.id !== 'hub').map(async ({ id }) => {
  const { page, sections } = await importe('lp', id), [a, b] = phrases(sections.find((s) => s.bloc === 'heros').lede), dit = carteDe(page.route) || DITES[id] || { t: a.replace(/\.$/, ''), d: b || '', mot: 'Ouvrir la page' };
  return { ...dit, nom: nomDe(page.title), href: page.route, dedans: { theme: page.theme, papiers: dedans(sections) } };
}))).sort((x, y) => rang(x.href) - rang(y.href)), tiroirs = lus.map(({ dedans: _, ...t }) => t);

// « Quatre problèmes, quatre systèmes » : le compte suit la liste, dans la page comme dans sa description
const NOMBRES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'], n = NOMBRES[tiroirs.length] || String(tiroirs.length);
const compte = (t) => t.replace(/^\S+ problèmes, \S+ systèmes/, `${n[0].toUpperCase()}${n.slice(1)} problèmes, ${n} systèmes`);

// un cas client : ce qui a été fait suit la durée, « 6 sem. : création, CRM HubSpot, GEO »
const casDe = (c) => { const [raison, outils] = c.raison.split(/\n\n\*\*Stack\.\*\* /); return { ...c, raison, type: outils ? `${c.type} : ${outils.split(' · ').map((x) => (/^\p{Lu}[\p{Ll}-]/u.test(x) ? x[0].toLowerCase() + x.slice(1) : x)).join(', ').replace(/\bperf$/, 'performance')}` : c.type }; };

export default {
  page: { ...hub.page, description: compte(hub.page.description), modele: 'index-lp', teinte: 'apps', lp: "Réserver l'audit gratuit", nos: 1, maj: '', noindex: true, dedans: Object.fromEntries(lus.map((t) => [t.href, t.dedans])) },
  sections: [
    { ...heros, lede: compte(heros.lede), mot: "**Appel direct avec Simon.** Sans engagement : on vous dit par où commencer." },
    // l'ancienne page parlait de cartes : ce sont des tiroirs
    { id: 'systemes', bloc: 'tiroirs', h2: cartes.h2, intro: cartes.intro.replace(/^Chaque carte /, 'Chaque tiroir '), liste: tiroirs },
    ...hub.sections.filter((s) => ![heros, cartes, fin].includes(s)).map((s) => (s.bloc === 'cartes' ? { ...s, liste: s.liste.map(casDe) } : s)),
    { ...fin, id: 'formulaire' },
  ],
};
