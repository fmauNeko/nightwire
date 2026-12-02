import { readFileSync } from 'node:fs'
import { formatHex } from 'culori'
import { describe, expect, it } from 'vitest'
import * as built from '../dist/index.js'
import * as source from '../src/index.ts'
import type { FlavorName } from '../src/index.ts'

const { accentNames, colorNames, defaultFlavor, flavorEntries, flavorMeta, flavorNames, palette } =
  source

it('ships the complete TypeScript data in both JSON and JavaScript', () => {
  const json: unknown = JSON.parse(
    readFileSync(new URL('../dist/palette.json', import.meta.url), 'utf8'),
  )
  const exports = { ...source }
  expect(json).toEqual(exports)
  expect({ ...built }).toEqual(exports)
})

it('exposes four ordered flavors with keyed metadata for all 24 colors', () => {
  expect(flavorEntries.map(({ colors, ...flavor }) => flavor)).toEqual([
    { id: 'abyss', name: 'Abyss', order: 0, dark: true, onAccent: 'crust' },
    { id: 'nocturne', name: 'Nocturne', order: 1, dark: true, onAccent: 'crust' },
    { id: 'twilight', name: 'Twilight', order: 2, dark: true, onAccent: 'crust' },
    { id: 'lumen', name: 'Lumen', order: 3, dark: false, onAccent: 'base' },
  ])
  expect(source.neutralNames).toHaveLength(12)
  expect(accentNames).toHaveLength(12)
  for (const flavor of flavorEntries) {
    expect(Object.keys(flavor.colors)).toEqual(colorNames)
    for (const [order, name] of colorNames.entries()) {
      expect(flavor.colors[name]).toMatchObject({
        name,
        label: name.replace(/^./, (initial) => initial.toUpperCase()).replace(/(\d)$/, ' $1'),
        order,
        accent: order >= 12,
        hex: palette[flavor.id][name],
      })
    }
  }
})

const formats = {
  rgb: ({ rgb }: source.ColorFormat) =>
    formatHex({ mode: 'rgb', r: rgb.r / 255, g: rgb.g / 255, b: rgb.b / 255 }),
  hsl: ({ hsl }: source.ColorFormat) => formatHex({ mode: 'hsl', ...hsl }),
  oklch: ({ oklch }: source.ColorFormat) => formatHex({ mode: 'oklch', ...oklch }),
}

it.each(Object.entries(formats))(
  '%s round-trips to canonical hex for all flavors',
  (mode, toHex) => {
    for (const flavor of flavorEntries) {
      for (const color of Object.values(flavor.colors)) {
        expect(toHex(color), `${flavor.id}/${color.name}/${mode}`).toBe(color.hex)
      }
    }
  },
)

it('shares every accent between the three dark flavors', () => {
  const { abyss, nocturne, twilight } = source.flavors
  for (const name of accentNames) {
    expect([abyss.colors[name].hex, twilight.colors[name].hex]).toEqual([
      nocturne.colors[name].hex,
      nocturne.colors[name].hex,
    ])
  }
})

it.each(flavorEntries)('$id neutral ramps keep their lightness direction', ({ dark, colors }) => {
  const ramps = dark
    ? [source.neutralNames]
    : [
        ['crust', 'mantle', 'base'] as const,
        [
          'text',
          'subtext1',
          'subtext0',
          'overlay2',
          'overlay1',
          'overlay0',
          'surface2',
          'surface1',
          'surface0',
          'base',
        ] as const,
      ]
  for (const ramp of ramps) {
    for (const [index, name] of ramp.entries()) {
      const next = ramp[index + 1]
      if (next) expect(colors[name].oklch.l, `${name}/${next}`).toBeLessThan(colors[next].oklch.l)
    }
  }
})

it('maps semantic roles to their Nightwire palette colors', () => {
  expect(source.semanticRoles).toEqual({
    canvas: 'base',
    'canvas-subtle': 'mantle',
    'canvas-sunken': 'crust',
    panel: 'surface0',
    'panel-hover': 'surface1',
    'panel-active': 'surface2',
    fg: 'text',
    'fg-muted': 'subtext1',
    'fg-subtle': 'subtext0',
    'fg-faint': 'overlay2',
    'fg-disabled': 'overlay1',
    line: 'overlay0',
    'line-strong': 'overlay1',
    'line-bright': 'overlay2',
    primary: 'indigo',
    secondary: 'synth',
    tertiary: 'ice',
    info: 'arc',
    success: 'matrix',
    warning: 'volt',
    danger: 'alarm',
    ring: 'indigo',
    link: 'iris',
  })
})

