/** Every route in one place so links never drift from the router. */
export const paths = {
  home: '/',
  about: '/about',
  services: '/services',
  service: (slug) => `/services/${slug}`,
  products: '/products',
  industries: '/industries',
  industry: (slug) => `/industries#${slug}`,
  portfolio: '/portfolio',
  caseStudy: (slug) => `/portfolio/${slug}`,
  technologies: '/technologies',
  careers: '/careers',
  insights: '/insights',
  article: (slug) => `/insights/${slug}`,
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
}
