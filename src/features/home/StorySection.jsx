import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import SplitText from '@/components/animations/SplitText.jsx'
import { whatsappUrl } from '@/config/site.js'
import { alphabet, brandLetters, storyLines } from '@/data/alphabet.js'
import { useMediaQuery } from '@/hooks/useMediaQuery.js'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'
import { gsap, useGSAP } from '@/utils/gsap.js'
import { PINNED_QUERY } from '@/utils/pinned.js'
import { cn } from '@/utils/cn.js'

// Timeline units for the pinned story (the whole timeline is scrubbed by scroll).
const SCAN_START = 2.4
const SCAN_END = 7.4

/**
 * The signature section: a giant 26, four statements, and the alphabet lit
 * letter by letter from A to Z before T, E, C and H leave the grid to spell
 * the wordmark. Pinned and scroll-scrubbed; a readable static index for
 * reduced motion and where the stage cannot fit (see PINNED_QUERY).
 */
export default function StorySection() {
  const fits = useMediaQuery(PINNED_QUERY)
  const reducedMotion = usePrefersReducedMotion()
  return fits && !reducedMotion ? <StoryPinned /> : <StoryStatic />
}

/** Centre of an element relative to an ancestor, ignoring CSS transforms. */
function centerWithin(element, ancestor) {
  let x = 0
  let y = 0
  let node = element
  while (node && node !== ancestor) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent
  }
  return {
    x: x + element.offsetWidth / 2,
    y: y + element.offsetHeight / 2,
    h: element.offsetHeight,
  }
}

