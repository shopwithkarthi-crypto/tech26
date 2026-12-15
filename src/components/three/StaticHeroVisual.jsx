import { useId } from 'react'
import { cn } from '@/utils/cn.js'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

/**
 * SVG stand-in for the WebGL hero: the alphabet set around a ring with the
 * number 26 at its centre. Shown before WebGL loads and on devices where 3D
 * is disabled (reduced motion, low power, no WebGL).
 */
export default function StaticHeroVisual({ className }) {
  const id = useId()
  return (
    <svg viewBox="0 0 600 600" className={cn('h-full w-full', className)} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4388FF" />
          <stop offset="0.5" stopColor="#2563EB" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <radialGradient id={`${id}-r`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#4388FF" stopOpacity="0.22" />
          <stop offset="1" stopColor="#4388FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="290" fill={`url(#${id}-r)`} />
      <g className="origin-center animate-spin-slow" style={{ transformBox: 'fill-box' }}>
        <circle
          cx="300"
          cy="300"
          r="236"
          fill="none"
          stroke="var(--c-line-strong)"
          strokeDasharray="1 7"
        />
        {LETTERS.map((letter, index) => {
          const angle = (index / LETTERS.length) * Math.PI * 2 - Math.PI / 2
          const x = 300 + Math.cos(angle) * 262
          const y = 300 + Math.sin(angle) * 262
          return (
            <text
              key={letter}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="JetBrains Mono Variable, monospace"
              fontSize="13"
              fill={index === 0 || index === 25 ? '#4388FF' : 'var(--c-muted)'}
            >
              {letter}
            </text>
          )
        })}
      </g>
      <circle cx="300" cy="300" r="180" fill="none" stroke="var(--c-line)" />
      <text
        x="300"
        y="312"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="Sora Variable, Sora, sans-serif"
        fontWeight="700"
        fontSize="210"
        letterSpacing="-12"
        fill={`url(#${id}-g)`}
      >
        26
      </text>
    </svg>
  )
}
