import fs from 'node:fs'; import path from 'node:path'; import { dc } from '../bin/dc.mjs'; import { textes, lire, AUDIT as AUDIT_NU } from '../kit-v15/textes.mjs'; import { perdus } from './scenes/adapte15.mjs';
import { entete, cssBase, jsAncres, AUDIT } from '../kit-v15/base.mjs'; import { P } from '../kit-v15/couleurs.mjs'; import { reserve, cssPapier } from '../kit-v15/papier.mjs'; import { pied, cssPied } from '../kit-v15/pied.mjs';
import { cssMains } from './scenes/rival-mains.mjs'; import { ouverture, cssPartage } from './scenes/accueil17-ouverture.mjs'; import { borne, teintes, lie } from './scenes/accueil17-outils.mjs';
import { preuve } from './scenes/accueil17-preuve.mjs'; import { metiers } from './scenes/accueil17-metiers.mjs'; import { methode } from './scenes/accueil17-methode.mjs'; import { simon } from './scenes/accueil17-simon.mjs'; import { roles } from './scenes/accueil17-roles.mjs'; import { prix } from './scenes/accueil17-prix.mjs'; import { questions } from './scenes/accueil17-questions.mjs'; import { cloture } from './scenes/accueil17-cloture.mjs';
const V2 = path.dirname(path.dirname(new URL(import.meta.url).pathname)), lit = (f) => JSON.parse(fs.readFileSync(path.join(V2, f), 'utf8')), I = lit('gen/images-choix.json'), GR = lit('kit-v15/grain.json'), T = await textes('accueil');
const btn = (b, c = '') => `<a class="btn${c}" href="${b[1] === AUDIT_NU ? AUDIT : b[1]}">${b[0]}</a>`, agir = (s) => `<div class="agir">${btn(s.boutons[0])}<p class="btn-dit">${s.dit}</p></div>`;
const ctx = { T, I, GR, btn, agir, lie };
const RAC = { ouverture: ['.cadre'], prix: '.px', preuve: ['.pv', '.me'], metiers: '.me', methode: '.mt', simon: '.si', roles: '.rl', questions: '.qu', cloture: '.fi' };
const parts = { ouverture, prix, preuve, metiers, methode, simon, roles, questions, cloture }, VOULU = process.env.SECTIONS?.split(','), fait = Object.fromEntries(Object.entries(parts).filter(([k]) => !VOULU || VOULU.includes(k)).map(([k, f]) => [k, f(ctx)]));
const sections = { ...Object.fromEntries(Object.entries(fait).map(([k, x]) => [k, x.html])), pied: pied({ photo: I.avatar, toits: false }) };
const css = `body{margin:0;-webkit-text-size-adjust:100%;text-size-adjust:100%}/* sinon Safari grossit les textes de lui-même quand on couche l'iPhone */
.page{${P.vars}}.page ::selection{background:var(--btn);color:var(--encre)}
${cssBase}
${cssPapier}
${cssMains}
/* ce que toutes les sections partagent : la table, le jour qui la traverse, le bouton et ce qu'il promet */
.page{--ux:calc(min(100vw,1760px)/1440);--ambre:#F2C54E;--grain:url(${GR.uri}) 0 0/${GR.taille}px}
/* au-delà de 1440, la page grandit d'un bloc jusqu'à 1760 : sa marge suit la même échelle que ses dessins, de l'en-tête au pied */
@media (min-width:1441px){.page{--marge:calc(50vw - 656*var(--ux))}}
/* un titre visé par un lien arrive sous la barre du site, même sans script */
.page :is(h2,article)[id]{scroll-margin-top:72px}
/* aucun mot seul en fin de paragraphe */
:where(.page) :where(p,dd){text-wrap:pretty}
.page h2{font-weight:800;letter-spacing:-.032em;line-height:.98;text-wrap:balance}.page h3{font-family:var(--titre);font-weight:800;letter-spacing:-.018em;line-height:1.08;text-wrap:balance}.gros{font-size:clamp(38px,calc(68*var(--ux)),84px)}
.corps{font-size:clamp(18px,calc(19.5*var(--ux)),24px);line-height:1.5;text-wrap:pretty}
.agir{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}.btn-dit{font-size:17px;line-height:1.4;max-width:25em;text-wrap:balance}
@media (max-width:900px){.agir{gap:10px}.agir .btn{width:100%}.btn-dit{font-size:16px;max-width:none;text-wrap:pretty}}
/* survoler un lien, c'est passer le surligneur dessus */
.page section a:not(.btn,.mot-s,.si-fn,.rl-l a,.cv-l a){background:linear-gradient(var(--su,var(--m-agents)) 0 0) 0 50%/0 1.3em no-repeat;transition:background-size .24s cubic-bezier(.3,.7,.3,1)}.page section a:not(.btn,.mot-s,.si-fn,.rl-l a,.cv-l a):hover{background-size:100% 1.3em}
.sombre,.me-auto{--su:var(--b45)}.pv{--su:var(--champ)}.pv-2{--su:var(--m-agents)}.me-conseil{--su:var(--s-conseil)}:is(.me-agents,.me-apps,.me-sites){--su:var(--papier)}
${cssPartage}
${teintes}
/* l'ombre d'une main change de teinte selon la table où elle tombe : une variable descend jusque dans les copies, un sélecteur non */
.ri-om{fill:var(--omb,var(--ambre));mix-blend-mode:var(--omx,multiply)}.ri-tissu{fill:var(--tissu,var(--papier))}.ri-tissu-o{fill:var(--tissu-o,var(--b90))}.ri-raie{fill:var(--raie,var(--nuit))}
${Object.entries(fait).map(([k, x]) => borne(x.css, RAC[k], ['.page', '.entete', '.plateau', '.fen', '.ve', '.tb', '.pl'])).join('\n')}
${cssPied}`;
const marque = (h, k) => h.replace(/<(section|footer|div)\b/, `<$1 data-cle="${k}"`);
const DATE = /(?:(\d{1,2}|1er)[ \u00a0])?(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)[ \u00a0](\d{4})/g;
const choix = VOULU || Object.keys(sections);
// Les mots assemblés de la page : l'en-tête, les sections voulues, puis ce que la typographie lie
const corpsDe = (garde) => `<div class="page" style="${P.hero}">${reserve(['hachure', 'carbone'])}${entete()}${garde.map((k) => marque(sections[k], k)).join('\n')}</div>`.replace(DATE, (_, jour, mois, an) => [jour, mois, an].filter(Boolean).join('\u00a0')).replace(/Simon Beros/g, 'Simon\u00a0Beros').replace(/(<a [^>]*>)(la|le|les|une?) (?=\S)/g, '$1$2\u00a0').replace(/Carnets de Montpellier</g, 'Carnets de\u00a0Montpellier<').replace(/(cartographie|sur|rendu) (écrite|devis|écrit)\b/g, '$1\u00a0$2');
const scriptDe = (garde) => jsAncres() + garde.map((k) => fait[k]?.js || '').join('').replace(/\n/g, '');
const verifie = (nom, html) => { for (const [re, q] of [[/\u2014/, 'tiret cadratin'], [/<(i|em)>/, 'italique'], [/undefined|NaN/, 'valeur manquante']]) if (re.test(html)) throw new Error(`${nom} : ${q}, ${html.match(new RegExp('.{40}' + re.source + '.{20}'))?.[0]}`); };

