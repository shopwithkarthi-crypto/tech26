import BrowserFrame from '@/components/ui/BrowserFrame.jsx'
import { cn } from '@/utils/cn.js'

/**
 * Illustrative application interfaces built from HTML and SVG — sharp at any
 * size, theme-aware and lightweight. Figures shown are sample data.
 */
const Pill = ({ children, tone = 'muted' }) => (
  <span
    className={cn(
      'inline-flex rounded-full px-2 py-0.5 text-[9px] font-medium',
      tone === 'ok' && 'bg-electric/15 text-electric',
      tone === 'warn' && 'bg-violet/15 text-violet',
      tone === 'muted' && 'bg-fg/8 text-muted',
    )}
  >
    {children}
  </span>
)

const Stat = ({ label, value, accent }) => (
  <div className="rounded-lg border border-line bg-bg/40 p-2.5">
    <p className="text-[9px] text-muted">{label}</p>
    <p className={cn('mt-1 font-display text-sm font-semibold', accent && 'text-accent')}>
      {value}
    </p>
  </div>
)

function Ledger() {
  const rows = [
    ['02 Dec', 'Client payment — Arora Traders', '+ 1,24,000', 'Matched', 'ok'],
    ['02 Dec', 'Office rent — December', '− 85,000', 'Matched', 'ok'],
    ['03 Dec', 'NEFT 4471 — unknown payee', '− 12,450', 'Review', 'warn'],
    ['04 Dec', 'GST payment — Q3', '− 46,300', 'Matched', 'ok'],
    ['04 Dec', 'UPI collection batch', '+ 18,720', 'Suggested', 'muted'],
  ]
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Receivables" value="₹ 4.82 L" />
        <Stat label="Payables" value="₹ 2.15 L" />
        <Stat label="To review" value="3 entries" accent />
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-line">
        {rows.map(([date, text, amount, status, tone], index) => (
          <div
            key={text}
            className={cn(
              'grid grid-cols-[minmax(0,1fr)_4.25rem_3.75rem] items-center gap-2 px-2.5 py-2 text-[9.5px] sm:grid-cols-[3rem_minmax(0,1fr)_4.5rem_4rem]',
              index % 2 === 0 && 'bg-bg/30',
            )}
          >
            <span className="hidden text-muted sm:block">{date}</span>
            <span className="truncate">{text}</span>
            <span className="text-right font-mono">{amount}</span>
            <span className="text-right">
              <Pill tone={tone}>{status}</Pill>
            </span>
          </div>
        ))}
      </div>
    </>
  )
}

function Jewellery() {
  const tags = [
    ['TG-2041', 'Bangle', '22K', '24.380 g'],
    ['TG-2042', 'Necklace', '22K', '38.120 g'],
    ['TG-2047', 'Ring', '18K', '4.260 g'],
    ['TG-2050', 'Chain', '22K', '12.940 g'],
  ]
  return (
    <>
      <div className="flex items-center justify-between rounded-lg border border-line bg-bg/40 p-2.5">
        <div>
          <p className="text-[9px] text-muted">Today’s rate, 22K per gram</p>
          <p className="font-display text-sm font-semibold">₹ 7,180</p>
        </div>
        <Pill tone="ok">Updated 10:05</Pill>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {tags.map(([tag, item, purity, weight]) => (
          <div key={tag} className="rounded-lg border border-line p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-muted">{tag}</span>
              <Pill>{purity}</Pill>
            </div>
            <p className="mt-2 text-[11px] font-medium">{item}</p>
            <p className="font-mono text-[10px] text-accent">{weight}</p>
          </div>
        ))}
      </div>
    </>
  )
}

