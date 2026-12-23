import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import { ProductMark } from './ProductLogo.jsx'
import ProductPreview from './ProductPreview.jsx'
import { products, productStyle } from '@/data/products.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

/**
 * One large concept screen per product, chosen with WAI-ARIA tabs. Arrow
 * keys, Home and End move between products.
 */
export default function ProductShowcaseTabs() {
  const [index, setIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const product = products[index]
  const tabId = (item) => `showcase-tab-${item.slug}`

  const onKeyDown = (event) => {
    const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next
    if (event.key in moves) next = (index + moves[event.key] + products.length) % products.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = products.length - 1
    else return
    event.preventDefault()
    setIndex(next)
    document.getElementById(tabId(products[next]))?.focus()
  }

  return (
    <div className="product-scope" style={productStyle(product)}>
      <div
        role="tablist"
        aria-label="Product screens"
        onKeyDown={onKeyDown}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {products.map((item, itemIndex) => {
          const selected = itemIndex === index
          return (
            <button
              key={item.slug}
              id={tabId(item)}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="showcase-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(itemIndex)}
              data-cursor="stick"
              className={cn(
                'inline-flex h-11 shrink-0 items-center gap-2 rounded-full border pl-1.5 pr-4 text-sm font-medium transition-colors duration-300',
                selected
                  ? 'border-fg/60 bg-fg/[0.06] text-fg'
                  : 'border-line text-muted hover:border-line-strong hover:text-fg',
              )}
            >
              <ProductMark product={item} className="size-8" />
              {item.name}
            </button>
          )
        })}
      </div>

      <div
        id="showcase-panel"
        role="tabpanel"
        aria-labelledby={tabId(product)}
        className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-line bg-surface"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-1/4 top-0 aspect-square w-[70%] rounded-full bg-[radial-gradient(closest-side,var(--p-glow),transparent)] transition-colors"
        />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={product.slug}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: easing.outExpo }}
            className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:p-14"
          >
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-product-ink">{product.category}</p>
              <p className="mt-3 font-display text-h3 font-semibold">{product.tagline}</p>
              <p className="mt-4 text-muted">{product.summary}</p>
              <Link
                to={paths.product(product.slug)}
                className="group mt-8 inline-flex items-center gap-2 font-medium text-fg transition-colors hover:text-product-ink"
              >
                Explore {product.name}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <ProductPreview product={product} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
