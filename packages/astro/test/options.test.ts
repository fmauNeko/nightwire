import { expect, test } from 'vitest'
import {
  FLAVOR_IDS,
  darkFlavorIds,
  flavorIds,
  NightwireOptionsError,
  normalizeOptions,
} from '../src/index.ts'

test('applies defaults', () => {
  expect(normalizeOptions()).toEqual({
    flavors: { dark: 'nocturne', light: 'lumen' },
    defaultFlavor: 'auto',
    accent: null,
    persist: true,
    css: true,
    styles: 'full',
  })
})

test('keeps valid options', () => {
  expect(
    normalizeOptions({ defaultFlavor: 'abyss', accent: 'volt', persist: false, css: false }),
  ).toEqual({
    flavors: { dark: 'nocturne', light: 'lumen' },
    defaultFlavor: 'abyss',
    accent: 'volt',
    persist: false,
    css: false,
    styles: false,
  })
})

test.each([
  [null, /options must be an object; received null/],
  [['abyss'], /options must be an object; received an array/],
  [
    { defaultFlavor: 'midnight' },
    /defaultFlavor must be one of "auto", "abyss", "nocturne", "twilight", "lumen"; received "midnight"/,
  ],
  [{ accent: 'cyan' }, /accent must be one of "indigo".*"steel"; received "cyan"/],
  [{ persist: 'yes' }, /persist must be a boolean; received "yes"/],
  [{ css: 1 }, /css must be a boolean; received 1/],
  [{ styles: true }, /styles must be .*tokens/],
  [{ flavors: null }, /flavors must be an object/],
  [{ flavors: { dark: 'lumen' } }, /flavors.dark must be .*abyss.*twilight/],
  [{ flavors: { light: 'abyss' } }, /flavors.light must be "lumen"/],
  [{ flavors: { dim: 'twilight' } }, /flavors.dim must be dark or light/],
  [{ unexpected: false }, /option "unexpected" must be a known option/],
])('rejects %j with a descriptive error', (options, message) => {
  expect(() => normalizeOptions(options)).toThrow(NightwireOptionsError)
  expect(() => normalizeOptions(options)).toThrow(message)
})

test('exports only concrete palette flavor IDs and identifies dark options', () => {
  expect(flavorIds).toEqual(['abyss', 'nocturne', 'twilight', 'lumen'])
  expect(FLAVOR_IDS).toBe(flavorIds)
  expect(darkFlavorIds).toEqual(['abyss', 'nocturne', 'twilight'])
})
