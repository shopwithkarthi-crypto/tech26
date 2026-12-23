/**
 * Post-build SEO step.
 *
 * Vite produces a single-page app. This script writes a copy of index.html
 * for every public route with that route's <title>, description, canonical
 * URL, Open Graph/Twitter tags and JSON-LD already in the <head>, so crawlers
 * and link previews see correct metadata without running JavaScript. It also
 * generates sitemap.xml, robots.txt and a noindex 404.html.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

// Make VITE_* variables from .env files visible to the shared config modules.
const env = loadEnv(process.env.MODE || 'production', root, 'VITE_')
for (const [key, value] of Object.entries(env)) {
  if (process.env[key] === undefined) process.env[key] = value
}

const load = (file) => import(pathToFileURL(path.join(root, file)).href)
const { pageMeta } = await load('src/config/seo.js')
const { allRoutes } = await load('src/config/sitemap.js')
const { site } = await load('src/config/site.js')
const { absoluteUrl } = await load('src/utils/structuredData.js')

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

function renderHead(meta) {
  const url = absoluteUrl(meta.path)
  const image = absoluteUrl(meta.image || site.ogImage)
  // A page's own share image brings its own size and alt text, if known.
  const size = meta.image ? meta.imageSize : site.ogImageSize
  const alt = meta.image ? meta.imageAlt : site.ogImageAlt
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    meta.noindex ? null : `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:type" content="${meta.type || 'website'}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    size ? `<meta property="og:image:width" content="${size.width}" />` : null,
    size ? `<meta property="og:image:height" content="${size.height}" />` : null,
    alt ? `<meta property="og:image:alt" content="${escapeHtml(alt)}" />` : null,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    alt ? `<meta name="twitter:image:alt" content="${escapeHtml(alt)}" />` : null,
    meta.jsonLd
      ? `<script type="application/ld+json" data-seo-jsonld>${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`
      : null,
  ]
  return tags.filter(Boolean).join('\n    ')
}

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/

async function main() {
  const template = await readFile(path.join(dist, 'index.html'), 'utf8')
  if (!SEO_BLOCK.test(template)) {
    throw new Error('dist/index.html is missing the <!--seo:start--> … <!--seo:end--> markers.')
  }

  const routes = allRoutes()
  const seen = new Set()
  for (const meta of routes) {
    if (seen.has(meta.path)) throw new Error(`Duplicate route in sitemap: ${meta.path}`)
    seen.add(meta.path)
    const html = template.replace(SEO_BLOCK, renderHead(meta))
    const directory =
      meta.path === '/' ? dist : path.join(dist, ...meta.path.split('/').filter(Boolean))
    await mkdir(directory, { recursive: true })
    await writeFile(path.join(directory, 'index.html'), html)
  }

  await writeFile(
    path.join(dist, '404.html'),
    template.replace(SEO_BLOCK, renderHead(pageMeta.notFound)),
  )

  const today = new Date().toISOString().slice(0, 10)
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (meta) =>
        `  <url><loc>${escapeHtml(absoluteUrl(meta.path))}</loc><lastmod>${today}</lastmod><priority>${(meta.priority ?? 0.5).toFixed(1)}</priority></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap)

  const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${site.url}/sitemap.xml`, ''].join(
    '\n',
  )
  await writeFile(path.join(dist, 'robots.txt'), robots)

  console.log(`postbuild: wrote ${routes.length} route heads, 404.html, sitemap.xml and robots.txt`)
  if (site.url.includes('.example')) {
    console.warn(
      'postbuild: VITE_SITE_URL is not set — canonical URLs and the sitemap use a placeholder domain. Set it before deploying.',
    )
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
