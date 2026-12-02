import { accentNames, defaultFlavor, flavorMeta, flavorNames } from '@nightwire/palette'
import type { AccentName, FlavorName, FlavorPreference, ThemeName } from '../types.js'

export { accentNames, defaultFlavor, flavorNames }

export interface FlavorMeta<Id extends FlavorName = FlavorName> {
  readonly id: Id
  readonly label: string
  readonly dark: boolean
}

export const flavors: readonly FlavorMeta[] = flavorNames.map((id) => ({
  id,
  label: flavorMeta[id].label,
  dark: flavorMeta[id].dark,
}))

export const flavorPreferences: readonly FlavorPreference[] = ['auto', ...flavorNames]

export function isFlavorName(value: unknown): value is FlavorName {
  return flavorNames.some((name) => name === value)
}

export function isFlavorPreference(value: unknown): value is FlavorPreference {
  return value === 'auto' || isFlavorName(value)
}

export function isAccentName(value: unknown): value is AccentName {
  return accentNames.some((name) => name === value)
}

export function isDarkFlavor(flavor: FlavorName): boolean {
  return flavorMeta[flavor].dark
}

export function themeOf(flavor: FlavorName): ThemeName {
  return isDarkFlavor(flavor) ? 'dark' : 'light'
}
