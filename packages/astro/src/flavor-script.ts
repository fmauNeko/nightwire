import { accentNames, flavorNames } from '@nightwire/palette'
import type { AccentName, FlavorName } from '@nightwire/palette'
import {
  ACCENT_STORAGE_KEY,
  FLAVOR_EVENT,
  FLAVOR_STORAGE_KEY,
  normalizeOptions,
} from './options.ts'
import type { NightwireOptions } from './options.ts'

export interface FlavorChangeDetail {
  readonly flavor: FlavorName
  readonly accent: AccentName | null
}

export interface NightwireRuntime {
  getFlavor(): FlavorName
  setFlavor(flavor: FlavorName): void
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
  readonly defaultFlavor: FlavorName
  readonly accent: AccentName | null
  readonly persist: boolean
  readonly flavors: readonly FlavorName[]
  readonly accents: readonly AccentName[]
  readonly flavorKey: string
  readonly accentKey: string
  readonly event: string
}

// Serialized with Function#toString and inlined in <head>: it must stay self-contained.
export function flavorRuntime(c: FlavorRuntimeConfig): void {
  const root = document.documentElement
  const media = matchMedia('(prefers-color-scheme: light)')
  const isFlavor = (v: unknown): v is FlavorName => c.flavors.some((f) => f === v)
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
  const system = (): FlavorName => (media.matches ? 'lumen' : c.defaultFlavor)

  const storedFlavor = read(c.flavorKey)
  const storedAccent = read(c.accentKey)
  let chosen = isFlavor(storedFlavor)
  let flavor: FlavorName = isFlavor(storedFlavor) ? storedFlavor : system()
  let accent: AccentName | null = isAccent(storedAccent) ? storedAccent : c.accent

  const emit = (): void => {
    document.dispatchEvent(new CustomEvent(c.event, { detail: { flavor, accent } }))
  }
  const applyAccent = (): void => {
    if (accent === null) root.removeAttribute('data-accent')
    else root.setAttribute('data-accent', accent)
  }

  window.nightwire = {
    getFlavor: () => flavor,
    setFlavor(next) {
      if (!isFlavor(next)) {
        throw new TypeError(
          `Nightwire: unknown flavor "${String(next)}" (expected ${c.flavors.join(', ')}).`,
        )
      }
      flavor = next
      chosen = true
      write(c.flavorKey, next)
      root.setAttribute('data-flavor', flavor)
      emit()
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
      applyAccent()
      emit()
    },
  }
  media.addEventListener('change', () => {
    if (chosen) return
    flavor = system()
    root.setAttribute('data-flavor', flavor)
    emit()
  })

  root.setAttribute('data-flavor', flavor)
  // A server-rendered data-accent stays untouched unless a stored or configured accent overrides it.
  if (accent !== null) applyAccent()
}

export function buildFlavorScript(options: NightwireOptions = {}): string {
  const { defaultFlavor, accent, persist } = normalizeOptions(options)
  const config: FlavorRuntimeConfig = {
    defaultFlavor,
    accent,
    persist,
    flavors: flavorNames,
    accents: accentNames,
    flavorKey: FLAVOR_STORAGE_KEY,
    accentKey: ACCENT_STORAGE_KEY,
    event: FLAVOR_EVENT,
  }
  return `(${flavorRuntime.toString()})(${JSON.stringify(config).replace(/</g, '\\u003c')});`
}
