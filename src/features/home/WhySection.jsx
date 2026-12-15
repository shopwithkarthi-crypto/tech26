import { useState } from 'react'
import { motion } from 'motion/react'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import Icon from '@/components/common/Icon.jsx'
import { principles, vendorRoles } from '@/data/principles.js'
import { easing } from '@/config/theme.js'
import { useMediaQuery } from '@/hooks/useMediaQuery.js'
import { cn } from '@/utils/cn.js'

function ellipse(center, rx, ry) {
  return vendorRoles.map((_, index) => {
    const angle = (index / vendorRoles.length) * Math.PI * 2 - Math.PI / 2
    return { x: center.x + Math.cos(angle) * rx, y: center.y + Math.sin(angle) * ry }
  })
}

/**
 * Two compositions of the same diagram: landscape for wider screens and a
 * portrait one for phones, where the labels need more room to stay legible.
 */
const layouts = {
  wide: {
    viewBox: '0 0 600 400',
    center: { x: 300, y: 200 },
    scattered: [
      { x: 92, y: 70 },
      { x: 520, y: 58 },
      { x: 548, y: 300 },
      { x: 70, y: 318 },
      { x: 300, y: 36 },
      { x: 300, y: 362 },
    ],
    orbit: ellipse({ x: 300, y: 200 }, 150, 130),
    pill: { width: 128, height: 34, font: 12 },
    hub: { small: 44, large: 58, font: 15 },
  },
  compact: {
    viewBox: '0 0 380 440',
    center: { x: 190, y: 220 },
    scattered: [
      { x: 84, y: 60 },
      { x: 294, y: 100 },
      { x: 296, y: 330 },
      { x: 84, y: 378 },
      { x: 190, y: 26 },
      { x: 192, y: 414 },
    ],
    orbit: ellipse({ x: 190, y: 220 }, 108, 160),
    pill: { width: 150, height: 36, font: 14 },
    hub: { small: 44, large: 54, font: 17 },
  },
}
// Hand-offs between vendors in the fragmented model.
const tangles = [
  [0, 2],
  [1, 3],
  [4, 5],
  [0, 5],
  [1, 4],
  [2, 3],
]

/**
 * An interactive comparison: many disconnected vendors with tangled
 * hand-offs, versus one partner connecting every capability to the business.
 */
function PartnerDiagram({ unified }) {
  const compact = useMediaQuery('(max-width: 639px)')
  const layout = compact ? layouts.compact : layouts.wide
  const { center: CENTER, pill, hub } = layout
  const transition = { duration: 0.9, ease: easing.inOutQuart }
  const nodes = unified ? layout.orbit : layout.scattered

  return (
    <svg viewBox={layout.viewBox} className="h-auto w-full" aria-hidden="true">
      {tangles.map(([a, b]) => (
        <motion.line
          key={`t-${a}-${b}`}
          initial={false}
          animate={{
            x1: nodes[a].x,
            y1: nodes[a].y,
            x2: nodes[b].x,
            y2: nodes[b].y,
            opacity: unified ? 0 : 0.7,
          }}
          transition={transition}
          stroke="var(--c-muted)"
          strokeDasharray="4 6"
        />
      ))}
      {nodes.map((node, index) => (
        <motion.line
          key={`s-${index}`}
          initial={false}
          animate={{
            x1: CENTER.x,
            y1: CENTER.y,
            x2: node.x,
            y2: node.y,
            opacity: unified ? 1 : 0.35,
          }}
          transition={transition}
          stroke={unified ? '#4388FF' : 'var(--c-line-strong)'}
          strokeWidth={unified ? 1.6 : 1}
        />
      ))}
      <motion.circle
        cx={CENTER.x}
        cy={CENTER.y}
        initial={false}
        animate={{ r: unified ? hub.large : hub.small }}
        transition={transition}
        fill={unified ? 'url(#why-gradient)' : 'var(--c-surface-2)'}
        stroke="var(--c-line-strong)"
      />
      <text
        x={CENTER.x}
        y={CENTER.y}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Sora Variable, sans-serif"
        fontSize={hub.font}
        fontWeight="600"
        fill={unified ? '#fff' : 'var(--c-fg)'}
      >
        {unified ? 'Tech26' : 'You'}
      </text>
      <defs>
        <linearGradient id="why-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4388FF" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      {vendorRoles.map((role, index) => (
        <motion.g
          key={role.vendor}
          initial={false}
          animate={{ x: nodes[index].x, y: nodes[index].y }}
          transition={transition}
        >
          <rect
            x={-pill.width / 2}
            y={-pill.height / 2}
            width={pill.width}
            height={pill.height}
            rx={pill.height / 2}
            fill="var(--c-bg)"
            stroke={unified ? '#4388FF' : 'var(--c-line-strong)'}
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={pill.font}
            fontFamily="Manrope Variable, sans-serif"
            fill="var(--c-fg)"
          >
            {unified ? role.capability : role.vendor}
          </text>
        </motion.g>
      ))}
    </svg>
  )
}

export default function WhySection() {
  const [unified, setUnified] = useState(true)

  return (
    <section aria-labelledby="why-title" className="section-y relative">
      <div className="shell">
        <SectionHeading
          id="why-title"
          title="Technology Built Around Your Business."
          lede="Most businesses juggle a design agency, a development shop, a cloud vendor and a support desk. We bring all of it into one accountable team."
        />

        <div className="mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-line bg-surface p-4 sm:p-8">
              <div
                role="radiogroup"
                aria-label="Compare delivery models"
                className="mx-auto mb-4 flex w-fit rounded-full border border-line bg-bg p-1 text-sm"
              >
                {[
                  { value: false, label: 'Many vendors' },
                  { value: true, label: 'One partner' },
                ].map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={unified === option.value}
                    onClick={() => setUnified(option.value)}
                    data-cursor="stick"
                    className={cn(
                      'relative rounded-full px-4 py-2 font-medium transition-colors',
                      unified === option.value ? 'text-white' : 'text-muted hover:text-fg',
                    )}
                  >
                    {unified === option.value ? (
                      <motion.span
                        layoutId="why-toggle"
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">{option.label}</span>
                  </button>
                ))}
              </div>
              <PartnerDiagram unified={unified} />
              <p className="mt-2 text-center text-sm text-muted" aria-live="polite">
                {unified
                  ? 'One team connects every capability to your business, with one point of accountability.'
                  : 'Separate vendors mean hand-offs, duplicated effort and nobody owning the whole outcome.'}
              </p>
            </div>
          </div>

          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-5">
            {principles.map((principle) => (
              <li key={principle.title}>
                <Icon name={principle.icon} className="size-5 text-accent" />
                <h3 className="mt-3 font-sans text-base font-semibold">{principle.title}</h3>
                <p className="mt-1 text-sm text-muted">{principle.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
