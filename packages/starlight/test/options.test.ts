import { accentNames, flavorNames } from '@nightwire/palette'
import { expect, test } from 'vitest'
import nightwireStarlight, {
  NightwireStarlightOptionsError,
  normalizeStarlightOptions,
} from '../src/index.ts'

test('defaults to Nocturne/Lumen, Auto, the palette accent, the flavor select and code themes', () => {
  expect(normalizeStarlightOptions()).toEqual({
    flavors: { dark: 'nocturne', light: 'lumen' },
    defaultFlavor: 'auto',
    accent: null,
    flavorSelect: true,
    expressiveCode: true,
  })
})

test('accepts every flavor preference and palette accent', () => {
  for (const defaultFlavor of ['auto', ...flavorNames] as const) {
    for (const accent of accentNames) {
      expect(normalizeStarlightOptions({ defaultFlavor, accent })).toMatchObject({
        defaultFlavor,
        accent,
      })
    }
  }
  expect(
    normalizeStarlightOptions({ flavors: { dark: 'abyss' }, flavorSelect: false }),
  ).toMatchObject({ flavors: { dark: 'abyss', light: 'lumen' }, flavorSelect: false })
})

test.each([
  [null, /options must be an object/],
  ['twilight', /options must be an object/],
  [{ flavors: null }, /flavors must be an object/],
  [{ flavors: { dark: 'lumen' } }, /flavors\.dark must be one of "abyss", "nocturne", "twilight"/],
  [{ flavors: { light: 'abyss' } }, /flavors\.light must be "lumen"/],
  [{ flavors: { dim: 'abyss' } }, /flavors\.dim must be dark or light/],
  [{ defaultFlavor: 'midnight' }, /defaultFlavor must be one of "auto", "abyss"/],
  [{ accent: 'cyan' }, /accent must be one of "indigo"/],
  [{ flavorSelect: 'yes' }, /flavorSelect must be true or false/],
  [{ expressiveCode: 1 }, /expressiveCode must be true or false/],
  [{ css: false }, /css must be a recognized option/],
])('rejects %j when the plugin is created', (options, message) => {
  const create = () => Reflect.apply(nightwireStarlight, null, [options])
  expect(create).toThrow(NightwireStarlightOptionsError)
  expect(create).toThrow(message)
})
