import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useScrollTo } from '@/hooks/useLenis.js'
import { requestScrollRefresh } from '@/utils/scrollRefresh.js'

/**
 * Mounted once per page: scrolls to `#hash` targets (including same-page hash
 * changes) and refreshes ScrollTrigger once the new page has laid out.
 */
export default function ScrollManager() {
  const { hash } = useLocation()
  const scrollTo = useScrollTo()

  useEffect(() => {
    if (!hash) return undefined
    const id = decodeURIComponent(hash.slice(1))
    // The target may live in a page chunk that is still loading, so keep
    // looking for a few seconds. This also re-runs once Lenis attaches.
    let attempts = 0
    let timer = 0
    const scrollToTarget = () => {
      const element = document.getElementById(id)
      if (element) scrollTo(element)
      else if (++attempts < 30) timer = window.setTimeout(scrollToTarget, 100)
    }
    timer = window.setTimeout(scrollToTarget, 160)
    return () => window.clearTimeout(timer)
  }, [hash, scrollTo])

  useEffect(() => {
    requestScrollRefresh()
    document.fonts?.ready.then(() => requestScrollRefresh()).catch(() => {})
  }, [])

  return null
}
