import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const valid = {
  fullName: 'Asha Rao',
  company: 'Rao Jewellers',
  email: 'asha@example.com',
  mobile: '+91 98765 43210',
  product: 'jewel26',
  requirements: 'Two showrooms, about 4,000 tagged pieces.',
}

const load = async (number = '919080895147') => {
  vi.stubEnv('VITE_WHATSAPP_NUMBER', number)
  return import('./demoRequest.js')
}

describe('demo requests', () => {
  beforeEach(() => vi.resetModules())
  afterEach(() => vi.unstubAllEnvs())

  it('accepts a complete request', async () => {
    const { validateDemoRequest } = await load()
    expect(validateDemoRequest(valid)).toEqual({})
    expect(validateDemoRequest({ ...valid, company: '', requirements: '' })).toEqual({})
  })

  it('explains each missing or malformed field', async () => {
    const { emptyDemoRequest, validateDemoRequest } = await load()
    expect(Object.keys(validateDemoRequest(emptyDemoRequest()))).toEqual([
      'fullName',
      'email',
      'mobile',
      'product',
    ])
    const errors = validateDemoRequest({ ...valid, email: 'asha@', mobile: '12-34' })
    expect(errors.email).toMatch(/name@company\.com/)
    expect(errors.mobile).toMatch(/8 to 15 digits/)
    expect(validateDemoRequest({ ...valid, mobile: 'call me' }).mobile).toBeDefined()
    expect(
      validateDemoRequest({ ...valid, requirements: 'x'.repeat(1001) }).requirements,
    ).toBeDefined()
  })

  it('opens with the agreed message and includes every detail given', async () => {
    const { demoRequestText } = await load()
    const text = demoRequestText(valid)
    expect(
      text.startsWith(
        'Hello Tech26, I am interested in learning more about Jewel26 for my business. Please share additional details and arrange a demo.',
      ),
    ).toBe(true)
    ;['Asha Rao', 'Rao Jewellers', 'asha@example.com', '+91 98765 43210', '4,000 tagged'].forEach(
      (part) => expect(text).toContain(part),
    )
    expect(demoRequestText({ ...valid, company: '' })).not.toContain('Company:')
  })

  it('builds email and WhatsApp links with the request filled in', async () => {
    const { demoRequestLinks } = await load('+91 90808 95147')
    const links = demoRequestLinks(valid)
    const email = new URL(links.email)
    expect(email.protocol).toBe('mailto:')
    expect(email.searchParams.get('subject')).toBe('Demo request: Jewel26')
    expect(email.searchParams.get('body')).toContain('Name: Asha Rao')
    const chat = new URL(links.whatsapp)
    expect(chat.origin + chat.pathname).toBe('https://wa.me/919080895147')
    expect(chat.searchParams.get('text')).toContain('Mobile: +91 98765 43210')
  })

  it('asks for a consultation for Web26 and handles "not sure"', async () => {
    const { demoRequestSubject, demoRequestText, NOT_SURE } = await load()
    expect(demoRequestSubject({ ...valid, product: 'web26' })).toBe('Consultation request: Web26')
    expect(demoRequestText({ ...valid, product: NOT_SURE })).toContain(
      'learning more about your products for my business',
    )
  })

  it('links a product to WhatsApp with the standard message', async () => {
    const { productWhatsappLink } = await load()
    const { getProduct } = await import('../data/products.js')
    const url = new URL(productWhatsappLink(getProduct('pos26')))
    expect(url.searchParams.get('text')).toBe(
      'Hello Tech26, I am interested in learning more about POS26 for my business. Please share additional details and arrange a demo.',
    )
  })
})
