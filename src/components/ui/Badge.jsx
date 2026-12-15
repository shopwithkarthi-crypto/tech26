import { cn } from '@/utils/cn.js'

const tones = {
  neutral: 'border-line text-muted',
  accent: 'border-accent/40 text-accent bg-accent/8',
  demo: 'border-violet/40 text-fg bg-violet/10',
}

export default function Badge({ children, tone = 'neutral', dot = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span aria-hidden="true" className="relative flex size-1.5">
          <span className="absolute inset-0 animate-pulse-dot rounded-full bg-current" />
          <span className="relative size-1.5 rounded-full bg-current" />
        </span>
      ) : null}
      {children}
    </span>
  )
}
