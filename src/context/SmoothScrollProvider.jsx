import { useEffect, useState } from 'react'
import { LenisContext } from './lenis-context.js'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so Lenis, ScrollTrigger and
 * GSAP tweens share one animation frame and never fight each other.
 * Disabled entirely when the visitor prefers reduced motion.
 *
 * GSAP and Lenis load after the first render, so they stay off the critical
 * path; until then the page scrolls natively.
 */
export function SmoothScrollProvider({ children }) {
  const reducedMotion = usePrefersReducedMotion()
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (reducedMotion) return undefined
    let cancelled = false
    let teardown = () => {}

    Promise.all([import('lenis'), import('@/utils/gsap.js')])
      .then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return
        const instance = new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.4,
        })

        instance.on('scroll', ScrollTrigger.update)
        const tick = (time) => instance.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)
        setLenis(instance)

        teardown = () => {
          gsap.ticker.remove(tick)
          gsap.ticker.lagSmoothing(500, 33)
          instance.destroy()
        }
      })
      // Native scrolling keeps working if the chunk fails to load.
      .catch(() => {})

    return () => {
      cancelled = true
      teardown()
      setLenis(null)
    }
  }, [reducedMotion])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
