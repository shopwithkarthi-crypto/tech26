/**
 * Small colour helpers for product accents. Each product brings its own brand
 * colour; these work out text and fill colours that stay readable (WCAG AA,
 * 4.5:1) on both themes, so no accent ever has to be hand-tuned.
 */
const toRgb = (hex) => {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? [...value].map((c) => c + c).join('') : value
  const number = Number.parseInt(full, 16)
  return [(number >> 16) & 255, (number >> 8) & 255, number & 255]
}

const toHex = (rgb) =>
  `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`.toUpperCase()

const linear = (channel) => {
  const value = channel / 255
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

/** Relative luminance, as defined by WCAG 2. */
export function luminance(hex) {
  const [r, g, b] = toRgb(hex).map(linear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

/** Mix `amount` (0–1) of `target` into `color`, in sRGB. */
export function mix(color, target, amount) {
  const from = toRgb(color)
  const to = toRgb(target)
  return toHex(from.map((channel, index) => channel + (to[index] - channel) * amount))
}

/**
 * The closest shade of `color` that reaches `ratio` against every background:
 * lightened for dark backgrounds, darkened for light ones.
 */
export function ensureContrast(color, backgrounds, ratio = 4.5) {
  const list = [].concat(backgrounds)
  const toward = luminance(list[0]) < 0.5 ? '#FFFFFF' : '#000000'
  for (let step = 0; step <= 50; step += 1) {
    const candidate = mix(color, toward, step / 50)
    if (list.every((background) => contrastRatio(candidate, background) >= ratio)) {
      return candidate
    }
  }
  return toward
}

/** White or ink, whichever reads better on a solid fill of `background`. */
export function readableOn(background, ink = '#08090D') {
  return contrastRatio('#FFFFFF', background) >= contrastRatio(ink, background) ? '#FFFFFF' : ink
}
