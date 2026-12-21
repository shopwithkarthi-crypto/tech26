import { describe, expect, it } from 'vitest'
import { alphabet, brandLetters } from './alphabet.js'
import { bentoOrder, services } from './services.js'
import { industries } from './industries.js'
import { caseStudies } from './caseStudies.js'
import { articleCategories, articles } from './articles.js'
import { products } from './products.js'
import { clients } from './clients.js'
import { allTechnologies } from './technologies.js'
import { allRoutes } from '../config/seo.js'

const serviceSlugs = new Set(services.map((service) => service.slug))

describe('content integrity', () => {
  it('maps every letter from A to Z exactly once, in order', () => {
    expect(alphabet.map((item) => item.letter).join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    brandLetters.forEach((letter) =>
      expect(alphabet.some((item) => item.letter === letter)).toBe(true),
    )
  })

  it('links every alphabet letter to an existing service', () => {
    alphabet.forEach((item) => expect(serviceSlugs.has(item.service)).toBe(true))
  })

  it('has twelve services with unique slugs and letters, all placed in the bento grid', () => {
    expect(services).toHaveLength(12)
    expect(serviceSlugs.size).toBe(12)
    expect(new Set(services.map((service) => service.letter)).size).toBe(12)
    expect([...bentoOrder].sort()).toEqual([...serviceSlugs].sort())
  })

  it('references only known services from industries and products', () => {
    industries.forEach((industry) =>
      industry.services.forEach((slug) => expect(serviceSlugs.has(slug)).toBe(true)),
    )
    products.forEach((product) => expect(serviceSlugs.has(product.service)).toBe(true))
  })

  it('uses only technologies from the published stack', () => {
    const known = new Set(allTechnologies)
    services.forEach((service) => service.stack.forEach((tech) => expect(known).toContain(tech)))
    caseStudies.forEach((study) => study.stack.forEach((tech) => expect(known).toContain(tech)))
  })

  it('labels every case study as a demo until real client work is added', () => {
    caseStudies.forEach((study) => expect(study.isDemo).toBe(true))
  })

  it('names each client once, with an industry and a location', () => {
    expect(new Set(clients.map((client) => client.name)).size).toBe(clients.length)
    clients.forEach((client) => {
      expect(client.name.trim()).not.toBe('')
      expect(client.industry.trim()).not.toBe('')
      expect(client.location.trim()).not.toBe('')
    })
  })

  it('assigns every article to a known category', () => {
    const categories = new Set(articleCategories.map((category) => category.id))
    articles.forEach((article) => expect(categories.has(article.category)).toBe(true))
  })

  it('produces unique, absolute sitemap paths with titles and descriptions', () => {
    const routes = allRoutes()
    const routePaths = routes.map((route) => route.path)
    expect(new Set(routePaths).size).toBe(routePaths.length)
    routes.forEach((route) => {
      expect(route.path.startsWith('/')).toBe(true)
      expect(route.title.length).toBeGreaterThan(10)
      expect(route.description.length).toBeGreaterThan(40)
      expect(route.description.length).toBeLessThanOrEqual(170)
    })
  })
})
