// /tarifs/marketing-digital : le texte vient de src/data/pages/tarifs-marketing-digital.json et les montants de src/data/pricing.ts, relus à chaque construction.
// Corriger ces deux fichiers, pas celui-ci. Ici : la forme que le dessin attend, et le calcul (sites, options, exemples), tiré des mêmes jetons de prix que le texte.
import { code, fichier, prix } from '../donnees/du-site.mjs';

const brut = fichier('src/data/pages/tarifs-marketing-digital.json'), lu = prix(brut);
// espaces ordinaires (typo() les rend insécables), sans italique ni flèche ; « HT · une fois » se lit « HT, une fois »
const net = (t = '') => t.replace(/<\/?i>/g, '').replace(/[\u00a0\u202f]/g, ' ').replace(/\s*→\s*$/, '').replace(/\s*·\s*/g, ', ').replace(/ \/ mois/g, ' par mois').trim();
const de = (d, type) => d.sections.filter((s) => s.type === type), un = (d, type) => { const [s] = de(d, type); if (!s) throw new Error(`/tarifs/marketing-digital : bloc « ${type} » absent du contenu`); return s; };
const nombre = (t) => +net(t).replace(/[^\d]/g, ''), ancre = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const lien = (b) => [net(b.label_fr), b.href];

const onglets = un(lu, 'pricing-tabs-showcase'), jetons = un(brut, 'pricing-tabs-showcase');
const familles = onglets.tabs.map((f, i) => ({
  id: ancre(f.label_fr), nom: net(f.label_fr),
  formules: f.cards.map((c, k) => ({ genre: net(c.eyebrow_fr), t: net(c.title_fr), d: net(c.body_fr), prix: net(c.price), unite: net(c.period_fr), l: c.features_fr.map(net), lien: lien(c.cta), vedette: !!c.featured, site: /\{\{prix\.web\.site\.(\w+)\}\}/.exec(jetons.tabs[i].cards[k].price)?.[1] || '' })),
  note: { sur: net(f.note.kicker_fr), t: net(f.note.title_fr), d: net(f.note.body_fr), lien: lien(f.note.cta) },
}));
// le prix d'entrée d'une famille : le plus bas de ceux qui se paient comme sa première formule (une fois, ou par mois)
const entree = ({ formules: [a, ...r] }) => { const b = [a, ...r].filter((c) => c.unite === a.unite).sort((x, y) => nombre(x.prix) - nombre(y.prix))[0]; return `dès ${b.prix.replace(/^[Dd]ès /, '')} ${a.unite.replace(/, une fois$/, '')}`; };

const [options, exemples] = de(lu, 'editorial-table-block'), [optionsB, exemplesB] = de(brut, 'editorial-table-block');
const extras = options.rows_fr.map(([nom, recu, p], i) => ({ id: /\{\{prix\.web\.extra\.(\w+)\}\}/.exec(optionsB.rows_fr[i][2])[1], nom: net(nom), recu: net(recu), prix: net(p), n: nombre(p) }));
// ce qu'un site comprend déjà, ou n'admet pas, se lit dans sa description : une option comprise ne se paie pas deux fois
const INCLUS = { seo: /SEO et GEO/, reseaux: /réseaux sociaux/ }, IL_FAUT = { produits: /produits/ };
// une option déjà dans le site, mais qu'on peut vouloir en plus : elle reste ouverte, et se lit « de plus »
const DEJA = { outil: /\breliée? à (?:un de )?(?:vos|votre)\b/i, illustration: /cinq illustrations/i, illustrations: /cinq illustrations/i, motion: /écran animé/i };
const sites = familles[0].formules.filter((c) => c.site).map((c) => { const dit = [c.d, ...c.l].join(' '); return { id: c.site, t: c.t, d: c.d, n: nombre(c.prix), href: c.lien[1], compris: extras.filter((x) => INCLUS[x.id]?.test(dit)).map((x) => x.id), sans: extras.filter((x) => IL_FAUT[x.id] && !IL_FAUT[x.id].test(dit)).map((x) => x.id), encore: extras.filter((x) => DEJA[x.id]?.test(dit)).map((x) => x.id) }; });
// un exemple est un calcul : « Site vitrine … + 3 pages à … » se relit en site et en options, et doit tomber juste
const calculs = exemples.rows_fr.map(([nom, calcul, total], i) => {
  const parts = exemplesB.rows_fr[i][1].split(' + '), site = /prix\.web\.site\.(\w+)/.exec(parts[0])[1], pris = Object.fromEntries(parts.slice(1).map((x) => [/prix\.web\.extra\.(\w+)/.exec(x)[1], +(/^(\d+) /.exec(x)?.[1] || 1)]));
  const somme = sites.find((s) => s.id === site).n + Object.entries(pris).reduce((n, [id, q]) => n + q * extras.find((x) => x.id === id).n, 0);
  if (somme !== nombre(total)) throw new Error(`/tarifs/marketing-digital : ${net(nom)} annonce ${net(total)}, le calcul donne ${somme} €`);
  const [sur, t] = net(nom).split(' : '); return { sur, t, calcul: net(calcul), total: net(total), site, pris };
});

