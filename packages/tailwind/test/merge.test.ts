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
  ['animate-zoom-in animate-none hover:animate-glitch', 'animate-none hover:animate-glitch'],
  ['glow-sm glow-primary glow-nw-flux', 'glow-sm glow-nw-flux'],
  ['glow-md glow-info text-glow text-glow-nw-arc', 'glow-md text-glow text-glow-nw-arc'],
  ['text-glow-flux glow-primary-soft', 'glow-primary-soft'],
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
  ['grid-bg bg-wire bg-none', 'bg-none'],
  ['bg-none hover:bg-wire bg-wire', 'hover:bg-wire bg-wire'],
  ['bg-canvas bg-wire', 'bg-canvas bg-wire'],
  ['bg-wire bg-clip-padding text-fg text-wire text-wire', 'text-wire'],
  ['text-wire text-fg', 'text-wire text-fg'],
  ['text-wire text-xl', 'text-wire text-xl'],
  ['bg-panel backdrop-blur-lg glass glass', 'glass'],
  ['glass bg-panel backdrop-blur-none', 'glass bg-panel backdrop-blur-none'],
  ['bg-wire glass', 'bg-wire glass'],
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
