import { useCallback, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext } from './theme-context.js'
import { THEME_STORAGE_KEY, palette } from '@/config/theme.js'

const readInitialTheme = () => {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

const applyTheme = (theme) => {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'light' ? palette.light.bg : palette.dark.bg)
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme)

  /**
   * Toggle the theme. When the View Transitions API is available, the new
   * theme is revealed as a circle expanding from the toggle button.
   */
  const toggleTheme = useCallback(
    (event) => {
      const next = theme === 'dark' ? 'light' : 'dark'
      const commit = () => {
        applyTheme(next)
        flushSync(() => setTheme(next))
      }

      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || reduceMotion) {
        commit()
        return
      }

      const rect = event?.currentTarget?.getBoundingClientRect?.()
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
      const y = rect ? rect.top + rect.height / 2 : 0
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = document.startViewTransition(commit)
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            {
              duration: 700,
              easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          )
        })
        .catch(() => {})
    },
    [theme],
  )

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
