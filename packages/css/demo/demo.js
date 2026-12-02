// Shared shell of every demo page: applies the stored flavor and accent, renders the header (word
// mark, page links, flavor switcher, accent select) into `<header data-demo-header>`, and fills
// the live read-outs. Load it from <head> as a classic script WITHOUT defer:
//   <script src="./demo.js"></script>
// It then sets data-flavor and data-accent before the first paint (no flash of the default
// flavor), and a classic script also runs from file://, where browsers refuse module scripts.
;(() => {
  'use strict'

  const FLAVORS = ['abyss', 'nocturne', 'twilight', 'lumen']
  const ACCENTS = [
    'indigo',
    'iris',
    'flux',
    'synth',
    'alarm',
    'flare',
    'volt',
    'matrix',
    'circuit',
    'ice',
    'arc',
    'steel',
  ]
  const PAGES = [
    ['index.html', 'Foundations'],
    ['components-a.html', 'Actions and forms'],
    ['components-b.html', 'Navigation and content'],
    ['components-c.html', 'Overlays and data'],
  ]

  const root = document.documentElement
  const title = (name) => name.charAt(0).toUpperCase() + name.slice(1)

  // Storage can be unavailable (privacy modes, some file:// setups); the page then simply does
  // not remember the choice.
  function stored(key, allowed, fallback) {
    try {
      const value = localStorage.getItem(`nightwire:${key}`)
      return allowed.includes(value) ? value : fallback
    } catch {
      return fallback
    }
  }
  function persist(key, value) {
    try {
      localStorage.setItem(`nightwire:${key}`, value)
    } catch {
      // Not remembered; the choice still applies to this page view.
    }
  }

  function sync() {
    for (const option of document.querySelectorAll('[data-flavor-option]')) {
      const on = option.dataset.flavorOption === root.dataset.flavor
      option.setAttribute('aria-checked', String(on))
      option.tabIndex = on ? 0 : -1
    }
    const select = document.querySelector('[data-accent-select]')
    if (select) select.value = root.dataset.accent
    for (const el of document.querySelectorAll('[data-demo-flavor]'))
      el.textContent = root.dataset.flavor
    for (const el of document.querySelectorAll('[data-demo-accent]'))
      el.textContent = root.dataset.accent
    // Read from the element itself, so a read-out inside a nested scope shows that scope's value.
    for (const el of document.querySelectorAll('[data-demo-token]'))
      el.textContent = getComputedStyle(el).getPropertyValue(el.dataset.demoToken).trim()
  }

  function setFlavor(flavor) {
    root.dataset.flavor = flavor
    persist('flavor', flavor)
    sync()
  }
  function setAccent(accent) {
    root.dataset.accent = accent
    persist('accent', accent)
    sync()
  }

  function renderHeader(header) {
    const current = location.pathname.split('/').pop() || 'index.html'
    header.classList.add('demo-header')
    header.innerHTML = `
      <a class="demo-wordmark" href="./index.html" aria-label="Nightwire demo home">NIGHT<span>/</span>WIRE</a>
      <nav class="demo-nav" aria-label="Demo pages">
        ${PAGES.map(([href, label]) => `<a href="./${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav>
      <div class="demo-controls">
        <div class="demo-seg" role="radiogroup" aria-label="Flavor">
          ${FLAVORS.map((flavor) => `<button type="button" role="radio" aria-checked="false" data-flavor-option="${flavor}">${title(flavor)}</button>`).join('')}
        </div>
        <label class="demo-accent">
          <span class="nw-sr-only">Accent</span>
          <span class="demo-accent-dot" aria-hidden="true"></span>
          <select data-accent-select>
            ${ACCENTS.map((accent) => `<option value="${accent}">${title(accent)}</option>`).join('')}
          </select>
        </label>
      </div>`

    const group = header.querySelector('[role="radiogroup"]')
    group.addEventListener('click', (event) => {
      const option = event.target.closest('[data-flavor-option]')
      if (option) setFlavor(option.dataset.flavorOption)
    })
    group.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
      if (!step) return
      event.preventDefault()
      const at = FLAVORS.indexOf(root.dataset.flavor)
      const next = FLAVORS[(at + step + FLAVORS.length) % FLAVORS.length]
      setFlavor(next)
      group.querySelector(`[data-flavor-option="${next}"]`).focus()
    })
    header
      .querySelector('[data-accent-select]')
      .addEventListener('change', (event) => setAccent(event.target.value))
  }

  root.dataset.flavor = stored('flavor', FLAVORS, root.dataset.flavor || 'nocturne')
  root.dataset.accent = stored('accent', ACCENTS, root.dataset.accent || 'indigo')

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('[data-demo-header]')
    if (header) renderHeader(header)
    sync()
  })
})()
