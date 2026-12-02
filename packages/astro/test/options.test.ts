import { expect, test } from 'vitest'
import { NightwireOptionsError, normalizeOptions } from '../src/index.ts'

test('applies defaults', () => {
  expect(normalizeOptions()).toEqual({
    defaultFlavor: 'nocturne',
    accent: null,
    persist: true,
    css: true,
  })
})

test('keeps valid options', () => {
  expect(
    normalizeOptions({ defaultFlavor: 'abyss', accent: 'volt', persist: false, css: false }),
  ).toEqual({
    defaultFlavor: 'abyss',
    accent: 'volt',
    persist: false,
    css: false,
  })
})

test.each([
  [null, /options must be an object; received null/],
  [['abyss'], /options must be an object; received an array/],
  [
    { defaultFlavor: 'midnight' },
    /defaultFlavor must be one of "abyss", "nocturne", "twilight", "lumen"; received "midnight"/,
  ],
  [{ accent: 'cyan' }, /accent must be one of "indigo".*"steel"; received "cyan"/],
  [{ persist: 'yes' }, /persist must be a boolean; received "yes"/],
  [{ css: 1 }, /css must be a boolean; received 1/],
  [
    { styles: false },
    /option "styles" must be a known option \(defaultFlavor, accent, persist, css\)/,
  ],
])('rejects %j with a descriptive error', (options, message) => {
  expect(() => normalizeOptions(options)).toThrow(NightwireOptionsError)
  expect(() => normalizeOptions(options)).toThrow(message)
})