// Pour le site : la page assemblée, ce qu'elle dit et ce qu'elle aurait perdu. Elle a sa propre feuille, plus légère que celle des autres pages, et ne passe donc pas par ecrire()
export const auSite = async () => {
  const dites = (await lire('accueil')).sections.map(({ visiteur, fond, ...s }) => s), corps = corpsDe(Object.keys(sections)); verifie('accueil', corps); // « visiteur » ne se montre qu'à qui ouvre la page le soir
  return {
    page: { titre: T.page.title, css: [css], corps, script: scriptDe(Object.keys(sections)) }, absents: perdus({ sections: dites }, { corps })[0],
    contenu: { sections: dites.map(({ questions: q, ...s }) => (s.id === 'heros' ? { ...s, bloc: 'heros' } : q ? { ...s, bloc: 'questions', liste: q.map((x) => ({ q: x.q, r: x.r.join(' ') })) } : s)) },
  };
};

// Lancé seul (rendre.mjs) : la maquette, ordinateur et téléphone
if (process.argv[1] === import.meta.filename) {
  const D = process.env.DOSSIER || path.join(V2, 'pages/accueil-v17/project'); fs.mkdirSync(D, { recursive: true });
  const sorties = process.env.SORTIES ? JSON.parse(process.env.SORTIES) : [{ nom: 'AccueilV17', m: 0, h: 900 }, { nom: 'AccueilV17Mobile', m: 1, h: 844 }], images = process.env.IMAGES ? JSON.parse(process.env.IMAGES) : null;
  for (const o of sorties) {
    const garde = o.sections || choix, JS = scriptDe(garde);
    let html = dc({ titre: T.page.title, liens: [P.police], css: css + (o.haut ? `.page{margin-top:-${o.haut}px}` : ''), corps: corpsDe(garde), w: o.m ? 390 : 1440, h: o.h, classe: `class Component extends DCLogic { componentDidMount(){${JS}} renderVals(){ return {}; } }` });
    if (images) html = html.replace(/\/_blob\/[\w-]+/g, (m) => { if (!images[m]) throw new Error('image absente de la table : ' + m); return images[m]; });
    verifie(o.nom, html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, ''));
    const f = path.join(D, `${o.nom}.dc.html`); fs.writeFileSync(f, html); console.log(o.nom, Math.round(fs.statSync(f).size / 1024), 'Ko, script', (JS.length / 1024).toFixed(1), 'Ko');
  }
}
