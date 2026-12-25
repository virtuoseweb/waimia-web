import { page } from './scenes/adapte15.mjs'; import * as S from './scenes/manifeste15.mjs';
// une section visée par une adresse, ou sans script, s'arrête sous la barre du site
await page('manifeste', 10, { ...S, css: `${S.css}.page section[id]{scroll-margin-top:72px}` });
