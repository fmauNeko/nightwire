import { expect, test } from 'vitest'
import nyxwireStarlight from '../dist/index.js'

test('built plugin exposes the Starlight configuration hook', () => {
  const plugin = nyxwireStarlight()
  expect(plugin.name).toBe('@nyxwire/starlight')
  expect(typeof plugin.hooks['config:setup']).toBe('function')
})
