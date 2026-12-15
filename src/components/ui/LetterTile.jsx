import { cn } from '@/utils/cn.js'

/** A letter from the Tech26 alphabet, shown as a compact index tile. */
export default function LetterTile({ letter, className, active = false }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-[0.65rem] border font-mono text-[0.8rem] font-medium transition-colors duration-300',
        active ? 'border-accent bg-accent/12 text-accent' : 'border-line text-muted',
        className,
      )}
    >
      {letter}
    </span>
  )
}
