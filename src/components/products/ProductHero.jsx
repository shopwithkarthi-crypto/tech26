import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import SplitText from '@/components/animations/SplitText.jsx'
import Breadcrumbs from '@/components/ui/Breadcrumbs.jsx'
import Button from '@/components/ui/Button.jsx'
import ProductLogo from './ProductLogo.jsx'
import ProductPreview from './ProductPreview.jsx'
import ProductStatus from './ProductStatus.jsx'
import { productStyle } from '@/data/products.js'
import { useDemoRequest } from '@/hooks/useDemoRequest.js'
import { useScrollTo } from '@/hooks/useLenis.js'
import { easing } from '@/config/theme.js'

/**
 * Product page hero: logo and category as the page heading, the tagline,
 * description and calls to action, and the product's first concept screen,
 * which drifts up slightly as the page scrolls.
 */
export default function ProductHero({ product, breadcrumbs }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const scrollTo = useScrollTo()
  const { openDemoRequest, prefetchDemoRequest } = useDemoRequest()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const previewY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -80])

  const fadeUp = (delay) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, ease: easing.outExpo, delay },
        }

  return (
    <section
      ref={ref}
      className="product-scope relative isolate overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40"
      style={productStyle(product)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hairline-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]" />
        <div className="absolute -right-[15%] top-[5%] aspect-square w-[min(90vw,60rem)] rounded-full bg-[radial-gradient(closest-side,var(--p-glow),transparent)]" />
        <span className="text-outline absolute -right-[0.06em] top-16 select-none font-display text-[clamp(14rem,30vw,30rem)] font-bold leading-none">
          {product.letter}
        </span>
      </div>

      <div className="shell">
        <Breadcrumbs items={breadcrumbs} className="mb-10" />
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <motion.h1 {...fadeUp(0)} className="flex flex-col items-start gap-4">
              <ProductLogo product={product} size="lg" />
              <span className="font-sans text-lead font-normal tracking-normal text-muted">
                {product.category}
              </span>
            </motion.h1>
            <p className="mt-8 max-w-[14ch] font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.04em]">
              <SplitText text={product.tagline} trigger="mount" delay={0.15} />
            </p>
            <motion.p {...fadeUp(0.35)} className="mt-6 max-w-[48ch] text-lead text-muted">
              {product.description}
            </motion.p>
            <motion.div {...fadeUp(0.5)} className="mt-9 flex flex-wrap gap-3">
              <Button
                variant="product"
                size="lg"
                magnetic
                onClick={() => openDemoRequest(product.slug)}
                onPointerEnter={prefetchDemoRequest}
                onFocus={prefetchDemoRequest}
              >
                {product.demoLabel}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollTo(document.getElementById('features'))}
              >
                Explore features
              </Button>
            </motion.div>
            <motion.div {...fadeUp(0.6)} className="mt-7 flex flex-wrap items-center gap-3">
              <ProductStatus product={product} />
              <span className="text-sm text-muted">
                Screens shown are concepts with sample data.
              </span>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            {/* Parallax and entrance are on separate layers so they never fight over `y`. */}
            <motion.div style={{ y: previewY }}>
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: easing.outExpo, delay: 0.25 }}
              >
                <ProductPreview product={product} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
