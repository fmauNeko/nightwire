import { palette, syntaxRoles } from '@nightwire/palette'
import type { AstroIntegration } from 'astro'
import { describe, expect, test } from 'vitest'
import nightwireStarlight, {
  MIN_SYNTAX_CONTRAST,
  RUNTIME_MODULE_ID,
  STYLES_ENTRY,
  THEME_PROVIDER_COMPONENT,
  THEME_SELECT_COMPONENT,
  expressiveCodeStyleOverrides,
  flavorThemeSelector,
} from '../src/index.ts'
import type {
  NightwireStarlightOptions,
  StarlightConfigUpdate,
  StarlightThemeRuntime,
} from '../src/index.ts'

type Setup = {
  readonly update: StarlightConfigUpdate
  readonly integrations: readonly AstroIntegration[]
  readonly warnings: readonly string[]
}

/** Runs the plugin's `config:setup` hook the way Starlight's plugin runner calls it. */
function setup(
  user: Readonly<Record<string, unknown>>,
  options: NightwireStarlightOptions = {},
): Setup {
  const hook = nightwireStarlight(options).hooks['config:setup']
  if (!hook) throw new Error('Missing config:setup hook')
  const updates: StarlightConfigUpdate[] = []
  const integrations: AstroIntegration[] = []
  const warnings: string[] = []
  Reflect.apply(hook, null, [
    {
      config: { title: 'Docs', ...user },
      updateConfig: (update: StarlightConfigUpdate) => updates.push(update),
      addIntegration: (integration: AstroIntegration) => integrations.push(integration),
      logger: { warn: (message: string) => warnings.push(message) },
    },
  ])
  const [update] = updates
  if (update === undefined || updates.length !== 1) throw new Error('Expected one config update')
  return { update, integrations, warnings }
}

function expressiveCode(update: StarlightConfigUpdate) {
  if (typeof update.expressiveCode !== 'object') throw new Error('Expected Expressive Code options')
  return update.expressiveCode
}

describe('customCss', () => {
  test('puts the theme first and keeps user stylesheets in order', () => {
    const { update } = setup({ customCss: ['./src/a.css', STYLES_ENTRY, './src/b.css'] })
    expect(update.customCss).toEqual([STYLES_ENTRY, './src/a.css', './src/b.css'])
  })

  test('adds the theme when the user has no custom CSS', () => {
    expect(setup({}).update.customCss).toEqual([STYLES_ENTRY])
  })
})

describe('component overrides', () => {
  test('registers ThemeProvider and ThemeSelect and keeps other user overrides', () => {
    const { update, warnings } = setup({ components: { Footer: './src/Footer.astro' } })
    expect(update.components).toEqual({
      Footer: './src/Footer.astro',
      ThemeProvider: THEME_PROVIDER_COMPONENT,
      ThemeSelect: THEME_SELECT_COMPONENT,
    })
    expect(warnings).toEqual([])
  })

  test('keeps user-defined ThemeProvider and ThemeSelect and warns once for each', () => {
    const components = {
      Head: './src/Head.astro',
      ThemeProvider: './src/ThemeProvider.astro',
      ThemeSelect: './src/ThemeSelect.astro',
    }
    const { update, warnings } = setup({ components })
    expect(update.components).toEqual(components)
    expect(warnings).toHaveLength(2)
    expect(warnings[0]).toContain('./src/ThemeProvider.astro')
    expect(warnings[1]).toContain('./src/ThemeSelect.astro')
  })

  test('leaves Starlight ThemeSelect in place when flavorSelect is false', () => {
    const { update } = setup({}, { flavorSelect: false })
    expect(update.components).toEqual({ ThemeProvider: THEME_PROVIDER_COMPONENT })
  })
})

