import { tv } from '../utils/tv.js'

export const toggleGroup = tv({
  base: 'inline-flex items-center gap-1',
  variants: { orientation: { horizontal: '', vertical: 'flex-col items-stretch' } },
  defaultVariants: { orientation: 'horizontal' },
})
