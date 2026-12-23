/**
 * Design tokens for JavaScript consumers (three.js shaders, canvas drawing).
 * CSS tokens live in `src/styles/index.css` — keep the two in sync.
 */
export const palette = {
  dark: {
    bg: '#08090D',
    surface: '#11131A',
    fg: '#F8FAFC',
    muted: '#94A3B8',
  },
  light: {
    bg: '#FFFFFF',
    surface: '#F5F7FA',
    fg: '#0F172A',
    muted: '#5C6B80',
  },
  primary: '#2563EB',
  electric: '#4388FF',
  violet: '#7C3AED',
}

export const easing = {
  outExpo: [0.16, 1, 0.3, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
}

export const THEME_STORAGE_KEY = 'tech26-theme'
