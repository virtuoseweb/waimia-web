import { page } from './scenes/adapte15.mjs';
import * as S from './scenes/methode16.mjs';
// une section visée par une adresse, ou sans script, s'arrête sous la barre du site
await page('methode', 6, { ...S, css: `${S.css}.page section[id]{scroll-margin-top:72px}` });
