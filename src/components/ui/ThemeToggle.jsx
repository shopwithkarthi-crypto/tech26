import { AnimatePresence, motion } from 'motion/react'
import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme.js'
import { cn } from '@/utils/cn.js'

export default function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme()
  const nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={nextLabel}
      data-cursor="stick"
      className={cn(
        'relative grid size-10 place-items-center overflow-hidden rounded-full border border-line text-fg transition-colors hover:border-line-strong hover:bg-fg/5',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 40 }}
          transition={{ duration: 0.3 }}
          className="grid place-items-center"
        >
          {theme === 'dark' ? (
            <SunIcon aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.6} />
          ) : (
            <MoonIcon aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.6} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
