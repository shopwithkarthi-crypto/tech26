/**
 * Generates the product brand assets in public/:
 *
 *   brands/{slug}-mark.svg         the mark on its own
 *   brands/{slug}-logo-light.svg   mark and wordmark, for light backgrounds
 *   brands/{slug}-logo-dark.svg    mark and wordmark, for dark backgrounds
 *   og/{slug}.png                  1200 × 630 share card for the product page
 *   og/products.png                1200 × 630 share card for /products
 *
 * Shapes come from src/assets/brands/ and colours from src/data/products.js,
 * so the files match what the site draws. Text is converted to outlines, so
 * the SVGs look the same without the fonts installed. All backgrounds of the
 * SVGs are transparent.
 *
 * The output is committed. Run this again only after changing a product's
 * name, accent, mark, category or tagline. It needs three packages that are
 * not project dependencies (the site itself does not use them):
 *
 *   npm i --no-save opentype.js@1 @fontsource/sora@5 @resvg/resvg-js@2
 *   node scripts/brand-assets.mjs
 *
 * or install them in another folder and set BRAND_TOOLS to that folder.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { products } from '../src/data/products.js'
import {
  MARK_FOLD,
  MARK_RADIUS,
  MARK_SIZE,
  MARK_STROKE,
  productMarks,
} from '../src/assets/brands/productMarks.js'
import {
  LOGO_BLUE,
  LOGO_COLORS,
  LOGO_HEIGHT,
  LOGO_INK,
  LOGO_VIOLET,
  LOGO_WIDTH,
} from '../src/assets/brands/tech26Logo.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const toolsDir = process.env.BRAND_TOOLS ? path.resolve(process.env.BRAND_TOOLS) : root
const require = createRequire(path.join(toolsDir, 'package.json'))

function tool(name) {
  try {
    return require(name)
  } catch {
    console.error(
      `brand-assets: "${name}" is not installed. Run\n\n` +
        '  npm i --no-save opentype.js@1 @fontsource/sora@5 @resvg/resvg-js@2\n\n' +
        'or set BRAND_TOOLS to a folder where these are installed.',
    )
    process.exit(1)
  }
}

const opentype = tool('opentype.js')
const { Resvg } = tool('@resvg/resvg-js')
const soraDir = path.join(path.dirname(require.resolve('@fontsource/sora/index.css')), 'files')
const font = (weight) => {
  const file = readFileSync(path.join(soraDir, `sora-latin-${weight}-normal.woff`))
  return opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength))
}
const sora = { regular: font(400), semibold: font(600) }

// Theme colours from index.css.
const INK = { light: '#0F172A', dark: '#F8FAFC' }
const BG = '#08090D'
const MUTED = '#94A3B8'
const WHITE = '#FFFFFF'

const n = (value) => +value.toFixed(2)
const xml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

/** A line of text as one outlined path, with its advance width. */
function text(value, { x = 0, y = 0, size, face = sora.semibold, tracking = 0 }) {
  const options = { kerning: true, letterSpacing: tracking }
  const glyphs = face.getPath(value, x, y, size, options)
  const width = face.getAdvanceWidth(value, size, options) - tracking * size
  return { d: glyphs.toPathData(2), width }
}

const capHeight = (face, size) => (face.tables.os2.sCapHeight / face.unitsPerEm) * size

function markShapes(product) {
  const shapes = productMarks[product.logo.mark]
  const glyph = shapes
    ? `<g fill="none" stroke="${WHITE}" stroke-width="${MARK_STROKE}" stroke-linecap="round" stroke-linejoin="round">${shapes
        .map(({ type, fill, ...attributes }) => {
          const attrs = Object.entries(attributes)
            .map(([key, value]) => `${key}="${value}"`)
            .join(' ')
          return `<${type} ${attrs}${fill ? ` fill="${WHITE}" stroke="none"` : ''}/>`
        })
        .join('')}</g>`
    : `<path fill="${WHITE}" d="${
        text(product.letter, { x: 0, y: 0, size: 22 }).d
      }" transform="translate(${n(24 - text(product.letter, { size: 22 }).width / 2)} 31.5)"/>`
  return (
    `<rect width="${MARK_SIZE}" height="${MARK_SIZE}" rx="${MARK_RADIUS}" fill="${product.theme.accent}"/>` +
    `<path d="${MARK_FOLD}" fill="${WHITE}" fill-opacity="0.2"/>` +
    glyph
  )
}

