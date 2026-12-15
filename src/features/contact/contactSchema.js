import { z } from 'zod'

const optionalText = (max, message) =>
  z.string().trim().max(max, message).optional().or(z.literal(''))

/** Validation rules for the project inquiry form. Messages say how to fix the problem. */
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Enter your full name.')
    .max(80, 'Use 80 characters or fewer.'),
  company: optionalText(120, 'Use 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Enter your business email.')
    .pipe(z.email('Enter a valid email address, like name@company.com.')),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, 'Enter a valid phone number, including the country code.')
    .optional()
    .or(z.literal('')),
  country: z.string().trim().min(2, 'Enter your country.').max(60, 'Use 60 characters or fewer.'),
  service: z.string().min(1, 'Choose the service you need.'),
  budget: z.string().min(1, 'Choose an estimated budget.'),
  timeline: z.string().min(1, 'Choose a project timeline.'),
  description: z
    .string()
    .trim()
    .min(20, 'Describe your project in at least 20 characters.')
    .max(3000, 'Keep the description under 3,000 characters.'),
  consent: z.literal(true, { error: 'Agree to the privacy policy so we can reply to you.' }),
})

export const contactDefaults = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  service: '',
  budget: '',
  timeline: '',
  description: '',
  consent: false,
}
