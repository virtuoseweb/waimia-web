import M from '../textes/hub-services.mjs'; import { page } from './scenes/adapte15.mjs'; import * as S from './scenes/hub-services16.mjs';
for (const s of M.sections) delete s.ancres;
S.compter(M);
await page('hub-services', 11, { ...S });
