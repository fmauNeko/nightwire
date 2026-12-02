import { flavorMeta } from './palette.ts'
import type { FlavorName } from './palette.ts'

export function onAccentFor(flavor: FlavorName): 'crust' | 'base' {
  return flavorMeta[flavor].dark ? 'crust' : 'base'
}
