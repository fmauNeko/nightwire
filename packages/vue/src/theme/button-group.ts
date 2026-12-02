import { tv } from '../utils/tv.js'

/** Variant classes for ButtonGroup rendering. */
export const group = tv({
  base: 'inline-flex items-stretch gap-1',
  variants: { orientation: { horizontal: 'flex-wrap', vertical: 'flex-col' } },
  defaultVariants: { orientation: 'horizontal' },
})
