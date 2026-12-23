export const MENU_ITEMS = 'a[href], button:not([disabled])'

/** The focusable items of a mega menu panel, in order. */
export const menuItems = (panel) => (panel ? [...panel.querySelectorAll(MENU_ITEMS)] : [])
