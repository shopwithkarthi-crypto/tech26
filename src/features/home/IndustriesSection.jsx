import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import MaskReveal from '@/components/animations/MaskReveal.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import IndustryArt from '@/features/industries/IndustryArt.jsx'
import { industries } from '@/data/industries.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

/**
 * Desktop: an index of industries with a sticky, image-led preview that wipes
 * to the hovered or focused industry. Mobile: stacked image cards.
 */
export default function IndustriesSection() {
  const [active, setActive] = useState(0)
  const industry = industries[active]

  return (
    <section aria-labelledby="industries-title" className="section-y relative">
      <div className="shell">
        <SectionHeading
          id="industries-title"
          title="Industries We Serve"
          lede="Different industries, different constraints. We bring patterns that work — and learn the details that make your business different."
          link={{ to: paths.industries, label: 'See industry solutions' }}
        />

        <div className="mt-16 hidden gap-14 lg:mt-20 lg:grid lg:grid-cols-12">
          <ul className="lg:col-span-6">
            {industries.map((item, index) => (
              <li key={item.slug} className="border-b border-line first:border-t">
                <Link
                  to={paths.industry(item.slug)}
                  onPointerEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group flex items-center gap-6 py-5"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-px transition-[width,background-color] duration-500 ease-out-expo',
                      index === active ? 'w-8 bg-accent' : 'w-3 bg-line-strong',
                    )}
                  />
                  <span
                    className={cn(
                      'flex-1 font-display text-[clamp(1.4rem,2.3vw,2.1rem)] font-medium tracking-[-0.03em] transition-[color,transform] duration-500 ease-out-expo',
                      index === active ? 'translate-x-2 text-fg' : 'text-muted',
                    )}
                  >
                    {item.name}
                  </span>
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className={cn(
                      'size-5 transition-[opacity,transform] duration-300',
                      index === active ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-6">
            <div className="sticky top-28">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line bg-surface">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={industry.slug}
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: easing.inOutQuart }}
                    className="absolute inset-0 bg-surface p-6"
                  >
                    <IndustryArt variant={industry.art} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={industry.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: easing.outExpo }}
                  className="mt-6"
                >
                  <p className="font-display text-xl font-medium">{industry.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {industry.solutions.map((solution) => (
                      <li
                        key={solution}
                        className="rounded-full border border-line px-3 py-1 text-sm text-muted"
                      >
                        {solution}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:hidden">
          {industries.map((item) => (
            <li key={item.slug}>
              <Link
                to={paths.industry(item.slug)}
                data-cursor="Explore"
                className="block overflow-hidden rounded-[1.5rem] border border-line bg-surface"
              >
                <MaskReveal className="aspect-[4/3] border-b border-line p-4">
                  <IndustryArt variant={item.art} />
                </MaskReveal>
                <div className="p-5">
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{item.name}</h3>
                  <p className="mt-2 text-sm text-muted">{item.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