it('preserves syntax colors, italic comments, and editor treatments', () => {
  const groups = {
    flux: ['keyword'],
    synth: ['storage', 'modifier', 'tag', 'escape', 'decorator'],
    matrix: ['string', 'inserted'],
    flare: ['number', 'constant'],
    volt: ['type', 'class', 'interface', 'enum', 'namespace', 'changed'],
    alarm: ['boolean', 'null', 'deleted'],
    arc: ['function', 'method'],
    iris: ['parameter', 'markup-link'],
    text: ['variable'],
    ice: ['property'],
    indigo: ['markup-heading', 'selection'],
    circuit: ['attribute', 'operator', 'regex'],
    overlay2: ['punctuation', 'comment'],
    crust: ['editor-bg'],
    surface0: ['line-highlight'],
  }
  const expected = Object.fromEntries(
    Object.entries(groups).flatMap(([color, roles]) =>
      roles.map((role) => [
        role,
        {
          color,
          ...(role === 'comment' ? { fontStyle: 'italic' } : {}),
          ...(role === 'selection' ? { opacity: 0.3 } : {}),
        },
      ]),
    ),
  )
  expect(source.syntaxRoles).toEqual(expected)
})

const read = (file: string) => readFileSync(new URL(`../dist/css/${file}`, import.meta.url), 'utf8')
const rules = (css: string) =>
  [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
    selector: (match[1] ?? '').replace(/\s+/g, ' ').trim(),
    declarations: Object.fromEntries(
      (match[2] ?? '')
        .split(';')
        .filter((line) => line.includes(':'))
        .map((line) => {
          const [name = '', ...value] = line.split(':')
          return [name.trim(), value.join(':').trim()]
        }),
    ),
  }))

const css = read('palette.css')
const combined = rules(css)
const contract = (flavor: FlavorName) => ({
  'color-scheme': flavorMeta[flavor].dark ? 'dark' : 'light',
  ...Object.fromEntries(
    colorNames.flatMap((name) => {
      const hex = palette[flavor][name]
      const channels = [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16))
      return [
        [`--nw-${name}`, hex],
        [`--nw-${name}-rgb`, channels.join(' ')],
      ]
    }),
  ),
  '--nw-flavor-dark': flavorMeta[flavor].dark ? '1' : '0',
  '--nw-on-accent': `var(--nw-${flavor === 'lumen' ? 'base' : 'crust'})`,
  '--nw-accent': 'var(--nw-indigo)',
})

describe('dist/css/palette.css', () => {
  it('layers explicit flavors after the Nocturne default and before the accent scopes', () => {
    expect(css.startsWith('@layer theme {')).toBe(true)
    expect(combined).toHaveLength(flavorNames.length + 1 + accentNames.length)
    expect(defaultFlavor).toBe('nocturne')
    expect(combined.slice(0, flavorNames.length).map((rule) => rule.selector)).toEqual([
      `:root, [data-flavor="${defaultFlavor}"]`,
      ...flavorNames.filter((f) => f !== defaultFlavor).map((f) => `[data-flavor="${f}"]`),
    ])
  })

  it('uses the Lumen declarations only on an unconfigured root with a light system preference', () => {
    expect(css).toMatch(
      /@media \(prefers-color-scheme: light\) \{\s*:root:where\(:not\(\[data-flavor\]\)\)/,
    )
    expect(combined[flavorNames.length]).toEqual({
      selector: ':root:where(:not([data-flavor]))',
      declarations: contract('lumen'),
    })
  })

  it.each(flavorNames)('%s declares every color, its channels and the flavor flags', (flavor) => {
    const rule = combined.find((r) => r.selector.includes(`[data-flavor="${flavor}"]`))
    expect(rule?.declarations).toEqual(contract(flavor))
  })

  it.each(accentNames)('data-accent="%s" sets --nw-accent, nested flavor scopes too', (accent) => {
    const scope = `[data-accent="${accent}"]`
    const nested = `${scope} [data-flavor]:not([data-accent])`
    const rule = combined
      .slice(flavorNames.length + 1)
      .find((r) => r.selector.startsWith(`${scope},`))
    expect(rule?.selector.split(', ')).toEqual([scope, nested, `[data-accent] ${nested}`])
    expect(rule?.declarations).toEqual({ '--nw-accent': `var(--nw-${accent})` })
  })

  it('leaves the semantic roles to @nightwire/css', () => {
    for (const role of Object.keys(source.semanticRoles)) expect(css).not.toContain(`--nw-${role}:`)
  })
})

it.each(flavorNames)('dist/css/%s.css carries the same block on :root', (flavor) => {
  const standalone = rules(read(`${flavor}.css`))
  expect(standalone).toHaveLength(1 + accentNames.length)
  expect(standalone[0]).toEqual({ selector: ':root', declarations: contract(flavor) })
})
