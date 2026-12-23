import { describe, expect, it } from 'vitest'
import { contrastRatio, ensureContrast, luminance, mix, readableOn } from './color.js'

describe('colour helpers', () => {
  it('computes WCAG luminance and contrast', () => {
    expect(luminance('#FFFFFF')).toBeCloseTo(1)
    expect(luminance('#000000')).toBeCloseTo(0)
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21)
    expect(contrastRatio('#2563EB', '#FFFFFF')).toBeCloseTo(5.17, 1)
  })

  it('mixes colours in sRGB', () => {
    expect(mix('#000000', '#FFFFFF', 0.5)).toBe('#808080')
    expect(mix('#C49A45', '#C49A45', 0.3)).toBe('#C49A45')
  })

  it('adjusts a colour only as far as needed to reach the ratio', () => {
    // Gold is already readable on near-black, so it is left alone.
    expect(ensureContrast('#C49A45', '#08090D')).toBe('#C49A45')
    // On white it is darkened until it reaches 4.5:1.
    const onWhite = ensureContrast('#C49A45', '#FFFFFF')
    expect(contrastRatio(onWhite, '#FFFFFF')).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(onWhite, '#FFFFFF')).toBeLessThan(5.2)
  })

  it('picks white or ink for text on a fill, whichever reads better', () => {
    expect(readableOn('#4F46E5')).toBe('#FFFFFF')
    expect(readableOn('#C49A45')).toBe('#08090D')
  })
})
