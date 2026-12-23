/**
 * Opening other apps from a form. Kept in one module so tests can replace it.
 */

/** Open `url` in a new tab. Returns false when the browser blocked it. */
export function openInNewTab(url) {
  const opened = window.open(url, '_blank')
  if (!opened) return false
  opened.opener = null
  return true
}

/** Hand a mailto: link to the visitor's email app. The page stays open. */
export function openMailto(url) {
  window.location.href = url
}
