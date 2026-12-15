import { contact, integrations, site } from '../config/site.js'

/**
 * Legal copy describing how this website actually handles data. Have it
 * reviewed by a qualified professional before publishing, and update it if
 * you add analytics, cookies or new third-party services.
 */
export const privacySections = [
  {
    id: 'scope',
    title: 'Scope',
    body: [
      `This policy explains how ${site.legalName} (“Tech26”, “we”) handles information collected through this website. It does not cover services we provide under a separate client agreement.`,
    ],
  },
  {
    id: 'information',
    title: 'Information we collect',
    body: [
      'We collect only the information you choose to send us through the project inquiry form or by email:',
      [
        'Your name, company name, email address, phone number and country',
        'The service, budget range and timeline you select',
        'The project description and any other details you include',
      ],
      'This website does not use advertising or analytics cookies. Your light or dark theme preference is stored in your own browser (local storage) and is never sent to us.',
    ],
  },
  {
    id: 'use',
    title: 'How we use information',
    body: [
      'We use inquiry details to reply to you, understand your project, prepare proposals and keep a record of our conversations. We do not sell your information or use it for unrelated marketing.',
    ],
  },
  {
    id: 'sharing',
    title: 'Service providers',
    body: [
      integrations.contactEndpoint
        ? 'Inquiry form submissions are delivered through a form-processing or email service acting on our behalf, which stores the data only as needed to deliver it to us.'
        : 'When the inquiry form is not connected to an online service, it opens your own email app so you can send the inquiry directly.',
      integrations.turnstileSiteKey
        ? 'The inquiry form uses Cloudflare Turnstile to block automated spam. Turnstile may process technical information such as your IP address and browser characteristics under Cloudflare’s privacy policy.'
        : 'We use simple, privacy-friendly checks to reduce automated spam on the inquiry form.',
      'Web fonts are served from this website itself; no third-party font service is used.',
    ],
  },
  {
    id: 'retention',
    title: 'Retention and security',
    body: [
      'We keep inquiry information for as long as needed to respond and to manage any resulting engagement, and delete it when it is no longer required. We use reasonable technical and organisational measures to protect it.',
    ],
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: [
      `You can ask us to access, correct or delete the personal information we hold about you, or withdraw consent for its use, by emailing ${contact.email}. We will respond in line with applicable law, including India’s Digital Personal Data Protection Act, 2023.`,
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: [
      'We may update this policy when our practices change. The latest version will always be available on this page.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    body: [`Questions about privacy can be sent to ${contact.email}.`],
  },
]

export const termsSections = [
  {
    id: 'acceptance',
    title: 'Acceptance of terms',
    body: [
      `By using this website you agree to these terms. If you do not agree, please do not use the website. These terms cover the website only; client work is governed by separate written agreements.`,
    ],
  },
  {
    id: 'content',
    title: 'Website content',
    body: [
      'Content on this website is provided for general information. We work to keep it accurate and current but do not guarantee that it is complete or free of errors.',
      'Products described as planned offerings are not yet available, and their features may change. Demo projects in our portfolio are illustrative concepts, not descriptions of work for specific clients.',
    ],
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    body: [
      `The Tech26 name, logo, text, illustrations and design of this website belong to ${site.legalName} unless stated otherwise. Technology names and trademarks mentioned belong to their respective owners and are used only to describe the tools we work with.`,
    ],
  },
  {
    id: 'use',
    title: 'Acceptable use',
    body: [
      'You agree not to misuse the website, including by attempting to gain unauthorised access, interfering with its operation, or submitting false, unlawful or harmful content through its forms.',
    ],
  },
  {
    id: 'links',
    title: 'External links',
    body: [
      'The website may link to third-party sites. We are not responsible for their content or practices.',
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: [
      'To the extent permitted by law, we are not liable for any loss arising from the use of, or inability to use, this website or its content.',
    ],
  },
  {
    id: 'law',
    title: 'Governing law',
    body: [
      'These terms are governed by the laws of India. Disputes are subject to the jurisdiction of the competent courts in India.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    body: [`Questions about these terms can be sent to ${contact.email}.`],
  },
]
