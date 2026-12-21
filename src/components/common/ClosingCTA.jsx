import SplitText from '@/components/animations/SplitText.jsx'
import Button from '@/components/ui/Button.jsx'
import { contact, whatsappUrl } from '@/config/site.js'
import { paths } from '@/routes/paths.js'

const TICKS = Array.from({ length: 26 }, (_, index) => index)

/**
 * The cinematic closing call to action, shared by most pages. An animated
 * conic aurora and a ring of 26 ticks echo the hero's sphere.
 */
export default function ClosingCTA({
  title = 'Your Next Big Idea Starts Here.',
  text = 'From your first idea to your next breakthrough, Tech26 is your complete technology partner.',
}) {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden py-[clamp(7rem,16vw,14rem)]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="cta-aurora absolute left-1/2 top-1/2 aspect-square w-[min(110vw,64rem)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[90px] dark:opacity-45" />
        <svg
          viewBox="0 0 400 400"
          className="absolute left-1/2 top-1/2 w-[min(120vw,56rem)] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-60"
        >
          {TICKS.map((index) => {
            const angle = (index / TICKS.length) * Math.PI * 2
            const inner = index % 13 === 0 ? 168 : 178
            return (
              <line
                key={index}
                x1={200 + Math.cos(angle) * inner}
                y1={200 + Math.sin(angle) * inner}
                x2={200 + Math.cos(angle) * 190}
                y2={200 + Math.sin(angle) * 190}
                stroke="var(--c-fg)"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
            )
          })}
          <circle cx="200" cy="200" r="190" fill="none" stroke="var(--c-line)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--c-bg)_78%)]" />
      </div>

      <div className="shell flex flex-col items-center text-center">
        <h2 id="cta-title" className="max-w-[13ch] text-display font-semibold">
          <SplitText text={title} />
        </h2>
        <p className="mt-8 max-w-[46ch] text-lead text-muted">{text}</p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Button to={paths.contact} size="lg" arrow magnetic>
            Let’s build together
          </Button>
          <Button
            href={whatsappUrl || `mailto:${contact.email}`}
            size="lg"
            variant="secondary"
            magnetic
          >
            {whatsappUrl ? 'Chat on WhatsApp' : 'Email our team'}
          </Button>
        </div>
      </div>
    </section>
  )
}
