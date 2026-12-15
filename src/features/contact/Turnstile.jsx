import { useEffect, useRef } from 'react'

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let scriptPromise

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve()
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      script.defer = true
      script.onload = () => resolve()
      script.onerror = () => {
        scriptPromise = undefined
        reject(new Error('The spam-protection check could not load.'))
      }
      document.head.appendChild(script)
    })
  }
  return scriptPromise
}

/**
 * Cloudflare Turnstile widget. Rendered only when VITE_TURNSTILE_SITE_KEY is
 * set; the token must be verified server-side by the inquiry endpoint.
 */
export default function Turnstile({ siteKey, theme = 'dark', onToken, onError }) {
  const containerRef = useRef(null)
  const callbacks = useRef({ onToken, onError })

  useEffect(() => {
    callbacks.current = { onToken, onError }
  }, [onToken, onError])

  useEffect(() => {
    let widgetId
    let cancelled = false

    loadTurnstile()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return
        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme,
          callback: (token) => callbacks.current.onToken?.(token),
          'expired-callback': () => callbacks.current.onToken?.(''),
          'error-callback': () => callbacks.current.onToken?.(''),
        })
      })
      .catch((error) => callbacks.current.onError?.(error))

    return () => {
      cancelled = true
      if (widgetId !== undefined) window.turnstile?.remove(widgetId)
    }
  }, [siteKey, theme])

  return <div ref={containerRef} className="min-h-[65px]" />
}
