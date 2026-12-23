/**
 * Illustrative product screens. Every figure, name and number here is sample
 * data for concept previews — the interface always labels them as concepts.
 *
 * Screen kinds (rendered by components/products/ProductPreview.jsx):
 *   dashboard    kpis, a chart (bars, line or grid) and a short list
 *   transaction  a document with line items and a summary
 *   report       a table with a breakdown
 *   mobile       a phone screen with a highlight and a list
 *   site         a website concept (Web26)
 *   site-mobile  a website concept on a phone (Web26)
 *
 * List rows are [primary, secondary, value, status]. Status words are toned
 * automatically (see `statusTone` in ProductPreview).
 */
export const productPreviews = {
  jewel26: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      kind: 'dashboard',
      title: 'Showroom overview',
      period: 'Today',
      strip: [
        ['24K', '₹ 7,830/g'],
        ['22K', '₹ 7,180/g'],
        ['Silver', '₹ 96/g'],
      ],
      kpis: [
        ['Sales today', '₹ 8.46 L'],
        ['Gold in stock', '12.84 kg'],
        ['Old gold received', '186.2 g'],
      ],
      chart: {
        kind: 'bars',
        title: 'Sales by category',
        labels: ['Rings', 'Chains', 'Bangles', 'Necklaces', 'Coins'],
        values: [42, 68, 55, 86, 30],
      },
      list: {
        title: 'Recent bills',
        rows: [
          ['INV-2041', 'Bangle, 22K, 24.38 g', '₹ 1,92,460', 'Paid'],
          ['INV-2042', 'Chain, 22K, 12.94 g', '₹ 1,01,180', 'Paid'],
          ['INV-2043', 'Ring, 18K, 4.26 g', '₹ 31,920', 'Credit'],
        ],
      },
    },
    {
      id: 'billing',
      label: 'Billing',
      kind: 'transaction',
      title: 'Sales bill',
      number: 'INV-2044',
      meta: [
        ['Customer', 'Walk-in'],
        ['Rate, 22K', '₹ 7,180/g'],
        ['Date', 'Today'],
      ],
      columns: ['Item', 'Weight', 'Amount'],
      lines: [
        ['Necklace 22K, TG-2047', '38.120 g', '₹ 2,73,702'],
        ['Making charges, 12%', '', '₹ 32,844'],
        ['Old gold exchange', '8.400 g', '− ₹ 56,100'],
      ],
      summary: [
        ['GST 3%', '₹ 9,196'],
        ['Total', '₹ 2,59,642'],
      ],
      action: 'Save and print',
    },
    {
      id: 'reports',
      label: 'Reports',
      kind: 'report',
      title: 'Stock summary',
      period: 'All branches',
      columns: ['Metal', 'Pieces', 'Weight'],
      rows: [
        ['Gold 22K', '1,284', '10.42 kg'],
        ['Gold 18K', '362', '2.42 kg'],
        ['Silver', '2,140', '48.60 kg'],
        ['Platinum', '58', '0.61 kg'],
        ['Diamond jewellery', '214', '1,086 ct'],
      ],
      breakdown: {
        title: 'Stock value by branch',
        items: [
          ['Main showroom', 46],
          ['Branch 2', 31],
          ['Branch 3', 23],
        ],
      },
    },
    {
      id: 'mobile',
      label: 'Mobile',
      kind: 'mobile',
      title: 'Today',
      highlight: { label: '22K gold rate', value: '₹ 7,180/g', note: 'Updated 10:05' },
      items: [
        ['Custom order 318', 'Ready for fitting', 'Due Fri'],
        ['Repair 522', 'Polishing', 'In progress'],
        ['Old gold 77', 'Tested at 91.6%', 'Received'],
      ],
      action: 'New bill',
    },
  ],

  core26: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      kind: 'dashboard',
      title: 'Operations overview',
      period: 'This month',
      kpis: [
        ['Open sales orders', '128'],
        ['Work orders running', '34'],
        ['Quality pass rate', '97.8%'],
      ],
      chart: {
        kind: 'line',
        title: 'Production output, last 8 weeks',
        values: [62, 70, 66, 78, 74, 85, 82, 90],
      },
      list: {
        title: 'Waiting for approval',
        rows: [
          ['PO-7781', 'Steel coils, 12 t', '₹ 8.40 L', 'Pending'],
          ['PO-7784', 'Packaging material', '₹ 1.20 L', 'Pending'],
          ['JW-219', 'Job work, plating', '₹ 64,000', 'Approved'],
        ],
      },
    },
    {
      id: 'work-order',
      label: 'Work order',
      kind: 'transaction',
      title: 'Work order',
      number: 'WO-4410',
      meta: [
        ['Product', 'Pump housing A-200'],
        ['Quantity', '500 units'],
        ['Due', '12 Jan'],
      ],
      columns: ['Material', 'Required', 'Issued'],
      lines: [
        ['Cast iron blank', '500', '500'],
        ['Gasket set', '500', '320'],
        ['Fastener kit', '2,000', '2,000'],
      ],
      summary: [
        ['Stage', 'Machining'],
        ['Progress', '64%'],
      ],
      action: 'Release to floor',
    },
    {
      id: 'reports',
      label: 'Reports',
      kind: 'report',
      title: 'Material requirements',
      period: 'Next 4 weeks',
      columns: ['Item', 'Needed', 'In stock', 'To buy'],
      rows: [
        ['Cast iron blank', '2,400', '1,850', '550'],
        ['Gasket set', '2,400', '900', '1,500'],
        ['Fastener kit', '9,600', '10,200', '0'],
        ['Paint, grey', '180 L', '60 L', '120 L'],
      ],
      breakdown: {
        title: 'Open orders by plant',
        items: [
          ['Plant 1', 58],
          ['Plant 2', 42],
        ],
      },
    },
    {
      id: 'mobile',
      label: 'Mobile',
      kind: 'mobile',
      title: 'Approvals',
      highlight: { label: 'Waiting for you', value: '6 approvals', note: '2 above ₹ 5 L' },
      items: [
        ['PO-7781', 'Steel coils, 12 t', '₹ 8.40 L'],
        ['QC hold, batch 88', 'Machining', 'Review'],
        ['JW-221', 'Job work, powder coat', 'Pending'],
      ],
      action: 'Review all',
    },
  ],

  stay26: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      kind: 'dashboard',
      title: 'Occupancy',
      period: 'All properties',
      kpis: [
        ['Beds occupied', '212 / 240'],
        ['Rent due this week', '₹ 3.86 L'],
        ['Open complaints', '7'],
      ],
      chart: {
        kind: 'grid',
        title: 'Block B, floor 2',
        // o = occupied, v = vacant, r = reserved
        cells: 'oooovoooroooovooooooroovoooo',
      },
      list: {
        title: 'Rent reminders',
        rows: [
          ['Room 204, bed B', 'Due 5 Jan', '₹ 9,500', 'Due'],
          ['Room 112, bed A', 'Paid today', '₹ 8,000', 'Paid'],
          ['Room 301, bed C', 'Due 5 Jan', '₹ 9,500', 'Due'],
        ],
      },
    },
    {
      id: 'onboarding',
      label: 'Onboarding',
      kind: 'transaction',
      title: 'Tenant onboarding',
      number: 'T-0482',
      meta: [
        ['Property', 'Block B'],
        ['Bed', 'Room 204, bed B'],
        ['Move-in', '2 Jan'],
      ],
      columns: ['Item', 'Status', 'Amount'],
      lines: [
        ['ID proof', 'Verified', ''],
        ['Security deposit', 'Received', '₹ 19,000'],
        ['First month’s rent', 'Received', '₹ 9,500'],
      ],
      summary: [
        ['Electricity', 'Metered'],
        ['Total received', '₹ 28,500'],
      ],
      action: 'Allocate bed',
    },
    {
      id: 'reports',
      label: 'Reports',
      kind: 'report',
      title: 'Monthly collections',
      period: 'December',
      columns: ['Property', 'Billed', 'Collected', 'Due'],
      rows: [
        ['Block A', '₹ 5.20 L', '₹ 4.96 L', '₹ 24,000'],
        ['Block B', '₹ 4.75 L', '₹ 4.41 L', '₹ 34,000'],
        ['Block C', '₹ 3.80 L', '₹ 3.62 L', '₹ 18,000'],
        ['Annex', '₹ 1.90 L', '₹ 1.71 L', '₹ 19,000'],
      ],
      breakdown: {
        title: 'Billed by charge',
        items: [
          ['Rent', 82],
          ['Electricity', 12],
          ['Other', 6],
        ],
      },
    },
    {
      id: 'mobile',
      label: 'Tenant portal',
      kind: 'mobile',
      title: 'My stay',
      highlight: { label: 'Rent due 5 Jan', value: '₹ 9,500', note: 'Includes electricity ₹ 640' },
      items: [
        ['Wi-Fi not working', 'Raised yesterday', 'In progress'],
        ['November rent', 'Paid on 3 Dec', '₹ 9,360'],
        ['Visitor pass', 'Saturday, 4 pm', 'Approved'],
      ],
      action: 'Raise a request',
    },
  ],

  books26: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      kind: 'dashboard',
      title: 'Financial overview',
      period: 'This quarter',
      kpis: [
        ['Receivables', '₹ 14.2 L'],
        ['Payables', '₹ 6.8 L'],
        ['Cash and bank', '₹ 22.5 L'],
      ],
      chart: {
        kind: 'line',
        title: 'Net profit, last 6 months',
        values: [40, 52, 48, 61, 58, 72],
      },
      list: {
        title: 'Overdue invoices',
        rows: [
          ['INV-1182', '61–90 days', '₹ 1,24,000', 'Overdue'],
          ['INV-1197', '31–60 days', '₹ 86,500', 'Overdue'],
          ['INV-1204', '0–30 days', '₹ 42,300', 'Due'],
        ],
      },
    },
    {
      id: 'invoice',
      label: 'GST invoice',
      kind: 'transaction',
      title: 'Tax invoice',
      number: 'INV-1215',
      meta: [
        ['Customer', 'Customer A'],
        ['Place of supply', 'Karnataka'],
        ['Date', 'Today'],
      ],
      columns: ['Item', 'Qty', 'Amount'],
      lines: [
        ['Consulting services', '1', '₹ 60,000'],
        ['Annual support', '1', '₹ 24,000'],
        ['Training session', '2', '₹ 16,000'],
      ],
      summary: [
        ['CGST 9%', '₹ 9,000'],
        ['SGST 9%', '₹ 9,000'],
        ['Total', '₹ 1,18,000'],
      ],
      action: 'Save invoice',
    },
    {
      id: 'reports',
      label: 'Reports',
      kind: 'report',
      title: 'Profit and loss',
      period: 'April to December',
      columns: ['Account', 'This year', 'Last year'],
      rows: [
        ['Revenue', '₹ 1.42 Cr', '₹ 1.18 Cr'],
        ['Cost of sales', '₹ 0.86 Cr', '₹ 0.74 Cr'],
        ['Gross profit', '₹ 0.56 Cr', '₹ 0.44 Cr'],
        ['Operating expenses', '₹ 0.31 Cr', '₹ 0.27 Cr'],
        ['Net profit', '₹ 0.25 Cr', '₹ 0.17 Cr'],
      ],
      breakdown: {
        title: 'Operating expenses',
        items: [
          ['Salaries', 48],
          ['Rent', 22],
          ['Marketing', 14],
          ['Other', 16],
        ],
      },
    },
    {
      id: 'mobile',
      label: 'Mobile',
      kind: 'mobile',
      title: 'Bank reconciliation',
      highlight: { label: 'Unmatched entries', value: '4', note: 'Current account' },
      items: [
        ['NEFT, Customer A', 'Matched to INV-1182', '+ ₹ 1,24,000'],
        ['Office rent', 'Matched', '− ₹ 85,000'],
        ['UPI collection', 'Suggested match', '+ ₹ 18,720'],
      ],
      action: 'Match entries',
    },
  ],

  trade26: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      kind: 'dashboard',
      title: 'Distribution overview',
      period: 'This week',
      kpis: [
        ['Retailer orders', '1,284'],
        ['Outstanding', '₹ 18.6 L'],
        ['Expiring in 30 days', '46 SKUs'],
      ],
      chart: {
        kind: 'bars',
        title: 'Secondary sales by territory',
        labels: ['North', 'South', 'East', 'West', 'Central'],
        values: [64, 88, 52, 76, 58],
      },
      list: {
        title: 'Orders to dispatch',
        rows: [
          ['SO-9921', 'Retailer 214, route 6', '₹ 48,200', 'Packed'],
          ['SO-9926', 'Retailer 87, route 2', '₹ 22,750', 'Picking'],
          ['SO-9930', 'Retailer 412, route 6', '₹ 61,400', 'Scheme'],
        ],
      },
    },
    {
      id: 'order',
      label: 'Retailer order',
      kind: 'transaction',
      title: 'Retailer order',
      number: 'SO-9934',
      meta: [
        ['Retailer', 'Retailer 214'],
        ['Route', 'Route 6'],
        ['Sales rep', 'Rep 12'],
      ],
      columns: ['SKU', 'Qty', 'Amount'],
      lines: [
        ['Biscuits 200 g, case', '12', '₹ 14,400'],
        ['Tea 500 g, case', '6', '₹ 21,600'],
        ['Scheme: buy 10, get 1', '1 free', '₹ 0'],
      ],
      summary: [
        ['Trade discount', '− ₹ 1,800'],
        ['Total', '₹ 34,200'],
      ],
      action: 'Confirm order',
    },
    {
      id: 'reports',
      label: 'Batch and expiry',
      kind: 'report',
      title: 'Batch and expiry',
      period: 'Warehouse 1',
      columns: ['SKU', 'Batch', 'Expiry', 'Qty'],
      rows: [
        ['Juice 1 L', 'J0912', 'Jan', '180'],
        ['Biscuits 200 g', 'B2418', 'Feb', '420'],
        ['Tea 500 g', 'T7741', 'Aug', '960'],
        ['Soap 100 g', 'S5520', 'Nov', '1,240'],
      ],
      breakdown: {
        title: 'Stock by location',
        items: [
          ['Warehouse 1', 54],
          ['Warehouse 2', 31],
          ['Depot', 15],
        ],
      },
    },
    {
      id: 'mobile',
      label: 'Mobile',
      kind: 'mobile',
      title: 'Today’s route',
      highlight: { label: 'Route 6', value: '18 retailers', note: '11 visited' },
      items: [
        ['Retailer 214', 'Order ₹ 34,200', 'Visited'],
        ['Retailer 220', 'Collect ₹ 12,800', 'Due'],
        ['Retailer 231', 'Last order 9 days ago', 'Next'],
      ],
      action: 'New order',
    },
  ],

  web26: [
    {
      id: 'corporate',
      label: 'Corporate',
      kind: 'site',
      layout: 'split',
      title: 'Corporate website',
      brand: 'Your Company',
      nav: ['About', 'Services', 'Contact'],
      headline: 'Engineering that keeps industry moving.',
      text: 'Precision components and services for manufacturers.',
      action: 'Request a quote',
    },
    {
      id: 'store',
      label: 'E-commerce',
      kind: 'site',
      layout: 'shop',
      title: 'E-commerce website',
      brand: 'Your Store',
      nav: ['New', 'Women', 'Men', 'Cart'],
      headline: 'New season, handpicked.',
      text: 'Free delivery on your first order.',
      action: 'Shop now',
      products: [
        ['Linen shirt', '₹ 1,890'],
        ['Canvas tote', '₹ 990'],
        ['Leather sandals', '₹ 2,450'],
      ],
    },
    {
      id: 'restaurant',
      label: 'Restaurant',
      kind: 'site',
      layout: 'menu',
      title: 'Restaurant website',
      brand: 'Your Restaurant',
      nav: ['Menu', 'Visit', 'Book'],
      headline: 'Wood-fired, every evening.',
      text: 'Open from 6 pm. Walk in or book a table.',
      action: 'Book a table',
      menu: [
        ['Smoked paneer tikka', '₹ 380'],
        ['Wood-fired margherita', '₹ 450'],
        ['Filter coffee tiramisu', '₹ 290'],
      ],
    },
    {
      id: 'mobile',
      label: 'Mobile',
      kind: 'site-mobile',
      title: 'Jewellery website on a phone',
      brand: 'Your Jewellers',
      headline: 'Crafted to be worn for years.',
      text: 'Bridal, daily wear and custom designs.',
      action: 'Chat on WhatsApp',
    },
  ],

  pos26: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      kind: 'dashboard',
      title: 'Store dashboard',
      period: 'Today',
      kpis: [
        ['Sales today', '₹ 1,86,420'],
        ['Bills', '412'],
        ['Average bill', '₹ 452'],
      ],
      chart: {
        kind: 'bars',
        title: 'Sales by hour',
        labels: ['9', '11', '13', '15', '17', '19', '21'],
        values: [20, 45, 62, 40, 58, 92, 70],
      },
      list: {
        title: 'Payment modes',
        rows: [
          ['UPI', '218 bills', '₹ 92,140'],
          ['Cash', '146 bills', '₹ 61,380'],
          ['Card', '48 bills', '₹ 32,900'],
        ],
      },
    },
    {
      id: 'billing',
      label: 'Billing',
      kind: 'transaction',
      title: 'Billing counter',
      number: 'Bill 0412',
      meta: [
        ['Counter', '2'],
        ['Shift', 'B'],
        ['Customer', 'Loyalty member'],
      ],
      columns: ['Item', 'Qty', 'Amount'],
      lines: [
        ['Basmati rice 5 kg', '1', '₹ 640'],
        ['Sunflower oil 1 L', '2', '₹ 290'],
        ['Detergent 2 kg', '1', '₹ 410'],
      ],
      summary: [
        ['GST', '₹ 62'],
        ['Loyalty discount', '− ₹ 40'],
        ['Total', '₹ 1,362'],
      ],
      action: 'Record payment',
    },
    {
      id: 'reports',
      label: 'Reports',
      kind: 'report',
      title: 'Daily sales report',
      period: 'Today',
      columns: ['Category', 'Bills', 'Sales'],
      rows: [
        ['Grocery', '236', '₹ 84,300'],
        ['Household', '72', '₹ 47,880'],
        ['Personal care', '88', '₹ 31,760'],
        ['Beverages', '64', '₹ 22,480'],
      ],
      breakdown: {
        title: 'Payment modes',
        items: [
          ['UPI', 49],
          ['Cash', 33],
          ['Card', 18],
        ],
      },
    },
    {
      id: 'mobile',
      label: 'Mobile',
      kind: 'mobile',
      title: 'Owner view',
      highlight: { label: 'Sales today, 3 stores', value: '₹ 4,92,800', note: 'Store 1 leads' },
      items: [
        ['Store 1', '168 bills', '₹ 1,86,420'],
        ['Store 2', '131 bills', '₹ 1,58,200'],
        ['Store 3', '109 bills', '₹ 1,48,180'],
      ],
      action: 'Open reports',
    },
  ],
}
