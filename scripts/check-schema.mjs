/**
 * check-schema.mjs
 * Gate JSON-LD schema.org : anti-doublon singleton + assertions de presence cles
 * + ce que declare une page qui vend (lib/jsonld.mjs, regle partagee avec check-jsonld.mjs),
 * sur toutes les pages, campagnes hors index comprises.
 * Usage : node scripts/check-schema.mjs [--dist <dossier>]
 * Exit 0 = OK, 1 = violation, 2 = dist/client absent.
 * Epreuve : scripts/tests/check-jsonld.test.mjs
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { DIST } from './lib/dist-scan.mjs'
import { sellingFaults, topLevel, typesOf } from './lib/jsonld.mjs'

const LINE = '═'.repeat(68)
const SEP  = '─'.repeat(68)

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function relPath (file) {
  return relative(DIST, file).split(sep).join('/')
}

function walk (dir, predicate) {
  const out = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full, predicate))
    else if (predicate(full)) out.push(full)
  }
  return out
}

// ---------------------------------------------------------------------------
// JSON-LD extraction : gere les 3 formes (objet, tableau, @graph)
// Ne descend PAS dans les proprietes imbriquees (publisher, author, mainEntity, offers) : seuls les
// @type de top-level sont comptes. Les schemas references via @id ne sont pas des doublons.
// ---------------------------------------------------------------------------

const LD_RE = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g

function extractBlocks (html) {
  return [...html.matchAll(LD_RE)].flatMap(([, json]) => {
    try {
      return topLevel(JSON.parse(json))
    } catch (_) {
      return []
    }
  })
}

// ---------------------------------------------------------------------------
// Types singleton par page (max 1 occurrence autorisee)
// ---------------------------------------------------------------------------

const SINGLETONS = new Set([
  'Organization',
  'WebSite',
  'FAQPage',
  'BreadcrumbList',
  'CollectionPage',
  'WebPage',
  'ContactPage',
  'AboutPage',
  'Service',
])

function checkDoublons (types, filePath) {
  const counts = {}
  for (const t of types) {
    counts[t] = (counts[t] ?? 0) + 1
  }
  const violations = []
  for (const [type, count] of Object.entries(counts)) {
    if (SINGLETONS.has(type) && count >= 2) {
      violations.push({ type, count })
    }
  }
  return violations
}

// ---------------------------------------------------------------------------
// Assertions de presence par page cle
// Cle = chemin relatif depuis dist/client (sans index.html)
// ---------------------------------------------------------------------------

const ASSERTIONS = [
  {
    key: '',
    label: 'index (racine)',
    required: ['Organization', 'WebSite', 'FAQPage'],
  },
  {
    key: 'expertise-claude',
    label: 'expertise-claude',
    required: ['FAQPage', 'BreadcrumbList'],
  },
  {
    key: 'realisations',
    label: 'realisations',
    required: ['CollectionPage', 'BreadcrumbList'],
  },
  {
    key: 'offres/growth-system-ia',
    label: 'offres/growth-system-ia',
    required: ['Service', 'BreadcrumbList'],
  },
  {
    key: 'offres/audit-maturite-ia',
    label: 'offres/audit-maturite-ia',
    required: ['Service'],
  },
  {
    key: 'acquerir',
    label: 'acquerir',
    required: ['Service', 'BreadcrumbList'],
  },
  {
    key: 'piloter',
    label: 'piloter',
    required: ['Service', 'BreadcrumbList'],
  },
  {
    key: 'operer',
    label: 'operer',
    required: ['Service', 'BreadcrumbList'],
  },
  {
    key: 'secteurs/e-commerce',
    label: 'secteurs/e-commerce',
    required: ['Service', 'BreadcrumbList', 'FAQPage'],
  },
  {
    key: 'cgv',
    label: 'cgv',
    required: ['WebPage'],
  },
  {
    key: 'mentions-legales',
    label: 'mentions-legales',
    required: ['WebPage'],
  },
  {
    key: 'politique-confidentialite',
    label: 'politique-confidentialite',
    required: ['WebPage'],
  },
  {
    key: 'sources-methodologie',
    label: 'sources-methodologie',
    required: ['WebPage'],
  },
  {
    key: 'ressources/blog',
    label: 'ressources/blog',
    required: ['CollectionPage'],
  },
  {
    key: 'ressources/outils',
    label: 'ressources/outils',
    required: ['CollectionPage'],
  },
  {
    key: 'agence/methode',
    label: 'agence/methode',
    required: ['HowTo'],
  },
  {
    key: 'agence/about',
    label: 'agence/about',
    required: ['AboutPage'],
  },
]

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

if (!existsSync(DIST)) {
  console.error('dist/client absent. Lancer le build avant ce check.')
  process.exit(2)
}

const htmlFiles = walk(DIST, f => f.endsWith('index.html'))

console.log(LINE)
console.log(`check:schema  --  ${htmlFiles.length} pages index.html trouvees`)
console.log(LINE)

let doublon_violations = 0
let assertion_violations = 0
let assertion_warnings = 0

// --- Passe 1 : anti-doublon sur toutes les pages ---

const pageTypesMap = new Map() // key -> types[]
const selling_faults = [] // passe 3

for (const file of htmlFiles) {
  const rel = relPath(file)
  // cle = chemin sans /index.html
  const key = rel === 'index.html' ? '' : rel.replace(/\/index\.html$/, '')
  const html = readFileSync(file, 'utf8')
  const blocks = extractBlocks(html)
  const types = blocks.flatMap(typesOf)
  pageTypesMap.set(key, types)
  selling_faults.push(...sellingFaults({ pathname: `/${key}`, html, blocks }).map(f => ({ key, ...f })))

  const violations = checkDoublons(types, file)
  if (violations.length > 0) {
    for (const v of violations) {
      console.error(`✗ DOUBLON SINGLETON  ${rel}  type=${v.type}  count=${v.count}`)
      doublon_violations++
    }
  }
}

if (doublon_violations === 0) {
  console.log(`✓ anti-doublon OK -- 0 doublon singleton sur ${htmlFiles.length} pages`)
} else {
  console.log(`✗ ${doublon_violations} doublon(s) singleton detecte(s)`)
}

console.log(SEP)

// --- Passe 2 : assertions de presence ---

for (const assertion of ASSERTIONS) {
  const types = pageTypesMap.get(assertion.key)

  if (!types) {
    console.warn(`⚠ page absente du dist (warning) : ${assertion.label}`)
    assertion_warnings++
    continue
  }

  const typeSet = new Set(types)
  const missing = assertion.required.filter(t => !typeSet.has(t))

  if (missing.length > 0) {
    console.error(`✗ SCHEMA MANQUANT  ${assertion.label}  types absents : ${missing.join(', ')}`)
    assertion_violations++
  } else {
    console.log(`✓ ${assertion.label}  [${assertion.required.join(', ')}]`)
  }
}

// --- Passe 3 : une page qui vend (métier, ville) porte sa prestation ou la fiche du siège, jamais un Article ;
//     un service du catalogue s'ouvre sur la page ; un nom de service n'est pas un mot-clé ---

let vente_pages_checked = 0

for (const [key, types] of pageTypesMap) {
  // Cible : pages sous secteurs/ et implantations/, mais pas leurs index
  if (!/^(?:secteurs|implantations)\//.test(key)) continue

  vente_pages_checked++
  const required = [key === 'implantations/bordeaux' ? 'ProfessionalService' : 'Service', 'WebPage', 'BreadcrumbList']
  const missing = required.filter(t => !types.includes(t))

  if (missing.length > 0) {
    console.error(`✗ PATTERN VENTE  ${key}  manque: ${missing.join(', ')}`)
    assertion_violations++
  } else {
    console.log(`✓ pattern vente  ${key}  [${required.join(', ')}]`)
  }
}

if (vente_pages_checked > 0) {
  console.log(`   (${vente_pages_checked} page(s) secteurs et implantations verifiees)`)
}

for (const { key, rule, msg } of selling_faults) {
  console.error(`✗ VENTE (${rule})  ${key}  ${msg}`)
  assertion_violations++
}

console.log(LINE)

// --- Bilan ---

const total_violations = doublon_violations + assertion_violations

if (total_violations > 0) {
  console.error(`\n✗ schema lock ECHEC : ${total_violations} violation(s), ${assertion_warnings} avertissement(s)`)
  process.exit(1)
}

const assertion_count = ASSERTIONS.length - assertion_warnings
console.log(
  `\n✓ schema lock OK : ${htmlFiles.length} pages analysees, 0 doublon, ${assertion_count} assertions cles vertes`
)
process.exit(0)
