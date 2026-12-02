import { converter } from 'culori'
import { accentNames, colorNames, flavorMeta, flavorNames, palette } from './palette.ts'
import type { ColorName, FlavorName } from './palette.ts'
import { onAccentFor } from './on-accent.ts'

export * from './palette.ts'
export * from './roles.ts'

export type ColorFormat = {
  readonly name: ColorName
  readonly label: string
  readonly order: number
  readonly accent: boolean
  readonly hex: string
  readonly rgb: { readonly r: number; readonly g: number; readonly b: number }
  readonly hsl: { readonly h: number; readonly s: number; readonly l: number }
  readonly oklch: { readonly l: number; readonly c: number; readonly h: number }
}

export type Flavor = {
  readonly id: FlavorName
  readonly name: string
  readonly order: number
  readonly dark: boolean
  readonly onAccent: ColorName
  readonly colors: Readonly<Record<ColorName, ColorFormat>>
}

const rgb = converter('rgb')
const hsl = converter('hsl')
const oklch = converter('oklch')

function makeFlavor(id: FlavorName): Flavor {
  const color = (name: ColorName): ColorFormat => {
    const hex = palette[id][name]
    const r = rgb(hex)
    const h = hsl(hex)
    const o = oklch(hex)
    if (!r || !h || !o) throw new TypeError(`Invalid palette hex for ${id}/${name}: ${hex}`)
    return {
      name,
      label: (name.charAt(0).toUpperCase() + name.slice(1)).replace(/(\d)/, ' $1'),
      order: colorNames.indexOf(name),
      accent: accentNames.some((accent) => accent === name),
      hex,
      rgb: { r: Math.round(r.r * 255), g: Math.round(r.g * 255), b: Math.round(r.b * 255) },
      hsl: { h: h.h ?? 0, s: h.s, l: h.l },
      oklch: { l: o.l, c: o.c, h: o.h ?? 0 },
    }
  }

  return {
    id,
    name: flavorMeta[id].label,
    order: flavorNames.indexOf(id),
    dark: flavorMeta[id].dark,
    onAccent: onAccentFor(id),
    colors: {
      crust: color('crust'),
      mantle: color('mantle'),
      base: color('base'),
      surface0: color('surface0'),
      surface1: color('surface1'),
      surface2: color('surface2'),
      overlay0: color('overlay0'),
      overlay1: color('overlay1'),
      overlay2: color('overlay2'),
      subtext0: color('subtext0'),
      subtext1: color('subtext1'),
      text: color('text'),
      indigo: color('indigo'),
      iris: color('iris'),
      flux: color('flux'),
      synth: color('synth'),
      alarm: color('alarm'),
      flare: color('flare'),
      volt: color('volt'),
      matrix: color('matrix'),
      circuit: color('circuit'),
      ice: color('ice'),
      arc: color('arc'),
      steel: color('steel'),
    },
  }
}

export const flavors = {
  abyss: makeFlavor('abyss'),
  nocturne: makeFlavor('nocturne'),
  twilight: makeFlavor('twilight'),
  lumen: makeFlavor('lumen'),
} as const satisfies Readonly<Record<FlavorName, Flavor>>

export const flavorEntries: readonly Flavor[] = flavorNames.map((id) => flavors[id])
