import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import StaticHeroVisual from './StaticHeroVisual.jsx'
import ErrorBoundary from '@/components/common/ErrorBoundary.jsx'
import { useTheme } from '@/hooks/useTheme.js'
import { canCreateWebGLContext, getDeviceCapability, whenIdle } from '@/utils/device.js'
import { cn } from '@/utils/cn.js'

const HeroParticles = lazy(() => import('./HeroParticles.jsx'))

const INTERACTIONS = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll']
// Long enough for the headline reveal to finish before the 3D work starts.
const TOUCH_DELAY = 1600

/**
 * Chooses between the WebGL particle hero and its static SVG version, which
 * cross-fades out once WebGL is ready. The 3D chunk never competes with the
 * page load: with a mouse it waits for the first interaction. On touch the
 * first interaction is usually a scroll away from the hero, so there it loads
 * by itself shortly after the page has finished loading.
 */
export default function HeroVisual({ progressRef, className }) {
  const containerRef = useRef(null)
  const { theme } = useTheme()
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(true)
  const { touch } = getDeviceCapability()

  useEffect(() => {
    const capability = getDeviceCapability()
    if (!capability.rich3d) return undefined
    let cancelled = false
    let cancelIdle = () => {}
    let timer = 0

    const stopListening = () => {
      INTERACTIONS.forEach((name) => window.removeEventListener(name, start))
      window.removeEventListener('load', startSoon)
      window.clearTimeout(timer)
    }

    function start() {
      stopListening()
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

    function startSoon() {
      timer = window.setTimeout(start, TOUCH_DELAY)
    }

    if (!capability.touch) {
      INTERACTIONS.forEach((name) => window.addEventListener(name, start, { passive: true }))
    } else if (document.readyState === 'complete') {
      startSoon()
    } else {
      window.addEventListener('load', startSoon)
    }

    return () => {
      cancelled = true
      stopListening()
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
              count={touch ? 4500 : 8500}
              sway={touch}
              progressRef={progressRef}
              onReady={() => setReady(true)}
            />
          </Suspense>
        </ErrorBoundary>
      ) : null}
    </div>
  )
}
