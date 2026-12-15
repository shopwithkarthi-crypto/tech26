import { useRef } from 'react'
import ScrollHighlight from '@/components/animations/ScrollHighlight.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'
import { paths } from '@/routes/paths.js'
import { gsap, useGSAP } from '@/utils/gsap.js'

const milestones = [
  { label: 'Idea', x: 40, y: 150 },
  { label: 'Architecture', x: 400, y: 62 },
  { label: 'Product', x: 760, y: 128 },
  { label: 'Growth', x: 1150, y: 36 },
]

const PATH =
  'M40 150 C 160 150, 250 62, 400 62 S 620 150, 760 128 S 980 40, 1060 60 S 1120 44, 1150 36'

export default function WhoWeAreSection() {
  const svgRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion) return
      const path = svgRef.current.querySelector('[data-path]')
      const nodes = svgRef.current.querySelectorAll('[data-node]')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: svgRef.current, start: 'top 85%', end: 'bottom 40%', scrub: 0.6 },
      })
      tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 }, 0)
      nodes.forEach((node, index) => {
        tl.fromTo(
          node,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.12 },
          (index / (nodes.length - 1)) * 0.88,
        )
      })
    },
    { scope: svgRef, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return (
    <section aria-labelledby="who-title" className="section-y relative">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 id="who-title" className="sr-only">
              Who we are
            </h2>
            <ScrollHighlight
              as="p"
              text="We don’t just write code. We build what’s next."
              className="max-w-[14ch] font-display text-h1 font-semibold"
            />
          </div>
          <div className="space-y-5 text-lead text-muted lg:col-span-4 lg:pt-4">
            <p>
              Tech26 is a technology partner for businesses that want more than a vendor. We listen
              first, turn ideas into clear plans, and build software that is scalable, secure and
              simple to use — then stay to help it grow.
            </p>
            <p>
              Whether you are a startup shaping a first product or an established business
              modernising how it works, strategy, design, engineering and support come together in
              one team.
            </p>
            <TextLink to={paths.about} className="pt-3 text-base">
              More about Tech26
            </TextLink>
          </div>
        </div>

        {/* Phones: the same four milestones as a short vertical sequence. */}
        <ol
          aria-label="An idea becomes an architecture, then a product, then growth."
          className="mt-14 space-y-5 border-l border-line pl-6 md:hidden"
        >
          {milestones.map((point, index) => (
            <li key={point.label} className="relative font-mono text-sm text-muted">
              <span
                aria-hidden="true"
                className="absolute -left-[30.5px] top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-electric bg-bg"
              />
              {`0${index + 1} ${point.label}`}
            </li>
          ))}
        </ol>

        <figure className="mt-20 hidden md:block lg:mt-28">
          <svg
            ref={svgRef}
            viewBox="0 0 1200 200"
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="An idea becomes an architecture, then a product, then growth."
          >
            <path d={PATH} fill="none" stroke="var(--c-line)" strokeWidth="1.5" />
            <path
              data-path
              d={PATH}
              pathLength="1"
              fill="none"
              stroke="url(#who-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={reducedMotion ? 0 : 1}
            />
            <defs>
              <linearGradient id="who-gradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#4388FF" />
                <stop offset="1" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            {milestones.map((point, index) => (
              <g key={point.label} data-node>
                <circle cx={point.x} cy={point.y} r="16" fill="var(--c-glow)" />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="6"
                  fill="var(--c-bg)"
                  stroke="#4388FF"
                  strokeWidth="2"
                />
                <text
                  x={point.x}
                  y={point.y + (index % 2 === 0 ? 42 : -30)}
                  textAnchor={
                    index === 0 ? 'start' : index === milestones.length - 1 ? 'end' : 'middle'
                  }
                  fontFamily="JetBrains Mono Variable, monospace"
                  fontSize="15"
                  fill="var(--c-muted)"
                >
                  {`0${index + 1} ${point.label}`}
                </text>
              </g>
            ))}
          </svg>
        </figure>
      </div>
    </section>
  )
}
