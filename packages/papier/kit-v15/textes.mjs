const S = 'https://waimia.com', N = '&nbsp;';
export const AUDIT = `${S}/contact?offer=audit-ia-pme&intent=audit`, APPEL = 'https://cal.com/simon-beros-eg1hc4/15min';
export const TECHNIQUES = new Set(['id', 'ancres', 'fond', 'forme', 'scene', 'metier', 'slug', 'img', 'teinte', 'source', 'auto']);
export const estAdresse = (t) => /^(?:(?:\/(?!\/)|#|https?:)\S*|AUDIT|APPEL)$/.test(t);
export const adresse = (t) => (t === 'AUDIT' ? AUDIT : t === 'APPEL' ? APPEL : t.startsWith('/') ? S + t : t);
const UNITES = 'h|min|minutes?|heures?|secondes?|semaines?|jours?|mois|ans?|mots|px|ms|s|Mo|Ko|Go|km|k€|millions?|milliards?|e-mails?|jetons|personnes|salariés|crédits|articles|pages|étapes|questions';
const soude = (t) => t.split(/(\]\([^)\s]+\)|https?:\S+)/).map((x, i) => (i % 2 ? x : x.replace(/(?<![\wÀ-ÿ/.-])([A-Za-zÀ-ÿ]{1,9})-([A-Za-zÀ-ÿ]{2,10})(?![\wÀ-ÿ/-])/g, (m) => (m.length <= 12 ? m.replace('-', '\u2011') : m)).replace(/(\p{L})-t-(ils?|elles?|on)(?![\p{L}-])/gu, '$1\u2011t\u2011$2'))).join('');
export const typo = (t) => soude(t)
  .replace(/'/g, '’').replace(/\.\.\./g, '…')
  .replace(/ ([:;?!»])/g, `${N}$1`).replace(/« /g, `«${N}`)
  .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${N}`)
  .replace(/(\d) (?=[€%$])/g, `$1${N}`).replace(new RegExp(`(\\d) (?=(?:${UNITES})(?![\\wÀ-ÿ’]))`, 'g'), `$1${N}`)
  .replace(/(\dh|\d&nbsp;h) (?=\d)/g, `$1${N}`).replace(/([€$]) (?=HT\b)/g, `$1${N}`).replace(/(?<![\wÀ-ÿ])([A-Za-zÀ-ÿ]{2,6}) par (\1)(?![\wÀ-ÿ])/gi, `$1${N}par${N}$2`);
export const balises = (t) => t
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, a, u) => `<a href="${adresse(u)}">${a}</a>`)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>');
export const rendre = (t) => (estAdresse(t) ? adresse(t) : balises(typo(t)));
const passe = (o) => (typeof o === 'string' ? rendre(o) : Array.isArray(o) ? o.map(passe) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, TECHNIQUES.has(k) ? v : passe(v)])) : o);
export const lire = async (modele) => (typeof modele === 'object' ? modele : (await import(new URL(`../textes/${modele}.mjs`, import.meta.url).href)).default);
export const textes = async (modele) => { const d = await lire(modele); return { page: { ...d.page }, ...Object.fromEntries(d.sections.map((s) => [s.id, passe(s)])) }; };
const MOIS = 'janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre';
export const echappe = (s) => s.replace(/&(?!(?:nbsp|amp|lt|gt|#\d+);)/g, '&amp;').replace(/</g, '&lt;');
const lies = (s) => s.replace(new RegExp(`(\\d|1er) (?=(?:${MOIS})\\b)`, 'g'), `$1${N}`).replace(/ à (gauche|droite)\b/g, ` à${N}$1`).replace(/(\b(?:[Aa]rticle|[Aa]nnexe|[Cc]hapitre|[Pp]aragraphe|[Aa]linéa|[Pp]oint)s?|\b(?:EN|ISO|IEC)|\b[Nn]°|\(UE\)) (?=\d|[IVX]+\b|[a-z](?:[),;.:&]|$))/g, `$1${N}`).replace(/\b(Microsoft|Power|SQL|AI|Data|article|annexe|chapitre|Opus|Sonnet|Haiku|GPT|niveau|étape) (365|Apps|Server|Act|\d[\d.]*|[IVX]+)\b/g, `$1${N}$2`);
const coupe = (h) => h.replace(/<[^>]+>|[^<]+/g, (m) => (m[0] === '<' ? m : m.replace(/[^\s<>&;]{23,}/g, (x) => x.replace(/([/._=?])(?=[\wÀ-ÿ])/g, '$1<wbr>'))));
export const riche = (t, adr = true) => { if (t === undefined || t === null || t === '') return ''; if (typeof t !== 'string') return Array.isArray(t) ? t.map((y) => riche(y, adr)) : riche(String(t), adr); if (adr && estAdresse(t)) return adresse(t); const codes = [], x = echappe(t).replace(/`([^`]+)`/g, (_, c) => `\u0001${codes.push(c) - 1}\u0001`); return coupe(lies(adr ? rendre(x) : balises(typo(x)))).replace(/\u0001(\d+)\u0001/g, (_, i) => `<code>${coupe(codes[i])}</code>`); };
// « parle-t-il » d'un seul tenant : le trait spécial devient au montage un mot qui ne se coupe pas
export const verbe = (t) => t.replace(/<[^>]*>|\p{L}+-(?:t-)?(?:il|elle|on|ils|elles|vous|nous|je|tu|ce)(?![\p{L}-])/gu, (x) => (x[0] === '<' ? x : x.replace(/-/g, '\u2011')));
export const nu = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|`/g, '').replace(/&nbsp;/g, ' ');
