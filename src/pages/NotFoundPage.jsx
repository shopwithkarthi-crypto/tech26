import { motion, useReducedMotion } from 'motion/react'
import Seo from '@/components/common/Seo.jsx'
import Button from '@/components/ui/Button.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import { pageMeta } from '@/config/seo.js'
import { paths } from '@/routes/paths.js'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

/** The 404 view — also rendered by detail pages when a slug doesn't exist. */
export function NotFoundView() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      <Seo {...pageMeta.notFound} />
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-36">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center gap-[1.2vw] font-mono text-[clamp(1rem,3.2vw,2.75rem)] text-faint/40"
        >
          {LETTERS.map((letter, index) => (
            <motion.span
              key={letter}
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.025, duration: 0.6 }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
        <div className="shell">
          <p className="font-mono text-sm text-accent">Error 404</p>
          <h1 className="mt-5 max-w-[16ch] text-h1 font-semibold">
            We cover A to Z — but not this page.
          </h1>
          <p className="mt-6 max-w-[48ch] text-lead text-muted">
            The link may be broken or the page may have moved. Head back home, or find what you need
            below.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to={paths.home} size="lg" arrow>
              Go to the home page
            </Button>
            <Button to={paths.contact} size="lg" variant="secondary">
              Contact us
            </Button>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            <TextLink to={paths.services}>Services</TextLink>
            <TextLink to={paths.products}>Products</TextLink>
            <TextLink to={paths.portfolio}>Portfolio</TextLink>
            <TextLink to={paths.insights}>Insights</TextLink>
          </div>
        </div>
      </section>
    </>
  )
}

export default function NotFoundPage() {
  return <NotFoundView />
}
