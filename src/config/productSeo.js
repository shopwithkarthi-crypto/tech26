/**
 * Metadata for product pages. Kept apart from seo.js because it needs the
 * full product catalogue, which loads only with the product pages.
 */
import { paths } from '../routes/paths.js'
import { products } from '../data/products.js'
import { breadcrumbSchema, productSchema } from '../utils/structuredData.js'
import { title } from './seo.js'

/** The breadcrumb trail shown on a product page, also used for its schema. */
export const productBreadcrumbs = (product) => [
  { label: 'Home', to: paths.home },
  { label: 'Products', to: paths.products },
  { label: product.name, to: paths.product(product.slug) },
]

export function productMeta(product) {
  const path = paths.product(product.slug)
  return {
    path,
    title: title(product.seo.title),
    description: product.seo.description,
    ...(product.ogImage
      ? {
          image: product.ogImage,
          imageAlt: `${product.name} by Tech26: ${product.tagline}`,
          imageSize: { width: 1200, height: 630 },
        }
      : {}),
    jsonLd: [productSchema(product, path), breadcrumbSchema(productBreadcrumbs(product))],
    priority: 0.8,
  }
}

/** Metadata for every product page. */
export const productRoutes = () => products.map(productMeta)
