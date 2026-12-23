import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import ProductLogo from './ProductLogo.jsx'
import { getProduct, products, productStyle } from '@/data/products.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']

/**
 * The ecosystem set in the Tech26 alphabet: twenty-six letters, with each
 * product lit at its initial in its own colour. On first view the letters
 * set in and the products light up one after another. Pointing at or
 * focusing a product shows it below; each lit letter links to its page.
 */
export default function ProductEcosystem() {
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(products[0].slug)
  const current = getProduct(active)
  const byLetter = new Map(products.map((product) => [product.letter, product]))
  const litOrder = new Map(
    [...products].sort((a, b) => a.letter.localeCompare(b.letter)).map((p, i) => [p.slug, i]),
  )

  const reveal = reducedMotion
    ? { initial: 'shown' }
    : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.3 } }
  const letterVariants = {
    hidden: { opacity: 0, y: 10 },
    shown: (index) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easing.outExpo, delay: index * 0.018 },
    }),
  }
  const lightVariants = {
    hidden: { opacity: 0 },
    shown: (order) => ({ opacity: 1, transition: { duration: 0.5, delay: 0.55 + order * 0.12 } }),
  }

  return (
    <div>
      <motion.div
        {...reveal}
        className="grid grid-cols-7 gap-1.5 sm:grid-cols-9 sm:gap-2 lg:grid-cols-13"
      >
        {LETTERS.map((letter, index) => {
          const product = byLetter.get(letter)
          const tile =
            'grid aspect-square place-items-center rounded-[0.8rem] font-display text-[clamp(1rem,2.3vw,2rem)] font-semibold leading-none tracking-[-0.04em]'
          if (!product) {
            return (
              <motion.span
                key={letter}
                aria-hidden="true"
                custom={index}
                variants={letterVariants}
                className={cn(tile, 'border border-line text-faint/60')}
              >
                {letter}
              </motion.span>
            )
          }
          const selected = product.slug === active
          return (
            <motion.div key={letter} custom={index} variants={letterVariants}>
              <Link
                to={paths.product(product.slug)}
                onPointerEnter={() => setActive(product.slug)}
                onFocus={() => setActive(product.slug)}
                data-cursor="View"
                className={cn(
                  tile,
                  'product-scope relative overflow-hidden border border-line-strong text-fg transition-[transform,box-shadow] duration-500 ease-out-expo',
                  selected &&
                    'scale-[1.04] shadow-[0_0_0_2px_var(--c-bg),0_0_0_4px_var(--p-accent)]',
                )}
                style={productStyle(product)}
              >
                <span aria-hidden="true">{letter}</span>
                <span className="sr-only">
                  {product.name}, {product.shortCategory}
                </span>
                <motion.span
                  aria-hidden="true"
                  custom={litOrder.get(product.slug)}
                  variants={lightVariants}
                  className="absolute inset-0 grid place-items-center bg-product text-on-product"
                >
                  {letter}
                  <span className="absolute inset-x-0 bottom-[12%] hidden text-center font-sans text-[0.68rem] font-medium tracking-normal xl:block">
                    {product.name}
                  </span>
                </motion.span>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="mt-8 min-h-[7.5rem] rounded-[1.5rem] border border-line bg-surface p-6 sm:min-h-0 md:p-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.slug}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: easing.outExpo }}
            className="product-scope flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-10"
            style={productStyle(current)}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <ProductLogo product={current} size="md" />
              <p className="text-muted">
                <span className="font-medium text-fg">{current.category}.</span> {current.short}
              </p>
            </div>
            <Link
              to={paths.product(current.slug)}
              className="group inline-flex shrink-0 items-center gap-2 font-medium text-fg transition-colors hover:text-product-ink"
            >
              Explore {current.name}
              <ArrowUpRightIcon
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
