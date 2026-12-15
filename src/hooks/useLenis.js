import { useCallback, useContext } from 'react'
import { LenisContext } from '@/context/lenis-context.js'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'

export const useLenis = () => useContext(LenisContext)

/**
 * Scroll to a position, element or selector. Uses Lenis when smooth scrolling
 * is active and falls back to native scrolling otherwise. Elements keep clear
 * of the fixed header through their CSS `scroll-margin-top`, which both
 * Lenis and native scrolling respect, so no extra offset is needed.
 */
export function useScrollTo() {
  const lenis = useLenis()
  const reducedMotion = usePrefersReducedMotion()
  return useCallback(
    (target, { immediate = false, offset = 0 } = {}) => {
      if (lenis) {
        // Lenis re-measures the page on a debounce; measure now so a target in
        // content that has only just rendered is not clamped to the old height.
        lenis.resize()
        lenis.scrollTo(target, { immediate, offset, duration: 1.2 })
        return
      }
      const behavior = immediate || reducedMotion ? 'auto' : 'smooth'
      if (typeof target === 'number') {
        window.scrollTo({ top: target + offset, behavior })
        return
      }
      const element = typeof target === 'string' ? document.querySelector(target) : target
      if (!element) return
      if (offset) {
        const top = element.getBoundingClientRect().top + window.scrollY + offset
        window.scrollTo({ top, behavior })
        return
      }
      element.scrollIntoView({ behavior, block: 'start' })
    },
    [lenis, reducedMotion],
  )
}
