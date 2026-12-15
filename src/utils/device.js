let cached
let webglContextSupport

/**
 * Decide whether the device should render WebGL scenes. Heavy 3D is reserved
 * for desktop-class devices with a mouse or trackpad. Phones and touch-only
 * devices, reduced-motion users, data-saver mode, low core or memory counts
 * and browsers without WebGL get the static SVG version instead.
 *
 * These checks are cheap and safe to run during page load. Whether a WebGL
 * context can really be created is confirmed later by canCreateWebGLContext().
 */
export function getDeviceCapability() {
  if (cached) return cached
  if (typeof window === 'undefined') return { webgl: false, rich3d: false, mobile: false }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const saveData = Boolean(navigator.connection?.saveData)
  const cores = navigator.hardwareConcurrency ?? 4
  const memory = navigator.deviceMemory ?? 4
  const mobile = window.matchMedia?.('(max-width: 767px)').matches ?? false
  const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false

  const webgl = 'WebGLRenderingContext' in window
  const lowPower = saveData || cores < 4 || memory < 4
  cached = {
    webgl,
    rich3d: webgl && finePointer && !mobile && !reducedMotion && !lowPower,
    mobile,
    reducedMotion,
  }
  return cached
}

/**
 * Confirm that a WebGL context can actually be created. Creating one can take
 * a long time on some devices and in software renderers, so call this only
 * right before loading a 3D scene, never during the initial page load.
 */
export function canCreateWebGLContext() {
  if (webglContextSupport !== undefined) return webglContextSupport
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
    webglContextSupport = Boolean(context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglContextSupport = false
  }
  return webglContextSupport
}

/** Run a callback when the browser is idle (falls back to a timeout). */
export function whenIdle(callback, timeout = 1500) {
  if (typeof window === 'undefined') return () => {}
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(callback, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(callback, 400)
  return () => window.clearTimeout(id)
}
