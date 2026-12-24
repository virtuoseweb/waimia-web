import { ecrire } from '../kit-v15/page.mjs'; import { pied } from '../kit-v15/pied.mjs'; import { textes } from '../kit-v15/textes.mjs';
import { ouverture, cssOuverture, jsOuverture } from './scenes/agents14p-ouverture.mjs'; import { accord, cssAccord, missions, cssMissions, jsMissions, messagerie, cssMessagerie } from './scenes/agents14p-suite.mjs'; import { preuve, cssPreuve } from './scenes/agents14p-preuve.mjs'; import { choisir, cssChoisir, prix, cssPrix, questions, cssQuestions, audit, cssAudit } from './scenes/agents14p-fin.mjs'; import { methode, cssMethode } from './scenes/agents14p-temps.mjs';
const T = await textes('service-pilier'), I = { avatar: '/_blob/783a37e1c787f91a04c42ed89d31bd62', simon: '/_blob/bc7dd80439284e33239c66b0a9e32f48', createca: '/_blob/local-createca', amploi: '/_blob/local-amploi-net', carnets: '/_blob/local-carnets-page' };
const btn = ([t, h], i = 0) => `<a class="btn${i ? ' btn-2' : ''}" href="${h}">${t}</a>`;
const H = T.heros, D = T.definition, A = T.accord, MI = T.missions, B = T.browx, ME = T.messagerie, C = T.choisir, M = T.methode, P = T.prix, Q = T.questions, Z = T.audit;
const onglet = (h) => H.sommaire.find((x) => x[1] === h)[0];
const nu = {
  ...ouverture({ T, I, btn }),
  accord: accord(A),
  messagerie: messagerie(ME),
  createca: preuve(B, Q.qui, I, onglet('#createca'), btn),
  missions: missions(MI),
  choisir: choisir(C),
  methode: methode(M),
  prix: prix(P, H, btn, onglet('#prix')),
  questions: questions(Q),
  audit: audit(Z, btn, I.simon),
};
const jsJeu = `if(matchMedia('(prefers-reduced-motion:no-preference)').matches){const G=(m)=>{const c=m.dataset.jeu;return c&&innerWidth>900?m.querySelector(c):m},O=new IntersectionObserver((l)=>l.forEach((x)=>{if(!x.isIntersecting)return;O.unobserve(x.target);x.target.J.classList.remove('attend')}),{threshold:.35});document.querySelectorAll('[data-jeu]').forEach((m)=>{const c=G(m);c.J=m;m.classList.add('attend');O.observe(c)})}`;
const sections = { ...nu, pied: pied({ photo: I.avatar }) };
ecrire({ modele: 'service-pilier', version: 14, nom: 'ServicePilier', titre: T.page.title, classe: 'ag14', sections, css: [cssOuverture, cssAccord, cssMissions, cssMessagerie, cssPreuve, cssChoisir, cssMethode, cssPrix, cssQuestions, cssAudit].join('\n'), script: [jsJeu, jsOuverture, jsMissions] });
