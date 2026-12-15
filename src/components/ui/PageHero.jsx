import { motion, useReducedMotion } from 'motion/react'
import SplitText from '@/components/animations/SplitText.jsx'
import Breadcrumbs from '@/components/ui/Breadcrumbs.jsx'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

/**
 * Hero for inner pages. Every page carries an index letter from the Tech26
 * alphabet, set as an oversized outline behind the title.
 */
export default function PageHero({ title, lede, letter, breadcrumbs, children, className }) {
  const reducedMotion = useReducedMotion()

  return (
    <section
      className={cn('relative isolate overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44', className)}
    >
      {letter ? (
        <motion.span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute -right-[0.06em] top-10 -z-10 select-none font-display text-[clamp(14rem,34vw,34rem)] font-bold leading-none"
          initial={reducedMotion ? false : { opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: easing.outExpo, delay: 0.1 }}
        >
          {letter}
        </motion.span>
      ) : null}
      <div
        aria-hidden="true"
        className="hairline-grid absolute inset-0 -z-20 opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]"
      />
      <div className="shell">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} className="mb-10" /> : null}
        <h1 className="max-w-[17ch] text-h1 font-semibold">
          <SplitText text={title} trigger="mount" delay={0.05} />
        </h1>
        {lede ? (
          <motion.p
            className="mt-8 max-w-[56ch] text-lead text-muted"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easing.outExpo, delay: 0.35 }}
          >
            {lede}
          </motion.p>
        ) : null}
        {children}
      </div>
    </section>
  )
}
