import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import Badge from '@/components/ui/Badge.jsx'
import ProductMockup from '@/features/products/ProductMockup.jsx'
import { productStatus, products } from '@/data/products.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'
import { cn } from '@/utils/cn.js'

/**
 * Product concepts as a tab list: choosing a product swaps the layered
 * interface preview. Tabs follow the WAI-ARIA pattern (arrow keys move focus).
 * Small screens get a swipeable row of tabs right above the preview, so the
 * change is visible when a product is tapped.
 */
export default function ProductsShowcase() {
  const [index, setIndex] = useState(0)
  const product = products[index]
  const reducedMotion = usePrefersReducedMotion()

  // Bring the tapped tab to the middle of the swipeable row.
  const choose = (event, itemIndex) => {
    setIndex(itemIndex)
    const tab = event.currentTarget
    const row = tab.parentElement
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  const onKeyDown = (event) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (index + keys[event.key] + products.length) % products.length
    setIndex(next)
    document.getElementById(`product-tab-${products[next].slug}`)?.focus()
  }

  return (
    <section aria-labelledby="products-title" className="section-y relative overflow-hidden">
      <div className="shell">
        <SectionHeading
          id="products-title"
          title="Building Products That Solve Real Problems."
          lede="Alongside client work, we are designing our own software for industries we know well. These are planned offerings, shaped by the problems we see every day."
          link={{ to: paths.products, label: 'Explore product concepts' }}
        />

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <div
            role="tablist"
            aria-label="Product concepts"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="no-scrollbar relative -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0"
          >
            {products.map((item, itemIndex) => {
              const selected = itemIndex === index
              return (
                <button
                  key={item.slug}
                  id={`product-tab-${item.slug}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="product-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={(event) => choose(event, itemIndex)}
                  onPointerEnter={(event) => {
                    // Touch also "enters" when a swipe begins; only a mouse hovers.
                    if (event.pointerType === 'mouse') setIndex(itemIndex)
                  }}
                  className={cn(
                    'group flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-left transition-colors duration-300 lg:gap-5 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-line lg:bg-transparent lg:px-0 lg:py-4',
                    selected ? 'border-accent bg-accent/10' : 'border-line',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-xs transition-colors',
                      selected ? 'text-accent' : 'text-faint',
                    )}
                  >
                    {item.letter}
                  </span>
                  <span
                    className={cn(
                      'whitespace-nowrap font-display text-[0.95rem] font-medium tracking-[-0.02em] transition-[color,transform] duration-500 ease-out-expo lg:whitespace-normal lg:text-xl',
                      selected ? 'text-fg lg:translate-x-1' : 'text-muted group-hover:text-fg',
                    )}
                  >
                    {item.name}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            id="product-panel"
            role="tabpanel"
            aria-labelledby={`product-tab-${product.slug}`}
            className="lg:col-span-7"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,var(--c-glow),transparent)]"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: easing.outExpo }}
                >
                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-8 -top-4 h-full rounded-[1.1rem] border border-line bg-surface-2/60"
                    />
                    <div role="img" aria-label={`Illustrative interface for ${product.name}`}>
                      <ProductMockup variant={product.mockup} className="relative" />
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
                    <div className="max-w-[46ch]">
                      <Badge tone="accent" dot>
                        {productStatus}
                      </Badge>
                      <p className="mt-4 text-muted">{product.summary}</p>
                    </div>
                    <p className="text-sm text-muted">
                      <span className="block text-xs text-faint">Built for</span>
                      {product.audience}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
