import { useEffect, useRef } from 'react'
import { resolveCursorTarget } from '@/utils/cursorTarget.js'
import { releaseLetters } from '@/utils/letterBurst.js'

// A finger that travels further than this is scrolling or swiping, not tapping.
const TAP_SLOP = 10

/**
 * The touch counterpart of the custom cursor: every tap releases the next
 * letters of the alphabet. Mounted only for touch devices without
 * reduced-motion, increased-contrast or forced-colors preferences.
 */
export default function TapLetters() {
  const burstRef = useRef(null)

  useEffect(() => {
    const burst = burstRef.current
    let start = null

    const onDown = (event) => {
      start = event.isPrimary ? { x: event.clientX, y: event.clientY } : null
    }
    // The browser cancels the pointer as soon as it takes over for scrolling.
    const onCancel = () => {
      start = null
    }
    const onUp = (event) => {
      if (!start) return
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y)
      start = null
      if (moved > TAP_SLOP || resolveCursorTarget(event.target).state === 'text') return
      releaseLetters(burst, event.clientX, event.clientY)
    }

    const passive = { passive: true }
    document.addEventListener('pointerdown', onDown, passive)
    document.addEventListener('pointerup', onUp, passive)
    document.addEventListener('pointercancel', onCancel, passive)
    return () => {
      document.removeEventListener('pointerdown', onDown, passive)
      document.removeEventListener('pointerup', onUp, passive)
      document.removeEventListener('pointercancel', onCancel, passive)
      burst.replaceChildren()
    }
  }, [])

  return (
    <div aria-hidden="true" className="cursor">
      <div ref={burstRef} className="cursor-burst" />
    </div>
  )
}
