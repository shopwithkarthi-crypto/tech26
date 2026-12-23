import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import ProductCard from './ProductCard.jsx'
import { productCategories, products } from '@/data/products.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

const matches = (product, filter) => filter === 'all' || product.filters.includes(filter)

/**
 * Every product as a card, with category filters. Filters are toggle buttons
 * (aria-pressed); the result count is announced politely. Categories with no
 * products are not offered.
 */
export default function ProductGrid() {
  const [filter, setFilter] = useState('all')
  const reducedMotion = useReducedMotion()
  const categories = productCategories.filter(
    (category) =>
      category.id === 'all' || products.some((product) => matches(product, category.id)),
  )
  const visible = products.filter((product) => matches(product, filter))
  const current = categories.find((category) => category.id === filter)

  return (
    <div>
      <div
        role="group"
        aria-label="Filter products by category"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {categories.map((category) => {
          const active = category.id === filter
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category.id)}
              data-cursor="stick"
              className={cn(
                'h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors duration-300',
                active
                  ? 'border-fg bg-fg text-bg'
                  : 'border-line-strong text-muted hover:border-fg/50 hover:text-fg',
              )}
            >
              {category.label}
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="mt-5 text-sm text-muted">
        {filter === 'all'
          ? `${visible.length} products`
          : `${visible.length} ${visible.length === 1 ? 'product' : 'products'} in ${current.label}`}
      </p>

      <ul className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((product) => (
            <motion.li
              key={product.slug}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: easing.outExpo }}
            >
              <ProductCard product={product} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}
