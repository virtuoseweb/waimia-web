import { page } from './scenes/adapte15.mjs'; import * as S from './scenes/auteur15.mjs'; import { PAGES } from './scenes/plans15.mjs';
PAGES.auteur.sauf.push('heros.h1');
await page('auteur', 9, { ...S });
