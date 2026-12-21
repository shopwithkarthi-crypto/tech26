import WhatsAppIcon from './WhatsAppIcon.jsx'
import { whatsappUrl } from '@/config/site.js'

/**
 * Floating WhatsApp button. It is `sticky` at the end of the page content
 * rather than `fixed`, so it stays in the corner while reading and leaves with
 * the content instead of covering the footer, which has its own link.
 */
export default function WhatsAppButton() {
  return (
    <div className="pointer-events-none sticky bottom-0 z-40 h-0">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        data-cursor="stick"
        className="pointer-events-auto absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 grid size-12 place-items-center rounded-full bg-[#1da851] text-white shadow-[0_12px_32px_-10px_rgb(0_0_0/0.55)] transition-colors duration-300 hover:bg-[#178a43] lg:bottom-6 lg:right-6 lg:size-14"
      >
        <WhatsAppIcon className="size-6 lg:size-7" />
      </a>
    </div>
  )
}
