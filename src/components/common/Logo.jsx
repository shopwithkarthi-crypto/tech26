import { useId } from 'react'
import { cn } from '@/utils/cn.js'

/** The "26" tile — used in the header, footer and favicon. */
export function LogoMark({ className }) {
  const id = useId()
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('shrink-0', className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4388FF" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill="none"
        stroke={`url(#${id}-g)`}
        strokeWidth="3"
      />
      <text
        x="32"
        y="42.5"
        textAnchor="middle"
        fontFamily="Sora Variable, Sora, system-ui, sans-serif"
        fontSize="28"
        fontWeight="700"
        letterSpacing="-1.5"
        fill={`url(#${id}-g)`}
      >
        26
      </text>
    </svg>
  )
}

export default function Logo({ className, markClassName = 'size-8' }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={markClassName} />
      <span className="font-display text-[1.2rem] font-semibold tracking-[-0.045em] text-fg">
        Tech26
      </span>
    </span>
  )
}
