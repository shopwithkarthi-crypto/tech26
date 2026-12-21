import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import { ChevronDownIcon } from 'lucide-react'
import Logo from '@/components/common/Logo.jsx'
import Button from '@/components/ui/Button.jsx'
import ThemeToggle from '@/components/ui/ThemeToggle.jsx'
import ServicesMegaMenu from './ServicesMegaMenu.jsx'
import MobileMenu from './MobileMenu.jsx'
import { mainNav } from '@/data/navigation.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

const linkBase = 'relative rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors'

function ActiveMark() {
  return (
    <motion.span
      layoutId="nav-active"
      aria-hidden="true"
      className="absolute inset-x-3.5 -bottom-px h-px bg-accent"
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
    />
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const triggerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const closeTimer = useRef(0)

  // Close menus whenever the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMegaOpen(false)
    setMobileOpen(false)
  }

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 24)
      if (y < 160) setHidden(false)
      else if (y > lastY + 6) setHidden(true)
      else if (y < lastY - 6) setHidden(false)
      lastY = y
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  const closeMega = useCallback(() => setMegaOpen(false), [])
  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  const scheduleCloseMega = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160)
  }

  const servicesActive = pathname.startsWith(paths.services)
  const solid = scrolled || megaOpen

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo',
          hidden && !megaOpen ? '-translate-y-[calc(100%+3rem)]' : 'translate-y-0',
        )}
      >
        <div
          className={cn(
            'border-b transition-[background-color,border-color,backdrop-filter] duration-500',
            solid ? 'border-line bg-bg/80 backdrop-blur-xl' : 'border-transparent bg-transparent',
          )}
        >
          <div className="shell flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
            <Link to={paths.home} aria-label="Tech26 — home" className="rounded-lg">
              <Logo />
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center">
                {mainNav.map((item) =>
                  item.mega ? (
                    <li
                      key={item.label}
                      onPointerEnter={openMega}
                      onPointerLeave={scheduleCloseMega}
                    >
                      <button
                        ref={triggerRef}
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="services-menu"
                        onClick={() => setMegaOpen((open) => !open)}
                        className={cn(
                          linkBase,
                          'inline-flex items-center gap-1',
                          servicesActive || megaOpen ? 'text-fg' : 'text-muted hover:text-fg',
                        )}
                      >
                        {item.label}
                        <ChevronDownIcon
                          aria-hidden="true"
                          className={cn(
                            'size-3.5 transition-transform duration-300',
                            megaOpen && 'rotate-180',
                          )}
                        />
                        {servicesActive ? <ActiveMark /> : null}
                      </button>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <NavLink
                        to={item.to}
                        end={item.to === paths.home}
                        className={({ isActive }) =>
                          cn(linkBase, isActive ? 'text-fg' : 'text-muted hover:text-fg')
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {item.label}
                            {isActive ? <ActiveMark /> : null}
                          </>
                        )}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button to={paths.contact} size="sm" className="max-[359px]:hidden">
                Let’s talk
              </Button>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                data-cursor="stick"
                className="group grid size-10 place-items-center rounded-full border border-line lg:hidden"
              >
                <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
                  <span className="h-px w-full bg-fg transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="h-px w-2/3 bg-fg transition-[width] duration-300 group-hover:w-full" />
                </span>
              </button>
            </div>
          </div>
        </div>

        <ServicesMegaMenu
          open={megaOpen}
          onOpen={openMega}
          onScheduleClose={scheduleCloseMega}
          onClose={closeMega}
          triggerRef={triggerRef}
        />
        <ScrollProgressBar />
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </>
  )
}

/** Thin scroll progress line under the header on screens without the A–Z rail. */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-electric via-primary to-violet xl:hidden"
    />
  )
}
