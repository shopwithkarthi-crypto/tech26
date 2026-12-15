let refreshTimer = 0

/**
 * Re-measure every ScrollTrigger once the layout settles. Requests that arrive
 * close together (route change, lazy sections, web fonts) share one refresh,
 * because each refresh re-records every scroll-driven animation.
 *
 * GSAP is imported on demand so pages and layouts can call this without
 * putting GSAP on the critical rendering path.
 */
export function requestScrollRefresh(delay = 120) {
  if (typeof window === 'undefined') return
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => {
    import('./gsap.js').then(({ ScrollTrigger }) => ScrollTrigger.refresh()).catch(() => {})
  }, delay)
}
