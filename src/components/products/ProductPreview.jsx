import { motion, useReducedMotion } from 'motion/react'
import { ProductMark } from './ProductLogo.jsx'
import { productStyle } from '@/data/products.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

/**
 * Illustrative product screens, drawn in HTML and SVG from the data in
 * `data/productPreviews.js`: sharp at any size, theme-aware and light. Each
 * preview is one image to assistive technology, described as a concept with
 * sample data. Layout follows the preview's own width (container queries),
 * so the same screen works in a narrow card and a wide hero.
 */
const OK = ['Paid', 'Approved', 'Received', 'Verified', 'Matched', 'Packed', 'Visited', 'Ready']
const WARN = ['Due', 'Pending', 'Overdue', 'Credit', 'Review', 'In progress', 'Picking', 'Next']

const statusTone = (text = '') => {
  if (OK.some((word) => text.startsWith(word))) return 'ok'
  if (WARN.some((word) => text.startsWith(word))) return 'warn'
  return 'muted'
}

function Pill({ children, tone = statusTone(children) }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 whitespace-nowrap rounded-full border px-1.5 py-px text-[8.5px] font-medium leading-[1.5]',
        // An outline, not a tint, so the accent text keeps its contrast.
        tone === 'ok' && 'border-product/45 text-product-ink',
        tone === 'warn' && 'border-transparent bg-amber-500/15 text-amber-800 dark:text-amber-300',
        tone === 'muted' && 'border-transparent bg-fg/8 text-fg/75',
      )}
    >
      {children}
    </span>
  )
}

function useReveal() {
  const reducedMotion = useReducedMotion()
  return (initial, animate, delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial,
          whileInView: animate,
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.9, ease: easing.outExpo, delay },
        }
}

