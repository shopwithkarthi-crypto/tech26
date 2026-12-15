import { budgetOptions, labelFor, serviceOptions, timelineOptions } from '@/data/contact.js'

/** Shape the validated form values into the payload sent to the inquiry endpoint. */
export function buildInquiryPayload(values, extras = {}) {
  return {
    fullName: values.fullName,
    company: values.company || '',
    email: values.email,
    phone: values.phone || '',
    country: values.country,
    service: values.service,
    serviceLabel: labelFor(serviceOptions, values.service),
    budget: labelFor(budgetOptions, values.budget),
    timeline: labelFor(timelineOptions, values.timeline),
    description: values.description,
    consent: values.consent,
    source: typeof window !== 'undefined' ? window.location.href : '',
    submittedAt: new Date().toISOString(),
    ...extras,
  }
}

/**
 * POST an inquiry as JSON to the configured endpoint. Resolves on any 2xx
 * response; otherwise throws an Error whose message can be shown to the user.
 */
export async function submitInquiry(endpoint, payload, { timeoutMs = 15000 } = {}) {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new Error(`The server returned an error (status ${response.status}).`)
    }
    return true
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('The request timed out. Check your connection and try again.')
    }
    if (error instanceof TypeError) {
      throw new Error('We couldn’t reach the server. Check your connection and try again.')
    }
    throw error
  } finally {
    window.clearTimeout(timer)
  }
}

/** Plain-text version of an inquiry, used for the email fallback. */
export function formatInquiryText(values) {
  return [
    `Name: ${values.fullName}`,
    values.company ? `Company: ${values.company}` : null,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : null,
    `Country: ${values.country}`,
    `Service: ${labelFor(serviceOptions, values.service)}`,
    `Budget: ${labelFor(budgetOptions, values.budget)}`,
    `Timeline: ${labelFor(timelineOptions, values.timeline)}`,
    '',
    'Project description:',
    values.description,
  ]
    .filter((line) => line !== null)
    .join('\n')
}

export function buildMailtoLink(to, values) {
  const subject = `Project inquiry: ${labelFor(serviceOptions, values.service)} — ${values.fullName}`
  const body = formatInquiryText(values)
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
