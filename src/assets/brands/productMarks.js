/**
 * Product marks: one family drawn on the same 48 × 48 grid. Every mark is a
 * tile in the product's accent with a folded corner — the fold echoes the
 * facets of the Tech26 logo — and a line glyph for the product's idea.
 *
 * Plain data, so the React component (ProductLogo) and the asset script
 * (scripts/brand-assets.mjs) draw exactly the same shapes. Glyph shapes are
 * stroked unless `fill` is set.
 */
export const MARK_SIZE = 48
export const MARK_RADIUS = 12
export const MARK_STROKE = 2.6

/** The folded top-right corner, drawn over the tile in white at low opacity. */
export const MARK_FOLD = 'M31 0h5a12 12 0 0 1 12 12v5z'

export const productMarks = {
  // A cut gemstone: table, girdle and pavilion facets.
  jewel26: [
    { type: 'path', d: 'M17 13.5h14l6.5 7.5L24 35.5 10.5 21z' },
    { type: 'path', d: 'M10.5 21h27M20 13.5 17.5 21 24 35.5 30.5 21 28 13.5' },
  ],
  // Four modules wired to one core.
  core26: [
    { type: 'rect', x: 20, y: 20, width: 8, height: 8, rx: 2, fill: true },
    { type: 'rect', x: 11, y: 11, width: 7, height: 7, rx: 1.8 },
    { type: 'rect', x: 30, y: 11, width: 7, height: 7, rx: 1.8 },
    { type: 'rect', x: 11, y: 30, width: 7, height: 7, rx: 1.8 },
    { type: 'rect', x: 30, y: 30, width: 7, height: 7, rx: 1.8 },
    { type: 'path', d: 'M18 18l2.4 2.4M30 18l-2.4 2.4M18 30l2.4-2.4M30 30l-2.4-2.4' },
  ],
  // A roof over a bed.
  stay26: [
    { type: 'path', d: 'M11 23.5 24 12.5l13 11' },
    { type: 'path', d: 'M15 21v14.5h18V21' },
    { type: 'path', d: 'M19 35.5V28M19 31.5h10v4' },
    { type: 'rect', x: 21, y: 27.4, width: 4.2, height: 2.4, rx: 1, fill: true },
  ],
  // A bound ledger with ruled entries.
  books26: [
    { type: 'path', d: 'M15 12h16.5a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H15z' },
    { type: 'path', d: 'M19.5 12v24M23.5 19h6M23.5 24h6M23.5 29h3.5' },
  ],
  // One source fanning out to three destinations.
  trade26: [
    { type: 'circle', cx: 14, cy: 24, r: 3.6, fill: true },
    { type: 'circle', cx: 34, cy: 13.5, r: 3 },
    { type: 'circle', cx: 35, cy: 24, r: 3 },
    { type: 'circle', cx: 34, cy: 34.5, r: 3 },
    { type: 'path', d: 'M18 24h14M17.3 22.2l13.9-7.2M17.3 25.8l13.9 7.2' },
  ],
  // A browser window with a layout inside.
  web26: [
    { type: 'rect', x: 11, y: 12.5, width: 26, height: 23, rx: 3 },
    { type: 'path', d: 'M11 18.5h26M27.5 23.5h5.5M27.5 27.5h3.5' },
    { type: 'rect', x: 15, y: 22.5, width: 8.5, height: 8.5, rx: 1.5, fill: true },
  ],
  // A till receipt with a torn edge.
  pos26: [
    {
      type: 'path',
      d: 'M16 11.5h16v25l-2.67-2-2.66 2-2.67-2-2.67 2-2.66-2-2.67 2z',
    },
    { type: 'path', d: 'M20 18h8M20 22.5h8M20 27h4.5' },
  ],
}
