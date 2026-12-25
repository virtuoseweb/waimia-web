import { page } from './scenes/adapte15.mjs'; import * as S from './scenes/technologies16.mjs';
// une section visée par une adresse, ou sans script, s'arrête sous la barre du site
await page('technologies', 7, { ...S, css: `${S.css}.page section[id]{scroll-margin-top:72px}` });
