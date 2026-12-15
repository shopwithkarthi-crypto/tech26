import { useCallback, useSyncExternalStore } from 'react'

/** Subscribe to a CSS media query. Returns `fallback` where matchMedia is unavailable. */
export function useMediaQuery(query, fallback = false) {
  const subscribe = useCallback(
    (onChange) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {}
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    [query],
  )

  const getSnapshot = () =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : fallback

  return useSyncExternalStore(subscribe, getSnapshot, () => fallback)
}
