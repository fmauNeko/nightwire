import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  accentNames,
  colorNames,
  defaultFlavor,
  flavorMeta,
  flavorNames,
  palette,
} from '../src/palette.ts'
import type { FlavorName } from '../src/palette.ts'
import { semanticRoles } from '../src/roles.ts'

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
  it('is one theme layer: flavor blocks with the default first, then the accent scopes', () => {
    expect(css.startsWith('@layer theme {')).toBe(true)
    expect(combined).toHaveLength(flavorNames.length + accentNames.length)
    expect(combined.slice(0, flavorNames.length).map((rule) => rule.selector)).toEqual([
      `:root, [data-flavor="${defaultFlavor}"]`,
      ...flavorNames.filter((f) => f !== defaultFlavor).map((f) => `[data-flavor="${f}"]`),
    ])
  })

  it.each(flavorNames)('%s declares every color, its channels and the flavor flags', (flavor) => {
    const rule = combined.find((r) => r.selector.includes(`[data-flavor="${flavor}"]`))
    expect(rule?.declarations).toEqual(contract(flavor))
  })

  it.each(accentNames)('data-accent="%s" sets --nw-accent, nested flavor scopes too', (accent) => {
    const scope = `[data-accent="${accent}"]`
    const nested = `${scope} [data-flavor]:not([data-accent])`
    const rule = combined.find((r) => r.selector.startsWith(`${scope},`))
    expect(rule?.selector.split(', ')).toEqual([scope, nested, `[data-accent] ${nested}`])
    expect(rule?.declarations).toEqual({ '--nw-accent': `var(--nw-${accent})` })
  })

  it('leaves the semantic roles to @nightwire/css', () => {
    for (const role of Object.keys(semanticRoles)) expect(css).not.toContain(`--nw-${role}:`)
  })
})

it.each(flavorNames)('dist/css/%s.css carries the same block on :root', (flavor) => {
  const standalone = rules(read(`${flavor}.css`))
  expect(standalone).toHaveLength(1 + accentNames.length)
  expect(standalone[0]).toEqual({ selector: ':root', declarations: contract(flavor) })
})