function Erp() {
  const modules = ['Inventory', 'Purchasing', 'Sales', 'Accounts', 'Transfers', 'Reports']
  const bars = [42, 58, 50, 72, 64, 86, 78]
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        {modules.map((module, index) => (
          <div
            key={module}
            className={cn(
              'rounded-lg border p-2.5 text-[10px]',
              index === 0 ? 'border-accent/50 bg-accent/10' : 'border-line',
            )}
          >
            <span
              className={cn('mb-2 block size-3 rounded', index === 0 ? 'bg-accent' : 'bg-fg/15')}
            />
            {module}
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-2.5">
        <p className="text-[9px] text-muted">Branch sales, last 7 days</p>
        <div className="mt-2 flex h-16 items-end gap-1.5">
          {bars.map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t bg-gradient-to-t from-primary to-electric"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </>
  )
}

function Freight() {
  const shipments = [
    ['SHP-1182', 'Chennai → Dubai', 'In transit', 'ok'],
    ['SHP-1187', 'Mumbai → Rotterdam', 'Customs', 'warn'],
    ['SHP-1190', 'Nhava Sheva → Singapore', 'Booked', 'muted'],
  ]
  return (
    <>
      <div className="relative h-24 overflow-hidden rounded-lg border border-line bg-bg/40">
        <svg viewBox="0 0 300 100" className="h-full w-full" fill="none">
          <path
            d="M30 70 C 90 20, 160 20, 210 45"
            stroke="#4388FF"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          <path
            d="M30 70 C 100 90, 200 90, 270 60"
            stroke="#7C3AED"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          {[
            [30, 70],
            [210, 45],
            [270, 60],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="4"
              fill="var(--c-bg)"
              stroke="#4388FF"
              strokeWidth="1.5"
            />
          ))}
          <circle cx="150" cy="31" r="3" fill="#4388FF" />
        </svg>
      </div>
      <div className="mt-3 space-y-1.5">
        {shipments.map(([id, lane, status, tone]) => (
          <div
            key={id}
            className="flex items-center justify-between rounded-lg border border-line px-2.5 py-2 text-[10px]"
          >
            <span className="font-mono text-muted">{id}</span>
            <span className="min-w-0 flex-1 truncate px-3">{lane}</span>
            <Pill tone={tone}>{status}</Pill>
          </div>
        ))}
      </div>
    </>
  )
}

function Automation() {
  const steps = ['Form submitted', 'Manager approval', 'Create invoice', 'Notify on WhatsApp']
  return (
    <div className="flex flex-col items-stretch gap-1.5">
      {steps.map((step, index) => (
        <div key={step}>
          <div
            className={cn(
              'flex items-center gap-2.5 rounded-lg border p-2.5 text-[10.5px]',
              index === 1 ? 'border-accent/50 bg-accent/10' : 'border-line bg-bg/30',
            )}
          >
            <span
              className={cn(
                'grid size-5 place-items-center rounded-md font-mono text-[9px]',
                index === 1 ? 'bg-accent text-white' : 'bg-fg/10 text-muted',
              )}
            >
              {index + 1}
            </span>
            {step}
            {index === 1 ? (
              <span className="ml-auto">
                <Pill tone="warn">Waiting</Pill>
              </span>
            ) : null}
          </div>
          {index < steps.length - 1 ? (
            <span className="ml-5 block h-2.5 w-px bg-line-strong" />
          ) : null}
        </div>
      ))}
    </div>
  )
}

function Assistant() {
  return (
    <div className="flex flex-col gap-2.5 text-[10.5px]">
      <div className="ml-auto max-w-[78%] rounded-xl rounded-br-sm bg-primary px-3 py-2 text-white">
        What is our refund window for annual plans?
      </div>
      <div className="max-w-[86%] rounded-xl rounded-bl-sm border border-line bg-bg/40 px-3 py-2">
        Annual plans can be refunded within 30 days of purchase, pro-rated after the first month.
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Pill tone="ok">Billing policy, §4.2</Pill>
          <Pill>Plans FAQ</Pill>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-muted">
        <span className="flex-1">Ask about policies, orders or customers…</span>
        <span className="size-4 rounded-md bg-accent" />
      </div>
    </div>
  )
}

function Saas() {
  const tenants = [
    ['Northwind Studio', 'Growth', 'ok'],
    ['Bluebay Clinics', 'Starter', 'muted'],
    ['Kite Logistics', 'Enterprise', 'warn'],
  ]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_5rem] gap-3 sm:grid-cols-[minmax(0,1fr)_6rem]">
      <div className="space-y-1.5">
        {tenants.map(([name, plan, tone]) => (
          <div
            key={name}
            className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2 text-[10px]"
          >
            <span className="size-4 rounded-md bg-gradient-to-br from-electric to-violet" />
            <span className="min-w-0 flex-1 truncate">{name}</span>
            <Pill tone={tone}>{plan}</Pill>
          </div>
        ))}
      </div>
      <div className="grid place-items-center rounded-lg border border-line">
        <svg viewBox="0 0 42 42" className="size-16 -rotate-90">
          <circle cx="21" cy="21" r="15.9" fill="none" stroke="var(--c-line)" strokeWidth="5" />
          <circle
            cx="21"
            cy="21"
            r="15.9"
            fill="none"
            stroke="#4388FF"
            strokeWidth="5"
            strokeDasharray="55 45"
          />
          <circle
            cx="21"
            cy="21"
            r="15.9"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="5"
            strokeDasharray="25 75"
            strokeDashoffset="-55"
          />
        </svg>
      </div>
    </div>
  )
}

const screens = {
  ledger: { title: 'Bank reconciliation', url: 'ledger.app', Body: Ledger },
  jewellery: { title: 'Stock and rates', url: 'jewel.app', Body: Jewellery },
  erp: { title: 'Operations overview', url: 'erp.app', Body: Erp },
  freight: { title: 'Shipments', url: 'freight.app', Body: Freight },
  automation: { title: 'Purchase approval workflow', url: 'flows.app', Body: Automation },
  assistant: { title: 'Knowledge assistant', url: 'assistant.app', Body: Assistant },
  saas: { title: 'Workspaces', url: 'console.app', Body: Saas },
}

export default function ProductMockup({ variant, className }) {
  const screen = screens[variant] ?? screens.ledger
  const { Body } = screen
  return (
    <BrowserFrame url={screen.url} className={className}>
      <div className="grid text-fg sm:grid-cols-[2.75rem_minmax(0,1fr)]">
        <div
          className="hidden flex-col items-center gap-2.5 border-r border-line py-4 sm:flex"
          aria-hidden="true"
        >
          <span className="size-5 rounded-md bg-gradient-to-br from-electric to-violet" />
          {[0, 1, 2, 3].map((item) => (
            <span
              key={item}
              className={cn('size-4 rounded', item === 0 ? 'bg-accent/30' : 'bg-fg/10')}
            />
          ))}
        </div>
        <div className="min-w-0 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-[12px] font-semibold">{screen.title}</p>
            <span className="h-5 w-16 rounded-md bg-fg/8" />
          </div>
          <Body />
        </div>
      </div>
    </BrowserFrame>
  )
}
