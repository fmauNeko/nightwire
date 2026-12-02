import { differenceEuclidean, wcagContrast } from 'culori'
import { calcAPCA } from 'apca-w3'
import { accentNames, colorNames, flavorMeta, flavorNames } from '../src/palette.ts'
import type { ColorName, FlavorName } from '../src/palette.ts'

export type Palette = Readonly<Record<FlavorName, Readonly<Record<ColorName, string>>>>
export type Finding = {
  readonly flavor: FlavorName
  readonly rule: string
  readonly pair: string
  readonly actual: number
  readonly minimum: number
}
export type Row = {
  readonly flavor: FlavorName
  readonly name: ColorName
  readonly hex: string
  readonly ratio: number
  readonly lc: number
}

export const identityReferences = {
  'Static Bloom Midnight': '#111629',
  'Static Bloom Dusk': '#2f2235',
  'Static Bloom Blackout': '#060910',
  'Static Bloom Daybreak': '#f9f5fa',
  'Catppuccin Mocha': '#1e1e2e',
  'Catppuccin Macchiato': '#24273a',
  'Catppuccin Frappe': '#303446',
  'Catppuccin Latte': '#eff1f5',
  'Rose Pine': '#191724',
  'Rose Pine Moon': '#232136',
  'Rose Pine Dawn': '#faf4ed',
  'Tokyo Night': '#1a1b26',
  Dracula: '#282a36',
  Synthwave84: '#262335',
  'Night Owl': '#011627',
  Nord: '#2e3440',
} as const
export const identityFloor = 0.03
export const identityAdvisory = 0.045
const distance = differenceEuclidean('oklab')
const backgrounds = ['crust', 'mantle', 'base', 'surface0'] as const

export function onAccentFor(flavor: FlavorName): ColorName {
  return flavorMeta[flavor].dark ? 'crust' : 'base'
}

export function evaluatePalette(palette: Palette) {
  const failures: Finding[] = []
  const advisories: Finding[] = []
  const rows: Row[] = []
  for (const flavor of flavorNames) {
    const colors = palette[flavor]
    const contrast = (foreground: ColorName, background: ColorName, minimum: number) => {
      const actual = wcagContrast(colors[foreground], colors[background])
      if (actual < minimum)
        failures.push({
          flavor,
          rule: `${accentNames.some((name) => name === foreground) ? 'accent' : foreground}-contrast`,
          pair: `${foreground}/${background}`,
          actual,
          minimum,
        })
    }
    for (const bg of backgrounds) {
      contrast('text', bg, 7)
      contrast('subtext1', bg, 4.5)
      for (const accent of accentNames) contrast(accent, bg, 4.5)
    }
    for (const bg of ['surface1', 'surface2'] as const) contrast('text', bg, 4.5)
    for (const bg of ['crust', 'mantle', 'base'] as const) contrast('subtext0', bg, 4.5)
    contrast('overlay2', 'base', 3)
    contrast('overlay1', 'base', 3)
    contrast('overlay1', 'mantle', 3)
    contrast('overlay0', 'base', 1.4)
    for (const [index, accent] of accentNames.entries()) {
      const actual = wcagContrast(colors[onAccentFor(flavor)], colors[accent])
      if (actual < 4.5)
        failures.push({
          flavor,
          rule: 'onAccent-contrast',
          pair: `onAccent/${accent}`,
          actual,
          minimum: 4.5,
        })
      for (const other of accentNames.slice(index + 1)) {
        const actual = distance(colors[accent], colors[other])
        if (actual < 0.06)
          failures.push({
            flavor,
            rule: 'accent-distance',
            pair: `${accent}/${other}`,
            actual,
            minimum: 0.06,
          })
      }
    }
    for (const [name, reference] of Object.entries(identityReferences)) {
      const actual = distance(colors.base, reference)
      const finding = { flavor, rule: 'identity', pair: `base/${name} ${reference}`, actual }
      if (actual < identityFloor) failures.push({ ...finding, minimum: identityFloor })
      else if (actual < identityAdvisory) advisories.push({ ...finding, minimum: identityAdvisory })
    }
    for (const name of colorNames)
      rows.push({
        flavor,
        name,
        hex: colors[name],
        ratio: wcagContrast(colors[name], colors.base),
        lc: calcAPCA(colors[name], colors.base),
      })
  }
  return { failures, advisories, rows }
}
