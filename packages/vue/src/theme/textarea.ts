import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { input } from './input.js'

export const textarea = tv({
  extend: input,
  base: 'h-auto resize-y py-2 leading-normal',
  variants: {
    size: {
      xs: 'h-auto min-h-16',
      sm: 'h-auto min-h-20',
      md: 'h-auto min-h-24',
      lg: 'h-auto min-h-30',
    },
    autoResize: { true: 'resize-none overflow-hidden' },
  },
})

export type TextareaVariants = VariantProps<typeof textarea>
