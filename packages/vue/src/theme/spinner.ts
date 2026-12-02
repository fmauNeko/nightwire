import { tv } from '../utils/tv.js'

/** Variant classes for Spinner rendering. */
export const spinner = tv({
  base: 'motion-safe:animate-spin',
  variants: { size: { xs: 'size-3', sm: 'size-4', md: 'size-6', lg: 'size-8' } },
  defaultVariants: { size: 'md' },
})

/** Slot classes for NwSpinner. */
export const spinnerSlots = {
  root: 'inline-flex items-center gap-2 text-fg',
  label: 'sr-only',
} as const
