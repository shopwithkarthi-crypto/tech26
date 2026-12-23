import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { PlusIcon } from 'lucide-react'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

/**
 * Accordion of questions. Each question is a heading containing a button
 * (aria-expanded, aria-controls); answers are labelled regions. Several can
 * be open at once.
 */
export default function ProductFAQ({ faqs }) {
  const uid = useId()
  const [open, setOpen] = useState(() => new Set([0]))
  const reducedMotion = useReducedMotion()

  const toggle = (index) =>
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })

  return (
    <div className="border-t border-line">
      {faqs.map((faq, index) => {
        const expanded = open.has(index)
        const buttonId = `${uid}-q${index}`
        const panelId = `${uid}-a${index}`
        return (
          <div key={faq.question} className="border-b border-line">
            <h3 className="m-0 font-sans text-base">
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium tracking-[-0.01em] md:text-xl"
              >
                {faq.question}
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-full border border-line transition-[transform,border-color,background-color] duration-500 ease-out-expo group-hover:border-line-strong',
                    expanded && 'rotate-45 border-product bg-product text-on-product',
                  )}
                >
                  <PlusIcon className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: easing.outExpo }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[64ch] pb-7 pr-12 text-muted">{faq.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
