/**
 * Where the pinned scroll stories fit: portrait phones and tablets, and
 * windows at least 600px tall. Landscape phones and very narrow screens get
 * the flowing versions. Orientation is used for phones instead of a height,
 * because the height changes whenever the browser's toolbar slides away and
 * would swap the section in the middle of a scroll.
 */
export const PINNED_QUERY =
  '(min-width: 360px) and (orientation: portrait), (min-width: 1024px) and (min-height: 600px)'
