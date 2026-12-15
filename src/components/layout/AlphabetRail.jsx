import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { cn } from '@/utils/cn.js'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

/**
 * The signature scroll indicator: reading progress runs from A to Z.
 * Decorative (the information is visual only), so hidden from screen readers.
 */
export default function AlphabetRail() {
  const { pathname } = useLocation()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      setIndex(Math.min(25, Math.max(0, Math.floor(progress * 26))))
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [pathname])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-[3px] font-mono text-[9px] leading-[1.05] xl:flex 3xl:right-6"
    >
      {LETTERS.map((letter, i) => (
        <span
          key={letter}
          className={cn(
            'relative transition-[color,transform] duration-300',
            i < index && 'text-muted',
            i === index && 'scale-[1.35] font-semibold text-accent',
            i > index && 'text-faint/40',
          )}
        >
          {i === index ? (
            <span className="absolute right-[calc(100%+6px)] top-1/2 h-px w-3 -translate-y-1/2 bg-accent" />
          ) : null}
          {letter}
        </span>
      ))}
    </div>
  )
}
