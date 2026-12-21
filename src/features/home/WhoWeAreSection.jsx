import { useRef } from 'react'
import ScrollHighlight from '@/components/animations/ScrollHighlight.jsx'
import { TextLink } from '@/components/ui/SectionHeading.jsx'
import { useMediaQuery } from '@/hooks/useMediaQuery.js'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion.js'
import { paths } from '@/routes/paths.js'
import { gsap, useGSAP } from '@/utils/gsap.js'

/**
 * The same journey drawn twice: across the page on wide screens, and winding
 * down it on phones, where the labels need more room to stay legible.
 */
const layouts = {
  wide: {
    viewBox: '0 0 1200 200',
    path: 'M40 150 C 160 150, 250 62, 400 62 S 620 150, 760 128 S 980 40, 1060 60 S 1120 44, 1150 36',
    fontSize: 15,
    milestones: [
      { label: 'Idea', x: 40, y: 150, dx: 0, dy: 42, anchor: 'start' },
      { label: 'Architecture', x: 400, y: 62, dx: 0, dy: -30, anchor: 'middle' },
      { label: 'Product', x: 760, y: 128, dx: 0, dy: 42, anchor: 'middle' },
      { label: 'Growth', x: 1150, y: 36, dx: 0, dy: -30, anchor: 'end' },
    ],
  },
  compact: {
    viewBox: '0 0 350 440',
    path: 'M30 30 C 30 100, 270 70, 270 150 S 70 210, 70 285 S 310 330, 310 410',
    fontSize: 16,
    milestones: [
      { label: 'Idea', x: 30, y: 30, dx: 26, dy: 5, anchor: 'start' },
      { label: 'Architecture', x: 270, y: 150, dx: -26, dy: 5, anchor: 'end' },
      { label: 'Product', x: 70, y: 285, dx: 26, dy: 5, anchor: 'start' },
      { label: 'Growth', x: 310, y: 410, dx: -26, dy: 5, anchor: 'end' },
    ],
  },
}

export default function WhoWeAreSection() {
  const svgRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const compact = useMediaQuery('(max-width: 767px)')
  const layout = compact ? layouts.compact : layouts.wide

  useGSAP(
    () => {
      if (reducedMotion) return
      const path = svgRef.current.querySelector('[data-path]')
      const nodes = svgRef.current.querySelectorAll('[data-node]')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 85%',
          // The tall drawing has to finish while all of it is still on screen.
          end: compact ? 'bottom 75%' : 'bottom 40%',
          scrub: 0.6,
        },
      })
      // Without `autoRound: false` GSAP rounds the offset to whole pixels, and
      // the line pops in instead of drawing.
      tl.to(path, { strokeDashoffset: 0, duration: 1, autoRound: false }, 0)
      gsap.set(nodes, { autoAlpha: 0, y: 10 })
      nodes.forEach((node, index) => {
        tl.to(node, { autoAlpha: 1, y: 0, duration: 0.12 }, (index / (nodes.length - 1)) * 0.88)
      })
    },
    { scope: svgRef, dependencies: [reducedMotion, compact], revertOnUpdate: true },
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

        <figure className="mt-16 md:mt-20 lg:mt-28">
          <svg
            ref={svgRef}
            viewBox={layout.viewBox}
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="An idea becomes an architecture, then a product, then growth."
          >
            <path d={layout.path} fill="none" stroke="var(--c-line)" strokeWidth="1.5" />
            <path
              data-path
              d={layout.path}
              pathLength="1"
              fill="none"
              stroke="url(#who-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={reducedMotion ? 0 : 1}
            />
            <defs>
              <linearGradient id="who-gradient" x1="0" x2="1" y1="0" y2={compact ? 1 : 0}>
                <stop offset="0" stopColor="#4388FF" />
                <stop offset="1" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            {layout.milestones.map((point, index) => (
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
                  x={point.x + point.dx}
                  y={point.y + point.dy}
                  textAnchor={point.anchor}
                  fontFamily="JetBrains Mono Variable, monospace"
                  fontSize={layout.fontSize}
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
