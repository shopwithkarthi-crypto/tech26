/**
 * Demo requests. The site has no backend, so a request is not submitted to a
 * server: once it is valid, it opens in the visitor's email app or WhatsApp
 * with every detail filled in, and reaches Tech26 when they press send.
 */
import { contact, whatsappLink } from '../config/site.js'
import { getProductSummary as getProduct } from '../data/productIndex.js'

export const NOT_SURE = 'not-sure'
export const REQUIREMENTS_MAX = 1000

export const emptyDemoRequest = (product = '') => ({
  fullName: '',
  company: '',
  email: '',
  mobile: '',
  product,
  requirements: '',
})

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s().-]+$/

/** Field errors, keyed by field name. Empty when the request can be sent. */
export function validateDemoRequest(values) {
  const errors = {}
  const name = values.fullName.trim()
  const email = values.email.trim()
  const mobile = values.mobile.trim()
  const digits = mobile.replace(/\D/g, '')

  if (name.length < 2) errors.fullName = 'Enter your full name.'
  if (!email) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(email)) errors.email = 'Enter an email address like name@company.com.'
  if (!mobile) errors.mobile = 'Enter your mobile number.'
  else if (!PHONE.test(mobile) || digits.length < 8 || digits.length > 15) {
    errors.mobile =
      'Enter a mobile number of 8 to 15 digits. Add the country code if you are outside India.'
  }
  if (!values.product) errors.product = 'Choose the product you are interested in.'
  if (values.requirements.length > REQUIREMENTS_MAX) {
    errors.requirements = `Keep your requirements under ${REQUIREMENTS_MAX.toLocaleString('en-IN')} characters.`
  }
  return errors
}

/** The opening line Tech26 asked for, with the product named. */
export const interestMessage = (productName) =>
  `Hello Tech26, I am interested in learning more about ${productName} for my business. Please share additional details and arrange a demo.`

const productName = (slug) =>
  slug === NOT_SURE ? 'your products' : (getProduct(slug)?.name ?? 'your products')

/** The full request as plain text, used for both email and WhatsApp. */
export function demoRequestText(values, newline = '\n') {
  const lines = [
    interestMessage(productName(values.product)),
    '',
    `Name: ${values.fullName.trim()}`,
  ]
  if (values.company.trim()) lines.push(`Company: ${values.company.trim()}`)
  lines.push(`Email: ${values.email.trim()}`, `Mobile: ${values.mobile.trim()}`)
  if (values.requirements.trim()) {
    lines.push('', 'Business requirements:', values.requirements.trim())
  }
  return lines.join(newline)
}

export function demoRequestSubject(values) {
  const product = getProduct(values.product)
  if (!product) return 'Demo request'
  return product.kind === 'service'
    ? `Consultation request: ${product.name}`
    : `Demo request: ${product.name}`
}

/** Links that open the finished request. `whatsapp` is '' if no number is set. */
export function demoRequestLinks(values) {
  return {
    email: `mailto:${contact.email}?subject=${encodeURIComponent(demoRequestSubject(values))}&body=${encodeURIComponent(demoRequestText(values, '\r\n'))}`,
    whatsapp: whatsappLink(demoRequestText(values)),
  }
}

/** A WhatsApp chat about one product, with the standard opening message. */
export const productWhatsappLink = (product) => whatsappLink(interestMessage(product.name))
