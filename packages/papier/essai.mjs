// essai.mjs : monte des contenus du site sans construire le site, et dit ce qui ne va pas. À jouer après avoir écrit un contenu.
//   node essai.mjs blog/mon-article             un contenu, ou tous ceux dont la clé répond au motif (^guides/, claude…)
//   node essai.mjs                              tout le site, une minute environ
//   node essai.mjs ^pages/                      les pages qui n'existent qu'une fois (index-secteurs, modeles-ia)
//   node essai.mjs blog/mon-article --page      écrit aussi la page dans .tmp/essai, à ouvrir dans un navigateur
// Code 1 si une page ne se monte pas, si une phrase du contenu manque, si une image, une ancre ou un titre ne va pas. Demande Node 22.15 ou plus récent.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ICI = import.meta.dirname, AVEC_PAGE = process.argv.includes('--page');
const motif = new RegExp(process.argv.slice(2).find((a) => !a.startsWith('--')) || '.');

// Ce qu'une page ne reprend pas, parce que le modèle l'écrit lui-même ou le garde pour la tête
const PAR_LE_MODELE = new Set(['suite', 'cartes', 'ressource', 'cloture']);
const VOULU = { heros: ['boutons', 'mention', 'faits'], calcul: ['vosChiffres', 'somme', 'graphique'], partie: ['fourchettes', 'vive'] }; // l'estimateur montre ses autres fourchettes à la réponse
// Un champ qui n'est pas un texte à lire ; d'une image ou d'une vidéo, on ne lit que la légende
const MUETS = new Set(['href', 'id', 'bloc', 'ressource', 'img', 'src', 'alt', 'slug', 'affiche', 'ancre', 'route', 'forme', 'signe', 'niveau', 'langue', 'genre', 'sommaire', 'teinte', 'scene', 'auto']);
// Une page qui attend son modèle : ses mots ne sont pas encore tous à l'écran
const EN_ATTENTE = new Set([]);

const lettres = (s) => s.replace(/\u2011/g, '-').replace(/[\u00ad\u2060]/g, '').replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase();
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&amp;/g, '&');
const affiche = (html) => decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ''));
const LIEN = /\[([^\]]+)\]\(((?:[^()]|\([^()]*\))*)\)/g;

