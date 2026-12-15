/**
 * Service catalogue. `letter` places each service in the Tech26 alphabet,
 * `visual` selects its illustration and `bento` its size on the home grid.
 */
export const serviceGroups = [
  {
    id: 'build',
    name: 'Design & build',
    summary: 'Products, platforms and apps — designed, engineered and shipped.',
  },
  {
    id: 'platforms',
    name: 'Platforms & intelligence',
    summary: 'AI, cloud, enterprise systems and the integrations that join them.',
  },
  {
    id: 'partner',
    name: 'Protect & advise',
    summary: 'Security, strategy and the support that keeps software healthy.',
  },
]

export const services = [
  {
    slug: 'custom-software',
    letter: 'S',
    title: 'Custom Software Development',
    short: 'Software shaped around how your business actually runs.',
    summary:
      'We design and build software around your workflows instead of forcing your team into an off-the-shelf tool. Internal platforms, customer-facing systems and everything between — documented, tested and ready to grow with you.',
    group: 'build',
    icon: 'Code',
    visual: 'code',
    bento: 'feature',
    idealFor: [
      'Teams running core operations on spreadsheets and email',
      'Businesses outgrowing a generic SaaS tool',
      'Organisations modernising an ageing in-house system',
    ],
    deliverables: [
      'Requirements, user flows and solution architecture',
      'Production-ready, reviewed source code',
      'Automated tests and technical documentation',
      'Deployment, handover and team onboarding',
    ],
    capabilities: [
      'Internal business platforms',
      'Workflow, approval and document systems',
      'Legacy system modernisation',
      'Reporting and analytics modules',
      'Role-based access and audit trails',
      'Offline-capable and multi-branch systems',
    ],
    stack: ['React.js', 'Node.js', 'Spring Boot', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'web-applications',
    letter: 'W',
    title: 'Web Application Development',
    short: 'Fast, accessible web apps that work on every screen.',
    summary:
      'From customer portals to complex dashboards, we build web applications that load quickly, stay accessible and remain easy to change. Clean front-end architecture meets dependable APIs.',
    group: 'build',
    icon: 'Globe',
    visual: 'browser',
    bento: 'wide',
    idealFor: [
      'Customer and partner portals',
      'Operational dashboards and admin panels',
      'Marketing sites that need application features',
    ],
    deliverables: [
      'Responsive, accessible interface (WCAG 2.2 AA practices)',
      'Performance budget and Core Web Vitals tuning',
      'API layer and data model',
      'Analytics, SEO and deployment setup',
    ],
    capabilities: [
      'Single-page and server-rendered apps',
      'Progressive web apps',
      'Real-time dashboards',
      'Headless CMS integration',
      'Payments and subscriptions',
      'Multi-language interfaces',
    ],
    stack: ['React.js', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'mobile-apps',
    letter: 'M',
    title: 'Mobile App Development',
    short: 'iOS and Android apps from one maintainable codebase.',
    summary:
      'We build cross-platform mobile apps that feel native, work offline where it matters and ship to both stores from a single codebase — with the backend, notifications and analytics they need.',
    group: 'build',
    icon: 'Smartphone',
    visual: 'phone',
    bento: 'tall',
    idealFor: [
      'Field teams that need offline-first tools',
      'Customer apps for bookings, orders and loyalty',
      'Companion apps for an existing web platform',
    ],
    deliverables: [
      'Interactive prototype and app architecture',
      'iOS and Android builds from one codebase',
      'Backend APIs, push notifications and analytics',
      'App Store and Play Store release support',
    ],
    capabilities: [
      'Cross-platform apps with Flutter or React Native',
      'Offline sync and local storage',
      'Barcode, camera and location features',
      'In-app payments',
      'Push notifications',
      'Release automation',
    ],
    stack: ['Flutter', 'React Native', 'Node.js', 'MongoDB', 'GitHub Actions'],
  },
  {
    slug: 'saas',
    letter: 'P',
    title: 'SaaS Product Development',
    short: 'Multi-tenant products built to launch, bill and scale.',
    summary:
      'We help founders and product teams take a SaaS idea from first version to a platform customers pay for — tenant isolation, subscriptions, onboarding and the admin tools you need to run it.',
    group: 'build',
    icon: 'Layers',
    visual: 'layers',
    bento: 'small',
    idealFor: [
      'Founders validating a first product',
      'Service businesses turning know-how into software',
      'Teams re-platforming a single-tenant product',
    ],
    deliverables: [
      'Product scope for a focused first release',
      'Multi-tenant architecture and data isolation',
      'Subscriptions, billing and usage limits',
      'Admin console, onboarding and analytics',
    ],
    capabilities: [
      'MVP scoping and delivery',
      'Tenant isolation strategies',
      'Subscription billing',
      'Feature flags and plans',
      'Self-serve onboarding',
      'Product analytics',
    ],
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
  },
  {
    slug: 'ai-automation',
    letter: 'A',
    title: 'AI & Intelligent Automation',
    short: 'AI assistants, agents and automations that take repetitive work off your team.',
    summary:
      'We apply AI where it earns its place — document processing, support assistants, knowledge search and multi-step agents — with guardrails, human review and measurable outcomes built in.',
    group: 'platforms',
    icon: 'BrainCircuit',
    visual: 'agents',
    bento: 'wide',
    idealFor: [
      'Teams buried in documents, emails or tickets',
      'Businesses with knowledge locked in files and people',
      'Operations with repetitive, rule-heavy steps',
    ],
    deliverables: [
      'Use-case assessment and feasibility check',
      'Working AI workflow with human-in-the-loop review',
      'Evaluation set and quality monitoring',
      'Cost, privacy and safety guardrails',
    ],
    capabilities: [
      'AI business assistants and chat interfaces',
      'Retrieval-augmented generation (RAG) on your data',
      'Document extraction and classification',
      'Multi-step AI agents',
      'Workflow automation',
      'Model selection across OpenAI, Claude and Gemini',
    ],
    stack: ['Python', 'OpenAI', 'Claude', 'Gemini', 'RAG Systems', 'PostgreSQL'],
  },
  {
    slug: 'cloud-devops',
    letter: 'C',
    title: 'Cloud Computing & DevOps',
    short: 'Reliable infrastructure, automated pipelines and costs you can see.',
    summary:
      'We design cloud environments that are secure by default, deploy through automated pipelines and stay observable — so releases are routine and infrastructure costs are predictable.',
    group: 'platforms',
    icon: 'Cloud',
    visual: 'pipeline',
    bento: 'wide',
    idealFor: [
      'Teams deploying manually or over SSH',
      'Products moving from a single server to the cloud',
      'Businesses wanting visibility into cloud spend',
    ],
    deliverables: [
      'Cloud architecture and migration plan',
      'Infrastructure as code',
      'CI/CD pipelines with automated checks',
      'Monitoring, alerting and backup strategy',
    ],
    capabilities: [
      'AWS and Microsoft Azure setup',
      'Containers with Docker and Kubernetes',
      'CI/CD with GitHub Actions',
      'Zero-downtime deployments',
      'Cost optimisation',
      'Disaster recovery planning',
    ],
    stack: ['AWS', 'Microsoft Azure', 'Docker', 'Kubernetes', 'NGINX', 'GitHub Actions'],
  },
  {
    slug: 'erp-crm',
    letter: 'E',
    title: 'ERP & CRM Solutions',
    short: 'One system for operations, customers and finance.',
    summary:
      'We build and integrate ERP and CRM systems that fit your processes — inventory, purchasing, sales, accounts and customer relationships in one connected, reportable place.',
    group: 'platforms',
    icon: 'Building2',
    visual: 'modules',
    bento: 'small',
    idealFor: [
      'Growing businesses juggling disconnected tools',
      'Multi-branch retail, distribution and manufacturing',
      'Sales teams without a single customer view',
    ],
    deliverables: [
      'Process mapping and module plan',
      'Custom modules or configured platform',
      'Data migration from existing systems',
      'Role-based dashboards and reports',
    ],
    capabilities: [
      'Inventory and warehouse management',
      'Purchasing and vendor management',
      'Sales pipeline and CRM',
      'Billing, GST-ready invoicing and accounts',
      'Multi-branch operations',
      'Integration with existing tools',
    ],
    stack: ['React.js', 'Spring Boot', 'MySQL', 'REST APIs', 'Docker'],
  },
  {
    slug: 'ui-ux-design',
    letter: 'U',
    title: 'UI/UX Design',
    short: 'Research-led interfaces people understand on first use.',
    summary:
      'We design products from the user’s side of the screen: research, flows, prototypes and a design system your developers can build from without guesswork.',
    group: 'build',
    icon: 'PenTool',
    visual: 'bezier',
    bento: 'small',
    idealFor: [
      'New products before development starts',
      'Existing products with usability problems',
      'Teams that need a consistent design system',
    ],
    deliverables: [
      'User research and journey maps',
      'Wireframes and clickable prototypes',
      'High-fidelity UI for web and mobile',
      'Design system and developer handoff',
    ],
    capabilities: [
      'Usability reviews',
      'Information architecture',
      'Interaction and motion design',
      'Accessibility reviews',
      'Design systems',
      'Usability testing',
    ],
    stack: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js'],
  },
  {
    slug: 'api-integration',
    letter: 'I',
    title: 'API Development & Integration',
    short: 'Connect your tools, partners and data with dependable APIs.',
    summary:
      'We build well-documented APIs and integrate the systems you already use — payment gateways, accounting tools, logistics partners and internal databases — so data moves without copy-and-paste.',
    group: 'platforms',
    icon: 'Plug',
    visual: 'endpoints',
    bento: 'small',
    idealFor: [
      'Teams re-entering the same data in several tools',
      'Products that need partner or public APIs',
      'Businesses connecting legacy systems to new apps',
    ],
    deliverables: [
      'API design and documentation',
      'Secure, versioned endpoints',
      'Third-party integrations and webhooks',
      'Monitoring, retries and error handling',
    ],
    capabilities: [
      'REST API design',
      'Payment gateway integration',
      'Accounting and ERP connectors',
      'Webhook and event processing',
      'Data synchronisation',
      'API security and rate limiting',
    ],
    stack: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'Redis'],
  },
  {
    slug: 'cybersecurity',
    letter: 'Z',
    title: 'Cybersecurity Solutions',
    short: 'Zero-trust thinking built into every layer.',
    summary:
      'We treat security as part of engineering, not an afterthought: secure architecture, hardened infrastructure, access control and reviews that find problems before attackers do.',
    group: 'partner',
    icon: 'ShieldCheck',
    visual: 'shield',
    bento: 'small',
    idealFor: [
      'Applications handling financial or personal data',
      'Teams preparing for a customer security review',
      'Businesses without in-house security expertise',
    ],
    deliverables: [
      'Security assessment and risk report',
      'Remediation plan with priorities',
      'Hardened configuration and access policies',
      'Secure development guidelines for your team',
    ],
    capabilities: [
      'Zero-trust access design',
      'Application security reviews',
      'Cloud configuration hardening',
      'Identity and access management',
      'Secrets management',
      'Backup and incident readiness',
    ],
    stack: ['AWS', 'Microsoft Azure', 'NGINX', 'Docker', 'GitHub Actions'],
  },
  {
    slug: 'it-consulting',
    letter: 'T',
    title: 'IT Consulting',
    short: 'Clear technology decisions before you spend on them.',
    summary:
      'We help you decide what to build, buy or retire. Independent technology advice, architecture reviews and digital transformation roadmaps grounded in your budget and goals.',
    group: 'partner',
    icon: 'Compass',
    visual: 'roadmap',
    bento: 'small',
    idealFor: [
      'Leaders planning a digital transformation',
      'Teams choosing between build and buy',
      'Businesses inheriting an unfamiliar codebase',
    ],
    deliverables: [
      'Current-state assessment',
      'Technology roadmap with phased budget',
      'Architecture and vendor recommendations',
      'Implementation support and reviews',
    ],
    capabilities: [
      'Digital transformation roadmaps',
      'Architecture and code reviews',
      'Build-versus-buy analysis',
      'Vendor and tool selection',
      'Technical due diligence',
      'Fractional technology leadership',
    ],
    stack: ['AWS', 'Microsoft Azure', 'React.js', 'Node.js', 'Python'],
  },
  {
    slug: 'maintenance-support',
    letter: 'Y',
    title: 'Maintenance & Support',
    short: 'Monitoring, updates and fixes that keep software healthy, year-round.',
    summary:
      'Software needs care after launch. We monitor, patch, update and improve applications — ours or ones you already own — with agreed response times and transparent reporting.',
    group: 'partner',
    icon: 'LifeBuoy',
    visual: 'uptime',
    bento: 'wide',
    idealFor: [
      'Products whose original developers have moved on',
      'Businesses without an in-house engineering team',
      'Applications that need regular updates and improvements',
    ],
    deliverables: [
      'Codebase health check and onboarding',
      'Monitoring and alerting',
      'Security patches and dependency updates',
      'Monthly report and improvement backlog',
    ],
    capabilities: [
      'Bug fixing and incident response',
      'Dependency and framework upgrades',
      'Performance tuning',
      'Uptime monitoring',
      'Backups and recovery testing',
      'Small feature enhancements',
    ],
    stack: ['Docker', 'GitHub Actions', 'NGINX', 'AWS', 'Redis'],
  },
]

/** Order and sizing for the home-page bento grid (four columns on desktop). */
export const bentoOrder = [
  'custom-software',
  'mobile-apps',
  'saas',
  'ui-ux-design',
  'ai-automation',
  'cloud-devops',
  'web-applications',
  'erp-crm',
  'api-integration',
  'cybersecurity',
  'it-consulting',
  'maintenance-support',
]

export const getService = (slug) => services.find((service) => service.slug === slug)

export const servicesByGroup = serviceGroups.map((group) => ({
  ...group,
  items: services.filter((service) => service.group === group.id),
}))

export const engagementModels = [
  {
    name: 'Defined-scope project',
    description:
      'A fixed scope, timeline and budget for work that can be clearly specified up front — a new product, a module or a migration.',
  },
  {
    name: 'Dedicated product team',
    description:
      'A cross-functional team working as an extension of yours, with a shared backlog and regular demos. Suited to evolving products.',
  },
  {
    name: 'Ongoing partnership',
    description:
      'Continuous maintenance, improvements and advice on a monthly plan, so your software keeps pace with your business.',
  },
]
