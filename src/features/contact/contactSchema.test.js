import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { contactSchema } from './contactSchema.js'

const valid = {
  fullName: 'Asha Raman',
  company: '',
  email: 'asha@company.com',
  phone: '',
  country: 'India',
  service: 'web-applications',
  budget: '5k-15k',
  timeline: '1-3-months',
  description: 'We need a customer portal for order tracking and invoices.',
  consent: true,
}

const errorFor = (values, field) => {
  const result = contactSchema.safeParse(values)
  return result.success ? undefined : z.flattenError(result.error).fieldErrors[field]?.[0]
}

describe('contactSchema', () => {
  it('accepts a complete inquiry with optional fields left empty', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true)
  })

  it('requires a name, a valid email and a country', () => {
    expect(errorFor({ ...valid, fullName: ' ' }, 'fullName')).toBe('Enter your full name.')
    expect(errorFor({ ...valid, email: 'asha@' }, 'email')).toMatch(/valid email/)
    expect(errorFor({ ...valid, email: '  ' }, 'email')).toBe('Enter your business email.')
    expect(contactSchema.safeParse({ ...valid, email: ' asha@company.com ' }).data?.email).toBe(
      'asha@company.com',
    )
    expect(errorFor({ ...valid, country: '' }, 'country')).toBe('Enter your country.')
  })

  it('validates phone numbers only when one is given', () => {
    expect(contactSchema.safeParse({ ...valid, phone: '+91 98765 43210' }).success).toBe(true)
    expect(errorFor({ ...valid, phone: 'call me' }, 'phone')).toMatch(/country code/)
  })

  it('requires the selects, a meaningful description and consent', () => {
    expect(errorFor({ ...valid, service: '' }, 'service')).toBe('Choose the service you need.')
    expect(errorFor({ ...valid, description: 'Too short' }, 'description')).toMatch(/at least 20/)
    expect(errorFor({ ...valid, consent: false }, 'consent')).toMatch(/privacy policy/)
  })
})
