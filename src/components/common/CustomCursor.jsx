import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { resolveCursorTarget } from '@/utils/cursorTarget.js'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LETTERS_PER_CLICK = 4
const MAX_PARTICLES = 40
const STICK_PADDING = 10
const BURST_COLORS = ['var(--c-accent)', 'var(--c-fg)', 'var(--color-violet, #7c3aed)']
const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)'

// Module scope so the alphabet keeps counting across route changes.
let alphabetIndex = 0

/** Frame-rate independent version of "move `perFrame` of the way each frame". */
function smoothing(perFrame, dt) {
  return 1 - (1 - perFrame) ** (dt / 16.667)
}

function isHoverPointer(event) {
  return event.pointerType === 'mouse' || event.pointerType === 'pen'
}

/** The next letters of the alphabet; finishing Z adds a "26" to the burst. */
function nextGlyphs() {
  const glyphs = []
  for (let i = 0; i < LETTERS_PER_CLICK; i += 1) {
    glyphs.push(ALPHABET[alphabetIndex])
    alphabetIndex += 1
    if (alphabetIndex === ALPHABET.length) {
      alphabetIndex = 0
      glyphs.push('26')
      break
    }
  }
  return glyphs
}

/**
 * A playful pointer for mouse and trackpad visitors: a precise dot, a ring
 * that trails it with a springy, velocity-stretched lag, and states that
 * respond to what is underneath (see utils/cursorTarget.js). Each click
 * releases the next letters of the alphabet.
 *
 * Mounted only for fine pointers without reduced-motion, increased-contrast
 * or forced-colors preferences (RootLayout decides). Purely decorative, so it
 * is hidden from assistive technology and never takes pointer events.
 */
