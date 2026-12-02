import { expect, test } from 'vitest'
import nightwireStarlight from '../dist/index.js'

test('built plugin exposes the Starlight configuration hook', () => {
  const plugin = nightwireStarlight()
  expect(plugin.name).toBe('@nightwire/starlight')
  expect(typeof plugin.hooks['config:setup']).toBe('function')
})
