/**
 * Decides what the custom cursor should look like over a given node.
 * Kept free of DOM side effects so it can be unit tested.
 *
 * Elements can steer the cursor with `data-cursor`:
 *   data-cursor="stick"    the ring wraps the element's own shape
 *   data-cursor="Explore"  any other value is shown as a label in a filled disc
 *   data-cursor=""         behaves like an ordinary link (the ring grows)
 */

const TEXT_INPUT_TYPES = ['text', 'email', 'tel', 'url', 'search', 'password', 'number']

/** Fields that keep the native I-beam: typing needs the precise caret. Mirrored in index.css. */
export const TEXT_ENTRY_SELECTOR = [
  'textarea',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  'input:not([type])',
  ...TEXT_INPUT_TYPES.map((type) => `input[type="${type}"]`),
].join(', ')

const INTERACTIVE_SELECTOR = [
  '[data-cursor]',
  'a[href]',
  'button',
  'input',
  'select',
  'summary',
  'label',
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[role="radio"]',
  '[role="checkbox"]',
  '[role="switch"]',
  '[role="menuitem"]',
  '[role="option"]',
].join(', ')

const DEFAULT = Object.freeze({ state: 'default', element: null, label: '' })

const ELEMENT_NODE = 1

export function resolveCursorTarget(node) {
  const element = node?.nodeType === ELEMENT_NODE ? node : (node?.parentElement ?? null)
  if (!element) return DEFAULT

  const field = element.closest(TEXT_ENTRY_SELECTOR)
  if (field) return { state: 'text', element: field, label: '' }

  const target = element.closest(INTERACTIVE_SELECTOR)
  if (!target) return DEFAULT

  if (target.matches(':disabled') || target.getAttribute('aria-disabled') === 'true') {
    return { state: 'disabled', element: target, label: '' }
  }

  const hint = target.getAttribute('data-cursor')?.trim()
  if (hint === 'stick') return { state: 'stick', element: target, label: '' }
  if (hint) return { state: 'label', element: target, label: hint }
  return { state: 'hover', element: target, label: '' }
}
