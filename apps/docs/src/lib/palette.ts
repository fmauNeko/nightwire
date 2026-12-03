import { accentNames } from '@nightwire/palette'
import type { AccentName, ColorFormat, ColorName, Flavor } from '@nightwire/palette'

export type Rgb = ColorFormat['rgb']
export type Theme = 'dark' | 'light'

/** `data-theme` value that belongs with a flavor's `data-flavor`. */
export function themeOf(flavor: Flavor): Theme {
  return flavor.dark ? 'dark' : 'light'
}

/** Palette custom property: surface0 -> --nw-surface0. */
export function paletteVar(name: ColorName): string {
  return `--nw-${name}`
}

/** Tailwind color key of a raw palette color: surface0 -> nw-surface0. */
export function paletteKey(name: ColorName): string {
  return `nw-${name}`
}

const linear = (channel: number): number => {
  const srgb = channel / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

/** WCAG 2.x relative luminance of an 8-bit sRGB color. */
export function relativeLuminance({ r, g, b }: Rgb): number {
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}

/** WCAG 2.x contrast ratio between two colors, from 1 to 21. */
export function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/** Ratios are truncated, never rounded up, so a value shown as 4.50 always passes 4.5:1. */
export function formatRatio(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2)
}

export type ContrastLevel = 'AAA' | 'AA' | 'AA large' | 'below 3:1'

export function contrastLevel(ratio: number): ContrastLevel {
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (ratio >= 3) return 'AA large'
  return 'below 3:1'
}

export function formatRgb({ r, g, b }: Rgb): string {
  return `${r} ${g} ${b}`
}

export function formatOklch({ l, c, h }: ColorFormat['oklch']): string {
  return `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${h.toFixed(1)})`
}

/** Euclidean OKLab distance (the palette gate's delta E_OK), from the derived OKLCH values. */
export function deltaEOk(a: ColorFormat, b: ColorFormat): number {
  const lab = ({ oklch }: ColorFormat): readonly [number, number, number] => {
    const hue = (oklch.h * Math.PI) / 180
    return [oklch.l, oklch.c * Math.cos(hue), oklch.c * Math.sin(hue)]
  }
  const [l1, a1, b1] = lab(a)
  const [l2, a2, b2] = lab(b)
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2)
}

/** What each palette color is for: its semantic role, and for accents the syntax roles it paints. */
export const colorRoles = {
  crust: 'Deepest background: app chrome, HUD backdrops, code',
  mantle: 'Secondary background: sidebars, navigation, inputs',
  base: 'Main background',
  surface0: 'Raised fill: cards, menus, popovers',
  surface1: 'Hover fill',
  surface2: 'Active fill',
  overlay0: 'Decorative hairlines, grid lines',
  overlay1: 'Component boundaries, input borders, disabled text',
  overlay2: 'Icons, strong borders, comments',
  subtext0: 'Placeholders, tertiary text',
  subtext1: 'Secondary text',
  text: 'Primary text',
  indigo: 'Brand primary: buttons, focus rings, glow',
  iris: 'Pale violet: links, parameters',
  flux: 'Electric violet: keywords',
  synth: 'Secondary; the far end of the wire gradient, tags',
  alarm: 'Danger, errors, deletions, booleans',
  flare: 'Orange: numbers and constants',
  volt: 'Warning; types and classes',
  matrix: 'Success; strings, insertions',
  circuit: 'Teal: attributes, operators, regex',
  ice: 'Tertiary; properties',
  arc: 'Info; functions and methods',
  steel: 'Neutral metal: quiet badges and chrome',
} as const satisfies Record<ColorName, string>

export type AccentDistance = {
  readonly a: AccentName
  readonly b: AccentName
  readonly distance: number
}

/** Closest pair of accents inside one flavor (the gate requires at least 0.06). */
export function closestAccents(flavor: Flavor): AccentDistance {
  let closest: AccentDistance = { a: 'indigo', b: 'iris', distance: Number.POSITIVE_INFINITY }
  for (const [index, a] of accentNames.entries()) {
    for (const b of accentNames.slice(index + 1)) {
      const distance = deltaEOk(flavor.colors[a], flavor.colors[b])
      if (distance < closest.distance) closest = { a, b, distance }
    }
  }
  return closest
}
