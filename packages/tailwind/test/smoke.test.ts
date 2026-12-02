import { expect, test } from 'vitest'
import { cn } from '../dist/merge.js'

test('the built merge helper resolves conflicting custom utilities', () => {
  expect(cn('glow-sm', false, 'glow-md')).toBe('glow-md')
})
