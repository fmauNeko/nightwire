import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { choice } from './forms-shared.js'

export const radioGroup = tv({
  base: 'flex flex-col gap-3',
  variants: { orientation: { horizontal: 'flex-row flex-wrap gap-x-5', vertical: 'flex-col' } },
})

/** Ring with a lit core: the checked item keeps a dark face and glows in the intent ink. */
export const radioGroupItem = tv({
  extend: choice,
  slots: {
    base: 'inline-grid place-content-center rounded-full border border-line-bright bg-canvas-subtle hover:border-(color:--_ink) data-[state=checked]:border-(color:--_ink) data-[state=checked]:glow-sm aria-invalid:border-danger',
    indicator: 'block size-2 rounded-full bg-(color:--_ink)',
    choice: 'inline-flex min-h-8 items-center gap-2.5',
    label:
      'cursor-pointer text-sm text-fg peer-data-disabled:cursor-not-allowed peer-data-disabled:text-fg-disabled',
  },
  variants: {
    size: {
      sm: { base: 'size-4', indicator: 'size-1.5' },
      md: { base: 'size-4.5', indicator: 'size-2' },
      lg: { base: 'size-5.5', indicator: 'size-2.5' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type RadioGroupItemVariants = VariantProps<typeof radioGroupItem>
