import { page } from './scenes/adapte15.mjs'; import * as S from './scenes/auteur15.mjs'; import { PAGES } from './scenes/plans15.mjs';
PAGES.auteur.sauf.push('heros.h1');
// une section visée par une adresse, ou sans script, s'arrête sous la barre du site
await page('auteur', 9, { ...S, css: `${S.css}.page section[id]{scroll-margin-top:72px}` });