/* ------------------------------------------------------------------ */
/* Charts                                                               */
/* ------------------------------------------------------------------ */
function Bars({ chart }) {
  const reveal = useReveal()
  const peak = Math.max(...chart.values)
  return (
    <div>
      <div className="flex h-[4.5rem] items-end gap-1.5">
        {chart.values.map((value, index) => (
          <motion.span
            key={index}
            className={cn(
              'block flex-1 origin-bottom rounded-t-[3px]',
              value === peak ? 'bg-product' : 'bg-product/30',
            )}
            style={{ height: `${value}%` }}
            {...reveal({ scaleY: 0 }, { scaleY: 1 }, 0.08 + index * 0.05)}
          />
        ))}
      </div>
      {chart.labels ? (
        <div className="mt-1 flex gap-1.5">
          {chart.labels.map((label) => (
            <span key={label} className="flex-1 truncate text-center text-[8px] text-muted">
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function Line({ chart }) {
  const reveal = useReveal()
  const { values } = chart
  const max = Math.max(...values)
  const min = Math.min(...values)
  const points = values.map((value, index) => [
    (index / (values.length - 1)) * 200,
    56 - ((value - min) / (max - min || 1)) * 46,
  ])
  const line = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ')
  const [lastX, lastY] = points[points.length - 1]
  return (
    <svg viewBox="0 0 200 60" className="h-[4.5rem] w-full overflow-visible" fill="none">
      {[14, 30, 46].map((y) => (
        <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="var(--c-line)" strokeWidth="1" />
      ))}
      <motion.path
        d={`${line} L200 60 L0 60 Z`}
        fill="var(--p-accent)"
        fillOpacity="0.14"
        {...reveal({ opacity: 0 }, { opacity: 1 }, 0.3)}
      />
      <motion.path
        d={line}
        stroke="var(--p-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        {...reveal({ pathLength: 0 }, { pathLength: 1 }, 0.1)}
      />
      <circle
        cx={lastX}
        cy={lastY}
        r="3.2"
        fill="var(--c-bg)"
        stroke="var(--p-accent)"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function Beds({ chart }) {
  return (
    <div>
      <div className="grid grid-cols-7 gap-1">
        {[...chart.cells].map((cell, index) => (
          <span
            key={index}
            className={cn(
              'block h-3.5 rounded-[3px]',
              cell === 'o' && 'bg-product/75',
              cell === 'r' && 'bg-product/25',
              cell === 'v' && 'border border-dashed border-line-strong',
            )}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[8px] text-muted">
        <span className="inline-flex items-center gap-1">
          <span className="size-2 rounded-[2px] bg-product/75" /> Occupied
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="size-2 rounded-[2px] bg-product/25" /> Reserved
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="size-2 rounded-[2px] border border-dashed border-line-strong" /> Vacant
        </span>
      </div>
    </div>
  )
}

const charts = { bars: Bars, line: Line, grid: Beds }

/* ------------------------------------------------------------------ */
/* Desktop screens                                                      */
/* ------------------------------------------------------------------ */
function Panel({ title, children, className }) {
  return (
    <div className={cn('min-w-0 rounded-lg border border-line bg-bg/40 p-2.5', className)}>
      {title ? <p className="mb-2 truncate text-[9px] text-muted">{title}</p> : null}
      {children}
    </div>
  )
}

function Dashboard({ screen, compact }) {
  const Chart = charts[screen.chart.kind] ?? Bars
  return (
    <>
      {screen.strip ? (
        <div className="mb-2 flex gap-1.5 overflow-hidden">
          {screen.strip.map(([label, value]) => (
            <span
              key={label}
              className="inline-flex shrink-0 items-baseline gap-1 rounded-md border border-line px-1.5 py-1 text-[8.5px]"
            >
              <span className="text-muted">{label}</span>
              <span className="font-mono text-fg">{value}</span>
            </span>
          ))}
        </div>
      ) : null}
      <div className="grid grid-cols-3 gap-1.5 @md:gap-2">
        {screen.kpis.map(([label, value], index) => (
          <div key={label} className="min-w-0 rounded-lg border border-line bg-bg/40 p-2">
            <p className="truncate text-[8.5px] text-muted">{label}</p>
            <p
              className={cn(
                'mt-1 truncate font-display text-[11.5px] font-semibold tracking-[-0.01em] @md:text-[13px]',
                index === 0 && 'text-product-ink',
              )}
            >
              {value}
            </p>
          </div>
        ))}
      </div>
      <div
        className={cn(
          'mt-2 grid gap-2',
          !compact && '@lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]',
        )}
      >
        <Panel title={screen.chart.title}>
          <Chart chart={screen.chart} />
        </Panel>
        {compact ? null : (
          <Panel title={screen.list.title}>
            <ul className="space-y-1">
              {screen.list.rows.map(([primary, secondary, value, status]) => (
                <li
                  key={primary}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 rounded-md px-1 py-1 text-[9px] odd:bg-fg/[0.03]"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{primary}</span>
                    <span className="block truncate text-[8.5px] text-muted">{secondary}</span>
                  </span>
                  <span className="flex flex-col items-end gap-0.5">
                    <span className="font-mono text-[9px]">{value}</span>
                    {status ? <Pill>{status}</Pill> : null}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </>
  )
}

function Transaction({ screen }) {
  const last = screen.summary.length - 1
  return (
    <div className="rounded-lg border border-line bg-bg/40 p-2.5 @md:p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[9.5px] text-muted">{screen.number}</span>
        <Pill tone="muted">Draft</Pill>
      </div>
      <dl className="mt-2 grid grid-cols-3 gap-2 border-b border-line pb-2">
        {screen.meta.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="truncate text-[8px] text-muted">{label}</dt>
            <dd className="truncate text-[9.5px] font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 text-[9px]">
        <div className="grid grid-cols-[minmax(0,1fr)_3.75rem_4.5rem] gap-2 pb-1 text-[8px] text-muted">
          {screen.columns.map((column, index) => (
            <span key={column} className={cn(index > 0 && 'text-right')}>
              {column}
            </span>
          ))}
        </div>
        {screen.lines.map(([item, detail, amount]) => (
          <div
            key={item}
            className="grid grid-cols-[minmax(0,1fr)_3.75rem_4.5rem] items-center gap-2 border-t border-line py-1.5"
          >
            <span className="truncate">{item}</span>
            <span className="truncate text-right font-mono text-muted">{detail}</span>
            <span className="truncate text-right font-mono">{amount}</span>
          </div>
        ))}
      </div>
      <div className="mt-1 flex flex-col items-end gap-1 border-t border-line pt-2">
        {screen.summary.map(([label, value], index) => (
          <div
            key={label}
            className={cn(
              'flex w-full max-w-[11rem] justify-between gap-3 text-[9px]',
              index === last ? 'font-display text-[11px] font-semibold' : 'text-muted',
            )}
          >
            <span>{label}</span>
            <span className={cn('font-mono', index === last && 'text-product-ink')}>{value}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-end gap-1.5">
        <span className="rounded-md border border-line px-2.5 py-1 text-[9px] text-muted">
          Cancel
        </span>
        <span className="rounded-md bg-product px-2.5 py-1 text-[9px] font-medium text-on-product">
          {screen.action}
        </span>
      </div>
    </div>
  )
}

const SHADES = [1, 0.62, 0.38, 0.2]

function Report({ screen }) {
  const count = screen.columns.length
  const template = `minmax(0,1.4fr) repeat(${count - 1}, minmax(0,1fr))`
  return (
    <div className="grid gap-2 @lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <Panel>
        <div
          className="grid gap-2 pb-1 text-[8px] text-muted"
          style={{ gridTemplateColumns: template }}
        >
          {screen.columns.map((column, index) => (
            <span key={column} className={cn('truncate', index > 0 && 'text-right')}>
              {column}
            </span>
          ))}
        </div>
        {screen.rows.map((row) => (
          <div
            key={row[0]}
            className="grid items-center gap-2 border-t border-line py-1.5 text-[9px]"
            style={{ gridTemplateColumns: template }}
          >
            {row.map((cell, index) => (
              <span
                key={index}
                className={cn('truncate', index > 0 ? 'text-right font-mono' : 'font-medium')}
              >
                {cell}
              </span>
            ))}
          </div>
        ))}
      </Panel>
      <Panel title={screen.breakdown.title}>
        <div className="flex h-2.5 overflow-hidden rounded-full">
          {screen.breakdown.items.map(([label, share], index) => (
            <span
              key={label}
              className="block h-full"
              style={{
                width: `${share}%`,
                background: `color-mix(in srgb, var(--p-accent) ${SHADES[index % SHADES.length] * 100}%, var(--c-surface-2))`,
              }}
            />
          ))}
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {screen.breakdown.items.map(([label, share], index) => (
            <li key={label} className="flex items-center gap-1.5 text-[9px]">
              <span
                className="size-2 shrink-0 rounded-[2px]"
                style={{
                  background: `color-mix(in srgb, var(--p-accent) ${SHADES[index % SHADES.length] * 100}%, var(--c-surface-2))`,
                }}
              />
              <span className="min-w-0 flex-1 truncate text-muted">{label}</span>
              <span className="font-mono">{share}%</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Website concepts (Web26)                                             */
/* ------------------------------------------------------------------ */
function SiteNav({ screen }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2">
      <span className="truncate font-display text-[10.5px] font-semibold tracking-[-0.02em]">
        {screen.brand}
      </span>
      <span className="hidden gap-3 text-[8.5px] text-muted @sm:flex">
        {screen.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </span>
    </div>
  )
}

function Artwork({ className, variant = 0 }) {
  const art = [
    'radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--p-accent) 70%, white) 0, transparent 45%), radial-gradient(circle at 75% 70%, var(--p-accent) 0, transparent 55%), var(--c-surface-2)',
    'linear-gradient(135deg, color-mix(in srgb, var(--p-accent) 55%, var(--c-surface-2)), var(--c-surface-2))',
    'radial-gradient(circle at 50% 100%, color-mix(in srgb, #f59e0b 65%, var(--p-accent)) 0, transparent 60%), linear-gradient(180deg, var(--c-surface-2), color-mix(in srgb, var(--p-accent) 35%, var(--c-surface-2)))',
  ]
  return (
    <span className={cn('block', className)} style={{ background: art[variant % art.length] }} />
  )
}

function Site({ screen }) {
  const cta = (
    <span className="inline-flex rounded-full bg-product px-2.5 py-1 text-[8.5px] font-medium text-on-product">
      {screen.action}
    </span>
  )
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-bg">
      <SiteNav screen={screen} />
      {screen.layout === 'split' ? (
        <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-3 p-3 @md:p-4">
          <div className="min-w-0">
            <p className="font-display text-[13px] font-semibold leading-[1.1] tracking-[-0.03em] @md:text-[16px]">
              {screen.headline}
            </p>
            <p className="mt-1.5 text-[8.5px] text-muted">{screen.text}</p>
            <div className="mt-2.5">{cta}</div>
          </div>
          <Artwork className="aspect-[4/3] rounded-md" />
        </div>
      ) : null}
      {screen.layout === 'shop' ? (
        <div className="p-3">
          <div className="flex items-center justify-between gap-3 rounded-md bg-product/10 p-2.5">
            <div className="min-w-0">
              <p className="font-display text-[12px] font-semibold tracking-[-0.03em]">
                {screen.headline}
              </p>
              <p className="mt-0.5 truncate text-[8.5px] text-muted">{screen.text}</p>
            </div>
            {cta}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {screen.products.map(([name, price], index) => (
              <div key={name} className="min-w-0">
                <Artwork className="aspect-square rounded-md" variant={index + 1} />
                <p className="mt-1 truncate text-[8.5px]">{name}</p>
                <p className="font-mono text-[8.5px] text-muted">{price}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {screen.layout === 'menu' ? (
        <div className="grid gap-3 p-3 @md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="relative overflow-hidden rounded-md">
            <Artwork className="aspect-[16/9] @md:aspect-auto @md:h-full" variant={2} />
            <p className="absolute inset-x-2.5 bottom-2 font-display text-[12px] font-semibold leading-tight tracking-[-0.03em] text-white">
              {screen.headline}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[8.5px] text-muted">{screen.text}</p>
            <ul className="mt-2 space-y-1.5">
              {screen.menu.map(([dish, price]) => (
                <li key={dish} className="flex items-baseline gap-2 text-[9px]">
                  <span className="truncate">{dish}</span>
                  <span className="h-px min-w-3 flex-1 border-b border-dotted border-line-strong" />
                  <span className="font-mono">{price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2.5">{cta}</div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Frames                                                               */
/* ------------------------------------------------------------------ */
function AppFrame({ product, screen, children, compact }) {
  return (
    <div className="overflow-hidden rounded-[1.1rem] border border-line-strong bg-surface text-fg shadow-[0_40px_100px_-48px_rgb(0_0_0/0.6)]">
      <div className="flex items-center gap-3 border-b border-line bg-surface-2/70 px-3.5 py-2">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
        </span>
        <span className="mx-auto min-w-0 truncate rounded-md bg-bg/60 px-3 py-0.5 text-[9.5px] text-muted">
          {screen.kind === 'site' ? 'your-domain' : product.name}
        </span>
        <span className="rounded-full border border-line px-1.5 py-px text-[8px] text-muted">
          Concept
        </span>
      </div>
      {screen.kind === 'site' ? (
        <div className="p-2.5 @md:p-3.5">{children}</div>
      ) : (
        <div className="grid @sm:grid-cols-[2.4rem_minmax(0,1fr)]">
          <div className="hidden flex-col items-center gap-2 border-r border-line py-3 @sm:flex">
            <ProductMark product={product} className="size-5" />
            {[0, 1, 2, 3].map((item) => (
              <span
                key={item}
                className={cn('size-3.5 rounded', item === 0 ? 'bg-product/35' : 'bg-fg/10')}
              />
            ))}
          </div>
          <div className={cn('min-w-0', compact ? 'p-2.5' : 'p-2.5 @md:p-3.5')}>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <p className="truncate font-display text-[11.5px] font-semibold tracking-[-0.01em]">
                {screen.title}
              </p>
              {screen.period ? (
                <span className="shrink-0 rounded-md border border-line px-1.5 py-0.5 text-[8.5px] text-muted">
                  {screen.period}
                </span>
              ) : null}
            </div>
            {children}
          </div>
        </div>
      )}
    </div>
  )
}

function PhoneFrame({ children }) {
  return (
    <div className="mx-auto w-full max-w-[15rem] rounded-[2rem] border border-line-strong bg-surface p-1.5 text-fg shadow-[0_40px_100px_-48px_rgb(0_0_0/0.6)]">
      <div className="overflow-hidden rounded-[1.6rem] bg-bg">
        <div className="flex items-center justify-between px-4 pb-1 pt-2.5 text-[8.5px] font-medium">
          <span>9:41</span>
          <span className="h-3.5 w-14 rounded-full bg-surface-2" />
          <span className="flex gap-0.5">
            <span className="h-2 w-1 rounded-sm bg-fg/60" />
            <span className="h-2 w-1 rounded-sm bg-fg/60" />
            <span className="h-2 w-1 rounded-sm bg-fg/30" />
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

function Mobile({ product, screen }) {
  return (
    <PhoneFrame>
      <div className="px-3 pb-3 pt-2">
        <div className="flex items-center gap-2">
          <ProductMark product={product} className="size-5" />
          <p className="truncate font-display text-[11px] font-semibold">{screen.title}</p>
        </div>
        <div className="mt-2.5 rounded-xl bg-product p-3 text-on-product">
          <p className="text-[8.5px] opacity-80">{screen.highlight.label}</p>
          <p className="mt-1 font-display text-[17px] font-semibold tracking-[-0.02em]">
            {screen.highlight.value}
          </p>
          <p className="mt-0.5 text-[8.5px] opacity-80">{screen.highlight.note}</p>
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {screen.items.map(([title, meta, value]) => (
            <li
              key={title}
              className="flex items-center justify-between gap-2 rounded-lg border border-line px-2.5 py-2"
            >
              <span className="min-w-0">
                <span className="block truncate text-[9.5px] font-medium">{title}</span>
                <span className="block truncate text-[8.5px] text-muted">{meta}</span>
              </span>
              {/^[+−₹\d]/.test(value) ? (
                <span className="shrink-0 font-mono text-[9px]">{value}</span>
              ) : (
                <Pill>{value}</Pill>
              )}
            </li>
          ))}
        </ul>
        <span className="mt-3 block rounded-lg border border-product/50 py-1.5 text-center text-[9.5px] font-medium text-product-ink">
          {screen.action}
        </span>
      </div>
    </PhoneFrame>
  )
}

function SiteMobile({ screen }) {
  return (
    <PhoneFrame>
      <div className="pb-3">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="font-display text-[10.5px] font-semibold tracking-[-0.02em]">
            {screen.brand}
          </span>
          <span className="flex w-3.5 flex-col gap-[3px]">
            <span className="h-px w-full bg-fg" />
            <span className="h-px w-2/3 bg-fg" />
          </span>
        </div>
        <Artwork className="aspect-[4/3]" variant={0} />
        <div className="px-3 pt-3">
          <p className="font-display text-[15px] font-semibold leading-[1.1] tracking-[-0.03em]">
            {screen.headline}
          </p>
          <p className="mt-1.5 text-[8.5px] text-muted">{screen.text}</p>
          <span className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-[#1da851] py-1.5 text-[9.5px] font-medium text-white">
            {screen.action}
          </span>
        </div>
      </div>
    </PhoneFrame>
  )
}

const bodies = { dashboard: Dashboard, transaction: Transaction, report: Report, site: Site }

/**
 * @param product  a product from data/products.js
 * @param screen   one of `product.previews` (defaults to the first)
 * @param compact  a lighter dashboard for small cards
 */
export default function ProductPreview({
  product,
  screen = product.previews[0],
  compact = false,
  className,
}) {
  if (!screen) return null
  const label = `Illustrative concept of the ${product.name} ${screen.title.toLowerCase()} screen, with sample data`
  let content
  if (screen.kind === 'mobile') content = <Mobile product={product} screen={screen} />
  else if (screen.kind === 'site-mobile') content = <SiteMobile screen={screen} />
  else {
    const Body = bodies[screen.kind] ?? Dashboard
    content = (
      <AppFrame product={product} screen={screen} compact={compact}>
        <Body screen={screen} compact={compact} />
      </AppFrame>
    )
  }
  return (
    <div
      role="img"
      aria-label={label}
      className={cn('product-scope @container select-none', className)}
      style={productStyle(product)}
    >
      {content}
    </div>
  )
}
