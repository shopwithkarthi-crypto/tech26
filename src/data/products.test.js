import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  benefitThemes,
  ecosystemIndustries,
  getProduct,
  productCategories,
  productIndex,
  productStatuses,
  products,
} from './products.js'
import { productMarks } from '../assets/brands/productMarks.js'
import { icons } from '../components/common/iconMap.js'
import { allRoutes } from '../config/sitemap.js'
import { productMeta } from '../config/productSeo.js'
import { contrastRatio } from '../utils/color.js'

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public')
const DARK = ['#08090D', '#11131A', '#181B25']
const LIGHT = ['#FFFFFF', '#F5F7FA', '#EAEEF4']

describe('product catalogue', () => {
  it('has the seven products, in order, with unique slugs, names and letters', () => {
    expect(products.map((product) => product.name)).toEqual([
      'Jewel26',
      'Core26',
      'Stay26',
      'Books26',
      'Trade26',
      'Web26',
      'POS26',
    ])
    expect(new Set(products.map((product) => product.slug)).size).toBe(products.length)
    expect(new Set(products.map((product) => product.letter)).size).toBe(products.length)
    products.forEach((product) => expect(product.name.startsWith(product.letter)).toBe(true))
  })

  it('has page content for every product in the index', () => {
    expect(products.map((product) => product.slug)).toEqual(
      productIndex.map((product) => product.slug),
    )
    products.forEach((product) => {
      expect(product.description, product.slug).toBeTruthy()
      expect(product.modules?.length, product.slug).toBeGreaterThan(0)
    })
  })

  it('gives every product the content its page needs', () => {
    products.forEach((product) => {
      expect(product.id).toBe(product.slug)
      expect(product.tagline).toMatch(/\.$/)
      expect(product.highlights).toHaveLength(3)
      expect(product.modules.length).toBeGreaterThanOrEqual(3)
      expect(product.features.length).toBeGreaterThanOrEqual(12)
      expect(product.challenges.length).toBeGreaterThanOrEqual(3)
      expect(product.workflow).toHaveLength(4)
      expect(product.industries.length).toBeGreaterThanOrEqual(4)
      expect(product.faqs.length).toBeGreaterThanOrEqual(4)
      expect(product.benefits.map((benefit) => benefit.id)).toEqual(benefitThemes.map((t) => t.id))
      product.benefits.forEach((benefit) => expect(benefit.text?.length).toBeGreaterThan(20))
      expect(product.previews.length).toBeGreaterThanOrEqual(4)
    })
  })

  it('uses the workflows from the brief', () => {
    const flow = (slug) =>
      getProduct(slug)
        .workflow.map((step) => step.title)
        .join(' > ')
    expect(flow('jewel26')).toBe('Purchase > Inventory > Billing > Reports')
    expect(flow('core26')).toBe('Procurement > Production > Quality > Dispatch')
    expect(flow('stay26')).toBe('Tenant onboarding > Room allocation > Rent management > Checkout')
    expect(flow('books26')).toBe('Transactions > Accounting > Reconciliation > Financial reports')
    expect(flow('trade26')).toBe('Procurement > Inventory > Distribution > Collections')
    expect(flow('web26')).toBe('Consultation > Design > Development > Launch')
    expect(flow('pos26')).toBe('Product selection > Billing > Payment > Receipt')
  })

  it('only uses known statuses, filters and icons', () => {
    const filterIds = new Set(productCategories.map((category) => category.id))
    products.forEach((product) => {
      expect(Object.keys(productStatuses)).toContain(product.status)
      product.filters.forEach((filter) => expect(filterIds.has(filter)).toBe(true))
      const iconNames = [
        ...product.modules.map((module) => module.icon),
        ...product.workflow.map((step) => step.icon),
        ...product.benefits.map((benefit) => benefit.icon),
      ]
      iconNames.forEach((name) => expect(icons, `${product.name}: ${name}`).toHaveProperty(name))
    })
    // Every filter except "all" finds at least one product.
    productCategories
      .filter((category) => category.id !== 'all')
      .forEach((category) =>
        expect(products.some((product) => product.filters.includes(category.id))).toBe(true),
      )
  })

  it('does not present a product as launched unless its status says so', () => {
    products
      .filter((product) => product.status !== 'available')
      .forEach((product) => {
        expect(product.statusLabel).not.toMatch(/available/i)
        expect(product.faqs[0]?.question ?? '').not.toBe('')
      })
    expect(getProduct('web26').demoLabel).toBe('Request a consultation')
    expect(getProduct('jewel26').demoLabel).toBe('Request a demo')
  })

  it('links industries on the products page to real products', () => {
    ecosystemIndustries.forEach((industry) =>
      industry.products.forEach((slug) => expect(getProduct(slug)).toBeDefined()),
    )
  })

  it('has a mark, logo files and a share image for every product', () => {
    products.forEach((product) => {
      expect(productMarks[product.logo.mark]).toBeDefined()
      Object.values(product.logo.files).forEach((file) =>
        expect(existsSync(path.join(publicDir, file)), file).toBe(true),
      )
      if (product.ogImage) {
        expect(existsSync(path.join(publicDir, product.ogImage)), product.ogImage).toBe(true)
      }
    })
  })
})

describe('product colours', () => {
  it('keeps the brand accents from the brief', () => {
    expect(Object.fromEntries(products.map((product) => [product.slug, product.accent]))).toEqual({
      jewel26: '#C49A45',
      core26: '#2563EB',
      stay26: '#0D9488',
      books26: '#059669',
      trade26: '#EA580C',
      web26: '#7C3AED',
      pos26: '#4F46E5',
    })
  })

  it('reads at 4.5:1 or more as text on both themes and as button text', () => {
    products.forEach(({ name, theme }) => {
      DARK.forEach((bg) =>
        expect(contrastRatio(theme.inkDark, bg), name).toBeGreaterThanOrEqual(4.5),
      )
      LIGHT.forEach((bg) =>
        expect(contrastRatio(theme.inkLight, bg), name).toBeGreaterThanOrEqual(4.5),
      )
      expect(contrastRatio(theme.onAccent, theme.accent), name).toBeGreaterThanOrEqual(4.5)
    })
  })
})

describe('product SEO', () => {
  it('adds a sitemap route with unique metadata for every product', () => {
    const routes = allRoutes()
    products.forEach((product) => {
      const meta = routes.find((route) => route.path === `/products/${product.slug}`)
      expect(meta).toBeDefined()
      expect(meta.title).toContain(product.name)
      expect(meta.description).toContain(product.name)
    })
    const titles = products.map((product) => productMeta(product).title)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('describes software as SoftwareApplication and Web26 as a Service, without ratings or offers', () => {
    products.forEach((product) => {
      const [schema, breadcrumbs] = productMeta(product).jsonLd
      expect(schema['@type']).toBe(product.kind === 'service' ? 'Service' : 'SoftwareApplication')
      expect(breadcrumbs['@type']).toBe('BreadcrumbList')
      const json = JSON.stringify(schema)
      expect(json).not.toMatch(/aggregateRating|review|offers|price/i)
    })
  })
})
