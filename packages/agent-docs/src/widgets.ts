/* Markdown equivalents of the docs site's data components, generated from the same data:
   the built @nyxwire/palette, @nyxwire/tailwind's theme.css and its cn(). */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { code, table } from './markdown.ts'
import type { WidgetContext, WidgetRenderer } from './mdx.ts'

interface Rgb {
  readonly r: number
  readonly g: number
  readonly b: number
}

export interface PaletteColor {
  readonly name: string
  readonly label: string
  readonly hex: string
  readonly rgb: Rgb
  readonly oklch: { readonly l: number; readonly c: number; readonly h: number }
}

export interface PaletteFlavor {
  readonly id: string
  readonly name: string
  readonly dark: boolean
  readonly colors: Readonly<Record<string, PaletteColor>>
}

/** The parts of @nyxwire/palette the widgets read. */
export interface PaletteData {
  readonly flavorEntries: readonly PaletteFlavor[]
  readonly colorNames: readonly string[]
  readonly accentNames: readonly string[]
  readonly semanticRoles: Readonly<Record<string, string>>
  readonly syntaxRoles: Readonly<
    Record<
      string,
      { readonly color: string; readonly opacity?: number; readonly fontStyle?: string }
    >
  >
}

export const repoRoot = path.resolve(import.meta.dirname, '../../..')

/** Loads the built palette (packages/palette/dist), which every other package builds after. */
export async function loadPalette(root = repoRoot): Promise<PaletteData> {
  const entry = path.join(root, 'packages/palette/dist/index.js')
  return (await import(pathToFileURL(entry).href)) as PaletteData
}

/** Loads the built cn() of @nyxwire/tailwind, used by the merging page. */
export async function loadMerge(root = repoRoot): Promise<(...classes: string[]) => string> {
  const entry = path.join(root, 'packages/tailwind/dist/merge.js')
  const module = (await import(pathToFileURL(entry).href)) as {
    cn: (...classes: string[]) => string
  }
  return module.cn
}

const linear = (channel: number): number => {
  const srgb = channel / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}
const luminance = ({ r, g, b }: Rgb): number =>
  0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)

/** WCAG 2.x contrast ratio, truncated to two decimals like the site, with its level. */
export function contrast(a: Rgb, b: Rgb): string {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  const ratio = (high + 0.05) / (low + 0.05)
  const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'below 3:1'
  return `${(Math.floor(ratio * 100) / 100).toFixed(2)} ${level}`
}

function flavorOf(palette: PaletteData, id: string): PaletteFlavor {
  const flavor = palette.flavorEntries.find((entry) => entry.id === id)
  if (flavor === undefined) throw new Error(`unknown flavor ${id}`)
  return flavor
}

function color(flavor: PaletteFlavor, name: string): PaletteColor {
  const value = flavor.colors[name]
  if (value === undefined) throw new Error(`unknown color ${name} in ${flavor.id}`)
  return value
}

/** One flavor's 24 colors with their formats and contrast against the flavor's base. */
export function paletteTable(palette: PaletteData, flavorId: string): string {
  const flavor = flavorOf(palette, flavorId)
  const base = color(flavor, 'base')
  return table(
    ['Color', 'CSS variable', 'Hex', 'RGB', 'OKLCH', 'Contrast vs base'],
    palette.colorNames.map((name) => {
      const value = color(flavor, name)
      const { l, c, h } = value.oklch
      return [
        value.label,
        code(`--nw-${name}`),
        code(value.hex),
        `${value.rgb.r} ${value.rgb.g} ${value.rgb.b}`,
        code(`oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${h.toFixed(1)})`),
        name === 'base' ? 'base' : contrast(value.rgb, base.rgb),
      ]
    }),
  )
}

/** Semantic roles: CSS variable, Tailwind key, palette color and the hex in every flavor. */
export function rolesTable(palette: PaletteData): string {
  return table(
    ['CSS variable', 'Tailwind key', 'Palette', ...palette.flavorEntries.map((f) => f.name)],
    Object.entries(palette.semanticRoles).map(([role, name]) => [
      code(`--nw-${role}`),
      code(role),
      code(name),
      ...palette.flavorEntries.map((flavor) => code(color(flavor, name).hex)),
    ]),
  )
}

