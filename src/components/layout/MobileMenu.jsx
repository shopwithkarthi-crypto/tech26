import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { MinusIcon, PlusIcon, XIcon } from 'lucide-react'
import Logo from '@/components/common/Logo.jsx'
import Button from '@/components/ui/Button.jsx'
import ThemeToggle from '@/components/ui/ThemeToggle.jsx'
import { mainNav } from '@/data/navigation.js'
import { servicesByGroup } from '@/data/services.js'
import { productIndex as products, productStyle } from '@/data/productIndex.js'
import { ProductMark } from '@/components/products/ProductLogo.jsx'
import { contact } from '@/config/site.js'
import { useLenis } from '@/hooks/useLenis.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'
import { cn } from '@/utils/cn.js'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Full-screen, focus-trapped navigation dialog for small screens. */
export default function MobileMenu({ open, onClose, returnFocusRef }) {
  const dialogRef = useRef(null)
  const lenis = useLenis()
  // The expanded submenu: 'services', 'products' or null. One at a time.
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (!open) return undefined
    const returnTarget = returnFocusRef.current
    const root = document.documentElement
    root.style.overflow = 'hidden'
    lenis?.stop()
    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.querySelector(FOCUSABLE)?.focus()
    }, 50)

    return () => {
      window.clearTimeout(focusTimer)
      root.style.overflow = ''
      lenis?.start()
      returnTarget?.focus()
    }
  }, [open, lenis, returnFocusRef])

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      onClose()
      return
    }
    if (event.key !== 'Tab') return
    const focusable = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <AnimatePresence onExitComplete={() => setExpanded(null)}>
      {open ? (
        <motion.div
          ref={dialogRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          onKeyDown={handleKeyDown}
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.6, ease: easing.inOutQuart }}
          className="fixed inset-0 z-[60] flex flex-col bg-bg lg:hidden"
          data-lenis-prevent
        >
          <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between">
            <Link to={paths.home} onClick={onClose} aria-label="Tech26 — home">
              <Logo />
            </Link>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                data-cursor="stick"
                className="grid size-10 place-items-center rounded-full border border-line"
              >
                <XIcon aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>

          <nav aria-label="Mobile" className="shell flex-1 overflow-y-auto pb-10 pt-6">
            <ul className="border-t border-line">
              {mainNav.map((item, index) => (
                <motion.li
                  key={item.label}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: easing.outExpo, delay: 0.15 + index * 0.05 }}
                >
                  {item.mega ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((value) => (value === item.mega ? null : item.mega))
                        }
                        aria-expanded={expanded === item.mega}
                        aria-controls={`mobile-${item.mega}`}
                        className="flex w-full items-center justify-between py-4 text-left font-display text-[2rem] font-semibold tracking-[-0.03em]"
                      >
                        {item.label}
                        {expanded === item.mega ? (
                          <MinusIcon aria-hidden="true" className="size-5 text-muted" />
                        ) : (
                          <PlusIcon aria-hidden="true" className="size-5 text-muted" />
                        )}
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === 'products' && item.mega === 'products' ? (
                          <motion.div
                            id="mobile-products"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: easing.outExpo }}
                            className="overflow-hidden"
                          >
                            <ul className="space-y-1 pb-6">
                              {products.map((product) => (
                                <li key={product.slug}>
                                  <Link
                                    to={paths.product(product.slug)}
                                    onClick={onClose}
                                    className="product-scope flex items-center gap-3 rounded-xl py-2"
                                    style={productStyle(product)}
                                  >
                                    <ProductMark product={product} className="size-9" />
                                    <span className="min-w-0">
                                      <span className="block text-base font-medium leading-tight">
                                        {product.name}
                                      </span>
                                      <span className="block text-sm text-muted">
                                        {product.shortCategory}
                                      </span>
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link
                              to={paths.products}
                              onClick={onClose}
                              className="mb-6 inline-block text-sm font-medium text-accent"
                            >
                              View all products
                            </Link>
                          </motion.div>
                        ) : null}
                        {expanded === 'services' && item.mega === 'services' ? (
                          <motion.div
                            id="mobile-services"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: easing.outExpo }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-6 pb-6">
                              {servicesByGroup.map((group) => (
                                <div key={group.id}>
                                  <p className="text-xs font-medium text-muted">{group.name}</p>
                                  <ul className="mt-2 space-y-1">
                                    {group.items.map((service) => (
                                      <li key={service.slug}>
                                        <Link
                                          to={paths.service(service.slug)}
                                          onClick={onClose}
                                          className="flex items-center gap-3 py-1.5 text-base"
                                        >
                                          <span className="w-4 font-mono text-xs text-accent">
                                            {service.letter}
                                          </span>
                                          {service.title}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                              <Link
                                to={paths.services}
                                onClick={onClose}
                                className="inline-block text-sm font-medium text-accent"
                              >
                                View all services
                              </Link>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.to === paths.home}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between py-4 font-display text-[2rem] font-semibold tracking-[-0.03em]',
                          isActive ? 'text-fg' : 'text-fg/80',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive ? (
                            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  )}
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-4">
              <Button to={paths.contact} size="lg" arrow onClick={onClose} className="w-full">
                Start your project
              </Button>
              <a href={`mailto:${contact.email}`} className="text-center text-sm text-muted">
                {contact.email}
              </a>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