function StoryPinned() {
  const rootRef = useRef(null)
  const activeRef = useRef(-1)
  const [active, setActive] = useState(-1)

  useGSAP(
    () => {
      const q = gsap.utils.selector(rootRef)
      const stage = q('[data-stage]')[0]
      const lines = q('[data-line]')
      const cells = q('[data-cell]')
      const targets = q('[data-target]')
      const brandGlyphs = brandLetters.map((letter) => q(`[data-cell="${letter}"] [data-glyph]`)[0])
      const brandFrames = brandLetters.map((letter) => q(`[data-cell="${letter}"] [data-frame]`)[0])
      const otherCells = cells.filter((cell) => !brandLetters.includes(cell.dataset.cell))

      const delta = (glyph, target) => {
        const from = centerWithin(glyph, stage)
        const to = centerWithin(target, stage)
        return { x: to.x - from.x, y: to.y - from.y, scale: to.h / from.h }
      }

      gsap.set(lines.slice(1), { yPercent: 110, autoAlpha: 0 })
      gsap.set(targets, { autoAlpha: 0 })
      // Hidden up front: a staggered fromTo only applies its start values when
      // each letter's turn comes, so they would show, blink out and fade in.
      gsap.set(cells, { autoAlpha: 0, y: 28 })

      const tl = gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: {
          // The stage is held by CSS `sticky` inside the tall section, which
          // stays steady on touch where script-driven pinning jitters.
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })

      // Act 1 — the number and the grid arrive.
      tl.fromTo(q('[data-num]'), { scale: 0.7, autoAlpha: 0.1 }, { scale: 1, autoAlpha: 1 }, 0)
      tl.fromTo(
        cells,
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: { each: 0.025, from: 'start' } },
        0.2,
      )

      // Statements swap behind a mask.
      const swap = (from, to, at) => {
        tl.to(lines[from], { yPercent: -110, autoAlpha: 0, duration: 0.45 }, at)
        tl.to(lines[to], { yPercent: 0, autoAlpha: 1, duration: 0.45 }, at + 0.15)
      }
      swap(0, 1, 1.25)
      swap(1, 2, 2.15)

      // Act 2 — the A-to-Z scan (letters are lit by React state, see onUpdate).
      tl.fromTo(
        q('[data-progress]'),
        { scaleX: 0 },
        { scaleX: 1, duration: SCAN_END - SCAN_START },
        SCAN_START,
      )

      // Act 3 — the alphabet resolves into the wordmark.
      swap(2, 3, 7.6)
      tl.to(q('[data-caption], [data-progress-wrap]'), { autoAlpha: 0, duration: 0.3 }, 7.55)
      tl.to(
        otherCells,
        { autoAlpha: 0, scale: 0.6, duration: 0.5, stagger: { each: 0.012, from: 'random' } },
        7.7,
      )
      tl.to(brandFrames, { autoAlpha: 0, duration: 0.3 }, 7.7)
      tl.to(q('[data-num]'), { autoAlpha: 0.08, duration: 0.6 }, 8)
      brandGlyphs.forEach((glyph, index) => {
        const target = targets[index]
        tl.to(
          glyph,
          {
            x: () => delta(glyph, target).x,
            y: () => delta(glyph, target).y,
            scale: () => delta(glyph, target).scale,
            duration: 1,
            ease: 'power2.inOut',
          },
          8 + index * 0.07,
        )
      })
      tl.to(brandGlyphs, { autoAlpha: 0, duration: 0.25 }, 9.15)
      tl.to(targets, { autoAlpha: 1, duration: 0.3, stagger: 0.05 }, 9.05)
      tl.to({}, { duration: 0.8 }, 9.6)

      tl.eventCallback('onUpdate', () => {
        const time = tl.time()
        let index = -1
        if (time >= SCAN_START && time < SCAN_END) {
          index = Math.min(25, Math.floor(((time - SCAN_START) / (SCAN_END - SCAN_START)) * 26))
        } else if (time >= SCAN_END) {
          index = 26
        }
        if (index !== activeRef.current) {
          activeRef.current = index
          setActive(index)
        }
      })
    },
    { scope: rootRef },
  )

  const current = active >= 0 && active < 26 ? alphabet[active] : null

  return (
    <section
      ref={rootRef}
      aria-labelledby="story-title"
      className="relative h-[480svh] lg:h-[560svh]"
    >
      <StoryScreenReaderCopy />
      <div data-stage className="sticky top-0 h-[100svh] overflow-hidden" aria-hidden="true">
        <div className="hairline-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="shell relative flex h-full flex-col justify-center gap-[2.6svh] pb-[2svh] pt-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-0">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div
              data-num
              className="select-none font-display text-[min(38vw,20svh)] -mt-[0.1em] font-bold leading-[0.78] tracking-[-0.07em] text-gradient pt-[0.1em] lg:text-[clamp(9rem,21vw,22rem)]"
            >
              26
            </div>
            <div className="mt-[2.4svh] grid lg:mt-10">
              {storyLines.map((line) => (
                <div key={line} className="overflow-hidden pb-2 [grid-area:1/1]">
                  <p
                    data-line
                    className="max-w-[20ch] font-display text-[clamp(1.375rem,min(7.4vw,4.4svh),3rem)] font-semibold leading-none tracking-[-0.035em] lg:max-w-[14ch] lg:text-h2"
                  >
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-6 gap-1.5 lg:gap-2">
              {alphabet.map((item, index) => (
                <AlphabetCell key={item.letter} item={item} index={index} active={active} />
              ))}
            </div>

            <div
              data-caption
              className="mt-[2svh] flex h-12 items-center lg:mt-7 lg:h-[4.5rem] lg:items-start"
            >
              {current ? (
                <motion.div
                  key={current.letter}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline gap-4 lg:gap-5"
                >
                  <span className="font-mono text-[1.9rem] font-medium leading-none text-accent lg:text-[2.4rem]">
                    {current.letter}
                  </span>
                  <span className="font-display text-h3 font-medium">{current.name}</span>
                </motion.div>
              ) : null}
            </div>

            <div
              data-progress-wrap
              className={cn(
                'mt-[1svh] flex items-center gap-3 font-mono text-xs text-muted lg:mt-0',
                // Leaves the corner to the floating WhatsApp button on small screens.
                whatsappUrl && 'max-lg:pr-14',
              )}
            >
              <span>A</span>
              <span className="relative h-px flex-1 bg-line">
                <span data-progress className="absolute inset-0 origin-left bg-accent" />
              </span>
              <span>Z</span>
            </div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex font-display text-[min(20vw,16svh)] font-bold leading-none tracking-[-0.05em] lg:text-[clamp(4.5rem,9.5vw,10rem)]">
                {brandLetters.map((letter) => (
                  <span key={letter} data-target className="inline-block">
                    {letter}
                  </span>
                ))}
                <span data-target className="-mx-[0.06em] inline-block px-[0.06em] text-gradient">
                  2
                </span>
                <span data-target className="-mx-[0.06em] inline-block px-[0.06em] text-gradient">
                  6
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AlphabetCell({ item, index, active }) {
  const done = active === 26
  const state = done || index < active ? 'passed' : index === active ? 'active' : 'idle'

  return (
    <div
      data-cell={item.letter}
      className="relative flex h-[min(6.4svh,5rem)] items-center justify-center lg:h-[min(9.2vh,5.75rem)]"
    >
      <span
        data-frame
        className={cn(
          'absolute inset-0 rounded-[0.9rem] border transition-[background-color,border-color] duration-300',
          state === 'active' && 'border-accent bg-accent/15',
          state === 'passed' &&
            (item.featured ? 'border-line-strong bg-surface' : 'border-line bg-surface/50'),
          state === 'idle' && 'border-line',
        )}
      >
        {/* Inside the frame so it fades with it when the brand letters fly out. */}
        {item.featured && state === 'passed' ? (
          <span className="absolute right-2 top-2 size-1 rounded-full bg-accent" />
        ) : null}
      </span>
      <span
        data-glyph
        className={cn(
          'relative inline-block font-mono text-[clamp(1.1rem,1.9vw,1.75rem)] font-medium leading-none transition-colors duration-300',
          state === 'active' && 'text-accent',
          state === 'passed' && 'text-fg',
          state === 'idle' && 'text-faint/50',
        )}
      >
        {item.letter}
      </span>
    </div>
  )
}

function StoryScreenReaderCopy() {
  return (
    <div className="sr-only">
      <h2 id="story-title">The story behind 26</h2>
      {storyLines.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <ol>
        {alphabet.map((item) => (
          <li key={item.letter}>
            {item.letter}: {item.name}
          </li>
        ))}
      </ol>
    </div>
  )
}

function StoryStatic() {
  return (
    <section aria-labelledby="story-title-static" className="section-y relative overflow-hidden">
      <div className="shell">
        <h2 id="story-title-static" className="sr-only">
          The story behind 26
        </h2>
        <p
          aria-hidden="true"
          className="font-display text-[clamp(8rem,42vw,16rem)] -mt-[0.1em] font-bold leading-[0.8] tracking-[-0.07em] text-gradient pt-[0.1em]"
        >
          26
        </p>
        <div className="mt-10 space-y-3">
          {storyLines.map((line, index) => (
            <SplitText
              key={line}
              as="p"
              text={line}
              className={cn('max-w-[16ch] text-h2 font-semibold', index % 2 === 1 && 'text-muted')}
            />
          ))}
        </div>

        <ol className="mt-16 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {alphabet.map((item) => (
            <li key={item.letter} className="flex items-baseline gap-4 border-b border-line py-3.5">
              <span
                className={cn(
                  'w-5 font-mono text-sm',
                  item.featured ? 'text-accent' : 'text-faint',
                )}
              >
                {item.letter}
              </span>
              <span className={item.featured ? 'font-medium text-fg' : 'text-muted'}>
                {item.name}
              </span>
            </li>
          ))}
        </ol>

        <p
          aria-hidden="true"
          className="mt-16 font-display text-[clamp(4rem,19vw,10rem)] font-bold leading-none tracking-[-0.06em]"
        >
          TECH<span className="text-gradient">26</span>
        </p>
      </div>
    </section>
  )
}
