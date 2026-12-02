import { accentNames, flavorMeta, palette } from '@nightwire/palette'
import type { AccentName, FlavorName } from '@nightwire/palette'
import {
  ACCENT_STORAGE_KEY,
  FLAVOR_CHANGE_EVENT,
  FLAVOR_STORAGE_KEY,
  isFlavorPreference,
  normalizeOptions,
} from './options.ts'
import type { FlavorConfig, FlavorPreference, NightwireOptions } from './options.ts'

export interface FlavorChangeDetail {
  readonly flavor: FlavorPreference
  readonly resolved: FlavorName
  readonly theme: 'dark' | 'light'
  readonly accent: AccentName | null
}

export interface FlavorController {
  getFlavor(): FlavorPreference
  setFlavor(flavor: FlavorPreference): void
  resolve(): FlavorName
}

export interface NightwireRuntime extends FlavorController {
  getAccent(): AccentName | null
  /** `null` removes `data-accent`, restoring the palette default. */
  setAccent(accent: AccentName | null): void
}

declare global {
  interface Window {
    nightwire?: NightwireRuntime
  }
  interface DocumentEventMap {
    'nightwire:flavor': CustomEvent<FlavorChangeDetail>
  }
}

export interface FlavorRuntimeConfig {
  readonly defaultFlavor: FlavorPreference
  readonly accent: AccentName | null
  readonly persist: boolean
  readonly flavors: FlavorConfig['flavors']
  readonly palette: Readonly<Record<FlavorName, { readonly dark: boolean; readonly base: string }>>
  readonly accents: readonly AccentName[]
  readonly flavorKey: string
  readonly accentKey: string
  readonly event: string
}

export function resolveFlavor(
  stored: unknown,
  prefersLight: boolean,
  options: NightwireOptions = {},
): FlavorName {
  const { defaultFlavor, flavors } = normalizeOptions(options)
  const preference = isFlavorPreference(stored) ? stored : defaultFlavor
  return preference === 'auto' ? flavors[prefersLight ? 'light' : 'dark'] : preference
}

// Serialized with Function#toString and inlined in <head>: it must stay self-contained.
export function flavorRuntime(c: FlavorRuntimeConfig): void {
  const root = document.documentElement
  const media = matchMedia('(prefers-color-scheme: light)')
  const isPreference = (v: unknown): v is FlavorPreference =>
    v === 'auto' || (typeof v === 'string' && Object.hasOwn(c.palette, v))
  const isAccent = (v: unknown): v is AccentName => c.accents.some((a) => a === v)
  // Storage throws a DOMException when disabled (privacy mode, sandboxed frames); the page must still paint.
  const read = (key: string): string | null => {
    if (!c.persist) return null
    try {
      return localStorage.getItem(key)
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
      return null
    }
  }
  const write = (key: string, value: string | null): void => {
    if (!c.persist) return
    try {
      if (value === null) localStorage.removeItem(key)
      else localStorage.setItem(key, value)
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
    }
  }
  const storedFlavor = read(c.flavorKey)
  const storedAccent = read(c.accentKey)
  const rootAccent = root.getAttribute('data-accent')
  let preference = isPreference(storedFlavor) ? storedFlavor : c.defaultFlavor
  let accent = isAccent(storedAccent)
    ? storedAccent
    : (c.accent ?? (isAccent(rootAccent) ? rootAccent : null))
  const resolve = (): FlavorName =>
    preference === 'auto' ? c.flavors[media.matches ? 'light' : 'dark'] : preference

  const apply = (): void => {
    const resolved = resolve()
    const { dark, base } = c.palette[resolved]
    const theme = dark ? 'dark' : 'light'
    root.setAttribute('data-flavor', resolved)
    root.setAttribute('data-nw-flavor-preference', preference)
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme
    for (const meta of document.querySelectorAll('meta[data-nightwire-theme-color]')) {
      meta.setAttribute('content', base)
      meta.removeAttribute('media')
    }
    document.dispatchEvent(
      new CustomEvent(c.event, { detail: { flavor: preference, resolved, theme, accent } }),
    )
  }

  if (accent !== null) root.setAttribute('data-accent', accent)
  window.nightwire = {
    getFlavor: () => preference,
    resolve,
    setFlavor(next) {
      if (!isPreference(next)) {
        throw new TypeError(
          `Nightwire: unknown flavor "${String(next)}" (expected auto or ${Object.keys(c.palette).join(', ')}).`,
        )
      }
      preference = next
      write(c.flavorKey, next)
      apply()
    },
    getAccent: () => accent,
    setAccent(next) {
      if (next !== null && !isAccent(next)) {
        throw new TypeError(
          `Nightwire: unknown accent "${String(next)}" (expected ${c.accents.join(', ')}).`,
        )
      }
      accent = next
      write(c.accentKey, next)
      if (next === null) root.removeAttribute('data-accent')
      else root.setAttribute('data-accent', next)
      apply()
    },
  }
  media.addEventListener('change', () => {
    if (preference === 'auto') apply()
  })
  document.addEventListener('DOMContentLoaded', apply, { once: true })
  apply()
}

export function buildFlavorScript(options: NightwireOptions = {}): string {
  const { defaultFlavor, flavors, accent, persist } = normalizeOptions(options)
  const config: FlavorRuntimeConfig = {
    defaultFlavor,
    accent,
    persist,
    flavors,
    palette: {
      abyss: { dark: flavorMeta.abyss.dark, base: palette.abyss.base },
      nocturne: { dark: flavorMeta.nocturne.dark, base: palette.nocturne.base },
      twilight: { dark: flavorMeta.twilight.dark, base: palette.twilight.base },
      lumen: { dark: flavorMeta.lumen.dark, base: palette.lumen.base },
    },
    accents: accentNames,
    flavorKey: FLAVOR_STORAGE_KEY,
    accentKey: ACCENT_STORAGE_KEY,
    event: FLAVOR_CHANGE_EVENT,
  }
  return `(${flavorRuntime.toString()})(${JSON.stringify(config).replace(/</g, '\\u003c')});`
}
