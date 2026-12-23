import { contact, whatsappLink } from '@/config/site.js'
import { productIndex } from '@/data/productIndex.js'
import { services } from '@/data/services.js'

/**
 * What the visitor was looking at when they chose to get in touch. Service and
 * product pages link here as `/contact?service=slug` or `/contact?product=slug`.
 */
export function topicFrom(searchParams) {
  const find = (items, key) => items.find((item) => item.slug === searchParams.get(key))
  return find(services, 'service')?.title ?? find(productIndex, 'product')?.name ?? ''
}

/** Email and WhatsApp links that already say what the message is about. */
export function contactLinks(topic = '') {
  const subject = topic ? `Project inquiry: ${topic}` : 'Project inquiry'
  return {
    email: `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`,
    whatsapp: whatsappLink(topic ? `Hi Tech26, I would like to discuss ${topic}.` : undefined),
  }
}
