import { runInNewContext } from 'node:vm'
import { expect, test } from 'vitest'
import { palette } from '@nightwire/palette'
import { buildFlavorScript, resolveFlavor } from '../src/index.ts'
import type { FlavorChangeDetail, NightwireOptions, NightwireRuntime } from '../src/index.ts'

interface BrowserSetup {
  readonly storage?: Record<string, string>
  readonly prefersLight?: boolean
  readonly blockedStorage?: boolean
  readonly attributes?: Record<string, string>
}

function browser(options: NightwireOptions = {}, setup: BrowserSetup = {}) {
  const attributes = new Map(Object.entries(setup.attributes ?? {}))
  const storage = new Map(Object.entries(setup.storage ?? {}))
  const events: CustomEvent<FlavorChangeDetail>[] = []
  const query = Object.assign(new EventTarget(), { matches: setup.prefersLight ?? false })
  const blocked = () => {
    throw new DOMException('The operation is insecure.', 'SecurityError')
  }
  const metas: {
    setAttribute: (name: string, value: string) => unknown
    removeAttribute: (name: string) => unknown
  }[] = []
  const lifecycle = new EventTarget()
  const style = { colorScheme: '' }
  const window: { nightwire?: NightwireRuntime } = {}
  runInNewContext(buildFlavorScript(options), {
    window,
    document: {
      documentElement: {
        setAttribute: (key: string, value: string) => attributes.set(key, value),
        getAttribute: (key: string) => attributes.get(key) ?? null,
        style,
        removeAttribute: (key: string) => attributes.delete(key),
      },
      querySelectorAll: () => metas,
      addEventListener: lifecycle.addEventListener.bind(lifecycle),
      dispatchEvent: (event: CustomEvent<FlavorChangeDetail>) => events.push(event),
    },
    localStorage: setup.blockedStorage
      ? { getItem: blocked, setItem: blocked, removeItem: blocked }
      : {
          getItem: (key: string) => storage.get(key) ?? null,
          setItem: (key: string, value: string) => storage.set(key, value),
          removeItem: (key: string) => storage.delete(key),
        },
    matchMedia: (media: string) => {
      expect(media).toBe('(prefers-color-scheme: light)')
      return query
    },
    CustomEvent,
    DOMException,
  })
  const runtime = window.nightwire
  if (!runtime) throw new Error('The flavor script did not expose window.nightwire')
  return { attributes, storage, events, query, runtime, style, lifecycle, metas }
}

test('is a standalone expression that parses on its own', () => {
  const script = buildFlavorScript()
  expect(() => new Function(script)).not.toThrow()
  expect(script).toContain('"nightwire-flavor"')
  expect(script).not.toMatch(/<\/script/i)
})

test('uses the stored flavor before anything else', () => {
  const { attributes, runtime } = browser(
    {},
    { storage: { 'nightwire-flavor': 'twilight' }, prefersLight: true },
  )
  expect(attributes.get('data-flavor')).toBe('twilight')
  expect(runtime.getFlavor()).toBe('twilight')
})

test('picks lumen when nothing is stored and the system prefers light', () => {
  expect(browser({}, { prefersLight: true }).attributes.get('data-flavor')).toBe('lumen')
})

test('falls back to the configured default', () => {
  expect(browser().attributes.get('data-flavor')).toBe('nocturne')
  expect(browser({ defaultFlavor: 'abyss' }).attributes.get('data-flavor')).toBe('abyss')
})

test('ignores an invalid stored value', () => {
  const { attributes } = browser(
    { defaultFlavor: 'abyss' },
    { storage: { 'nightwire-flavor': 'midnight' } },
  )
  expect(attributes.get('data-flavor')).toBe('abyss')
})

test('ignores storage when persist is false', () => {
  const { attributes, storage, runtime } = browser(
    { persist: false },
    { storage: { 'nightwire-flavor': 'twilight' } },
  )
  expect(attributes.get('data-flavor')).toBe('nocturne')
  runtime.setFlavor('abyss')
  expect(storage.get('nightwire-flavor')).toBe('twilight')
})

test('still paints the default when storage is blocked', () => {
  const { attributes, runtime } = browser({}, { blockedStorage: true })
  expect(attributes.get('data-flavor')).toBe('nocturne')
  runtime.setFlavor('lumen')
  expect(attributes.get('data-flavor')).toBe('lumen')
})

