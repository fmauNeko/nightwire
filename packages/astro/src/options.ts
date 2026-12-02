import { accentNames, defaultFlavor as paletteDefaultFlavor, flavorNames } from '@nightwire/palette'
import type { AccentName, DarkFlavorName, FlavorName } from '@nightwire/palette'

export type FlavorPreference = 'auto' | FlavorName
export type StyleMode = 'full' | 'tokens' | false

export interface NightwireOptions {
  readonly flavors?: { readonly dark?: DarkFlavorName; readonly light?: 'lumen' }
  /** Preference used when no valid flavor is stored. */
  readonly defaultFlavor?: FlavorPreference
  /** Accent applied as `data-accent` on `<html>`; omit to keep the palette default (indigo). */
  readonly accent?: AccentName
  /** Remember the visitor's flavor and accent in localStorage. */
  readonly persist?: boolean
  readonly styles?: StyleMode
  /** Existing on/off switch; use `styles` to select tokens alone. */
  readonly css?: boolean
}

export interface NightwireConfig {
  readonly flavors: { readonly dark: DarkFlavorName; readonly light: 'lumen' }
  readonly defaultFlavor: FlavorPreference
  readonly accent: AccentName | null
  readonly persist: boolean
  readonly css: boolean
  readonly styles: StyleMode
}

export type FlavorConfig = NightwireConfig

export const FLAVOR_STORAGE_KEY = 'nightwire-flavor'
export const ACCENT_STORAGE_KEY = 'nightwire-accent'
export const FLAVOR_CHANGE_EVENT = 'nightwire:flavor'
export const FLAVOR_EVENT = FLAVOR_CHANGE_EVENT
export const flavorIds: readonly FlavorName[] = flavorNames
export const FLAVOR_IDS = flavorIds
export const darkFlavorIds: readonly DarkFlavorName[] = flavorIds.filter((id) => id !== 'lumen')

const optionNames = ['flavors', 'defaultFlavor', 'accent', 'persist', 'styles', 'css'] as const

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

export function isFlavorPreference(value: unknown): value is FlavorPreference {
  return value === 'auto' || isFlavorName(value)
}

function record(value: unknown, name: string): Readonly<Record<string, unknown>> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new NightwireOptionsError(name, 'an object', value)
  }
  return Object.fromEntries(Object.entries(value))
}

export function normalizeOptions(options: unknown = {}): NightwireConfig {
  const input = record(options, 'options')
  for (const key of Object.keys(input)) {
    if (!optionNames.some((name) => name === key)) {
      throw new NightwireOptionsError(
        `option "${key}"`,
        `a known option (${optionNames.join(', ')})`,
        key,
      )
    }
  }

  const variants = input['flavors'] === undefined ? {} : record(input['flavors'], 'flavors')
  for (const key of Object.keys(variants)) {
    if (key !== 'dark' && key !== 'light') {
      throw new NightwireOptionsError(`flavors.${key}`, 'dark or light', key)
    }
  }
  const dark = variants['dark'] === undefined ? paletteDefaultFlavor : variants['dark']
  if (!isFlavorName(dark) || dark === 'lumen') {
    throw new NightwireOptionsError('flavors.dark', oneOf(darkFlavorIds), dark)
  }
  const light = variants['light'] === undefined ? 'lumen' : variants['light']
  if (light !== 'lumen') throw new NightwireOptionsError('flavors.light', '"lumen"', light)
  const defaultFlavor = input['defaultFlavor'] === undefined ? 'auto' : input['defaultFlavor']
  if (!isFlavorPreference(defaultFlavor)) {
    throw new NightwireOptionsError('defaultFlavor', oneOf(['auto', ...flavorIds]), defaultFlavor)
  }
  const accent = input['accent']
  if (accent !== undefined && !isAccentName(accent)) {
    throw new NightwireOptionsError('accent', oneOf(accentNames), accent)
  }
  const persist = input['persist'] === undefined ? true : input['persist']
  if (typeof persist !== 'boolean') throw new NightwireOptionsError('persist', 'a boolean', persist)
  const css = input['css'] === undefined ? true : input['css']
  if (typeof css !== 'boolean') throw new NightwireOptionsError('css', 'a boolean', css)
  const styles = input['styles'] === undefined ? (css ? 'full' : false) : input['styles']
  if (styles !== 'full' && styles !== 'tokens' && styles !== false) {
    throw new NightwireOptionsError('styles', '"full", "tokens", or false', styles)
  }

  return {
    flavors: { dark, light },
    defaultFlavor,
    accent: accent ?? null,
    persist,
    css: styles !== false,
    styles,
  }
}