export default function CustomCursor() {
  const { pathname } = useLocation()
  const dotRef = useRef(null)
  const rootRef = useRef(null)
  const ringRef = useRef(null)
  const shapeRef = useRef(null)
  const labelRef = useRef(null)
  const burstRef = useRef(null)
  const recheckRef = useRef(() => {})

  useEffect(() => {
    const dot = dotRef.current
    const root = rootRef.current
    const ring = ringRef.current
    const shape = shapeRef.current
    const labelEl = labelRef.current
    const burst = burstRef.current
    if (!dot || !root || !ring || !shape || !labelEl || !burst) return undefined

    const html = document.documentElement
    const pointer = { x: 0, y: 0 }
    const ringPos = { x: 0, y: 0 }
    let current = resolveCursorTarget(null)
    let visible = false
    let stickRect = null
    let stretch = 0
    let angle = 0
    let press = 1
    let pressVelocity = 0
    let pressed = false
    let frame = 0
    let last = 0
    let scrollTimer = 0

    const setAttr = (name, value) => {
      dot.setAttribute(name, value)
      root.setAttribute(name, value)
    }
    setAttr('data-state', 'default')
    setAttr('data-visible', 'false')

    const wake = () => {
      if (!frame) frame = window.requestAnimationFrame(tick)
    }

    const apply = (next) => {
      if (
        next.state === current.state &&
        next.element === current.element &&
        next.label === current.label
      ) {
        return
      }
      current = next
      setAttr('data-state', next.state)
      if (next.state === 'label') labelEl.textContent = next.label
      if (next.state === 'stick') {
        const radius = parseFloat(getComputedStyle(next.element).borderTopLeftRadius) || 0
        root.style.setProperty('--stick-r', `${Math.min(radius, 999) + STICK_PADDING / 2}px`)
        stickRect = null
      }
      wake()
    }

    const recheck = () => {
      if (!visible) return
      apply(resolveCursorTarget(document.elementFromPoint(pointer.x, pointer.y)))
    }
    recheckRef.current = recheck

    const show = () => {
      if (visible) return
      visible = true
      // Appear under the pointer instead of flying in from the last position.
      ringPos.x = pointer.x
      ringPos.y = pointer.y
      setAttr('data-visible', 'true')
      html.classList.add('has-custom-cursor')
    }

    const hide = () => {
      if (!visible) return
      visible = false
      pressed = false
      setAttr('data-visible', 'false')
    }

    const releaseLetters = (x, y) => {
      if (burst.childElementCount > MAX_PARTICLES) return
      const glyphs = nextGlyphs()
      const spread = (Math.PI * 2) / glyphs.length
      const offset = Math.random() * Math.PI * 2

      glyphs.forEach((glyph, i) => {
        const finale = glyph === '26'
        const span = document.createElement('span')
        span.textContent = glyph
        if (finale) span.className = 'is-finale'
        else span.style.color = BURST_COLORS[i % BURST_COLORS.length]
        burst.append(span)

        const theta = finale ? -Math.PI / 2 : offset + i * spread + (Math.random() - 0.5) * 0.7
        const distance = finale ? 78 : 34 + Math.random() * 34
        const toX = x + Math.cos(theta) * distance
        const toY = y + Math.sin(theta) * distance
        const spin = finale ? 0 : (Math.random() - 0.5) * 90
        const duration = finale ? 1400 : 700 + Math.random() * 250

        span.animate(
          [
            { transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(0.3)` },
            {
              transform: `translate3d(${toX}px, ${toY}px, 0) translate(-50%, -50%) rotate(${spin}deg) scale(${finale ? 1.25 : 1})`,
            },
          ],
          { duration, easing: EASE_OUT_EXPO, fill: 'forwards' },
        )
        const fade = span.animate(
          [
            { opacity: 0 },
            { opacity: 1, offset: 0.08 },
            { opacity: 1, offset: 0.5 },
            { opacity: 0 },
          ],
          { duration, fill: 'forwards' },
        )
        fade.onfinish = () => span.remove()
        fade.oncancel = () => span.remove()
      })
    }

    function tick(now) {
      frame = 0
      const dt = last ? Math.min(now - last, 50) : 16.667
      last = now

      if (current.element && !current.element.isConnected) recheck()

      let targetX = pointer.x
      let targetY = pointer.y
      let targetMoved = false

      if (current.state === 'stick' && current.element) {
        const rect = current.element.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        // Hug the control, with a small pull toward the pointer.
        targetX = centerX + (pointer.x - centerX) * 0.14
        targetY = centerY + (pointer.y - centerY) * 0.14
        if (!stickRect || rect.width !== stickRect.width || rect.height !== stickRect.height) {
          root.style.setProperty('--stick-w', `${rect.width + STICK_PADDING}px`)
          root.style.setProperty('--stick-h', `${rect.height + STICK_PADDING}px`)
        }
        targetMoved = !stickRect || rect.left !== stickRect.left || rect.top !== stickRect.top
        stickRect = rect
      }

      const follow = smoothing(current.state === 'stick' ? 0.24 : 0.19, dt)
      const dx = targetX - ringPos.x
      const dy = targetY - ringPos.y
      ringPos.x += dx * follow
      ringPos.y += dy * follow

      // Squash and stretch along the direction of travel.
      const distance = Math.hypot(dx, dy)
      const maxStretch = current.state === 'stick' ? 0 : current.state === 'label' ? 0.12 : 0.38
      const stretchTarget = Math.min(distance / 160, maxStretch)
      stretch += (stretchTarget - stretch) * smoothing(0.3, dt)
      if (distance > 1) angle = (Math.atan2(dy, dx) * 180) / Math.PI

      // A small spring, so the ring bounces back when the button is released.
      const pressTarget = pressed ? (current.state === 'default' ? 0.72 : 0.88) : 1
      const step = Math.min(dt, 33) / 1000
      pressVelocity += (520 * (pressTarget - press) - 22 * pressVelocity) * step
      press += pressVelocity * step

      const scaleX = (1 + stretch) * press
      const scaleY = (1 - stretch * 0.45) * press
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      shape.style.transform = `translate(-50%, -50%) rotate(${angle}deg) scale(${scaleX}, ${scaleY}) rotate(${-angle}deg)`

      const settled =
        distance < 0.1 &&
        Math.abs(stretch - stretchTarget) < 0.002 &&
        Math.abs(pressTarget - press) < 0.001 &&
        Math.abs(pressVelocity) < 0.01 &&
        !targetMoved
      if (settled) last = 0
      else wake()
    }

    const onMove = (event) => {
      if (!isHoverPointer(event)) return
      pointer.x = event.clientX
      pointer.y = event.clientY
      // Over the page scrollbar the native arrow is shown; step aside.
      if (event.clientX >= html.clientWidth || event.clientY >= html.clientHeight) {
        hide()
        return
      }
      show()
      wake()
    }

    const onOver = (event) => {
      if (isHoverPointer(event)) apply(resolveCursorTarget(event.target))
    }

    // relatedTarget is null when the pointer leaves the window or enters an iframe.
    const onOut = (event) => {
      if (!event.relatedTarget) hide()
    }

    const onDown = (event) => {
      if (!isHoverPointer(event)) {
        hide()
        return
      }
      pressed = true
      wake()
      if (event.button === 0 && visible && current.state !== 'text') {
        releaseLetters(event.clientX, event.clientY)
      }
    }

    const onUp = () => {
      pressed = false
      wake()
    }

    const onScroll = () => {
      wake()
      if (!scrollTimer) {
        scrollTimer = window.setTimeout(() => {
          scrollTimer = 0
          recheck()
        }, 90)
      }
    }

    const passive = { passive: true }
    document.addEventListener('pointermove', onMove, passive)
    document.addEventListener('pointerover', onOver, passive)
    document.addEventListener('pointerout', onOut, passive)
    document.addEventListener('pointerdown', onDown, passive)
    document.addEventListener('pointerup', onUp, passive)
    document.addEventListener('pointercancel', onUp, passive)
    window.addEventListener('scroll', onScroll, passive)
    window.addEventListener('blur', onUp)

    return () => {
      document.removeEventListener('pointermove', onMove, passive)
      document.removeEventListener('pointerover', onOver, passive)
      document.removeEventListener('pointerout', onOut, passive)
      document.removeEventListener('pointerdown', onDown, passive)
      document.removeEventListener('pointerup', onUp, passive)
      document.removeEventListener('pointercancel', onUp, passive)
      window.removeEventListener('scroll', onScroll, passive)
      window.removeEventListener('blur', onUp)
      window.cancelAnimationFrame(frame)
      window.clearTimeout(scrollTimer)
      html.classList.remove('has-custom-cursor')
      burst.replaceChildren()
      recheckRef.current = () => {}
    }
  }, [])

  // A new page can appear under a resting pointer: look again once the
  // outgoing page has left and once the incoming one has settled.
  useEffect(() => {
    const timers = [420, 1100].map((delay) => window.setTimeout(() => recheckRef.current(), delay))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [pathname])

  return (
    <>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot" />
      <div ref={rootRef} aria-hidden="true" className="cursor">
        <div ref={ringRef} className="cursor-ring">
          <div ref={shapeRef} className="cursor-shape" />
          <span ref={labelRef} className="cursor-label" />
        </div>
        <div ref={burstRef} className="cursor-burst" />
      </div>
    </>
  )
}
