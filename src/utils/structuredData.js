import { contact, site, socials } from '../config/site.js'

export const absoluteUrl = (path = '/') => {
  if (/^https?:\/\//.test(path)) return path
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  return `${site.url}${clean}`
}

const organizationRef = () => ({ '@id': `${site.url}/#organization` })

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl('/apple-touch-icon.png'),
    slogan: site.tagline,
    description: site.description,
    email: contact.email,
    ...(contact.phone ? { telephone: contact.phone } : {}),
    founder: { '@type': 'Person', name: site.founder.name, jobTitle: site.founder.role },
    address: {
      '@type': 'PostalAddress',
      addressLocality: contact.city,
      addressRegion: contact.region,
      addressCountry: 'IN',
      ...(contact.address ? { streetAddress: contact.address } : {}),
    },
    areaServed: 'Worldwide',
    ...(socials.length ? { sameAs: socials.map((profile) => profile.url) } : {}),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: site.language,
    publisher: organizationRef(),
  }
}

export function serviceSchema(service, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    serviceType: service.title,
    url: absoluteUrl(path),
    areaServed: 'Worldwide',
    provider: organizationRef(),
  }
}

/**
 * A product as structured data: SoftwareApplication for software, Service
 * for a professional service (Web26). Only facts from the product's own
 * configuration are used — no ratings, reviews, prices or offers.
 */
export function productSchema(product, path) {
  const common = {
    '@context': 'https://schema.org',
    name: product.name,
    description: product.description,
    url: absoluteUrl(path),
    ...(product.ogImage ? { image: absoluteUrl(product.ogImage) } : {}),
  }
  if (product.kind === 'service') {
    return {
      ...common,
      '@type': 'Service',
      serviceType: product.category,
      slogan: product.tagline,
      areaServed: 'Worldwide',
      provider: organizationRef(),
    }
  }
  return {
    ...common,
    '@type': 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: product.category,
    featureList: product.features.join(', '),
    publisher: organizationRef(),
    creator: organizationRef(),
  }
}

/** The products page: every product, in order. */
export function productListSchema(items, pathFor) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${site.name} products`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(pathFor(item.slug)),
    })),
  }
}

export function articleSchema(article, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    url: absoluteUrl(path),
    author: { '@type': 'Organization', name: article.author },
    publisher: organizationRef(),
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.to),
    })),
  }
}
