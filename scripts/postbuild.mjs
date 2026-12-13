// Writes dist/fr/index.html with French metadata, plus sitemap.xml, so /fr/ is a
// real static page that search engines and link previews read in French.
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const SITE = process.env.SITE_URL ?? 'https://mohamed-amir-ammar.onrender.com'
const dist = 'dist'
const en = await readFile(`${dist}/index.html`, 'utf8')

const pairs = [
  ['<html lang="en">', '<html lang="fr">'],
  [
    '<title>Mohamed Amir Ammar | AI Engineer and Software Engineer</title>',
    '<title>Mohamed Amir Ammar | Ingénieur IA et ingénieur logiciel</title>',
  ],
  [
    'content="Software engineer in Sousse, Tunisia. I build business software in TypeScript and open-source LLM agents in Python: LangGraph, hybrid RAG on pgvector, MCP tools and evaluations in CI."',
    'content="Ingénieur logiciel à Sousse, en Tunisie. Je développe des logiciels métier en TypeScript et des agents LLM open source en Python : LangGraph, RAG hybride sur pgvector, outils MCP et évaluations en CI."',
  ],
  [
    'content="Mohamed Amir Ammar | AI Engineer and Software Engineer"',
    'content="Mohamed Amir Ammar | Ingénieur IA et ingénieur logiciel"',
  ],
  [
    'content="Business software in TypeScript and open-source LLM agents in Python, with evaluations in CI."',
    'content="Logiciels métier en TypeScript et agents LLM open source en Python, avec évaluations en CI."',
  ],
  [`<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${SITE}/fr/" />`],
  [`<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${SITE}/fr/" />`],
  [`${SITE}/og-en.png`, `${SITE}/og-fr.png`],
  ['<meta property="og:locale" content="en_US" />', '<meta property="og:locale" content="fr_FR" />'],
  ['<meta property="og:locale:alternate" content="fr_FR" />', '<meta property="og:locale:alternate" content="en_US" />'],
  [
    '<noscript>Mohamed Amir Ammar, AI Engineer and Software Engineer.',
    '<noscript>Mohamed Amir Ammar, ingénieur IA et ingénieur logiciel.',
  ],
]

let fr = en
for (const [a, b] of pairs) {
  if (!fr.includes(a)) throw new Error(`postbuild: marker not found: ${a.slice(0, 60)}`)
  fr = fr.replace(a, b)
}

await mkdir(`${dist}/fr`, { recursive: true })
await writeFile(`${dist}/fr/index.html`, fr)

const today = new Date().toISOString().slice(0, 10)
const url = (loc) => `  <url>
    <loc>${SITE}${loc}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${SITE}/fr/"/>
  </url>`
await writeFile(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${url('/')}
${url('/fr/')}
</urlset>
`,
)
console.log('postbuild: wrote dist/fr/index.html and dist/sitemap.xml')
