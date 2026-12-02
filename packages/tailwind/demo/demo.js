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
  const root = document.documentElement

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
      // The choice still applies when storage is unavailable.
    }
  }

  function sync() {
    for (const option of document.querySelectorAll('[data-flavor-option]')) {
      const selected = option.dataset.flavorOption === root.dataset.flavor
      option.setAttribute('aria-checked', String(selected))
      option.tabIndex = selected ? 0 : -1
    }
    const select = document.querySelector('[data-accent-select]')
    if (select) select.value = root.dataset.accent
    for (const readout of document.querySelectorAll('[data-demo-flavor]')) {
      readout.textContent = root.dataset.flavor
    }
    for (const readout of document.querySelectorAll('[data-demo-accent]')) {
      readout.textContent = root.dataset.accent
    }
  }

  function setFlavor(flavor) {
    root.dataset.flavor = flavor
    persist('flavor', flavor)
    sync()
  }

  root.dataset.flavor = stored('flavor', FLAVORS, root.dataset.flavor || 'nocturne')
  root.dataset.accent = stored('accent', ACCENTS, root.dataset.accent || 'indigo')

  document.addEventListener('DOMContentLoaded', () => {
    const group = document.querySelector('[role="radiogroup"]')
    group.addEventListener('click', (event) => {
      const option = event.target.closest('[data-flavor-option]')
      if (option) setFlavor(option.dataset.flavorOption)
    })
    group.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
      if (!step) return
      event.preventDefault()
      const current = FLAVORS.indexOf(root.dataset.flavor)
      const next = FLAVORS[(current + step + FLAVORS.length) % FLAVORS.length]
      setFlavor(next)
      group.querySelector(`[data-flavor-option="${next}"]`).focus()
    })
    document.querySelector('[data-accent-select]').addEventListener('change', (event) => {
      root.dataset.accent = event.target.value
      persist('accent', event.target.value)
      sync()
    })
    sync()
  })
})()
