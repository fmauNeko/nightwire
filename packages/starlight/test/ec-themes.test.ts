import { ExpressiveCode, ExpressiveCodeTheme } from '@astrojs/starlight/expressive-code'
import { toHtml } from '@astrojs/starlight/expressive-code/hast'
import { getColorContrast } from '@expressive-code/core'
import { flavorMeta, flavorNames, palette, syntaxRoles } from '@nightwire/palette'
import { describe, expect, test } from 'vitest'
import {
  TOKEN_SCOPES,
  createCodeThemes,
  createExpressiveCodeOptions,
  flavorThemeSelector,
  nightwireDark,
  nightwireLight,
  normalizeStarlightOptions,
} from '../src/index.ts'

const rawThemes = [
  ['dark', nightwireDark, 'nocturne'],
  ['light', nightwireLight, 'lumen'],
] as const

describe.each(rawThemes)('raw %s theme', (type, theme, flavor) => {
  test('survives JSON serialization and structuredClone unchanged', () => {
    expect(JSON.parse(JSON.stringify(theme))).toEqual(theme)
    expect(structuredClone(theme)).toEqual(theme)
  })

  test('colors every syntax role from the palette roles', () => {
    const roles = Object.keys(TOKEN_SCOPES)
    const actual = theme.tokenColors
      .filter((rule) => roles.includes(rule.name))
      .map(({ name, settings }) => ({ name, ...settings }))
    const expected = Object.entries(syntaxRoles)
      .filter(([role]) => roles.includes(role))
      .map(([name, spec]) => ({
        name,
        foreground: palette[flavor][spec.color],
        ...('fontStyle' in spec ? { fontStyle: spec.fontStyle } : {}),
      }))
    expect(actual).toEqual(expected)
    expect(theme.type).toBe(type)
    expect(theme.colors['editor.background']).toBe(palette[flavor][syntaxRoles['editor-bg'].color])
  })
})

test('renders one theme per flavor, linked to its data-flavor scope', () => {
  const themes = createCodeThemes()
  expect(themes.map((theme) => theme.name)).toEqual(
    ['nocturne', ...flavorNames.filter((flavor) => flavor !== 'nocturne')].map(
      (flavor) => `nightwire-${flavor}`,
    ),
  )
  expect(flavorThemeSelector({ name: 'github-dark' })).toBe(false)

  for (const flavor of flavorNames) {
    const config = themes.find((theme) => theme.name === `nightwire-${flavor}`)
    if (!config) throw new Error(`Missing ${flavor} theme`)
    const theme = new ExpressiveCodeTheme(config)
    const colors = palette[flavor]
    const highlight = colors[syntaxRoles['line-highlight'].color]
    expect(theme.type).toBe(flavorMeta[flavor].dark ? 'dark' : 'light')
    expect(theme.bg).toBe(colors[syntaxRoles['editor-bg'].color])
    expect(theme.colors['editor.lineHighlightBackground']).toBe(highlight)
    expect(flavorThemeSelector(theme)).toBe(`[data-flavor='${flavor}']`)
    expect(theme.settings.find(({ name }) => name === 'comment')?.settings.fontStyle).toBe('italic')

    const weakest = flavorMeta[flavor].dark ? highlight : theme.bg
    for (const { name, settings } of theme.settings) {
      if (settings.foreground === undefined) continue
      expect(
        getColorContrast(settings.foreground, weakest),
        `${flavor} ${name} on its dimmest code surface`,
      ).toBeGreaterThanOrEqual(5.5)
      expect(getColorContrast(settings.foreground, theme.bg)).toBeGreaterThanOrEqual(4.5)
    }
  }
})

test('Expressive Code renders the flavor themes on CSS-variable surfaces', async () => {
  const options = createExpressiveCodeOptions(undefined, normalizeStarlightOptions())
  if (!options?.themes) throw new Error('Expected generated themes')
  const themes = options.themes.map((theme) => {
    if (typeof theme === 'string') throw new Error('Expected theme objects')
    return new ExpressiveCodeTheme(theme)
  })
  const ec = new ExpressiveCode({ ...options, themes })
  const { renderedGroupAst } = await ec.render({ code: "import x from 'y'", language: 'ts' })
  const html = toHtml(renderedGroupAst).toLowerCase()
  const keyword = (theme: ExpressiveCodeTheme) =>
    theme.settings.find(({ name }) => name === 'keyword')?.settings.foreground?.toLowerCase()
  expect(html).toContain(`--0:${keyword(themes[0]!)}`)
  expect(html).toContain(`--3:${keyword(themes[3]!)}`)
  const styles = await ec.getThemeStyles()
  expect(styles).toContain('--ec-codeBg:var(--nw-canvas-sunken)')
  for (const flavor of flavorNames) expect(styles).toContain(`[data-flavor='${flavor}']`)
})