/** Mark plus wordmark at a given mark height; "26" in the theme's accent ink. */
function lockup(product, { theme, markSize, x = 0, y = 0 }) {
  const size = markSize * 0.585
  const gap = markSize * 0.27
  const tracking = -0.035
  const baseline = y + markSize / 2 + capHeight(sora.semibold, size) / 2
  const [name, suffix] = product.wordmark
  const first = text(name, { x: x + markSize + gap, y: baseline, size, tracking })
  const second = text(suffix, {
    x: x + markSize + gap + first.width + tracking * size,
    y: baseline,
    size,
    tracking,
  })
  const ink = theme === 'light' ? product.theme.inkLight : product.theme.inkDark
  const scale = markSize / MARK_SIZE
  return {
    width: markSize + gap + first.width + tracking * size + second.width,
    svg:
      `<g transform="translate(${n(x)} ${n(y)}) scale(${n(scale)})">${markShapes(product)}</g>` +
      `<path fill="${INK[theme]}" d="${first.d}"/>` +
      `<path fill="${ink}" d="${second.d}"/>`,
  }
}

const svgFile = (width, height, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(width)} ${height}" width="${n(width)}" height="${height}" role="img" aria-label="${xml(title)}"><title>${xml(title)}</title>${body}</svg>\n`

/** Greedy word wrap, measured in the given face and size. */
function wrap(value, { size, face, tracking, maxWidth }) {
  const lines = []
  for (const word of value.split(' ')) {
    const line = lines.length ? `${lines.at(-1)} ${word}` : word
    if (lines.length && text(line, { size, face, tracking }).width <= maxWidth)
      lines[lines.length - 1] = line
    else lines.push(word)
  }
  return lines
}

function tech26Logo({ x, y, height }) {
  const scale = height / LOGO_HEIGHT
  const colors = LOGO_COLORS.dark
  return {
    width: LOGO_WIDTH * scale,
    svg:
      `<g transform="translate(${n(x)} ${n(y)}) scale(${scale.toFixed(5)})">` +
      `<path fill="${colors.blue}" fill-rule="evenodd" d="${LOGO_BLUE}"/>` +
      `<path fill="${colors.violet}" d="${LOGO_VIOLET}"/>` +
      `<path fill="${colors.ink}" fill-rule="evenodd" d="${LOGO_INK}"/></g>`,
  }
}

const W = 1200
const H = 630
const PAD = 80

/** The shared frame of a share card: background, glow, grid and footer. */
function card({ accent, letter, body, label }) {
  const grid = []
  for (let x = 60; x < W; x += 60) grid.push(`M${x} 0V${H}`)
  for (let y = 60; y < H; y += 60) grid.push(`M0 ${y}H${W}`)
  const backdrop = letter ? text(letter, { size: 820, face: sora.semibold }) : null
  const footerY = H - PAD
  const logo = tech26Logo({ x: PAD, y: footerY - 30, height: 30 })
  const strap = text('Everything Technology.', { size: 22, face: sora.regular })
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    '<defs>' +
    `<radialGradient id="glow" cx="0.86" cy="0.12" r="0.75"><stop offset="0" stop-color="${accent}" stop-opacity="0.34"/><stop offset="0.55" stop-color="${accent}" stop-opacity="0.08"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>` +
    '<radialGradient id="fade" cx="0.15" cy="0.1" r="0.9"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
    `<mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>` +
    '</defs>' +
    `<rect width="${W}" height="${H}" fill="${BG}"/>` +
    `<path d="${grid.join('')}" stroke="${MUTED}" stroke-opacity="0.08" mask="url(#gridMask)"/>` +
    `<rect width="${W}" height="${H}" fill="url(#glow)"/>` +
    (backdrop
      ? `<path d="${backdrop.d}" transform="translate(${n(W - backdrop.width * 0.86)} 600)" fill="none" stroke="${MUTED}" stroke-opacity="0.2" stroke-width="1.5"/>`
      : '') +
    body +
    `<path d="M${PAD} ${footerY - 62}H${W - PAD}" stroke="${MUTED}" stroke-opacity="0.18"/>` +
    logo.svg +
    `<path fill="${MUTED}" d="${text('Everything Technology.', { x: W - PAD - strap.width, y: footerY - 6, size: 22, face: sora.regular }).d}"/>` +
    `<title>${xml(label)}</title></svg>`
  )
}

