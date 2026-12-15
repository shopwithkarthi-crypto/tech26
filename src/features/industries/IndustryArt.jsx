import { useId } from 'react'
import { cn } from '@/utils/cn.js'

/**
 * Generative line art per industry — one visual language (thin strokes,
 * blue-to-violet accents on a dot grid) with a motif drawn from each field.
 */
const motifs = {
  ledger: (g) => (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const x = 70 + i * 34
        const top = 80 + ((i * 37) % 70)
        const bottom = top + 40 + ((i * 23) % 50)
        return (
          <g key={i}>
            <line x1={x} y1={top - 18} x2={x} y2={bottom + 18} stroke="var(--c-line-strong)" />
            <rect
              x={x - 8}
              y={top}
              width="16"
              height={bottom - top}
              rx="3"
              fill={i % 3 === 1 ? g : 'none'}
              stroke={g}
              strokeWidth="1.5"
            />
          </g>
        )
      })}
    </>
  ),
  facets: (g) => (
    <>
      <path d="M200 40 L290 110 L200 260 L110 110 Z" fill="none" stroke={g} strokeWidth="1.8" />
      <path
        d="M110 110 H290 M155 110 L200 40 L245 110 M155 110 L200 260 L245 110"
        fill="none"
        stroke="var(--c-line-strong)"
      />
      <path d="M200 40 L245 110 L200 260 Z" fill={g} opacity="0.25" />
    </>
  ),
  grid: (g) => (
    <>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={80 + col * 50}
            y={60 + row * 50}
            width="36"
            height="36"
            rx="6"
            fill={(row + col) % 4 === 0 ? g : 'none'}
            stroke={(row * col) % 3 === 0 ? g : 'var(--c-line-strong)'}
            strokeWidth="1.4"
          />
        )),
      )}
    </>
  ),
  routes: (g) => (
    <>
      <path
        d="M60 230 C 120 120, 200 220, 260 120 S 330 60, 350 70"
        fill="none"
        stroke={g}
        strokeWidth="2"
        strokeDasharray="5 6"
      />
      <path
        d="M60 230 C 140 250, 230 200, 340 220"
        fill="none"
        stroke="var(--c-line-strong)"
        strokeDasharray="4 6"
      />
      {[
        [60, 230],
        [260, 120],
        [350, 70],
        [340, 220],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="14" fill="var(--c-glow)" />
          <circle cx={x} cy={y} r="5" fill="var(--c-bg)" stroke={g} strokeWidth="2" />
        </g>
      ))}
    </>
  ),
  pulse: (g) => (
    <>
      <path
        d="M30 160 H130 L150 100 L175 220 L200 70 L225 190 L245 160 H370"
        fill="none"
        stroke={g}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M30 200 H370" stroke="var(--c-line-strong)" strokeDasharray="2 6" />
      <circle cx="200" cy="70" r="6" fill={g} />
    </>
  ),
  blocks: (g) => (
    <>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={110 + i * 22}
          y={220 - i * 45}
          width={180 - i * 44}
          height="36"
          rx="6"
          fill={i === 3 ? g : 'none'}
          stroke={i % 2 ? 'var(--c-line-strong)' : g}
          strokeWidth="1.6"
        />
      ))}
      <path d="M200 40 L240 60 L200 80 L160 60 Z" fill="none" stroke={g} strokeWidth="1.6" />
    </>
  ),
  orbits: (g) => (
    <>
      {[50, 85, 120].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="150"
          r={r}
          fill="none"
          stroke={i === 1 ? g : 'var(--c-line-strong)'}
          strokeWidth="1.4"
          strokeDasharray={i === 2 ? '3 6' : undefined}
        />
      ))}
      <circle cx="200" cy="150" r="16" fill={g} />
      <circle cx="285" cy="150" r="7" fill="var(--c-bg)" stroke={g} strokeWidth="2" />
      <circle cx="115" cy="210" r="5" fill={g} />
    </>
  ),
  tiles: (g) => (
    <>
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <g key={`${row}-${col}`}>
            <rect
              x={110 + col * 62}
              y={50 + row * 70}
              width="52"
              height="58"
              rx="8"
              fill="none"
              stroke="var(--c-line-strong)"
            />
            <rect
              x={118 + col * 62}
              y={58 + row * 70}
              width="36"
              height="26"
              rx="4"
              fill={row === 1 && col === 1 ? g : 'var(--c-line)'}
            />
          </g>
        )),
      )}
    </>
  ),
  documents: (g) => (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${120 + i * 30} ${60 + i * 24})`}>
          <rect
            width="120"
            height="150"
            rx="10"
            fill="var(--c-bg)"
            stroke={i === 2 ? g : 'var(--c-line-strong)'}
            strokeWidth="1.6"
          />
          <path
            d="M18 30 H90 M18 50 H100 M18 70 H76"
            stroke={i === 2 ? g : 'var(--c-line)'}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
    </>
  ),
  rise: (g) => (
    <>
      <path
        d="M40 240 L120 190 L180 210 L250 130 L300 150 L360 60"
        fill="none"
        stroke={g}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M40 240 L120 190 L180 210 L250 130 L300 150 L360 60 V260 H40 Z"
        fill={g}
        opacity="0.12"
      />
      <path d="M335 60 H360 V85" fill="none" stroke={g} strokeWidth="2.4" />
    </>
  ),
}

export default function IndustryArt({ variant, className, label }) {
  const id = useId()
  const gradient = `url(#${id}-g)`
  const draw = motifs[variant] ?? motifs.grid

  return (
    <svg
      viewBox="0 0 400 300"
      className={cn('h-full w-full', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4388FF" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <pattern id={`${id}-dots`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="var(--c-line-strong)" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-dots)`} opacity="0.6" />
      {draw(gradient)}
    </svg>
  )
}
