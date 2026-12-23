/**
 * The Tech26 product ecosystem: everything the home page showcase, the
 * products page and each product page show. One configuration drives those
 * pages, the demo request form, SEO metadata and the sitemap.
 *
 * Each product's name, category, colours and status are in productIndex.js,
 * which the site shell loads on every page; this file adds the content and
 * loads only with the pages that show it. To add a product, add it to the
 * index, add its content here and, optionally, its screens to
 * productPreviews.js and its mark to assets/brands/productMarks.js.
 */
import { productIndex } from './productIndex.js'
import { productPreviews } from './productPreviews.js'

export {
  getProductSummary,
  productCategories,
  productIndex,
  productStatuses,
  productStyle,
} from './productIndex.js'

/** The four outcomes every product page explains in its own terms. */
export const benefitThemes = [
  { id: 'efficiency', title: 'Operational efficiency', icon: 'Gauge' },
  { id: 'workflows', title: 'Simplified workflows', icon: 'Workflow' },
  { id: 'visibility', title: 'Improved visibility', icon: 'Eye' },
  { id: 'scalability', title: 'Business scalability', icon: 'TrendingUp' },
]

const content = [
  {
    slug: 'jewel26',
    summary:
      'Stock by metal, purity and weight, rate-aware GST billing and old-gold exchange for jewellery retailers, wholesalers and chains.',
    description:
      'A comprehensive jewellery management solution for jewellery retailers, wholesalers and multi-store businesses — from the item master and daily metal rates to billing, orders, repairs and branch-wise reports.',
    highlights: [
      'Daily metal rate management',
      'GST billing with making charges and wastage',
      'Barcode and QR code stock control',
    ],
    modules: [
      {
        title: 'Inventory and item master',
        icon: 'Gem',
        text: 'Every piece tracked by metal, purity, weight and tag.',
        features: [
          'Gold, silver, platinum and diamond inventory',
          'Jewellery item master',
          'Purity and weight management',
          'Barcode and QR code management',
        ],
      },
      {
        title: 'Rates and billing',
        icon: 'Receipt',
        text: 'Bills that follow today’s rate and your pricing rules.',
        features: [
          'Daily metal rate management',
          'Sales and purchase management',
          'GST-compliant billing',
          'Making charges and wastage calculation',
          'Old gold exchange',
        ],
      },
      {
        title: 'Customers and orders',
        icon: 'Users',
        text: 'Orders, repairs and credit in one customer record.',
        features: [
          'Customer and supplier management',
          'Custom orders and repairs',
          'Credit sales and outstanding management',
          'Customer loyalty',
        ],
      },
      {
        title: 'Branches and insight',
        icon: 'Store',
        text: 'One view across counters, showrooms and scales.',
        features: [
          'Weighing machine integration capability',
          'Multi-branch management',
          'Sales and inventory analytics',
        ],
      },
    ],
    challenges: [
      {
        title: 'High-value stock tracked by hand',
        text: 'Weight, purity and tag details kept in registers make audits slow and mistakes expensive.',
      },
      {
        title: 'Rates that change every day',
        text: 'Every bill depends on the day’s metal rate, making charges and wastage. Working them out by hand invites errors.',
      },
      {
        title: 'Old gold, orders and repairs on paper',
        text: 'Exchanges, custom orders and repair jobs are hard to follow up when they live in notebooks.',
      },
      {
        title: 'Branches without a single view',
        text: 'Owners wait for end-of-day calls to learn what sold and what is left at each showroom.',
      },
    ],
    workflow: [
      {
        title: 'Purchase',
        icon: 'ShoppingBag',
        text: 'Record purchases from suppliers with metal, purity and weight.',
      },
      {
        title: 'Inventory',
        icon: 'ScanBarcode',
        text: 'Tag each piece with a barcode or QR code and follow it to the counter.',
      },
      {
        title: 'Billing',
        icon: 'Receipt',
        text: 'Bill at today’s rate with making charges, wastage, GST and old-gold exchange.',
      },
      {
        title: 'Reports',
        icon: 'ChartColumn',
        text: 'See sales, stock and outstanding by branch, category and period.',
      },
    ],
    industries: [
      { name: 'Jewellery shops', text: 'Tag-level stock and quick, rate-aware counter billing.' },
      { name: 'Gold and silver showrooms', text: 'Daily rates, old-gold exchange and loyalty.' },
      { name: 'Wholesalers', text: 'Weight-based purchase and sale with supplier accounts.' },
      { name: 'Jewellery chains', text: 'Branch-wise stock with consolidated reports.' },
    ],
    benefits: {
      efficiency: 'Rate-aware billing and barcode lookups shorten every counter transaction.',
      workflows: 'Purchases, exchanges, orders and repairs follow one consistent process.',
      visibility: 'Know stock by metal, purity and weight at any moment, across branches.',
      scalability: 'Add counters and showrooms without changing how your team works.',
    },
    faqs: [
      {
        question: 'Does Jewel26 calculate making charges and wastage?',
        answer:
          'Yes. Making charges and wastage are calculated for each item at billing, together with the day’s metal rate and GST.',
      },
      {
        question: 'Can it connect to our weighing machine?',
        answer:
          'Jewel26 is designed with weighing machine integration capability. Compatibility depends on the model, so tell us yours when you request a demo.',
      },
      {
        question: 'Can we manage more than one showroom?',
        answer:
          'Yes. Multi-branch management covers branch-wise stock, sales and reports, with a combined view for owners.',
      },
      {
        question: 'Can Jewel26 be adapted to the way we work?',
        answer:
          'During the demo we note where your process differs — pricing rules, schemes or reports — and discuss how Jewel26 can be configured for it.',
      },
    ],
    seo: {
      title: 'Jewel26 — Jewellery Management Software',
      description:
        'Jewel26 by Tech26: jewellery inventory, daily metal rates, GST billing, old gold exchange, orders, repairs and multi-branch reports for jewellers.',
    },
  },
  {
    slug: 'core26',
    summary:
      'One ERP for sales, purchasing, inventory, production, quality and accounts, across companies and locations.',
    description:
      'A unified ERP solution connecting manufacturing, finance, inventory and business operations — so every department works from the same orders, stock and numbers.',
    highlights: [
      'Bill of Materials and production planning',
      'Inventory and warehouse management',
      'Approval workflows across departments',
    ],
    modules: [
      {
        title: 'Sales and purchasing',
        icon: 'ShoppingCart',
        text: 'From enquiry to order, on both sides of the business.',
        features: [
          'Basic and business masters',
          'Sales and order management',
          'Purchase and procurement',
          'Supplier and customer management',
        ],
      },
      {
        title: 'Inventory and warehouse',
        icon: 'Warehouse',
        text: 'Stock that is right in every location.',
        features: [
          'Inventory and warehouse management',
          'Raw material to finished goods tracking',
          'Job work management',
        ],
      },
      {
        title: 'Manufacturing',
        icon: 'Factory',
        text: 'Plan production, then follow it on the floor.',
        features: [
          'Bill of Materials',
          'Material requirements planning',
          'Production planning',
          'Work order management',
          'Quality control',
        ],
      },
      {
        title: 'Finance and control',
        icon: 'Landmark',
        text: 'Accounts, approvals and reports tied to operations.',
        features: [
          'Finance and accounting',
          'Approval workflows',
          'Reports and analytics',
          'Multi-company and multi-location management',
        ],
      },
    ],
    challenges: [
      {
        title: 'Departments that do not agree',
        text: 'Sales, stores, production and accounts keep separate records, so the numbers rarely match.',
      },
      {
        title: 'Shortages found too late',
        text: 'Without material planning, shortages surface on the shop floor instead of in the purchase plan.',
      },
      {
        title: 'No trail from raw material to dispatch',
        text: 'Finding what went into a batch, and where it went, takes days of searching.',
      },
      {
        title: 'Approvals stuck in inboxes',
        text: 'Purchase and payment approvals stall when they depend on email and phone calls.',
      },
    ],
    workflow: [
      {
        title: 'Procurement',
        icon: 'ShoppingCart',
        text: 'Plan material needs from orders and BOMs, then raise purchase orders.',
      },
      {
        title: 'Production',
        icon: 'Factory',
        text: 'Release work orders and track materials from issue to finished goods.',
      },
      {
        title: 'Quality',
        icon: 'ClipboardCheck',
        text: 'Record inspections, then hold or release batches against your checks.',
      },
      {
        title: 'Dispatch',
        icon: 'Truck',
        text: 'Ship finished goods, update stock and post the entries to accounts.',
      },
    ],
    industries: [
      {
        name: 'Manufacturing companies',
        text: 'BOMs, production planning and shop-floor tracking.',
      },
      { name: 'SMEs', text: 'One system in place of spreadsheets and separate tools.' },
      { name: 'Trading companies', text: 'Purchasing, stock and sales across locations.' },
      {
        name: 'Industrial organisations',
        text: 'Several companies and plants, with approvals and audit trails.',
      },
    ],
    benefits: {
      efficiency: 'Plan materials and production from the same data your sales team uses.',
      workflows: 'Approvals, work orders and job work follow defined steps, not follow-up calls.',
      visibility: 'Follow orders, stock and production status in every location.',
      scalability: 'Add companies, plants and warehouses within one system.',
    },
    faqs: [
      {
        question: 'Does Core26 cover manufacturing?',
        answer:
          'Yes. Bill of Materials, material requirements planning, production planning, work orders, job work and quality control are core modules.',
      },
      {
        question: 'Can we run more than one company or plant?',
        answer:
          'Core26 supports multi-company and multi-location management, with reports for each entity and a combined view.',
      },
      {
        question: 'Do we have to start with every module?',
        answer:
          'No. We can plan a phased rollout with you, starting with the areas that need attention first.',
      },
      {
        question: 'Can Core26 connect to our existing systems?',
        answer:
          'That depends on the systems involved. List them when you request a demo and we will tell you what is possible.',
      },
    ],
    seo: {
      title: 'Core26 — ERP Software for Manufacturing and SMEs',
      description:
        'Core26 by Tech26: ERP for sales, purchasing, inventory, BOM, MRP, production planning, quality control and accounts across companies and locations.',
    },
  },
  {
    slug: 'stay26',
    summary:
      'Rooms, beds, tenants, rent and complaints for PG, hostel and co-living operators, across every property.',
    description:
      'A digital property management solution for paying guest accommodation, hostels and co-living businesses — from tenant onboarding and bed allocation to rent, complaints and checkout.',
    highlights: [
      'Floor, room and bed management',
      'Rent, deposits and automated reminders',
      'Tenant self-service portal',
    ],
    modules: [
      {
        title: 'Properties and rooms',
        icon: 'Building2',
        text: 'Every building, floor, room and bed in one view.',
        features: [
          'Property and building management',
          'Floor, room and bed management',
          'Room allocation and transfers',
          'Occupancy dashboard',
          'Multi-property management',
        ],
      },
      {
        title: 'Tenants',
        icon: 'UserCheck',
        text: 'Onboard, house and check out tenants properly.',
        features: [
          'Tenant onboarding',
          'Tenant document management',
          'Tenant check-in and checkout',
          'Visitor management',
        ],
      },
      {
        title: 'Rent and charges',
        icon: 'Wallet',
        text: 'Know who has paid and who needs a reminder.',
        features: [
          'Rent and deposit management',
          'Payment collection',
          'Automated rent reminders',
          'Electricity and additional charges',
          'Expense tracking',
        ],
      },
      {
        title: 'Service and self-service',
        icon: 'Wrench',
        text: 'Requests handled before they turn into complaints.',
        features: [
          'Maintenance and complaints',
          'Tenant self-service portal',
          'Progressive Web App capability',
        ],
      },
    ],
    challenges: [
      {
        title: 'Occupancy kept in registers',
        text: 'Knowing which beds are free means walking the floors or calling the warden.',
      },
      {
        title: 'Rent follow-up by phone',
        text: 'Collecting rent, deposits and electricity charges every month takes hours of reminders.',
      },
      {
        title: 'Tenant documents everywhere',
        text: 'ID proofs and agreements sit in folders and phones, hard to find when they are needed.',
      },
      {
        title: 'Complaints without a record',
        text: 'Maintenance requests made in person are easily forgotten — and tenants notice.',
      },
    ],
    workflow: [
      {
        title: 'Tenant onboarding',
        icon: 'UserCheck',
        text: 'Capture tenant details and documents before move-in.',
      },
      {
        title: 'Room allocation',
        icon: 'BedDouble',
        text: 'Assign a bed, record the deposit and handle transfers later.',
      },
      {
        title: 'Rent management',
        icon: 'Wallet',
        text: 'Raise monthly rent and charges, send reminders and record payments.',
      },
      {
        title: 'Checkout',
        icon: 'KeyRound',
        text: 'Settle dues and the deposit, and free the bed for the next tenant.',
      },
    ],
    industries: [
      { name: 'PG owners', text: 'Bed-level occupancy and monthly rent in one place.' },
      { name: 'Hostel operators', text: 'Rooms, visitors and complaints across blocks.' },
      {
        name: 'Student accommodation',
        text: 'Onboarding, documents and term-wise stays.',
      },
      {
        name: 'Co-living companies',
        text: 'Several properties with one consistent tenant experience.',
      },
    ],
    benefits: {
      efficiency: 'Automated reminders and a clear dues list cut the time spent chasing rent.',
      workflows: 'Onboarding, transfers and checkouts follow the same steps at every property.',
      visibility: 'See occupancy, dues and open complaints for each property at a glance.',
      scalability: 'Add properties, floors and beds as the business grows.',
    },
    faqs: [
      {
        question: 'Can tenants use Stay26 themselves?',
        answer:
          'Yes. The tenant self-service portal shows dues and payments and lets tenants raise maintenance requests. It is designed as a Progressive Web App, so it can be added to a phone’s home screen.',
      },
      {
        question: 'Does Stay26 take rent payments online?',
        answer:
          'Stay26 records rent and deposit collection and sends automated reminders. Options for accepting payments online can be discussed during the demo.',
      },
      {
        question: 'How are electricity charges handled?',
        answer:
          'Electricity and other additional charges are added to a tenant’s dues alongside the rent.',
      },
      {
        question: 'Can we manage several properties?',
        answer:
          'Yes. Each property keeps its own buildings, floors, rooms and beds, with a combined view for owners.',
      },
    ],
    seo: {
      title: 'Stay26 — PG, Hostel and Co-Living Management Software',
      description:
        'Stay26 by Tech26: PG, hostel and co-living management for rooms, beds, tenants, rent, deposits, reminders, complaints and multiple properties.',
    },
  },
  {
    slug: 'books26',
    summary:
      'GST invoicing, bookkeeping, bank reconciliation and financial statements for SMEs, accountants and growing businesses.',
    description:
      'A modern finance and accounting platform that simplifies business transactions, financial reporting and decision-making — from the chart of accounts to the balance sheet.',
    highlights: [
      'GST invoicing and party ledgers',
      'Bank reconciliation',
      'Profit and loss, balance sheet and cash flow',
    ],
    modules: [
      {
        title: 'Masters and setup',
        icon: 'BookOpen',
        text: 'A chart of accounts that fits your business.',
        features: [
          'Chart of accounts',
          'Customer and supplier masters',
          'Multi-company management',
        ],
      },
      {
        title: 'Transactions',
        icon: 'FileText',
        text: 'Every voucher recorded once, in the right place.',
        features: [
          'GST invoicing',
          'Sales and purchases',
          'Credit and debit notes',
          'Receipts and payments',
          'Journal entries',
        ],
      },
      {
        title: 'Cash, bank and parties',
        icon: 'Landmark',
        text: 'Know what is owed, by whom and for how long.',
        features: [
          'Cash and bank management',
          'Bank reconciliation',
          'Accounts receivable',
          'Accounts payable',
          'Outstanding and ageing reports',
          'Party ledgers',
        ],
      },
      {
        title: 'Reporting and planning',
        icon: 'ChartLine',
        text: 'Statements and budgets whenever you need them.',
        features: [
          'Trial balance',
          'Profit and loss statement',
          'Balance sheet',
          'Cash flow statement',
          'Budget management',
          'Financial dashboards',
        ],
      },
    ],
    challenges: [
      {
        title: 'Books that lag behind the business',
        text: 'When entries wait for month-end, decisions are made on old numbers.',
      },
      {
        title: 'Reconciliation by hand',
        text: 'Matching bank statements line by line takes hours and still misses entries.',
      },
      {
        title: 'Receivables without follow-up',
        text: 'Without ageing reports, overdue invoices are noticed only when cash runs short.',
      },
      {
        title: 'Statements rebuilt in spreadsheets',
        text: 'Profit and loss, balance sheet and cash flow should not mean exporting and rebuilding.',
      },
    ],
    workflow: [
      {
        title: 'Transactions',
        icon: 'FileText',
        text: 'Raise GST invoices and record purchases, receipts and payments.',
      },
      {
        title: 'Accounting',
        icon: 'BookOpen',
        text: 'Entries post to the right ledgers through your chart of accounts.',
      },
      {
        title: 'Reconciliation',
        icon: 'ArrowLeftRight',
        text: 'Match bank statements against recorded entries and clear the differences.',
      },
      {
        title: 'Financial reports',
        icon: 'ChartLine',
        text: 'Produce the trial balance, profit and loss, balance sheet and cash flow.',
      },
    ],
    industries: [
      { name: 'SMEs', text: 'Day-to-day bookkeeping with clear statements.' },
      { name: 'Accountants', text: 'Separate books for each client, in one place.' },
      { name: 'Retailers', text: 'Sales, purchases and GST invoicing.' },
      { name: 'Trading companies', text: 'Receivables, payables and ageing at a glance.' },
      { name: 'Service businesses', text: 'Invoicing, receipts and cash flow.' },
    ],
    benefits: {
      efficiency: 'Invoices, receipts and payments post to the ledgers as they are recorded.',
      workflows: 'Reconciliation and receivables follow-up become routine, not month-end projects.',
      visibility: 'Dashboards and statements show cash, receivables and profit when you need them.',
      scalability: 'Manage several companies and growing transaction volumes in one platform.',
    },
    faqs: [
      {
        question: 'Does Books26 support GST invoicing?',
        answer:
          'Yes. GST invoicing is part of sales, along with credit and debit notes. We will confirm the formats you need during the demo.',
      },
      {
        question: 'Can an accountant manage several clients?',
        answer:
          'Multi-company management keeps each company’s books separate while letting you switch between them.',
      },
      {
        question: 'Which reports are included?',
        answer:
          'Trial balance, profit and loss, balance sheet, cash flow, party ledgers, outstanding and ageing reports, budgets and financial dashboards.',
      },
      {
        question: 'Can we bring our existing data into Books26?',
        answer:
          'That depends on your current software and records. Share the details when you request a demo and we will explain the options.',
      },
    ],
    seo: {
      title: 'Books26 — Accounting Software with GST Invoicing',
      description:
        'Books26 by Tech26: accounting software for GST invoicing, receipts, payments, bank reconciliation, ledgers, ageing and financial statements.',
    },
  },
  {
    slug: 'trade26',
    summary:
      'SKUs, warehouses, schemes, retailer orders and collections for FMCG manufacturers, distributors and wholesalers.',
    description:
      'An end-to-end FMCG management solution for sales, inventory, distribution and supply chain operations — from purchase and batch-wise stock to retailer orders and collections.',
    highlights: [
      'Batch and expiry management',
      'Pricing and promotional schemes',
      'Retailer orders and collections',
    ],
    modules: [
      {
        title: 'Catalogue and partners',
        icon: 'Tags',
        text: 'Products and partners organised the way you sell.',
        features: [
          'Product and SKU management',
          'Brand and category management',
          'Supplier and distributor management',
          'Dealer and retailer management',
        ],
      },
      {
        title: 'Orders and pricing',
        icon: 'ShoppingCart',
        text: 'Orders that apply the right price and scheme.',
        features: [
          'Purchase and sales orders',
          'Pricing and promotional schemes',
          'Sales returns',
          'Retailer order management',
        ],
      },
      {
        title: 'Warehouse and stock',
        icon: 'Warehouse',
        text: 'Stock by batch, expiry and location.',
        features: [
          'Warehouse management',
          'Batch and expiry management',
          'Stock transfers',
          'Inventory replenishment',
        ],
      },
      {
        title: 'Field sales and collections',
        icon: 'Truck',
        text: 'Plan the route, support the rep, collect the money.',
        features: [
          'Distribution planning',
          'Sales representative management',
          'Outstanding and collections',
          'Sales and distribution analytics',
        ],
      },
    ],
    challenges: [
      {
        title: 'Stock that expires on the shelf',
        text: 'Without batch and expiry tracking, old stock stays put until it has to be written off.',
      },
      {
        title: 'Schemes applied differently every time',
        text: 'Schemes worked out by hand lead to disputes with distributors and retailers.',
      },
      {
        title: 'Orders taken on paper',
        text: 'Retailer orders written in notebooks reach the warehouse late and incomplete.',
      },
      {
        title: 'Collections without a clear picture',
        text: 'Outstanding amounts across hundreds of retailers are hard to follow up.',
      },
    ],
    workflow: [
      {
        title: 'Procurement',
        icon: 'ShoppingCart',
        text: 'Raise purchase orders from replenishment needs and receive stock by batch.',
      },
      {
        title: 'Inventory',
        icon: 'Warehouse',
        text: 'Track stock by batch, expiry and warehouse, and transfer between locations.',
      },
      {
        title: 'Distribution',
        icon: 'Route',
        text: 'Take retailer orders, apply schemes and plan deliveries by route.',
      },
      {
        title: 'Collections',
        icon: 'HandCoins',
        text: 'Record payments and follow up outstanding balances by retailer and rep.',
      },
    ],
    industries: [
      { name: 'FMCG manufacturers', text: 'Secondary sales visibility and scheme control.' },
      { name: 'Distributors', text: 'Warehouse, orders and collections in one system.' },
      { name: 'Wholesalers', text: 'Fast order processing across a wide catalogue.' },
      { name: 'Retail supply chains', text: 'Replenishment and transfers across locations.' },
    ],
    benefits: {
      efficiency: 'Orders, schemes and invoices are processed without recalculating by hand.',
      workflows: 'From purchase to collection, each step picks up where the last one ended.',
      visibility: 'See stock, expiry, secondary sales and outstanding by territory.',
      scalability: 'Add warehouses, territories, reps and retailers as distribution expands.',
    },
    faqs: [
      {
        question: 'Does Trade26 track batches and expiry dates?',
        answer:
          'Yes. Stock is held by batch and expiry date in each warehouse, so near-expiry stock is visible before it becomes a loss.',
      },
      {
        question: 'How are promotional schemes handled?',
        answer:
          'Pricing and promotional schemes are set up centrally and applied to orders, so every invoice follows the same rules.',
      },
      {
        question: 'Can sales representatives use it in the field?',
        answer:
          'Sales representative management covers rep assignments, retailer orders and collections. We will show the field workflow during the demo.',
      },
      {
        question: 'Is Trade26 for manufacturers or distributors?',
        answer:
          'Both. Trade26 is designed for FMCG manufacturers, distributors, wholesalers and retail supply chains.',
      },
    ],
    seo: {
      title: 'Trade26 — FMCG and Distribution Management Software',
      description:
        'Trade26 by Tech26: FMCG distribution software for SKUs, warehouses, batch and expiry, schemes, retailer orders, sales reps and collections.',
    },
  },
  {
    slug: 'web26',
    summary:
      'Professional website design and development — corporate, e-commerce, restaurant, jewellery and portfolio sites, built and supported by Tech26.',
    description:
      'Professional, high-performance website development that gives businesses a premium digital presence. Web26 is a service: the Tech26 team designs, builds, launches and maintains your website for you.',
    highlights: [
      'Custom UI/UX design',
      'Responsive, SEO-ready development',
      'WhatsApp integration and ongoing support',
    ],
    modules: [
      {
        title: 'Websites we build',
        icon: 'LayoutTemplate',
        text: 'Sites designed around what your business needs them to do.',
        features: [
          'Corporate websites',
          'Business websites',
          'E-commerce websites',
          'Restaurant websites',
          'Jewellery websites',
          'Portfolio websites',
          'Landing pages',
          'Product showcase websites',
        ],
      },
      {
        title: 'Design and experience',
        icon: 'PenTool',
        text: 'Original design, with motion where it helps the story.',
        features: ['Custom UI/UX design', 'Premium website animations', 'Cinematic scrollytelling'],
      },
      {
        title: 'Development',
        icon: 'Code',
        text: 'Fast, responsive and easy to keep up to date.',
        features: [
          'Responsive web development',
          'Content management integration',
          'SEO optimisation',
          'WhatsApp integration',
        ],
      },
      {
        title: 'Launch and care',
        icon: 'LifeBuoy',
        text: 'Live, looked after and kept current.',
        features: ['Domain and hosting assistance', 'Website maintenance and support'],
      },
    ],
    challenges: [
      {
        title: 'A website that undersells the business',
        text: 'An outdated or template site makes a strong business look ordinary.',
      },
      {
        title: 'Slow, cramped pages on phones',
        text: 'Visitors on phones leave when pages are slow or hard to use.',
      },
      {
        title: 'Every change needs a developer',
        text: 'When updates depend on someone else, content quietly goes out of date.',
      },
      {
        title: 'Visitors who never get in touch',
        text: 'Without clear calls to action and WhatsApp contact, interested visitors leave without a word.',
      },
    ],
    workflow: [
      {
        title: 'Consultation',
        icon: 'MessageCircle',
        text: 'Understand your business, audience and goals, and agree the scope.',
      },
      {
        title: 'Design',
        icon: 'PenTool',
        text: 'Design the structure and screens, then refine them with your feedback.',
      },
      {
        title: 'Development',
        icon: 'Code',
        text: 'Build a responsive, fast, SEO-ready site with the content you need.',
      },
      {
        title: 'Launch',
        icon: 'Rocket',
        text: 'Set up the domain and hosting, go live and keep the site maintained.',
      },
    ],
    industries: [
      { name: 'Startups', text: 'A credible launch site and focused landing pages.' },
      { name: 'Small businesses', text: 'A professional presence that brings in enquiries.' },
      { name: 'Corporate companies', text: 'Structured corporate sites that are easy to update.' },
      { name: 'Restaurants and cafés', text: 'Menus, location and table booking enquiries.' },
      { name: 'Retailers and jewellers', text: 'Product showcases and online stores.' },
      { name: 'Professionals', text: 'Portfolios that present your work well.' },
    ],
    benefits: {
      efficiency:
        'With content management, your team updates pages without waiting on a developer.',
      workflows: 'One team handles design, development, domain, hosting and support.',
      visibility: 'SEO foundations and fast pages help customers find you, and stay.',
      scalability: 'Start with what you need now, then add pages, products or a store later.',
    },
    faqs: [
      {
        question: 'Is Web26 a website builder?',
        answer:
          'No. Web26 is a professional website design and development service: the Tech26 team designs and builds your site for you.',
      },
      {
        question: 'What kinds of websites do you build?',
        answer:
          'Corporate and business websites, e-commerce stores, restaurant and jewellery websites, portfolios, landing pages and product showcase sites.',
      },
      {
        question: 'Can we update the content ourselves?',
        answer:
          'Yes, if you want to. We can integrate a content management system so your team can edit pages, products or menus.',
      },
      {
        question: 'Do you help with the domain and hosting?',
        answer:
          'Yes. Domain and hosting assistance is part of the launch, and maintenance and support are available after go-live.',
      },
      {
        question: 'How much does a website cost?',
        answer:
          'Every site is scoped to its requirements, so we send a proposal after the consultation rather than a fixed price list.',
      },
    ],
    seo: {
      title: 'Web26 — Professional Website Design and Development',
      description:
        'Web26 by Tech26: professional website design and development for corporate, e-commerce, restaurant, jewellery and portfolio sites, with SEO and support.',
    },
  },
  {
    slug: 'pos26',
    summary:
      'Quick billing, barcode scanning, GST, payment recording and stock for shops, supermarkets, restaurants and cafés.',
    description:
      'A flexible, easy-to-use retail POS system for shops and businesses of every size — from the billing counter and payments to stock, customers and multi-store reports.',
    highlights: [
      'Quick billing with barcode scanning',
      'Cash, card and UPI payment recording',
      'Daily sales and cashier shift reports',
    ],
    modules: [
      {
        title: 'Billing counter',
        icon: 'ScanBarcode',
        text: 'Bills done in seconds, even with a queue.',
        features: [
          'Quick POS billing',
          'Barcode scanning',
          'GST calculations',
          'Discounts and promotions',
          'Invoice and receipt printing',
          'Thermal printer integration capability',
        ],
      },
      {
        title: 'Payments and returns',
        icon: 'CreditCard',
        text: 'Every payment and refund on record.',
        features: [
          'Cash, card and UPI payment recording',
          'Credit sales',
          'Sales returns and refunds',
          'Cashier shift management',
        ],
      },
      {
        title: 'Stock and purchasing',
        icon: 'Package',
        text: 'Shelves stocked with what actually sells.',
        features: [
          'Product and category management',
          'Inventory management',
          'Purchase management',
          'Expense tracking',
        ],
      },
      {
        title: 'Customers and insight',
        icon: 'ChartColumn',
        text: 'Know your regulars and your best hours.',
        features: [
          'Customer management',
          'Customer loyalty',
          'Daily sales reports',
          'Multi-store management',
          'Business analytics',
        ],
      },
    ],
    challenges: [
      {
        title: 'Queues at the counter',
        text: 'Slow billing and manual price lookups keep customers waiting.',
      },
      {
        title: 'A cash drawer that does not match',
        text: 'Without shift records, differences between the drawer and the day’s sales are hard to explain.',
      },
      {
        title: 'Stock-outs and overstock',
        text: 'When sales and stock are not linked, reordering is guesswork.',
      },
      {
        title: 'Regulars treated like strangers',
        text: 'Without customer records and loyalty, repeat customers get no reason to return.',
      },
    ],
    workflow: [
      {
        title: 'Product selection',
        icon: 'ScanBarcode',
        text: 'Scan a barcode or search to add items, with prices and offers applied.',
      },
      {
        title: 'Billing',
        icon: 'Calculator',
        text: 'GST, discounts and promotions are calculated on the bill.',
      },
      {
        title: 'Payment',
        icon: 'CreditCard',
        text: 'Record cash, card, UPI or credit against the bill.',
      },
      {
        title: 'Receipt',
        icon: 'Printer',
        text: 'Print the invoice or receipt, and update stock and sales reports.',
      },
    ],
    industries: [
      {
        name: 'Supermarkets and grocery shops',
        text: 'High-volume billing with barcode scanning.',
      },
      {
        name: 'Clothing and electronics stores',
        text: 'Returns, refunds and customer records.',
      },
      { name: 'Restaurants and cafés', text: 'Quick counter billing and daily sales.' },
      { name: 'General retail', text: 'Billing, stock and reports for any shop.' },
    ],
    benefits: {
      efficiency: 'Barcode scanning and quick billing keep the queue moving.',
      workflows: 'Billing, payments, returns and shifts follow one simple flow for every cashier.',
      visibility: 'Daily sales, payment modes and stock levels are visible without counting.',
      scalability: 'Add counters and stores, and see them together in one place.',
    },
    faqs: [
      {
        question: 'Does POS26 work with barcode scanners and thermal printers?',
        answer:
          'POS26 is designed for barcode scanning and has thermal printer integration capability. Tell us your hardware models when you request a demo and we will confirm compatibility.',
      },
      {
        question: 'Can it record UPI payments?',
        answer:
          'Yes. Cash, card and UPI payments are recorded against each bill, and credit sales are tracked to the customer.',
      },
      {
        question: 'Is POS26 suitable for restaurants and cafés?',
        answer:
          'POS26 supports quick counter billing for restaurants and cafés. If you need table or kitchen workflows, mention them in your demo request.',
      },
      {
        question: 'Can we run more than one store?',
        answer:
          'Yes. Multi-store management shows each store’s sales and stock, and all of them together.',
      },
    ],
    seo: {
      title: 'POS26 — Retail POS and Billing Software',
      description:
        'POS26 by Tech26: retail POS for quick billing, barcode scanning, GST, cash, card and UPI payment recording, inventory, loyalty and multi-store reports.',
    },
  },
]

