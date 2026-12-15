import { services } from './services.js'

/** Options for the project inquiry form. */
export const serviceOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: 'product-enquiry', label: 'Product enquiry' },
  { value: 'not-sure', label: 'Not sure yet' },
]

export const budgetOptions = [
  { value: 'under-5k', label: 'Under US$5,000' },
  { value: '5k-15k', label: 'US$5,000 – 15,000' },
  { value: '15k-50k', label: 'US$15,000 – 50,000' },
  { value: '50k-plus', label: 'US$50,000+' },
  { value: 'undecided', label: 'Not decided yet' },
]

export const timelineOptions = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: 'Within 1–3 months' },
  { value: '3-6-months', label: 'Within 3–6 months' },
  { value: '6-plus-months', label: 'More than 6 months away' },
  { value: 'flexible', label: 'Flexible' },
]

export const labelFor = (options, value) =>
  options.find((option) => option.value === value)?.label ?? value
