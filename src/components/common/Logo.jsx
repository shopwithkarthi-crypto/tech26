import {
  LOGO_BLUE as BLUE,
  LOGO_HEIGHT,
  LOGO_INK as INK,
  LOGO_VIOLET as VIOLET,
  LOGO_WIDTH,
} from '@/assets/brands/tech26Logo.js'
import { cn } from '@/utils/cn.js'

/**
 * The Tech26 logo. Its colours are theme variables (`--c-logo-*` in
 * `index.css`): the navy letters turn white on the dark theme and the blue and
 * violet are slightly lighter there. Size it with `className`.
 */
export default function Logo({ className = 'h-6 w-auto sm:h-7' }) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
      className={cn('block shrink-0', className)}
      role="img"
      aria-label="Tech26"
      focusable="false"
    >
      <path fill="var(--c-logo-blue)" fillRule="evenodd" d={BLUE} />
      <path fill="var(--c-logo-violet)" d={VIOLET} />
      <path fill="var(--c-logo-ink)" fillRule="evenodd" d={INK} />
    </svg>
  )
}

/** The logo's shape as thin lines, for use as a large backdrop. */
export function LogoOutline({ className }) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
      className={cn('block overflow-visible', className)}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="var(--c-muted)" strokeWidth="1" opacity="0.45">
        {[BLUE, VIOLET, INK].map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}
