import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { hitArea } from './forms-shared.js'
import { focus } from './shared.js'

/** Sunken rail with a wire-gradient range and a glowing diamond thumb. */
export const slider = tv({
  slots: {
    root: 'relative flex w-full touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-55 data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-6 data-[orientation=vertical]:flex-col',
    track:
      'relative w-full grow overflow-hidden rounded-xs border border-line bg-canvas-sunken data-[orientation=vertical]:h-full',
    range: 'absolute h-full bg-wire data-[orientation=vertical]:w-full',
    thumb: [
      'relative block shrink-0 rotate-45 cursor-grab rounded-xs border-2 border-canvas bg-primary glow-sm active:cursor-grabbing data-disabled:cursor-not-allowed data-disabled:shadow-none',
      hitArea,
      focus,
    ],
  },
  variants: {
    size: {
      sm: { root: 'min-h-6', track: 'h-1 data-[orientation=vertical]:w-1', thumb: 'size-3.5' },
      md: { root: 'min-h-6', track: 'h-1.5 data-[orientation=vertical]:w-1.5', thumb: 'size-4' },
      lg: { root: 'min-h-7', track: 'h-2 data-[orientation=vertical]:w-2', thumb: 'size-5' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type SliderVariants = VariantProps<typeof slider>
