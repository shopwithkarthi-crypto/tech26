import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import { ChevronDownIcon } from 'lucide-react'
import Logo from '@/components/common/Logo.jsx'
import Button from '@/components/ui/Button.jsx'
import ThemeToggle from '@/components/ui/ThemeToggle.jsx'
import ServicesMegaMenu from './ServicesMegaMenu.jsx'
import ProductsMegaMenu from './ProductsMegaMenu.jsx'
import { menuItems } from './menuItems.js'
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
  // Which desktop mega menu is open: 'services', 'products' or null.
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const servicesTriggerRef = useRef(null)
  const productsTriggerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const closeTimer = useRef(0)
  const megaOpen = openMenu !== null

  // Close menus whenever the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpenMenu(null)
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

  const closeMega = useCallback(() => setOpenMenu(null), [])
  const openMega = (name) => () => {
    window.clearTimeout(closeTimer.current)
    setOpenMenu(name)
  }
  const scheduleCloseMega = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160)
  }
  const focusFirstItem = (name) =>
    window.setTimeout(() => menuItems(document.getElementById(`${name}-menu`))[0]?.focus(), 0)

  const menus = {
    services: { ref: servicesTriggerRef, active: pathname.startsWith(paths.services) },
    products: { ref: productsTriggerRef, active: pathname.startsWith(paths.products) },
  }

  // Keyboard: ArrowDown opens the menu and enters it; Tab from an open
  // trigger enters it too, since the panel comes later in the page.
  const onTriggerKeyDown = (name) => (event) => {
    if (
      event.key === 'ArrowDown' ||
      (event.key === 'Tab' && !event.shiftKey && openMenu === name)
    ) {
      event.preventDefault()
      window.clearTimeout(closeTimer.current)
      setOpenMenu(name)
      focusFirstItem(name)
    }
  }
  const onTriggerBlur = (name) => (event) => {
    const panel = document.getElementById(`${name}-menu`)
    if (openMenu === name && !panel?.contains(event.relatedTarget) && event.relatedTarget) {
      setOpenMenu(null)
    }
  }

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
                      onPointerEnter={openMega(item.mega)}
                      onPointerLeave={scheduleCloseMega}
                    >
                      <button
                        ref={menus[item.mega].ref}
                        type="button"
                        aria-expanded={openMenu === item.mega}
                        aria-controls={`${item.mega}-menu`}
                        onClick={() =>
                          setOpenMenu((open) => (open === item.mega ? null : item.mega))
                        }
                        onKeyDown={onTriggerKeyDown(item.mega)}
                        onBlur={onTriggerBlur(item.mega)}
                        className={cn(
                          linkBase,
                          'inline-flex items-center gap-1',
                          menus[item.mega].active || openMenu === item.mega
                            ? 'text-fg'
                            : 'text-muted hover:text-fg',
                        )}
                      >
                        {item.label}
                        <ChevronDownIcon
                          aria-hidden="true"
                          className={cn(
                            'size-3.5 transition-transform duration-300',
                            openMenu === item.mega && 'rotate-180',
                          )}
                        />
                        {menus[item.mega].active ? <ActiveMark /> : null}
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
          open={openMenu === 'services'}
          onOpen={openMega('services')}
          onScheduleClose={scheduleCloseMega}
          onClose={closeMega}
          triggerRef={servicesTriggerRef}
        />
        <ProductsMegaMenu
          open={openMenu === 'products'}
          onOpen={openMega('products')}
          onScheduleClose={scheduleCloseMega}
          onClose={closeMega}
          triggerRef={productsTriggerRef}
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
