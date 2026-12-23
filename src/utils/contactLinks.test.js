import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const load = async (number) => {
  vi.stubEnv('VITE_WHATSAPP_NUMBER', number)
  return import('./contactLinks.js')
}

describe('contact links', () => {
  beforeEach(() => vi.resetModules())
  afterEach(() => vi.unstubAllEnvs())

  it('uses the Tech26 WhatsApp number unless another is configured', async () => {
    const { contactLinks } = await load('')
    const url = new URL(contactLinks('Anything').whatsapp)
    expect(url.origin + url.pathname).toBe('https://wa.me/919080895147')
  })

  it('opens a chat with the number in digits and the topic filled in', async () => {
    const { contactLinks } = await load('+00 00000-00000')
    const url = new URL(contactLinks('Cloud & DevOps').whatsapp)
    expect(url.origin + url.pathname).toBe('https://wa.me/000000000000')
    expect(url.searchParams.get('text')).toBe('Hi Tech26, I would like to discuss Cloud & DevOps.')
  })

  it('finds the topic from a service or product, and ignores unknown ones', async () => {
    const { topicFrom } = await load('')
    expect(topicFrom(new URLSearchParams('product=books26'))).toBe('Books26')
    expect(topicFrom(new URLSearchParams('service=nope'))).toBe('')
  })
})
