import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { XIcon } from 'lucide-react'
import DemoRequestForm from './DemoRequestForm.jsx'
import ProductLogo from './ProductLogo.jsx'
import { getProductSummary as getProduct } from '@/data/productIndex.js'
import { useLenis } from '@/hooks/useLenis.js'
import { easing } from '@/config/theme.js'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Modal demo request. Traps focus, closes on Escape or the backdrop, pauses
 * page scrolling while open and returns focus to the button that opened it.
 */
export default function DemoRequestDialog({ open, product: slug, onClose, returnFocus }) {
  const dialogRef = useRef(null)
  const lenis = useLenis()
  const reducedMotion = useReducedMotion()
  const product = getProduct(slug)
  const title = product?.demoLabel ?? 'Request a demo'

  useEffect(() => {
    if (!open) return undefined
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    lenis?.stop()
    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.querySelector('input, select, textarea')?.focus()
    }, 80)
    return () => {
      window.clearTimeout(focusTimer)
      root.style.overflow = previousOverflow
      lenis?.start()
      if (returnFocus?.isConnected) returnFocus.focus()
    }
  }, [open, lenis, returnFocus])

  // Escape closes the dialog wherever focus is, even if it has left the dialog.
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const handleKeyDown = (event) => {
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
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-dialog-title"
            onKeyDown={handleKeyDown}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, ease: easing.outExpo }}
            data-lenis-prevent
            className="relative max-h-[calc(100dvh-1rem)] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-line bg-bg p-6 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.6)] sm:max-h-[calc(100dvh-3rem)] sm:rounded-[1.75rem] sm:p-10"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                {product ? <ProductLogo product={product} size="sm" /> : null}
                <h2 id="demo-dialog-title" className="mt-4 text-h3 font-semibold">
                  {title}
                </h2>
                <p className="mt-2 max-w-[46ch] text-sm text-muted">
                  {product?.kind === 'service'
                    ? 'Tell us about your business and the website you have in mind. We will reply to arrange a consultation.'
                    : 'Tell us a little about your business. We will reply to arrange a walkthrough based on how you work.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                data-cursor="stick"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-line-strong hover:bg-fg/5"
              >
                <XIcon aria-hidden="true" className="size-4" />
              </button>
            </div>
            <DemoRequestForm initialProduct={slug} onClose={onClose} className="mt-8" />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
