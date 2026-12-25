// Ce que partagent les pages qui rangent nos contenus : blog, ressources, guides, actualités, comparatifs, plan du site.
// Un contenu publié ce matin y entre seul. Son titre court, sa raison et son mot d'affiche viennent de donnees/courts.json quand ils y sont ; sinon, du contenu lui-même.
import { contenus, THEMES, typo } from './liste15.mjs';

/** Un texte sans balise ni espace codée. */
export const nu = (t) => t.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
const MOTS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'];
/** Un petit nombre en lettres, un grand en chiffres. `f` : au féminin. */
export const lettres = (n, f = 0) => (f && n === 1 ? 'une' : MOTS[n] || String(n));
export const Lettres = (n, f = 0) => lettres(n, f).replace(/^./, (x) => x.toUpperCase());

// Un outil n'a pas de thème, et un contenu peut porter un thème que les filtres n'ont pas : son adresse en donne un qu'ils ont
const INDICES = [['conformite', /rgpd|ai-act|conformite|charte|cnil|reglement/], ['agents', /(?:^|-)agents?(?:-|$)/], ['claude', /claude|chatgpt|gemini|mistral|copilot|(?:^|-)llm|prompt|modeles?-ia/], ['commercial', /(?:^|-)crm|prospection|commercial|devis|(?:^|-)leads?(?:-|$)/], ['web', /site-(?:internet|web)|landing|boutique|shopify/], ['acquisition', /(?:^|-)(?:seo|geo)(?:-|$)|visibilite|google|publicite/], ['formation', /formation|competence|opco/], ['donnees', /tableau-de-bord|donnees|(?:^|-)kpi|reporting|excel/], ['applications', /application|logiciel|cahier-des-charges|(?:^|-)erp/], ['automatisation', /automatis|n8n|(?:^|-)make|zapier|facture|taches?(?:-|$)/]];
export const sujetDe = (e) => (THEMES[e.theme] ? e.theme : (INDICES.find(([, r]) => r.test(e.slug)) || ['conseil'])[0]);