function productCard(product) {
  const head = lockup(product, { theme: 'dark', markSize: 64, x: PAD, y: PAD })
  const size = 70
  const tracking = -0.04
  const lines = wrap(product.tagline, { size, face: sora.semibold, tracking, maxWidth: 800 })
  const lead = size * 1.04
  const top = 300 - ((lines.length - 1) * lead) / 2
  const tagline = lines
    .map(
      (line, index) =>
        `<path fill="${INK.dark}" d="${text(line, { x: PAD - 3, y: top + index * lead, size, face: sora.semibold, tracking }).d}"/>`,
    )
    .join('')
  const category = text(product.category, {
    x: PAD,
    y: top + (lines.length - 1) * lead + 62,
    size: 28,
    face: sora.regular,
  })
  return card({
    accent: product.theme.accent,
    letter: product.letter,
    label: `${product.name}, ${product.category}, by Tech26`,
    body: head.svg + tagline + `<path fill="${product.theme.inkDark}" d="${category.d}"/>`,
  })
}

function productsCard() {
  const size = 64
  const tracking = -0.04
  const title = ['One Technology Brand.', 'Solutions for Every Business.']
  const lead = size * 1.06
  const heading = title
    .map(
      (line, index) =>
        `<path fill="${INK.dark}" d="${text(line, { x: PAD - 3, y: 268 + index * lead, size, face: sora.semibold, tracking }).d}"/>`,
    )
    .join('')
  const markSize = 62
  const gap = 18
  const marks = products
    .map(
      (product, index) =>
        `<g transform="translate(${PAD + index * (markSize + gap)} ${PAD}) scale(${n(markSize / MARK_SIZE)})">${markShapes(product)}</g>`,
    )
    .join('')
  const names = text(products.map((product) => product.name).join('   '), {
    x: PAD,
    y: 268 + lead + 66,
    size: 26,
    face: sora.regular,
  })
  return card({
    accent: '#2563EB',
    label: 'Tech26 products',
    body: marks + heading + `<path fill="${MUTED}" d="${names.d}"/>`,
  })
}

const png = (svg) =>
  new Resvg(svg, { fitTo: { mode: 'width', value: W }, font: { loadSystemFonts: false } })
    .render()
    .asPng()

const brandsDir = path.join(root, 'public', 'brands')
const ogDir = path.join(root, 'public', 'og')
mkdirSync(brandsDir, { recursive: true })
mkdirSync(ogDir, { recursive: true })

for (const product of products) {
  const file = (name) => path.join(brandsDir, `${product.slug}-${name}.svg`)
  writeFileSync(file('mark'), svgFile(MARK_SIZE, MARK_SIZE, product.name, markShapes(product)))
  for (const theme of ['light', 'dark']) {
    const { width, svg } = lockup(product, { theme, markSize: MARK_SIZE })
    writeFileSync(
      file(`logo-${theme}`),
      svgFile(Math.ceil(width) + 1, MARK_SIZE, product.name, svg),
    )
  }
  writeFileSync(path.join(ogDir, `${product.slug}.png`), png(productCard(product)))
}
writeFileSync(path.join(ogDir, 'products.png'), png(productsCard()))

console.log(
  `brand-assets: wrote ${products.length * 3} SVGs to public/brands and ${products.length + 1} share cards to public/og`,
)
