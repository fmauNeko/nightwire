import type { HookParameters, StarlightUserConfig } from '@astrojs/starlight/types'
import { buildFlavorScript } from '@nightwire/astro'
import { accentNames, flavorNames } from '@nightwire/palette'
import { expect, test, vi } from 'vitest'
import nightwire from '../src/index.ts'
import { normalizeOptions } from '../src/options.ts'

test('option defaults and palette names are accepted', () => {
  expect(normalizeOptions()).toEqual({ defaultFlavor: 'nocturne', accent: undefined })
  for (const defaultFlavor of flavorNames) {
    for (const accent of accentNames) {
      expect(normalizeOptions({ defaultFlavor, accent })).toEqual({ defaultFlavor, accent })
    }
  }
})

test.each([
  ['twilight', /options/],
  [null, /options/],
  [[], /options/],
  [{ defaultFlavor: 'dawn' }, /defaultFlavor.*lumen/],
  [{ defaultFlavor: null }, /defaultFlavor/],
  [{ accent: 'orange' }, /accent.*indigo/],
  [{ accent: null }, /accent/],
  [{ css: false }, /unknown option "css"/],
] as const)('rejects invalid options (%j)', (input, message) => {
  expect(() => normalizeOptions(input)).toThrow(message)
})

async function setup(config: StarlightUserConfig) {
  const options = { defaultFlavor: 'twilight', accent: 'ice' } as const
  const plugin = nightwire(options)
  const hook = plugin.hooks['config:setup']
  if (!hook) throw new Error('Missing config:setup hook')
  const updateConfig = vi.fn<HookParameters<'config:setup'>['updateConfig']>()
  await Reflect.apply(hook, null, [{ config, updateConfig }])
  expect(updateConfig).toHaveBeenCalledTimes(1)
  return { update: updateConfig.mock.calls[0]?.[0], options }
}

test('config:setup installs styles, components, early runtime, and code themes without dropping site config', async () => {
  const head = { tag: 'meta', attrs: { name: 'test', content: 'value' } } as const
  const { update, options } = await setup({
    title: 'Fixture',
    customCss: ['./site.css'],
    components: { Footer: './Footer.astro', ThemeSelect: './OldSelect.astro' },
    head: [head],
    expressiveCode: { frames: { showCopyToClipboardButton: false } },
  })

  expect(update?.customCss).toEqual([
    '@nightwire/css/tokens.css',
    '@nightwire/css/fonts.css',
    '@nightwire/starlight/styles.css',
    './site.css',
  ])
  expect(update?.components).toEqual({
    Footer: './Footer.astro',
    ThemeProvider: '@nightwire/starlight/components/ThemeProvider.astro',
    ThemeSelect: '@nightwire/starlight/components/ThemeSelect.astro',
  })
  expect(update?.head).toEqual([
    {
      tag: 'script',
      attrs: { 'data-nightwire-flavor': true },
      content: buildFlavorScript(options),
    },
    head,
  ])
  expect(update?.expressiveCode).toMatchObject({
    frames: { showCopyToClipboardButton: false },
    useStarlightUiThemeColors: false,
    useStarlightDarkModeSwitch: false,
    useDarkModeMediaQuery: false,
    themes: expect.arrayContaining(
      flavorNames.map((name) => expect.objectContaining({ name: `nightwire-${name}` })),
    ),
  })
})

test('leaves Expressive Code disabled if the site opted out', async () => {
  const { update } = await setup({ title: 'Fixture', expressiveCode: false })
  expect(update?.expressiveCode).toBe(false)
})