// Le mot d'une affiche : le début du titre, coupé entre deux mots
const LIAISON = /^(?:à|au|aux|avec|ce|chez|dans|de|des|du|en|et|face|la|le|les|ou|par|pour|que|qui|sans|son|sur|un|une|vos|votre)$/i;
export const motCourt = (titre, max = 30) => { const m = []; for (const x of nu(titre).split(/\s*[:?!(]/)[0].trim().split(/\s+/)) { if (m.length && [...m, x].join(' ').length > max) break; m.push(x); } while (m.length > 1 && LIAISON.test(m.at(-1))) m.pop(); return m.join(' ').replace(/[,;.]$/, ''); };

// La raison d'ouvrir une page : les premières phrases de son extrait, ou sa description. Le point de « GPT-6.3 » ne finit pas une phrase
const debut = (t, max) => { let r = ''; for (const x of t.split(/(?<=[.!?…])\s+(?=[\p{Lu}«])/u)) { if (r && `${r} ${x}`.length > max) break; r += (r && ' ') + x; } return r; };
const raisonDe = (e) => { const r = e.extrait ? debut(nu(e.extrait), 150) : ''; return typo(r && r.length <= 190 ? r : e.meta || r); };
/** Les pages d'une ou de plusieurs sortes, les plus récentes d'abord, prêtes pour une liste. `sujets` : un thème choisi à la main, par slug. */
export const entrees = (genres, sujets = {}) => [genres].flat().flatMap(contenus).map((e) => { const theme = sujets[e.slug] || sujetDe(e); return { ...e, theme, nom: THEMES[theme][1], mot: e.mot || motCourt(e.titre), raison: e.raison || raisonDe(e) }; }).sort((a, b) => (b.publie || '').localeCompare(a.publie || ''));
/** Une page choisie à la main. Absente ou passée hors des listes, elle arrête la construction : mieux qu'un lien mort. */
export const choisie = (liste, quoi = 'page') => (slug) => { const e = liste.find((x) => x.slug === slug); if (!e) throw new Error(`le texte cite « ${slug} » (${quoi}), que la liste n'a plus : page supprimée, renommée ou passée en noindex`); return e; };

// Ce que la page montre, tel que le contrôle des phrases (essai.mjs) et les données structurées (src/lib/papier.ts) le lisent :
// le texte, sans les règles de tri, sans les mots de compte ni les phrases à trous que le script remplit, sans ce qu'un lecteur d'écran est seul à lire (`html` : le morceau de page qui le porte)
const MUETTES = new Set(['source', 'compte']), REGLE = /^(?:slug dans \[|[a-z]+=)/, lu = (t) => nu(t).replace(/\u2011/g, '-').replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase();
const net = (o, dit) => (typeof o === 'string' ? (REGLE.test(o) || /\{\w+\}/.test(o) || (lu(o).length > 13 && dit.includes(lu(o))) ? undefined : o.replace(/&nbsp;/g, ' ')) : Array.isArray(o) ? o.map((x) => net(x, dit)).filter((x) => x !== undefined) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).flatMap(([k, v]) => { const x = MUETTES.has(k) ? undefined : net(v, dit); return x === undefined ? [] : [[k, x]]; })) : o);
export const montre = (sections, html = '') => { const dit = lu([...html.matchAll(/\s(?:aria-label|placeholder)="([^"]*)"/g)].map((m) => m[1]).join(' '));
  return { sections: sections.map((s) => ({ ...net(s, dit), ...(s.id === 'heros' ? { bloc: 'heros' } : {}), ...(s.questions ? { bloc: 'questions', questions: undefined, liste: s.questions.map((q) => ({ q: q.q, r: [q.r].flat().join(' ') })) } : {}) })) }; };
/** Combien de rubriques s'ouvrent d'entrée : la première, et la suivante quand un mois commence à peine. */
export const ouvrir = (groupes, assez = 6) => { let n = 0, vus = 0; while (n < groupes.length && vus < assez) vus += groupes[n++].entrees.length; return n; };
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
/** « 24 décembre 2026 », ou sans l'année. */
export const jour = (iso, an = 1) => { const [a, m, j] = iso.slice(0, 10).split('-').map(Number); return `${j === 1 ? '1er' : j} ${MOIS[m - 1]}${an ? ` ${a}` : ''}`; };
/** Le jour où une liste a changé pour la dernière fois : une page parue, ou revue. */
export const derniere = (liste) => liste.reduce((d, e) => [d, e.publie || '', e.maj || ''].sort().at(-1), '');
/** Sans script, aucune rubrique d'une liste ne reste repliée : toutes ses lignes sont à l'écran. */
export const cssDeplie = `@media (scripting:none){@supports selector(::details-content){.page :is(.lq-g,.lq-pli)::details-content{content-visibility:visible;block-size:auto;opacity:1}.page .lq-g>.lq-u{border-top:3px solid var(--b90)}.page .lq-pli>summary{display:none}.page .lq-g>summary{pointer-events:none}.page .lq-g>summary::after{visibility:hidden}}}`;
/** La lettre proposée dans la page (`f-lettre`) : ce qu'elle répond au visiteur. L'envoi est celui du site, window.wmEnvoi. */
export const jsLettre = `(()=>{const f=document.getElementById('f-lettre'),p=f&&f.querySelector('.fo-dit');if(!p)return;const i=f.elements.email,b=f.querySelector('[type=submit]'),mot=b.textContent,dit=(e,t='')=>{f.dataset.etat=e;p.textContent=t;e==='erreur'?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');b.textContent=e==='encours'?'Envoi en cours…':mot;b.setAttribute('aria-disabled',e==='encours')};
f.noValidate=true;p.id='f-lettre-dit';i.setAttribute('aria-describedby',p.id);i.addEventListener('input',()=>{if(/^e(rreur|chec)$/.test(f.dataset.etat))dit('')});
f.addEventListener('submit',(e)=>{if(!window.wmEnvoi)return;e.preventDefault();if(f.dataset.etat==='encours')return;const a=i.value.trim();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(a)){dit('erreur',a?'Cette adresse e-mail n’est pas valide. Exemple\u00a0: prenom@entreprise.fr':'Il manque votre adresse e-mail.');i.focus();return}
dit('encours');wmEnvoi(f).then((r)=>{dit(r.ok?'envoyee':'echec',r.message||'Votre inscription est enregistrée. Redirection…');p.focus({preventScroll:true})})})})();`;
