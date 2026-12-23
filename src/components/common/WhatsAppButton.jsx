import { useEffect, useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { whatsappUrl } from '@/config/site.js'
import { whenIdle } from '@/utils/device.js'

/** Resolves once the page and its fonts have finished loading. */
function pageSettled() {
  const loaded =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }))
  return Promise.all([loaded, document.fonts?.ready])
}

/**
 * Floating WhatsApp button. It is `sticky` at the end of the page content
 * rather than `fixed`, so it stays in the corner while reading and leaves with
 * the content instead of covering the footer, which has its own link.
 *
 * The link appears once the page has settled. Sticky at the end of the
 * content, it would otherwise be pushed down the screen while the page grows
 * during load, which counts as a large layout shift.
 */
export default function WhatsAppButton() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancel = () => {}
    let active = true
    pageSettled().then(() => {
      if (active) cancel = whenIdle(() => setReady(true))
    })
    return () => {
      active = false
      cancel()
    }
  }, [])

  return (
    <div className="pointer-events-none sticky bottom-0 z-40 h-0">
      {ready ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
          data-cursor="stick"
          className="pointer-events-auto absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 grid size-12 animate-[fade-in_0.4s_ease-out] place-items-center rounded-full bg-[#1da851] text-white shadow-[0_12px_32px_-10px_rgb(0_0_0/0.55)] transition-colors duration-300 hover:bg-[#178a43] lg:bottom-6 lg:right-6 lg:size-14"
        >
          <WhatsAppIcon className="size-6 lg:size-7" />
        </a>
      ) : null}
    </div>
  )
}
