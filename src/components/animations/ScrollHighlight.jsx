import { Fragment, createElement, useRef } from 'react'
import { gsap, useGSAP } from '@/utils/gsap.js'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'

/**
 * Progressive typography: each word brightens from faint to full colour as the
 * passage scrolls through the viewport, tied directly to scroll position.
 */
export default function ScrollHighlight({ text, as = 'p', className }) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion) return
      const words = ref.current.querySelectorAll('[data-word]')
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: true,
          },
        },
      )
    },
    { scope: ref, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return createElement(
    as,
    { ref, className },
    text.split(' ').map((word, index) => (
      <Fragment key={`${word}-${index}`}>
        <span data-word>{word}</span>{' '}
      </Fragment>
    )),
  )
}
