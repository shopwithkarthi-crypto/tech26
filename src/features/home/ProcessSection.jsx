import { useRef, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import SplitText from '@/components/animations/SplitText.jsx'
import StageGlyph from './StageGlyph.jsx'
import { processStages } from '@/data/process.js'
import { useMediaQuery } from '@/hooks/useMediaQuery.js'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'
import { gsap, ScrollTrigger, useGSAP } from '@/utils/gsap.js'
import { PINNED_QUERY } from '@/utils/pinned.js'
import { cn } from '@/utils/cn.js'

const TITLE = 'From Idea to Impact'
const LEDE =
  'Seven stages, one accountable team. Every project moves through the same disciplined lifecycle, scaled to its size.'

export default function ProcessSection() {
  const fits = useMediaQuery(PINNED_QUERY)
  const reducedMotion = usePrefersReducedMotion()
  return fits && !reducedMotion ? <ProcessHorizontal /> : <ProcessVertical />
}

/**
 * The stage is held in place while the seven steps travel sideways with the
 * scroll. On wide screens the title is held with them; on small ones it
 * scrolls past first, which leaves the cards the whole screen.
 */
function ProcessHorizontal() {
  const wide = useMediaQuery('(min-width: 1024px)')
  const rootRef = useRef(null)
  const runwayRef = useRef(null)
  const activeRef = useRef(0)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const q = gsap.utils.selector(rootRef)
      const stage = q('[data-stage]')[0]
      const track = q('[data-track]')[0]
      const runway = runwayRef.current
      const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth)

      // The runway is the scroll length: one screen plus the distance the
      // cards travel. CSS `sticky` holds the stage in it, which stays steady on
      // touch where script-driven pinning jitters.
      const layRunway = () => {
        runway.style.height = `${stage.offsetHeight * 1.5 + distance()}px`
      }
      layRunway()
      ScrollTrigger.addEventListener('refreshInit', layRunway)

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(
              processStages.length - 1,
              Math.floor(self.progress * processStages.length),
            )
            if (index !== activeRef.current) {
              activeRef.current = index
              setActive(index)
            }
          },
        },
      })
      // One unit of time per step. A phone shows a single card, so there the
      // first and last hold for half a step and each is centred in its turn.
      const steps = processStages.length
      const hold = wide ? 0 : 0.5
      tl.to(track, { x: () => -distance(), duration: steps - hold * 2 }, hold)
      tl.fromTo(q('[data-line]'), { scaleX: 0 }, { scaleX: 1, duration: steps }, 0)

      return () => ScrollTrigger.removeEventListener('refreshInit', layRunway)
    },
    { scope: rootRef, dependencies: [wide], revertOnUpdate: true },
  )

  const heading = (
    <div>
      <h2 id="process-title" className="text-h2 font-semibold">
        <SplitText text={TITLE} />
      </h2>
      <p className="mt-5 max-w-[48ch] text-lead text-muted">{LEDE}</p>
    </div>
  )

  return (
    <section ref={rootRef} aria-labelledby="process-title" className="relative">
      {wide ? null : <div className="shell pt-[clamp(5.5rem,12vw,11rem)]">{heading}</div>}
      <div ref={runwayRef}>
        <div
          data-stage
          className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16 lg:pt-0"
        >
          <div className="shell">
            <div className="flex items-end justify-between gap-10">
              {wide ? (
                heading
              ) : (
                <p
                  className="font-display text-lg font-semibold tracking-[-0.02em]"
                  aria-hidden="true"
                >
                  {processStages[active].name}
                </p>
              )}
              <p className="shrink-0 font-mono text-sm text-muted" aria-hidden="true">
                <span className="text-accent">{processStages[active].number}</span> / 07
              </p>
            </div>

            <ol className="mt-12 hidden grid-cols-7 gap-2 lg:grid" aria-label="Stages">
              {processStages.map((stage, index) => (
                <li key={stage.id} className="relative">
                  <span
                    className={cn(
                      'block text-sm font-medium transition-colors duration-300',
                      index === active ? 'text-fg' : index < active ? 'text-muted' : 'text-faint',
                    )}
                    aria-current={index === active ? 'step' : undefined}
                  >
                    <span className="mr-2 font-mono text-xs">{stage.number}</span>
                    {stage.name}
                  </span>
                </li>
              ))}
            </ol>
            <div className="relative mt-4 h-px bg-line" aria-hidden="true">
              <span
                data-line
                className="absolute inset-0 origin-left bg-gradient-to-r from-electric via-primary to-violet"
              />
            </div>
          </div>

          <div
            data-track
            className="mt-8 flex w-max gap-4 pl-[clamp(1.25rem,4.2vw,3.75rem)] pr-[6vw] lg:mt-14 lg:gap-5 lg:pr-[12vw]"
          >
            {processStages.map((stage, index) => (
              <article
                key={stage.id}
                className={cn(
                  'flex w-[min(82vw,26rem)] shrink-0 flex-col gap-[3svh] rounded-[1.75rem] border p-6 transition-[border-color,background-color] duration-500 lg:w-[min(34rem,40vw)] lg:flex-row lg:gap-8 lg:p-8',
                  index === active ? 'border-line-strong bg-surface' : 'border-line bg-transparent',
                )}
              >
                <div className="flex items-start justify-between lg:flex-col">
                  <span className="font-mono text-sm text-muted">{stage.number}</span>
                  <StageGlyph
                    name={stage.glyph}
                    active={index <= active}
                    className="size-[min(6rem,14svh)] lg:size-24"
                  />
                </div>
                <div>
                  <h3 className="text-h3 font-semibold">{stage.name}</h3>
                  <p className="mt-3 text-muted max-lg:text-[0.95rem]">{stage.summary}</p>
                  <ul className="mt-[2.4svh] space-y-2 text-sm lg:mt-6">
                    {stage.outputs.map((output) => (
                      <li key={output} className="flex items-center gap-3">
                        <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
                        {output}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Reduced motion, landscape phones and very small screens: a vertical timeline with a scroll-linked line. */
function ProcessVertical() {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })

  return (
    <section aria-labelledby="process-title-v" className="section-y">
      <div className="shell">
        <h2 id="process-title-v" className="text-h2 font-semibold">
          <SplitText text={TITLE} />
        </h2>
        <p className="mt-5 max-w-[48ch] text-lead text-muted">{LEDE}</p>

        <ol ref={listRef} className="relative mt-14 space-y-12 pl-12">
          <span aria-hidden="true" className="absolute bottom-2 left-[0.9rem] top-2 w-px bg-line" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-2 left-[0.9rem] top-2 w-px origin-top bg-gradient-to-b from-electric to-violet"
          />
          {processStages.map((stage) => (
            <li key={stage.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-12 top-1 grid size-[1.85rem] place-items-center rounded-full border border-line-strong bg-bg font-mono text-[10px] text-accent"
              >
                {stage.number}
              </span>
              <div className="flex items-start gap-5">
                <div>
                  <h3 className="text-h3 font-semibold">{stage.name}</h3>
                  <p className="mt-2 max-w-[48ch] text-muted">{stage.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                    {stage.outputs.map((output) => (
                      <li
                        key={output}
                        className="rounded-full border border-line px-3 py-1 text-muted"
                      >
                        {output}
                      </li>
                    ))}
                  </ul>
                </div>
                <StageGlyph
                  name={stage.glyph}
                  className="ml-auto hidden size-16 shrink-0 sm:block"
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
