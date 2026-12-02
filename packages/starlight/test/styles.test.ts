import { readdir, readFile } from 'node:fs/promises'
import { expect, test } from 'vitest'

const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const read = async (url: URL) => withoutComments(await readFile(url, 'utf8'))

const starlightRoot = new URL('./', import.meta.resolve('@astrojs/starlight'))
const starlightProps = await read(new URL('style/props.css', starlightRoot))
const entry = await read(new URL('../styles.css', import.meta.url))
const localImports = [...entry.matchAll(/@import '(\.\/src\/[\w-]+\.css)'([^;]*);/g)].map(
  ([, path = '', conditions = '']) => ({ path, layered: conditions.includes('layer(') }),
)
const sources = await Promise.all(
  localImports.map(async (source) => ({
    ...source,
    css: await read(new URL(`../${source.path}`, import.meta.url)),
  })),
)

/** Declarations of top-level style rules, i.e. rules outside any `@layer` or other at-rule. */
function unlayeredDeclarations(css: string): Map<string, string> {
  const declarations = new Map<string, string>()
  let depth = 0
  let start = 0
  let prelude = ''
  for (let index = 0; index < css.length; index++) {
    const char = css[index]
    if (char === '{') {
      if (depth === 0) prelude = css.slice(start, index).trim()
      depth++
      start = index + 1
    } else if (char === '}') {
      depth--
      if (depth === 0 && !prelude.startsWith('@')) {
        for (const [, name, value] of css
          .slice(start, index)
          .matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)) {
          if (name !== undefined && value !== undefined) declarations.set(name, value.trim())
        }
      }
      start = index + 1
    } else if (char === ';' && depth === 0) {
      start = index + 1
    }
  }
  return declarations
}

const mapping = new Map(
  sources
    .filter((source) => !source.layered)
    .flatMap((source) => [...unlayeredDeclarations(source.css)]),
)

test('declares the cascade order and keeps component restyles in starlight.nightwire', () => {
  expect(entry).toContain('@layer base, starlight, theme, nightwire-print, components, utilities;')
  expect(entry).toMatch(/@layer starlight\.base,[^;]*starlight\.utils, starlight\.nightwire;/)
  expect(entry).toContain(
    "@import '@nightwire/palette/css/lumen.css' layer(nightwire-print) print;",
  )
  expect(localImports.length).toBeGreaterThan(1)
  for (const source of localImports.filter(({ layered }) => layered)) {
    expect(entry).toContain(`@import '${source.path}' layer(starlight.nightwire) screen;`)
  }
})

test('maps every Starlight color and shadow variable, plus fonts, outside any cascade layer', () => {
  const declared = [...starlightProps.matchAll(/(--sl-(?:color|shadow)-[\w-]+)\s*:/g)].map(
    ([, name = '']) => name,
  )
  expect(declared).toEqual(
    expect.arrayContaining(['--sl-color-gray-7', '--sl-color-backdrop-overlay', '--sl-shadow-lg']),
  )
  const required = [...new Set(declared), '--sl-font', '--sl-font-mono']
  expect(required.filter((name) => !mapping.has(name))).toEqual([])
  expect(required.filter((name) => !mapping.get(name)?.includes('var(--nw-'))).toEqual([])
})

test('maps every color variable Starlight reads anywhere to Nightwire tokens', async () => {
  const files = (await readdir(starlightRoot, { recursive: true })).filter((name) =>
    /\.(css|astro|js)$/.test(name),
  )
  const upstream = new Set(
    (
      await Promise.all(files.map((name) => readFile(new URL(name, starlightRoot), 'utf8')))
    ).flatMap((source) => source.match(/--sl-color-[\w-]+/g) ?? []),
  )
  expect(upstream.size).toBeGreaterThan(30)
  const unmapped = [...upstream].filter(
    (name) => !/var\(--(?:nw-|sl-color-)/.test(mapping.get(name) ?? ''),
  )
  expect(unmapped).toEqual([])
})

test('contains no hard-coded colors', () => {
  for (const css of [entry, ...sources.map((source) => source.css)]) {
    expect(css.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/gi)).toBeNull()
  }
})
