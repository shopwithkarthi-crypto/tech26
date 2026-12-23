import { motion, useReducedMotion } from 'motion/react'
import Icon from '@/components/common/Icon.jsx'
import { easing } from '@/config/theme.js'

const STEP = 0.5

/**
 * A product's business workflow as a connected sequence. When it scrolls into
 * view, each step lights up in turn and the connector to the next one draws
 * before it — one orchestrated moment, played once. Horizontal from md,
 * vertical below. Reduced motion shows the finished state.
 */
export default function ProductWorkflow({ steps }) {
  const reducedMotion = useReducedMotion()
  const reveal = reducedMotion
    ? { initial: 'shown' }
    : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.4 } }

  return (
    <motion.ol {...reveal} className="grid gap-10 md:grid-cols-4 md:gap-6">
      {steps.map((step, index) => {
        const at = index * STEP
        const last = index === steps.length - 1
        return (
          <li
            key={step.title}
            className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-5 md:grid-cols-1 md:justify-items-center md:gap-0 md:text-center"
          >
            {last ? null : (
              <span
                aria-hidden="true"
                className="absolute bottom-[-2.5rem] left-7 top-14 w-px bg-line md:bottom-auto md:left-[calc(50%+1.75rem)] md:right-[calc(-50%+0.25rem)] md:top-7 md:h-px md:w-auto"
              >
                <motion.span
                  className="absolute inset-0 origin-top bg-product md:hidden"
                  variants={{
                    hidden: { scaleY: 0 },
                    shown: { scaleY: 1, transition: { duration: STEP, delay: at + 0.25 } },
                  }}
                />
                <motion.span
                  className="absolute inset-0 hidden origin-left bg-product md:block"
                  variants={{
                    hidden: { scaleX: 0 },
                    shown: { scaleX: 1, transition: { duration: STEP, delay: at + 0.25 } },
                  }}
                />
              </span>
            )}

            <span className="relative grid size-14 place-items-center overflow-hidden rounded-2xl border border-line-strong bg-bg text-product-ink">
              <Icon name={step.icon} className="size-6" />
              {/* The lit state fades in over the resting one. */}
              <motion.span
                className="absolute inset-0 grid place-items-center bg-product text-on-product"
                variants={{
                  hidden: { opacity: 0 },
                  shown: { opacity: 1, transition: { duration: 0.35, delay: at } },
                }}
              >
                <Icon name={step.icon} className="size-6" />
              </motion.span>
            </span>

            <motion.div
              className="md:mt-6"
              variants={{
                hidden: { opacity: 0.35, y: 8 },
                shown: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: at, ease: easing.outExpo },
                },
              }}
            >
              <p className="text-sm text-muted">Step {index + 1}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 max-w-[30ch] text-muted md:mx-auto">{step.text}</p>
            </motion.div>
          </li>
        )
      })}
    </motion.ol>
  )
}