test('setFlavor applies, persists and dispatches nightwire:flavor', () => {
  const { attributes, storage, events, runtime } = browser({ accent: 'flare' })
  runtime.setFlavor('abyss')
  expect(attributes.get('data-flavor')).toBe('abyss')
  expect(storage.get('nightwire-flavor')).toBe('abyss')
  expect(events.at(-1)?.type).toBe('nightwire:flavor')
  expect(events.at(-1)?.detail).toEqual({
    flavor: 'abyss',
    resolved: 'abyss',
    theme: 'dark',
    accent: 'flare',
  })
  expect(() => runtime.setFlavor('midnight' as never)).toThrow(/unknown flavor "midnight"/)
  expect(runtime.getFlavor()).toBe('abyss')
})

test('follows system changes until the visitor chooses a flavor', () => {
  const { attributes, query, runtime } = browser()
  query.matches = true
  query.dispatchEvent(new Event('change'))
  expect(attributes.get('data-flavor')).toBe('lumen')
  runtime.setFlavor('twilight')
  query.matches = false
  query.dispatchEvent(new Event('change'))
  expect(attributes.get('data-flavor')).toBe('twilight')
})

test('applies the configured or stored accent and lets setAccent change or clear it', () => {
  expect(browser({ accent: 'volt' }).attributes.get('data-accent')).toBe('volt')
  const { attributes, storage, events, runtime } = browser(
    { accent: 'volt' },
    { storage: { 'nightwire-accent': 'matrix' } },
  )
  expect(attributes.get('data-accent')).toBe('matrix')
  runtime.setAccent('ice')
  expect(attributes.get('data-accent')).toBe('ice')
  expect(storage.get('nightwire-accent')).toBe('ice')
  expect(events.at(-1)?.detail).toEqual({
    flavor: 'auto',
    resolved: 'nocturne',
    theme: 'dark',
    accent: 'ice',
  })
  runtime.setAccent(null)
  expect(attributes.has('data-accent')).toBe(false)
  expect(storage.has('nightwire-accent')).toBe(false)
  expect(() => runtime.setAccent('cyan' as never)).toThrow(/unknown accent "cyan"/)
})

test('leaves a server-rendered accent alone when none is configured', () => {
  const { attributes } = browser({}, { attributes: { 'data-accent': 'synth' } })
  expect(attributes.get('data-accent')).toBe('synth')
})

test.each([
  ['twilight', true, {}, 'twilight'],
  ['lumen', false, {}, 'lumen'],
  ['auto', true, {}, 'lumen'],
  ['auto', false, { flavors: { dark: 'abyss' } }, 'abyss'],
  [null, true, { defaultFlavor: 'abyss' }, 'abyss'],
  ['bad', true, {}, 'lumen'],
  ['toString', false, { flavors: { dark: 'twilight' } }, 'twilight'],
] satisfies readonly (readonly [string | null, boolean, NightwireOptions, string])[])(
  'resolves %j with prefersLight=%s and %j to %s',
  (stored, prefersLight, options, expected) => {
    expect(resolveFlavor(stored, prefersLight, options)).toBe(expected)
  },
)

test('selecting Auto persists the preference and restores the current system flavor', () => {
  const { runtime, attributes, style, storage, events } = browser(
    { flavors: { dark: 'twilight' } },
    { storage: { 'nightwire-flavor': 'abyss' }, prefersLight: true },
  )
  runtime.setFlavor('auto')
  expect(runtime.getFlavor()).toBe('auto')
  expect(runtime.resolve()).toBe('lumen')
  expect(storage.get('nightwire-flavor')).toBe('auto')
  expect(attributes.get('data-theme')).toBe('light')
  expect(style.colorScheme).toBe('light')
  expect(events.at(-1)?.detail).toEqual({
    flavor: 'auto',
    resolved: 'lumen',
    theme: 'light',
    accent: null,
  })
})

test('updates theme-color parsed after the head script on document readiness', () => {
  const { metas, lifecycle } = browser({ defaultFlavor: 'lumen' })
  const attributes = new Map([['media', '(prefers-color-scheme: dark)']])
  metas.push({
    setAttribute: (name: string, value: string) => attributes.set(name, value),
    removeAttribute: (name: string) => attributes.delete(name),
  })
  lifecycle.dispatchEvent(new Event('DOMContentLoaded'))
  expect(Object.fromEntries(attributes)).toEqual({ content: palette.lumen.base })
})
