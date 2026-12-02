import { readdir, readFile } from 'node:fs/promises'
import { ExpressiveCodeTheme, getColorContrast } from '@expressive-code/core'
import { flavorMeta, flavorNames, palette, syntaxRoles } from '@nightwire/palette'
import { expect, test } from 'vitest'
import { createCodeThemes, flavorThemeSelector } from '../src/ec-themes.ts'

test('every Starlight color variable is explicitly mapped by the semantic bridge', async () => {
  const dist = new URL('./', import.meta.resolve('@astrojs/starlight'))
  const sources = (await readdir(dist, { recursive: true })).filter((name) =>
    /\.(css|astro|js)$/.test(name),
  )
  const upstream = new Set(
    (await Promise.all(sources.map((name) => readFile(new URL(name, dist), 'utf8')))).flatMap(
      (source) => source.match(/--sl-color-[\w-]+/g) ?? [],
    ),
  )
  const bridge = await readFile(new URL('../src/theme-bridge.css', import.meta.url), 'utf8')
  const mapped = new Set(
    [...bridge.matchAll(/(--sl-color-[\w-]+)\s*:[^;]+;/g)]
      .filter(([declaration]) => /var\(--(?:nw-|sl-color-)/.test(declaration))
      .map(([, name]) => name),
  )
  expect(upstream.size).toBeGreaterThan(30)
  expect([...upstream].filter((name) => !mapped.has(name))).toEqual([])
})

test('provides one Expressive Code theme per flavor linked to the Nightwire attribute', () => {
  const themes = createCodeThemes()
  expect(themes.map((theme) => theme.name).sort()).toEqual(
    flavorNames.map((flavor) => `nightwire-${flavor}`).sort(),
  )
  expect(themes[0]?.name).toBe('nightwire-nocturne')

  for (const flavor of flavorNames) {
    const config = themes.find((theme) => theme.name === `nightwire-${flavor}`)
    expect(config).toBeDefined()
    if (!config) continue
    const theme = new ExpressiveCodeTheme(config)
    const colors = palette[flavor]
    const highlight = colors[syntaxRoles['line-highlight'].color]
    expect(theme.type).toBe(flavorMeta[flavor].dark ? 'dark' : 'light')
    expect(theme.bg).toBe(colors[syntaxRoles['editor-bg'].color])
    expect(theme.colors['editor.lineHighlightBackground']).toBe(highlight)
    expect(flavorThemeSelector(theme)).toBe(`[data-flavor='${flavor}']`)

    expect(theme.settings.map(({ name }) => name).sort()).toEqual(
      Object.keys(syntaxRoles)
        .filter((name) => !['editor-bg', 'selection', 'line-highlight'].includes(name))
        .sort(),
    )
    expect(theme.settings.find(({ name }) => name === 'comment')?.settings.fontStyle).toBe('italic')

    for (const ink of [theme.fg, ...theme.settings.map(({ settings }) => settings.foreground!)]) {
      expect(
        getColorContrast(ink, theme.bg),
        `${flavor}: ${ink} on code background`,
      ).toBeGreaterThanOrEqual(4.5)
      expect(
        getColorContrast(ink, highlight),
        `${flavor}: ${ink} on highlighted line`,
      ).toBeGreaterThanOrEqual(4.5)
    }
  }
})