const contentBySlug = Object.fromEntries(content.map((entry) => [entry.slug, entry]))

const availabilityFaq = (product) => ({
  question: `Is ${product.name} available now?`,
  answer:
    product.status === 'available'
      ? `Yes. ${product.name} is available. Request a demo to see it with your own workflows.`
      : `${product.name} is shown through a guided demo. Request one and we will walk you through it using your own workflows, and confirm availability and timelines for your business.`,
})

function build(summary) {
  const product = { ...summary, ...contentBySlug[summary.slug] }
  return {
    ...product,
    previews: productPreviews[product.slug] ?? [],
    features: product.modules.flatMap((module) => module.features),
    benefits: benefitThemes.map((theme) => ({ ...theme, text: product.benefits[theme.id] })),
    faqs: product.kind === 'service' ? product.faqs : [availabilityFaq(product), ...product.faqs],
    // A 1200 × 630 share card in public/og/. Set `ogImage: null` on a new
    // product to use the site's default card until one is made.
    ogImage: product.ogImage === undefined ? `/og/${product.slug}.png` : product.ogImage,
  }
}

export const products = productIndex.map(build)

export const getProduct = (slug) => products.find((product) => product.slug === slug)

/** Industries on the products page, each with the products that serve it. */
export const ecosystemIndustries = [
  { name: 'Jewellery and gold retail', products: ['jewel26', 'pos26', 'web26'] },
  { name: 'Manufacturing', products: ['core26', 'books26'] },
  { name: 'PGs, hostels and co-living', products: ['stay26'] },
  { name: 'Accounting practices', products: ['books26'] },
  { name: 'FMCG and distribution', products: ['trade26', 'books26'] },
  { name: 'Supermarkets and grocery', products: ['pos26', 'trade26'] },
  { name: 'Restaurants and cafés', products: ['pos26', 'web26'] },
  { name: 'Trading companies', products: ['core26', 'trade26', 'books26'] },
  { name: 'Startups and small businesses', products: ['web26', 'books26', 'pos26'] },
]

/** Why the products are worth a look, on the products page. */
export const ecosystemBenefits = [
  {
    title: 'Built around real operations',
    icon: 'Target',
    text: 'Each product starts from the daily work of an industry: the rate at a jewellery counter, a bed in a PG, a scheme in distribution.',
  },
  {
    title: 'Ready for Indian business',
    icon: 'Receipt',
    text: 'GST billing, UPI payment recording and daily metal rates are part of the products where they matter, not added later.',
  },
  {
    title: 'Room to grow',
    icon: 'TrendingUp',
    text: 'Multi-branch, multi-company and multi-store support lets the same product grow with your business.',
  },
  {
    title: 'One team behind every product',
    icon: 'Handshake',
    text: 'You speak with the Tech26 team that designs and builds the products, from your first demo onwards.',
  },
]