const planche = (f) => ({ ...f, bloc: 'planche' });
const faq = un(lu, 'faq-accordion'), fin = un(lu, 'footer-cta-band');
export default {
  page: { title: lu.title_fr, description: lu.description_fr, route: '/tarifs/marketing-digital', modele: 'tarifs-marketing-digital', slug: 'marketing-digital', theme: 'web', teinte: 'sites', nos: 1, email: code().SITE.email , voisines: ['/cas-clients/balzeo', '/cas-clients/desangles-peinture', '/ressources/guides/cahier-des-charges-site-internet', '/ressources/guides/refonte-site-internet'] },
  sections: [
    { id: 'heros', bloc: 'heros', h1: net(onglets.h1_fr), lede: net(onglets.lede_fr), boutons: [lien(fin.buttons[0]), ['Additionner mon site', '#additionnez']], mot: "**Appel direct avec Simon.** 45 minutes en visio, puis l'offre à prendre, par écrit.", lignes: familles.map((f, i) => ({ t: f.nom, d: `${f.formules.length} formules${i ? '' : ` et ${extras.length} options`}`, prix: entree(f), href: `#${f.id}` })) },
    { id: 'additionnez', bloc: 'caisse', titre: 'Additionnez le site et vos options', sites, extras: extras.map(({ id, nom, prix: p, n }) => ({ id, nom, prix: p, n })), exemples: calculs.map(({ sur, t, site, pris }) => ({ sur, t, site, pris })),
      mots: { titre: 'Votre calcul', reserver: lien(fin.buttons[0])[0], site: 'Le site', options: 'Vos options', exemples: 'Deux exemples', effacer: 'Tout effacer', total: 'Total', ht: 'HT', compris: 'déjà compris', sans: 'pour une boutique', plus: 'de plus', moitie: 'à la commande, autant à la livraison', bon: 'Un bon de commande reprend ce total et le délai.', courrier: 'Envoyer ce calcul', retirer: 'Retirer' }},
    // la note de la première famille annonce « le tableau ci-dessous, suivi de deux exemples » : ils viennent juste après elle
    planche(familles[0]),
    { id: 'options', bloc: 'options', h2: net(options.heading_fr), intro: net(options.caption_fr), liste: extras.map(({ nom, recu, prix: p }) => ({ nom, recu, prix: p })) },
    { id: 'exemples', bloc: 'exemples', h2: net(exemples.heading_fr), intro: net(exemples.caption_fr), liste: calculs },
    ...familles.slice(1).map(planche),
    { id: 'questions', bloc: 'questions', h2: net(faq.h2_fr), liste: faq.items.map((x) => ({ q: net(x.q_fr), r: net(x.a_fr) })) },
    { id: 'audit', bloc: 'cloture', h2: net(fin.h2_fr), texte: net(fin.subtitle_fr), boutons: fin.buttons.map(lien), minutes: 45 },
  ],
};
