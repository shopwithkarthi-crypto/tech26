import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import ProductPreview from './ProductPreview.jsx'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

/**
 * A product's concept screens as WAI-ARIA tabs: dashboard, transaction,
 * report and mobile. Arrow keys, Home and End move between tabs.
 */
export default function ProductExperience({ product }) {
  const [index, setIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const screens = product.previews
  const screen = screens[index]
  if (!screen) return null
  const tabId = (item) => `${product.slug}-screen-tab-${item.id}`
  const mobile = screen.kind === 'mobile' || screen.kind === 'site-mobile'

  const onKeyDown = (event) => {
    const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next
    if (event.key in moves) next = (index + moves[event.key] + screens.length) % screens.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = screens.length - 1
    else return
    event.preventDefault()
    setIndex(next)
    document.getElementById(tabId(screens[next]))?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={`${product.name} screens`}
        onKeyDown={onKeyDown}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0"
      >
        {screens.map((item, itemIndex) => {
          const selected = itemIndex === index
          return (
            <button
              key={item.id}
              id={tabId(item)}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${product.slug}-screen-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(itemIndex)}
              data-cursor="stick"
              className={cn(
                'h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors duration-300',
                selected
                  ? 'border-product bg-product text-on-product'
                  : 'border-line-strong text-muted hover:border-fg/50 hover:text-fg',
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div
        id={`${product.slug}-screen-panel`}
        role="tabpanel"
        aria-labelledby={tabId(screen)}
        className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-line bg-surface px-4 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(90%,48rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--p-glow),transparent)]"
        />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen.id}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
            transition={{ duration: 0.45, ease: easing.outExpo }}
            className={cn('relative mx-auto', mobile ? 'max-w-[17rem]' : 'max-w-4xl')}
          >
            <ProductPreview product={product} screen={screen} />
          </motion.div>
        </AnimatePresence>
        <p className="relative mt-8 text-center text-sm text-muted">
          {screen.title}. Concept screen with sample data.
        </p>
      </div>
    </div>
  )
}
