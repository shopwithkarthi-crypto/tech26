/**
 * Every indexable route, for sitemap.xml and the prerendered heads that
 * scripts/postbuild.mjs writes. Not imported by the site itself.
 */
import { pageMeta, serviceMeta, caseStudyMeta, articleMeta } from './seo.js'
import { productRoutes } from './productSeo.js'
import { services } from '../data/services.js'
import { caseStudies } from '../data/caseStudies.js'
import { articles } from '../data/articles.js'

/** Every indexable route, used for sitemap.xml and prerendered heads. */
export function allRoutes() {
  const staticRoutes = Object.entries(pageMeta)
    .filter(([key]) => key !== 'notFound')
    .map(([, meta]) => meta)
  return [
    ...staticRoutes,
    ...productRoutes(),
    ...services.map(serviceMeta),
    ...caseStudies.map(caseStudyMeta),
    ...articles.map(articleMeta),
  ]
}
