import { motion, useReducedMotion } from 'motion/react'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import Button from '@/components/ui/Button.jsx'
import ProductCard from '@/components/products/ProductCard.jsx'
import { products } from '@/data/products.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

/**
 * Bento placement for the seven products: the first card spans two columns
 * from md, the last from lg, so every row is full at 1, 2 and 3 columns.
 */
const placement = (index, count) => {
  if (index === 0) return { wide: true, className: 'md:col-span-2' }
  if (index === count - 1 && count % 3 === 1) return { wide: true, className: 'lg:col-span-2' }
  return { wide: false, className: '' }
}

export default function ProductsShowcase() {
  const reducedMotion = useReducedMotion()
  return (
    <section aria-labelledby="products-title" className="section-y relative">
      <div className="shell">
        <SectionHeading
          id="products-title"
          title="Powerful Products. Built for Your Business."
          lede="Discover intelligent business solutions designed to simplify operations, enhance productivity, and help businesses grow."
          link={{ to: paths.products, label: 'View all products' }}
        />

        <motion.ul
          className="mt-16 grid gap-3 md:grid-cols-2 lg:mt-20 lg:grid-cols-3"
          initial={reducedMotion ? false : 'hidden'}
          whileInView="shown"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ shown: { transition: { staggerChildren: 0.08 } } }}
        >
          {products.map((product, index) => {
            const { wide, className } = placement(index, products.length)
            return (
              <motion.li
                key={product.slug}
                className={cn(className, wide && index !== 0 && 'md:col-span-1')}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easing.outExpo } },
                }}
              >
                <ProductCard product={product} wide={wide} />
              </motion.li>
            )
          })}
        </motion.ul>

        <div className="mt-12 flex justify-center">
          <Button to={paths.products} size="lg" variant="secondary" arrow>
            View all products
          </Button>
        </div>
      </div>
    </section>
  )
}
