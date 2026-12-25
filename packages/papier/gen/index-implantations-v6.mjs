import { ecrire } from '../kit-v15/page.mjs'; import { entete } from '../kit-v15/base.mjs'; import { pied } from '../kit-v15/pied.mjs'; import { fil } from '../kit-v15/heros.mjs'; import { bouton } from '../kit-v15/blocs.mjs'; import { reserve, cssPapier } from '../kit-v15/papier.mjs'; import { cssChat } from '../kit-v15/scenes/chat.mjs'; import { textes, lire } from '../kit-v15/textes.mjs';
import { filtre, jsFiltre, cssFiltre, cssRangs, contenus } from './scenes/liste15.mjs';
import { cssGens } from './scenes/index-cas-clients15-gens.mjs'; import { cssObjets, LIEU } from './scenes/index-implantations15-carte.mjs';
import { ouverture, cssCarte, cssOuverture } from './scenes/index-implantations15-ouverture.mjs';
const S = await import('./scenes/index-implantations15-suite.mjs').catch((e) => { if (e.code === 'ERR_MODULE_NOT_FOUND') return null; throw e; });
const M = 'index-implantations', T = await textes(M), brut = Object.fromEntries((await lire(M)).sections.map((s) => [s.id, s]));
const I = { avatar: '/_blob/783a37e1c787f91a04c42ed89d31bd62', simon: '/_blob/bc7dd80439284e33239c66b0a9e32f48' };
const L = T.villes.lignes, cat = contenus('implantations'); for (const e of cat) { if (!L[e.slug]) throw new Error('ville sans ligne : ' + e.slug); if (!LIEU[e.slug]) throw new Error('ville sans place sur la carte : ' + e.slug); }
const E = Object.keys(L).map((slug) => { const c = cat.find((e) => e.slug === slug); if (!c) throw new Error('ligne sans ville : ' + slug); const nom = L[slug].page.replace(/<[^>]+>/g, ''); return { slug, l: L[slug], nom, titre: nom, href: c.href || c.url, url: c.url || c.href }; });
const V = T.villes, F = filtre({ p: 'nv', brut: brut.villes.filtre, dit: V.filtre, entrees: E, etat: (s) => (s[0] === null ? null : Object.values(V.filtre.etats)[s[0]]) });
const H = T.heros, [b1, b2] = H.boutons;
const hero = `${reserve(['grain'])}${entete({ sur: 'clair' })}${ouverture({ H, E, F, fil: fil([['Accueil', '/'], ['Implantations']]), bouton: bouton(...b1), vers: `<a class="kih-v" href="${b2[1]}">${b2[0]}</a>` })}`;
const sections = { hero, ...(S ? S.corps({ T, E, F, I }) : {}), pied: pied({ photo: I.avatar }) };
ecrire({ modele: M, version: 6, nom: 'IndexImplantations', titre: T.page.title, classe: 'pg', sections, script: [jsFiltre(), ...(S ? [S.js] : [])], feuille: { u: '/implantations', t: 'Implantations', m: 'bleu' }, css: `${cssPapier}\n${cssChat}\n${cssFiltre}\n${F.css}\n${cssRangs}\n${cssGens}\n${cssObjets}\n${cssCarte}\n${cssOuverture}\n${S ? S.cssSuite(F, E) : ''}` });
