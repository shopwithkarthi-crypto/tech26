/**
 * Central brand and contact configuration.
 *
 * Values come from environment variables (see `.env.example`) so they can be
 * changed per deployment without touching components. This module is plain
 * JavaScript with no browser-only APIs: the post-build script imports it in
 * Node to generate per-route meta tags and the sitemap.
 */
const env = import.meta.env ?? globalThis.process?.env ?? {}

const read = (key, fallback = '') => {
  const value = env[key]
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
}

export const site = {
  name: 'Tech26',
  legalName: read('VITE_LEGAL_NAME', 'Tech26'),
  tagline: 'Everything Technology.',
  shortDescription:
    'Software, applications, AI, cloud and complete digital solutions — engineered for the future.',
  description:
    'Tech26 is a technology company based in Bengaluru, India, building software products, web and mobile applications, AI automation and cloud solutions for businesses worldwide. From A to Z — everything technology.',
  positioning: 'Based in Bengaluru. Serving Globally.',
  url: read('VITE_SITE_URL', 'https://tech26-two.vercel.app').replace(/\/+$/, ''),
  locale: 'en_IN',
  language: 'en',
  country: 'India',
  founder: { name: 'Karthikeyan J', role: 'Founder & CEO' },
  ogImage: '/og-image.png',
  ogImageAlt: 'Tech26 — Everything Technology. Software, applications, AI and cloud from A to Z.',
  ogImageSize: { width: 1200, height: 630 },
  vision:
    'To become a trusted global technology partner delivering innovative, reliable and end-to-end digital solutions.',
  mission:
    'To simplify technology and empower businesses through high-quality software, intelligent automation and scalable IT services.',
}

export const contact = {
  email: read('VITE_CONTACT_EMAIL', 'karthiknstr@gmail.com'),
  careersEmail: read('VITE_CAREERS_EMAIL', read('VITE_CONTACT_EMAIL', 'karthiknstr@gmail.com')),
  phone: read('VITE_CONTACT_PHONE', '+91 90808 95147'),
  whatsapp: read('VITE_WHATSAPP_NUMBER', '+91 90808 95147').replace(/\D/g, ''),
  whatsappMessage: 'Hi Tech26, I would like to discuss a project.',
  city: 'Bengaluru',
  region: 'Karnataka',
  location: read('VITE_CONTACT_LOCATION', 'Bengaluru, India'),
  address: read('VITE_CONTACT_ADDRESS'),
}

/** A WhatsApp chat link with the message filled in, or '' when no number is set. */
export const whatsappLink = (message = contact.whatsappMessage) =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}` : ''

export const whatsappUrl = whatsappLink()

export const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, '')}` : ''

/** Social profiles — only the ones configured in the environment are rendered. */
export const socials = [
  { id: 'linkedin', label: 'LinkedIn', url: read('VITE_SOCIAL_LINKEDIN') },
  { id: 'x', label: 'X (Twitter)', url: read('VITE_SOCIAL_X') },
  { id: 'instagram', label: 'Instagram', url: read('VITE_SOCIAL_INSTAGRAM') },
  { id: 'github', label: 'GitHub', url: read('VITE_SOCIAL_GITHUB') },
  { id: 'youtube', label: 'YouTube', url: read('VITE_SOCIAL_YOUTUBE') },
].filter((profile) => profile.url)

export const legal = {
  lastUpdated: read('VITE_LEGAL_LAST_UPDATED'),
  jurisdiction: 'India',
}
