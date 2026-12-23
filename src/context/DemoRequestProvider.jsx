import { lazy, Suspense, useCallback, useMemo, useState } from 'react'
import { DemoRequestContext } from './demo-request-context.js'

const loadDialog = () => import('@/components/products/DemoRequestDialog.jsx')
const DemoRequestDialog = lazy(loadDialog)

/**
 * One demo request dialog for the whole site. Any "Request a demo" button
 * calls `openDemoRequest(slug)` and the dialog opens with that product
 * selected. The dialog's code loads the first time it is needed (or when a
 * button is pointed at, via `prefetchDemoRequest`).
 */
export function DemoRequestProvider({ children }) {
  const [request, setRequest] = useState({ open: false, product: '', count: 0 })
  const [returnFocus, setReturnFocus] = useState(null)

  const openDemoRequest = useCallback((product = '') => {
    setReturnFocus(document.activeElement)
    setRequest((current) => ({ open: true, product, count: current.count + 1 }))
  }, [])

  const close = useCallback(() => setRequest((current) => ({ ...current, open: false })), [])

  const value = useMemo(
    () => ({ openDemoRequest, prefetchDemoRequest: () => loadDialog().catch(() => {}) }),
    [openDemoRequest],
  )

  return (
    <DemoRequestContext.Provider value={value}>
      {children}
      {request.count > 0 ? (
        <Suspense fallback={null}>
          <DemoRequestDialog
            key={request.count}
            open={request.open}
            product={request.product}
            onClose={close}
            returnFocus={returnFocus}
          />
        </Suspense>
      ) : null}
    </DemoRequestContext.Provider>
  )
}