const INTENT_ROLES = [
  'primary',
  'secondary',
  'tertiary',
  'info',
  'success',
  'warning',
  'danger',
  'ring',
  'link',
]

/** The twelve accents with the roles that point at them, in a dark flavor and in Lumen. */
export function accentTable(palette: PaletteData): string {
  const scopes = [flavorOf(palette, 'nocturne'), flavorOf(palette, 'lumen')]
  return table(
    ['Accent', 'Roles', 'CSS variable', 'Tailwind key', ...scopes.map((f) => f.name)],
    palette.accentNames.map((name) => [
      name,
      INTENT_ROLES.filter((role) => palette.semanticRoles[role] === name)
        .map(code)
        .join(', '),
      code(`--nw-${name}`),
      code(`nw-${name}`),
      ...scopes.map((flavor) => code(color(flavor, name).hex)),
    ]),
  )
}

/** Syntax-highlighting roles with their palette color, style and hex in Nocturne and Lumen. */
export function syntaxTable(palette: PaletteData): string {
  const scopes = [flavorOf(palette, 'nocturne'), flavorOf(palette, 'lumen')]
  return table(
    ['Role', 'Palette', 'Style', ...scopes.map((f) => f.name)],
    Object.entries(palette.syntaxRoles).map(([role, spec]) => [
      code(role),
      code(spec.color),
      [
        spec.fontStyle,
        spec.opacity === undefined ? undefined : `${Math.round(spec.opacity * 100)}% opacity`,
      ]
        .filter((part) => part !== undefined)
        .join(', '),
      ...scopes.map((flavor) => code(color(flavor, spec.color).hex)),
    ]),
  )
}

/** Every `--color-*` key of @nyxwire/tailwind's theme, as used in utilities like `bg-<key>`. */
export function tailwindColorTable(root = repoRoot): string {
  const theme = readFileSync(path.join(root, 'packages/tailwind/theme.css'), 'utf8')
  const keys = [...theme.matchAll(/--color-([\w-]+):\s*([^;]+);/g)]
  return table(
    ['Key', 'Value'],
    keys.map((match) => [code(match[1] ?? ''), code((match[2] ?? '').trim())]),
  )
}

/** The `cn()` calls of the site's MergeExamples component with their real results. */
export function mergeTable(cn: (...classes: string[]) => string, root = repoRoot): string {
  const source = readFileSync(
    path.join(root, 'apps/docs/src/components/guides/MergeExamples.astro'),
    'utf8',
  )
  const literal = /const calls[^=]*=\s*(\[[\s\S]*?\n\])/.exec(source)?.[1]
  if (literal === undefined) throw new Error('MergeExamples.astro: calls not found')
  const calls = JSON.parse(literal.replace(/'/g, '"').replace(/,(\s*[\]])/g, '$1')) as string[][]
  return table(
    ['Call', 'Result'],
    calls.map((args) => [
      code(`cn(${args.map((arg) => `'${arg}'`).join(', ')})`),
      code(`'${cn(...args)}'`),
    ]),
  )
}

export interface WidgetData {
  readonly palette: PaletteData
  readonly cn?: (...classes: string[]) => string
  readonly root?: string
}

/** The renderer the converter calls for non-Starlight components. Undefined links to the site. */
export function createWidgets(data: WidgetData): WidgetRenderer {
  const { palette, cn, root = repoRoot } = data
  return (name: string, context: WidgetContext): string | undefined => {
    switch (name) {
      case 'PaletteTable':
        return paletteTable(palette, context.attr('flavor') ?? 'nocturne')
      case 'TokenTable':
        return rolesTable(palette)
      case 'AccentTable':
        return accentTable(palette)
      case 'SyntaxTable':
        return syntaxTable(palette)
      case 'TailwindColorKeys':
        return tailwindColorTable(root)
      case 'MergeExamples':
        return cn === undefined ? undefined : mergeTable(cn, root)
      // Visual overviews of data the tables already list.
      case 'PaletteStrip':
      case 'FlavorStrip':
        return ''
      default:
        return undefined
    }
  }
}
