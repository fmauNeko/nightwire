import { isAccentName, isFlavorName } from '@nightwire/astro'
import { accentNames, defaultFlavor, flavorNames } from '@nightwire/palette'
import type { AccentName, FlavorName } from '@nightwire/palette'

export interface NightwireStarlightOptions {
  /** Initial flavor when the visitor has no saved choice and does not prefer light mode. */
  readonly defaultFlavor?: FlavorName
  /** Initial site accent. Defaults to indigo. */
  readonly accent?: AccentName
}

export function normalizeOptions(options: unknown = {}): NightwireStarlightOptions {
  if (typeof options !== 'object' || options === null || Array.isArray(options)) {
    throw new TypeError('@nightwire/starlight: options must be an object.')
  }

  const input = Object.fromEntries(Object.entries(options))
  for (const key of Object.keys(input)) {
    if (key !== 'defaultFlavor' && key !== 'accent') {
      throw new TypeError(`@nightwire/starlight: unknown option "${key}".`)
    }
  }

  const flavor = input['defaultFlavor'] === undefined ? defaultFlavor : input['defaultFlavor']
  const accent = input['accent']
  if (!isFlavorName(flavor)) {
    throw new TypeError(
      `@nightwire/starlight: defaultFlavor must be one of ${flavorNames.join(', ')}.`,
    )
  }
  if (accent !== undefined && !isAccentName(accent)) {
    throw new TypeError(`@nightwire/starlight: accent must be one of ${accentNames.join(', ')}.`)
  }
  return { defaultFlavor: flavor, accent }
}
