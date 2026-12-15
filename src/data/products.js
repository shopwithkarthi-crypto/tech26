/**
 * Product concepts. These are planned offerings, not launched products —
 * the UI always labels them with `status`. Mockup data is illustrative.
 */
export const productStatus = 'Planned offering'

export const products = [
  {
    slug: 'finance-accounting',
    letter: 'F',
    name: 'Finance & Accounting Software',
    summary:
      'Bookkeeping, invoicing and reconciliation for small businesses and accounting practices, with GST-ready reports and bank statement matching.',
    audience: 'SMEs, accountants and CA practices',
    features: [
      'Bank statement import and matching',
      'GST-ready invoices and returns data',
      'Multi-company ledgers',
      'Audit trail on every entry',
    ],
    mockup: 'ledger',
    service: 'custom-software',
  },
  {
    slug: 'jewellery-management',
    letter: 'J',
    name: 'Jewellery Management Software',
    summary:
      'Tag-level stock, weight and purity tracking, metal-rate-aware billing and old-gold exchange for jewellery retailers and wholesalers.',
    audience: 'Jewellery retailers, wholesalers and manufacturers',
    features: [
      'Tag-level inventory with weight and purity',
      'Daily metal rate and making-charge billing',
      'Old gold exchange and repairs',
      'Barcode and RFID-ready stock audits',
    ],
    mockup: 'jewellery',
    service: 'erp-crm',
  },
  {
    slug: 'erp-solutions',
    letter: 'E',
    name: 'ERP Solutions',
    summary:
      'A modular ERP covering inventory, purchasing, sales and accounts — configured to the way a growing business works across branches.',
    audience: 'Distributors, manufacturers and multi-branch retailers',
    features: [
      'Inventory, purchasing and sales modules',
      'Branch-wise stock and transfers',
      'Approvals and role-based access',
      'Dashboards for owners and managers',
    ],
    mockup: 'erp',
    service: 'erp-crm',
  },
  {
    slug: 'freight-logistics',
    letter: 'L',
    name: 'Freight & Logistics Solutions',
    summary:
      'Quotation, booking, shipment milestones and documents in one portal for freight forwarders, transporters and their customers.',
    audience: 'Freight forwarders, transporters and 3PLs',
    features: [
      'Rate quotations and bookings',
      'Shipment milestones and alerts',
      'Document management',
      'Customer self-service tracking',
    ],
    mockup: 'freight',
    service: 'custom-software',
  },
  {
    slug: 'business-automation',
    letter: 'B',
    name: 'Business Automation Tools',
    summary:
      'Visual workflows that connect forms, approvals, email, WhatsApp and your existing apps — so routine handoffs happen on their own.',
    audience: 'Operations, finance and HR teams',
    features: [
      'Visual workflow builder',
      'Approvals and escalations',
      'Email and WhatsApp notifications',
      'Connectors for common business tools',
    ],
    mockup: 'automation',
    service: 'ai-automation',
  },
  {
    slug: 'ai-business-assistant',
    letter: 'G',
    name: 'AI Business Assistants',
    summary:
      'Assistants that answer from your own documents, draft replies and complete multi-step tasks — with citations and human review.',
    audience: 'Support, sales and operations teams',
    features: [
      'Answers grounded in your documents',
      'Source citations on every reply',
      'Task automation with approvals',
      'Choice of AI model and data residency',
    ],
    mockup: 'assistant',
    service: 'ai-automation',
  },
  {
    slug: 'custom-saas',
    letter: 'P',
    name: 'Custom SaaS Platforms',
    summary:
      'A ready foundation for subscription products — tenants, plans, billing, onboarding and admin — so new SaaS ideas launch faster.',
    audience: 'Founders and product companies',
    features: [
      'Multi-tenant foundation',
      'Plans, billing and usage limits',
      'Self-serve onboarding',
      'Admin and analytics console',
    ],
    mockup: 'saas',
    service: 'saas',
  },
]

export const getProduct = (slug) => products.find((product) => product.slug === slug)
