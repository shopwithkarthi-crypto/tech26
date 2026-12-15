import { cn } from '@/utils/cn.js'

/** Line illustrations for each delivery stage. Strokes draw in when active. */
const shapes = {
  discover: (
    <>
      <circle cx="52" cy="52" r="28" />
      <path d="M73 73 L100 100" />
      {[
        [40, 46],
        [56, 40],
        [60, 58],
        [44, 62],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" className="fill-current" />
      ))}
    </>
  ),
  strategize: (
    <>
      <path d="M14 96 L44 62 L70 76 L106 26" />
      <circle cx="14" cy="96" r="5" />
      <circle cx="44" cy="62" r="5" />
      <circle cx="70" cy="76" r="5" />
      <path d="M92 26 H106 V40" />
    </>
  ),
  design: (
    <>
      <rect x="12" y="16" width="96" height="88" rx="10" />
      <path d="M12 36 H108" />
      <rect x="24" y="48" width="34" height="44" rx="5" />
      <path d="M70 52 H96 M70 64 H90 M70 76 H96 M70 88 H84" />
    </>
  ),
  develop: (
    <>
      <path d="M40 34 L14 60 L40 86" />
      <path d="M80 34 L106 60 L80 86" />
      <path d="M68 24 L52 96" />
    </>
  ),
  test: (
    <>
      <rect x="18" y="14" width="84" height="92" rx="10" />
      <path d="M32 40 L38 46 L50 34 M60 40 H88" />
      <path d="M32 64 L38 70 L50 58 M60 64 H88" />
      <path d="M32 88 L38 94 L50 82 M60 88 H80" />
    </>
  ),
  deploy: (
    <>
      <path d="M36 82 C20 82 12 70 14 58 C16 46 28 40 38 42 C42 28 56 20 70 22 C86 24 96 36 96 50 C108 52 112 64 108 74 C104 82 96 82 90 82" />
      <path d="M60 104 V56 M46 70 L60 56 L74 70" />
    </>
  ),
  scale: (
    <>
      <path d="M14 104 H106" />
      <rect x="22" y="76" width="14" height="28" rx="3" />
      <rect x="46" y="60" width="14" height="44" rx="3" />
      <rect x="70" y="40" width="14" height="64" rx="3" />
      <path d="M22 50 L50 34 L68 42 L100 16 M86 16 H100 V30" />
    </>
  ),
}

export default function StageGlyph({ name, active = true, className }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(
        'transition-[color,opacity] duration-700',
        active ? 'text-accent opacity-100' : 'text-faint opacity-50',
        className,
      )}
    >
      {shapes[name]}
    </svg>
  )
}
