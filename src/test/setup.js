import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => cleanup())

// Tests run as a reduced-motion, small-screen visitor: no Lenis, no pinned
// sections and no WebGL — the accessible fallbacks are what gets rendered.
window.matchMedia = (query) => ({
  matches: query.includes('prefers-reduced-motion: reduce'),
  media: query,
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
})

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
window.IntersectionObserver = ObserverStub
window.ResizeObserver = ObserverStub
window.scrollTo = vi.fn()
Element.prototype.scrollIntoView = vi.fn()
HTMLCanvasElement.prototype.getContext = () => null
