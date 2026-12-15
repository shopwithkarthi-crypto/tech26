import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import StaticHeroVisual from './StaticHeroVisual.jsx'
import ErrorBoundary from '@/components/common/ErrorBoundary.jsx'
import { useTheme } from '@/hooks/useTheme.js'
import { canCreateWebGLContext, getDeviceCapability, whenIdle } from '@/utils/device.js'
import { cn } from '@/utils/cn.js'

const HeroParticles = lazy(() => import('./HeroParticles.jsx'))

/**
 * Chooses between the WebGL particle hero and its static SVG version.
 * The 3D chunk is requested only after the visitor's first interaction, so it
 * never competes with the page load; the static visual cross-fades out once
 * WebGL is ready. Visitors who never interact keep the static visual.
 */
export default function HeroVisual({ progressRef, className }) {
  const containerRef = useRef(null)
  const { theme } = useTheme()
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(true)

  useEffect(() => {
    const capability = getDeviceCapability()
    if (!capability.rich3d) return undefined
    let cancelled = false
    let cancelIdle = () => {}
    const events = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll']

    const start = () => {
      events.forEach((name) => window.removeEventListener(name, start))
      cancelIdle = whenIdle(() => {
        if (cancelled || !canCreateWebGLContext()) return
        // The "26" is rasterised from the display font, so wait for it to load.
        const fontReady = document.fonts?.load('700 100px "Sora Variable"') ?? Promise.resolve()
        fontReady
          .catch(() => {})
          .finally(() => {
            if (cancelled) return
            setEnabled(true)
          })
      }, 1200)
    }

    events.forEach((name) => window.addEventListener(name, start, { passive: true, once: true }))

    return () => {
      cancelled = true
      events.forEach((name) => window.removeEventListener(name, start))
      cancelIdle()
    }
  }, [])

  useEffect(() => {
    const element = containerRef.current
    if (!element || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: '120px',
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={cn('pointer-events-none', className)} aria-hidden="true">
      <StaticHeroVisual
        className={cn(
          'absolute inset-0 transition-opacity duration-[1200ms]',
          ready ? 'opacity-0' : 'opacity-100',
        )}
      />
      {enabled ? (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <HeroParticles
              className={cn(
                'absolute inset-0 transition-opacity duration-[1800ms]',
                ready ? 'opacity-100' : 'opacity-0',
              )}
              theme={theme}
              active={active}
              count={8500}
              progressRef={progressRef}
              onReady={() => setReady(true)}
            />
          </Suspense>
        </ErrorBoundary>
      ) : null}
    </div>
  )
}
