import { paths } from '../routes/paths.js'
import { services } from './services.js'
import { industries } from './industries.js'
import { productIndex } from './productIndex.js'

export const mainNav = [
  { label: 'Home', to: paths.home },
  { label: 'About', to: paths.about },
  { label: 'Services', to: paths.services, mega: 'services' },
  { label: 'Products', to: paths.products, mega: 'products' },
  { label: 'Industries', to: paths.industries },
  { label: 'Insights', to: paths.insights },
  { label: 'Contact', to: paths.contact },
]

export const footerNav = {
  company: [
    { label: 'About', to: paths.about },
    { label: 'Portfolio', to: paths.portfolio },
    { label: 'Technologies', to: paths.technologies },
    { label: 'Careers', to: paths.careers },
    { label: 'Insights', to: paths.insights },
    { label: 'Contact', to: paths.contact },
  ],
  products: [
    ...productIndex.map((product) => ({ label: product.name, to: paths.product(product.slug) })),
    { label: 'All products', to: paths.products },
  ],
  services: [
    ...services.slice(0, 6).map((service) => ({
      label: service.title,
      to: paths.service(service.slug),
    })),
    { label: 'All services', to: paths.services },
  ],
  industries: industries.slice(0, 7).map((industry) => ({
    label: industry.name,
    to: paths.industry(industry.slug),
  })),
  legal: [
    { label: 'Privacy Policy', to: paths.privacy },
    { label: 'Terms and Conditions', to: paths.terms },
  ],
}
