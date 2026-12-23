import { useEffect } from 'react'
import { site } from '@/config/site.js'
import { absoluteUrl } from '@/utils/structuredData.js'

const upsertMeta = (attribute, key, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!content) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

const upsertLink = (rel, href) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

/**
 * Page-level metadata: title, description, canonical URL, Open Graph,
 * Twitter card, robots and JSON-LD structured data. It updates the tags the
 * post-build step prerenders into each route's HTML, so nothing is duplicated.
 */
export default function Seo({
  title,
  description,
  path = '/',
  type = 'website',
  image,
  imageAlt,
  imageSize,
  noindex = false,
  jsonLd,
}) {
  const structuredData = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const url = absoluteUrl(path)
    const imageUrl = absoluteUrl(image || site.ogImage)

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('property', 'og:site_name', site.name)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', imageUrl)
    // A page's own share image brings its own size and alt text, if known.
    const size = image ? imageSize : site.ogImageSize
    const alt = image ? imageAlt : site.ogImageAlt
    upsertMeta('property', 'og:image:width', size ? String(size.width) : '')
    upsertMeta('property', 'og:image:height', size ? String(size.height) : '')
    upsertMeta('property', 'og:image:alt', alt)
    upsertMeta('name', 'twitter:image:alt', alt)
    upsertMeta('property', 'og:locale', site.locale)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertLink('canonical', url)

    let script = document.head.querySelector('script[data-seo-jsonld]')
    if (structuredData) {
      if (!script) {
        script = document.createElement('script')
        script.type = 'application/ld+json'
        script.setAttribute('data-seo-jsonld', '')
        document.head.appendChild(script)
      }
      script.textContent = structuredData
    } else {
      script?.remove()
    }
  }, [title, description, path, type, image, imageAlt, imageSize, noindex, structuredData])

  return null
}