describe('Expressive Code', () => {
  test.each([
    ['the user disabled Expressive Code', { expressiveCode: false }, {}],
    [
      'the plugin option is false',
      { expressiveCode: { styleOverrides: { borderRadius: '0px' } } },
      { expressiveCode: false },
    ],
  ] satisfies readonly (readonly [
    string,
    Readonly<Record<string, unknown>>,
    NightwireStarlightOptions,
  ])[])('is left untouched when %s', (_reason, user, options) => {
    expect('expressiveCode' in setup(user, options).update).toBe(false)
  })

  test('generates one flavor-scoped theme per flavor, the configured dark flavor first', () => {
    const ec = expressiveCode(setup({}, { flavors: { dark: 'abyss' } }).update)
    const background = (flavor: keyof typeof palette) =>
      palette[flavor][syntaxRoles['editor-bg'].color]
    expect(ec.themes).toMatchObject([
      {
        name: 'nightwire-abyss',
        type: 'dark',
        colors: { 'editor.background': background('abyss') },
      },
      { name: 'nightwire-nocturne', type: 'dark' },
      { name: 'nightwire-twilight', type: 'dark' },
      {
        name: 'nightwire-lumen',
        type: 'light',
        colors: { 'editor.background': background('lumen') },
      },
    ])
    expect(ec).toMatchObject({
      useStarlightUiThemeColors: false,
      useStarlightDarkModeSwitch: false,
      useDarkModeMediaQuery: false,
      minSyntaxHighlightingColorContrast: MIN_SYNTAX_CONTRAST,
    })
    expect(ec.themeCssSelector).toBe(flavorThemeSelector)
    expect(ec.styleOverrides).toEqual(expressiveCodeStyleOverrides)
  })

  test('lets user themes, options and style overrides win while merging style groups', () => {
    const ec = expressiveCode(
      setup({
        expressiveCode: {
          themes: ['github-dark', 'github-light'],
          minSyntaxHighlightingColorContrast: 7,
          frames: { showCopyToClipboardButton: false },
          styleOverrides: {
            borderRadius: '0px',
            frames: { editorBackground: 'var(--my-code-bg)' },
            textMarkers: { markBackground: 'var(--my-mark)' },
          },
        },
      }).update,
    )
    expect(ec.themes).toEqual(['github-dark', 'github-light'])
    expect('themeCssSelector' in ec).toBe(false)
    expect(ec.minSyntaxHighlightingColorContrast).toBe(7)
    expect(ec.frames).toEqual({ showCopyToClipboardButton: false })
    expect(ec.styleOverrides).toMatchObject({
      borderRadius: '0px',
      codeBackground: expressiveCodeStyleOverrides.codeBackground,
      frames: {
        editorBackground: 'var(--my-code-bg)',
        editorTabBarBackground: expressiveCodeStyleOverrides.frames.editorTabBarBackground,
      },
      textMarkers: {
        markBackground: 'var(--my-mark)',
        insBackground: expressiveCodeStyleOverrides.textMarkers.insBackground,
      },
    })
  })
})

test('produces a config update that survives serialization apart from the theme selector', () => {
  const { update } = setup({ customCss: ['./src/a.css'], expressiveCode: true })
  const { themeCssSelector, ...data } = expressiveCode(update)
  const serializable = { ...update, expressiveCode: data }
  expect(typeof themeCssSelector).toBe('function')
  expect(JSON.parse(JSON.stringify(serializable))).toEqual(serializable)
})

/** Loads `virtual:nightwire/starlight-runtime` through the Vite plugin the runtime integration adds. */
function loadRuntime(options: NightwireStarlightOptions): StarlightThemeRuntime {
  const hook = setup({}, options).integrations[0]?.hooks['astro:config:setup']
  if (!hook) throw new Error('Missing runtime integration')
  const plugins: { resolveId: (id: string) => unknown; load: (id: string) => unknown }[] = []
  Reflect.apply(hook, null, [
    {
      updateConfig: (config: { vite: { plugins: typeof plugins } }) =>
        plugins.push(...config.vite.plugins),
    },
  ])
  const [plugin] = plugins
  if (!plugin) throw new Error('Missing Vite plugin')
  const resolved = plugin.resolveId(RUNTIME_MODULE_ID)
  expect(plugin.resolveId('virtual:something-else')).toBeUndefined()
  const code = plugin.load(String(resolved))
  if (typeof code !== 'string') throw new Error('Virtual module did not load')
  return JSON.parse(code.replace(/^export default /, '').replace(/;$/, ''))
}

test('serves the ThemeProvider runtime through a Vite virtual module', () => {
  const runtime = loadRuntime({
    flavors: { dark: 'twilight' },
    defaultFlavor: 'abyss',
    accent: 'ice',
  })
  expect(runtime.themeColor).toBe(palette.abyss.base)
  expect(() => new Function(runtime.script)).not.toThrow()
  expect(runtime.script).toContain('"flavors":{"dark":"twilight","light":"lumen"}')
  expect(runtime.script).toContain('"defaultFlavor":"abyss"')
  expect(runtime.script).toContain('"accent":"ice"')
})

test('uses the configured dark flavor as the initial theme color under Auto', () => {
  expect(loadRuntime({ flavors: { dark: 'twilight' } }).themeColor).toBe(palette.twilight.base)
})
