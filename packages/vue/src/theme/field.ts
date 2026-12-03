import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'

export const field = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-1.5',
    description: 'text-xs leading-snug text-fg-muted',
    error:
      'text-xs leading-snug font-semibold text-[color:color-mix(in_oklab,var(--nw-danger)_var(--nw-soft-ink),var(--nw-fg))] data-[state=closed]:hidden',
  },
  variants: {
    orientation: {
      horizontal: { root: 'flex-row flex-wrap items-center gap-3' },
      vertical: { root: 'flex-col' },
    },
  },
  defaultVariants: { orientation: 'vertical' },
})

export type FieldVariants = VariantProps<typeof field>
