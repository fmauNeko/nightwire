import { accentNames, defaultFlavor as paletteDefaultFlavor, flavorNames } from '@nightwire/palette'
import type { AccentName, FlavorName } from '@nightwire/palette'

export interface NightwireOptions {
  /** Flavor used when nothing is stored and the system does not prefer a light scheme. */
  readonly defaultFlavor?: FlavorName
  /** Accent applied as `data-accent` on `<html>`; omit to keep the palette default (indigo). */
  readonly accent?: AccentName
  /** Remember the visitor's flavor and accent in localStorage. */
  readonly persist?: boolean
  /** Inject `@nightwire/css` into every page. */
  readonly css?: boolean
}

export interface NightwireConfig {
  readonly defaultFlavor: FlavorName
  readonly accent: AccentName | null
  readonly persist: boolean
  readonly css: boolean
}

export const FLAVOR_STORAGE_KEY = 'nightwire-flavor'
export const ACCENT_STORAGE_KEY = 'nightwire-accent'
export const FLAVOR_EVENT = 'nightwire:flavor'

const optionNames = ['defaultFlavor', 'accent', 'persist', 'css'] as const

export class NightwireOptionsError extends TypeError {
  readonly option: string
  readonly expected: string

  constructor(option: string, expected: string, received: unknown) {
    super(`@nightwire/astro: ${option} must be ${expected}; received ${describe(received)}.`)
    this.name = 'NightwireOptionsError'
    this.option = option
    this.expected = expected
  }
}

function describe(value: unknown): string {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'an array'
  if (typeof value === 'string') return JSON.stringify(value)
  if (typeof value === 'object') return 'an object'
  return String(value)
}

const oneOf = (values: readonly string[]) => `one of ${values.map((v) => `"${v}"`).join(', ')}`

export function isFlavorName(value: unknown): value is FlavorName {
  return flavorNames.some((name) => name === value)
}

export function isAccentName(value: unknown): value is AccentName {
  return accentNames.some((name) => name === value)
}

export function normalizeOptions(options: unknown = {}): NightwireConfig {
  if (typeof options !== 'object' || options === null || Array.isArray(options)) {
    throw new NightwireOptionsError('options', 'an object', options)
  }
  const input = Object.fromEntries(Object.entries(options))
  for (const key of Object.keys(input)) {
    if (!optionNames.some((name) => name === key)) {
      throw new NightwireOptionsError(
        `option "${key}"`,
        `a known option (${optionNames.join(', ')})`,
        key,
      )
    }
  }

  const defaultFlavor = input['defaultFlavor'] ?? paletteDefaultFlavor
  if (!isFlavorName(defaultFlavor)) {
    throw new NightwireOptionsError('defaultFlavor', oneOf(flavorNames), defaultFlavor)
  }
  const accent = input['accent'] ?? null
  if (accent !== null && !isAccentName(accent)) {
    throw new NightwireOptionsError('accent', oneOf(accentNames), accent)
  }
  const persist = input['persist'] ?? true
  if (typeof persist !== 'boolean') throw new NightwireOptionsError('persist', 'a boolean', persist)
  const css = input['css'] ?? true
  if (typeof css !== 'boolean') throw new NightwireOptionsError('css', 'a boolean', css)

  return { defaultFlavor, accent, persist, css }
}