function* textes(o, cle = '') {
  if (typeof o === 'string') { if (!/^(?:(?:\/|#|https?:|mailto:|tel:)\S*$|slug dans \[|[a-z\d]+(?:-[a-z\d]+)+$)/.test(o)) yield [cle, o]; }
  else if (Array.isArray(o)) for (const x of o) yield* textes(x, cle);
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!MUETS.has(k)) yield* textes(k === 'figure' ? v?.legende : v, k);
}

// Une page unique et un outil à remplir disent aussi des choses par leur script (un compte, une réponse au visiteur) ou les tiennent prêtes dans un attribut
const A_REMPLIR = new Set(['checklist', 'grille']);
const joue = ({ corps, script }) => lettres(decode([...corps.matchAll(/\s(?:data-[\w-]+|aria-label|placeholder)="([^"]*)"/g)].map(([, x]) => x).join(' ')) + script);

function manques({ page, sections }, corps, aussi = '') {
  const lu = lettres(affiche(corps)) + aussi, adresses = new Set([...corps.matchAll(/\shref="([^"]+)"/g)].map(([, u]) => decode(u))), r = [];
  for (const s of sections) {
    if (PAR_LE_MODELE.has(s.bloc)) continue;
    // un calculateur montre ses champs et ses résultats, pas la liste que le convertisseur en a tirée
    const vus = s.outil ? { h2: s.h2, corps: s.corps.filter((b) => !b.puces), noms: [...s.outil.inputs, ...s.outil.outputs].map((x) => x.label) } : s;
    for (const [cle, brut] of textes(vus)) {
      if (VOULU[s.bloc]?.includes(cle) || (s.bloc === 'heros' && cle === 'lede' && page.modele === 'billet')) continue; // un article s'ouvre sur sa réponse, sa description reste dans la tête
      const seul = /^\[[^\]]+\]\(([^)\s]+)\)$/.exec(brut.trim()); if (seul && adresses.has(seul[1])) continue; // un troisième lien vers la même page est retiré
      for (const phrase of brut.replace(LIEN, '$1').replace(/\*\*|`/g, '').split(/(?<=[.!?;:])\s+|\n+| [→·] /)) {
        const x = lettres(phrase); if (x.length >= 14 && !lu.includes(x)) r.push(`phrase absente (${s.bloc}) : ${phrase.slice(0, 120)}`);
      }
    }
  }
  return r;
}

function defauts({ sections }, { css, corps, script }) {
  const r = [], ids = [...corps.matchAll(/\sid="([^"]+)"/g)].map(([, x]) => x), connus = new Set(ids);
  const h1 = [...corps.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, x]) => affiche(x).replace(/\s+/g, ' ').trim()), attendu = sections.find((s) => s.bloc === 'heros')?.h1;
  if (h1.length !== 1) r.push(`${h1.length} titres h1`);
  else if (attendu && lettres(h1[0]) !== lettres(attendu.replace(/\*\*/g, ''))) r.push(`titre affiché : « ${h1[0]} »`);
  else if (/^\p{L} \p{L}{4,}/u.test(h1[0])) r.push(`titre coupé après sa première lettre : « ${h1[0]} »`);
  if ((corps.match(/<main\b/g) || []).length !== 1) r.push('pas un seul <main>');
  sections.forEach((s, i) => { const avant = sections[i - 1], p = s.corps?.find((b) => b.p)?.p || ''; if (s.bloc === 'partie' && !s.h2 && avant?.bloc === 'partie' && avant.h2 && p.length > 120) r.push(`texte sans intertitre, il se lit sous « ${avant.h2} » : ${p.slice(0, 80)}`); });
  for (const [, u] of corps.matchAll(/\shref="([^"]*)"/g)) if (!u || u === '#' || u.startsWith('undefined')) r.push('lien vide'); else if (u[0] === '#' && !connus.has(decodeURIComponent(u.slice(1)))) r.push(`ancre morte : ${u}`);
  for (const u of new Set([...corps.matchAll(/(?:\s(?:src|poster)|<image\s[^>]*?href)="(\/[^"]+)"/g), ...css.matchAll(/url\(["']?(\/[^)"']+)/g)].map(([, x]) => decode(x)))) if (!fs.existsSync(path.join(SITE, 'public', u))) r.push(`image absente : ${u}`);
  const horsCode = affiche(corps.replace(/<(code|pre)\b[\s\S]*?<\/\1>/g, ''));
  for (const m of ['undefined', 'NaN', '[object Object]', '{{']) if (horsCode.includes(m)) r.push(`texte « ${m} » à l'écran`);
  if (affiche(corps).includes('\u2014')) r.push('tiret cadratin');
  if (/\/_blob\//.test(corps + css + script)) r.push('adresse de maquette');
  return [...new Set(r)];
}

const debut = Date.now();
const { papier, contenus, SITE, COLLECTIONS, MODELES, PAGES_UNIQUES } = await import('./hors-build.mjs').catch((e) => { console.error(e.message); process.exit(2); });

const compte = { montees: 0, attente: 0, seules: 0, 'non servies': 0 }; let faux = 0;
function rapporte(cle, { contenu, page, dessinee }) {
  // une page dessinée pour son adresse ne lit plus son contenu : le corriger dans src/content n'y changerait rien. Les quatre remerciements partagent un texte, chacun n'en montre qu'une part
  if (dessinee) console.log(`${cle} : son texte est dans packages/papier/textes/${dessinee.startsWith('remerciement') ? 'remerciement' : dessinee}.mjs ; src/content ne lui donne que son titre, sa description, ses dates et sa catégorie`);
  // la relance à trois jours ne s'annonce que si le site sait l'envoyer (src/lib/relance.ts)
  const dit = [...defauts(contenu, page), ...(EN_ATTENTE.has(cle) || dessinee?.startsWith('remerciement') ? [] : manques(contenu, page.corps, cle.startsWith('pages/') || contenu.sections.some((s) => A_REMPLIR.has(s.bloc)) ? joue(page) : '').filter((x) => !dessinee || !/trois jours plus tard/.test(x)))];
  compte.montees++; if (EN_ATTENTE.has(cle)) compte.attente++;
  if (dit.length) { faux++; console.log(`\n${cle}  (${contenu.page.modele}, ${contenu.page.route})`); dit.slice(0, 12).forEach((x) => console.log(`  ${x}`)); if (dit.length > 12) console.log(`  et ${dit.length - 12} autres`); }
  if (AVEC_PAGE) { const f = path.join(ICI, '.tmp/essai', `${cle.replace(/\W+/g, '-')}.html`); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, `<!doctype html><html lang="fr-FR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="${pathToFileURL(path.join(SITE, 'public'))}/"><title>${page.titre}</title><style>${page.css}</style></head><body>${page.corps.replace(/((?:\s(?:src|poster)|<image\s[^>]*?href)=")\//g, '$1')}<script>(()=>{${page.script}\n})()</script></body></html>`); console.log(`  page : ${f}`); }
}
for (const collection of COLLECTIONS) for (const { id } of contenus(collection)) {
  const cle = `${collection}/${id}`; if (!motif.test(cle)) continue;
  try {
    const M = await papier.importe(collection, id);
    if (!M.page.route || M.aVoir?.some((x) => x.startsWith('page non servie'))) { compte['non servies']++; continue; }
    if (!MODELES.includes(M.page.modele)) { compte.seules++; continue; }
    rapporte(cle, await papier.page(collection, id));
  } catch (e) { if (EN_ATTENTE.has(cle)) { compte.attente++; continue; } faux++; console.log(`\n${cle}\n  ne se monte pas : ${e.message}`); }
}
for (const nom of PAGES_UNIQUES) {
  if (!motif.test(`pages/${nom}`)) continue;
  try { rapporte(`pages/${nom}`, await papier.unique(nom)); } catch (e) { faux++; console.log(`\npages/${nom}\n  ne se monte pas : ${e.message}`); }
}
console.log(`\n${compte.montees} page(s) montée(s), ${faux} à revoir ; ${compte.seules} page(s) sans modèle général, ${compte['non servies']} contenu(s) non servi(s), ${compte.attente} outil(s) en attente ; ${((Date.now() - debut) / 1000).toFixed(0)} s`);
process.exit(faux ? 1 : 0);
