import { lazy, Suspense, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import AlphabetRail from './AlphabetRail.jsx'
import ErrorBoundary from '@/components/common/ErrorBoundary.jsx'
import PageLoader from '@/components/common/PageLoader.jsx'
import ScrollManager from '@/components/common/ScrollManager.jsx'
import WhatsAppButton from '@/components/common/WhatsAppButton.jsx'
import { whatsappUrl } from '@/config/site.js'
import { useScrollTo } from '@/hooks/useLenis.js'
import { useMediaQuery } from '@/hooks/useMediaQuery.js'
import { requestScrollRefresh } from '@/utils/scrollRefresh.js'
import { easing } from '@/config/theme.js'

// Loaded on their own so each device only downloads the one it uses. A failed
// load just leaves the page without the effect.
const CustomCursor = lazy(() =>
  import('@/components/common/CustomCursor.jsx').catch(() => ({ default: () => null })),
)

const TapLetters = lazy(() =>
  import('@/components/common/TapLetters.jsx').catch(() => ({ default: () => null })),
)

/**
 * The playful pointer effect for this device: the custom cursor for a mouse or
 * trackpad, letters on tap for touch, and nothing for visitors who have asked
 * for less motion or more contrast.
 */
function usePointerEffect() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const touch = useMediaQuery('(pointer: coarse)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const moreContrast = useMediaQuery('(prefers-contrast: more)')
  const forcedColors = useMediaQuery('(forced-colors: active)')
  if (reducedMotion || moreContrast || forcedColors) return null
  if (finePointer) return CustomCursor
  return touch ? TapLetters : null
}

/** Keeps the outgoing page rendered while its exit animation plays. */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

export default function RootLayout() {
  const { pathname } = useLocation()
  const reducedMotion = useReducedMotion()
  const scrollTo = useScrollTo()
  const PointerEffect = usePointerEffect()

  return (
    <>
      <a
        href="#main"
        className="sr-only-focusable left-4 top-4 z-[100] rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg"
      >
        Skip to content
      </a>
      <Header />
      <AlphabetRail />

      {/* The WhatsApp button sticks to the bottom of the screen within this wrapper. */}
      <div>
        <main id="main" tabIndex={-1} className="outline-none">
          <AnimatePresence
            mode="wait"
            initial={false}
            onExitComplete={() => scrollTo(0, { immediate: true })}
          >
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: easing.outExpo } }}
              exit={{
                opacity: 0,
                y: reducedMotion ? 0 : -18,
                transition: { duration: 0.32, ease: [0.7, 0, 0.84, 0] },
              }}
              onAnimationComplete={() => requestScrollRefresh()}
            >
              <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  <FrozenOutlet />
                </Suspense>
              </ErrorBoundary>
              <ScrollManager />
            </motion.div>
          </AnimatePresence>
        </main>
        {whatsappUrl ? <WhatsAppButton /> : null}
      </div>

      <Footer />

      {PointerEffect ? (
        <Suspense fallback={null}>
          <PointerEffect />
        </Suspense>
      ) : null}
    </>
  )
}
