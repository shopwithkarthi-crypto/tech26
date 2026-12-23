import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { easing } from '@/config/theme.js'
import { MENU_ITEMS as ITEMS, menuItems } from './menuItems.js'

/**
 * Desktop mega menu panel, shared by Services and Products. Opens on hover or
 * click; closes on Escape (returning focus to the trigger), outside click, or
 * when focus leaves both trigger and panel. Inside, arrow keys, Home and End
 * move between links. The panel sits after the header in the DOM, so Tab is
 * routed by hand: Tab on the last link continues to the next navigation item,
 * Shift+Tab on the first returns to the trigger.
 */
export default function MegaMenuPanel({
  id,
  label,
  open,
  onOpen,
  onScheduleClose,
  onClose,
  triggerRef,
  children,
}) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') {
        onClose()
        triggerRef.current?.focus()
      }
    }
    const onPointerDown = (event) => {
      if (panelRef.current?.contains(event.target) || triggerRef.current?.contains(event.target))
        return
      onClose()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open, onClose, triggerRef])

  const handleBlur = (event) => {
    const next = event.relatedTarget
    if (next && (panelRef.current?.contains(next) || triggerRef.current?.contains(next))) return
    onClose()
  }

  const handleKeyDown = (event) => {
    const items = menuItems(panelRef.current)
    const current = items.indexOf(document.activeElement)
    if (!items.length || current === -1) return
    const focus = (index) => {
      event.preventDefault()
      items[(index + items.length) % items.length].focus()
    }
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        return focus(current + 1)
      case 'ArrowUp':
      case 'ArrowLeft':
        return focus(current - 1)
      case 'Home':
        return focus(0)
      case 'End':
        return focus(items.length - 1)
      case 'Tab':
        if (event.shiftKey && current === 0) {
          event.preventDefault()
          triggerRef.current?.focus()
        } else if (!event.shiftKey && current === items.length - 1) {
          event.preventDefault()
          onClose()
          const nextItem = triggerRef.current?.closest('li')?.nextElementSibling
          nextItem?.querySelector(ITEMS)?.focus()
        }
        return undefined
      default:
        return undefined
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id={id}
          role="region"
          aria-label={label}
          onPointerEnter={onOpen}
          onPointerLeave={onScheduleClose}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, y: -8, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            opacity: 0,
            y: -6,
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.25, ease: easing.outExpo },
          }}
          transition={{ duration: 0.45, ease: easing.outExpo }}
          className="absolute inset-x-0 top-full hidden border-b border-line bg-bg/95 backdrop-blur-xl lg:block"
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
