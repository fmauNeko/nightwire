import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { checkerboard } from './color-shared.js'

/** Color chip on the transparency checkerboard; the fill overlays it via the Reka swatch var. */
export const colorSwatch = tv({
  slots: {
    root: `relative inline-block shrink-0 overflow-hidden border border-line-strong ${checkerboard}`,
    color: 'absolute inset-0 bg-(color:--reka-color-swatch-color)',
  },
  variants: {
    size: { sm: { root: 'size-6' }, md: { root: 'size-8' }, lg: { root: 'size-11' } },
    shape: { rounded: { root: 'rounded-sm' }, square: { root: 'rounded-none' } },
  },
  defaultVariants: { size: 'md', shape: 'rounded' },
})

export type ColorSwatchVariants = VariantProps<typeof colorSwatch>
