/**
 * Demo case studies. These are clearly labelled concept projects that show
 * how Tech26 approaches a problem. Replace them with real client work (and
 * set `isDemo: false`) once clients approve publication.
 */
export const caseStudies = [
  {
    slug: 'accounting-practice-automation',
    isDemo: true,
    name: 'Accounting Practice Automation',
    industry: 'Finance & Accounting',
    industrySlug: 'finance-accounting',
    tagline: 'Turning month-end reconciliation from a spreadsheet marathon into a review queue.',
    challenge:
      'A mid-sized accounting practice reconciles bank statements for dozens of clients by hand. Statements arrive as PDFs and spreadsheets in different formats, entries are matched line by line, and partners have no live view of which clients are ready for month-end.',
    solution:
      'A web platform that imports statements in any common format, normalises them, and matches transactions against ledgers using rules plus AI-assisted suggestions. Accountants work from a review queue instead of a blank sheet, and partners see client readiness at a glance.',
    features: [
      'Statement import for PDF, CSV and Excel files',
      'Rule-based and AI-assisted transaction matching',
      'Review queue with approve, edit and split actions',
      'Client readiness dashboard for partners',
      'Complete audit trail on every change',
      'GST-ready summaries and exports',
    ],
    outcomes: [
      'Replace manual line-by-line matching with review and approval',
      'Give partners a live view of month-end readiness',
      'Keep a complete, searchable audit trail for every client',
    ],
    stack: ['React.js', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'AWS'],
    mockups: ['ledger', 'automation'],
    accent: '#4388FF',
  },
  {
    slug: 'jewellery-retail-suite',
    isDemo: true,
    name: 'Jewellery Retail Suite',
    industry: 'Retail & Jewellery',
    industrySlug: 'retail-jewellery',
    tagline: 'Tag-level stock and rate-aware billing for a multi-branch jeweller.',
    challenge:
      'A jeweller with several branches tracks high-value stock in registers and a dated desktop tool. Metal rates change daily, making charges vary by design, and stock audits take a full day per branch.',
    solution:
      'A unified retail suite with tag-level inventory (weight, purity, stones), billing that pulls the day’s metal rate automatically, old-gold exchange, and a mobile app for barcode-based stock audits across branches.',
    features: [
      'Tag-level inventory with weight, purity and stone details',
      'Billing with daily metal rate and making charges',
      'Old gold exchange and repair orders',
      'Branch transfers with approval',
      'Mobile barcode stock audit',
      'Owner dashboard across branches',
    ],
    outcomes: [
      'One source of truth for stock across every branch',
      'Consistent, rate-accurate billing at the counter',
      'Faster stock audits using handheld scanning',
    ],
    stack: ['React.js', 'Spring Boot', 'MySQL', 'Flutter', 'Docker'],
    mockups: ['jewellery', 'erp'],
    accent: '#7C3AED',
  },
  {
    slug: 'freight-forwarding-portal',
    isDemo: true,
    name: 'Freight Forwarding Portal',
    industry: 'Logistics & Transportation',
    industrySlug: 'logistics-transportation',
    tagline: 'Quotes, bookings and shipment milestones in one shared portal.',
    challenge:
      'A freight forwarder manages quotations, bookings and shipment updates through email and phone. Customers call for status updates, documents are scattered across inboxes, and operations staff re-key the same data several times.',
    solution:
      'A booking and tracking portal shared by operations and customers. Quotes convert to bookings in one click, milestones update from carrier integrations or staff input, and documents live with the shipment they belong to.',
    features: [
      'Rate quotations and one-click booking',
      'Shipment milestones with automatic alerts',
      'Document vault per shipment',
      'Customer self-service tracking',
      'Carrier and partner API integrations',
      'Operations dashboard by lane and status',
    ],
    outcomes: [
      'Let customers check shipment status without calling',
      'Enter shipment data once and reuse it everywhere',
      'Keep every document attached to its shipment',
    ],
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'Docker', 'AWS'],
    mockups: ['freight', 'saas'],
    accent: '#2563EB',
  },
  {
    slug: 'clinic-scheduling-platform',
    isDemo: true,
    name: 'Clinic Scheduling Platform',
    industry: 'Healthcare',
    industrySlug: 'healthcare',
    tagline: 'Appointments, reminders and follow-ups for a growing chain of clinics.',
    challenge:
      'A group of outpatient clinics books appointments by phone and paper diary. No-shows are common, doctors’ schedules are hard to coordinate across locations, and patient follow-ups depend on staff memory.',
    solution:
      'A scheduling platform with an online booking flow, doctor and room calendars across locations, automated reminders, and a patient app for bookings, prescriptions and follow-up visits — with privacy controls throughout.',
    features: [
      'Online and front-desk booking',
      'Doctor and room calendars across clinics',
      'Automated appointment reminders',
      'Patient app for bookings and follow-ups',
      'Role-based access to patient information',
      'Clinic utilisation reports',
    ],
    outcomes: [
      'Reduce missed appointments with timely reminders',
      'Coordinate doctors and rooms across locations',
      'Make follow-ups systematic rather than memory-based',
    ],
    stack: ['React Native', 'React.js', 'Express.js', 'PostgreSQL', 'Microsoft Azure'],
    mockups: ['assistant', 'saas'],
    accent: '#4388FF',
  },
]

export const getCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug)
