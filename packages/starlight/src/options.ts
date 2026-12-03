import { NyxwireOptionsError, normalizeOptions } from '@nyxwire/astro'
import type { FlavorConfig, FlavorPreference } from '@nyxwire/astro'
import type { AccentName, DarkFlavorName } from '@nyxwire/palette'

export type NyxwireStarlightOptions = {
  readonly flavors?: { readonly dark?: DarkFlavorName; readonly light?: 'lumen' }
  readonly accent?: AccentName
  readonly defaultFlavor?: FlavorPreference
  readonly flavorSelect?: boolean
  readonly expressiveCode?: boolean
}

export type NyxwireStarlightConfig = {
  readonly flavors: { readonly dark: DarkFlavorName; readonly light: 'lumen' }
  readonly defaultFlavor: FlavorPreference
  readonly accent: FlavorConfig['accent']
  readonly flavorSelect: boolean
  readonly expressiveCode: boolean
}

const OPTION_NAMES = [
  'flavors',
  'defaultFlavor',
  'accent',
  'flavorSelect',
  'expressiveCode',
] as const

export class NyxwireStarlightOptionsError extends TypeError {
  readonly option: string
  readonly expected: string

  constructor(option: string, expected: string) {
    super(`@nyxwire/starlight: ${option} must be ${expected}.`)
    this.name = 'NyxwireStarlightOptionsError'
    this.option = option
    this.expected = expected
  }
}

function record(value: unknown, name: string): Readonly<Record<string, unknown>> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new NyxwireStarlightOptionsError(name, 'an object')
  }
  return Object.fromEntries(Object.entries(value))
}

function enabled(value: unknown, name: string): boolean {
  if (value === undefined) return true
  if (typeof value !== 'boolean') throw new NyxwireStarlightOptionsError(name, 'true or false')
  return value
}

/** Validates plugin options; flavor and accent rules are shared with `@nyxwire/astro`. */
export function normalizeStarlightOptions(options: unknown = {}): NyxwireStarlightConfig {
  const input = record(options, 'options')
  for (const key of Object.keys(input)) {
    if (!OPTION_NAMES.some((name) => name === key)) {
      throw new NyxwireStarlightOptionsError(
        key,
        `a recognized option (${OPTION_NAMES.join(', ')})`,
      )
    }
  }
  const flavorSelect = enabled(input['flavorSelect'], 'flavorSelect')
  const expressiveCode = enabled(input['expressiveCode'], 'expressiveCode')
  try {
    const { flavors, accent, defaultFlavor } = normalizeOptions({
      defaultFlavor: input['defaultFlavor'],
      ...(input['flavors'] === undefined ? {} : { flavors: input['flavors'] }),
      ...(input['accent'] === undefined ? {} : { accent: input['accent'] }),
    })
    return { flavors, defaultFlavor, accent, flavorSelect, expressiveCode }
  } catch (error) {
    if (error instanceof NyxwireOptionsError) {
      throw new NyxwireStarlightOptionsError(error.option, error.expected)
    }
    throw error
  }
}
