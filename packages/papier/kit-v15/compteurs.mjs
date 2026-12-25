const LISTE = [];
const copie = (v) => (v instanceof Map ? new Map(v) : v instanceof Set ? new Set(v) : Array.isArray(v) ? [...v] : v && typeof v === 'object' ? { ...v } : v);
const vide = (o, v) => { if (o instanceof Map) { o.clear(); for (const [k, x] of v) o.set(k, x); } else if (o instanceof Set) { o.clear(); for (const x of v) o.add(x); } else if (Array.isArray(o)) o.splice(0, o.length, ...v); else { for (const k of Object.keys(o)) delete o[k]; Object.assign(o, v); } };
export const garde = (lire, poser) => { LISTE.push(typeof lire === 'function' ? { lire, poser } : { lire: () => lire, poser: (v) => vide(lire, v) }); };
export const remettre = () => { for (const g of LISTE) if ('depart' in g) g.poser(copie(g.depart)); else g.depart = copie(g.lire()); };
