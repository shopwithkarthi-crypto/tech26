import { afterEach, describe, expect, it } from 'vitest'
import { resolveCursorTarget } from './cursorTarget.js'

function mount(markup) {
  document.body.innerHTML = markup
}

function byId(id) {
  return document.getElementById(id)
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('resolveCursorTarget', () => {
  it('stays in the default state over plain content or nothing at all', () => {
    mount('<p id="copy">Plain text <strong id="strong">inside</strong></p>')

    expect(resolveCursorTarget(byId('copy')).state).toBe('default')
    expect(resolveCursorTarget(byId('strong')).state).toBe('default')
    expect(resolveCursorTarget(null).state).toBe('default')
    expect(resolveCursorTarget(document).state).toBe('default')
  })

  it('grows over links and buttons, including their inner elements', () => {
    mount(`
      <a id="link" href="/about"><span id="inner">About</span></a>
      <button id="button" type="button"><svg id="icon"></svg></button>
      <a id="anchorless">Not a link</a>
    `)

    expect(resolveCursorTarget(byId('inner'))).toMatchObject({
      state: 'hover',
      element: byId('link'),
    })
    expect(resolveCursorTarget(byId('icon'))).toMatchObject({
      state: 'hover',
      element: byId('button'),
    })
    expect(resolveCursorTarget(byId('anchorless')).state).toBe('default')
  })

  it('resolves text nodes through their parent element', () => {
    mount('<a id="link" href="/">Home</a>')

    expect(resolveCursorTarget(byId('link').firstChild).element).toBe(byId('link'))
  })

  it('reads labels and the stick hint from data-cursor', () => {
    mount(`
      <a id="card" href="/services/web" data-cursor="Explore"><h3 id="title">Web</h3></a>
      <button id="toggle" type="button" data-cursor="stick"></button>
      <button id="blank" type="button" data-cursor=""></button>
    `)

    expect(resolveCursorTarget(byId('title'))).toMatchObject({
      state: 'label',
      label: 'Explore',
      element: byId('card'),
    })
    expect(resolveCursorTarget(byId('toggle'))).toMatchObject({
      state: 'stick',
      element: byId('toggle'),
    })
    expect(resolveCursorTarget(byId('blank')).state).toBe('hover')
  })

  it('hands text fields back to the native caret', () => {
    mount(`
      <label id="label" for="name">Name</label>
      <input id="name" type="text" />
      <input id="email" type="email" />
      <input id="untyped" />
      <textarea id="message"></textarea>
      <div id="editor" contenteditable="true"></div>
      <input id="consent" type="checkbox" />
    `)

    for (const id of ['name', 'email', 'untyped', 'message', 'editor']) {
      expect(resolveCursorTarget(byId(id)).state).toBe('text')
    }
    expect(resolveCursorTarget(byId('consent')).state).toBe('hover')
    expect(resolveCursorTarget(byId('label')).state).toBe('hover')
  })

  it('marks disabled controls', () => {
    mount(`
      <button id="off" type="button" disabled data-cursor="stick">Send</button>
      <a id="aria-off" href="/" aria-disabled="true">Soon</a>
      <fieldset disabled><button id="nested" type="button">Inside</button></fieldset>
    `)

    expect(resolveCursorTarget(byId('off')).state).toBe('disabled')
    expect(resolveCursorTarget(byId('aria-off')).state).toBe('disabled')
    expect(resolveCursorTarget(byId('nested')).state).toBe('disabled')
  })
})
