import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { input } from './input.js'

export const pinInput = tv({ base: 'flex flex-wrap items-center gap-2' })

/** One character cell; a filled cell keeps a primary edge. */
export const pinInputInput = tv({
  extend: input,
  base: 'px-0 text-center font-mono tabular-nums not-placeholder-shown:border-primary',
  variants: {
    size: { xs: 'w-7 text-xs', sm: 'w-8 text-sm', md: 'w-10 text-base', lg: 'w-12 text-lg' },
  },
})

export type PinInputVariants = VariantProps<typeof pinInputInput>
