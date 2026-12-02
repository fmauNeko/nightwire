import { FLAVOR_STORAGE_KEY } from '@nightwire/astro'
import type { NightwireRuntime } from '@nightwire/astro'
import { runInNewContext } from 'node:vm'
import { expect, test } from 'vitest'
import {
  STARLIGHT_THEME_STORAGE_KEY,
  buildThemeProviderScript,
  normalizeStarlightOptions,
} from '../src/index.ts'
import type { NightwireStarlightOptions } from '../src/index.ts'

type Picker = { readonly localName: string; readonly select: { value: string } }
type ThemeProvider = { readonly updatePickers: (theme?: string) => void }

/** Runs the inline ThemeProvider script against a minimal document, like a page head would. */
function boot(stored: Readonly<Record<string, string>>, options: NightwireStarlightOptions = {}) {
  const attributes = new Map<string, string>()
  const storage = new Map(Object.entries(stored))
  const events = new EventTarget()
  const pickers: Picker[] = [
    { localName: 'starlight-theme-select', select: { value: '' } },
    { localName: 'nw-starlight-flavor-select', select: { value: '' } },
  ]
  const window: { StarlightThemeProvider?: ThemeProvider; nightwire?: NightwireRuntime } = {}
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) => attributes.set(name, value),
      getAttribute: (name: string) => attributes.get(name) ?? null,
      removeAttribute: (name: string) => attributes.delete(name),
      style: { colorScheme: '' },
    },
    querySelectorAll: (selector: string) =>
      selector.includes('theme-select')
        ? pickers.map((picker) => ({
            localName: picker.localName,
            querySelector: (part: string) => (part === 'select' ? picker.select : null),
          }))
        : [],
    getElementById: () => null,
    addEventListener: events.addEventListener.bind(events),
    dispatchEvent: (event: Event) => events.dispatchEvent(event),
  }
  runInNewContext(buildThemeProviderScript(normalizeStarlightOptions(options)), {
    window,
    document,
    CustomEvent,
    DOMException,
    HTMLTemplateElement: class {},
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    },
    matchMedia: () => Object.assign(new EventTarget(), { matches: false }),
  })
  const provider = window.StarlightThemeProvider
  const runtime = window.nightwire
  if (!provider || !runtime) throw new Error('ThemeProvider script did not expose its runtimes')
  const [starlightSelect, flavorSelect] = pickers.map((picker) => picker.select)
  return { attributes, storage, provider, runtime, starlightSelect, flavorSelect }
}

test('adopts a Starlight light preference once when no flavor is stored', () => {
  const page = boot({ [STARLIGHT_THEME_STORAGE_KEY]: 'light' })
  expect(page.attributes.get('data-flavor')).toBe('lumen')
  expect(page.attributes.get('data-theme')).toBe('light')
  expect(page.storage.get(FLAVOR_STORAGE_KEY)).toBe('lumen')
})

test('ignores the Starlight preference once a flavor is stored', () => {
  const page = boot({ [FLAVOR_STORAGE_KEY]: 'abyss', [STARLIGHT_THEME_STORAGE_KEY]: 'light' })
  expect(page.attributes.get('data-flavor')).toBe('abyss')
  expect(page.storage.get(STARLIGHT_THEME_STORAGE_KEY)).toBe('dark')
})

test.each([
  ['dark', 'lumen', 'twilight', 'dark'],
  ['light', 'abyss', 'lumen', 'light'],
  ['auto', 'nocturne', 'auto', ''],
])(
  "maps Starlight's %s choice from %s to the %s flavor preference",
  (choice, storedFlavor, expectedPreference, expectedStarlightTheme) => {
    const page = boot({ [FLAVOR_STORAGE_KEY]: storedFlavor }, { flavors: { dark: 'twilight' } })
    page.provider.updatePickers(choice)
    expect(page.storage.get(FLAVOR_STORAGE_KEY)).toBe(expectedPreference)
    expect(page.storage.get(STARLIGHT_THEME_STORAGE_KEY)).toBe(expectedStarlightTheme)
    expect(page.flavorSelect?.value).toBe(expectedPreference)
    expect(page.starlightSelect?.value).toBe(choice)
  },
)

test('syncs both picker kinds without changing a matching flavor', () => {
  const page = boot({ [FLAVOR_STORAGE_KEY]: 'abyss', [STARLIGHT_THEME_STORAGE_KEY]: 'dark' })
  page.provider.updatePickers('dark')
  expect(page.attributes.get('data-flavor')).toBe('abyss')
  expect(page.flavorSelect?.value).toBe('abyss')
  expect(page.starlightSelect?.value).toBe('dark')
})

test('follows flavor changes made through the Nightwire runtime', () => {
  const page = boot({})
  expect(page.storage.get(STARLIGHT_THEME_STORAGE_KEY)).toBe('')
  page.runtime.setFlavor('lumen')
  expect(page.storage.get(STARLIGHT_THEME_STORAGE_KEY)).toBe('light')
  expect(page.starlightSelect?.value).toBe('light')
  expect(page.flavorSelect?.value).toBe('lumen')
})
