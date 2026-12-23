/**
 * The product index: what the site shell needs to know about every product
 * (names, categories, colours and marks) for the header, mega menu, mobile
 * menu, footer and demo request form. It is small, because it loads on every
 * page. Everything a product page shows lives in products.js, which builds on
 * this index and loads only with the pages that need it.
 *
 * To add a product, add it here and add its content to products.js.
 *
 * Availability: use `status` (see `productStatuses`). Nothing is described as
 * launched unless its status says so; `request-demo` is the default.
 */
import { ensureContrast, readableOn } from '../utils/color.js'
import { productMarks } from '../assets/brands/productMarks.js'

export const productStatuses = {
  available: { label: 'Available' },
  beta: { label: 'Beta' },
  'coming-soon': { label: 'Coming soon' },
  'request-demo': { label: 'Demo on request' },
}

/** Filters on the products page. `all` is handled by the grid itself. */
export const productCategories = [
  { id: 'all', label: 'All Products' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'finance', label: 'Finance' },
  { id: 'retail', label: 'Retail' },
  { id: 'distribution', label: 'Distribution' },
  { id: 'property', label: 'Property' },
  { id: 'digital', label: 'Digital Solutions' },
]

const entries = [
  {
    slug: 'jewel26',
    name: 'Jewel26',
    letter: 'J',
    kind: 'software',
    status: 'request-demo',
    category: 'Jewellery Management System',
    shortCategory: 'Jewellery Management',
    filters: ['retail'],
    tagline: 'Brilliance in Every Transaction.',
    accent: '#C49A45',
    short: 'Stock, metal rates and billing for jewellers.',
  },
  {
    slug: 'core26',
    name: 'Core26',
    letter: 'C',
    kind: 'software',
    status: 'request-demo',
    category: 'Enterprise Resource Planning',
    shortCategory: 'Enterprise ERP',
    filters: ['enterprise'],
    tagline: 'Connect Every Business Operation.',
    accent: '#2563EB',
    short: 'Sales, production, inventory and accounts in one ERP.',
  },
  {
    slug: 'stay26',
    name: 'Stay26',
    letter: 'S',
    kind: 'software',
    status: 'request-demo',
    category: 'PG, Hostel & Co-Living Management',
    shortCategory: 'PG & Hostel Management',
    filters: ['property'],
    tagline: 'Smarter Stays. Simpler Management.',
    accent: '#0D9488',
    short: 'Rooms, beds, tenants and rent for PGs and hostels.',
  },
  {
    slug: 'books26',
    name: 'Books26',
    letter: 'B',
    kind: 'software',
    status: 'request-demo',
    category: 'Finance & Accounting',
    shortCategory: 'Finance & Accounting',
    filters: ['finance'],
    tagline: 'Financial Clarity. Business Confidence.',
    accent: '#059669',
    short: 'GST invoicing, reconciliation and financial reports.',
  },
  {
    slug: 'trade26',
    name: 'Trade26',
    letter: 'T',
    kind: 'software',
    status: 'request-demo',
    category: 'FMCG & Distribution Management',
    shortCategory: 'FMCG & Distribution',
    filters: ['distribution'],
    tagline: 'Powering Smarter Distribution.',
    accent: '#EA580C',
    short: 'Stock, schemes, orders and collections for FMCG.',
  },
  {
    slug: 'web26',
    name: 'Web26',
    letter: 'W',
    kind: 'service',
    status: 'request-demo',
    category: 'Professional Website Solutions',
    shortCategory: 'Professional Websites',
    filters: ['digital'],
    tagline: 'Your Vision. Beautifully Digital.',
    accent: '#7C3AED',
    short: 'Websites designed and built by the Tech26 team.',
  },
  {
    slug: 'pos26',
    name: 'POS26',
    letter: 'P',
    kind: 'software',
    status: 'request-demo',
    category: 'Retail & Point of Sale',
    shortCategory: 'Retail Point of Sale',
    filters: ['retail'],
    tagline: 'Every Sale. Made Simple.',
    accent: '#4F46E5',
    short: 'Fast billing, payments and stock for retail stores.',
  },
]

// The darkest and lightest surfaces each theme puts text on (see index.css).
const DARK_SURFACES = ['#08090D', '#11131A', '#181B25']
const LIGHT_SURFACES = ['#FFFFFF', '#F5F7FA', '#EAEEF4']

function summarise(product) {
  const service = product.kind === 'service'
  return {
    ...product,
    id: product.slug,
    wordmark: [product.name.replace(/26$/, ''), '26'],
    statusLabel:
      service && product.status === 'request-demo'
        ? 'Consultation on request'
        : productStatuses[product.status].label,
    demoLabel: service ? 'Request a consultation' : 'Request a demo',
    // The accent as given, the text colour to put on it, and the accent
    // adjusted until it reads as text on each theme's surfaces.
    theme: {
      accent: product.accent,
      onAccent: readableOn(product.accent),
      inkDark: ensureContrast(product.accent, DARK_SURFACES),
      inkLight: ensureContrast(product.accent, LIGHT_SURFACES),
    },
    logo: {
      mark: productMarks[product.slug] ? product.slug : null,
      files: {
        mark: `/brands/${product.slug}-mark.svg`,
        light: `/brands/${product.slug}-logo-light.svg`,
        dark: `/brands/${product.slug}-logo-dark.svg`,
      },
    },
  }
}

export const productIndex = entries.map(summarise)

export const getProductSummary = (slug) => productIndex.find((product) => product.slug === slug)

/** CSS variables that scope a product's colours (see `.product-scope` in index.css). */
export const productStyle = (product) => ({
  '--p-accent': product.theme.accent,
  '--p-on-accent': product.theme.onAccent,
  '--p-ink-dark': product.theme.inkDark,
  '--p-ink-light': product.theme.inkLight,
})
