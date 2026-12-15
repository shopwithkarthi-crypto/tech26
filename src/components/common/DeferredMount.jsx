import { startTransition, useEffect, useRef, useState } from 'react'
import { whenIdle } from '@/utils/device.js'

// Sections waiting for the idle fallback mount one at a time, so they never
// combine into a single long task.
const queue = []
let pumping = false

function pump() {
  if (pumping || queue.length === 0) return
  pumping = true
  whenIdle(() => {
    queue.shift()?.()
    pumping = false
    window.setTimeout(pump, 60)
  }, 2000)
}

/**
 * Mounts its children shortly before they scroll into view, so content far
 * below the fold costs nothing during the initial page load. Anything still
 * waiting is mounted during idle time a few seconds later, so the whole page
 * remains available to screen readers, crawlers and in-page search.
 *
 * Use it only below the last pinned section: mounting changes the height of
 * the placeholder, which would move any ScrollTrigger positioned after it.
 */
export default function DeferredMount({
  children,
  idleDelay = 2500,
  placeholderClassName = 'min-h-[100svh]',
}) {
  const ref = useRef(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (mounted) return undefined
    const mount = () => startTransition(() => setMounted(true))
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) {
      mount()
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) mount()
      },
      { rootMargin: '150% 0px' },
    )
    observer.observe(element)

    const queued = () => mount()
    const timer = window.setTimeout(() => {
      queue.push(queued)
      pump()
    }, idleDelay)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      const index = queue.indexOf(queued)
      if (index !== -1) queue.splice(index, 1)
    }
  }, [mounted, idleDelay])

  if (mounted) return children
  return <div ref={ref} aria-hidden="true" className={placeholderClassName} />
}
