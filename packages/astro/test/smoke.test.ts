import { expect, test } from 'vitest'
import nyxwire from '../dist/index.js'

test('built default export creates the named Astro integration', () => {
  expect(nyxwire().name).toBe('@nyxwire/astro')
})
