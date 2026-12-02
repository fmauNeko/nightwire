import { expect, it } from 'vitest'
import { flavors } from '@nightwire/palette'

it('preserves the canonical Nocturne base RGB channels at the package entry point', () => {
  expect(flavors.nocturne.colors.base.rgb).toEqual({ r: 20, g: 9, b: 62 })
})
