import { contact, site, socials } from '../config/site.js'

export const absoluteUrl = (path = '/') => {
  if (/^https?:\/\//.test(path)) return path
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  return `${site.url}${clean}`
}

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
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
      ...(contact.address ? { streetAddress: contact.address } : {}),
    },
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
    publisher: { '@id': `${site.url}/#organization` },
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
    provider: { '@id': `${site.url}/#organization` },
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
    publisher: { '@id': `${site.url}/#organization` },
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
