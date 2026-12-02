import { extendTailwindMerge } from 'tailwind-merge'
import { expect, test } from 'vitest'
import { cn, twMergeConfig } from '../src/merge.js'

test.each([
  ['p-2 p-4', 'p-4'],
  ['text-sm text-fg', 'text-sm text-fg'],
  ['text-2xs text-sm', 'text-sm'],
  ['text-fg text-fg-muted', 'text-fg-muted'],
  ['bg-canvas bg-primary-soft', 'bg-primary-soft'],
  ['bg-nw-surface0 bg-nw-flux', 'bg-nw-flux'],
  ['rounded-md rounded-2xl', 'rounded-2xl'],
  ['font-display font-sans', 'font-sans'],
  ['ease-standard ease-back', 'ease-back'],
  ['animate-fade-in animate-zoom-in', 'animate-zoom-in'],
  ['glow-sm glow-primary glow-nw-flux', 'glow-sm glow-nw-flux'],
  ['glow-sm glow-lg wire-glow', 'wire-glow'],
  ['text-glow text-glow', 'text-glow'],
  ['cut cut', 'cut'],
  ['wire wire', 'wire'],
  ['scanlines scanlines', 'scanlines'],
  ['grid-bg grid-bg', 'grid-bg'],
  ['glitch glitch', 'glitch'],
  ['hover:glow-sm hover:glow-lg glow-md', 'hover:glow-lg glow-md'],
  ['rounded-lg border-2 bg-panel cut', 'cut'],
  ['border-line border-t-primary wire', 'wire'],
  ['grid-bg cut', 'cut'],
  ['cut grid-bg', 'grid-bg'],
  ['grid-bg bg-none', 'bg-none'],
  ['[--nw-fill:red] [--nw-fill:blue]', '[--nw-fill:blue]'],
])('merges %s', (input, expected) => {
  expect(cn(input)).toBe(expected)
})

test('accepts clsx-like inputs without a clsx dependency', () => {
  expect(
    cn(
      'p-2',
      false,
      null,
      undefined,
      0,
      '',
      ['text-sm', ['text-fg']],
      { 'p-4': true, hidden: false },
      7,
    ),
  ).toBe('text-sm text-fg p-4 7')
})

test('the exported config works with another tailwind-merge instance', () => {
  const merge = extendTailwindMerge(twMergeConfig)
  expect(merge('glow-sm glow-primary', 'glow-lg')).toBe('glow-primary glow-lg')
})
