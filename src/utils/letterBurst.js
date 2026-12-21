const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LETTERS_PER_BURST = 4
const MAX_PARTICLES = 40
const COLORS = ['var(--c-accent)', 'var(--c-fg)', 'var(--color-violet, #7c3aed)']
const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)'

// Module scope so the alphabet keeps counting across route changes.
let alphabetIndex = 0

/** The next letters of the alphabet; finishing Z adds a "26" to the burst. */
function nextGlyphs() {
  const glyphs = []
  for (let i = 0; i < LETTERS_PER_BURST; i += 1) {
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
 * Release the next letters of the alphabet from a point on the screen. Shared
 * by mouse clicks (CustomCursor) and taps (TapLetters). `container` must be a
 * `.cursor-burst` element positioned at the viewport's top-left corner.
 */
export function releaseLetters(container, x, y) {
  if (container.childElementCount > MAX_PARTICLES) return
  const glyphs = nextGlyphs()
  const spread = (Math.PI * 2) / glyphs.length
  const offset = Math.random() * Math.PI * 2

  glyphs.forEach((glyph, i) => {
    const finale = glyph === '26'
    const span = document.createElement('span')
    span.textContent = glyph
    if (finale) span.className = 'is-finale'
    else span.style.color = COLORS[i % COLORS.length]
    container.append(span)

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
      [{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }],
      { duration, fill: 'forwards' },
    )
    fade.onfinish = () => span.remove()
    fade.oncancel = () => span.remove()
  })
}
