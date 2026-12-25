// faits.mjs : ce que les documents tirent du site. Prix, durée et délai de l'audit, adresses : le moteur et les textes n'en écrivent aucun.
//   {{prix.sprint}}     un montant de src/data/pricing.ts (mêmes jetons que les pages)
//   {{audit.duree}}     « 45 minutes », de src/data/pricing.ts
//   {{audit.delai}}     « trois jours ouvrés », lu dans la promesse de l'audit (src/data/conversion.ts)
//   {{audit.promesse}}  cette promesse, entière
// Un jeton inconnu arrête la génération.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
export const RACINE = path.resolve(import.meta.dirname, '../../..');
const duSite = (f) => import(pathToFileURL(path.join(RACINE, f)).href);
const { SITE } = await duSite('src/site.config.ts'), { AUDIT_DURATION_MIN, applyPricingTokens } = await duSite('src/data/pricing.ts');
export const { AUDIT_BOOKING_HREF: AUDIT, AUDIT_PROMISE, LEAD_MAGNETS } = await duSite('src/data/conversion.ts');
export const SITE_URL = SITE.url;
const DUREE_AUDIT = `${AUDIT_DURATION_MIN} minutes`;
const promesse = AUDIT_PROMISE.general.short.fr, DELAI_AUDIT = /sous (\S+ jours ouvrés)/.exec(promesse)?.[1];
if (!DELAI_AUDIT || !promesse.includes(DUREE_AUDIT)) throw new Error(`promesse de l'audit illisible : « ${promesse} »`);
const AUDITS = { 'audit.duree': DUREE_AUDIT, 'audit.delai': DELAI_AUDIT, 'audit.promesse': promesse };

const phrase = (t) => { const r = applyPricingTokens(t.replace(/\{\{(audit\.\w+)\}\}/g, (tout, cle) => AUDITS[cle] ?? tout)).replace(/\u202f/g, '\u00a0'); if (r.includes('{{')) throw new Error(`jeton inconnu : « ${r} »`); return r; };
export const resout = (v) => (typeof v === 'string' ? phrase(v) : Array.isArray(v) ? v.map(resout) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resout(x)])) : v);
