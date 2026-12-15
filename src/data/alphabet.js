/**
 * The Tech26 alphabet — 26 letters, one capability each.
 * `featured` letters are highlighted in the A-to-Z story; `service` links a
 * letter to the service page that delivers it.
 */
export const alphabet = [
  { letter: 'A', name: 'Artificial Intelligence', service: 'ai-automation', featured: true },
  { letter: 'B', name: 'Business Automation', service: 'ai-automation', featured: true },
  { letter: 'C', name: 'Cloud Computing', service: 'cloud-devops', featured: true },
  { letter: 'D', name: 'Digital Transformation', service: 'it-consulting', featured: true },
  { letter: 'E', name: 'Enterprise Solutions', service: 'erp-crm', featured: true },
  { letter: 'F', name: 'Finance & Accounting Software', service: 'custom-software' },
  { letter: 'G', name: 'Generative AI Assistants', service: 'ai-automation' },
  { letter: 'H', name: 'High-Availability Hosting', service: 'cloud-devops' },
  { letter: 'I', name: 'Integrations & APIs', service: 'api-integration' },
  { letter: 'J', name: 'Jewellery Management Software', service: 'custom-software' },
  { letter: 'K', name: 'Knowledge Systems & RAG', service: 'ai-automation' },
  { letter: 'L', name: 'Logistics & Freight Platforms', service: 'custom-software' },
  { letter: 'M', name: 'Mobile Applications', service: 'mobile-apps', featured: true },
  { letter: 'N', name: 'Network & Infrastructure', service: 'cloud-devops' },
  { letter: 'O', name: 'Observability & Monitoring', service: 'maintenance-support' },
  { letter: 'P', name: 'Product Engineering', service: 'saas' },
  { letter: 'Q', name: 'Quality Assurance & Testing', service: 'custom-software' },
  { letter: 'R', name: 'Real-Time Dashboards', service: 'web-applications' },
  { letter: 'S', name: 'Software Development', service: 'custom-software', featured: true },
  { letter: 'T', name: 'Technology Consulting', service: 'it-consulting' },
  { letter: 'U', name: 'UI/UX Design', service: 'ui-ux-design', featured: true },
  { letter: 'V', name: 'Version Control & CI/CD', service: 'cloud-devops' },
  { letter: 'W', name: 'Web Development', service: 'web-applications', featured: true },
  { letter: 'X', name: 'Cross-Platform Experiences', service: 'mobile-apps' },
  { letter: 'Y', name: 'Year-Round Support', service: 'maintenance-support' },
  { letter: 'Z', name: 'Zero-Trust Security Solutions', service: 'cybersecurity', featured: true },
]

export const storyLines = [
  '26 Letters.',
  'One Complete Technology Ecosystem.',
  'From A to Z.',
  'Everything Technology.',
]

/** Letters that fly out of the grid to spell the wordmark. */
export const brandLetters = ['T', 'E', 'C', 'H']
