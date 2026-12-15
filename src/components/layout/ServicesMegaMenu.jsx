import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import LetterTile from '@/components/ui/LetterTile.jsx'
import Button from '@/components/ui/Button.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import { servicesByGroup } from '@/data/services.js'
import { paths } from '@/routes/paths.js'
import { easing } from '@/config/theme.js'

/**
 * Desktop services mega menu. Opens on hover or click, closes on Escape,
 * outside click or when focus leaves both the trigger and the panel.
 */
export default function ServicesMegaMenu({ open, onOpen, onScheduleClose, onClose, triggerRef }) {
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

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="services-menu"
          onPointerEnter={onOpen}
          onPointerLeave={onScheduleClose}
          onBlur={handleBlur}
          initial={{ opacity: 0, y: -8, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ opacity: 0, y: -6, clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.45, ease: easing.outExpo }}
          className="absolute inset-x-0 top-full hidden border-b border-line bg-bg/95 backdrop-blur-xl lg:block"
        >
          <div className="shell grid grid-cols-12 gap-8 py-10">
            {servicesByGroup.map((group) => (
              <div key={group.id} className="col-span-3">
                <p className="text-sm font-medium text-fg">{group.name}</p>
                <p className="mt-1 text-xs text-muted">{group.summary}</p>
                <ul className="mt-5 space-y-1">
                  {group.items.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={paths.service(service.slug)}
                        onClick={onClose}
                        className="group flex items-center gap-3 rounded-xl p-2 -ml-2 transition-colors hover:bg-fg/5"
                      >
                        <LetterTile
                          letter={service.letter}
                          className="size-8 group-hover:border-accent group-hover:text-accent"
                        />
                        <span className="text-[0.92rem] text-fg">{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-3 flex flex-col justify-between rounded-[1.25rem] border border-line bg-surface p-6">
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">
                  Not sure where to start?
                </p>
                <p className="mt-2 text-sm text-muted">
                  Tell us the problem. We’ll suggest the right mix of services — or tell you if you
                  don’t need us.
                </p>
              </div>
              <div className="mt-6 flex flex-col items-start gap-4">
                <Button to={paths.contact} size="sm" arrow onClick={onClose}>
                  Talk to our team
                </Button>
                <TextLink to={paths.services}>All services</TextLink>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
