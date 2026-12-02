import { expect, test } from 'vitest'
import nightwire from '../dist/index.js'

test('built default export creates the named Astro integration', () => {
  expect(nightwire().name).toBe('@nightwire/astro')
})
